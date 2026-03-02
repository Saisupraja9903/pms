import { FiUsers, FiCalendar, FiUser, FiCreditCard, FiPlus } from "react-icons/fi";

export default function Dashboard() {
  const stats = [
    { label: "Total Patients", value: 530, icon: <FiUsers />, bg: "bg-blue-100", text: "text-blue-600" },
    { label: "Today's Appointments", value: 7, icon: <FiCalendar />, bg: "bg-indigo-100", text: "text-indigo-600" },
    { label: "Available Doctors", value: 10, icon: <FiUser />, bg: "bg-blue-50", text: "text-blue-700" },
    { label: "Pending Bills", value: "$8,240", icon: <FiCreditCard />, bg: "bg-yellow-100", text: "text-yellow-600" },
  ];

  const appointments = [
    { patient: "Mia Clark", doctor: "Dr. Williams", dept: "Cardiology", time: "10:00 AM", status: "Scheduled", color: "bg-blue-100 text-blue-700" },
    { patient: "John Doe", doctor: "Dr. Johnson", dept: "Orthopedics", time: "11:30 AM", status: "Confirmed", color: "bg-green-100 text-green-700" },
    { patient: "Emily Stone", doctor: "Dr. Green", dept: "General Medicine", time: "12:00 PM", status: "In Progress", color: "bg-yellow-100 text-yellow-700" },
    { patient: "Saran Smith", doctor: "Dr. Brown", dept: "Pediatrics", time: "2:00 PM", status: "Scheduled", color: "bg-blue-100 text-blue-700" },
  ];

  return (
    <div className="p-10 w-full">

      {/* PAGE TITLE */}
      <h1 className="text-2xl font-semibold mb-6">Patient Management Dashboard</h1>

      {/* STATS CARDS */}
      <div className="grid grid-cols-4 gap-6 mb-10">
  {stats.map((item, index) => (
    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border flex items-center gap-4">
      
      {/* ICON BOX */}
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${item.bg} ${item.text} text-2xl`}>
        {item.icon}
      </div>

      {/* TEXT SECTION */}
      <div>
        <p className="text-gray-500 text-sm">{item.label}</p>
        <p className="text-2xl font-bold mt-1">{item.value}</p>
      </div>

    </div>
  ))}
</div>


      {/* APPOINTMENTS TABLE */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h2 className="text-lg font-semibold mb-4">Today's Appointments</h2>

        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-600 border-b">
              <th className="pb-3">Patient</th>
              <th className="pb-3">Doctor</th>
              <th className="pb-3">Department</th>
              <th className="pb-3">Time</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="py-3">{item.patient}</td>
                <td>{item.doctor}</td>
                <td>{item.dept}</td>
                <td>{item.time}</td>
                <td>
                  <span className={`px-3 py-1 rounded-full text-sm ${item.color}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex gap-6 mt-8">

        <ActionButton icon={<FiPlus />} text="New Patient" />
        <ActionButton icon={<FiCalendar />} text="New Appointment" />
        <ActionButton icon={<FiCreditCard />} text="Generate Bill" />
        <ActionButton icon={<FiUsers />} text="View Reports" />

      </div>

    </div>
  );
}

// ACTION BUTTON COMPONENT
function ActionButton({ icon, text }) {
  return (
    <div className="flex items-center gap-3 bg-white p-4 rounded-xl border shadow-sm cursor-pointer hover:shadow transition">
      <div className="bg-blue-100 text-blue-600 p-2 rounded-lg text-xl">{icon}</div>
      <span className="font-medium">{text}</span>
    </div>
  );
}
