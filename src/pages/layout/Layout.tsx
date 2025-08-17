import React, { lazy } from 'react'
import { Outlet } from 'react-router-dom'

const Header = lazy(() => import('../../components/header/Header'))

const Layout = () => {
    return (
        <div style={{ background: 'linear-gradient(135deg,rgba(114, 183, 227, 1) 0%, rgba(153, 91, 180, 1) 100%)' }}>
            <Header />
            <main>
                <Outlet />
            </main>
        </div>
    )
}

export default React.memo(Layout)
