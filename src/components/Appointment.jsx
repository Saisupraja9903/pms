import { useEffect, useState } from "react";
import axios from "axios";
import { FiPlus, FiX, FiEdit, FiTrash2, FiCalendar } from "react-icons/fi";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from "react-router-dom";
import {  useLocation } from "react-router-dom";

// ✅ PLACE THIS AT TOP (above Appointments component)
// function toLocalDatetime(dt) {
//   if (!dt) return "";
//   const d = new Date(dt.replace(" ", "T"));
//   const pad = n => n.toString().padStart(2, "0");
//   return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
// }


// const API = "http://localhost:4000";
const API = "http://localhost:4000";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [limit] = useState(8);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState([]);


  const [showBooking, setShowBooking] = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
const location = useLocation();

  // doctors list (static placeholder — replace with API if you have one)
  // const doctorsList = [
  //   { name: 'Dr. Williams', department: 'Cardiology' },
  //   { name: 'Dr. Johnson', department: 'Orthopedics' },
  //   { name: 'Dr. Green', department: 'General Medicine' },
  //   { name: 'Dr. Brown', department: 'Pediatrics' }
  // ];

  const [onlineBookings, setOnlineBookings] = useState([]);


 useEffect(() => {
  fetchPatients();
  fetchDoctors();
}, []);


  useEffect(() => {

    fetchAppointments();
    // eslint-disable-next-line
  }, [page, search]);

async function fetchPatients() {
  try {
    const res = await axios.get("http://localhost:4000/patients");

    setPatients(
      res.data.map(p => ({
        id: p.id,
        name: `${p.firstName} ${p.lastName}`
      }))
    );

  } catch (err) {
    console.error("Failed to load patients", err);
  }
}
async function fetchDoctors() {
  try {
    const res = await axios.get("http://localhost:4000/api/doctors");

    setDoctors(
      res.data.map(d => ({
        id: d.id,
        name: d.name,
        department: d.specialization // mapping
      }))
    );
  } catch (err) {
    console.error("Failed to load doctors", err);
  }
}



  async function fetchAppointments(){
    setLoading(true);
    try {
      const q = new URLSearchParams({ page, limit, search });
      const res = await axios.get(`${API}/api/appointments?${q.toString()}`);
     if (res.data?.data) {
  setAppointments(res.data.data);
  setPages(1);
}

    } catch (err) {
      console.error(err);
     console.log("Error loading appointments");
    } finally {
      setLoading(false);
    }
  }
  async function fetchOnlineBookings() {
  try {
    const res = await axios.get(`${API}/api/online-appointments`);
    setOnlineBookings(Array.isArray(res.data) ? res.data : []);
  } catch (err) {
    console.error(err);
  }
}


async function updateStatus(id, status) {
  try {
    await axios.put(
      `${API}/api/online-appointments/${id}/status`,
      { status }
    );

    toast.success(`Appointment ${status}`);

    // 🔁 Refresh BOTH lists
    fetchOnlineBookings();
    fetchAppointments(); // 👈 THIS LINE IS IMPORTANT

  } catch (err) {
    toast.error("Failed to update status");
  }
}



async function handleCreate(payload) {
  try {
    await axios.post(`${API}/api/appointments`, payload);

    // ✅ SUCCESS FLOW
    setShowBooking(false);     // close modal
    fetchAppointments();      // refresh list

  } catch (err) {
    console.error("CREATE ERROR:", err.response?.data || err);
    // ❌ NO TOAST ERROR
  }
}



  async function handleUpdate(payload){
    try {
      await axios.put(`${API}/api/appointments/${payload.id}`, payload);
    console.log("Appointment created");
      setEditing(null);
      fetchAppointments();
    } catch (err) {
      console.error(err);
      toast.error('Update failed');
    }
  }

  async function handleDelete(id){
    if(!window.confirm('Delete this appointment?')) return;
    try {
      await axios.delete(`${API}/api/appointments/${id}`);
      toast.success('Deleted');
      fetchAppointments();
    } catch (err) {
      console.error(err);
      toast.error('Delete failed');
    }
  }


useEffect(() => {
  fetchOnlineBookings();
  const interval = setInterval(fetchOnlineBookings, 3000);
  return () => clearInterval(interval);
}, []);



