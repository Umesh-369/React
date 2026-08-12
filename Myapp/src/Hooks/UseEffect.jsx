import React,{useState,useEffect} from 'react'

const UseEffect = () => {
    const [data,setData]=useState([])

  const fetchData=async()=>{
    try{
     await fetch('https://jsonplaceholder.typicode.com/users')
     .then(res =>res.json())  //promise chaining => .then
     .then(datas=>setData(datas))
    }
    catch(error){
        console.log(error)
    }
  }
    
  // fetchData()
  useEffect(()=>{
   fetchData()
  },[])
  console.log(data)


  return (
    <div>
      <h1>This is an useEffect</h1>
      {
        data.map((user)=>{
          return(
            <>
             <p>{user.name}</p>
             <p>{user.email}</p>

            </>
          )
        })
      }
    </div>
  )
}

export default UseEffect
