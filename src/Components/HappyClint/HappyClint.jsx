import React, { useEffect } from 'react';
import Aos from 'aos';
import 'aos/dist/aos.css';


const HappyClint = () => {

    useEffect(() => {
        Aos.init({
            duration: 1000,
            once: false, // this enables repeat animations
        });
    }, [])

    const clients = [
        {
            name: "John Doe",
            rating: 4,
            feedback: "Excellent service and support. Highly recommended!",
            company: "Acme Inc.",
            image: "https://i.ibb.co.com/C5CstDWp/young-handsome-business-man-choosing-car-car-showroom.jpg"
        },
        {
            name: "Jane Smith",
            rating: 5,
            feedback: "This app helped me keep track of all my bills in one place — no more missed payments!",
            company: "Techverse",
            image: "https://i.ibb.co.com/Z1GBPjff/amazing-cheerful-business-woman-standing-with-arms-crossed.jpg"
        },
        {
            name: "Michael Lee",
            rating: 3,
            feedback: "The reminders and dashboard have completely streamlined my personal budgeting.",
            company: "Designify",
            image: "https://i.ibb.co.com/vCXhXHt5/portrait-successful-man-having-stubble-posing-with-broad-smile-keeping-arms-folded.jpg"
        }
    ];

    return (
        <div className='mb-10'>
            <h2 className='text-2xl  md:text-4xl font-bold text-center mb-10'>Our Happy <span className='text-orange-400'>Clinents</span></h2>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'>
                {
                    clients.map((client, index) => <div key={index} className="card  bg-base-200 p-5 pt-7 shadow-sm"  data-aos="fade-up">
                        <figure className='bg-base-300 py-4'>
                            <img
                                className='w-full h-[250px] rounded-2xl object-contain'
                                src={client.image}
                                alt="Shoes" />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title text-2xl font-semibold">{client.name}</h2>
                            <p className='text-lg italic font-medium'>{client.feedback}</p>
                            <div className='flex items-center mt-2 w-1/3'>
                                <p className='text-orange-400 font-medium mr-2 '>Rating:</p>
                                <div className='flex'>
                                    {Array.from({ length: 5 }, (_, i) => (
                                        <span key={i}>
                                            {i < client.rating ? '⭐' : '☆'}
                                        </span>
                                    ))}
                                </div>
                            </div>

                        </div>

                    </div>)
                }
            </div>
        </div>
    );
};

export default HappyClint;