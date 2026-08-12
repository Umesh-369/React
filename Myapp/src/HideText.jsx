import React ,{useState}from 'react'

const HideText = () => {
    const [showText,setShowText]=useState(false)
     
     const showHide=()=>{
        setShowText(prev => !prev)
     }
  return (
    <div>
      <h1>This is simple Accrodation Example</h1>
      <button onClick={showHide} > What is React</button>
      {
        showText && (<img src="https://i.pinimg.com/736x/bf/95/34/bf953419d76bf747cba69b55e6e03957.jpg"></img> )
      }
    </div>
  )
}

export default HideText
