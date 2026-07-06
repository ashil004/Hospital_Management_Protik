import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../../Navbar/Navbar';
import Navbartow from '../../Navbar/Navbartow';
// import Navbar from '../../Navbar/Navbar';


const Root = () => {
    return (
        <div className='overflow-hidden'>
            <div>
                <Navbartow></Navbartow>
            </div>
            <div className='flex justify-between items-center mx-6 '>
                <Navbar></Navbar>
                <div className='w-[1080px] h-[680px] bg-[#ffffff] z-10  rounded-3xl overflow-y-auto overflow-x-hidden'>
                    <Outlet></Outlet>
                </div>



            </div>
            {/* <footer>
                Develop by Ashik
            </footer> */}
        </div>
    );
};

export default Root;