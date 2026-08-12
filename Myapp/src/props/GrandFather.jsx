import React from 'react'
import Child1 from './Child1.jsx'
import Child2 from './Child2.jsx'
import Student from '../Student.jsx'
// Making Grandfather as parent component and Child1 and Child2 as child components
const GrandFather = () => {
    const student={
        name:"Peter Parker",
        age:20,
        city:"New York"
    }
    const number=[10,20,30,40,50]
  const land=10/2;
    return (
    <div>
      <h1>This is from GrandParent</h1>
      <hr />
      
      <Child1 asset={land} />
      <hr />
      <Child2 asset={land} />

      <hr />
      <Student asset={land} people={student} number={number}/>

    </div>
  )
}

export default GrandFather
