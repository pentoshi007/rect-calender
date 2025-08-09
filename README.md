# Calendar App

A modern, responsive calendar application built with React and Vite. Features a beautiful glassmorphic design with smooth animations and dark mode support.

## Features

- 📅 **Calendar Views**: Switch between grid and list views
- 🌓 **Dark Mode**: Toggle between light and dark themes
- ✨ **Modern Design**: Glassmorphic UI with smooth animations
- 📝 **Event Management**: Create, edit, and delete events
- 💾 **Local Storage**: All events are saved locally
- 📱 **Responsive**: Works beautifully on all device sizes

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Tech Stack

- **React 19** - UI Framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **date-fns** - Date utilities
- **Lucide React** - Icons

## Usage

1. **Navigate Calendar**: Use the arrow buttons to move between months
2. **Create Event**: Click on any date to create a new event
3. **View Events**: Click on a date with events to view and manage them
4. **Switch Views**: Toggle between grid and list views using the view buttons
5. **Theme Toggle**: Click the sun/moon icon to switch between light and dark modes

## Event Management

Events include:
- Title (required)
- Time
- Location (optional)
- Description (optional)
- Color coding

All events are automatically saved to your browser's local storage.