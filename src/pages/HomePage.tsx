import Accordions from "../components/home/Accordions"
import Advantages from "../components/home/Advantages"
import Header from "../components/home/Header"
import HomeTabContext from "../components/home/HomeTabContext"
import Rating from "../components/Rating"


const HomePage = () => {
  return (
    <>
      <Header />
      <HomeTabContext />
      <Advantages />
      <Rating />
      <Accordions />
    </>
  )
}

export default HomePage