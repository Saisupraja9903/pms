import { useState, useEffect } from "react";

import { FiPlus, FiSearch, FiEdit, FiTrash2, FiX } from "react-icons/fi";
import axios from "axios";

const API = "http://localhost:4000/api/billing";

export default function Billing() {
  const [invoices, setInvoices] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [patients, setPatients] = useState([]);


  // Auto-calculated summary values
//   const totalRevenue = invoices.reduce((sum, inv) => sum + inv.amount, 0);
// const totalRevenue = invoices.reduce(
//   (sum, x) => sum + Number(x.amount || 0),
//     0
// );

// const pendingPayments = invoices
//   .filter(i => i.status === "pending")
//   .reduce((s, i) => s + Number(i.amount || 0), 0);

// const paidAmount = invoices
//   .filter(i => i.status === "paid")
//   .reduce((s, i) => s + Number(i.amount || 0), 0);

const [summary, setSummary] = useState({
  totalRevenue: 0,
  pendingAmount: 0,
  paidAmount: 0
});

  // Filter invoices for table
const filteredInvoices = invoices.filter((inv) => {
  const patient = inv.patient || "";
  const invoice = inv.invoice || "";

 const matchesFilter =
  filter === "all" || inv.status.toLowerCase() === filter;

  const matchesSearch =
    patient.toLowerCase().includes(search.toLowerCase()) ||
    invoice.toLowerCase().includes(search.toLowerCase());

  return matchesFilter && matchesSearch;
});


  // Add new invoice
 const handleAdd = async (data) => {
  try {
  await axios.post(API, {
  patient: data.patient,
  service: data.service,
  amount: Number(data.amount),
  status: data.status,
  date: data.date
});



    // reload data from DB
    fetchInvoices();
    fetchSummary();

    setShowModal(false);
  } catch (err) {
    console.error(err);
    alert("Failed to save invoice");
  }
};

  async function fetchInvoices() {
  const res = await axios.get(
    `${API}?status=${filter}&search=${search}`
  );
  setInvoices(res.data);
}

async function fetchSummary() {
  const res = await axios.get(`${API}/summary`);
  setSummary(res.data);
}

async function fetchPatients() {
  const res = await axios.get("http://localhost:4000/patients");
  setPatients(res.data);
}

  // Edit invoice
  const handleSaveEdit = (data) => {
    const updated = invoices.map((inv) =>
      inv.id === data.id ? data : inv
    );
    setInvoices(updated);
    setEditing(null);
  };

  // Delete invoice
  const handleDelete = (id) => {
    if (window.confirm("Do you want to delete this invoice?")) {
      setInvoices(invoices.filter((inv) => inv.id !== id));
    }
  };
  useEffect(() => {
  fetchInvoices();
    fetchPatients(); 
  fetchSummary();
}, [filter, search]);

// ✅ FIX: convert summary values to numbers
const totalRevenue = Number(summary.totalRevenue || 0);
const pendingPayments = Number(summary.pendingAmount || 0);
const paidAmount = Number(summary.paidAmount || 0);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-semibold mb-6">Billing</h1>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-3 gap-6 mb-10">
       <Card
  title="Total Revenue"
 amount={`₹${totalRevenue.toFixed(2)}`}

  color="text-green-600"
  bg="bg-green-100"
/>

<Card
  title="Pending Payments"
amount={`₹${pendingPayments.toFixed(2)}`}

  color="text-yellow-600"
  bg="bg-yellow-100"
/>

<Card
  title="Paid Amount"
 amount={`₹${paidAmount.toFixed(2)}`}

  color="text-blue-600"
  bg="bg-blue-100"
/>


      </div>

      {/* SEARCH + FILTER + BUTTON */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3 bg-white px-4 py-2 border rounded-lg w-96">
          <FiSearch className="text-gray-400" />
          <input
            placeholder="Search by patient or invoice number..."
            className="outline-none w-full"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex gap-3">
          <button
            className={`px-4 py-2 rounded-lg border ${
              filter === "all" ? "bg-blue-600 text-white" : "bg-white"
            }`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={`px-4 py-2 rounded-lg border ${
              filter === "pending" ? "bg-blue-600 text-white" : "bg-white"
            }`}
            onClick={() => setFilter("pending")}
          >
            Pending
          </button>
          <button
            className={`px-4 py-2 rounded-lg border ${
              filter === "paid" ? "bg-blue-600 text-white" : "bg-white"
            }`}
            onClick={() => setFilter("paid")}
          >
            Paid
          </button>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <FiPlus /> Create Invoice
        </button>
      </div>

      {/* BILLING TABLE */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
       <table className="w-full table-fixed text-left">
  <thead>
    <tr className="text-gray-600 border-b">
      <th className="pb-3 w-32">Invoice</th>
      <th className="pb-3 w-40">Patient</th>
      <th className="pb-3 w-56">Service</th>
      <th className="pb-3 w-32">Date</th>
      <th className="pb-3 w-28 text-right">Amount</th>
      <th className="pb-3 w-28 text-center">Status</th>
      <th className="pb-3 w-24 text-center">Actions</th>
    </tr>
  </thead>

  <tbody>
    {filteredInvoices.map((inv) => (
      <tr key={inv.id} className="border-b">
        <td className="py-3">{inv.invoice}</td>
        <td>{inv.patient}</td>
        <td>{inv.service}</td>
        <td>{inv.date}</td>

       <td className="text-right">₹{Number(inv.amount).toFixed(2)}</td>


        <td className="text-center">
          <span
            className={`px-3 py-1 rounded-full text-sm ${
              inv.status === "pending"
                ? "bg-yellow-200 text-yellow-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {inv.status}
          </span>
        </td>

        <td className="flex justify-center gap-4 py-3">
          <button className="text-blue-600"><FiEdit /></button>
          <button className="text-red-600"><FiTrash2 /></button>
        </td>
      </tr>
    ))}
  </tbody>
</table>

      </div>

      {/* Create Invoice Modal */}
      {showModal && (
  <InvoiceModal
    onSave={handleAdd}
    onClose={() => setShowModal(false)}
    patients={patients}
  />
)}

      

      {editing && (
        <InvoiceModal
  initial={editing}
  onSave={handleSaveEdit}
  onClose={() => setEditing(null)}
  patients={patients}
/>

      )}
    </div>
  );
}

/* ------------------------ CARD COMPONENT ------------------------ */

function Card({ title, amount, bg, color }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-6 flex items-start gap-4">
      <div className={`${bg} ${color} p-3 rounded-lg text-xl`}>$</div>
      <div>
        <p className="text-gray-600">{title}</p>
        <h2 className="text-2xl font-bold">{amount}</h2>
      </div>
    </div>
  );
}

/* ------------------------ INVOICE MODAL ------------------------ */

function InvoiceModal({ onSave, onClose, patients = [], initial = null }) {

  const isEdit = !!initial;

  const [form, setForm] = useState({
    id: initial?.id || Date.now(),
    invoice: initial?.invoice || `INV-${Math.floor(Math.random() * 10000)}`,
    patient: initial?.patient || "",
    service: initial?.service || "",
    date: initial?.date || "",
   amount: initial?.amount || "",

    status: initial?.status || "pending",
  });

  const update = (e) => {
    const { name, value } = e.target;
   setForm({
  ...form,
  [name]: name === "amount"
    ? (value === "" ? "" : Number(value))
    : value,
});

  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50 pointer-events-auto">

  <div className="bg-white w-[600px] p-6 rounded-xl shadow-lg pointer-events-auto">

        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-semibold">
            {isEdit ? "Edit Invoice" : "Create Invoice"}
          </h2>
          <button onClick={onClose}>
            <FiX className="text-xl" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <select
  className="p-3 border rounded"
  name="patient"
  value={form.patient}
  onChange={update}
>
  <option value="">-- Select Patient --</option>
  {patients.map((p) => (
    <option key={p.id} value={`${p.firstName} ${p.lastName}`}>
      {p.firstName} {p.lastName}
    </option>
  ))}
</select>

          {/* <input
            className="p-3 border rounded"
            placeholder="Patient Name"
            name="patient"
            value={form.patient}
            onChange={update}
          /> */}
          <input
            className="p-3 border rounded"
            placeholder="Service"
            name="service"
            value={form.service}
            onChange={update}
          />
          <input
            type="date"
            className="p-3 border rounded"
            name="date"
            value={form.date}
            onChange={update}
          />
          <input
            type="number"
            className="p-3 border rounded"
            placeholder="Amount"
            name="amount"
            value={form.amount}
            onChange={update}
          />

          <select
            className="p-3 border rounded"
            name="status"
            value={form.status}
            onChange={update}
          >
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
          </select>
        </div>

        <div className="flex justify-end gap-4 mt-6">
          <button onClick={onClose} className="px-5 py-2 border rounded">
            Cancel
          </button>
          <button
            onClick={() => onSave(form)}
            className="px-5 py-2 bg-blue-600 text-white rounded"
          >
            {isEdit ? "Save Changes" : "Create Invoice"}
          </button>
        </div>
      </div>
    </div>
  );
}
