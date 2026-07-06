import React from 'react';
import { useLoaderData } from 'react-router-dom';

const Doctordetilss = () => {
    const doctor = useLoaderData(); // API থেকে ডাটা লোড করা

    return (
        <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden border border-gray-300 p-6 my-10">
            {/* Doctor Image */}
            <div className="flex justify-center">
                <img src={doctor.img} alt={doctor.name} className="w-32 h-32 rounded-full shadow-lg" />
            </div>

            {/* Doctor Details */}
            <div className="text-center mt-4">
                <h2 className="text-2xl font-bold text-cyan-700">{doctor.name}</h2>
                <p className="text-gray-700 text-lg font-semibold">{doctor.expart}</p>
            </div>

            {/* Degrees */}
            <div className="mt-4 bg-gray-100 p-4 rounded-md">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">ডিগ্রি ও অভিজ্ঞতা</h3>
                <ul className="list-disc list-inside text-gray-600">
                    {doctor.degreeone && <li>{doctor.degreeone}</li>}
                    {doctor.degreetow && <li>{doctor.degreetow}</li>}
                    {doctor.degreethree && <li>{doctor.degreethree}</li>}
                    {doctor.degreefour && <li>{doctor.degreefour}</li>}
                    {doctor.degreefive && <li>{doctor.degreefive}</li>}
                </ul>
            </div>

            {/* Contact Info */}
            <div className="mt-4">
                <h3 className="text-lg font-semibold text-gray-800">যোগাযোগ</h3>
                <p className="text-gray-700"><strong>মোবাইল:</strong> {doctor.phone}, {doctor.phonetow}</p>
                {doctor.email && <p className="text-gray-700"><strong>ইমেইল:</strong> {doctor.email}</p>}
            </div>

            {/* Schedule */}
            <div className="mt-4">
                <h3 className="text-lg font-semibold text-gray-800">সাক্ষাতের সময়</h3>
                <p className="text-gray-700"><strong>দিন:</strong> {doctor.day}</p>
                <p className="text-gray-700"><strong>সময়:</strong> {doctor.dayshipt}</p>
                <p className="text-gray-700"><strong>অবস্থান:</strong> {doctor.insutute}</p>
            </div>

            {/* Video Section */}
            {doctor.video && (
                <div className="mt-6">
                    <h3 className="text-lg font-semibold text-gray-800">ডাক্তারের ভিডিও</h3>
                    <div className="mt-2">
                       
                        <iframe className="w-full rounded-lg shadow-lg h-96" src={doctor.video}
                         frameborder="0">
                            আপনার ব্রাউজার ভিডিও সমর্থন করে না।
 
                        </iframe>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Doctordetilss;
