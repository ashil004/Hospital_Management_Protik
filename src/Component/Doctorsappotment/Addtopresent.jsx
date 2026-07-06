import React, { useEffect, useState } from 'react'

export default function Addtopresent() {
 const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    doctor: "",
    patientName: "",
    phone: "",
    date: "",
    time: "",
  });

  // Fetch all appointments
  useEffect(() => {
    fetch("http://localhost:3000/doctor-appotment")
      .then((res) => res.json())
      .then((data) => setAppointments(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  // Delete appointment
  const handleDelete = async (id) => {
    if (!window.confirm("আপনি কি নিশ্চিত এই অ্যাপয়েন্টমেন্ট মুছে ফেলতে চান?")) return;

    try {
      await fetch(`http://localhost:3000/doctor-appotment/${id}`, {
        method: "DELETE",
      });
      setAppointments(appointments.filter((item) => item._id !== id));
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  // Edit appointment (open form with existing data)
  const handleEdit = (item) => {
    setEditingId(item._id);
    setFormData({
      doctor: item.doctor,
      patientName: item.patientName,
      phone: item.phone,
      date: item.date,
      time: item.time,
    });
  };

  // Update appointment
  const handleUpdate = async () => {
    try {
      const res = await fetch(`http://localhost:3000/doctor-appotment/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setAppointments(
          appointments.map((item) =>
            item._id === editingId ? { ...item, ...formData } : item
          )
        );
        setEditingId(null);
      }
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  const filteredAppointments = appointments
    .filter((item) =>
      item?.phone?.toLowerCase().includes(search.toLowerCase())
    )
    .reverse();

  return (
    <div className="p-8">
      <h3 className="text-cyan-700 text-xl font-semibold">
        মোট অ্যাপয়েন্টমেন্ট : {filteredAppointments.length} / {appointments.length}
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
              <th className="border border-white p-2">ক্রমিক নং</th>
              <th className="border border-white p-2">ডাক্তারের নাম</th>
              <th className="border border-white p-2">রোগীর নাম</th>
              <th className="border border-white p-2">মোবাইল</th>
              <th className="border border-white p-2">তারিখ</th>
              <th className="border border-white p-2">সময়</th>
              <th className="border border-white p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredAppointments.length > 0 ? (
              filteredAppointments.map((item, index) => (
                <tr
                  key={item._id}
                  className="text-center bg-gray-100 hover:bg-gray-200"
                >
                  <td className="border border-cyan-700 p-2">{index + 1}</td>
                  <td className="border border-cyan-700 p-2">{item.doctor}</td>
                  <td className="border border-cyan-700 p-2">{item.patientName}</td>
                  <td className="border border-cyan-700 p-2">{item.phone}</td>
                  <td className="border border-cyan-700 p-2">{item.date}</td>
                  <td className="border border-cyan-700 p-2">{item.time}</td>
                  <td className="border border-cyan-700 p-2 space-x-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="bg-blue-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center text-red-500 p-4">
                  কোনো তথ্য পাওয়া যায়নি!
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Edit Form */}
        {editingId && (
          <div className="mt-6 border p-4 rounded shadow bg-white">
            <h3 className="text-lg font-bold text-cyan-700 mb-4">
              অ্যাপয়েন্টমেন্ট এডিট করুন
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                value={formData.doctor}
                onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
                className="border p-2 rounded"
                placeholder="Doctor"
              />
              <input
                type="text"
                value={formData.patientName}
                onChange={(e) =>
                  setFormData({ ...formData, patientName: e.target.value })
                }
                className="border p-2 rounded"
                placeholder="Patient"
              />
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="border p-2 rounded"
                placeholder="Phone"
              />
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="border p-2 rounded"
              />
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="border p-2 rounded"
              />
            </div>
            <div className="mt-4 space-x-2">
              <button
                onClick={handleUpdate}
                className="bg-green-500 text-white px-4 py-2 rounded"
              >
                Update
              </button>
              <button
                onClick={() => setEditingId(null)}
                className="bg-gray-500 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
