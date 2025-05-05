import React, { useEffect } from 'react';
import Aos from 'aos';
import 'aos/dist/aos.css';


const UserAccount = () => {

    useEffect(() => {
        Aos.init({
            duration: 1000,
            once: false,
        });
    }, [])

    return (
        <>
            <div>
                <div className='text-center mb-10'>
                    <p className='text-3xl font-bold mb-3'>Open a  <span className='text-orange-400'>Bill Tracker </span>Account!</p>
                    <p className='text-orange-400 text-lg font-medium'>2 easy step to opne Bill Tracker Account</p>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-10 px-5'>
                    <div className='flex flex-col justify-center items-center' data-aos="fade-right">
                        <div className='bg-base-200 p-5 rounded-3xl'>
                            <img
                                className='w-[120px]'
                                src="https://i.ibb.co.com/r2kW3008/E6q-Hnb-Euc-YVJv-Aom34-NCbb-FZug-SLal-Lof-Pgok-X5w.png" alt="" />
                        </div>
                        <div className='flex flex-col justify-center items-center bg-base-300 p-5 rounded-3xl'>
                            <p className='text-lg text-orange-400'>Step 1</p>
                            <p className='w-8/12 text-center'>Create a Account with email and pass and give your digital picture</p>
                        </div>
                    </div>
                    <div className='flex flex-col justify-center items-center' data-aos="fade-left">
                        <div className='bg-base-200 p-5 rounded-3xl'>
                            <img
                                className='w-[120px]'
                                src="https://i.ibb.co.com/xqSbHnBG/Z4u3s-XSgjt1-DT39wi-VW8-DHy-Ll6-Xn6-Rx-H8398t2-NW.png" alt="" />
                        </div>
                        <div className='flex flex-col justify-center items-center bg-base-300 p-5 rounded-3xl '>
                            <p className='text-lg text-orange-400'>Step 2</p>
                            <p className='w-full text-center px-20 py-3'>Give a strong password for the app </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default UserAccount;

/**
 * https://i.ibb.co.com/r2kW3008/E6q-Hnb-Euc-YVJv-Aom34-NCbb-FZug-SLal-Lof-Pgok-X5w.png
https://i.ibb.co.com/xqSbHnBG/Z4u3s-XSgjt1-DT39wi-VW8-DHy-Ll6-Xn6-Rx-H8398t2-NW.png
 */