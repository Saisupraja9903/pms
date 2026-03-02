// const express = require("express");
// const router = express.Router();
// const db = require("../config/db");

// /* CREATE ONLINE APPOINTMENT */
// router.post("/", async (req, res) => {
//   try {
//     const {
//       fullName,
//       phone,
//       dob,
//       gender,
//       preferredDate,
//       preferredTime,
//       department,
//       doctor,
//       reason
//     } = req.body;

//     await db.query(
//       `INSERT INTO online_appointments 
//       (full_name, phone, dob, gender, preferred_date, preferred_time, department, doctor, reason)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
//       [
//         fullName,
//         phone,
//         dob,
//         gender,
//         preferredDate,
//         preferredTime,
//         department,
//         doctor || "Any Available",
//         reason
//       ]
//     );

//     res.json({ message: "Appointment request sent successfully" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// /* GET MY SCHEDULE */
// // router.get("/my/:phone", async (req, res) => {
// //   const [rows] = await db.query(
// //     "SELECT * FROM online_appointments WHERE phone = ? ORDER BY created_at DESC",
// //     [req.params.phone]
// //   );
// //   res.json(rows);
// // });

// router.get("/", async (req, res) => {
//   try {
//     let sql = "SELECT * FROM online_appointments";
//     const params = [];

//     if (req.query.pending === "true") {
//       sql += " WHERE status = ? AND converted = false";
//       params.push("Pending");
//     }

//     sql += " ORDER BY created_at DESC";

//     const [rows] = await db.query(sql, params);
//     res.json(rows);
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// });

// /* ADMIN: GET ONLINE REQUESTS */
// router.get("/", async (req, res) => {
//   const [rows] = await db.query(
//     "SELECT * FROM online_appointments ORDER BY created_at DESC"
//   );
//   res.json(rows);
// });

// /* ADMIN: APPROVE / REJECT */
// // router.put("/:id/status", async (req, res) => {
// //   await db.query(
// //     "UPDATE online_appointments SET status = ? WHERE id = ?",
// //     [req.body.status, req.params.id]
// //   );
// //   res.json({ message: "Status updated" });
// // });

// // module.exports = router;
// // RESCHEDULE ONLINE APPOINTMENT
// // RESCHEDULE ONLINE APPOINTMENT
// // RESCHEDULE ONLINE APPOINTMENT
// // router.put("/:id/reschedule", async (req, res) => {
// //   const { preferred_date, preferred_time } = req.body;

// //   try {
// //     const booking = await OnlineAppointment.findById(req.params.id);
// //     if (!booking) {
// //       return res.status(404).json({ message: "Booking not found" });
// //     }

// //     booking.preferred_date = preferred_date;
// //     booking.preferred_time = preferred_time;
// //     booking.status = "Pending";

// //     await booking.save();

// //     res.json({ message: "Appointment rescheduled successfully" });
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ message: "Server error" });
// //   }
// // });

// router.put("/:id/status", async (req, res) => {
//   const { status } = req.body;
//   const { id } = req.params;

//   try {
//     // Update status
//     await db.query(
//       "UPDATE online_appointments SET status = ? WHERE id = ?",
//       [status, id]
//     );

//     // If approved → create real appointment
//     if (status === "Approved") {
//       const [[booking]] = await db.query(
//         "SELECT * FROM online_appointments WHERE id = ?",
//         [id]
//       );

//       if (!booking) {
//         return res.status(404).json({ message: "Booking not found" });
//       }

//       await db.query(
//         `INSERT INTO appointments
//         (patient_name, doctor, department, scheduled_at, reason, source, status)
//         VALUES (?, ?, ?, ?, ?, ?, ?)`,
//         [
//           booking.full_name,
//           booking.doctor,
//           booking.department,
//           `${booking.preferred_date} ${booking.preferred_time.split(" - ")[0]}`,
//           booking.reason,
//           "online",
//           "Scheduled"
//         ]
//       );

//       // Mark as converted
//       await db.query(
//         "UPDATE online_appointments SET converted = true WHERE id = ?",
//         [id]
//       );
//     }

//     res.json({ message: "Status updated successfully" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Failed to update status" });
//   }
// });
// router.put("/:id/reschedule", async (req, res) => {
//   const { preferred_date, preferred_time } = req.body;
//   const { id } = req.params;

//   try {
//     await db.query(
//       `UPDATE online_appointments
//        SET preferred_date = ?, preferred_time = ?, status = 'Pending', converted = false
//        WHERE id = ?`,
//       [preferred_date, preferred_time, id]
//     );

