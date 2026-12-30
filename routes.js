const express = require('express');
const { createPayslip, getAllPayslips, getSinglePayslip } = require('./controllers/payslipController');
const routes = new express.Router()


routes.post("/create", createPayslip);
routes.get("/getAll", getAllPayslips);
routes.get("/:id", getSinglePayslip);



module.exports = routes