import React from 'react'

const AppleBasket = ({applecount,BasketName}) => {
  return (
    <div className='basket'>
        <h1>
            <span>{applecount} Apple</span>            
            <p>{BasketName}</p>
        </h1>
    </div>
  )
}

export default AppleBasket