//     res.json({ message: "Reschedule request sent successfully" });
//   } catch (err) {
//     res.status(500).json({ message: "Failed to reschedule" });
//   }
// });



// module.exports = router;


const express = require("express");
const router = express.Router();
const db = require("../config/db");

/* ================= CREATE ONLINE APPOINTMENT ================= */
router.post("/", async (req, res) => {
  try {
    const {
      fullName,
      phone,
      dob,
      gender,
      preferredDate,
      preferredTime,
      department,
      doctor,
      reason
    } = req.body;

    if (!fullName || !phone || !dob || !gender || !preferredDate || !preferredTime || !department) {
      return res.status(400).json({ message: "Required fields are missing" });
    }

    await db.query(
      `INSERT INTO online_appointments
      (full_name, phone, dob, gender, preferred_date, preferred_time, department, doctor, reason, status, converted)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', false)`,
      [
        fullName,
        phone,
        dob,
        gender,
        preferredDate,
        preferredTime,
        department,
        doctor || "Any Available",
        reason || ""
      ]
    );

    res.json({ message: "Appointment request sent successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ================= GET ONLINE APPOINTMENTS ================= */
/* ?pending=true → only pending + not converted */
router.get("/", async (req, res) => {
  try {
    let sql = "SELECT * FROM online_appointments";
    const params = [];

    if (req.query.pending === "true") {
      sql += " WHERE status = 'Pending' AND converted = false";
    }

    sql += " ORDER BY created_at DESC";

    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ================= APPROVE / REJECT ================= */
router.put("/:id/status", async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;

  if (!status || !["Approved", "Rejected"].includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }

  try {
    // Update status in online_appointments
    const [updateResult] = await db.query(
      "UPDATE online_appointments SET status = ? WHERE id = ?",
      [status, id]
    );

    if (updateResult.affectedRows === 0) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // If approved, insert into appointments table (only if not converted)
    if (status === "Approved") {
      const [[booking]] = await db.query(
        "SELECT * FROM online_appointments WHERE id = ?",
        [id]
      );

      if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
      }

      if (!booking.converted) {
        await db.query(
          `INSERT INTO appointments
          (patient_name, doctor, department, scheduled_at, reason, source, status)
          VALUES (?, ?, ?, ?, ?, 'online', 'Scheduled')`,
          [
            booking.full_name,
            booking.doctor,
            booking.department,
            `${booking.preferred_date} ${booking.preferred_time.split(" - ")[0]}`,
            booking.reason
          ]
        );

        await db.query(
          "UPDATE online_appointments SET converted = true WHERE id = ?",
          [id]
        );
      }
    }

    res.json({ message: "Status updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update status" });
  }
});

/* ================= RESCHEDULE ================= */
router.put("/:id/reschedule", async (req, res) => {
  const { preferred_date, preferred_time } = req.body;
  const { id } = req.params;

  if (!preferred_date || !preferred_time) {
    return res.status(400).json({ message: "Date & time required" });
  }

  try {
    const [result] = await db.query(
      `UPDATE online_appointments
       SET preferred_date = ?, preferred_time = ?, status = 'Pending', converted = false
       WHERE id = ?`,
      [preferred_date, preferred_time, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json({ message: "Reschedule request sent successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to reschedule" });
  }
});

router.put("/approve/:id", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM online_appointments WHERE id = ?",
      [req.params.id]
    );

    if (!rows.length) {
      return res.status(404).json({ message: "Online booking not found" });
    }

    const b = rows[0];

    // 1️⃣ Insert into appointments table (NO scheduled_at ❌)
    await db.query(
      `INSERT INTO appointments
       (patient_id, doctor, department, appointment_date, appointment_time, reason, status, source)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        null,                    // ✅ allowed now
        b.doctor,
        b.department,
        b.preferred_date,
        b.preferred_time.split(" - ")[0], // "04:00 PM"
        b.reason || "",
        "Confirmed",
        "online"
      ]
    );

    // 2️⃣ Mark online booking as approved
    await db.query(
      "UPDATE online_appointments SET status = 'Approved', converted = true WHERE id = ?",
      [req.params.id]
    );

    res.json({ success: true, message: "Approved successfully" });

  } catch (err) {
    console.error("APPROVE ERROR:", err);
    res.status(500).json({ message: "Approval failed" });
  }
});



module.exports = router;
