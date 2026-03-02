const express = require("express");
const cors = require("cors");
require("dotenv").config();

// ROUTES
const authRoutes = require("./routes/auth");
const patientRoutes = require("./routes/patients");
const onlineAppointmentsRoutes = require("./routes/onlineAppointments");
const appointmentsRoutes = require("./routes/appointments");
const doctorsRoutes = require("./routes/doctors");
const billingRoutes = require("./routes/billing");
const reportsRoutes = require("./routes/reports");

const app = express();
app.use(cors());
app.use(express.json());

// ================= ROUTE MOUNTING =================
app.use("/auth", authRoutes);
app.use("/patients", patientRoutes);
app.use("/api/appointments", appointmentsRoutes);

// ONLINE BOOKING
app.use("/api/online-appointments", onlineAppointmentsRoutes);
app.use("/api/doctors", doctorsRoutes);
app.use("/api/billing", billingRoutes);
app.use("/api/reports", reportsRoutes);



// TEST
app.get("/", (req, res) => {
  res.send("PMS Backend Running 🚀");
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(`✅ Server running on port ${PORT}`)
);

// const express = require("express");
// const cors = require("cors");
// require("dotenv").config();

// // ================= ROUTES =================
// const authRoutes = require("./routes/auth");
// const patientRoutes = require("./routes/patients");
// const appointmentsRoutes = require("./routes/appointments");
// const onlineAppointmentsRoutes = require("./routes/onlineAppointments");
// const doctorsRoutes = require("./routes/doctors");

// const app = express();

// // ================= MIDDLEWARE =================
// app.use(cors());
// app.use(express.json());

// // ================= ROUTE MOUNTING =================

// // Auth
// app.use("/auth", authRoutes);

// // Patients
// app.use("/api/patients", patientRoutes);

// // Appointments (MAIN)
// app.use("/api/appointments", appointmentsRoutes);

// // Online Appointment Booking
// app.use("/api/online-appointments", onlineAppointmentsRoutes);

// // Doctors
// app.use("/api/doctors", doctorsRoutes);

// // ================= TEST ROUTE =================
// app.get("/", (req, res) => {
//   res.send("PMS Backend Running 🚀");
// });

// // ================= SERVER =================
// const PORT = process.env.PORT || 4000;
// app.listen(PORT, () => {
//   console.log(`✅ Server running on port ${PORT}`);
// });
