import React from 'react'

function Projects() {
  return (
    <div style={{paddingLeft:'40px'}}>

      <div className="section">
        <h3 className="section-title">PROJECTS</h3>

        <div className="project-card-first">
          <h4>PROJECT 01</h4>
          <h2>Responsive Portfolio Website</h2>

          <div className="tags">
            <span>HTML5</span>
            <span>CSS3</span>
            <span>Bootstrap</span>
          </div>

          <p>
            Designed and developed a fully responsive personal portfolio website using modern UI/UX practices.
          </p>
        </div>

      <p style={{paddingLeft:'40px'}}>
       <h1>Project Overview </h1>
<h4 style={{color:'darkgray'}}>The Modern Portfolio Website is a sleek and responsive web template built using HTML, CSS, and JavaScript. It features a clean layout <br />
 with smooth scroll effects, section-based navigation, and a modern design that highlights your personal brand and professional <br />
 projects.
</h4>
<h4 style={{color:'darkgray'}}>
This project is ideal for students, developers, or designers who want to create an impressive online presence. With sections like About, <br />
 Projects, Skills, and Contact, it’s fully customizable and easy to update with your own content.
</h4>

      </p>



        <div className="project-card-first">
          <h4>PROJECT 02</h4>
          <h2>React Todo App</h2>

          <div className="tags">
            <span>React JS</span>
            <span>useState</span>
            <span>Component Design</span>
          </div>

          <p>
            Built a task management app with add/delete features and real-time updates using React hooks.
          </p>
        </div>




      
        <div className="project-card-first">
          <h4>PROJECT 03</h4>
          <h2>React Calculator</h2>

          <div className="tags">
            <span>React JS</span>
            <span>useState</span>
            <span>Logic</span>
          </div>

          <p>
            Built a task management app with calculate features and real-time updates using React hooks.
          </p>
        </div>

      </div>

    </div>
  )
}

export default Projects
