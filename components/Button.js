

const Button=({imageurl,buttonName,clickHandler,children}) =>{
  console.log(children);
  return (
    <button onClick={clickHandler} title={buttonName}>
        <img src={imageurl} alt={buttonName}/>
        <p>{children}</p> 
    </button>
  )
}

export default Button
