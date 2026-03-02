import { useState } from "react";
import axios from "axios";

export default function OnlineAppointmentForm() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    dob: "",
    gender: "Male",
    preferredDate: "",
    preferredTime: "09:00 AM - 10:00 AM",
    department: "",
    doctor: "",
    reason: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

 const submit = async (e) => {
  e.preventDefault();

  try {
    await axios.post(
      "http://localhost:4000/api/online-appointments",
      {
        ...form,
        status: "Pending",
        source: "online"
      }
    );

    alert("Appointment request sent successfully ✅");

    // Redirect to My Schedule page
    window.location.href = "/patient/schedule";

  } catch (err) {
    console.error(err);
    alert("Failed to submit appointment ❌");
  }
};

  // Generate 12-hour AM/PM time slots dynamically
  const timeSlots = Array.from({ length: 24 }, (_, i) => {
    const formatHour = (hour) => {
      const period = hour >= 12 ? "PM" : "AM";
      const h = hour % 12 || 12; // Convert 0 to 12
      return `${String(h).padStart(2, "0")}:00 ${period}`;
    };
    const startTime = formatHour(i);
    const endTime = formatHour((i + 1) % 24);
    return `${startTime} - ${endTime}`;
  });

//   const submit = async (e) => {
//   e.preventDefault();
//   await axios.post("http://localhost:4000/api/online-appointments", form);
//   alert("Appointment request sent successfully");
// };
  return (
    <div className="w-full flex justify-center px-4 py-6">
      <form
        onSubmit={submit}
        className="bg-white p-6 sm:p-8 rounded-2xl shadow w-full max-w-3xl"
      >
        <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-center sm:text-left">
          Book Appointment
        </h2>

        {/* PATIENT DETAILS */}
        <h3 className="font-medium mb-3">Patient Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Full Name" name="fullName" onChange={handleChange} />
          <Input label="Mobile Number" name="phone" onChange={handleChange} />
          {/* <Input label="Email (optional)" name="email" onChange={handleChange} /> */}
          <Input
            label="Date of Birth"
            type="date"
            name="dob"
            onChange={handleChange}
          />

          <div>
            <label className="text-sm">Gender</label>
            <select
              name="gender"
              onChange={handleChange}
              className="w-full p-3 border rounded-lg mt-1"
            >
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        {/* APPOINTMENT DETAILS */}
        <h3 className="font-medium mt-6 mb-3">Appointment Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Preferred Date"
            type="date"
            name="preferredDate"
            onChange={handleChange}
          />
          <div>
            <label className="text-sm">Preferred Time Slot</label>
            <select
              name="preferredTime"
              onChange={handleChange}
              className="w-full p-3 border rounded-lg mt-1"
            >
              {timeSlots.map((slot) => (
                <option key={slot}>{slot}</option>
              ))}
            </select>
          </div>
          <Input
            label="Department / Specialty"
            name="department"
            onChange={handleChange}
          />
          <Input
            label="Doctor Name / Any Available"
            name="doctor"
            onChange={handleChange}
          />
        </div>

        <div className="mt-4">
          <label className="text-sm">Reason / Symptoms</label>
          <textarea
            name="reason"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg mt-1"
            rows="3"
          />
        </div>

        <button className="mt-6 w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition">
          Submit Appointment
        </button>
      </form>
    </div>
  );
}

function Input({ label, name, type = "text", onChange }) {
  return (
    <div>
      <label className="text-sm">{label}</label>
      <input
        type={type}
        name={name}
        onChange={onChange}
        className="w-full p-3 border rounded-lg mt-1"
      />
    </div>
  );
}
