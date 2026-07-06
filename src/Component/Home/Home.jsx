import { Accessibility, Ambulance, BriefcaseMedical, HeartPulse, Stethoscope, ClipboardPlus } from 'lucide-react';

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    const  [data , Setdata]  = useState([])
    useEffect(()=> {

        fetch('http://localhost:3000/all-countes')
        .then( res => res.json())
        .then(data => Setdata(data))

    },[])
    return (
        <div className='p-16 py-24 '>


            <div className='grid grid-cols-3 place-items-center   gap-12'>
                <Link to='/doctors'>
                    <div className='w-64 h-52 bg-[#ffff]  border-none  rounded-xl shadow-xl shadow-gray-400 '>
                        <h3 className='p-6 font-semibold text-lg text-cyan-600'>
                            আমাদের ডাক্তার সমূহ
                        </h3>

                        <div className='flex justify-between p-6'>
                            <div>


                                <Stethoscope size={64} className='text-3xl font-bold text-orange-300' />

                            </div>

                            <div className='w-16'>
                                <h3 className='text-orange-300 font-semibold text-xl'>মোট</h3>
                                <h4 className='text-center font-semibold'>{data.total_doctors}</h4>
                            </div>
                        </div>

                    </div>
                </Link>

                {/* <Link to='/doctor-appotment'>
                    <div className='w-64 h-52 bg-[#ffff]  border-none  rounded-xl shadow-xl shadow-gray-400 '>
                        <h3 className='p-6 font-semibold text-lg text-cyan-600'>
                            রোগীর সংখ্যা
                        </h3>

                        <div className='flex justify-between p-6'>
                            <div>


                                <ClipboardPlus size={64} className='text-3xl font-bold text-orange-300'  />

                            </div>

                            <div className='w-16'>
                                <h3 className='text-orange-300 font-semibold text-xl'>মোট</h3>
                                <h4 className='text-center font-semibold'>{data.total_doctor_appotment}</h4>
                            </div>
                        </div>

                    </div>
                </Link> */}

                <Link to="/nurse">
                    <div className='w-64 h-52 bg-[#ffff]  border-none  rounded-xl shadow-xl shadow-gray-400 ' >

                        <h3 className='p-6 font-semibold text-lg text-cyan-600'>আমাদের নার্স সমূহ</h3>

                        <div className='flex justify-between p-6'>

                            <div>
                                <HeartPulse size={64} className='text-3xl font-bold text-orange-300' />

                            </div>

                            <div className='w-16'>
                                <h3 className='text-orange-300 font-semibold text-xl'>মোট</h3>
                                <h4 className='text-center font-semibold'>{data.total_nurses}</h4>
                            </div>

                        </div>

                    </div>
                </Link>
                <Link to='/list-of-present'>
                    <div className='w-64 h-52 bg-[#ffff]  border-none  rounded-xl shadow-xl shadow-gray-400 '>
                        <h3 className='p-6 font-semibold text-lg text-cyan-600'>রোগী সমূহ </h3>

                        <div>

                            <div className='flex justify-between p-6'>
                                <div>
                                    <Accessibility size={64} className='text-3xl font-bold text-orange-300' />

                                </div>

                                <div className='w-16'>
                                    <h3 className='text-orange-300 font-semibold text-xl'>মোট</h3>
                                    <h4 className='text-center font-semibold'>{data.   total_appotment}</h4>
                                </div>
                            </div>


                        </div>


                    </div>
                </Link>
                <Link to='/ambulance'>
                    <div className='w-64 h-52 bg-[#ffff]  border-none  rounded-xl shadow-xl shadow-gray-400 '>
                        <h3 className='p-6 font-semibold text-lg text-cyan-600'>অ্যাম্বুলেন্স সমূহ </h3>

                        <div>

                            <div className='flex justify-between p-6'>
                                <div>
                                    
                                    <Ambulance size={64} className='text-3xl font-bold text-orange-300' />

                                </div>

                                <div className='w-16'>
                                    <h3 className='text-orange-300 font-semibold text-xl'>মোট</h3>
                                    <h4 className='text-center font-semibold'>{data.total_ambulance}</h4>
                                </div>
                            </div>


                        </div>


                    </div>
                </Link>

            </div>

            


        </div>
    );
};

export default Home;