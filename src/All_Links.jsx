import { Link } from 'react-router-dom'

import React from 'react'

function All_Links() {
  return (
    <div>
           <nav className="navbar navbar-expand-lg" style={{background:'black',padding:'0px'}}>
                <div  style={{display:'flex',margin:'auto',gap:'110px'}}>
                    <h2 style={{color:' rgb(59, 130, 246)',paddingLeft:'50px',fontFamily:'monospace'}}>PortFolio</h2>
                   <div style={{display:'flex',gap:'50px',marginLeft:'400px'}}>
                   <Link className='nav-link-custom'  to={'/home'}><h4>Home</h4></Link>
                    <Link className='nav-link-custom' to={'/about'}><h4>About</h4></Link>
                    <Link className='nav-link-custom'  to={'/skills'}><h4>Skills</h4></Link>
                    <Link className='nav-link-custom'  to={'/projects'}><h4>Projects</h4></Link>
                    <Link className='nav-link-custom'  to={'/contact'}><h4>Contact</h4></Link>
                   
                   </div> 
                </div>

            </nav>
    </div>
  )
}

export default All_Links
