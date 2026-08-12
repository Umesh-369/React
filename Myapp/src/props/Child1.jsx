import React from 'react'

const Child1 = (props) => { //({asset})
  return (
    <div>
       This is from Child 1
       <p>{props.asset}</p>  
      {/* {asset} */}
    </div>
  )
}

export default Child1
