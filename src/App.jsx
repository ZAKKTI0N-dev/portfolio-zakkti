import { FaGithub, FaExternalLinkAlt, FaCode, FaFolder, FaUser, FaBars, FaSearch } from 'react-icons/fa'
import { useState } from 'react'

const skills = [
  { name: 'JavaScript', icon: '🟨', level: 'Avanzado' },
  { name: 'Python', icon: '🐍', level: 'Intermedio' },
  { name: 'SQL', icon: '🗄️', level: 'Avanzado' },
  { name: 'PHP', icon: '🐘', level: 'Intermedio' },
  { name: 'HTML', icon: '📄', level: 'Avanzado' },
  { name: 'CSS', icon: '🎨', level: 'Avanzado' },
]

const projects = [
  {
    title: 'Portfolio',
    description: 'Este mismo portfolio interactivo creado con React',
    tech: ['React', 'Vite', 'CSS'],
    link: 'https://github.com/ZAKKTI0N-dev/portfolio-zakkti'
  },
  {
    title: 'TestOpenCode',
    description: 'Proyecto de testing para OpenCode',
    tech: ['Git', 'GitHub'],
    link: 'https://github.com/ZAKKTI0N-dev/TestOpenCode'
  },
]

const socialLinks = [
  { name: 'GitHub', icon: <FaGithub />, url: 'https://github.com/ZAKKTI0N-dev' },
]

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen)
  const closeSidebar = () => setSidebarOpen(false)

  return (
    <div className="app">
      {/* Header estilo YouTube */}
      <header className="header">
        <button className="menu-btn" onClick={toggleSidebar}>
          <FaBars />
        </button>
        
        <div className="logo">
          <div className="logo-icon">JF</div>
          <span>Joaquin Fernandez</span>
        </div>

        <div className="search-bar">
          <input
            type="text"
            className="search-input"
            placeholder="Buscar en el portfolio..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="search-btn">
            <FaSearch />
          </button>
        </div>

        <nav className="header-links">
          <a href="https://github.com/ZAKKTI0N-dev" target="_blank" rel="noopener noreferrer" className="header-link">
            <FaGithub /> GitHub
          </a>
        </nav>
      </header>

      {/* Sidebar desplegable */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`} onClick={closeSidebar}>
        <div className="sidebar-section">
          <div className="sidebar-title">Menú</div>
          <a href="#" className="sidebar-item active">
            <FaUser className="sidebar-icon" />
            <span className="sidebar-text">Perfil</span>
          </a>
          <a href="#skills" className="sidebar-item" onClick={closeSidebar}>
            <FaCode className="sidebar-icon" />
            <span className="sidebar-text">Habilidades</span>
          </a>
          <a href="#projects" className="sidebar-item" onClick={closeSidebar}>
            <FaFolder className="sidebar-icon" />
            <span className="sidebar-text">Proyectos</span>
          </a>
        </div>
        
        <div className="sidebar-section">
          <div className="sidebar-title">Enlaces</div>
          <a href="https://github.com/ZAKKTI0N-dev" target="_blank" rel="noopener noreferrer" className="sidebar-item">
            <FaGithub className="sidebar-icon" />
            <span className="sidebar-text">GitHub</span>
          </a>
        </div>
      </aside>

      {/* Contenido principal */}
      <main className={`main-content ${sidebarOpen ? 'sidebar-open' : ''}`} onClick={closeSidebar}>
        {/* Sección de Perfil */}
        <section className="profile-section">
          <div className="profile-avatar">JF</div>
          <h1 className="profile-name">Joaquin Fernandez</h1>
          <p className="profile-title">Desarrollador Full Stack</p>
          <div className="profile-links">
            {socialLinks.map((link) => (
              <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="profile-link">
                {link.icon}
                {link.name}
                <FaExternalLinkAlt style={{ fontSize: '12px' }} />
              </a>
            ))}
          </div>
        </section>

        {/* Sección Habilidades */}
        <section id="skills" className="skills-section">
          <h2 className="section-title">Lenguajes de Programación</h2>
          <div className="skills-grid">
            {skills.map((skill) => (
              <span key={skill.name} className={`skill-tag ${skill.name.toLowerCase()}`}>
                {skill.icon} {skill.name}
              </span>
            ))}
          </div>
        </section>

        {/* Sección Proyectos */}
        <section id="projects" className="projects-section">
          <h2 className="section-title">Mis Proyectos</h2>
          <div className="projects-grid">
            {projects.map((project) => (
              <a key={project.title} href={project.link} target="_blank" rel="noopener noreferrer" className="project-card">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech} className="project-tech-tag">{tech}</span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Sección Acerca de */}
        <section className="about-section">
          <h2 className="about-title">Sobre Mí</h2>
          <p className="about-text">
            Soy un desarrollador passionate por crear soluciones tecnológicas inovadoras. 
            Actualmente continuo mi formación en desarrollo web y aplicaciones, siempre dispuesto a aprender 
            nuevas tecnologías y contribuir a proyectos desafiantes. Mi objetivo es crecer profesionalmente 
            en una empresa donde pueda aportar mis conocimientos y seguir desarrollándome.
          </p>
        </section>

        <footer className="footer">
          <p>© 2026 Joaquin Fernandez. Todos los derechos reservados.</p>
        </footer>
      </main>
    </div>
  )
}

export default App