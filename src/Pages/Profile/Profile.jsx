import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../Context/AuthContext';
import { toast } from 'react-toastify';
import { ScrollRestoration, useLocation, useNavigate } from 'react-router';


const Profile = () => {
    
    const { updateuser, user, setUser } = useContext(AuthContext);
    const [errorMessage, setErrormassage] = useState("");
    const location = useLocation();
    console.log(location);

    useEffect(() => {
        document.title = "Update-Profile";
    }, [location.pathname]);


    const handlesubmit = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const photo = e.target.photo.value;

        updateuser({ displayName: name, photoURL: photo })
            .then(() => {
                setUser({ ...user, displayName: name, photoURL: photo });
                toast.success("Profile Updated Successfully!!");
            }).catch((error) => {
                const errorMessage = error.message;
                setErrormassage(errorMessage);
            });

    }

    return (
        <>
            <div>
                <p className='text-3xl font-bold text-center mt-10 mb-5'>Update Your Profile</p>
            </div>
            <div className=" flex flex-col md:flex-row-reverse  md:rounded-2xl justify-center  gap-10 w-10/12 mx-auto mb-20">
                <div className='flex justify-center flex-col items-center bg-black rounded-2xl px-10 py-10 md:py-0' data-aos="flip-right"
                    data-aos-easing="ease-out-cubic"
                    data-aos-duration="2000">
                    <div>
                        <img className='h-[200px] w-[200px] object-cover rounded-full p-5 border-2 border-green-600' src={user.photoURL} alt="" />
                    </div>
                    <div className='mt-5'>
                        <p className='text-2xl font-bold text-white'>{user.displayName}</p>
                    </div>
                </div>
                <div data-aos="flip-left"
                    data-aos-easing="ease-out-cubic"
                    data-aos-duration="2000"
                >
                    <form onSubmit={handlesubmit} className='flex flex-col gap-5 bg-base-300 p-10 rounded-2xl'>
                        <div className='mt-4 '>
                            <label className="label">Name</label>
                            <input
                                type="text"
                                className="input "
                                required
                                name='name'
                                placeholder="Your Name" />
                        </div>
                        <div>
                            <label className="label">Photo URL</label>
                            <input
                                type="text"
                                className="input"
                                required
                                name='photo'
                                placeholder="Photo URL" />
                        </div>
                        {
                            errorMessage && <p className='text-red-500 text-xs'>{errorMessage}</p>
                        }
                        <div className='text-center'>
                            <button type='submit' className='btn btn-soft btn-primary w-fit '>Update</button>
                        </div>
                    </form>
                </div>
            </div>
            <ScrollRestoration></ScrollRestoration>
        </>
    );
};

export default Profile;