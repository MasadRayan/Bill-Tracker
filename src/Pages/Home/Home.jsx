import React from 'react';
import Banner from '../../Components/Banner/Banner';
import HappyClint from '../../Components/HappyClint/HappyClint';

const Home = () => {
    return (
        <>
        <div className='mt-10'>
            <Banner></Banner>
        </div>
        <div className='mt-20'>
            <HappyClint></HappyClint>
        </div>
        </>
    );
};

export default Home;