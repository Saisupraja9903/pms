// const express = require("express");
// const router = express.Router();
// const db = require("../config/db");

// /* =====================================================
//    GET ALL APPOINTMENTS (USED BY Appointments.jsx)
// ===================================================== */
// router.get("/", async (req, res) => {
//   const [rows] = await db.query(`
//     SELECT
//       a.id,
//       a.patient_id,
//       p.firstName AS patientFirst,
//       p.lastName AS patientLast,
//       a.doctor,
//       a.department,
//       a.appointment_date,
//       a.appointment_time,
//       a.reason,
//       a.status
//     FROM appointments a
//     LEFT JOIN patients p ON a.patient_id = p.id
//     ORDER BY a.created_at DESC
//   `);

//   res.status(200).json({
//     success: true,
//     data: rows,
//     pagination: { pages: 1 }
//   });
// });



// /* =====================================================
//    CREATE APPOINTMENT (BOOK APPOINTMENT MODAL)
// ===================================================== */
// router.post("/", async (req, res) => {
//   const {
//     patient_id,
//     doctor,
//     department,
//     appointment_date,
//     appointment_time,
//     reason,
//     status
//   } = req.body;

//   if (!patient_id || !doctor || !department || !appointment_date || !appointment_time) {
//     return res.status(400).json({
//       success: false,
//       message: "Missing required fields"
//     });
//   }

//   await db.query(
//     `INSERT INTO appointments
//      (patient_id, doctor, department, appointment_date, appointment_time, reason, status, source)
//      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
//     [
//       patient_id,
//       doctor,
//       department,
//       appointment_date,
//       appointment_time,
//       reason || "",
//       status || "Scheduled",
//       "manual"
//     ]
//   );

//   res.status(200).json({
//     success: true,
//     message: "Appointment created successfully"
//   });
// });


// /* =====================================================
//    UPDATE APPOINTMENT (EDIT MODAL) ✅ FIXED
// ===================================================== */
// router.put("/:id", async (req, res) => {
//   const {
//     patient_id,
//     doctor,
//     department,
//     appointment_date,
//     appointment_time,
//     reason,
//     status
//   } = req.body;

//   if (!patient_id || !doctor || !department || !appointment_date || !appointment_time) {
//     return res.status(400).json({
//       success: false,
//       message: "Missing required fields"
//     });
//   }

//   await db.query(
//     `UPDATE appointments SET
//       patient_id = ?,
//       doctor = ?,
//       department = ?,
//       appointment_date = ?,
//       appointment_time = ?,
//       reason = ?,
//       status = ?
//      WHERE id = ?`,
//     [
//       patient_id,
//       doctor,
//       department,
//       appointment_date,
//       appointment_time,
//       reason || "",
//       status || "Scheduled",
//       req.params.id
//     ]
//   );

//   res.status(200).json({
//     success: true,
//     message: "Appointment updated successfully"
//   });
// });


// /* =====================================================
//    DELETE APPOINTMENT
// ===================================================== */
// router.delete("/:id", async (req, res) => {
//   try {
//     await db.query(
//       "DELETE FROM appointments WHERE id = ?",
//       [req.params.id]
//     );

//     res.status(200).json({
//       success: true,
//       message: "Appointment deleted successfully"
//     });

//   } catch (err) {
//     console.error("DELETE APPOINTMENT ERROR:", err);
//     res.status(500).json({
//       success: false,
//       message: "Failed to delete appointment"
//     });
//   }
// });

// module.exports = router;


const express = require("express");
const router = express.Router();
const db = require("../config/db");

