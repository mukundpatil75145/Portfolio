import { Link } from 'react-router-dom'
import './App.css'
import React from 'react'

function Home() {
  return (
    <div className='main'>


      <div className='home'>
     
          <div><h1 style={{ color: 'white', margin: '0', fontSize: '50px', paddingTop: '120px', paddingLeft: '40px' }}>Hi, I'm <span style={{ color: ' rgb(59, 130, 246)' }}>Mukund</span> <br /><h1 style={{ color: 'white', fontSize: '25px' }}>Intern at Baap Company</h1></h1> <br />
            <h4 style={{ color: 'Darkgray', paddingLeft: '40px' }}>I build exceptional digital experiences that are fast, <br />
              accessible, and visually appealing. Let's create something <br />
              amazing together.
            </h4>
            <br />

            
            <button className="hire-btn" style={{ marginLeft: '100px'}}>
  <span className="typing-text"><Link to={'/about'} style={{color:'white',textDecoration:'none',paddingLeft:'50px',paddingRight:'50px'}} ><b> Get more Information</b></Link></span>
</button>


            <p style={{ marginLeft: '120px', display: 'flex', gap: '30px' }}>
              <span><a href="https://github.com/mukundpatil75145"><img src="github logo.webp" alt="" height={35} style={{ borderRadius: '30px' }} /></a></span>
              <span><a href="https://www.linkedin.com/in/mukund-p-262847383"><img src="linkdin logo.png" alt="" height={30} style={{ borderRadius: '30px' }} /></a></span>
              <span><a href="https://web.whatsapp.com/"><img src="whatsapp logo.avif" alt="" height={30} style={{ borderRadius: '30px' }} /></a></span>
              <span><a href="https://www.google.com/search?q=crome&oq=crome&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIJCAEQABgKGIAEMgwIAhAuGEMYgAQYigUyDggDEAAYChgLGLEDGIAEMhEIBBAAGAoYCxiDARixAxiABDIOCAUQABgKGAsYsQMYgAQyDggGEAAYChgLGLEDGIAEMg4IBxAAGAoYCxixAxiABDIOCAgQABgKGAsYsQMYgAQyDggJEAAYChgLGLEDGIAE0gEINTY1N2owajeoAgCwAgA&sourceid=chrome&ie=UTF-8"><img src="browser logo.png" alt="" height={30} width={35} style={{ borderRadius: '30px' }} /></a></span>
            </p>

          </div>

          <div className='hero-img'>
            <img src="myimg.jpeg" alt="" style={{ borderRadius: '2000px', height: '500px' }} />
          </div>
      
      </div>
    </div>
  )
}

export default Home
