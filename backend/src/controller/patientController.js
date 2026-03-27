const db = require('../config/db.js');

const getAllPatients = async (req, res) => {
    try {
        let sql = 'SELECT * FROM patients';

        const [rows] = await db.query(sql);
        res.json(rows);
    } catch (error) {
        console.error('Error fetching patients:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

//register new patient
const createPatient = async (req, res) => {
    try {

        const { name, age, gender, ward, diagnosis } = req.body;

        const sql = "INSERT INTO patients(name, age, gender, ward , diagnosis) VALUES(?, ? ,? ,? ,?)";
        const values = [name, age, gender, ward, diagnosis];
        const [rows] = await db.query(sql, values);

        res.status(201).json({
            message: 'Patient registered successfully!',
            patientId: rows.insertId
        });

    } catch (error) {
        console.error('Error registring patient: ', error);
    }
};

// update patient
const updatePatient = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, age, gender, ward, diagnosis } = req.body;

        let query = "UPDATE patients SET name=?, age=?, gender=?, ward=? , diagnosis=? WHERE id=?";
        await db.query(query, [name, age, gender, ward, diagnosis, id]);
        res.json({
            message: "Patient updated successfully"
        });
    } catch (error) {
        console.error("Updating Error: ", error);
        res.status(500).json({
            error: "Server error"
        });
    }
};

//Delete patient
const deletePatient = async (req, res) => {
    try {
        const { id } = req.params;
        const query = "DELETE FROM patients WHERE id=?";
        await db.query(query, [id]);
        res.json({
            message: "Patients deleted successfully"
        });
    } catch (error) {
        console.error("Deletion Error: ", error);
        res.status(500).json({
            error: " surver error"
        });
    }
};

module.exports = { getAllPatients, createPatient, updatePatient, deletePatient };