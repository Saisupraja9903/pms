const express = require("express");
const router = express.Router();
const db = require("../config/db");

/* =====================================================
   GET ALL PATIENTS
===================================================== */
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        id,
        firstName,
        lastName,
        DATE(dob) AS dob,
        gender,
        phone,
        email,
        bloodType,
        allergies,
        conditionText AS patientCondition,
        address
      FROM patients
      ORDER BY id DESC
    `);

    res.json(rows);
  } catch (err) {
    console.log("GET PATIENTS ERROR:", err);
    res.status(500).json({ message: "DB Error" });
  }
});

/* =====================================================
   GET SINGLE PATIENT BY ID
===================================================== */
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        id,
        firstName,
        lastName,
        DATE(dob) AS dob,
        gender,
        phone,
        email,
        bloodType,
        allergies,
        conditionText AS patientCondition,
        address
      FROM patients
      WHERE id = ?
    `, [req.params.id]);

    if (!rows.length)
      return res.status(404).json({ message: "Patient not found" });

    res.json(rows[0]);
  } catch (err) {
    console.log("GET SINGLE PATIENT ERROR:", err);
    res.status(500).json({ message: "DB Error" });
  }
});


/* =====================================================
   ADD NEW PATIENT
===================================================== */
router.post("/", async (req, res) => {
  try {
    const data = req.body;

    const sql = `
      INSERT INTO patients 
      (firstName, lastName, dob, gender, phone, email, bloodType, allergies, conditionText, address)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await db.query(sql, [
      data.firstName,
      data.lastName,
      data.dob,
      data.gender,
      data.phone,
      data.email,
      data.bloodType,
      data.allergies,
      data.condition,
      data.address,
    ]);

    res.json({
      message: "Patient Added Successfully",
      id: result.insertId
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Insert Error" });
  }
});

/* =====================================================
   UPDATE PATIENT
===================================================== */
router.put("/:id", async (req, res) => {
  try {
    const data = req.body;

    const sql = `
      UPDATE patients SET 
        firstName=?, 
        lastName=?, 
        dob=?, 
        gender=?, 
        phone=?, 
        email=?, 
        bloodType=?, 
        allergies=?, 
        conditionText=?, 
        address=?
      WHERE id=?
    `;

    await db.query(sql, [
      data.firstName,
      data.lastName,
      data.dob,
      data.gender,
      data.phone,
      data.email,
      data.bloodType,
      data.allergies,
      data.condition,
      data.address,
      req.params.id
    ]);

    res.json({ message: "Patient Updated Successfully" });

  } catch (err) {
    console.log("UPDATE ERROR:", err);
    res.status(500).json({ message: "Update Error" });
  }
});

/* =====================================================
   DELETE PATIENT
===================================================== */
router.delete("/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM patients WHERE id=?", [req.params.id]);
    res.json({ message: "Patient Deleted Successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Delete Error" });
  }
});

module.exports = router;
