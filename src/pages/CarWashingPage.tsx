import CarWashingHeader from "../components/services/car-washing/CarWashingHeader"
import carWash from '../assets/images/car-washing.png'
import CarWashBooking from "../components/services/car-washing/CarWashBooking"
import CarWashServices from "../components/services/car-washing/CarWashServices"
import CarWashAccordion from "../components/services/car-washing/CarWashAccordion"

const CarWashingPage = () => {
  return (
    <>
        <img src={carWash} />
        <CarWashingHeader/>
        <div className="px-4">
            <CarWashBooking />
            <CarWashServices />
            <CarWashAccordion />
        </div>
    </>
  )
}

export default CarWashingPage