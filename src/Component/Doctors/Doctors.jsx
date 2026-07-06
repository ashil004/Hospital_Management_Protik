import { Key } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Doctorsdetils from "./Doctorsdetils";


const Doctors = () => {
    const [doctors, Setdoctors] = useState([])
    useEffect(() => {
        fetch('http://localhost:3000/doctors')
            .then(res => res.json())
            .then(data => Setdoctors(data))

    }, [])
    return (
        <div className="p-16 ">

            <h3 className="text-cyan-700 text-xl font-semibold">ডাক্তার সংখ্যা : {doctors.length} </h3>

            <div className="grid grid-cols-3 place-items-center pt-4  gap-12">


                {
                    doctors.map(doctor =><Doctorsdetils doctor ={doctor} key={doctor._id}></Doctorsdetils>)
                }


            </div>



        </div>
    );
};

export default Doctors;