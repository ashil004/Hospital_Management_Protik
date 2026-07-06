import Lottie from 'lottie-react';
import React from 'react';
import error from './error.json'

const Error = () => {
    return (
        <div className='w-[82%] mx-auto '>
           <Lottie animationData={error}>

           </Lottie>
            
        </div>
    );
};

export default Error;