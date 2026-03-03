import { NavLink } from 'react-router-dom'
import logo from '../assets/images/fenixLogo.png'
import { FiMail } from "react-icons/fi";
import { useAppSelector } from '../store/hooks';

const Footer = () => {
    const { categories } = useAppSelector(state => state.categories)
    const { lang } = useAppSelector(state => state.languages)

    return (
        <div className='bg-white flex flex-col gap-6 px-8 py-5 sm:items-center'>
            <img src={logo} className='w-30 self-center' />

            <div className='grid gap-10 sm:grid-cols-2'>
                <div>
                    <h4 className='font-semibold pb-2'>Գլխավոր</h4>
                    <ul className='text-sm flex flex-col gap-2 text-gray-700 w-80'>
                        <li>
                            <NavLink to='/'>Մեր մասին</NavLink>
                        </li>
                        <li>
                            <NavLink to='/services'>Ծառայություններ</NavLink>
                        </li>
                        <li>
                            <NavLink to='/client'>Հաճախորդի համար</NavLink>
                        </li>
                        <li>
                            <NavLink to='/worker'>Մասնագետի համար</NavLink>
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
                    <h4 className='font-semibold pb-2'>Լեգալ</h4>
                    <ul className='text-sm flex flex-col gap-2 text-gray-700 w-80'>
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
            </div>

            <div>
                <h4 className='font-semibold pb-2'>Ծառայություններ</h4>
                <div className='sm:grid grid-cols-2 gap-10'>
                    <ul className='text-sm flex flex-col gap-2 text-gray-700 pb-2 w-80'>
                        {
                            categories?.slice(0, 9).map(c => {
                                return (
                                    <li key={c._id}>
                                        <NavLink to={c.slug}>{c.name?.[lang] || c.name?.hy}</NavLink>
                                    </li>
                                )
                            })
                        }
                    </ul>
                    <ul className='text-sm flex flex-col gap-2 text-gray-700 w-80'>
                        {
                            categories?.slice(9-18).map(c => {
                                return (
                                    <li key={c._id}>
                                        <NavLink to={c.slug}>{c.name?.[lang] || c.name?.hy}</NavLink>
                                    </li>
                                )
                            })
                        }
                    </ul>
                </div>
            </div>

            <div className='w-full flex justify-center'>
                <NavLink to="/contact-us" className='w-100 h-10 rounded-full border border-[#502E90] text-[#502E90] flex justify-center items-center gap-3'>
                    Contact us
                    <FiMail className='mt-0.5' />
                </NavLink>
            </div>

            <p className='uppercase text-sm text-center text-gray-500'>© Fenix 2026. all rights reserved</p>
        </div>
    )
}

export default Footer