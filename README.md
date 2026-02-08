# Project Showcase - Portfolio Platform SPA

A modern, responsive Single Page Application (SPA) built with React and Vite for showcasing creative projects and building an online portfolio. This application allows users to view, search, and dynamically add new projects to their professional portfolio.

## 🎯 Features

### Core Functionality
- **Dynamic Project Management**: Add new projects on-the-fly with title, description, and optional image
- **Real-time Search & Filtering**: Instantly filter projects by title as you type
- **Responsive Design**: Optimized layouts for desktop, tablet, and mobile devices
- **Sample Data**: Pre-loaded with 3 example projects for immediate demonstration

### Technical Highlights
- **Component-Based Architecture**: Reusable, maintainable React components
- **State Management**: Efficient state handling with React hooks (`useState`)
- **Event Handling**: Seamless form submissions and search interactions
- **Prop Passing**: Clear, unidirectional data flow through component hierarchy
- **Accessibility**: ARIA labels and semantic HTML for screen reader support

## 📋 Requirements Met

### ✅ Component Hierarchy
- **Advanced Reusable Components**:
  - `Header`: Branded page header
  - `SearchBar`: Controlled input for filtering
  - `AddProjectForm`: Controlled form with validation
  - `ProjectList`: Container component with empty state
  - `ProjectCard`: Reusable card for individual projects
- Proper parent-child relationships with logical separation of concerns


### ✅ Event Handling
- **Form Submission**: `AddProjectForm` handles project creation with validation
- **Search Input**: `SearchBar` provides real-time filtering
- **Input Clearing**: Form auto-clears after successful project addition
- Seamless, intuitive user interactions

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm 

### Installation

```bash
# Clone or navigate to the project directory
cd spa_react

# Install dependencies
npm install
```

### Running the Application

```bash
# Start the development server
npm run dev
```

The application will start on `http://localhost:5176` (or next available port).

### Building for Production


## 📁 Project Structure

```
src/
├── App.jsx                 # Main app component with state management
├── App.css                 # Global styles and responsive layout
├── Header.jsx              # Header component
├── components/
│   ├── SearchBar.jsx       # Search input component
│   ├── AddProjectForm.jsx  # Project form component
│   ├── ProjectList.jsx     # Projects container component
│   └── ProjectCard.jsx     # Individual project card component
├── assets/
│   ├── header.png         # Placeholder images
│   ├── projectlist.png
│   ├── projectform.png
│   └── react.svg
├── main.jsx               # React entry point
├── index.css              # Base styles
└── setupTests.js          # Jest configuration
```

## 🔄 How It Works

### Data Flow
1. **App Component** maintains the projects array and search query state
2. **SearchBar** captures user input and filters projects in real-time
3. **ProjectList** receives filtered projects and renders **ProjectCard** components
4. **AddProjectForm** collects new project data and calls parent's `addProject` function
5. New projects are added to state, triggering UI re-render

### State Updates
```javascript
// Adding a project
addProject({ title, description, image })
  ↓
setProjects([...prevProjects, { ...project, id: Date.now() }])
  ↓
Component re-renders with updated list
```

### Search Filtering
```javascript
const filteredProjects = projects.filter((project) =>
  project.title.toLowerCase().includes(searchQuery.toLowerCase())
)
```


## 📄 License

This project is open source and available for educational purposes.

---

**Built with React + Vite for high performance and rapid development.**

## Author
sharon bochaberi 2026
