import ServicesHeader from "../components/services/ServicesHeader"
import services from '../assets/images/services.png'
import Services from "../components/services/Services"
import ServicesAccordion from "../components/services/ServicesAccordion"
import HomeTabContext from "../components/home/HomeTabContext"

const ServicesPage = () => {
  return (
    <>
        <img src={services} />
        <ServicesHeader />
        <Services />
        <HomeTabContext />
        <ServicesAccordion />
    </>
  )
}

export default ServicesPage