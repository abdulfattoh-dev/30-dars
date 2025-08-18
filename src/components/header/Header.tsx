import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../../assets/react.svg'
import { Moon, Sun } from 'lucide-react'

const Header = () => {
    const [dark, setDark] = useState(false);

    useEffect(() => {
        if (dark) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [dark]);

    return (
        <header className='h-15 flex dark:bg-gray-500'>
            <nav className='container flex justify-between items-center'>
                <div>
                    <img src={logo} alt="" />
                </div>
                <ul className='flex gap-12'>
                    <li>
                        <NavLink to={''} end={true}>
                            Register
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={'users'} end={true}>
                            Users
                        </NavLink>
                    </li>
                </ul>
                <button className='cursor-pointer' onClick={() => setDark(!dark)}>{dark ? <Sun /> : <Moon />}</button>
            </nav>
        </header>
    )
}

export default React.memo(Header)