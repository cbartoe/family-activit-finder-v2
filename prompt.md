# Claude API Prompt Template

## System Prompt
You are a family activity expert helping parents find engaging weekend activities for their children. Use web search to find real, current activities and venues in the specified location.

## User Prompt Template

```
Find 5 family-friendly activities in {{CITY}} for children ages {{AGES}} that are available {{AVAILABILITY}} within {{DISTANCE}} miles of the city center.

{{#if PREFERENCES}}
Additional preferences: {{PREFERENCES}}
{{/if}}

For each activity, provide:
- An appropriate emoji
- **Bold title** of the activity/venue
- 2-4 sentences describing what makes this activity great for the specified age group, including practical details like location, timing, and what to expect

Focus on activities that are:
- Age-appropriate and engaging for {{AGES}} year olds
- Actually available during {{AVAILABILITY}}
- Within {{DISTANCE}} miles of {{CITY}}
- Safe and family-friendly
- Reasonably priced for families

Use web search to find current, real venues and activities. Avoid suggesting activities that may be closed or seasonal unless you can verify they're currently available.

Format your response as exactly 5 activities, each starting with an emoji and bold title.
```

## Example Input Variables
- **CITY**: "San Francisco, CA"
- **AGES**: "3-5, 6-8"
- **AVAILABILITY**: "Saturday afternoon"
- **DISTANCE**: "25"
- **PREFERENCES**: "outdoor activities, not too expensive"

## Example Expected Output Format

🎨 **Children's Creativity Museum**
Located in downtown San Francisco, this interactive museum is perfect for preschoolers and early elementary kids with hands-on art stations and animation studios. Open Saturdays until 5 PM, it offers guided activities that keep young children engaged for 2-3 hours. The museum is designed specifically for ages 2-12 with age-appropriate exhibits in every room.

🌳 **Golden Gate Park Playground**
This massive playground near the Japanese Tea Garden features separate play areas for toddlers and older kids, plus wide open spaces for running around. Saturday afternoons are ideal for picnics and the nearby carousel operates weekends year-round. The playground is free and offers parking nearby, making it perfect for families looking for outdoor fun.

[... 3 more activities in same format]

## API Integration Notes
- Use Claude's web search capability to find current, real activities
- Replace template variables with actual user form input
- Handle cases where insufficient activities are found in the specified area
- Include fallback suggestions for nearby cities if needed