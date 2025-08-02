import React from 'react'
import Login from './Login';
import { useState } from 'react';
import Dashboard from './dashboard';

const App = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user ,setuser] = useState("");
  return (
    <>
      {loggedIn ? (
        <Dashboard name={user} />
        ):(
        <Login onlogin={(username) => {
          setLoggedIn(true);
          setuser(username);
        }} />
        )}
    </>
  );
}

export default App
