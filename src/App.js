// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Sidebar from "./components/Sidebar";
// import Dashboard from "./components/Dashboard";
// import Patients from "./components/Patients";
// import PatientProfile from "./components/PatientProfile";
// import Appointments from "./components/Appointment";
// import Doctor from "./components/Doctor";
// import Billing from "./components/Billing";
// import Reports from "./components/Reports";
// import Login from "./components/Login";

// export default function App() {
//   return (
//     <BrowserRouter>
//       {/* <div className="flex h-screen bg-gray-100"> */}
// <div>
//         {/* <Sidebar /> */}
//         <Login/>


//         <div className="flex-1 overflow-auto">
//           <Routes>
//             <Route path="/" element={<Dashboard />} />
//             <Route path="/patients" element={<Patients />} />
//             <Route path="/patients/:id" element={<PatientProfile />} />
//              <Route path="/appointments" element={<Appointments />} />
//              <Route path="/doctor" element={<Doctor />} />
//              <Route path="/billing" element={<Billing />} />
//              <Route path="/reports" element={<Reports />} />

            
//           </Routes>
//         </div>

//       </div>
//     </BrowserRouter>
//   );
// }


// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Sidebar from "./components/Sidebar";
// import Dashboard from "./components/Dashboard";
// import Patients from "./components/Patients";
// import PatientProfile from "./components/PatientProfile";
// import Appointments from "./components/Appointment";
// import Doctor from "./components/Doctor";
// import Billing from "./components/Billing";
// import Reports from "./components/Reports";
// import Login from "./components/Login";

// export default function App() {
//   const token = localStorage.getItem("token"); // check login

//   return (
//     <BrowserRouter>
//       {token ? (
//         // LOGGED-IN UI
//         <div className="flex h-screen bg-gray-100">
//           <Sidebar />

//           <div className="flex-1 overflow-auto">
//             <Routes>
//               <Route path="/" element={<Dashboard />} />
//               <Route path="/patients" element={<Patients />} />
//               <Route path="/patients/:id" element={<PatientProfile />} />
//               <Route path="/appointments" element={<Appointments />} />
//               <Route path="/doctor" element={<Doctor />} />
//               <Route path="/billing" element={<Billing />} />
//               <Route path="/reports" element={<Reports />} />
//             </Routes>
//           </div>
//         </div>
//       ) : (
//         // NOT LOGGED-IN UI
//         <Login />
//       )}
//     </BrowserRouter>
//   );
// }


import { BrowserRouter, Routes, Route } from "react-router-dom";

// ADMIN
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Patients from "./components/Patients";
import PatientProfile from "./components/PatientProfile";
import Appointments from "./components/Appointment";
import Doctor from "./components/Doctor";
import Billing from "./components/Billing";
import Reports from "./components/Reports";

// PATIENT
import PatientSidebar from "./components/PatientSidebar";
import BookAppointment from "./components/BookAppointment";
import MySchedule from "./components/MySchedule";
import History from "./components/History";
import Settings from "./components/Settings";
import OnlineBookings from "./components/OnlineBookings";

// AUTH
import Login from "./components/Login";

export default function App() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role"); // admin | patient

  if (!token) return <Login />;

  // ================= ADMIN =================
  if (role === "admin") {
    return (
      <BrowserRouter>
        <div className="flex h-screen bg-gray-100">
          <Sidebar />
          <div className="flex-1 overflow-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/patients" element={<Patients />} />
              <Route path="/patients/:id" element={<PatientProfile />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/appointments/online" element={<OnlineBookings />} />
              <Route path="/doctor" element={<Doctor />} />
              <Route path="/billing" element={<Billing />} />
              <Route path="/reports" element={<Reports />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    );
  }

  // ================= PATIENT =================
 else{
  return (
    <BrowserRouter>
      <div className="flex h-screen bg-gray-100">
        <PatientSidebar />
        <div className="flex-1 overflow-auto">
          <Routes>
            <Route path="/patient/book" element={<BookAppointment />} />
            <Route path="/patient/schedule" element={<MySchedule />} />
            <Route path="/patient/history" element={<History />} />
            <Route path="/patient/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
 }
  // return <Login />;
}
