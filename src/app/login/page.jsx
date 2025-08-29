import React from 'react'
import style from './login.module.css'
import { Montserrat } from "next/font/google";



function Login() {
  return (
    
    <div>
      <div className={style.loginContainer}>
        <h1 className={style.tit}>#Respeita o Backoffice</h1>
        <input type="email" placeholder='Email'></input>
        <input type="password" placeholder='Password'></input>
        <button>Entrar</button>
      </div>
    </div>
  )
}

export default Login
