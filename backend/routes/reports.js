const express = require("express");
const router = express.Router();
const db = require("../config/db");

/* =========================================================
   DAILY REPORT
   URL: /api/reports/daily?date=YYYY-MM-DD
   ========================================================= */
router.get("/daily", async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ message: "Date is required" });
    }

    const [[patients]] = await db.query(
      "SELECT COUNT(*) total FROM patients WHERE DATE(created_at)=?",
      [date]
    );

    const [[appointments]] = await db.query(
      "SELECT COUNT(*) total FROM appointments WHERE appointment_date=?",
      [date]
    );

    const [[completed]] = await db.query(
      "SELECT COUNT(*) total FROM appointments WHERE appointment_date=? AND status='Completed'",
      [date]
    );

    const [[cancelled]] = await db.query(
      "SELECT COUNT(*) total FROM appointments WHERE appointment_date=? AND status='Cancelled'",
      [date]
    );

    const [[revenue]] = await db.query(
      "SELECT IFNULL(SUM(amount),0) total FROM invoices WHERE invoice_date=?",
      [date]
    );

    const [[pending]] = await db.query(
      "SELECT IFNULL(SUM(amount),0) total FROM invoices WHERE invoice_date=? AND status='pending'",
      [date]
    );

    const [[paid]] = await db.query(
      "SELECT IFNULL(SUM(amount),0) total FROM invoices WHERE invoice_date=? AND status='paid'",
      [date]
    );

    res.json({
      totalPatients: patients.total,
      totalAppointments: appointments.total,
      completedAppointments: completed.total,
      cancelledAppointments: cancelled.total,
      totalRevenue: revenue.total,
      pendingAmount: pending.total,
      paidAmount: paid.total
    });
  } catch (err) {
    console.error("Daily report error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =========================================================
   MONTHLY REPORT
   URL: /api/reports/monthly?month=YYYY-MM
   ========================================================= */
router.get("/monthly", async (req, res) => {
  try {
    const { month } = req.query;

    if (!month) {
      return res.status(400).json({ message: "Month is required" });
    }

    const [[patients]] = await db.query(
      "SELECT COUNT(*) total FROM patients WHERE DATE_FORMAT(created_at,'%Y-%m')=?",
      [month]
    );

    const [[appointments]] = await db.query(
      "SELECT COUNT(*) total FROM appointments WHERE DATE_FORMAT(appointment_date,'%Y-%m')=?",
      [month]
    );

    const [[completed]] = await db.query(
      "SELECT COUNT(*) total FROM appointments WHERE DATE_FORMAT(appointment_date,'%Y-%m')=? AND status='Completed'",
      [month]
    );

    const [[revenue]] = await db.query(
      "SELECT IFNULL(SUM(amount),0) total FROM invoices WHERE DATE_FORMAT(invoice_date,'%Y-%m')=?",
      [month]
    );

    const [[pending]] = await db.query(
      "SELECT IFNULL(SUM(amount),0) total FROM invoices WHERE DATE_FORMAT(invoice_date,'%Y-%m')=? AND status='pending'",
      [month]
    );

    const [[paid]] = await db.query(
      "SELECT IFNULL(SUM(amount),0) total FROM invoices WHERE DATE_FORMAT(invoice_date,'%Y-%m')=? AND status='paid'",
      [month]
    );

    res.json({
      totalPatients: patients.total,
      totalAppointments: appointments.total,
      completedAppointments: completed.total,
      totalRevenue: revenue.total,
      pendingAmount: pending.total,
      paidAmount: paid.total
    });
  } catch (err) {
    console.error("Monthly report error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
