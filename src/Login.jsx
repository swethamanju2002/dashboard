import React, { useState } from 'react'
import './Login.css';

const Login = ({onlogin}) => {
    const [name, setname] = useState("");
  return (
    <div className="container">
            <div className='login'>
        <h2>Login</h2>
        <input type="text" placeholder='Enter userID' value={name} onChange={(e) => setname(e.target.value)} />
        <button onClick={() => onlogin(name)}>Login</button>
      
    </div>
    </div>
  )
}

export default Login
