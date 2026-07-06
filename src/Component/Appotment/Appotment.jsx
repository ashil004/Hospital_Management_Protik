import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

const tests = [
    { name: "CBC", price: 400 },
    { name: "CRP", price: 500 },
    { name: "SGPT", price: 500 },
    { name: "S.Creatinie", price: 500 },
    { name: "RA Test", price: 500 },
    { name: "Lipid Prefile", price: 1200 },
    { name: "Widal Test", price: 400 },
    { name: "Well Flex", price: 650 },
    { name: "ASO Titer", price: 400 },
    { name: "Dengue IgG IgM", price: 300 },
    { name: "Dengue Ns 1", price: 300 },
    { name: "HbsAg", price: 400 },
    { name: "Pg Test", price: 200 },
    { name: "Urine R/M/E", price: 250 },
    { name: "Anti Hcv", price: 1200 },
    { name: "Ecg", price: 300 },
    { name: "X-ray", price: 600 },
    { name: "TSH", price: 1000 },
];
const Appotment = () => {

    const navigate = useNavigate()

    const [selectedTests, setSelectedTests] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);

    const handleSelectChange = (event) => {
        const testName = event.target.value;
        const test = tests.find((t) => t.name === testName);

        if (test && !selectedTests.some(t => t.name === testName)) {
            const updatedTests = [...selectedTests, test];
            setSelectedTests(updatedTests);
            setTotalPrice(updatedTests.reduce((acc, curr) => acc + curr.price, 0));
        }
    };

    const addmission = event => {
        event.preventDefault();
        const From = event.target;
        const Name = From.person.value;
        const Age = From.age.value;
        const Refad = From.doctor.value;
        const GArgeand = From.abivabok.value;
        const Date = From.date.value;
        const Address = From.address.value;
        const Cebin = From.caben.value;
        const Phone = From.phone.value;
        const Gender = From.gender.value;
        const Due = From.due.value;
        const Discount = From.discount.value;

        const Person_data = { Name, Age, Refad, GArgeand, Date, Address, Cebin, Gender, Phone, Due, Discount,  selectedTests, totalPrice };


        fetch('http://localhost:3000/appotment', {
            method: 'POST',
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(Person_data)

        })
        .then(res => res.json())
        .then(data =>{
            console.log(data)
            if(data.insertedId){
                Swal.fire("ভতি সংপন্ন হয়ছে")

                navigate('/list-of-present')

            }
        })

        From.reset()
    }

    return (
        <div>
            <div className='py-8'>
                <h3 className='text-center font-semibold text-2xl p-4 '>ভতির  ফরম </h3>
                <div className='border-2  border-cyan-700 mx-8'></div>
                <form onSubmit={addmission}>

                    <div className='mx-8 py-4   flex justify-between items-center'>

                        <div className="relative w-[400px] rounded-lg">
                            <input name='person'
                                className="peer w-full rounded-lg border border-cyan-700 bg-transparent px-4 py-2 text-cyan-700 focus:outline-none focus:ring-1 focus:ring-cyan-700"
                                type="text"
                                placeholder=""
                                id="patient_name"
                                aria-labelledby="patient_name_label"
                                required
                            />
                            <label
                                id="patient_name_label"
                                className="absolute left-2 -top-2 rounded-md bg-cyan-700 px-2 text-xs text-sky-100 duration-300 
peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-400 
peer-focus:-top-2 peer-focus:bg-cyan-700 peer-focus:text-xs peer-focus:text-sky-100"
                                htmlFor="patient_name"
                            >
                                রোগীর নাম
                            </label>
                        </div>
                        <div className="relative w-[400px] rounded-lg">
                            <input name='age'
                                className="peer w-full rounded-lg border border-cyan-700 bg-transparent px-4 py-2 text-cyan-700 focus:outline-none focus:ring-1 focus:ring-cyan-700"
                                type="text"
                                placeholder=""
                                id="patient_name"
                                aria-labelledby="patient_name_label"
                                required
                            />
                            <label
                                id="patient_name_label"
                                className="absolute left-2 -top-2 rounded-md bg-cyan-700 px-2 text-xs text-sky-100 duration-300 
peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-400 
peer-focus:-top-2 peer-focus:bg-cyan-700 peer-focus:text-xs peer-focus:text-sky-100"
                                htmlFor="patient_name"
                            >
                                রোগীর বয়স
                            </label>
                        </div>



                    </div>

                    <div className='mx-8  py-4   flex justify-between items-center'>

                        <div className="relative w-[400px] rounded-lg">
                            <input name='doctor'
                                className="peer w-full rounded-lg border border-cyan-700 bg-transparent px-4 py-2 text-cyan-700 focus:outline-none focus:ring-1 focus:ring-cyan-700"
                                type="text"
                                placeholder=""
                                id="patient_name"
                                aria-labelledby="patient_name_label"

                            />
                            <label
                                id="patient_name_label"
                                className="absolute left-2 -top-2 rounded-md bg-cyan-700 px-2 text-xs text-sky-100 duration-300 
peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-400 
peer-focus:-top-2 peer-focus:bg-cyan-700 peer-focus:text-xs peer-focus:text-sky-100"
                                htmlFor="patient_name"
                            >
                                রেফাড ডাক্তার
                            </label>
                        </div>
                        <div className="relative w-[400px] rounded-lg">
                            <input name='date'
                                className="peer w-full rounded-lg border border-cyan-700 bg-transparent px-4 py-2 text-cyan-700 focus:outline-none focus:ring-1 focus:ring-cyan-700"
                                type="date"
                                placeholder=""
                                id="patient_name"
                                aria-labelledby="patient_name_label"
                                required
                            />
                            <label
                                id="patient_name_label"
                                className="absolute left-2 -top-2 rounded-md bg-cyan-700 px-2 text-xs text-sky-100 duration-300 
peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-400 
peer-focus:-top-2 peer-focus:bg-cyan-700 peer-focus:text-xs peer-focus:text-sky-100"
                                htmlFor="patient_name"
                            >
                                তারিখ
                            </label>
                        </div>



                    </div>

                    <div className='mx-8 py-4   flex justify-between items-center'>

                        <div className="relative w-[400px] rounded-lg">
                            <input name='abivabok'
                                className="peer w-full rounded-lg border border-cyan-700 bg-transparent px-4 py-2 text-cyan-700 focus:outline-none focus:ring-1 focus:ring-cyan-700"
                                type="text"
                                placeholder=""
                                id="patient_name"
                                aria-labelledby="patient_name_label"
                                required
                            />
                            <label
                                id="patient_name_label"
                                className="absolute left-2 -top-2 rounded-md bg-cyan-700 px-2 text-xs text-sky-100 duration-300 
peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-400 
peer-focus:-top-2 peer-focus:bg-cyan-700 peer-focus:text-xs peer-focus:text-sky-100"
                                htmlFor="patient_name"
                            >
                                রোগীর অভিভাবক
                            </label>
                        </div>
                        <div className="relative w-[400px] rounded-lg">
                            <input name='address'
                                className="peer w-full rounded-lg border border-cyan-700 bg-transparent px-4 py-2 text-cyan-700 focus:outline-none focus:ring-1 focus:ring-cyan-700"
                                type="text"
                                placeholder=""
                                id="patient_name"
                                aria-labelledby="patient_name_label"
                                required
                            />
                            <label
                                id="patient_name_label"
                                className="absolute left-2 -top-2 rounded-md bg-cyan-700 px-2 text-xs text-sky-100 duration-300 
peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-400 
peer-focus:-top-2 peer-focus:bg-cyan-700 peer-focus:text-xs peer-focus:text-sky-100"
                                htmlFor="patient_name"
                            >
                                রোগীর ঠিকানা
                            </label>
                        </div>



                    </div>

                    <div className='mx-8 py-4   flex justify-between items-center'>

                        <div className="relative w-[400px] rounded-lg">
                            <input name='caben'
                                className="peer w-full rounded-lg border border-cyan-700 bg-transparent px-4 py-2 text-cyan-700 focus:outline-none focus:ring-1 focus:ring-cyan-700"
                                type="text"
                                placeholder=""
                                id="patient_name"
                                aria-labelledby="patient_name_label"
                                
                            />
                            <label
                                id="patient_name_label"
                                className="absolute left-2 -top-2 rounded-md bg-cyan-700 px-2 text-xs text-sky-100 duration-300 
peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-400 
peer-focus:-top-2 peer-focus:bg-cyan-700 peer-focus:text-xs peer-focus:text-sky-100"
                                htmlFor="patient_name"
                            >
                                কেবিন নং
                            </label>
                        </div>
                        <div className="relative w-[400px] rounded-lg">
                            <input name='phone'
                                className="peer w-full rounded-lg border border-cyan-700 bg-transparent px-4 py-2 text-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                type="tel"
                                placeholder=""
                                id="bd_phone_number"
                                aria-labelledby="bd_phone_label"
                                pattern="01[3-9][0-9]{8}"
                                maxLength="11"
                                inputMode="numeric"
                                required
                            />
                            <label
                                id="bd_phone_label"
                                className="absolute left-2 -top-2 rounded-md bg-cyan-700 px-2 text-xs text-sky-100 duration-300 
peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-400 
peer-focus:-top-2 peer-focus:bg-cyan-700 peer-focus:text-xs peer-focus:text-sky-100"
                                htmlFor="bd_phone_number"
                            >
                                মোবাইল নম্বর
                            </label>
                        </div>




                    </div>
                    
                    <div className='py-4 mx-8'>
                    <label className="block text-cyan-700 font-semibold mb-2">
                                    লিঙ্গ নির্বাচন করুন:
                                </label>
                                <select className="border border-cyan-700 rounded-lg px-4 py-2 text-cyan-700 focus:ring-1 focus:ring-cyan-700" name="gender" id="">
                                   <option disabled selected  value="">লিঙ্গ নির্বাচন করুন</option>
                                   <option>পুরুষ</option>
                                   <option>মহিলা</option>
                                   <option>এি-লিঙ্গ</option>

                                </select>

                    </div>


                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
                        {[...Array(8)].map((_, index) => (
                            <div key={index} className="p-4">
                                <label className="block text-cyan-700 font-semibold mb-2">
                                    পরীক্ষা নির্বাচন করুন:
                                </label>
                                <select
                                    className="border border-cyan-700 rounded-lg px-4 py-2 text-cyan-700 focus:ring-1 focus:ring-cyan-700"
                                    onChange={handleSelectChange}
                                >
                                    <option value="" disabled selected>পরীক্ষা নির্বাচন করুন</option>
                                    {tests.map((test) => (
                                        <option key={test.name} value={test.name}>{test.name}</option>
                                    ))}
                                </select>
                            </div>
                        ))}
                    </div>
                    <div className="mt-4 p-4 mx-8 border border-cyan-700 rounded-lg">
                        <h4 className="text-cyan-700 font-bold">নির্বাচিত পরীক্ষাসমূহ:</h4>
                        {selectedTests.length > 0 ? (
                            <ul className="list-disc pl-5 text-cyan-700">
                                {selectedTests.map((test, index) => (
                                    <li key={index}>{test.name} - {test.price} টাকা</li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-500">কোনো পরীক্ষা নির্বাচন করা হয়নি</p>
                        )}
                        <h4 className="text-cyan-700 font-bold mt-2">মোট মূল্য: {totalPrice} টাকা</h4>
                    </div>

                    <div className='mx-8 py-4 flex justify-between items-center '>
                        <div className="relative w-[400px] rounded-lg">
                            <input name='due'
                                className="peer w-full rounded-lg border border-cyan-700 bg-transparent px-4 py-2 text-cyan-700 focus:outline-none focus:ring-1 focus:ring-cyan-700"
                                type="text"
                                placeholder=""
                                id="patient_name"
                                aria-labelledby="patient_name_label"
                                required
                            />
                            <label
                                id="patient_name_label"
                                className="absolute left-2 -top-2 rounded-md bg-cyan-700 px-2 text-xs text-sky-100 duration-300 
peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-400 
peer-focus:-top-2 peer-focus:bg-cyan-700 peer-focus:text-xs peer-focus:text-sky-100"
                                htmlFor="patient_name"
                            >
                                জমার পরিমান
                            </label>
                        </div>
                        <div className="relative w-[400px] rounded-lg">
                            <input name='discount'
                                className="peer w-full rounded-lg border border-cyan-700 bg-transparent px-4 py-2 text-cyan-700 focus:outline-none focus:ring-1 focus:ring-cyan-700"
                                type="text"
                                placeholder=""
                                id="patient_name"
                                aria-labelledby="patient_name_label"
                                
                            />
                            <label
                                id="patient_name_label"
                                className="absolute left-2 -top-2 rounded-md bg-cyan-700 px-2 text-xs text-sky-100 duration-300 
peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-400 
peer-focus:-top-2 peer-focus:bg-cyan-700 peer-focus:text-xs peer-focus:text-sky-100"
                                htmlFor="patient_name"
                            >
                             ডিসকাউট টাকার পরিমান
                            </label>
                        </div>

                    </div>





                    <button type='submit' className='btn w-[94.4%] py-4 mt-2 bg-cyan-700 hover:bg-cyan-800  text-white mx-8 '>ভতি করন</button>
                </form>

            </div>

        </div>
    );
};

export default Appotment;