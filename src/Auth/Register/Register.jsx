import React, { useContext, useEffect, useState } from 'react';
import Navbar from '../../Components/Navbar/Navbar';
import { Link, ScrollRestoration, useLocation, useNavigate } from 'react-router';
import Footer from '../../Components/Footer/Footer';
import { AuthContext } from '../../Context/AuthContext';
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";

const Register = () => {

    const [pass, setPass] = useState(false);
    const [errorMassage, setErrormassage] = useState('');
    const { setUser, createWithEmail, updateuser } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();

    console.log(location);
    useEffect(() => {
        document.title = "Register";
    }, [location.pathname]);

    const handlelogin = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const photo = e.target.photo.value;
        const email = e.target.email.value;
        const password = e.target.password.value;



        setErrormassage('');

        if (!/.{6,}/.test(password)) {
            setErrormassage("Your password should have at least 6 character");
            return;
        }
        else if (!/(?=.*[A-Z])/.test(password)) {
            setErrormassage("Your Password must contain one uppercase latter");
            return;
        }
        else if (!/(?=.*[a-z])/.test(password)) {
            setErrormassage("Your Password must contain one lowercase latter");
            return;
        }
        else if (!/(?=.*\d)/.test(password)) {
            setErrormassage("Your password mist contain a number");
            return;
        }

        else {
            setErrormassage("");
        }

        createWithEmail(email, password)
            .then((userCredential) => {
                const user = userCredential.user;

                updateuser({ displayName: name, photoURL: photo })
                    .then(() => {
                        setUser({ ...user, displayName: name, photoURL: photo });
                        navigate(`${location.state ? location.state : '/'}`);
                    }).catch((error) => {
                        const errorMessage = error.message;
                        setErrormassage(errorMessage);
                    });
            })
            .catch((error) => {
                const errorMessage = error.message;
                setErrormassage(errorMessage);
            });
    }

    return (
        <div className='container mx-auto'>
            <div className='mb-10'>
                <Navbar></Navbar>
            </div>

            <div className=" flex flex-col md:flex-row-reverse  md:rounded-2xl  w-10/12 mx-auto mt-20">
                <div className=" text-center lg:text-left w-full md:w-1/2 bg-[url('https://i.ibb.co.com/JW7LcRQN/lock.jpg')] bg-no-repeat bg-center bg-cover  shadow-xl flex flex-col justify-center " data-aos="flip-right"
                    data-aos-easing="ease-out-cubic"
                    data-aos-duration="2000">
                    <div className="text-center ">
                        <h1 className="text-5xl font-bold text-black">Registe now!</h1>
                        <div className="py-6  text-black opacity-80  space-y-7 font-semibold text-lg ">
                            <p>
                                Your journey of paying easyly starts here!
                            </p>
                            <p>
                                Please login to unlock exclusive access to premium listings,
                                expert insights, and unparalleled hospitality solutions.
                            </p>

                            <p>Team Bill Tracker !</p>
                        </div>
                    </div>

                </div>
                <div className=" card w-full px-5 md:w-1/2 shrink-0 shadow-2xl" data-aos="flip-left"
                    data-aos-easing="ease-out-cubic"
                    data-aos-duration="2000">
                    <div className="">
                        <form onSubmit={handlelogin} className="flex  flex-col  items-center gap-4">
                            {/* name */}
                            <div className='mt-4 '>
                                <label className="label">Name</label>
                                <input
                                    type="text"
                                    className="input"
                                    name='name'
                                    required
                                    placeholder="Name" />
                            </div>
                            {/* Photo */}
                            <div className='mt-4 '>
                                <label className="label">Photo URL</label>
                                <input type="text" className="input "
                                    required
                                    name='photo'
                                    placeholder="Photo URL" />
                            </div>
                            {/* Email */}
                            <div className='mt-4 '>
                                <label className="label">Email</label>
                                <input type="email" className="input "
                                    required
                                    name='email'
                                    placeholder="Email" />
                            </div>
                            {/* Password */}
                            <div className='mt-4 '>
                                <label className="label">Password</label>
                                <div className='relative w-full'>
                                    <input
                                        type={pass? 'text' : "password"}
                                        className="input"
                                        required
                                        name='password'
                                        placeholder="Password" />


                                    <button onClick={() => {setPass(!pass)}} type='button' className='btn-xs absolute top-2.5 right-4'>
                                       {
                                        pass ? <FaRegEyeSlash size={20} /> :  <FaRegEye size={20}/>
                                       }
                                    </button>
                                </div>
                            </div>
                            {
                                errorMassage && <p className='text-red-500 text-xs font-semibold'>{errorMassage}</p>
                            }

                            <button className="btn w-fit mt-3 btn-neutral ">Register</button>

                        </form>
                        <div className='mb-4 text-center mt-3'>
                            <p>Already have an acount? <Link className='text-blue-800 hover:underline' to={'/login'}>Login</Link></p>
                        </div>
                    </div>
                </div>
            </div>
            <div className='mt-20'>
                <Footer></Footer>
            </div>
            <ScrollRestoration></ScrollRestoration>
        </div>
    );
};

export default Register;