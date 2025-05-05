import React from 'react';

const Accordian = () => {
    return (
        <>
            <div className='flex flex-col justify-center items-center gap-8 mb-40'>
                <div>
                    <p className='text-3xl font-bold text-center'>
                        Common questions about <span className='text-orange-400'>Bill Tracker</span>
                    </p>
                </div>
                <div className="join join-vertical bg-base-100">
                    <div className="collapse collapse-arrow join-item border-base-300 border-y py-3">
                        <input type="radio" name="my-accordion-4" defaultChecked />
                        <div className="collapse-title font-semibold text-2xl">How do I create an account?</div>
                        <div className="collapse-content text-lg">Click the "Register" button in the top right corner and follow the registration process and than you can also LogIn </div>
                    </div>
                    <div className="collapse collapse-arrow join-item border-base-300 border-y py-3">
                        <input type="radio" name="my-accordion-4" />
                        <div className="collapse-title font-semibold text-2xl">What services do <span className='text-orange-400'>Bill Tracker</span> provide?</div>
                        <div className="collapse-content text-lg">Bill Tracker is a bill management system. Here a person can track all his bill and expenses. We collaborate with Gas, Current, Water service provider </div>
                    </div>
                    <div className="collapse collapse-arrow join-item border-base-300 border-y py-3">
                        <input type="radio" name="my-accordion-4" />
                        <div className="collapse-title font-semibold text-2xl"> If I forgot my password. What should I do?</div>
                        <div className="collapse-content text-lg">Click on "Forgot Password" on the login page than you will get a mail in your Email box tha you can update your existing password.</div>
                    </div>
                    <div className="collapse collapse-arrow join-item border-base-300 border-y py-3">
                        <input type="radio" name="my-accordion-4" />
                        <div className="collapse-title font-semibold text-2xl">How do I update my profile information?</div>
                        <div className="collapse-content text-lg">Go to "Profile" settings and give your Name and Photo URL to make changes.</div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Accordian;