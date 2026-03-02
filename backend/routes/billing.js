const express = require("express");
const router = express.Router();
const db = require("../config/db");

/* ===== TEST ===== */
router.get("/test", (req, res) => {
  res.json({ message: "Billing route working" });
});

/* ===== SUMMARY ===== */
router.get("/summary", async (req, res) => {
  const [[total]] = await db.query(
    "SELECT IFNULL(SUM(amount),0) AS totalRevenue FROM invoices"
  );

  const [[paid]] = await db.query(
    "SELECT IFNULL(SUM(amount),0) AS paidAmount FROM invoices WHERE LOWER(status)='paid'"
  );

  const [[pending]] = await db.query(
    "SELECT IFNULL(SUM(amount),0) AS pendingAmount FROM invoices WHERE LOWER(status)='pending'"
  );

  res.json({
    totalRevenue: total.totalRevenue,
    paidAmount: paid.paidAmount,
    pendingAmount: pending.pendingAmount
  });
});

/* ===== GET ALL ===== */
router.get("/", async (req, res) => {
  const { status = "all", search = "" } = req.query;

  let sql = `
    SELECT 
      id,
      invoice_number AS invoice,
      patient_name AS patient,
      service,
      invoice_date AS date,
      amount,
      status
    FROM invoices
    WHERE patient_name LIKE ? OR invoice_number LIKE ?
  `;

  const params = [`%${search}%`, `%${search}%`];

  if (status !== "all") {
    sql += " AND LOWER(status)=?";
    params.push(status.toLowerCase());
  }

  const [rows] = await db.query(sql, params);
  res.json(rows);
});

/* ===== CREATE ===== */
router.post("/", async (req, res) => {
  try {
    const { patient, service, amount, status, date } = req.body;

    // validation
    if (!patient || !service || !amount || !date) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const invoice_number = "INV-" + Date.now();

    await db.query(
      `INSERT INTO invoices 
       (invoice_number, patient_name, service, amount, status, invoice_date)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        invoice_number,
        patient,
        service,
        Number(amount),
        status === "paid" ? "Paid" : "Pending",
        date
      ]
    );

    res.json({ success: true });
  } catch (err) {
    console.error("Billing save error:", err);
    res.status(500).json({ message: "Failed to save invoice" });
  }
});


/* ===== DELETE ===== */
router.delete("/:id", async (req, res) => {
  await db.query("DELETE FROM invoices WHERE id=?", [req.params.id]);
  res.json({ success: true });
});

module.exports = router;

// const express = require("express");
// const router = express.Router();
// const db = require("../config/db");

// /* ===== TEST ===== */
// router.get("/test", (req, res) => {
//   res.json({ message: "Billing route working" });
// });

// /* ===== SUMMARY ===== */
// router.get("/summary", async (req, res) => {
//   const [[total]] = await db.query(
//     "SELECT IFNULL(SUM(amount),0) AS totalRevenue FROM invoices"
//   );

//   const [[paid]] = await db.query(
//     "SELECT IFNULL(SUM(amount),0) AS paidAmount FROM invoices WHERE status='Paid'"
//   );

//   const [[pending]] = await db.query(
//     "SELECT IFNULL(SUM(amount),0) AS pendingAmount FROM invoices WHERE status='Pending'"
//   );

//   res.json({
//     totalRevenue: total.totalRevenue,
//     paidAmount: paid.paidAmount,
//     pendingAmount: pending.pendingAmount
//   });
// });

// /* ===== GET ALL INVOICES ===== */
// router.get("/", async (req, res) => {
//   const { status = "all", search = "" } = req.query;

//   let sql = `
//     SELECT 
//       id,
//       invoice_number AS invoice,
//       patient_name AS patient,
//       service,
//       invoice_date AS date,
//       amount,
//       status
//     FROM invoices
//     WHERE patient_name LIKE ? OR invoice_number LIKE ?
//   `;

//   const params = [`%${search}%`, `%${search}%`];

//   if (status !== "all") {
//     sql += " AND status = ?";
//     params.push(status.charAt(0).toUpperCase() + status.slice(1));
//   }

//   const [rows] = await db.query(sql, params);
//   res.json(rows);
// });

// /* ===== CREATE INVOICE ===== */
// router.post("/", async (req, res) => {
//   const { patient, service, amount, status, date } = req.body;

//   if (!patient || !service || !amount || !date) {
//     return res.status(400).json({ message: "Missing fields" });
//   }

//   const invoice_number = "INV-" + Date.now();

//   await db.query(
//     `INSERT INTO invoices 
//      (invoice_number, patient_name, service, amount, status, invoice_date)
//      VALUES (?, ?, ?, ?, ?, ?)`,
//     [
//       invoice_number,
//       patient,
//       service,
//       amount,
//       status === "paid" ? "Paid" : "Pending",
//       date
//     ]
//   );

//   res.json({ success: true });
// });

// /* ===== DELETE ===== */
// router.delete("/:id", async (req, res) => {
//   await db.query("DELETE FROM invoices WHERE id=?", [req.params.id]);
//   res.json({ success: true });
// });

// module.exports = router;
