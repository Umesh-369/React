// Tuesday 11/8/26
import React, { useState,useEffect } from 'react'

const UseState = () => {
  const[count,setCount]=useState(0)
  const[type,setType]=useState("Even")
//  Arrow Function
  const inc=()=> {
    setCount(count=>count+1)
  }
 
  const dec=()=>{
    setCount(count=>count-1)
  }
 
 useEffect(()=>{
    if(count%2==0){
      setType("Even")
    }
    else{
      setType("Odd")
    }
 },[count])


  return (
    <div>
     <h1>This is a useState Example</h1>
     <p>Count:{count}</p>
     <p>Type is:{type}</p>
     <button onClick={inc}>Increment</button>
     <button onClick={dec}>Decrement</button>
    </div>
  )
}

export default UseState
