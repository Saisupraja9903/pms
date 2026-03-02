const express = require("express");
const router = express.Router();
const db = require("../config/db");

/* =====================================================
   GET ALL DOCTORS
   URL: GET /api/doctors
===================================================== */
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM doctors ORDER BY created_at DESC"
    );
    res.status(200).json(rows);
  } catch (err) {
    console.error("GET DOCTORS ERROR:", err);
    res.status(500).json({ message: "Failed to fetch doctors" });
  }
});

/* =====================================================
   ADD DOCTOR
   URL: POST /api/doctors
===================================================== */
router.post("/", async (req, res) => {
  try {
    const {
      name,
      specialization,
      phone,
      email,
      experience,
      address
    } = req.body;

    if (!name || !specialization) {
      return res.status(400).json({
        message: "Name and specialization are required"
      });
    }

    await db.query(
      `INSERT INTO doctors
       (name, specialization, phone, email, experience, address)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        name,
        specialization,
        phone || "",
        email || "",
        experience || 0,
        address || ""
      ]
    );

    res.status(201).json({
      success: true,
      message: "Doctor added successfully"
    });
  } catch (err) {
    console.error("ADD DOCTOR ERROR:", err);
    res.status(500).json({ message: "Failed to add doctor" });
  }
});

/* =====================================================
   UPDATE DOCTOR
   URL: PUT /api/doctors/:id
===================================================== */
router.put("/:id", async (req, res) => {
  try {
    const {
      name,
      specialization,
      phone,
      email,
      experience,
      address
    } = req.body;

    await db.query(
      `UPDATE doctors SET
        name = ?,
        specialization = ?,
        phone = ?,
        email = ?,
        experience = ?,
        address = ?
       WHERE id = ?`,
      [
        name,
        specialization,
        phone || "",
        email || "",
        experience || 0,
        address || "",
        req.params.id
      ]
    );

    res.status(200).json({
      success: true,
      message: "Doctor updated successfully"
    });
  } catch (err) {
    console.error("UPDATE DOCTOR ERROR:", err);
    res.status(500).json({ message: "Failed to update doctor" });
  }
});

/* =====================================================
   DELETE DOCTOR
   URL: DELETE /api/doctors/:id
===================================================== */
router.delete("/:id", async (req, res) => {
  try {
    await db.query(
      "DELETE FROM doctors WHERE id = ?",
      [req.params.id]
    );

    res.status(200).json({
      success: true,
      message: "Doctor deleted successfully"
    });
  } catch (err) {
    console.error("DELETE DOCTOR ERROR:", err);
    res.status(500).json({ message: "Failed to delete doctor" });
  }
});

module.exports = router;
