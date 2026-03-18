import { useState } from 'react'
import './App.css'
import Logo from './assets/roblox-logo.png'

export default function App() {

  return (
    <>
      <main>
        <img src={Logo} alt="" />
        <h2>Queremos Injustissa!</h2>
        <input type="text" placeholder='usuário/Email/Fone' />
        <input type="password" placeholder='Senha'/>
        <button>Entrar</button>
        <button>Logar em outro Dispositivo</button>
        <small>Esqueceu a Senha ou o Usuário?</small>
      </main>
    </>
  )
}

