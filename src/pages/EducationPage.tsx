import EducationHeader from "../components/services/education/EducationHeader"
import EducationServices from "../components/services/education/EducationServices"
import educ from '../assets/images/education.png'
import EduAccordion from "../components/services/education/EduAccordion"
import EducationBooking from "../components/services/education/EducationBooking"

const EducationPage = () => {
  return (
    <>
        <img src={educ} />
        <EducationHeader />
        <div className="px-4">
            <EducationBooking />
            <EducationServices />
            <EduAccordion />
        </div>
    </>
  )
}

export default EducationPage