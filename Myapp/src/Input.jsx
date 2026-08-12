import React ,{useState}from 'react'

const Input = () => {
    const [name,setName]=useState('')
    const [password,setPassword]=useState('')
  return (
    <div>
      <h1>This is an Input</h1>
      <input type="text" id="" placeholder='Enter your name' 
      value={name} 
      onChange={(e)=>setName(e.target.value)}
      />
    <input type='password' placeholder='Enter your Passowrd' id="" value={password}
        onChange={(e)=>{setPassword(e.target.value)}}
      />
     <p>Name is:{name}</p>
     <p>Password is:{password}</p>
    </div>
    
  )
}

export default Input
