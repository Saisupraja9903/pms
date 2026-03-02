import { useState, useEffect } from "react";
import { FiSearch, FiPlus, FiUser, FiX, FiEdit, FiTrash2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Patients() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [patients, setPatients] = useState([]);
  const [viewPatient, setViewPatient] = useState(null);
  const [editPatient, setEditPatient] = useState(null);

  const navigate = useNavigate();

  // LOAD PATIENTS FROM BACKEND
  useEffect(() => {
    axios.get("http://localhost:4000/patients")
      .then(res => setPatients(res.data))
      .catch(err => console.log("Load Patients Error:", err));
  }, []);

  // ADD PATIENT
  const handleAddPatient = (newPatient) => {
  axios.post("http://localhost:4000/patients", newPatient)
    .then((res) => {
      axios.get("http://localhost:4000/patients")
        .then(r => setPatients(r.data));   // reload latest data
      setShowAddModal(false);
    })
    .catch(err => console.log("Add Error:", err));
};


  // UPDATE PATIENT
  const handleSaveEdit = (updatedPatient) => {
    axios.put(`http://localhost:4000/patients/${updatedPatient.id}`, updatedPatient)
      .then(() => {
        setPatients(patients.map(p => p.id === updatedPatient.id ? updatedPatient : p));
        setEditPatient(null);
      })
      .catch(err => console.log("Edit Error:", err));
  };

  // DELETE PATIENT
  const handleDelete = (id) => {
    if (window.confirm("Are you sure?")) {
      axios.delete(`http://localhost:4000/patients/${id}`)
        .then(() => {
          setPatients(patients.filter(p => p.id !== id));
        })
        .catch(err => console.log("Delete Error:", err));
    }
  };

  return (
    <div className="p-10 w-full">
      <h1 className="text-2xl font-semibold mb-6">Patients</h1>

      {/* SEARCH + ADD BUTTON */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center bg-white border rounded-lg px-4 py-2 w-80 shadow-sm">
          <FiSearch className="text-gray-400 text-xl" />
          <input
            type="text"
            placeholder="Search patients..."
            className="ml-2 outline-none w-full"
          />
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
        >
          <FiPlus className="text-lg" />
          Add Patient
        </button>
      </div>

      {/* PATIENT TABLE */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-600 border-b">
              <th className="pb-3">Patient</th>
              <th className="pb-3">Contact</th>
              <th className="pb-3">DOB</th>
              <th className="pb-3">Blood Type</th>
              <th className="pb-3">Condition</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {patients.length === 0 && (
              <tr>
                <td colSpan="6">
                  <div className="flex flex-col items-center py-10 text-gray-400">
                    <FiUser className="text-4xl mb-2" />
                    No patients found
                  </div>
                </td>
              </tr>
            )}

            {patients.map((p) => (
              <tr key={p.id} className="border-b">
                <td className="py-3">{p.firstName} {p.lastName}</td>
                <td>{p.phone}</td>
                <td>{new Date(p.dob).toISOString().split("T")[0]}</td>
                  {/* <td>{p.dob ? new Date(p.dob).toISOString().split("T")[0] : "—"}</td> */}

                <td>{p.bloodType}</td>
             <td>{p.patientCondition || "—"}</td>




                <td className="flex gap-3 py-3">
                  {/* VIEW */}
                  <button
                    onClick={() => navigate(`/patients/${p.id}`, { state: p })}
                    className="text-blue-600 hover:underline"
                  >
                    View
                  </button>

                  {/* EDIT */}
                  <button
                    onClick={() => setEditPatient(p)}
                    className="text-green-600 flex items-center gap-1 hover:underline"
                  >
                    <FiEdit /> Edit
                  </button>

                  {/* DELETE */}
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="text-red-600 flex items-center gap-1 hover:underline"
                  >
                    <FiTrash2 /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODALS */}
      {showAddModal && (
        <AddPatientModal
          save={handleAddPatient}
          close={() => setShowAddModal(false)}
        />
      )}

      {editPatient && (
        <EditPatientModal
          data={editPatient}
          save={handleSaveEdit}
          close={() => setEditPatient(null)}
        />
      )}
    </div>
  );
}

/* ------------------ INPUT FIELD ------------------ */
function Input({ label, name, value, onChange, type = "text" }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full p-3 border rounded-lg mt-1 bg-gray-50"
      />
    </div>
  );
}

/* ---------------- ADD PATIENT MODAL ---------------- */
function AddPatientModal({ save, close }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    gender: "Male",
    phone: "",
    email: "",
    bloodType: "",
    allergies: "",
    address: "",
    condition: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <ModalWrapper title="Add New Patient" close={close}>
      <div className="grid grid-cols-2 gap-4">
        <Input label="First Name" name="firstName" value={form.firstName} onChange={handleChange} />
        <Input label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} />
        <Input label="Date of Birth" name="dob" type="date" value={form.dob} onChange={handleChange} />

        {/* Gender */}
        <div>
          <label className="text-sm font-medium">Gender</label>
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg mt-1 bg-gray-50"
          >
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </div>

        <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} />
        <Input label="Email" name="email" value={form.email} onChange={handleChange} />
        <Input label="Blood Type" name="bloodType" value={form.bloodType} onChange={handleChange} />
        <Input label="Allergies" name="allergies" value={form.allergies} onChange={handleChange} />
        <Input label="Condition" name="condition" value={form.condition} onChange={handleChange} />
      </div>

      <div className="mt-4">
        <label className="text-sm font-medium">Address</label>
        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg mt-1 bg-gray-50"
          rows="3"
        ></textarea>
      </div>

      <div className="flex justify-end gap-4 mt-6">
        <button onClick={close} className="px-4 py-2 border rounded-lg">Cancel</button>
        <button
          onClick={() => save(form)}
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Add Patient
        </button>
      </div>
    </ModalWrapper>
  );
}

/* ---------------- EDIT PATIENT MODAL ---------------- */

function EditPatientModal({ data, save, close }) {
 const [form, setForm] = useState({
  ...data,
  condition: data.patientCondition || ""
});



  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <ModalWrapper title="Edit Patient" close={close}>
      <div className="grid grid-cols-2 gap-4">
        <Input label="First Name" name="firstName" value={form.firstName} onChange={handleChange} />
        <Input label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} />
        <Input label="DOB" name="dob" type="date" value={form.dob} onChange={handleChange} />
        <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} />
        <Input label="Email" name="email" value={form.email} onChange={handleChange} />
        <Input label="Blood Type" name="bloodType" value={form.bloodType} onChange={handleChange} />
       <Input label="Condition" name="condition" value={form.condition || ""} onChange={handleChange} />

      </div>

      <div className="mt-4">
        <label className="text-sm font-medium">Address</label>
        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg mt-1 bg-gray-50"
          rows="3"
        ></textarea>
      </div>

      <div className="flex justify-end gap-4 mt-6">
        <button onClick={close} className="px-4 py-2 border rounded-lg">Cancel</button>
        <button
          onClick={() => save(form)}
          className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Save Changes
        </button>
      </div>
    </ModalWrapper>
  );
}

/* ---------------- MODAL WRAPPER ---------------- */

function ModalWrapper({ children, title, close }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white w-[700px] max-h-[90vh] overflow-y-auto rounded-xl shadow-lg p-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button onClick={close}>
            <FiX className="text-2xl text-gray-500 hover:text-black" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
