import React from 'react'

export default function Login() {
  return (
    <div>
        <h1>S'authentifier</h1>
        <form>
            <label>Email</label>
            <input type="email" />
            <label>Mot de passe</label>
            <input type="password" />
            <button type='submit'> Log In</button>
        </form>
        
    </div>
  )
}