const navigate = useNavigate();


  return (
    <div className="p-10">
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <input
            className="px-4 py-2 border rounded-lg"
            placeholder="Search by patient, doctor or reason..."
            value={search}
            onChange={(e)=>{ setSearch(e.target.value); setPage(1); }}
          />
          <button className="px-3 py-2 bg-white border rounded-lg" onClick={()=>fetchAppointments()}>Search</button>
        </div>

        <div className="flex items-center gap-3">
  {/* Book Appointment */}
  <button
    onClick={() => setShowBooking(true)}
    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
  >
    <FiPlus /> Book Appointment
  </button>

 
</div>

      </div>

      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h2 className="text-lg font-semibold mb-4">Appointments</h2>

        {loading ? <div className="py-8 text-center">Loading...</div> : (
          <>
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-600 border-b">
                  <th className="pb-3">Patient</th>
                  <th className="pb-3">Doctor</th>
                  <th className="pb-3">Dept</th>
                  <th className="pb-3">Date & Time</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.length === 0 && (
                  <tr><td colSpan="6" className="py-8 text-center text-gray-400">No appointments found</td></tr>
                )}

                {appointments.map(ap => (
                  <tr key={ap.id} className="border-b">
                    <td className="py-3">{ap.patientFirst ? `${ap.patientFirst} ${ap.patientLast || ''}` : '—'}</td>
                    <td>{ap.doctor}</td>
                    <td>{ap.department}</td>
                    <td>
  {ap.appointment_date || '—'} {ap.appointment_time || ''}
</td>

                    <td>{ap.status}</td>
                    <td className="flex gap-3 py-3">
                      <button className="text-blue-600" onClick={()=>setViewing(ap)}>View</button>
                      <button className="text-green-600" onClick={()=>setEditing(ap)}>Edit</button>
                      <button className="text-red-600" onClick={()=>handleDelete(ap.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            <div className="flex justify-between items-center mt-4">
              <div className="text-gray-500">Page {page} of {pages}</div>
              <div className="flex gap-2">
                <button onClick={()=>setPage(p => Math.max(1, p-1))} className="px-3 py-1 border rounded">Prev</button>
                <button onClick={()=>setPage(p => Math.min(pages, p+1))} className="px-3 py-1 border rounded">Next</button>
              </div>
            </div>
          </>
        )}
      </div>
     {/* ================= ONLINE BOOKING SECTION ================= */}
<div className="mt-8 bg-white rounded-xl shadow-sm border p-6">
  <div className="flex items-center justify-between mb-4">
    <h2 className="text-lg font-semibold text-green-700">
      Online Appointment Requests
    </h2>

   <button
  onClick={() => navigate("/appointments/online")}
  className="bg-green-600 text-white px-5 py-2 rounded-lg"
>
  New Online Booking
</button>
  </div>
{/* 
  {onlineBookings.length === 0 ? (
    <p className="text-gray-400 text-sm">No online booking requests</p>
  ) : ( */}
  {onlineBookings.filter(b => b.status === "Approved").length === 0 ? (
  <p className="text-gray-400">No approved online appointments</p>
) : (


<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  {onlineBookings
    .filter(b => b.status === "Approved")
    .map(ob => (
      <div
        key={ob.id}
        className="bg-green-50 border border-green-200 rounded-xl p-4"
      >
        <div className="font-semibold text-green-700">
          {ob.department} — {ob.doctor}
        </div>

        <div className="text-sm text-gray-600 mt-1">
          📅 {new Date(ob.preferred_date).toLocaleDateString()} | ⏰ {ob.preferred_time}
        </div>

        <div className="text-sm mt-1">
          👤 {ob.full_name}
        </div>

        <div className="text-sm">
          📞 {ob.phone}
        </div>

        <span className="inline-block mt-2 px-3 py-1 rounded-full text-sm bg-green-100 text-green-700">
          Approved
        </span>
      </div>
    ))}
</div>

  )}
</div>

      {/* Booking Modal */}
      {showBooking && (
        <BookingModal
          onClose={()=>setShowBooking(false)}
          patients={patients}
          doctors={doctors}
          onSave={handleCreate}
        />
      )}

      {/* Edit Modal */}
      {editing && (
        <BookingModal
          initial={editing}
          onClose={()=>setEditing(null)}
          patients={patients}
          doctors={doctors}
          onSave={handleUpdate}
        />
      )}

      {/* View Modal */}
      {viewing && (
        <ViewAppointmentModal data={viewing} close={()=>setViewing(null)} />
      )}
    </div>
  );
}

/* ---------- Booking Modal (Create & Edit) --------------- */
function BookingModal({ onClose, onSave, patients = [], doctors = [], initial = null }) {
  const isEdit = !!initial;
const [form, setForm] = useState({
  id: initial?.id,
  patient_id: initial?.patient_id || (patients[0]?.id || ''),
  doctor: initial?.doctor || (doctors[0]?.name || ''),
  department: initial?.department || (doctors[0]?.department || ''),
  appointment_date: initial?.appointment_date || '',
  appointment_time: initial?.appointment_time || '',
  reason: initial?.reason || '',
  status: initial?.status || 'Scheduled'
});


  function toLocalDatetime(dt){
    const d = new Date(dt);
    // format "YYYY-MM-DDTHH:MM" as value for datetime-local
    const pad = n => n.toString().padStart(2,'0');
    const y = d.getFullYear();
    const m = pad(d.getMonth()+1);
    const day = pad(d.getDate());
    const hh = pad(d.getHours());
    const mm = pad(d.getMinutes());
    return `${y}-${m}-${day}T${hh}:${mm}`;
  }

  function handleChange(e){
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  function handleDoctorChange(e){
    const d = doctors.find(x => x.name === e.target.value);
    setForm(f => ({ ...f, doctor: e.target.value, department: d?.department || '' }));
  }

 function submit() {
    // ✅ ADD THIS AS FIRST LINE
  console.log("BOOK CLICKED", form);
  if (!form.patient_id) {
    toast.error("Please select a patient");
    return;
  }

  if (!form.appointment_date) {
    toast.error("Please select appointment date");
    return;
  }

  if (!form.appointment_time) {
    toast.error("Please select appointment time");
    return;
  }

  const payload = {
    patient_id: Number(form.patient_id),
    doctor: form.doctor,
    department: form.department,
    appointment_date: form.appointment_date,
    appointment_time: form.appointment_time,
    reason: form.reason || "",
    status: form.status || "Scheduled"
  };

   // ✅ ADD THIS AFTER PAYLOAD
  console.log("PAYLOAD SENT", payload);

  onSave(payload); // ✅ API CALL FINALLY WORKS
}



  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-[700px] rounded-xl p-6 shadow">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">{isEdit ? 'Edit Appointment' : 'Book Appointment'}</h3>
          <button onClick={onClose}><FiX/></button>
        </div>

        <div className="grid grid-cols-2 gap-4">

  {/* Patient */}
  <div>
    <label className="text-sm">Select Patient</label>
    <select
      name="patient_id"
      value={form.patient_id}
      onChange={handleChange}
      className="w-full p-3 border rounded mt-1"
    >
      <option value="">-- Select patient --</option>
      {patients.map(p => (
        <option key={p.id} value={p.id}>{p.name}</option>
      ))}
    </select>
  </div>

  {/* Doctor */}
  <div>
    <label className="text-sm">Doctor</label>
    <select
      name="doctor"
      value={form.doctor}
      onChange={handleDoctorChange}
      className="w-full p-3 border rounded mt-1"
    >
      {doctors.map(d => (
        <option key={d.name} value={d.name}>
          {d.name} — {d.department}
        </option>
      ))}
    </select>
  </div>

  {/* Department */}
  <div>
    <label className="text-sm">Department</label>
    <input
      name="department"
      value={form.department}
      onChange={handleChange}
      className="w-full p-3 border rounded mt-1"
    />
  </div>

  {/* ✅ DATE */}
  <div>
    <label className="text-sm">Date</label>
    <input
      type="date"
      name="appointment_date"
      value={form.appointment_date}
      onChange={handleChange}
      className="w-full p-3 border rounded mt-1"
    />
  </div>

  {/* ✅ TIME */}
  <div>
    <label className="text-sm">Time</label>
    <input
      type="time"
      name="appointment_time"
      value={form.appointment_time}
      onChange={handleChange}
      className="w-full p-3 border rounded mt-1"
    />
  </div>

  {/* Reason */}
  <div className="col-span-2">
    <label className="text-sm">Reason / Notes</label>
    <textarea
      name="reason"
      value={form.reason}
      onChange={handleChange}
      className="w-full p-3 border rounded mt-1"
      rows="3"
    />
  </div>
          <div>

</div>

          <div>
            <label className="text-sm">Status</label>
            <select name="status" value={form.status} onChange={handleChange} className="w-full p-3 border rounded mt-1">
              <option>Scheduled</option>
              <option>Confirmed</option>
              <option>In Progress</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>
          </div>
        </div>           

        <div className="flex justify-end gap-3 mt-5">
          <button onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
         <button
  type="button"
  onClick={() => {
    console.log("BOOK BUTTON CLICKED");
    submit();
  }}
  className="px-5 py-2 bg-blue-600 text-white rounded"
>
  {isEdit ? "Save" : "Book"}
</button>


        </div>
      </div>
    </div>
  );
}

/* ---------- View Appointment Modal ---------- */
function ViewAppointmentModal({ data, close }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-[600px] rounded-xl p-6 shadow">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Appointment Details</h3>
          <button onClick={close}><FiX/></button>
        </div>

        <div className="space-y-3">
          <div><strong>Patient:</strong> {data.patientFirst ? `${data.patientFirst} ${data.patientLast || ''}` : '—'}</div>
          <div><strong>Doctor:</strong> {data.doctor}</div>
          <div><strong>Department:</strong> {data.department}</div>
          <div><strong>Date & Time:</strong> {data.appointment_date} {data.appointment_time}
</div>
          <div><strong>Status:</strong> {data.status}</div>
          <div><strong>Reason:</strong><div className="p-2 bg-gray-50 rounded">{data.reason || '—'}</div></div>
        </div>

        <div className="flex justify-end mt-6">
          <button onClick={close} className="px-4 py-2 border rounded">Close</button>
        </div>
        
      </div>
    </div>
    
  );
}