import { BriefcaseMedical, ClipboardList, House, LayoutGrid, ShieldPlus,ClipboardPlus } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <div className=''>
            <div className='w-96  space-y-4   '>

                <div className='bg-white rounded-r-full hover:border-orange-300 hover:border-2 transition '>
                    <Link to='/'><h3 className='w-full   text-cyan-600 hover:text-orange-300 p-4 rounded-lg flex items-center gap-2 '><span><House /></span>হোম</h3></Link>
                </div>
                <div className='bg-white rounded-r-full hover:border-orange-300 hover:border-2 '>
                    <Link to="/doctors"><h3 className='w-full  text-cyan-600 hover:text-orange-300 p-4  flex items-center gap-2'><span><BriefcaseMedical /></span>আমাদের ডাক্তার </h3></Link>
                </div>
                <div className='bg-white rounded-r-full hover:border-orange-300 hover:border-2 '>
                    <Link to="/apotments"><h3 className='w-full  text-cyan-600 hover:text-orange-300 p-4 flex items-center gap-2  '> <span><LayoutGrid /> </span>রোগীর  অ্যাপয়েন্টমেন্ট</h3></Link>
                </div>
                <div className='bg-white rounded-r-full hover:border-orange-300 hover:border-2 '>
                    <Link to="/list-of-present"><h3 className='w-full  text-cyan-600 hover:text-orange-300 p-4 flex items-center gap-2  '> <span><ClipboardList /></span> রোগীর তালিকা </h3></Link>
                </div>
                {/* <div className='bg-white rounded-r-full hover:border-orange-300 hover:border-2 '>
                    <Link to="/list-of-paition"><h3 className='w-full  text-cyan-600 hover:text-orange-300 p-4 flex items-center gap-2  '> <span><ShieldPlus /></span> ডাক্তার অ্যাপয়েন্টমেন্ট  </h3></Link>
                </div>
                <div className='bg-white rounded-r-full hover:border-orange-300 hover:border-2 '>
                    <Link to="/doctor-appotment"><h3 className='w-full  text-cyan-600 hover:text-orange-300 p-4 flex items-center gap-2'> <span><ClipboardPlus></ClipboardPlus></span>  অ্যাপয়েন্টমেন্ট রোগীর   </h3></Link>
                </div> */}



            </div>
        </div>
    );
};

export default Navbar;