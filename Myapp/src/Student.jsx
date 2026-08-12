import React from 'react'
import Ironman from './Ironman'

function Student({asset, people,number} = {}){
    return(
        <>
        <h1>Hello i am SpiderMan</h1>
        <Ironman Tree={asset} />
        <p>{people.name}</p>
        <p>{people.age}</p>
        <p>{people.city}</p>
        
        <div>
            {number.map(number => {
                return(
                    <p>{number}</p>
                )
            })}

        </div>

        <div>
            {
           number.reduce((a,b) => a + b, 0)
            }
        </div>
        </>
        
    )
}
export default Student