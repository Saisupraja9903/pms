import { useLocation, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiUser, FiCalendar } from "react-icons/fi";

export default function PatientProfile() {
  const { state } = useLocation(); 
  const navigate = useNavigate();

const p = state;



 if (!state) {
 
    return (
      <div className="p-10">
        <h2>No patient data found.</h2>
        <button onClick={() => navigate(-1)} className="text-blue-600 underline">
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="p-10 w-full">

      {/* BACK BUTTON */}
      <button
        onClick={() => navigate("/patients")}
        className="flex items-center gap-2 text-gray-600 mb-4 hover:text-black"
      >
        <FiArrowLeft /> Back to Patients
      </button>

      {/* HEADER */}
      <div className="bg-white rounded-xl shadow p-6 flex items-center gap-6">
        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
          <FiUser className="text-4xl text-blue-600" />
        </div>

        <div>
          <h1 className="text-2xl font-semibold">
            {p.firstName} {p.lastName}
          </h1>
          <p className="text-gray-600">
            {p.dob ? getAge(p.dob) : "–"} years old • {p.gender}
          </p>
        </div>
      </div>

      {/* TABS - only 2 */}
      <div className="flex gap-8 border-b mt-6 text-gray-600 text-sm">
        <Tab text="Overview" active />
        <Tab text="Appointments" />
      </div>

      {/* MAIN CONTENT */}
      <div className="grid grid-cols-2 gap-6 mt-6">

        {/* PERSONAL INFO */}
        <Card title="Personal Information">
          <Info label="Date of Birth" value={p.dob} />
          <Info label="Phone" value={p.phone} />
          <Info label="Email" value={p.email} />
          <Info label="Address" value={p.address} />
        </Card>

        {/* MEDICAL SUMMARY */}
        <Card title="Medical Summary">
          <Info label="Blood Type" value={p.bloodType} />
          <Info label="Allergies" value={p.allergies} />
         <Info 
  label="Condition / Suffering From" 
  value={p.patientCondition || "—"} 
/>


        </Card>

      </div>

      {/* APPOINTMENTS */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-4">Appointments</h2>

        {/* Display appointments when backend is connected */}
        <p className="text-gray-500">
          Appointment details will appear here after connecting backend.
        </p>
      </div>

    </div>
  );
}

/* ---------- COMPONENTS ---------- */

function Tab({ text, active }) {
  return (
    <div
      className={`flex items-center gap-2 px-2 pb-3 cursor-pointer ${
        active ? "text-blue-600 border-b-2 border-blue-600"
               : "hover:text-black"
      }`}
    >
      {text}
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="font-medium">{value || "—"}</p>
    </div>
  );
}

function getAge(date) {
  const dob = new Date(date);
  const diff = Date.now() - dob.getTime();
  return Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000));
}
