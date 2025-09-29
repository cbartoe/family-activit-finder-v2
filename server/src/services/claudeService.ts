import Anthropic from '@anthropic-ai/sdk';
import { ActivityFormData, Activity } from '../types/index.js';

export class ClaudeService {
  private anthropic: Anthropic | null = null;

  private getAnthropicClient(): Anthropic {
    if (!this.anthropic) {
      console.log('🔑 Initializing Claude API client...');
      console.log('🔑 ANTHROPIC_API_KEY available:', !!process.env.ANTHROPIC_API_KEY);
      console.log('🔑 API Key length:', process.env.ANTHROPIC_API_KEY ? process.env.ANTHROPIC_API_KEY.length : 'undefined');

      this.anthropic = new Anthropic({
        apiKey: process.env.ANTHROPIC_API_KEY,
      });
    }
    return this.anthropic;
  }
  private buildPrompt(formData: ActivityFormData): string {
    const basePrompt = `You must provide exactly 5 family-friendly activities in ${formData.city} for children ages ${formData.ages} that are available ${formData.availability} within ${formData.distance} miles of the city center.

${formData.preferences ? `Additional preferences: ${formData.preferences}` : ''}

IMPORTANT: Start your response immediately with the first activity. Do NOT include any introductory text.

Each activity must follow this EXACT format - copy this structure precisely:

🎮 **Bowling at Main Event**
This entertainment center offers cosmic bowling with glow-in-the-dark lanes and music. Located on I-35, they're open until 11 PM on Fridays and provide shoes and equipment. Perfect for teens with arcade games and snacks available.
Adult: $25 | Child: $18

🎯 **Ice Skating at Chaparral Ice**
Public skating sessions run Friday evenings from 7-10 PM with skate rentals available. The rink offers a fun way to stay cool and active indoors. Located in north Austin with ample parking.
Adult: $12 | Child: $8

Copy this exact format for all 5 activities:
- Start with emoji + space + **Bold Title**
- 2-4 sentences of description
- End with: Adult: $XX | Child: $XX

The cost line "Adult: $XX | Child: $XX" is MANDATORY for each activity. Do not skip this line.

Requirements:
- Activities for ages ${formData.ages}
- Available ${formData.availability}
- Within ${formData.distance} miles of ${formData.city}
- Include realistic pricing estimates for ${formData.city}

Provide exactly 5 activities following the format above.`;

    return basePrompt;
  }

  private estimateCostForActivity(title: string, description: string): { adult: string, child: string } {
    const titleLower = title.toLowerCase();
    const descLower = description.toLowerCase();

    // Cost estimation based on activity type
    if (titleLower.includes('bowling') || titleLower.includes('main event')) {
      return { adult: '$18', child: '$14' };
    }
    if (titleLower.includes('movie') || titleLower.includes('cinema') || titleLower.includes('alamo')) {
      return { adult: '$15', child: '$12' };
    }
    if (titleLower.includes('topgolf') || titleLower.includes('golf')) {
      return { adult: '$35', child: '$25' };
    }
    if (titleLower.includes('painting') || titleLower.includes('paint') || descLower.includes('art')) {
      return { adult: '$28', child: '$22' };
    }
    if (titleLower.includes('skating') || titleLower.includes('ice')) {
      return { adult: '$12', child: '$8' };
    }
    if (titleLower.includes('arcade') || titleLower.includes('pinball')) {
      return { adult: '$20', child: '$20' };
    }
    if (titleLower.includes('skydiving') || titleLower.includes('ifly')) {
      return { adult: '$85', child: '$75' };
    }
    if (titleLower.includes('museum') || titleLower.includes('thinkery')) {
      return { adult: '$15', child: '$12' };
    }
    if (titleLower.includes('trampoline') || titleLower.includes('urban air')) {
      return { adult: '$22', child: '$18' };
    }

    // Default cost for unknown activities
    return { adult: '$20', child: '$15' };
  }

  private parseActivities(content: string): Activity[] {
    const activities: Activity[] = [];

    // Split by emoji + bold title pattern
    const activityBlocks = content.split(/(?=\p{Emoji}\s*\*\*)/gu).filter(block => block.trim());

    for (let i = 0; i < Math.min(activityBlocks.length, 5); i++) {
      const block = activityBlocks[i].trim();

      // Extract emoji (first character or sequence)
      const emojiMatch = block.match(/^(\p{Emoji}+)/u);
      const emoji = emojiMatch ? emojiMatch[1] : '🎯';

      // Extract title (text between ** markers)
      const titleMatch = block.match(/\*\*([^*]+)\*\*/);
      const title = titleMatch ? titleMatch[1].trim() : `Activity ${i + 1}`;

      // Extract description and cost information
      const descriptionStart = block.indexOf('**') !== -1 ?
        block.indexOf('**', block.indexOf('**') + 2) + 2 :
        block.indexOf(emoji) + emoji.length;

      const fullDescription = block
        .substring(descriptionStart)
        .replace(/^\*\*[^*]*\*\*\s*/, '') // Remove any remaining title formatting
        .trim();

      // Extract cost information if present
      const costMatch = fullDescription.match(/Adult:\s*\$(\d+(?:\.\d{2})?)\s*\|\s*Child:\s*\$(\d+(?:\.\d{2})?)/i);
      let costPerAdult = costMatch ? `$${costMatch[1]}` : undefined;
      let costPerChild = costMatch ? `$${costMatch[2]}` : undefined;

      // Remove cost line from description
      const description = fullDescription
        .replace(/Adult:\s*\$\d+(?:\.\d{2})?\s*\|\s*Child:\s*\$\d+(?:\.\d{2})?.*$/i, '')
        .trim();

      // If no cost information was provided by Claude, estimate it
      if (!costPerAdult || !costPerChild) {
        const estimatedCosts = this.estimateCostForActivity(title, description);
        costPerAdult = estimatedCosts.adult;
        costPerChild = estimatedCosts.child;
      }

      if (title && description) {
        activities.push({
          id: `activity-${i + 1}`,
          emoji: emoji,
          title: title,
          description: description,
          costPerAdult: costPerAdult,
          costPerChild: costPerChild
        });
      }
    }

    return activities;
  }

  async getActivityRecommendations(formData: ActivityFormData): Promise<Activity[]> {
    try {
      const prompt = this.buildPrompt(formData);

      console.log('🔍 Calling Claude API for activity recommendations...');
      console.log('📍 City:', formData.city);
      console.log('👶 Ages:', formData.ages);
      console.log('📅 Availability:', formData.availability);

      const message = await this.getAnthropicClient().messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      });

      // Extract text content from the response
      const content = message.content
        .filter((block: any) => block.type === 'text')
        .map((block: any) => block.text)
        .join('\n');

      console.log('✅ Received response from Claude API');
      console.log('📄 Response length:', content.length, 'characters');
      console.log('🔍 Raw Claude Response:', JSON.stringify(content));

      const activities = this.parseActivities(content);

      console.log('🎯 Parsed activities:', activities.length);

      if (activities.length === 0) {
        throw new Error('No activities could be parsed from Claude response');
      }

      return activities;

    } catch (error) {
      console.error('❌ Error calling Claude API:', error);
      throw new Error(`Failed to get activity recommendations: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

export const claudeService = new ClaudeService();