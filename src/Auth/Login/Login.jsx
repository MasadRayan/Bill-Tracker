import React, { useContext, useEffect, useRef, useState } from 'react';
import Navbar from '../../Components/Navbar/Navbar';
import { Link, ScrollRestoration, useLocation, useNavigate } from 'react-router';
import Footer from '../../Components/Footer/Footer';
import { AuthContext } from '../../Context/AuthContext';
import { toast } from 'react-toastify';
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";

const Login = () => {

    const [pass, setPass] = useState(false);
    const [errorMessage, setErrormassage] = useState("");
    const location = useLocation();
    const { signInUser, setUser, forgetPass, googleSignIn } = useContext(AuthContext);
    const navigate = useNavigate()
    const emailRef = useRef();

    console.log(location);
    useEffect(() => {
        document.title = "Login";
    }, [location.pathname]);

    const handlelogin = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;



        setErrormassage("");

        signInUser(email, password)
            .then((userCredential) => {
                // Signed in 
                const user = userCredential.user;
                setUser(user);
                navigate(`${location.state ? location.state : '/'}`);
            })
            .catch((error) => {
                const errorMessage = error.message;
                setErrormassage(errorMessage);
            });
    }

    const handleforgetpass = () => {
        const email = emailRef.current.value;

        forgetPass(email)
            .then(() => {
                toast.success("A reset email is sent to your Email Address")
            })
            .catch((error) => {
                const errorMessage = error.message;
                setErrormassage(errorMessage);
            });

    }
    const handleGoogleSignIn = () => {
        googleSignIn()
            .then((userCredential) => {
                // Signed up 
                const user = userCredential.user;
                setUser(user);
                navigate(`${location.state ? location.state : '/'}`);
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
                        <h1 className="text-5xl font-bold text-black">Login now!</h1>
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

                    <form onSubmit={handlelogin} className="flex  flex-col  items-center gap-4">
                        {/* email */}
                        <div className='mt-4 '>
                            <label className="label">Email</label>
                            <input
                                type="email"
                                className="input "
                                required
                                name='email'
                                ref={emailRef}
                                placeholder="Email" />
                        </div>
                        {/* password */}
                        <div className='mt-4 '>
                            <label className="label">Password</label>
                            <div className='relative w-full'>
                                <input
                                    type={pass ? 'text' : "password"}
                                    className="input"
                                    required
                                    name='password'
                                    placeholder="Password" />


                                <button onClick={() => { setPass(!pass) }} type='button' className='btn-xs absolute top-2.5 right-4'>
                                    {
                                        pass ? <FaRegEyeSlash size={20} /> : <FaRegEye size={20} />
                                    }
                                </button>
                            </div>
                        </div>
                        <div><a onClick={handleforgetpass} className="link link-hover">Forgot password?</a></div>
                        {
                            errorMessage && <p className='text-red-500 text-xs font-semibold'>{errorMessage}</p>
                        }
                        <button type='submit' className="btn w-fit  btn-neutral ">Login</button>

                    </form>
                    <div className="flex mt-5 flex-col  items-center gap-4">
                        <div className='gap-2 flex justify-center items-center'>
                            <hr className='w-10 md:w-12 lg:w-20' />
                            <h1 className='text-lg font-semibold'>Login With</h1>
                            <hr className='w-10 md:w-12 lg:w-20' />
                        </div>
                        <div className='w-8/12 mx-auto space-y-4 pl-4  flex flex-col justify-center items-center'>
                            {/* Google */}
                            <button onClick={handleGoogleSignIn} className="btn bg-white text-black border-[#e5e5e5]">
                                <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                                Login with Google
                            </button>
                        </div>
                        <div className='mb-4'>
                            <p>New to this website? <Link className='text-blue-800 hover:underline' to={'/register'}>Register</Link></p>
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

export default Login;




