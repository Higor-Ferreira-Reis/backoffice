import React from 'react'
import style from './navbar.module.css'

function Navbar() {
  return (
    <div>
      <div className={style.barnav}>
        <header>
          
            <ul>
                <li><a href="">Inicio</a></li>
                <li><a href="">Sobre</a></li>
                <li><a href="">Sistemas</a></li>
                <li><a href="">Kanban</a></li>
                <li><a href="">Elenco</a></li>
            </ul>
        </header>
      </div>
    </div>
    
  )
}

export default Navbar
