import React from 'react'
import { useState } from 'react'

const Darklightmode = () => {

  const [darkMode, setMode] = useState(false )

  function toggleTheme(){
    setMode(!darkMode);
  }

  return (
    <div
    style={{
      display: 'flex',
      backgroundColor: darkMode ? "#121212" : "#ffff",
      alignItems: 'center'
    }
    
    }
    > 
      <button onClick={toggleTheme}>Toggle Mode</button>
    </div>
  )
}

export default Darklightmode
