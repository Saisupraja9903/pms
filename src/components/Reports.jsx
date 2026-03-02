// src/components/Reports.jsx
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { FiDownload } from "react-icons/fi";

const API = process.env.REACT_APP_API_BASE || ""; // set in .env if you have backend

export default function Reports() {
  const [view, setView] = useState("daily"); // "daily" | "monthly"
  const [selectedDate, setSelectedDate] = useState(getToday());
  const [selectedMonth, setSelectedMonth] = useState(getToday().slice(0, 7)); // YYYY-MM
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState(null); // will store an array of day-rows

  useEffect(() => {
    // fetch when filters change
    fetchReport();
    // eslint-disable-next-line
  }, [view, selectedDate, selectedMonth]);

 async function fetchReport() {
  setLoading(true);
  try {
    if (view === "daily") {
      const res = await axios.get(
        `${API}/reports/daily?date=${selectedDate}`
      );
      setReportData(res.data);
    } else {
      const res = await axios.get(
        `${API}/reports/monthly?month=${selectedMonth}`
      );
      setReportData(res.data);
    }
  } catch (err) {
    console.error("Failed to load reports", err);
    setReportData(emptyStats());
  } finally {
    setLoading(false);
  }
}


  // ======== Derived stats ========
  // reportData is expected to be array of day rows: { date, totalPatients, newPatients, totalAppointments, completedAppointments, cancelledAppointments, totalRevenue, pendingAmount, paidAmount }
  const dailyStats = useMemo(() => {
    if (!reportData) return emptyStats();
    if (view === "daily") {
      // find the day row for selectedDate
      const found = Array.isArray(reportData)
        ? reportData.find((r) => r.date === selectedDate)
        : reportData;
      return found || emptyStats();
    }
    return emptyStats();
  }, [reportData, view, selectedDate]);

  const monthlyStats = useMemo(() => {
    if (!reportData || !Array.isArray(reportData)) return emptyStats();
    // sum rows for the selected month
    const rows = reportData.filter((r) => r.date.startsWith(selectedMonth));
    return rows.reduce(
      (acc, cur) => ({
        totalPatients: acc.totalPatients + (cur.totalPatients || 0),
        newPatients: acc.newPatients + (cur.newPatients || 0),
        totalAppointments: acc.totalAppointments + (cur.totalAppointments || 0),
        completedAppointments: acc.completedAppointments + (cur.completedAppointments || 0),
        cancelledAppointments: acc.cancelledAppointments + (cur.cancelledAppointments || 0),
        totalRevenue: acc.totalRevenue + Number(cur.totalRevenue || 0),
        pendingAmount: acc.pendingAmount + Number(cur.pendingAmount || 0),
        paidAmount: acc.paidAmount + Number(cur.paidAmount || 0),
      }),
      emptyStats()
    );
  }, [reportData, selectedMonth]);

  const currentStats = view === "daily" ? dailyStats : monthlyStats;

  // For monthly table rows
  const monthlyRows = useMemo(() => {
    if (!reportData) return [];
    return Array.isArray(reportData) ? reportData.filter((r) => r.date.startsWith(selectedMonth)) : [];
  }, [reportData, selectedMonth]);

  // ======== Helpers ========
  const formatINR = (value) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 2 }).format(Number(value || 0));

  function exportCSV() {
  const rows = [
    ["Metric", "Value"],
    ["Total Patients", currentStats.totalPatients],
    ["Total Appointments", currentStats.totalAppointments],
    ["Completed Appointments", currentStats.completedAppointments],
    ["Cancelled Appointments", currentStats.cancelledAppointments],
    ["Total Revenue", currentStats.totalRevenue],
    ["Pending Amount", currentStats.pendingAmount],
    ["Paid Amount", currentStats.paidAmount]
  ];

  const csv = rows
    .map(r => r.map(v => `"${v}"`).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");

  a.href = url;
  a.download =
    view === "daily"
      ? `report-${selectedDate}.csv`
      : `report-${selectedMonth}.csv`;

  a.click();
  URL.revokeObjectURL(url);
}


  // ======== Render ========
  return (
    <div className="p-10 w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-semibold">Reports</h1>
          <p className="text-gray-500 text-sm">Daily and monthly performance analytics</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="inline-flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setView("daily")}
              className={`px-4 py-2 rounded-md text-sm font-medium ${view === "daily" ? "bg-white shadow text-blue-600" : "text-gray-600"}`}
            >
              Daily
            </button>
            <button
              onClick={() => setView("monthly")}
              className={`px-4 py-2 rounded-md text-sm font-medium ${view === "monthly" ? "bg-white shadow text-blue-600" : "text-gray-600"}`}
            >
              Monthly
            </button>
          </div>

          <button onClick={exportCSV} className="flex items-center gap-2 bg-white border px-3 py-2 rounded hover:bg-gray-50">
            <FiDownload /> Export CSV
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between mb-6">
        {view === "daily" ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">Select date</span>
            <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="border rounded-lg px-3 py-2 text-sm" />
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">Select month</span>
            <input type="month" value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)} className="border rounded-lg px-3 py-2 text-sm" />
          </div>
        )}

        <div>
          <button onClick={fetchReport} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Refresh</button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <SummaryCard title="Total Patients" value={currentStats.totalPatients} subtitle={view === "daily" ? "Selected day" : "Selected month"} />
        <SummaryCard title="New Patients" value={currentStats.newPatients} subtitle="Registered" />
        <SummaryCard title="Total Appointments" value={currentStats.totalAppointments} subtitle="Slots" />
        <SummaryCard title="Completed Appointments" value={currentStats.completedAppointments} subtitle="Completed" />
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <MoneyCard title="Total Revenue" amount={formatINR(currentStats.totalRevenue)} bg="bg-green-100" />
        <MoneyCard title="Pending Payments" amount={formatINR(currentStats.pendingAmount)} bg="bg-yellow-100" />
        <MoneyCard title="Paid Amount" amount={formatINR(currentStats.paidAmount)} bg="bg-blue-100" />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h2 className="text-lg font-semibold mb-4">
          {view === "daily" ? `Daily Summary – ${selectedDate}` : `Monthly Breakdown – ${selectedMonth}`}
        </h2>

        {loading ? (
          <div className="py-8 text-center text-gray-500">Loading...</div>
        ) : view === "daily" ? (
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-600 border-b">
                <th className="pb-3">Metric</th>
                <th className="pb-3">Value</th>
              </tr>
            </thead>
           <tbody>
  <Row label="Total Patients" value={currentStats.totalPatients} />
  <Row label="Total Appointments" value={currentStats.totalAppointments} />
  <Row label="Completed Appointments" value={currentStats.completedAppointments} />
  <Row label="Cancelled Appointments" value={currentStats.cancelledAppointments} />
  <Row label="Total Revenue" value={formatINR(currentStats.totalRevenue)} />
  <Row label="Pending Amount" value={formatINR(currentStats.pendingAmount)} />
  <Row label="Paid Amount" value={formatINR(currentStats.paidAmount)} />
</tbody>

          </table>
        ) : (
          <table className="w-full text-left table-fixed">
            <thead>
              <tr className="text-gray-600 border-b">
                <th className="pb-3 w-36">Date</th>
                <th className="pb-3 w-28">Patients</th>
                <th className="pb-3 w-28">Appointments</th>
                <th className="pb-3">Revenue</th>
                <th className="pb-3">Pending</th>
                <th className="pb-3">Paid</th>
              </tr>
            </thead>
            <tbody>
              {monthlyRows.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-gray-500">No data for this month</td>
                </tr>
              ) : (
                monthlyRows.map((r) => (
                  <tr key={r.date} className="border-b">
                    <td className="py-3">{r.date}</td>
                    <td>{r.totalPatients || 0}</td>
                    <td>{r.totalAppointments || 0}</td>
                    <td>{formatINR(r.totalRevenue)}</td>
                    <td>{formatINR(r.pendingAmount)}</td>
                    <td>{formatINR(r.paidAmount)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* ---------------- small components ---------------- */

function SummaryCard({ title, value, subtitle }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-5">
      <p className="text-xs uppercase tracking-wide text-gray-500">{title}</p>
      <p className="text-3xl font-semibold mt-2">{value ?? 0}</p>
      {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
    </div>
  );
}

function MoneyCard({ title, amount, bg = "bg-green-100" }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-5 flex items-start gap-4">
      <div className={`${bg} text-blue-700 w-10 h-10 rounded-lg flex items-center justify-center text-xl font-bold`}>₹</div>
      <div>
        <p className="text-gray-600 text-sm">{title}</p>
        <p className="text-xl font-semibold mt-1">{amount}</p>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <tr className="border-b">
      <td className="py-2 text-sm text-gray-600">{label}</td>
      <td className="py-2 text-sm font-medium">{value ?? "—"}</td>
    </tr>
  );
}

/* ---------------- utils ---------------- */

function getToday() {
  const d = new Date();
  const pad = (n) => n.toString().padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function emptyStats() {
  return {
    totalPatients: 0,
    newPatients: 0,
    totalAppointments: 0,
    completedAppointments: 0,
    cancelledAppointments: 0,
    totalRevenue: 0,
    pendingAmount: 0,
    paidAmount: 0,
  };
}

/* ---------- Simple mock data (used if API missing) ---------- */
// function mockReportData() {
//   // create 10 days of mock data in current month
//   const today = new Date();
//   const arr = [];
//   for (let i = 1; i <= 10; i++) {
//     const d = new Date(today.getFullYear(), today.getMonth(), i);
//     const date = d.toISOString().slice(0, 10);
//     arr.push({
//       date,
//       totalPatients: Math.floor(Math.random() * 20) + 5,
//       newPatients: Math.floor(Math.random() * 5),
//       totalAppointments: Math.floor(Math.random() * 25),
//       completedAppointments: Math.floor(Math.random() * 20),
//       cancelledAppointments: Math.floor(Math.random() * 3),
//       totalRevenue: Math.floor(Math.random() * 5000) + 1000,
//       pendingAmount: Math.floor(Math.random() * 1000),
//       paidAmount: Math.floor(Math.random() * 4000),
//     });
//   }
//   return arr;
// }
  