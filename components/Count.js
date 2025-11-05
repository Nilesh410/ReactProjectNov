import { useState } from "react"

const states=[1]
const Count = () => {
   const [count,setCount]=useState(0)
   
   
   console.log("Rerendering")

 const increment=()=>{
          
          // console.log(count)
          setCount(count+1)
          // console.log(count)
          
       }

  return (
    <div style={{textAlign:'center'}}>
       <h1>{count}</h1>
       <button onClick={increment}>Increment</button> 
    </div>
  )
}

export default Count
