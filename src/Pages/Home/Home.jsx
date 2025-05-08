import React, { useEffect } from 'react';
import Banner from '../../Components/Banner/Banner';
import HappyClint from '../../Components/HappyClint/HappyClint';
import UserAccount from '../../Components/UserAccount/UserAccount';
import Accordian from '../../Components/Accordian/Accordian';
import FindUs from '../../Components/Findus/FindUs';
import AllCompantDetails from '../../Components/AllCompantDetails/AllCompantDetails';
import { useLocation } from 'react-router';

const Home = () => {
     const location = useLocation();
     console.log(location);

    useEffect(() => {
        document.title = "Home";
      }, []); 
      
    return (
        <>
            <div>
                <div className='mt-10'>
                    <Banner></Banner>
                </div>
                <div className='mt-20'>
                    <UserAccount></UserAccount>
                </div>
                <div className='mt-20'>
                    <AllCompantDetails></AllCompantDetails>
                </div>
                <div className='mt-20'>
                    <HappyClint></HappyClint>
                </div>
                <div className='mt-20'>
                    <Accordian></Accordian>
                </div>
                <div className='mt-20'>
                    <FindUs></FindUs>
                </div>
            </div>
        </>
    );
};

export default Home;