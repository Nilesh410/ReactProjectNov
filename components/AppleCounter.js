import Button from "./Button"
import LeftArrow from '../assets/images/left-arrow.png'
import RightArrow from '../assets/images/right-arrow.png'
console.log(LeftArrow);
import AppleBasket from "./AppleBasket"
import './AppleCounter.css'
const AppleCounter=()=> {
  return (
    <section>
        <AppleBasket applecount={10} BasketName="Basket 1" />
        <Button imageurl={LeftArrow}/>
        <Button imageurl={RightArrow}/>
        <AppleBasket applecount={0} BasketName="Basket 2" />
    </section>
  )
}
export default AppleCounter
