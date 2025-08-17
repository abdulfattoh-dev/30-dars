import React from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../../assets/react.svg'

const Header = () => {
    return (
        <header className='h-15 flex' style={{ background: 'linear-gradient(135deg,rgba(114, 183, 227, 1) 0%, rgba(153, 91, 180, 1) 100%)' }}>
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
                <div>mode</div>
            </nav>
        </header>
    )
}

export default React.memo(Header)