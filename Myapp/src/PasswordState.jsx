// Tuesday 11/8/26
import React,{useState} from 'react'

const PasswordState = () => {
 const [showPassword,setShowPassword] = useState(false)
 const [inputPass,setInputPass]=useState('')

 const showHide=()=>{
    setShowPassword(showPassword => !showPassword)
 }
    return (
    <div>
      <h1>This is Passowrd Example</h1>
      <input type={showPassword ? "text" :"password"} name="" id="" value={inputPass}
      onChange={(e)=>setInputPass(e.target.value)}/>
      <button onClick={showHide}>
          {showPassword?"Hide":"Show"}
      </button>
    </div>
  )
}

export default PasswordState
