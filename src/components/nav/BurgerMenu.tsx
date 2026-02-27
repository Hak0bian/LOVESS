import { NavLink } from "react-router-dom"


const BurgerMenu = ({ burgerIsOpen }: { burgerIsOpen: boolean }) => {
    return (
        <div className={`fixed top-18 left-0 w-screen h-screen overflow-y-auto px-5 pt-10 z-5 bg-white border-t border-gray-400
        transform transition-transform duration-300 ease-in-out ${burgerIsOpen ? "translate-x-0" : "-translate-x-full"}
    `}>
            <div>
                <ul className="flex flex-col gap-3">
                    <li>
                        <NavLink to='/services'>Ծառայություններ</NavLink>
                    </li>
                    <li>
                        <NavLink to='/client'>Հաճախորդ</NavLink>
                    </li>
                    <li>
                        <NavLink to='/worker'>Մասնագետ</NavLink>
                    </li>
                    <li>
                        <NavLink to=''>Բլոգ</NavLink>
                    </li>
                    <li>
                        <NavLink to='/contact-us'>Կապ</NavLink>
                    </li>
                </ul>
            </div>
        </div>
    )
}

export default BurgerMenu