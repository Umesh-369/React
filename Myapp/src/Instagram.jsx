import React, { useState } from 'react'

const Instagram = () => {
  const [showText,setShowText]=useState('false')

  const showHide=()=>{
    setShowText(prev => !prev)
  }
  return (
    <div>
      <h1>Instagram like feauture</h1>
      <button onDoubleClick={showHide}>Instagram</button>
      {
        showText && <p>Love youu</p>
      }
    </div>
  )
}

export default Instagram
