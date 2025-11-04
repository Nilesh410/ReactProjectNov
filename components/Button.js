

const Button=({imageurl,buttonName,clickHandler}) =>{
  return (
    <button onClick={clickHandler} title={buttonName}>
        <img src={imageurl} alt={buttonName}/>
    </button>
  )
}

export default Button
