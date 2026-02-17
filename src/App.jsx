import React, { useState } from 'react';
import './App.css';
import { 
  FaGithub, FaLinkedin, FaEnvelope, 
  FaJava, FaPython, FaReact, FaDocker, 
  FaUbuntu, FaBootstrap, FaDatabase, 
  FaServer, FaCloud, FaMicrosoft, 
  FaCode, FaKey 
} from 'react-icons/fa';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="portfolio-container">
      
      {/* --- NUEVO: FONDO ANIMADO --- */}
      <div className="background-animation">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">DanielDev<span className="dot">.</span></h2>
        <div className="links">
          <a href="#home" onClick={() => setActiveSection('home')}>Inicio</a>
          <a href="#projects" onClick={() => setActiveSection('projects')}>Proyectos</a>
          <a href="#skills" onClick={() => setActiveSection('skills')}>Habilidades</a>
          <a href="#contact" className="btn-contact">Contactar</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="hero">
        <div className="hero-content">
          <span className="badge">Full Stack Developer</span>
          <h1>Hola, soy <span className="highlight">Daniel Ahumada</span></h1>
          <p>Estudiante de ingeniería de sistemas. Desarrollador versátil. Domino el ecosistema Enterprise (Java/Azure) y Junto desarrollo ágil moderno (Python/React) y apasionado del Desarrollo de Videojuegos.</p>
          
          <div className="hero-buttons">
            <a href="#projects" className="btn primary">Ver Portafolio</a>
            <a href="https://github.com/sadipvp" target="_blank" rel="noreferrer" className="btn secondary">
              <FaGithub /> GitHub
            </a>
          </div>
        </div>
      </section>

      {/* PROYECTOS */}
      <section id="projects" className="section">
        <h2 className="section-title">Proyectos Destacados</h2>
        <div className="projects-grid">
          
          {/* PROYECTO 1: TICKET SYSTEM */}
          <div className="project-card featured">
            <div className="card-header">
              <span className="tag">Enterprise / DevOps</span>
              <h3>TicketSystem Pro</h3>
            </div>
            <p>Plataforma de gestión de incidencias con seguridad LDAP y despliegue automatizado en Azure.</p>
            
            <div className="tech-stack">
              <span title="Backend Java"><FaJava /> Spring Boot</span>
              <span title="Frontend Legacy"><FaCode /> jQuery</span>
              <span title="Estilos"><FaBootstrap /> Bootstrap 5</span>
              <span title="Base de Datos"><FaDatabase /> PostgreSQL</span>
              <span title="Servidor Web"><FaServer /> Nginx</span>
              <span title="Sistema Operativo"><FaUbuntu /> Ubuntu Server</span>
              <span title="Seguridad"><FaKey /> LDAP</span>
              <span title="Nube"><FaMicrosoft /> Azure Cloud</span>
            </div>

            <div className="card-actions">
              <a href="https://ticket-system-danielahumada.eastus2.cloudapp.azure.com" target="_blank" rel="noreferrer" className="btn-project">Ver Demo en Vivo</a>
              <a href="https://github.com/sadipvp/Ticket-System-Springboot" target="_blank" rel="noreferrer" className="link-github" style={{textAlign:'center', display:'block', marginTop:'10px', color:'#94a3b8', textDecoration:'none'}}>Ver Código</a>
            </div>
          </div>

          {/* PROYECTO 2: CASINO (ACTUALIZADO) */}
          <div className="project-card">
            <div className="card-header">
              <span className="tag">Full Stack Moderno</span>
              <h3>Casino Online</h3>
            </div>
            <p>Plataforma de juegos de azar de alta velocidad con arquitectura SOFEA.</p>
            
            <div className="tech-stack">
              <span title="Backend Python"><FaPython /> FastAPI</span>
              <span title="Lenguaje"><FaPython /> Python</span>
              <span title="Base de Datos"><FaDatabase /> PostgreSQL</span>
              <span title="Contenedores"><FaDocker /> Docker</span>
              <span title="Frontend"><FaReact /> React</span>
              {/* Actualizado a Azure */}
              <span title="Despliegue"><FaCloud /> Azure</span>
            </div>

            <div className="card-actions">
              {/* Botón arreglado apuntando a tu IP */}
              <a href="http://135.232.226.222/" target="_blank" rel="noreferrer" className="btn-project">Jugar Ahora</a>
              
              {/* Link corregido al repo de GitHub en lugar de la IP */}
              <a href="https://github.com/sadipvp/casino-backend" target="_blank" rel="noreferrer" className="link-github" style={{textAlign:'center', display:'block', marginTop:'10px', color:'#94a3b8', textDecoration:'none'}}>Ver Código</a>
            </div>
          </div>

        </div>
      </section>

      {/* SECCIÓN DE HABILIDADES (PIRÁMIDE ANIMADA) */}
      <section id="skills" className="section">
        <h2 className="section-title">Stack Tecnológico</h2>
        <div className="skills-grid">
          
          {/* 1. ARRIBA IZQUIERDA */}
          <div className="skill-item">
            <FaServer className="icon java" />
            <h3>Backend</h3>
            <p>Java (Spring Boot), Python (FastAPI), Node.js</p>
          </div>

          {/* 2. ARRIBA CENTRO */}
          <div className="skill-item">
            <FaReact className="icon react" />
            <h3>Frontend</h3>
            <p>React, JavaScript, Bootstrap 5, jQuery</p>
          </div>

          {/* 3. ARRIBA DERECHA */}
          <div className="skill-item">
            <FaCloud className="icon azure" />
            <h3>DevOps & Cloud</h3>
            <p>Azure, Docker, Nginx, Ubuntu, Actions</p>
          </div>

          {/* 4. ABAJO CENTRO (DATOS) */}
          <div className="skill-item">
            <FaDatabase className="icon db" />
            <h3>Datos</h3>
            <p>PostgreSQL, MySQL, LDAP Integration</p>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer" id="contact">
        <h2>Conectemos</h2>
        <p>¿Tienes un proyecto en mente? Hablemos.</p>
        
        <div className="social-links">
          <a href="https://www.linkedin.com/in/daniel-felipe-ahumada-hernandez-a1b513231/" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
          <a href="https://github.com/sadipvp" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
          <a href="mailto:dahumada@unal.edu.co"><FaEnvelope /></a>
        </div>
        <p className="copyright">© 2026 Daniel Felipe Ahumada Hernández</p>
      </footer>

    </div>
  );
}

export default App;