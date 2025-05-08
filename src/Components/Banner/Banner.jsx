import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import bg from '../../assets/bd1.jpg'

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';


// import required modules
import { Pagination, Navigation } from 'swiper/modules';
import { Link } from 'react-router';

export default function App() {
    return (
        <>
            <div className='mx-3 md:mx-0'>
                <Swiper
                    slidesPerView={1}
                    spaceBetween={30}
                    loop={true}
                    pagination={{
                        clickable: true,
                    }}
                    navigation={true}
                    modules={[Pagination, Navigation]}
                    className="mySwiper"
                >
                    <SwiperSlide>
                        <div className="bg-[url(https://www.gorspa.org/wp-content/uploads/iStock-2021-payments-scaled.jpg)] w-full h-[400px] md:h-[500px] lg:h-[700px] bg-cover bg-center  rounded-2xl bg-no-repeat flex justify-center items-center">
                            <div className="bg-gradient-to-r  from-gray-900 p-4  rounded-2xl w-full h-full flex flex-col justify-center items-center">
                                <div>
                                    <h1 className=" md:text-5xl text-white font-extrabold md:w-[750px] text-center text-opacity-100 font-roboto">
                                        Pay all of yours bill by using   <span className="text-orange-400">Bill Tracker</span>
                                    </h1>
                                    <p className="text-lg font-medium md:w-[750px] text-center text-white opacity-80 mt-2">
                                        Our bill management system is a comprehensive platform designed to help individuals and businesses effortlessly track, organize, and pay their bills on time.
                                    </p>
                                </div>
                                <div>
                                    <Link to={'/bills'} className='btn text-lg  mt-5 bg-white w-[100px] h-[100px] rounded-full hover:bg-gradient-to-b from-blue-400 to-white shadow-[0px_0px_22px_-25px_#FFFFFF,0px_0px_20px_0px_#FFFFFF,0px_0px_30px_0px_#E60073,0px_0px_40px_0px_#E60073,0px_0px_50px_0px_#E60073,0px_0px_60px_0px_#E60073,0px_0px_70px_0px_#E60073]'>All Bills</Link>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="bg-[url(https://www.gorspa.org/wp-content/uploads/iStock-2021-payments-scaled.jpg)] w-full h-[400px] md:h-[500px] lg:h-[700px] bg-cover bg-center  rounded-2xl bg-no-repeat flex justify-center items-center">
                            <div className="bg-gradient-to-r  from-gray-900 p-4  rounded-2xl w-full h-full flex flex-col justify-center items-center">
                                <div>
                                    <h1 className=" md:text-5xl text-white font-extrabold md:w-[750px] text-center text-opacity-100 font-roboto">
                                        Pay your gas bill here by using<span className="text-orange-400">Bill Tracker</span>
                                    </h1>
                                    <p className="text-lg font-medium md:w-[750px] text-center text-white opacity-80 mt-2">
                                        Our bill management system is a comprehensive platform designed to help individuals and businesses effortlessly track, organize, and pay their bills on time.
                                    </p>
                                </div>
                                <div>
                                    <Link to={'/billing/Electricity'} className='btn text-lg  mt-5 bg-white w-[100px] h-[100px] rounded-full hover:bg-gradient-to-b from-blue-400 to-white shadow-[0px_0px_22px_-25px_#FFFFFF,0px_0px_20px_0px_#FFFFFF,0px_0px_30px_0px_#E60073,0px_0px_40px_0px_#E60073,0px_0px_50px_0px_#E60073,0px_0px_60px_0px_#E60073,0px_0px_70px_0px_#E60073]'>Electricity Bills</Link>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="bg-[url(https://www.gorspa.org/wp-content/uploads/iStock-2021-payments-scaled.jpg)] w-full h-[400px] md:h-[500px] lg:h-[700px] bg-cover bg-center  rounded-2xl bg-no-repeat flex justify-center items-center">
                            <div className="bg-gradient-to-r  from-gray-900 p-4  rounded-2xl w-full h-full flex flex-col justify-center items-center">
                                <div>
                                    <h1 className=" md:text-5xl text-white font-extrabold md:w-[750px] text-center text-opacity-100 font-roboto">
                                        Pay your current bill by using   <span className="text-orange-400">Bill Tracker</span>
                                    </h1>
                                    <p className="text-lg font-medium md:w-[750px] text-center text-white opacity-80 mt-2">
                                        Our bill management system is a comprehensive platform designed to help individuals and businesses effortlessly track, organize, and pay their bills on time.
                                    </p>
                                </div>
                                <div>
                                    <Link to={'/billing/Water'} className='btn text-lg  mt-5 bg-white w-[100px] h-[100px] rounded-full hover:bg-gradient-to-b from-blue-400 to-white shadow-[0px_0px_22px_-25px_#FFFFFF,0px_0px_20px_0px_#FFFFFF,0px_0px_30px_0px_#E60073,0px_0px_40px_0px_#E60073,0px_0px_50px_0px_#E60073,0px_0px_60px_0px_#E60073,0px_0px_70px_0px_#E60073]'>Water Bills</Link>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="bg-[url(https://www.gorspa.org/wp-content/uploads/iStock-2021-payments-scaled.jpg)] w-full h-[400px] md:h-[500px] lg:h-[700px] bg-cover bg-center  rounded-2xl bg-no-repeat flex justify-center items-center">
                            <div className="bg-gradient-to-r  from-gray-900 p-4  rounded-2xl w-full h-full flex flex-col justify-center items-center">
                                <div>
                                    <h1 className=" md:text-5xl text-white font-extrabold md:w-[750px] text-center text-opacity-100 font-roboto">
                                        Pay your current bill by using   <span className="text-orange-400">Bill Tracker</span>
                                    </h1>
                                    <p className="text-lg font-medium md:w-[750px] text-center text-white opacity-80 mt-2">
                                        Our bill management system is a comprehensive platform designed to help individuals and businesses effortlessly track, organize, and pay their bills on time.
                                    </p>
                                </div>
                                <div>
                                    <Link to={'/billing/Gas'} className='btn text-lg  mt-5 bg-white w-[100px] h-[100px] rounded-full hover:bg-gradient-to-b from-blue-400 to-white shadow-[0px_0px_22px_-25px_#FFFFFF,0px_0px_20px_0px_#FFFFFF,0px_0px_30px_0px_#E60073,0px_0px_40px_0px_#E60073,0px_0px_50px_0px_#E60073,0px_0px_60px_0px_#E60073,0px_0px_70px_0px_#E60073]'>Gas Bills</Link>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </>
    );
}
