import React,{useState} from 'react'

const TabSwitch = () => {
 const [activeTab,setActiveTab]=useState('Home')
  return (
    <div>
     <button onClick={setActiveTab=>('Home')}>Home</button> 
     <button onClick={setActiveTab=>('About')}>About</button>     
     <button onClick={setActiveTab=>('Contact')}>Contact</button>

     activeTab==='Home' && <h1>Welcome to Home</h1>        
     activeTab==='About' && <h1>Welcome to About</h1>
     activeTab==='Contact' && <h1>Welcome to Contact</h1> 
    </div>
  )
}

export default TabSwitch
