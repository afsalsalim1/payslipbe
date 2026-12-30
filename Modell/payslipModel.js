const mongoose = require("mongoose");

const payslipSchema =  mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  empid: {
    type: String,
    required: true
  },
  designation: {
    type: String,
    required: true
  },
  basicSalary: {
    type: Number,
    required: true
  },
  hra: {
    type: Number,
    required: true
  },
  deduction: {
    type: Number,
    required: true
  },
  netSalary: {
    type: Number,
    required: true
  },
  month: {
    type: String,
    required: true
  },
  year: {
    type: Number,
    required: true
  }
});

const payslipModel = new mongoose.model("payslip", payslipSchema)
module.exports = payslipModel