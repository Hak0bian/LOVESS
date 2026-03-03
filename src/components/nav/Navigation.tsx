import logo from '../../assets/images/fenixLogo.png'
import { SlMenu } from "react-icons/sl";
import { IoEarth } from "react-icons/io5";
import BurgerMenu from './BurgerMenu';
import { useEffect, useState } from 'react';
import { RiCloseLargeFill } from "react-icons/ri";
import { NavLink, useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { changeLang, type ILanguage } from '../../store/slices/languagesSlice';

const Navigation = () => {
    const location = useLocation()
    const dispatch = useAppDispatch()
    const [burgerIsOpen, setBurgerIsOpen] = useState<boolean>(false)
    const { lang } = useAppSelector(state => state.languages)

    useEffect(() => {
        setBurgerIsOpen(false)
    }, [location.pathname])

    useEffect(() => {
        dispatch(changeLang(lang))
    }, [lang])

    return (
        <div className='flex justify-between items-center px-4 sticky top-0 left-0 right-0 z-50 bg-white border-b border-[#502E90]'>
            <button onClick={() => setBurgerIsOpen(!burgerIsOpen)}>
                {
                    burgerIsOpen ? <RiCloseLargeFill size={20} /> : <SlMenu size={20} />
                }
            </button>
            <NavLink to='/'>
                <img src={logo} alt="logo" className='w-25 h-17 ml-6' />
            </NavLink>

            <div className='flex items-center gap-1 border border-gray-500 rounded-full px-2 py-0.5 text-sm'>
                <IoEarth />
                <select
                    value={lang}
                    onChange={(e) => dispatch(changeLang(e.target.value as ILanguage))}
                    className='outline-0'
                >
                    <option value="hy">AM</option>
                    <option value="en">EN</option>
                    <option value="ru">RU</option>
                </select>
            </div>

            <BurgerMenu burgerIsOpen={burgerIsOpen} />
        </div>
    )
}

export default Navigation