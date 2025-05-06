import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';

// import required modules
import { FreeMode, Pagination } from 'swiper/modules';

const AllCompantDetails = () => {
    const coimpanies = [
        {
            id: 1,
            name: "DESCO",
            fullform: "Dhaka Electric Supply Company Limited",
            establishedYear: 1996,
            location: "Dhaka",
            image: "https://i.ibb.co.com/TxgJqDSy/1.png"
        },
        {
            id: 2,
            name: "NESCO",
            fullform: "Northern Electricity Supply Company Limited",
            establishedYear: 2016,
            location: "Rajshahi & Rangpur Division",
            image: "https://i.ibb.co.com/S4FprcPf/2.png"
        },
        {
            id: 3,
            name: "DPDC",
            fullform: "Dhaka Power Distribution Company Limited",
            establishedYear: 2005,
            location: "Dhaka",
            image: "https://i.ibb.co.com/67mtsk1Z/3.webp"
        },
        {
            id: 4,
            name: "WZPDCL",
            fullform: "West Zone Power Distribution Company Limited",
            establishedYear: 2002,
            location: "Khulna, Barishal, Faridpur",
            image: "https://i.ibb.co.com/7tWgvSVz/4.png"
        },
        {
            id: 5,
            name: "BPDB",
            fullform: "Bangladesh Power Development Board",
            establishedYear: 1972,
            location: "Nationwide",
            image: "https://i.ibb.co.com/bMpjs1Wm/5.jpg"
        },
        {
            id: 6,
            name: "Dhaka WASA",
            fullform: "Dhaka Water Supply and Sewerage Authority",
            establishedYear: 1963,
            location: "Dhaka",
            image: "https://i.ibb.co.com/hFphZSWS/6.jpg"
        },
        {
            id: 7,
            name: "Chattogram WASA",
            fullform: "Chattogram Water Supply and Sewerage Authority",
            establishedYear: 1963,
            location: "Chattogram",
            image: "https://i.ibb.co.com/35XTTWrQ/7.jpg"
        },
        {
            id: 8,
            name: "Titas Gas",
            fullform: "Titas Gas Transmission and Distribution Company Limited",
            establishedYear: 1964,
            location: "Dhaka, Narayanganj, Munshiganj, etc.",
            image: "https://i.ibb.co.com/C54KKz7b/8.jpg"
        },
        {
            id: 9,
            name: "Jalalabad Gas",
            fullform: "Jalalabad Gas Transmission and Distribution System Limited",
            establishedYear: 1986,
            location: "Sylhet Division",
            image: "https://i.ibb.co.com/xtwrGCMf/9.jpg"
        },
        {
            id: 10,
            name: "Bakhrabad Gas",
            fullform: "Bakhrabad Gas Distribution Company Limited",
            establishedYear: 1980,
            location: "Comilla, Noakhali, Brahmanbaria",
            image: "https://i.ibb.co.com/5xKzyZDM/10.jpg"
        }
    ];


    return (
        <>
            <div className='text-3xl font-bold text-center mb-5'>
                We are Connected with
            </div>
            <Swiper
                spaceBetween={30}
                freeMode={true}
                pagination={{
                    clickable: true,
                }}
                modules={[FreeMode, Pagination]}
                className="mySwiper"
                breakpoints={{
                    0: {
                      slidesPerView: 1,
                    },
                    640: {
                      slidesPerView: 2,
                    },
                    1024: {
                      slidesPerView: 3,
                    },
                  }}
            >

                {
                    coimpanies.map(company => <SwiperSlide key={company.id}>
                        <div className="card bg-base-100 shadow-sm">
                            <figure className="lg:px-10 lg:pt-10">
                                <img
                                    src={company.image}
                                    className="rounded-xl h-[240px] object-contain" />
                            </figure>
                            <div className="card-body items-center text-center">
                                <h2 className="text-2xl font-bold card-title">{company.name}</h2>
                                <h2 className="text-xl font-semibold card-title">{company.fullform}</h2>
                                <p className='text-[16px]'>Stablished In: {company.establishedYear}</p>
                                <p className='text-[16px]'>Located In: {company.location}</p>
                                
                            </div>
                        </div>
                    </SwiperSlide>)
                }

            </Swiper>
        </>
    );
};

export default AllCompantDetails;

