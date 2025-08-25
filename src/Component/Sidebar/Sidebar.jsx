import React from 'react'
import './Sidebar.css'
import profile_photo from '../../assets/Firefly 20250721134832.png'
const Sidebar = () => {
  return (
    <div>
      <div class="sidebar">
      
       <img src={ profile_photo} alt="" />
        <h2>Roja R</h2>
        <h3>Full Stack Developer</h3>
        <p>Full-Stack Developer with a focus on building efficient, user-friendly applications and continuously learning new technologies..</p>
       
       <div class=" social-icons m-auto mt-3">
                    <a href="#insta" class="ms-2 prop fs-2"><i class="bi bi-instagram"></i></a>
                    <a href="#fb" class="ms-2 prop fs-2"><i class="bi bi-facebook"></i></a>
                    <a href="#lk" class="ms-2 prop fs-2"><i class="bi bi-linkedin"></i></a>
                    <a href="#git" class="ms-2 prop fs-2"><i class="bi bi-github"></i></a>
                </div>
    </div>
    </div>
  )
}

export default Sidebar
