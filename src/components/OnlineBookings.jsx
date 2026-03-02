// import { useEffect, useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";

// const API = process.env.REACT_APP_API_BASE || "http://localhost:4000";

// export default function OnlineBookings() {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   async function fetchBookings() {
//     setLoading(true);
//     try {
//       const res = await axios.get(
//   `${API}/api/online-appointments?pending=true`
// );


//       const data = Array.isArray(res.data) ? res.data : [];

//       // show only pending / rescheduled requests
//     setBookings(
//   data.filter(
//     (b) => !b.status || b.status === "Pending"
//   )
// );


//     } catch (err) {
//       toast.error("Failed to load bookings");
//     } finally {
//       setLoading(false);
//     }
//   }

//   // async function updateStatus(id, status) {
//   //   try {
//   //     await axios.put(
//   //       `${API}/api/online-appointments/${id}/status`,
//   //       { status }
//   //     );

//   //     toast.success(`Appointment ${status}`);
//   //     fetchBookings();
//   //   } catch (err) {
//   //     toast.error("Status update failed");
//   //   }
//   // }
// //   async function updateStatus(id, status) {
// //   try {
// //     await axios.put(
// //       `${API}/api/online-appointments/${id}/status`,
// //       { status }
// //     );

// //     toast.success("Appointment approved successfully ✅");

// //     // remove approved card smoothly
// //     setBookings(prev => prev.filter(b => b.id !== id));

// //   } catch (err) {
// //     toast.error("Failed to update status");
// //   }
// // }

// async function approveBooking(id) {
//   try {
//     await axios.put(
//       `${API}/api/online-appointments/approve/${id}`
//     );

//     toast.success("Appointment approved and added to Appointments ✅");

//     // remove approved card
//     setBookings(prev => prev.filter(b => b.id !== id));

//   } catch (err) {
//     console.error(err);
//     toast.error("Approval failed");
//   }
// }


//   return (
//     <div className="p-10">
//       <h2 className="text-xl font-semibold mb-6 text-green-700">
//         Online Appointment Requests
//       </h2>

//       {loading && <p>Loading...</p>}

//       {!loading && bookings.length === 0 && (
//         <p className="text-gray-400">No online booking requests</p>
//       )}

//       <div className="space-y-4">
//         {bookings.map((b) => (
//           <div
//             key={b.id}
//             className="bg-white border rounded-xl p-5 shadow-sm"
//           >
//             <div className="flex justify-between">
//               <div>
//                 <h3 className="font-semibold text-lg">
//                   {b.department} — {b.doctor}
//                 </h3>

//                 <p className="text-sm text-gray-600 mt-1">
//                   📅 {new Date(b.preferred_date).toLocaleDateString()} | ⏰{" "}
//                   {b.preferred_time}
//                 </p>

//                 <p className="mt-2">
//                   👤 {b.full_name} ({b.gender})
//                 </p>

//                 <p>📞 {b.phone}</p>

//                 <p className="text-sm mt-1">
//                   <strong>Reason:</strong> {b.reason}
//                 </p>

//                 <span
//                   className={`inline-block mt-2 px-3 py-1 rounded-full text-sm
//                     ${
//                       b.status === "Approved"
//                         ? "bg-green-100 text-green-700"
//                         : b.status === "Rejected"
//                         ? "bg-red-100 text-red-700"
//                         : "bg-orange-100 text-orange-700"
//                     }`}
//                 >
//                   {b.status || "Pending"}
//                 </span>
//               </div>

//               <div className="flex flex-col gap-2">
//                 <button
//   disabled={b.status === "Approved"}
//   onClick={() => {
//     if (window.confirm("Are you sure you want to approve this appointment?")) {
//       approveBooking(b.id);
//     }
//   }}
//   className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded disabled:bg-gray-300"
// >
//   Approve
// </button>


//                 <button
//                   disabled={b.status === "Rejected"}
//                   onClick={() => updateStatus(b.id, "Rejected")}
//                   className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded disabled:bg-gray-300"
//                 >
//                   Reject
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


// import { useEffect, useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";

// const API = process.env.REACT_APP_API_BASE || "http://localhost:4000";

// export default function OnlineBookings() {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   // ================= FETCH ONLINE BOOKINGS =================
//   async function fetchBookings() {
//     setLoading(true);
//     try {
//       const res = await axios.get(
//         `${API}/api/online-appointments?pending=true`
//       );

//       const data = Array.isArray(res.data) ? res.data : [];

//       // show only pending bookings
//       setBookings(
//         data.filter((b) => !b.status || b.status === "Pending")
//       );
//     } catch (err) {
//       toast.error("Failed to load bookings");
//     } finally {
//       setLoading(false);
//     }
//   }

//   // ================= APPROVE BOOKING =================
//   async function approveBooking(id) {
//     try {
//       await axios.put(
//         `${API}/api/online-appointments/approve/${id}`
//       );

//       toast.success("Appointment approved and added to Appointments ✅");

//       // remove approved card from UI
//       setBookings((prev) => prev.filter((b) => b.id !== id));
//     } catch (err) {
//       console.error(err);
//       toast.error("Approval failed");
//     }
//   }

  

