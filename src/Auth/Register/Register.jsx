import React, { useContext, useState } from 'react';
import Navbar from '../../Components/Navbar/Navbar';
import { Link } from 'react-router';
import Footer from '../../Components/Footer/Footer';
import { AuthContext } from '../../Context/AuthContext';

const Register = () => {

    const[errorMassage, setErrormassage] = useState('');
    const {setUser, createWithEmail} = useContext(AuthContext);


    const handlelogin  = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const photo = e.target.photo.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        createWithEmail(email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            setUser(user);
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
                            <div className='mt-4 '>
                                <label className="label">Name</label>
                                <input 
                                type="text"
                                className="input"
                                name='name' 
                                required
                                placeholder="Name" />
                            </div>
                            <div className='mt-4 '>
                                <label className="label">Photo URL</label>
                                <input type="text" className="input "  
                                required
                                name='photo'
                                placeholder="Photo URL" />
                            </div>
                            <div className='mt-4 '>
                                <label className="label">Email</label>
                                <input type="email" className="input "  
                                required
                                name='email'
                                placeholder="Email" />
                            </div>
                            <div className='mt-4'>
                                <label className="label">Password</label>
                                <input type="password" className="input"  
                                required
                                name='password'
                                placeholder="Password" />
                            </div>
                           
                            <button className="btn w-fit mt-3 btn-neutral ">Register</button>
                            
                            <div className='mb-4'>
                                <p>Already have an acount? <Link className='text-blue-800 hover:underline' to={'/login'}>Login</Link></p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <div className='mt-20'>
                <Footer></Footer>
            </div>
        </div>
    );
};

export default Register;