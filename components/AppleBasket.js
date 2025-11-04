import React from 'react'

const AppleBasket = ({applecount,basketName}) => {
  return (
    <div className='basket'>
        <h1>
            <span>{applecount} Apple</span>            
        </h1>
        <p>{basketName}</p>
    </div>
  )
}

export default AppleBasket