import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Presentlist = () => {
  const [roghis, setRoghis] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // ডাটা লোড
  const fetchData = () => {
    fetch("http://localhost:3000/appotment")
      .then((res) => res.json())
      .then((data) => setRoghis(data))
      .catch((error) => console.error("Error fetching data:", error));
  };

  useEffect(() => {
    fetchData();
  }, []);

  // রোগী খোঁজা
  const filteredRoghis = roghis
    .filter((roghi) =>
      roghi.Phone.toLowerCase().includes(search.toLowerCase())
    )
    .reverse();

  

  return (
    <div className="p-8">
      <h3 className="text-cyan-700 text-xl font-semibold">
        রোগীর সংখ্যা : {filteredRoghis.length} / {roghis.length}
      </h3>

      <input
        type="text"
        placeholder="রোগীর মোবাইল নম্বর খুঁজুন..."
        className="border-2 border-cyan-500 rounded p-2 w-full mb-4"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="py-8">
        <h2 className="text-2xl font-bold text-cyan-700 mb-4">রোগীর তথ্য</h2>

        <table className="w-full border border-collapse border-cyan-700">
          <thead>
            <tr className="bg-cyan-700 text-white">
              <th className="border border-white p-2">তারিখ</th>
              <th className="border border-white p-2">নাম</th>
              <th className="border border-white p-2">লিঙ্গ</th>
              <th className="border border-white p-2">বয়স</th>
              <th className="border border-white p-2">মোবাইল</th>
              <th className="border border-white p-2">মোট পরীক্ষার টাকা</th>
              <th className="border border-white p-2">ডিসকাউট দিয়ে মোট টাকা</th>
              <th className="border border-white p-2">ডিসকাউট টাকা</th>
              <th className="border border-white p-2">জমা টাকা</th>
              <th className="border border-white p-2">বাকি টাকা</th>
              
            </tr>
          </thead>
          <tbody>
            {filteredRoghis.length > 0 ? (
              filteredRoghis.map((roghi) => {
                const Dues = roghi.totalPrice - parseInt(roghi.Due);
                const Discouns = roghi.totalPrice - parseInt(roghi.Discount);

                return (
                  <tr
                    key={roghi._id}
                    className="text-center bg-gray-100 hover:bg-gray-200 cursor-pointer"
                  >
                    <td className="border border-cyan-700 p-2">{roghi.Date}</td>
                    <td className="border border-cyan-700 p-2">{roghi.Name}</td>
                    <td className="border border-cyan-700 p-2">{roghi.Gender}</td>
                    <td className="border border-cyan-700 p-2">{roghi.Age}</td>
                    <td className="border border-cyan-700 p-2">{roghi.Phone}</td>
                    <td className="border border-cyan-700 p-2">{roghi.totalPrice}৳</td>
                    <td className="border border-cyan-700 p-2">{Discouns}৳</td>
                    <td className="border border-cyan-700 p-2">{roghi.Discount}৳</td>
                    <td className="border border-cyan-700 p-2">{roghi.Due}৳</td>
                    <td className="border border-cyan-700 p-2">{Dues}৳</td>
                    {/* <td className="border border-cyan-700 p-2 space-x-2">
                      <button
                        onClick={() => handleUpdate(roghi._id)}
                        className="bg-yellow-500 text-white px-2 py-1 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(roghi._id)}
                        className="bg-red-500 text-white px-2 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td> */}
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="11" className="text-center text-red-500 p-4">
                  কোনো তথ্য পাওয়া যায়নি!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Presentlist;
