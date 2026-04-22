
import React from 'react'
// import './About.css'



function About() {
  return (
    <div className="about-container">

      <div className="section" className="project-card">
        <h3 className="section-title">PROFESSIONAL SUMMARY</h3>
        <p>
          Motivated and detail-oriented <span className="highlight">fresher React Developer</span> with a solid foundation in
          <span className="highlight"> HTML, CSS, Bootstrap, JavaScript, and React JS</span>.
          Proficient in building component-based UIs, managing state with <span className="highlight">useState</span>,
          handling side effects with <span className="highlight">useEffect</span>, and consuming REST APIs using Axios & Fetch API.
          Passionate about crafting responsive, user-friendly web applications and eager to grow in a dynamic team environment.
        </p>
      </div>


      <div className="section" className="project-card">
        <h3 className="section-title">EDUCATION</h3>
        <div className="education-card">
          <h2>Bachelor of Computer Applicaion</h2>
          <p>SMT.Bordikar College, Jintur</p>
          <span>2025 - 2026</span>
        </div>
      </div>

    </div>
  )
}

export default About
