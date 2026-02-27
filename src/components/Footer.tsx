import { NavLink } from 'react-router-dom'
import logo from '../assets/images/logo.png'
import { FiMail } from "react-icons/fi";

const Footer = () => {
    return (
        <div className='bg-white flex flex-col gap-6 px-8 py-5'>
            <img src={logo} className='w-30 self-center'/>

            <div>
                <h4 className='font-semibold pb-2'>Գլխավոր</h4>
                <ul className='text-sm flex flex-col gap-2 text-gray-700'>
                    <li>
                        <NavLink to='/'>Մեր մասին</NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>Ծառայություններ</NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>Հաճախորդի համար</NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>Մասնագետի համար</NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>Բիզնես մասնագետի համար</NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>Բլոգ</NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>Կապ մեզ հետ</NavLink>
                    </li>
                </ul>
            </div>

            <div>
                <h4 className='font-semibold pb-2'>Ծառայություններ</h4>
                <ul className='text-sm flex flex-col gap-2 text-gray-700'>
                    <li>
                        <NavLink to='/'>Ավտոլվացում</NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>Տեխսպասարկում</NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>Կրթություն</NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>Մաքրություն</NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>Տան վերանորոգում</NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>Այգեգործություն</NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>Անվտ. համակարգերի սպասարկում</NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>Համակարգչային ծառայություններ</NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>Բեռնափոխադրում</NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>Կենդանիների խնամք</NavLink>
                    </li>
                </ul>
            </div>

            <div>
                <h4 className='font-semibold pb-2'>Լեգալ</h4>
                <ul className='text-sm flex flex-col gap-2 text-gray-700'>
                    <li>
                        <NavLink to='/'>Վճարման քաղաքականություն</NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>Գաղտնիության քաղաքականություն</NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>Օգտագործման պայմաններ</NavLink>
                    </li>
                </ul>
            </div>

            <NavLink to="/contact-us" className='w-full h-10 rounded-full border border-[#502E90] text-[#502E90] flex justify-center items-center gap-3'>
                Contact us
                <FiMail className='mt-0.5'/>   
            </NavLink>

            <p className='uppercase text-sm text-center text-gray-500'>© Lovess 2026. all rights reserved</p>

        </div>
    )
}

export default Footer