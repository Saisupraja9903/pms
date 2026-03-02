import { useState, useEffect } from "react";
import axios from "axios";
import { FiPlus, FiX, FiUser, FiEdit, FiTrash2 } from "react-icons/fi";

const API = "http://localhost:4000/api/doctors";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewDoctor, setViewDoctor] = useState(null);
  const [editDoctor, setEditDoctor] = useState(null);

  // ================= FETCH DOCTORS =================
  useEffect(() => {
    fetchDoctors();
  }, []);

  async function fetchDoctors() {
    try {
      const res = await axios.get(API);
      setDoctors(res.data);
    } catch (err) {
      console.error("Failed to fetch doctors", err);
    }
  }

  // ================= ADD DOCTOR =================
  const handleAddDoctor = async (doctor) => {
    try {
      await axios.post(API, doctor);
      fetchDoctors();
      setShowAddModal(false);
    } catch (err) {
      console.error("Add doctor failed", err);
    }
  };

  // ================= UPDATE DOCTOR =================
  const handleSaveEdit = async (updated) => {
    try {
      await axios.put(`${API}/${updated.id}`, updated);
      fetchDoctors();
      setEditDoctor(null);
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  // ================= DELETE DOCTOR =================
  const deleteDoctor = async (id) => {
    if (!window.confirm("Delete this doctor?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      fetchDoctors();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  return (
    <div className="p-10 w-full">
      <h1 className="text-2xl font-semibold mb-6">Doctors</h1>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center bg-white border rounded-lg px-4 py-2 w-80 shadow-sm">
          <FiUser className="text-gray-400 text-xl" />
          <input
            type="text"
            placeholder="Search doctors..."
            className="ml-2 outline-none w-full"
          />
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          <FiPlus /> Add Doctor
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-6">
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-600 border-b">
              <th className="pb-3">Name</th>
              <th className="pb-3">Specialization</th>
              <th className="pb-3">Phone</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {doctors.length === 0 && (
              <tr>
                <td colSpan="4" className="py-10 text-center text-gray-400">
                  No doctors found
                </td>
              </tr>
            )}

            {doctors.map((d) => (
              <tr key={d.id} className="border-b">
                <td className="py-3">{d.name}</td>
                <td>{d.specialization}</td>
                <td>{d.phone}</td>
                <td className="flex gap-3 py-3">
                  <button
                    onClick={() => setViewDoctor(d)}
                    className="text-blue-600"
                  >
                    View
                  </button>

                  <button
                    onClick={() => setEditDoctor(d)}
                    className="text-green-600 flex items-center gap-1"
                  >
                    <FiEdit /> Edit
                  </button>

                  <button
                    onClick={() => deleteDoctor(d.id)}
                    className="text-red-600 flex items-center gap-1"
                  >
                    <FiTrash2 /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAddModal && (
        <AddDoctorModal
          save={handleAddDoctor}
          close={() => setShowAddModal(false)}
        />
      )}

      {editDoctor && (
        <EditDoctorModal
          data={editDoctor}
          save={handleSaveEdit}
          close={() => setEditDoctor(null)}
        />
      )}

      {viewDoctor && (
        <ViewDoctorModal
          data={viewDoctor}
          close={() => setViewDoctor(null)}
        />
      )}
    </div>
  );
}

/* ================= MODALS ================= */

function AddDoctorModal({ save, close }) {
  const [form, setForm] = useState({
    name: "",
    specialization: "",
    phone: "",
    email: "",
    experience: "",
    address: ""
  });

  return (
    <ModalWrapper title="Add Doctor" close={close}>
      <DoctorForm form={form} setForm={setForm} />
      <ModalFooter onCancel={close} onSave={() => save(form)} />
    </ModalWrapper>
  );
}

function EditDoctorModal({ data, save, close }) {
  const [form, setForm] = useState({ ...data });

  return (
    <ModalWrapper title="Edit Doctor" close={close}>
      <DoctorForm form={form} setForm={setForm} />
      <ModalFooter onCancel={close} onSave={() => save(form)} />
    </ModalWrapper>
  );
}

function ViewDoctorModal({ data, close }) {
  return (
    <ModalWrapper title="Doctor Details" close={close}>
      <p><b>Name:</b> {data.name}</p>
      <p><b>Specialization:</b> {data.specialization}</p>
      <p><b>Phone:</b> {data.phone}</p>
      <p><b>Email:</b> {data.email}</p>
      <p><b>Experience:</b> {data.experience} years</p>
      <p><b>Address:</b> {data.address}</p>
    </ModalWrapper>
  );
}

/* ================= REUSABLE ================= */

function DoctorForm({ form, setForm }) {
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="grid grid-cols-2 gap-4">
      {["name", "specialization", "phone", "email", "experience"].map((f) => (
        <input
          key={f}
          name={f}
          value={form[f]}
          onChange={handleChange}
          placeholder={f}
          className="border p-2 rounded"
        />
      ))}
      <textarea
        name="address"
        value={form.address}
        onChange={handleChange}
        placeholder="Address"
        className="border p-2 rounded col-span-2"
      />
    </div>
  );
}

function ModalFooter({ onCancel, onSave }) {
  return (
    <div className="flex justify-end gap-3 mt-5">
      <button onClick={onCancel} className="border px-4 py-2 rounded">
        Cancel
      </button>
      <button onClick={onSave} className="bg-blue-600 text-white px-4 py-2 rounded">
        Save
      </button>
    </div>
  );
}

function ModalWrapper({ children, title, close }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-[600px]">
        <div className="flex justify-between mb-4">
          <h2>{title}</h2>
          <button onClick={close}><FiX /></button>
        </div>
        {children}
      </div>
    </div>
  );
}
