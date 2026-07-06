import React, { useEffect, useState } from 'react';

const Ambulince = () => {
    const [ambulances, Setamulances] = useState([])

    useEffect(() => {
        fetch("http://localhost:3000/ambulance")
            .then(response => response.json())
            .then(data => Setamulances(data))

    }, [])
    return (
        <div className="p-16 ">
            <h3 className="text-cyan-700 text-xl font-semibold">অ্যাম্বুলেন্স সংখ্যা  : {ambulances.length} </h3>

            <div className="grid grid-cols-3 place-items-center pt-4  gap-12">


                {
                    ambulances.map(ambulance => <div className="w-72 h-64 bg-[#ffff]  border-none  rounded-xl shadow-xl shadow-gray-400 text-orange-300  ">

                        <div className=" " >
                            <figure className="w-36 h-28  border-2 border-orange-300 rounded-br-full rounded-tr-2xl ">
                                <img className="w-24 h-24 rounded-full  my-1 mx-1   " src={ambulance.img} alt="image" />
                            </figure>





                        </div>

                        <div className="px-4 py-1">
                            <h3 className="text-cyan-700 font-semibold text-lg">{ambulance.name}</h3>
                            <h3 className="text-cyan-700 font-semibold text-[12px] ">
                                {ambulance.insutute},
                                {/* {doctor.degreetow},
                                     {doctor.degreethree} */}
                            </h3>
                            <div className="">
                                <h3 className="text-[12px]">
                                    {ambulance.phoneNumber}
                                </h3>

                                <h3 className="text-[12px] text-cyan-700">
                                    {ambulance.day}
                                </h3>
                                <h3 className="text-[12px] text-cyan-700">
                                    {ambulance.ServiceTime}
                                </h3>
                            </div>
                        </div>


                    </div>)
                }


            </div>



        </div>
    );
};

export default Ambulince;