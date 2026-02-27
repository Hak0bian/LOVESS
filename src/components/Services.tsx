import carWash from '../assets/images/car-wash.png'
import carRemont from '../assets/images/car-service.png'
import education from '../assets/images/edu.png'
import cleanHome from '../assets/images/clean.png'
import computer from '../assets/images/comp-remont.png'
import delivary from '../assets/images/delivery.png'
import animals from '../assets/images/animals.png'
import care from '../assets/images/care.png'
import smart from '../assets/images/smart.png'
import make from '../assets/images/make-up.png'
import { NavLink } from 'react-router-dom'

const Services = () => {
    return (
        <div className='py-10 px-4'>
            <h3 className='text-center text-xl pb-10 capitalize'>Մեր հիմնական ծառայությունների ցանկը</h3>
            <div className='grid grid-cols-2 gap-2 text-sm'>
                <NavLink to='/services/car-wash'>
                    <img src={carWash} className='object-cover rounded-xl w-full min-h-40 aspect-square'/>
                    <p className='text-center pt-1'>Ավտոլվացում</p>
                </NavLink>
                <NavLink to='/services/car-remont'>
                    <img src={carRemont} className='object-cover rounded-xl w-full min-h-40 aspect-square'/>
                    <p className='text-center pt-1'>Տեխսպասարկում</p>
                </NavLink>
                <NavLink to='/services/education'>
                    <img src={education} className='object-cover rounded-xl w-full min-h-40 aspect-square'/>
                    <p className='text-center pt-1'>Կրթություն</p>
                </NavLink>
                <NavLink to='/services/cleaning'>
                    <img src={cleanHome} className='object-cover rounded-xl w-full min-h-40 aspect-square'/>
                    <p className='text-center pt-1'>Մաքրություն</p>
                </NavLink>
                <NavLink to='/services/family-care'>
                    <img src={care} className='object-cover rounded-xl w-full min-h-40 aspect-square'/>
                    <p className='text-center pt-1'>Խնամակալություն</p>
                </NavLink>
                <NavLink to='/services/person-care'>
                    <img src={make} className='object-cover rounded-xl w-full min-h-40 aspect-square'/>
                    <p className='text-center pt-1'>Անձնական Խնամք</p>
                </NavLink>
                <NavLink to='/services/smart-home'>
                    <img src={smart} className='object-cover rounded-xl w-full min-h-40 aspect-square'/>
                    <p className='text-center pt-1'>Խելացի տուն</p>
                </NavLink>
                <NavLink to='/services/computer-remont'>
                    <img src={computer} className='object-cover rounded-xl w-full min-h-40 aspect-square'/>
                    <p className='text-center pt-1'>Համակարգչային ծառ․</p>
                </NavLink>
                <NavLink to='/services/delivery'>
                    <img src={delivary} className='object-cover rounded-xl w-full min-h-40 aspect-square'/>
                    <p className='text-center pt-1'>Բեռնափոխադրում</p>
                </NavLink>
                <NavLink to='/services/animals-care'>
                    <img src={animals} className='object-cover rounded-xl w-full min-h-40 aspect-square'/>
                    <p className='text-center pt-1'>Կենդանիների խնամք</p>
                </NavLink>
            </div>
        </div>
    )
}

export default Services