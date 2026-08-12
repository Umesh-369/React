// 11/8/26
import React ,{useState}from 'react'

const Form = () => {
    const [name,setName]=useState('')
    const [email,setEmail]=useState('')
    const [password,setPassword]=useState('')
    const [role,setRole]=useState('Student')

    // To prevent event loop
    const submit=(e)=>{
       e.preventDefault()
       try{
        const data={name,email,password,role}
        localStorage.setItem("Form Data",JSON.stringify(data))
        sessionStorage.setItem("Form Data",JSON.stringify(data))
        alert("Data Saved Successfully")
        setName('')
        setEmail('')
        setPassword('')
        setRole('Student')
       }
       catch(error){
        console.log(error)
      }
    }
  return (
    <div>
     <h1>SignUp Form</h1>
   
      <form onSubmit={submit}> 
        
        <label htmlFor="nameInput">Name</label>
        <br></br>
        <input 
          type="text" 
          placeholder="Enter your name" 
          id="nameInput" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
        /> 
        <br></br>

        <label htmlFor="emailInput">Email</label>
        <br></br>
        <input 
          type="type" 
          type="email"
          placeholder="Enter your email" 
          id="emailInput"
          value={email}
          onChange={(e) => setEmail(e.target.value)} 
        /> 
        <br></br>

        <label htmlFor="passwordInput">Password</label>
        <br></br>
        <input 
          type="password" 
          placeholder="Enter your password" 
          id="passwordInput"
          value={password} 
          onChange={(e) => setPassword(e.target.value)} d
        /> 
        <br></br> 

        <label htmlFor="roleSelect">Role</label>

        <br></br>
        <select 
          id="roleSelect" 
          value={role} 
         
          onChange={(e) => setRole(e.target.value)}
        > 
          <option value="Student">Student</option>
          <option value="Teacher">Teacher</option>
        </select>
        
        <br></br>

        <button type="submit">Submit</button> 
      </form>
    </div>
  )
}

export default Form
