// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function MySchedule() {
//   const [appointments, setAppointments] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:4000/api/online-appointments")
//       .then((res) => {
//         setAppointments(Array.isArray(res.data) ? res.data : []);
//       })
//       .catch(() => setAppointments([]));
//   }, []);

//   return (
//     <div className="p-10">
//       <h2 className="text-xl font-semibold mb-4">My Appointments</h2>

//       {appointments.length === 0 && (
//         <p className="text-gray-500">No appointments yet</p>
//       )}

//       {appointments.map((a) => (
//         <div
//           key={a.id}
//           className="bg-white p-4 rounded-lg shadow mb-3"
//         >
//           <div className="font-semibold text-lg">
//             {a.department} — {a.doctor}
//           </div>

//           <div className="text-sm text-gray-600">
//             📅 {new Date(a.preferred_date).toLocaleDateString()} | ⏰ {a.preferred_time}

//           </div>

//           <div className="text-sm mt-1">
//             👤 {a.full_name} ({a.gender})
//           </div>

//           <div className="text-sm">
//             📞 {a.phone}
//           </div>

//           <div className="text-sm italic text-gray-500">
//             Reason: {a.reason}
//           </div>

//           <span
//             className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-medium
//               ${
//                 a.status === "Approved"
//                   ? "bg-green-100 text-green-700"
//                   : a.status === "Rejected"
//                   ? "bg-red-100 text-red-700"
//                   : "bg-orange-100 text-orange-700"
//               }`}
//           >
//             {a.status || "Pending"}
//           </span>
//         </div>
//       ))}
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const API = "http://localhost:4000";

export default function MySchedule() {
  const [appointments, setAppointments] = useState([]);
  const [reschedule, setReschedule] = useState(null);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = () => {
    axios
      .get(`${API}/api/online-appointments`)
      .then((res) => {
        setAppointments(Array.isArray(res.data) ? res.data : []);
      })
      .catch(() => setAppointments([]));
  };

  return (
    <div className="p-10">
      <h2 className="text-xl font-semibold mb-6">My Appointments</h2>

      {appointments.length === 0 && (
        <p className="text-gray-500">No appointments yet</p>
      )}

      {appointments.map((a) => (
        <div
          key={a.id}
          className="bg-white p-5 rounded-xl shadow mb-4 border"
        >
          <div className="font-semibold text-lg">
            {a.department} — {a.doctor}
          </div>

          <div className="text-sm text-gray-600 mt-1">
            📅 {new Date(a.preferred_date).toLocaleDateString()} | ⏰{" "}
            {a.preferred_time}
          </div>

          <div className="text-sm mt-1">
            👤 {a.full_name} ({a.gender})
          </div>

          <div className="text-sm">
            📞 {a.phone}
          </div>

          <div className="text-sm italic text-gray-500 mt-1">
            Reason: {a.reason}
          </div>

          {/* STATUS */}
          <span
            className={`inline-block mt-3 px-3 py-1 rounded-full text-sm font-medium
              ${
                a.status === "Approved"
                  ? "bg-green-100 text-green-700"
                  : a.status === "Rejected"
                  ? "bg-red-100 text-red-700"
                  : "bg-orange-100 text-orange-700"
              }`}
          >
            {a.status || "Pending"}
          </span>

          {/* RESCHEDULE BUTTON */}
          {a.status === "Rejected" && (
            <button
              onClick={() => setReschedule(a)}
              className="block mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Reschedule
            </button>
          )}
        </div>
      ))}

      {/* RESCHEDULE MODAL */}
      {reschedule && (
        <RescheduleModal
          data={reschedule}
          onClose={() => setReschedule(null)}
          onSuccess={() => {
            setReschedule(null);
            loadAppointments();
          }}
        />
      )}
    </div>
  );
}

/* ================= RESCHEDULE MODAL ================= */

function RescheduleModal({ data, onClose, onSuccess }) {
  const navigate = useNavigate();

  // const [date, setDate] = useState(data.preferred_date);
  const [date, setDate] = useState(
  new Date(data.preferred_date).toISOString().split("T")[0]
);

  const [time, setTime] = useState(data.preferred_time);
  const [loading, setLoading] = useState(false);
  const formattedDate = new Date(date).toISOString().split("T")[0];

//  const submit = async () => {
//   if (!date || !time) {
//     alert("Please select date and time");
//     return;
//   }

//   try {
//     setLoading(true);

//     await axios.put(
//   `http://localhost:4000/api/online-appointments/${data.id}/reschedule`,
//   {
//     preferred_date: formattedDate,
//     preferred_time: time
//   }
// );

//     alert("Reschedule submitted successfully ✅");

//     onSuccess();
//     navigate("/patient/schedule");

//   } catch (err) {
//     console.error(err.response?.data || err);
//     alert("Failed to reschedule ❌");
//   } finally {
//     setLoading(false);
//   }
// };
 const submit = async () => {
  if (!date || !time) return alert("Select date & time");

  await axios.put(
    `http://localhost:4000/api/online-appointments/${data.id}/reschedule`,
    {
      preferred_date: formattedDate,
      preferred_time: time
    }
  );

  alert("Reschedule sent for approval ✅");

  onSuccess();

  // OPTIONAL: stay on schedule OR redirect
  navigate("/patient/schedule");
};


  // 12-hour time slots
  const timeSlots = Array.from({ length: 24 }, (_, i) => {
    const format = (h) => {
      const p = h >= 12 ? "PM" : "AM";
      const hr = h % 12 || 12;
      return `${String(hr).padStart(2, "0")}:00 ${p}`;
    };
    return `${format(i)} - ${format((i + 1) % 24)}`;
  });

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-[420px] shadow-lg">
        <h3 className="text-lg font-semibold mb-4">
          Reschedule Appointment
        </h3>

        <label className="text-sm">New Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full p-2 border rounded mt-1 mb-3"
        />

        <label className="text-sm">New Time Slot</label>
        <select
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="w-full p-2 border rounded mt-1 mb-4"
        >
          {timeSlots.map((slot) => (
            <option key={slot}>{slot}</option>
          ))}
        </select>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>

          <button
            onClick={submit}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Saving..." : "Submit"}
          </button>
        </div>
      </div>
    </div>
  );
}
