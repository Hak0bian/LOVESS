import CleaningHeader from "../components/services/cleaning/CleaningHeader"
import CleaningServices from "../components/services/cleaning/CleaningServices"
import cleaning from '../assets/images/cleaning.png'
import CleaningBooking from "../components/services/cleaning/CleaningBooking"
import CleaningAccordion from "../components/services/cleaning/CleaningAccordion"

const CleaningPage = () => {
  return (
    <>
        <img src={cleaning} />
        <CleaningHeader/>
        <div className="px-4">
            <CleaningBooking />
            <CleaningServices/>
            <CleaningAccordion />
        </div>
    </>
  )
}

export default CleaningPage