//   // ================= REJECT BOOKING =================
//   async function rejectBooking(id) {
//     try {
//       await axios.put(
//         `${API}/api/online-appointments/${id}/status`,
//         { status: "Rejected" }
//       );

//       toast.success("Appointment rejected ❌");

//       // remove rejected card from UI
//       setBookings((prev) => prev.filter((b) => b.id !== id));
//     } catch (err) {
//       console.error(err);
//       toast.error("Rejection failed");
//     }
//   }

//   return (
//     <div className="p-10">
//       <h2 className="text-xl font-semibold mb-6 text-green-700">
//         Online Appointment Requests
//       </h2>

//       {loading && <p>Loading...</p>}

//       {!loading && bookings.length === 0 && (
//         <p className="text-gray-400">No online booking requests</p>
//       )}

//       <div className="space-y-4">
//         {bookings.map((b) => (
//           <div
//             key={b.id}
//             className="bg-white border rounded-xl p-5 shadow-sm"
//           >
//             <div className="flex justify-between">
//               <div>
//                 <h3 className="font-semibold text-lg">
//                   {b.department} — {b.doctor}
//                 </h3>

//                 <p className="text-sm text-gray-600 mt-1">
//                   📅 {new Date(b.preferred_date).toLocaleDateString()} | ⏰{" "}
//                   {b.preferred_time}
//                 </p>

//                 <p className="mt-2">
//                   👤 {b.full_name} ({b.gender})
//                 </p>

//                 <p>📞 {b.phone}</p>

//                 <p className="text-sm mt-1">
//                   <strong>Reason:</strong> {b.reason}
//                 </p>

//                 <span
//                   className={`inline-block mt-2 px-3 py-1 rounded-full text-sm
//                     ${
//                       b.status === "Approved"
//                         ? "bg-green-100 text-green-700"
//                         : b.status === "Rejected"
//                         ? "bg-red-100 text-red-700"
//                         : "bg-orange-100 text-orange-700"
//                     }`}
//                 >
//                   {b.status || "Pending"}
//                 </span>
//               </div>

//               <div className="flex flex-col gap-2">
//                 {/* APPROVE */}
//                 <button
//   onClick={() => {
//     const ok = window.confirm(
//       "Are you sure you want to approve this appointment?"
//     );

//     if (ok) {
//      approveBooking(b.id);

//     }
//   }}
//   className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
// >
//   Approve
// </button>


//                 {/* REJECT */}
//                 <button
//                   disabled={b.status === "Rejected"}
//                   onClick={() => {
//                     if (
//                       window.confirm(
//                         "Are you sure you want to reject this appointment?"
//                       )
//                     ) {
//                       rejectBooking(b.id);
//                     }
//                   }}
//                   className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded disabled:bg-gray-300"
//                 >
//                   Reject
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const API = process.env.REACT_APP_API_BASE || "http://localhost:4000";

export default function OnlineBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBookings();
  }, []);

  async function fetchBookings() {
    setLoading(true);
    try {
      const res = await axios.get(
        `${API}/api/online-appointments?pending=true`
      );
      setBookings(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      toast.error("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  }

  async function approveBooking(id) {
  try {
    await axios.put(
      `${API}/api/online-appointments/approve/${id}`
    );

    toast.success("Appointment approved successfully ✅");

    // remove card instantly
    setBookings(prev => prev.filter(b => b.id !== id));

  } catch (err) {
    console.error(err);
    toast.error("Approval failed");
  }
}


  async function rejectBooking(id) {
    try {
      await axios.put(
        `${API}/api/online-appointments/${id}/status`,
        { status: "Rejected" }
      );

      toast.success("Appointment rejected ❌");
      setBookings(prev => prev.filter(b => b.id !== id));
    } catch (err) {
      toast.error("Rejection failed");
    }
  }

  return (
    <div className="p-10">
      <h2 className="text-xl font-semibold mb-6 text-green-700">
        Online Appointment Requests
      </h2>

      {loading && <p>Loading...</p>}

      {!loading && bookings.length === 0 && (
        <p className="text-gray-400">No online booking requests</p>
      )}

      <div className="space-y-4">
        {bookings.map(b => (
          <div key={b.id} className="bg-white border rounded-xl p-5 shadow-sm">
            <div className="flex justify-between">
              <div>
                <h3 className="font-semibold text-lg">
                  {b.department} — {b.doctor}
                </h3>

                <p className="text-sm text-gray-600 mt-1">
                  📅 {new Date(b.preferred_date).toLocaleDateString()} | ⏰ {b.preferred_time}
                </p>

                <p className="mt-2">👤 {b.full_name}</p>
                <p>📞 {b.phone}</p>

                <p className="text-sm mt-1">
                  <strong>Reason:</strong> {b.reason}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <button
  onClick={() => {
    const ok = window.confirm(
      "Are you sure you want to approve this appointment?"
    );

    if (ok) {
      approveBooking(b.id);
    }
  }}
  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
>
  Approve
</button>


                <button
                  onClick={() => {
                    if (window.confirm("Reject this appointment?")) {
                      rejectBooking(b.id);
                    }
                  }}
                  className="bg-red-600 text-white px-4 py-2 rounded"
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
