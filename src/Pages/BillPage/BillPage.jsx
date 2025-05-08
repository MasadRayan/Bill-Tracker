import React, { useContext, useEffect } from 'react';
import { Link, ScrollRestoration, useLoaderData } from 'react-router';
import Navbar from '../../Components/Navbar/Navbar';
import Footer from '../../Components/Footer/Footer';
import { AuthContext } from '../../Context/AuthContext';
import { IoIosArrowDown } from "react-icons/io";

const BillPage = () => {
    const { paid } = useContext(AuthContext);
    const datas = useLoaderData();
    // const {id, name, fullform, establishedYear, location, image, bill_type, amount, due_date} =datas
    useEffect(() => {
        document.title = "All Bills";
      }, []); 

    return (
        <>
            <div className='container mx-auto'>
                <div className='mb-20'>
                    <Navbar></Navbar>
                </div>
                <div className='mb-7 text-center'>
                    <details className="dropdown">
                        <summary className="btn m-1 font-medium text-2xl">All Bills <IoIosArrowDown /></summary>
                        <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm text-xl font-semibold gap-3">
                            <Link to={`/billing/Electricity`}><li>Electric Bill</li></Link>
                            <Link to={`/billing/Water`}><li>Water Bill</li></Link>
                            <Link to={`/billing/Gas`}><li>Gas Bill</li></Link>
                        </ul>
                    </details>
                </div>
                <div className='grid grid-cols-1 gap-8 w-full'>
                    {
                        datas.map(data => (
                            <div key={data.id} className='flex flex-col md:flex-row justify-between items-center bg-base-300 shadow-xl rounded-2xl p-4 px-8'>
                                <div className='flex gap-5 items-center '>
                                    <div className='relative'>
                                        <img src={data.image} alt={data.name} className='rounded-2xl lg:w-40 w-20 h-20 lg:h-40 object-cover' />
                                        <img className='h-[35px] w-[35px] absolute bottom-2 lg:bottom-2.5 lg:left-30 left-10 bg-base-300' src={data.icon} alt="" />
                                    </div>
                                    <div>
                                        <h2 className='font-bold text-2xl'>{data.name}</h2>
                                        <p className='text-lg font-semibold'>Type: {data.bill_type} bill</p>
                                        <p className='text-lg font-semibold'>Due: {data["due_date"]}</p>
                                    </div>
                                </div>
                                <div className='flex  items-center gap-3'>

                                    <div className='flex items-center justify-center flex-col gap-2 lg:gap-5 mt-5 md:mt-0'>
                                        <p className='text-3xl font-semibold text-blue-500'>৳{data.amount}</p>
                                        <Link to={`/bills/${data.id}`} className='btn btn-primary rounded-full'>See Details</Link>
                                    </div>
                                    <div>
                                        {
                                            paid.includes(data.id) && <p className='text-3xl'>
                                                ✅
                                            </p>
                                        }
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>
                <div className='mt-10'>
                    <Footer></Footer>
                </div>
            </div>
            <ScrollRestoration></ScrollRestoration>
        </>
    );
};

export default BillPage;
