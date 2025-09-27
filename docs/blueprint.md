# **App Name**: SynthWave Feedback Flow

## Core Features:

- User Profile (No Auth): Display and allow editing of user avatar, display name, and email (no authentication implemented).
- Main Feed with Real-time Updates: Display user posts in reverse-chronological order with Firestore real-time updates.
- Post Creation: Form for creating new posts with mandatory image/video upload to Cloud Storage.
- "Versus" Polls: Allow users to vote on polls with real-time result updates from Firestore.
- Company Feedback Form: Submit feedback directly to companies via a form with a pre-defined company dropdown.
- Real-Time Chat: Messaging system with conversation list and instant message visibility using Firestore.
- AI-Powered Style Suggestion: Suggest UI/UX improvements using a Genkit-powered tool that analyzes user feedback and identifies popular design trends for elements, effects, colors, and layout in the posts. The LLM will only show these improvements if they align to a minimal design and match the existing neon style.

## Style Guidelines:

- Background: Dark, cool gray (#2E343A), reminiscent of a cyberpunk console.
- Primary Accent: Electric pink (#E3007A) to capture a vibrant, high-tech essence.
- Secondary Accent: Bright, glowing cyan (#00E3E3) for contrast and a futuristic feel.
- Text: Light, off-white gray (#E5E8EB) for readability against dark backgrounds.
- Headlines: 'Orbitron' (sans-serif) for a high-tech, futuristic feel. Note: currently only Google Fonts are supported.
- Body Text: 'Roboto' (sans-serif) for clean readability. Note: currently only Google Fonts are supported.
- Glowing neon icons that enhance the synthwave aesthetic.
- Glassmorphism effect (frosted glass) on cards, dialogs, and popovers using bg-card/60 backdrop-blur-xl and border-white/10.
- Neon glow effect for primary buttons and active navigation elements using box-shadow. Animated state changes and hover effects. Buttons should have a subtle active:scale-95 transform.
- Pink-to-cyan gradient animation on hover for buttons.