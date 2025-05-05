import React from 'react';
import Banner from '../../Components/Banner/Banner';
import HappyClint from '../../Components/HappyClint/HappyClint';
import UserAccount from '../../Components/UserAccount/UserAccount';
import Accordian from '../../Components/Accordian/Accordian';

const Home = () => {
    return (
        <>
        <div className='mt-10'>
            <Banner></Banner>
        </div>
        <div className='mt-20'>
            <UserAccount></UserAccount>
        </div>
        <div className='mt-20'>
            <HappyClint></HappyClint>
        </div>
        <div className='mt-20'>
            <Accordian></Accordian>
        </div>
        </>
    );
};

export default Home;