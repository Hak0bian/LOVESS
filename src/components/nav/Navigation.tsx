import logo from '../../assets/images/logo.png'
import { SlMenu } from "react-icons/sl";
import { IoEarth } from "react-icons/io5";
import BurgerMenu from './BurgerMenu';
import { useEffect, useState } from 'react';
import { RiCloseLargeFill } from "react-icons/ri";
import { NavLink, useLocation } from 'react-router-dom';

const Navigation = () => {
    const location = useLocation()
    const [burgerIsOpen, setBurgerIsOpen] = useState<boolean>(false)

    useEffect(() => {
        setBurgerIsOpen(false)
    }, [location.pathname])

    return (
        <div className='flex justify-between items-center px-4 sticky top-0 left-0 right-0 z-50 bg-white pb-1 border-b border-[#502E90]'>
            <button onClick={() => setBurgerIsOpen(!burgerIsOpen)}>
                {
                    burgerIsOpen ? <RiCloseLargeFill size={20} /> : <SlMenu size={20} />
                }
            </button>
            <NavLink to='/'>
                <img src={logo} alt="logo" className='w-22 h-17 ml-6' />
            </NavLink>

            <div className='flex items-center gap-1 border border-gray-500 rounded-full px-2 py-0.5 text-sm'>
                <IoEarth />
                <select className='outline-0'>
                    <option value="AM">AM</option>
                    <option value="EN">EN</option>
                    <option value="RU">RU</option>
                </select>
            </div>

            <BurgerMenu burgerIsOpen={burgerIsOpen} />
        </div>
    )
}

export default Navigation