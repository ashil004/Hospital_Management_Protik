import React, { useEffect, useState } from "react";

export default function Doctorappotmentnumber() {
  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/doctor-appotment")
      .then((res) => res.json())
      .then((data) => setAppointments(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  const filteredAppointments = appointments
    .filter((item) =>
      item?.phone?.toLowerCase().includes(search.toLowerCase())
    )
    .reverse();

  return (
    <div className="p-8">
      <h3 className="text-cyan-700 text-xl font-semibold">
        মোট অ্যাপয়েন্টমেন্ট : {filteredAppointments.length} /{" "}
        {appointments.length}
      </h3>

      <input
        type="text"
        placeholder="মোবাইল নম্বর খুঁজুন..."
        className="border-2 border-cyan-500 rounded p-2 w-full mb-4"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="py-8">
        <h2 className="text-2xl font-bold text-cyan-700 mb-4">
          রোগীর অ্যাপয়েন্টমেন্ট তালিকা
        </h2>

        <table className="w-full border border-collapse border-cyan-700">
          <thead>
            <tr className="bg-cyan-700 text-white">
              <th className="border border-white p-2">ডাক্তারের নাম</th>
              <th className="border border-white p-2">রোগীর নাম</th>
              <th className="border border-white p-2">মোবাইল</th>
              <th className="border border-white p-2">তারিখ</th>
              <th className="border border-white p-2">সময়</th>
            </tr>
          </thead>
          <tbody>
            {filteredAppointments.length > 0 ? (
              filteredAppointments.map((item) => (
                <tr
                  key={item._id}
                  className="text-center bg-gray-100 hover:bg-gray-200 cursor-pointer"
                >
                  <td className="border border-cyan-700 p-2">{item.doctor}</td>
                  <td className="border border-cyan-700 p-2">
                    {item.patientName}
                  </td>
                  <td className="border border-cyan-700 p-2">{item.phone}</td>
                  <td className="border border-cyan-700 p-2">{item.date}</td>
                  <td className="border border-cyan-700 p-2">{item.time}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center text-red-500 p-4">
                  কোনো তথ্য পাওয়া যায়নি!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
