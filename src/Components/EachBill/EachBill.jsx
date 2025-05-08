import React, { useContext } from 'react';
import { Link, ScrollRestoration, useLoaderData, useLocation, useParams } from 'react-router';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import { AuthContext } from '../../Context/AuthContext';

const EachBill = () => {
    const { id } = useParams();
    const datas = useLoaderData();
    const location = useLocation();
    const { setPaid, paid, balance, setBalance } = useContext(AuthContext);
    // const {id, name, fullform, establishedYear, location, image, bill_type, amount, due_date} =datas
    const selectedData = datas.find(data => data.id == id);
    console.log(location);
    const handleBalance = () => {
        const newBalance = balance - selectedData.amount;
        setBalance(newBalance);
        setPaid([...paid, selectedData.id])
    }
    return (
        <>
            <div className='container mx-auto'>
                <div className='mb-20'>
                    <Navbar></Navbar>
                </div>
                <div className='flex justify-start items-center lg:gap-8 gap-10 flex-col md:flex-row lg: pl-10 bg-base-200 rounded-3xl py-5'>
                    <div className='relative '>
                        <img className='md:min-w-md object-cover' src={selectedData.image} alt="" />
                        <img className='lg:h-[100px] lg:w-[100px] h-[40px] w-[40px] absolute bottom-2.5 left-48 lg:left-85 bg-base-300' src={selectedData.icon} alt="" />
                    </div>
                    <div className='flex flex-col justify-center items-start px-3 lg:px-0'>
                        <h2 className='font-bold text-2xl mb-2'>Company Name: {selectedData.name}</h2>
                        <p className='text-lg font-semibold mb-2'>Full Form: {selectedData.fullform}</p>
                        <p className='text-lg font-semibold mb-2'>Established at: {selectedData.establishedYear}</p>
                        <p className='text-lg font-semibold mb-4'>Location: {selectedData.location}</p>
                        <p className='text-xl font-semibold mb-2'>Type: {selectedData.bill_type} bill</p>
                        <p className='text-lg font-semibold mb-5'>Due: {selectedData["due_date"]}</p>
                        {
                            (paid.includes(selectedData.id)) ?
                                <div className='flex items-center gap-10'>
                                    <button disabled className='btn btn-soft btn-primary btn-outline'>Pay Bill</button>
                                    <Link to={'/bills'} className='btn btn-soft btn-secondary btn-outline'>Back To All Bills</Link>
                                </div> :
                                <Link to={'/bills'} onClick={handleBalance} className='btn btn-soft btn-primary btn-outline'>Pay Bill</Link>
                        }
                    </div>
                </div>
                <div className='mt-10'>
                    <Footer></Footer>
                </div>
            </div>
            <ScrollRestoration></ScrollRestoration>
        </>
    );
};

export default EachBill;