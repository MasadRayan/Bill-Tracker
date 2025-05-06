import React, { useContext } from 'react';
import { useLoaderData, useParams } from 'react-router';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import { AuthContext } from '../../Context/AuthContext';

const EachBill = () => {
    const { id } = useParams();
    const datas = useLoaderData();
    const { setPaid, balance, setBalance } = useContext(AuthContext);
    // const {id, name, fullform, establishedYear, location, image, bill_type, amount, due_date} =datas
    const selectedData = datas.find(data => data.id == id);
    // console.log(selectedData);

    const handleBalance = () => {
        const newBalance = balance - selectedData.amount;
        setBalance(newBalance);
    }

    return (
        <>
            <div className='container mx-auto'>
                <div className='mb-20'>
                    <Navbar></Navbar>
                </div>
                <div className='flex justify-start items-center lg:gap-8 gap-10 flex-col md:flex-row bg-base-200 rounded-3xl py-5'>
                    <div>
                        <img className='min-w-md object-cover' src={selectedData.image} alt="" />
                    </div>
                    <div className='flex flex-col justify-center items-start '>
                        <h2 className='font-bold text-2xl mb-2'>Company Name: {selectedData.name}</h2>
                        <p className='text-lg font-semibold mb-2'>Full Form: {selectedData.fullform}</p>
                        <p className='text-lg font-semibold mb-2'>Established at: {selectedData.establishedYear}</p>
                        <p className='text-lg font-semibold mb-4'>Location: {selectedData.location}</p>
                        <p className='text-xl font-semibold mb-2'>Type: {selectedData.bill_type} bill</p>
                        <p className='text-lg font-semibold mb-5'>Due: {selectedData["due_date"]}</p>
                        <div className='flex items-center gap-20'>
                            <button onClick={handleBalance} className='btn btn-soft btn-primary btn-outline'>Pay Bill</button>
                        </div>
                    </div>
                </div>
                <div className='mt-10'>
                    <Footer></Footer>
                </div>
            </div>
        </>
    );
};

export default EachBill;