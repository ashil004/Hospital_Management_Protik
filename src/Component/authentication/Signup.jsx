import React from 'react';
import signup from './signup.json'
import Lottie from 'lottie-react';
import { Link } from 'react-router-dom';
const Signup = () => {
    return (
        <div className='p-12 w-[90%] mx-auto' >

            <div className=' '>
                <Link to='/'><img className='rounded-xl w-24 h-24' src="https://i.ibb.co.com/jYPgnCg/Whats-App-Image-2025-02-10-at-15-16-31-66754e05.jpg" alt="logo" /></Link>

            </div>

            <div className=' flex justify-between items-center    ' >
                <div className='w-full max-w-sm space-y-6 '>

                    <div className="relative w-full">
                        <input
                            className="peer h-14 w-full border-2 border-orange-300 bg-blue-100 px-2 pt-5 text-cyan-700 focus:outline-none focus:border-orange-300 dark:bg-blue-500/20 rounded-xl"
                            type="email"
                            id="navigate_ui_input_55"
                            placeholder=""
                            aria-label="Email"
                        />
                        <label
                            className="absolute left-2 top-0.5 text-xs text-cyan-700 duration-300 
            peer-placeholder-shown:left-2 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 
            peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 
            peer-focus:left-2 peer-focus:top-0.5 peer-focus:-translate-y-0 
            peer-focus:text-xs peer-focus:text-cyan-700"
                            htmlFor="navigate_ui_input_55"
                        >
                            Email
                        </label>
                    </div>
                    <div className="relative w-full">
                        <input
                            className="peer h-14 w-full border-2 border-orange-300 bg-blue-100 px-2 pt-5 text-cyan-700 focus:outline-none focus:border-orange-300 dark:bg-blue-500/20 rounded-xl"
                            type="file"
                            id="navigate_ui_input_55"
                            placeholder=""
                            aria-label="Photos"
                        />
                        <label
                            className="absolute left-2 top-0.5 text-xs text-cyan-700 duration-300 
            peer-placeholder-shown:left-2 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 
            peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 
            peer-focus:left-2 peer-focus:top-0.5 peer-focus:-translate-y-0 
            peer-focus:text-xs peer-focus:text-cyan-700"
                            htmlFor="navigate_ui_input_55"
                        >
                            Photos
                        </label>
                    </div>
                   
                    <div className="relative w-full ">
                        <input
                            className="peer h-14 w-full border-2 border-orange-300 bg-blue-100 px-2 pt-5 text-cyan-700 focus:outline-none focus:border-orange-300 dark:bg-blue-500/20 rounded-xl"
                            type="password"
                            id="navigate_ui_input_55"
                            placeholder=""
                            aria-label="Password"
                        />
                        <label
                            className="absolute left-2 top-0.5 text-xs text-cyan-700 duration-300 
            peer-placeholder-shown:left-2 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 
            peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 
            peer-focus:left-2 peer-focus:top-0.5 peer-focus:-translate-y-0 
            peer-focus:text-xs peer-focus:text-cyan-700"
                            htmlFor="navigate_ui_input_55"
                        >
                            Password
                        </label>
                    </div>
 
                </div>
                <div className=' w-[50%]  '>

                    <Lottie width={500} height={500} animationData={signup} >

                    </Lottie>



                </div>

            </div>

        </div>
    );
};

export default Signup;