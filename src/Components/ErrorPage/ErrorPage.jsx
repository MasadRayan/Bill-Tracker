import React from 'react';
import errorImage from '../../assets/error.png'
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div className='container mx-auto '>
            <div
                style={{
                    backgroundImage: `url(${errorImage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                }}
                className="w-full mx-auto min-h-screen flex items-center justify-center max-w-[250px] md:max-w-[800px] h-[250px] md:min-h-screen"
            >
                <div className='flex flex-col justify-center items-center lg:pb-30'>
                    <h1 className='text-2xl font-bold bg-opacity-50 pb-2 rounded'>
                        Oops! Page not found.
                    </h1>
                    <Link to={'/'} className='btn btn-neutral'> Back to Home</Link>
                </div>
            </div>

        </div>
    );
};

export default ErrorPage;