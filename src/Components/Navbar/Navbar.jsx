import React, { useContext } from 'react';
import logo from "../../assets/logo.png"
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../../Context/AuthContext';



const Navbar = () => {

    const { user, removeUser } = useContext(AuthContext);

    const handleLogOut = () => {
        removeUser()
            .then(() => {
                // Profile updated!
                // ...
            }).catch((error) => {
                // An error occurred
                // ...
            });

    }
    



    const links = <>
        <NavLink className={'mr-5 md:text-lg lg:text-xl font-semibold'} to={'/'}>Home</NavLink>
        <NavLink className={'mr-5 md:text-lg lg:text-xl font-semibold'} to={'/bills'}>Bills</NavLink>
        <NavLink className={'mr-5 md:text-lg lg:text-xl font-semibold'} to={'/profile'}>Profile</NavLink>
    </>
    return (
        <>
            <div className="navbar rounded-xl px-5 py-5 bg-base-300 sticky top-0 z-10000">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-5 space-y-3 shadow">
                            {links}
                        </ul>
                    </div>
                    <div className='flex justify-center items-center gap-2 '>
                        <img className='w-[40px] object-cover' src={logo} alt="" />
                        <a className="font-bold text-xl text-orange-400">Bill tracker</a>
                    </div>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal items-center px-1">
                        {links}
                    </ul>
                </div>
                {
                    user ? <div className="navbar-end flex-col md:flex-row gap-4">
                        <img className='w-12 h-12 object-cover rounded-full' src={user.photoURL} referrerPolicy='no-referrer' alt="" />
                        <button onClick={handleLogOut} className="btn btn-soft text-xl btn-outline btn-primary">
                            Log Out
                        </button>
                    </div> :
                        <div className="navbar-end flex-col md:flex-row gap-4">
                            <Link to={'/login'} className="btn btn-soft text-xl btn-outline btn-primary">Login</Link>
                            <Link to={'/register'} className="btn btn-soft text-xl btn-outline btn-success">Register</Link>
                        </div>
                }


            </div>
        </>
    );
};

export default Navbar;