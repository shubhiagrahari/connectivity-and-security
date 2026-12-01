const pool = require("../config/db");
const { validationResult } = require("express-validator");

// GET ALL

const getAllInternships = async (req, res) => {
  try {

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 100;

    const offset = (page - 1) * limit;

    const result = await pool.query(
      "SELECT * FROM internships ORDER BY id LIMIT $1 OFFSET $2",
      [limit, offset]
    );

    res.status(200).json({
      success: true,
      page,
      limit,
      data: result.rows
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};
// GET BY ID
const getInternshipById = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM internships WHERE id = $1",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Internship not found"
      });
    }

    res.status(200).json({
      success: true,
      data: result.rows[0]
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// CREATE
const createInternship = async (req, res) => {

  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  try {

    const {
      title,
      company,
      domain,
      location,
      stipend,
      duration
    } = req.body;

    const result = await pool.query(
      `INSERT INTO internships
      (title, company, domain, location, stipend, duration)
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *`,
      [title, company,domain, location, stipend, duration]
    );

    res.status(201).json({
      success: true,
      data: result.rows[0]
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

// UPDATE
const updateInternship = async (req, res) => {

  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  try {

    const {
      title,
      company,
      domain,
      location,
      stipend,
      duration
    } = req.body;

    const result = await pool.query(
      `UPDATE internships
       SET title=$1,
           company=$2,
           domain=$3,
           location=$4,
           stipend=$5,
           duration=$6
       WHERE id=$7
       RETURNING *`,
      [
        title,
        company,
        domain,
        location,
        stipend,
        duration,
        req.params.id
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Internship not found"
      });
    }

    res.status(200).json({
      success: true,
      data: result.rows[0]
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

// DELETE
const deleteInternship = async (req, res) => {
  try {

    const result = await pool.query(
      "DELETE FROM internships WHERE id=$1 RETURNING *",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Internship not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Deleted Successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  getAllInternships,
  getInternshipById,
  createInternship,
  updateInternship,
  deleteInternship
};
