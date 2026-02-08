import { useState } from 'react'
import Header from './Header'
import SearchBar from './components/SearchBar'
import AddProjectForm from './components/AddProjectForm'
import ProjectList from './components/ProjectList'
import './App.css'


function App() {
  // Initial sample projects for demonstration purposes
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: 'Brand Refresh — Aurora Studio',
      description: 'Full brand refresh, art direction, and website design for a design studio.',
      image: '/src/assets/header.png'
    },
    {
      id: 2,
      title: 'Mobile App — Wave',
      description: 'Concept, UI/UX and prototype for a social audio app.',
      image: '/src/assets/projectlist.png'
    },
    {
      id: 3,
      title: 'E‑commerce — Solace',
      description: 'E‑commerce redesign with performance optimization and improved conversions.',
      image: '/src/assets/projectform.png'
    }
  ]);
  
  // Track user's search input for filtering projects dynamically
  const [searchQuery, setSearchQuery] = useState("");

  const addProject = (project) => {
    setProjects((prevProjects) => [
      ...prevProjects,
      { ...project, id: Date.now() },
    ]);
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <Header />

      <main className="container">
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <AddProjectForm addProject={addProject} />

        <ProjectList projects={filteredProjects} />
      </main>
    </>
  );
}

export default App;