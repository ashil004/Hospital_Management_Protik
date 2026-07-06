import React from 'react';
import { Link } from 'react-router-dom';

const Doctorsdetils = ({ doctor }) => {

    return (
        <div>
            <Link to={`/doctors/${doctor._id}`}>
                <div className="w-72 h-64 bg-[#ffff]  border-none  rounded-xl shadow-xl shadow-gray-400 text-orange-300  ">

                    <div className=" " >
                        <figure className="w-36 h-28  border-2 border-orange-300 rounded-br-full rounded-tr-2xl ">
                            <img className="w-24 h-24 rounded-full  my-1 mx-1   " src={doctor.img} alt="image" />
                        </figure>





                    </div>

                    <div className="px-4 py-1">
                        <h3 className="text-cyan-700 font-semibold text-lg">{doctor.name}</h3>
                        <div className="">
                            <h3 className="text-[12px]">
                                {doctor.expart}
                            </h3>
                            <h3 className="text-[12px]">
                                {doctor.degreeone},
                                {doctor.degreetow},
                                {doctor.degreethree}
                            </h3>
                            <h3 className="text-[12px] text-cyan-700">
                                {doctor.day}
                            </h3>
                            <h3 className="text-[12px] text-cyan-700">
                                {doctor.dayshipt}
                            </h3>
                        </div>
                    </div>


                </div>
            </Link>
        </div>
    );
};

export default Doctorsdetils;