/* =====================================================
   GET APPOINTMENTS WITH PAGINATION + SEARCH
   USED BY Appointments.jsx
   URL: /api/appointments?page=1&limit=8&search=
===================================================== */
router.get("/", async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 8;
    const offset = (page - 1) * limit;
    const search = req.query.search || "";

    /* ---------- TOTAL COUNT ---------- */
    const [[{ total }]] = await db.query(
      `
      SELECT COUNT(*) AS total
      FROM appointments a
      LEFT JOIN patients p ON a.patient_id = p.id
      WHERE
        p.firstName LIKE ? OR
        p.lastName LIKE ? OR
        a.doctor LIKE ? OR
        a.reason LIKE ?
      `,
      [
        `%${search}%`,
        `%${search}%`,
        `%${search}%`,
        `%${search}%`
      ]
    );

    /* ---------- PAGINATED DATA ---------- */
    const [rows] = await db.query(
      `
      SELECT
        a.id,
        a.patient_id,
        p.firstName AS patientFirst,
        p.lastName AS patientLast,
        a.doctor,
        a.department,
        a.appointment_date,
        a.appointment_time,
        a.reason,
        a.status
      FROM appointments a
      LEFT JOIN patients p ON a.patient_id = p.id
      WHERE
        p.firstName LIKE ? OR
        p.lastName LIKE ? OR
        a.doctor LIKE ? OR
        a.reason LIKE ?
      ORDER BY a.created_at DESC
      LIMIT ? OFFSET ?
      `,
      [
        `%${search}%`,
        `%${search}%`,
        `%${search}%`,
        `%${search}%`,
        limit,
        offset
      ]
    );

    res.status(200).json({
      success: true,
      data: rows,
      pagination: {
        page,
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (err) {
    console.error("FETCH APPOINTMENTS ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to fetch appointments"
    });
  }
});

/* =====================================================
   CREATE APPOINTMENT (BOOK APPOINTMENT MODAL)
===================================================== */
router.post("/", async (req, res) => {
  try {
    const {
      patient_id,
      doctor,
      department,
      appointment_date,
      appointment_time,
      reason,
      status
    } = req.body;

    if (!patient_id || !doctor || !department || !appointment_date || !appointment_time) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }

    await db.query(
      `
      INSERT INTO appointments
      (patient_id, doctor, department, appointment_date, appointment_time, reason, status, source)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        patient_id,
        doctor,
        department,
        appointment_date,
        appointment_time,
        reason || "",
        status || "Scheduled",
        "manual"
      ]
    );

    res.status(201).json({
      success: true,
      message: "Appointment created successfully"
    });
  } catch (err) {
    console.error("CREATE APPOINTMENT ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to create appointment"
    });
  }
});

/* =====================================================
   UPDATE APPOINTMENT (EDIT MODAL)
===================================================== */
router.put("/:id", async (req, res) => {
  try {
    const {
      patient_id,
      doctor,
      department,
      appointment_date,
      appointment_time,
      reason,
      status
    } = req.body;

    if (!patient_id || !doctor || !department || !appointment_date || !appointment_time) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }

    await db.query(
      `
      UPDATE appointments SET
        patient_id = ?,
        doctor = ?,
        department = ?,
        appointment_date = ?,
        appointment_time = ?,
        reason = ?,
        status = ?
      WHERE id = ?
      `,
      [
        patient_id,
        doctor,
        department,
        appointment_date,
        appointment_time,
        reason || "",
        status || "Scheduled",
        req.params.id
      ]
    );

    res.status(200).json({
      success: true,
      message: "Appointment updated successfully"
    });
  } catch (err) {
    console.error("UPDATE APPOINTMENT ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to update appointment"
    });
  }
});

/* =====================================================
   DELETE APPOINTMENT
===================================================== */
router.delete("/:id", async (req, res) => {
  try {
    await db.query(
      "DELETE FROM appointments WHERE id = ?",
      [req.params.id]
    );

    res.status(200).json({
      success: true,
      message: "Appointment deleted successfully"
    });
  } catch (err) {
    console.error("DELETE APPOINTMENT ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to delete appointment"
    });
  }
});

module.exports = router;



// const express = require("express");
// const router = express.Router();
// const db = require("../config/db");

// /* ================= GET ALL APPOINTMENTS ================= */
// router.post("/", async (req, res) => {
//   try {
//     const {
//       patient_id,
//       doctor,
//       department,
//       appointment_date,
//       appointment_time,
//       reason,
//       status
//     } = req.body;

//     if (!patient_id || !doctor || !department || !appointment_date || !appointment_time) {
//       return res.status(400).json({ message: "Missing fields" });
//     }

//     await db.query(
//       `INSERT INTO appointments
//       (patient_id, doctor, department, appointment_date, appointment_time, reason, status, source)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
//       [
//         patient_id,
//         doctor,
//         department,
//         appointment_date,
//         appointment_time,
//         reason || "",
//         status || "Scheduled",
//         "manual"
//       ]
//     );

//     res.json({ success: true });
//   } catch (err) {
//     res.status(500).json({ message: "Create failed" });
//   }
// });


// module.exports = router;
