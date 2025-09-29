# Family Activity Finder - Project Context Summary

## Project Overview

This is a React + TypeScript project using Vite as the build tool, with Tailwind CSS for styling and React Hook Form for form handling. The project is a clean, modern setup for a family activity finder application that helps parents discover weekend activities for their children.

## Project Structure

```
📁 Family Activity Finder
├── 🔧 Configuration Files
│   ├── package.json (React 18 + TypeScript + Vite)
│   ├── vite.config.ts, tsconfig.json
│   ├── tailwind.config.js, postcss.config.js
│   └── .claude/settings.local.json
├── 📄 Documentation
│   ├── spec.md (comprehensive project specification)
│   ├── prompt.md (Claude API prompt template)
│   ├── todo.md (milestone tasks and progress)
│   └── claude.md (empty, for project-specific instructions)
├── 🎯 Entry Points
│   ├── index.html
│   └── src/main.tsx
└── 📦 Source Code
    ├── src/App.tsx (main component with state management)
    ├── src/components/
    │   ├── ActivityCard.tsx (individual activity display)
    │   ├── ActivityForm.tsx (user input form)
    │   └── ActivityResults.tsx (results list with loading states)
    ├── src/data/mockActivities.ts (5 sample activities)
    ├── src/types/index.ts (TypeScript interfaces)
    └── src/index.css (Tailwind imports and custom styles)
```

## Key Technologies

- **Frontend**: React 18 with TypeScript for type safety
- **Build Tool**: Vite for fast development and hot module replacement
- **Styling**: Tailwind CSS with custom color scheme (family-friendly blues, greens, orange accents)
- **Forms**: React Hook Form for efficient form management and validation
- **Linting**: ESLint with TypeScript rules

## Application Features

### Form Inputs
- **City**: Text input for location
- **Kids' Ages**: Text input for natural language age descriptions
- **Availability**: Text input for flexible time descriptions
- **Distance**: Slider (5-50 miles)
- **Preferences**: Optional textarea for additional requirements

### User Experience
- Mobile-first responsive design
- Loading states with spinner animations
- Form validation with user-friendly error messages
- 5 activity recommendations with emoji + bold title + description format
- Hover effects and smooth transitions

## Development Setup

### Available Commands
- `npm run dev` - Start development server (currently running on http://localhost:5173/)
- `npm run build` - Build for production with TypeScript compilation
- `npm run lint` - Run ESLint for code quality
- `npm run preview` - Preview production build

### Git Repository
- **Remote**: git@github.com:cbartoe/family-activit-finder-v2.git
- **Current Branch**: `main`
- **Latest Commit**: "Initial commit: Family Activity Finder - Milestone 1 Complete" (d6a5a60)
- **Status**: Clean working directory

## Project Milestones

### ✅ Milestone 1: UI Setup with Dummy Data (COMPLETED)
- React app initialization with TypeScript and Tailwind
- Complete form component with validation
- Activity results display with loading states
- Mock data with 5 sample activities
- Responsive design for mobile and desktop

### 🔄 Milestone 2: Connect to Claude API with Web Search Tool (NEXT)
- Express.js backend setup
- Claude Messages API integration with web search
- Prompt engineering for activity recommendations
- Frontend API integration
- Error handling and performance optimization

### 📋 Milestone 3: Polish and Optimization (PLANNED)
- Enhanced UI/UX with animations
- Performance optimization and caching
- Analytics tracking
- Production deployment preparation

## Key Configuration

### Claude Code Settings
- Auto-approved permissions for safe development commands (npm, git, file operations)
- Denied permissions for destructive operations (rm, sudo, force operations)
- Explanatory output style enabled

### Form Data Structure
```typescript
interface ActivityFormData {
  city: string;
  ages: string;           // Text input for natural language
  availability: string;   // Text input for flexible descriptions
  distance: number;       // Slider value 5-50
  preferences?: string;   // Optional additional requirements
}

interface Activity {
  id: string;
  emoji: string;
  title: string;
  description: string;    // 2-4 sentences
}
```

## Current Development Status

- **Phase**: Milestone 1 complete, ready for Milestone 2 implementation
- **Development Server**: Running on http://localhost:5173/
- **Next Steps**: Claude API integration for real activity recommendations
- **Code Quality**: TypeScript compiled without errors, responsive design implemented

## Technical Insights

The project follows modern React patterns with TypeScript for type safety. The component architecture separates concerns effectively - form handling, state management, and display logic are clearly separated. Tailwind CSS provides utility-first styling that's both maintainable and performant. The project is well-structured for expansion into a full-stack application with API integration.