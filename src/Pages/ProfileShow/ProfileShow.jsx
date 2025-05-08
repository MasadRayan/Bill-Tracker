import React, { useContext, useEffect } from 'react';
import { AuthContext } from '../../Context/AuthContext';
import { Link, useLocation } from 'react-router';

const ProfileShow = () => {

    const { user } = useContext(AuthContext);
    const name = user.displayName;
    const email = user.email;
    const photo = user.photoURL;
    // console.log(name, photo, email);
    const location = useLocation();
    console.log(location);

    useEffect(() => {
        document.title = "Profile";
    }, [location.pathname]);

    return (
        <div className='mx-2 md:mx-0'>
            <div className='bg-black w-full md:max-w-8/12 lg:max-w-4/12 mx-auto flex flex-col justify-center items-center p-8 my-20 rounded-3xl '>
                <div>
                    <img className='h-[200px] w-[200px] object-cover rounded-full p-5 border-2 border-green-600' src={photo} alt="" />
                </div>
                <div className='mt-5'>
                    <p className='text-2xl font-bold text-white'>Name: {name}</p>
                </div>
                <div className='mt-5'>
                    <p className='text-2xl font-bold text-white'>Email: {email}</p>
                </div>
                <Link to={'/profile/update'} className="btn btn-primary mt-5">Update</Link>

            </div>
        </div>
    );
};

export default ProfileShow;