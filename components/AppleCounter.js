import Button from "./Button"
import AppleBasket from "./AppleBasket"
import './AppleCounter.css'



// import LeftArrow from '../assets/images/left-arrow.png'
// import RightArrow from '../assets/images/right-arrow.png'
const LeftArrow=new URL('../assets/images/left-arrow.png',import.meta.url)
const RightArrow=new URL('../assets/images/right-arrow.png',import.meta.url)

const totalAppleCount=10
let rightAppleCount=0
let leftAppleCount=totalAppleCount-rightAppleCount

const AppleCounter=({root})=> {
  const leftClickHandler=()=>{
            if(rightAppleCount>0)
            {
              leftAppleCount++
              rightAppleCount--;
              console.log(leftAppleCount);
              console.log(rightAppleCount);
              root.render(<AppleCounter root={root}/>)
            }
         
        }
  const rightClickHandler=()=>{
         if(leftAppleCount>0)
         {
           rightAppleCount++;
           leftAppleCount--;
           console.log(leftAppleCount);
           console.log(rightAppleCount);
           root.render(<AppleCounter root={root}/>)
         }
  }
  return (
    <section>
        <AppleBasket applecount={leftAppleCount} basketName="Basket 1" />
        <Button clickHandler={leftClickHandler} imageurl={LeftArrow} buttonName="Left Arrow"/>
        <Button clickHandler={rightClickHandler} imageurl={RightArrow} buttonName="Right Arrow"/>
        <AppleBasket applecount={rightAppleCount} basketName="Basket2" />
    </section>
  )
}
export default AppleCounter
