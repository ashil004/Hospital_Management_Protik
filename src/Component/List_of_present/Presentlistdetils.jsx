import React, { useRef } from "react";
import { useLoaderData } from "react-router-dom";

const Presentlistdetils = () => {
    const roghi = useLoaderData(); 
    const printRef = useRef(); 

    const handlePrint = () => {
        const printContent = printRef.current.innerHTML;
        const originalContent = document.body.innerHTML;
        document.body.innerHTML = printContent;
        window.print();
        document.body.innerHTML = originalContent;
        window.location.reload(); 
    };

    const discountAmount = parseInt(roghi.Discount) || 0;
    const dueAmount = parseInt(roghi.Due) || 0;
    const totalPrice = parseInt(roghi.totalPrice) || 0;
    const finalAmount = totalPrice - discountAmount;

    return (
        <div className="p-10">
            <div ref={printRef} className="p-6 bg-gray-100 rounded-lg">
                <div className="flex items-center justify-between border-b pb-2">
                    <div className="flex items-center">
                        <img src="https://i.ibb.co/jYPgnCg/Whats-App-Image-2025-02-10-at-15-16-31-66754e05.jpg" 
                            alt="Hospital Logo" className="w-16 h-16 rounded-lg" 
                        />
                        <div className="ml-3">
                            <h3 className="text-xl font-bold text-cyan-700">প্রতীক আধুনিক প্রহ হাসপাতাল</h3>
                            <h3 className="text-sm font-semibold text-gray-700">
                                সদর হাসপাতাল মোড়, কুমারখালী, কুষ্টিয়া
                            </h3>
                        </div>
                    </div>
                    <h3 className="text-lg font-semibold text-cyan-700">🧾 ক্যাশ মেমো</h3>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4 border p-4 rounded-lg bg-white shadow">
                    <div className="flex justify-between items-center">
                        <h3 className="text-cyan-700 font-semibold">নাম:</h3>
                        <h3 className="text-gray-800 font-medium">{roghi.Name}</h3>
                    </div>
                    <div className="flex justify-between items-center">
                        <h3 className="text-cyan-700 font-semibold">লিঙ্গ:</h3>
                        <h3 className="text-gray-800 font-medium">{roghi.Gender}</h3>
                    </div>
                    <div className="flex justify-between items-center">
                        <h3 className="text-cyan-700 font-semibold">বয়স:</h3>
                        <h3 className="text-gray-800 font-medium">{roghi.Age} বছর</h3>
                    </div>
                    <div className="flex justify-between items-center">
                        <h3 className="text-cyan-700 font-semibold">ঠিকানা:</h3>
                        <h3 className="text-gray-800 font-medium">{roghi.Address}</h3>
                    </div>
                    <div className="flex justify-between items-center">
                        <h3 className="text-cyan-700 font-semibold">মোবাইল:</h3>
                        <h3 className="text-gray-800 font-medium">
                            <a href={`tel:${roghi.Phone}`} className="text-blue-500 hover:underline">
                                {roghi.Phone}
                            </a>
                        </h3>
                    </div>
                    <div className="flex justify-between items-center">
                        <h3 className="text-cyan-700 font-semibold">রেফাড:</h3>
                        <h3 className="text-gray-800 font-medium">{roghi.Refad}</h3>
                    </div>
                    <div className="flex justify-between items-center">
                        <h3 className="text-cyan-700 font-semibold">তারিখ:</h3>
                        <h3 className="text-gray-800 font-medium">{roghi.Date}</h3>
                    </div>
                </div>

                <h3 className="text-lg font-semibold text-cyan-700 mt-4">পরীক্ষার তালিকা</h3>
                <table className="w-full border-collapse border border-cyan-700 mt-2">
                    <thead>
                        <tr className="bg-cyan-700 text-white">
                            <th className="border border-white px-4 py-2">SL</th>
                            <th className="border border-white px-4 py-2">পরীক্ষার নাম</th>
                            <th className="border border-white px-4 py-2">মূল্য (৳)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {roghi.selectedTests.map((test, index) => (
                            <tr key={index} className="bg-gray-100 text-center">
                                <td className="border border-cyan-700 px-4 py-2">{index + 1}</td>
                                <td className="border border-cyan-700 px-4 py-2">{test.name}</td>
                                <td className="border border-cyan-700 px-4 py-2">{test.price} ৳</td>
                            </tr>
                        ))}
                        <tr className="bg-gray-300 font-bold text-center">
                            <td colSpan="2" className="border border-cyan-700 px-4 py-2">মোট পরীক্ষার মূল্য</td>
                            <td className="border border-cyan-700 px-4 py-2">{totalPrice} ৳</td>
                        </tr>
                        <tr className="bg-gray-300 font-bold text-center">
                            <td colSpan="2" className="border border-cyan-700 px-4 py-2">ডিসকাউন্ট</td>
                            <td className="border border-cyan-700 px-4 py-2">{discountAmount} ৳</td>
                        </tr>
                        <tr className="bg-gray-300 font-bold text-center">
                            <td colSpan="2" className="border border-cyan-700 px-4 py-2">মোট মূল্য</td>
                            <td className="border border-cyan-700 px-4 py-2">{finalAmount} ৳</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <button 
                onClick={handlePrint} 
                className="bg-cyan-700 text-white px-4 py-2 rounded-md hover:bg-cyan-900 mt-4"
            >
                🖨️ প্রিন্ট করুন
            </button>
        </div>
    );
};

export default Presentlistdetils;
