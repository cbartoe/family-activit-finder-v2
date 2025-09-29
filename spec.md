# Family Activity Finder - Project Specification

## Overview
A web application that helps parents find weekend activities for their families based on location, children's ages, availability, and preferences.

## Requirements

### Functional Requirements
- Parents input their city, kids' ages, availability, drive distance, and preferences
- App returns 5 activity recommendations with emoji, bold title, and 2-4 sentence descriptions
- Activities are contextual to the specified location, age groups, and timeframe
- Simple, intuitive interface optimized for mobile and desktop

### User Inputs
1. **City** - Text input for location
2. **Kids' Ages** - Multi-select for age ranges (0-2, 3-5, 6-8, 9-12, 13+)
3. **Availability** - Dropdown (Saturday morning, Saturday afternoon, Sunday morning, Sunday afternoon, weekday evening)
4. **Drive Distance** - Slider (5-50 miles)
5. **Preferences** - Optional text area for additional requirements

## Tech Stack

### Frontend
- **React 18** with TypeScript for type safety
- **Vite** for fast development and building
- **Tailwind CSS** for responsive styling
- **React Hook Form** for form management

### Backend
- **Express.js** with TypeScript
- **Claude Messages API** for activity generation

### Integration
- **Claude Web Search Tool** for real-time activity discovery
- API endpoint: https://docs.claude.com/en/docs/agents-and-tools/tool-use/web-search-tools

## Design Guidelines

### UI/UX Principles
- Mobile-first responsive design
- Clean, minimal interface with clear visual hierarchy
- Fast loading with progressive enhancement
- Accessible form controls and clear error messaging

### Color Scheme
- Primary: Family-friendly blues and greens
- Accent: Warm orange for CTAs
- Text: High contrast for readability

### Typography
- Sans-serif font stack for clarity
- Large, readable text sizes
- Clear visual hierarchy with proper heading structure

## Milestones

### Milestone 1: Get the UI set up with dummy data
**Deliverables:**
- React app initialization with Vite and TypeScript
- Complete form component with all user inputs
- Results display showing 5 mock activities
- Basic Tailwind styling and responsive layout
- Form validation and state management

**Acceptance Criteria:**
- Form accepts all required inputs
- Mock data displays in proper format (emoji + bold title + description)
- Interface works on mobile and desktop
- No external API calls yet

### Milestone 2: Connect to Claude API with the web search tool
**Deliverables:**
- Express backend with Claude Messages API integration
- API endpoint that accepts form data and returns activities
- Integration with Claude Web Search Tool for real-time data
- Error handling and loading states
- Full end-to-end functionality

**Acceptance Criteria:**
- App generates real activity recommendations based on user inputs
- Activities are relevant to specified location and age groups
- Response time under 10 seconds
- Proper error handling for API failures

### Milestone 3: Polish and optimization
**Deliverables:**
- Enhanced UI/UX with animations and micro-interactions
- Performance optimization and caching
- Enhanced error handling and user feedback
- Mobile experience optimization
- Basic analytics tracking

**Acceptance Criteria:**
- Smooth user experience with professional polish
- Fast performance on mobile devices
- Comprehensive error handling
- Ready for production deployment