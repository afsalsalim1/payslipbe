
const payslipModel = require("../Modell/payslipModel");

//create payslip 
exports.createPayslip = async (req, res) => {
  try {
    const {
      name,
      empId,
      designation,
      basicSalary,
      hra,
      deduction,
      month,
      year
    } = req.body;

    
    const basic = Number(basicSalary);
    const houseAllowance = Number(hra);
    const deduct = Number(deduction);
    const netSalary = basic + houseAllowance - deduct;

    if (netSalary < 0) {
      return res.status(400).json({
        message: "Deduction cannot exceed total earnings"
      });
    }

    const newPayslip = new Payslip({
      name,
      empId,
      designation,
      basicSalary: basic,
      hra: houseAllowance,
      deduction: deduct,
      netSalary,
      month,
      year
    });

    await newPayslip.save();

    res.status(201).json({
      message: "Payslip generated successfully",
      payslip: newPayslip
    });

  } catch (error) {
    res.status(500).json({
      message: "Something went wrong",
      error: error.message
    });
  }
};

// Get all payslips
exports.getAllPayslips = async (req, res) => {
  try {
    const payslips = await payslipModel.find().sort({
      createdAt: -1
    });

    res.status(200).json(payslips);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch payslips"
    });
  }
};

// Get single payslip
exports.getSinglePayslip = async (req, res) => {
  try {
    const payslip = await payslipModel.findById(req.params.id);

    if (!payslip) {
      return res.status(404).json({
        message: "Payslip not found"
      });
    }

    res.status(200).json(payslip);

  } catch (error) {
    res.status(500).json({
      message: "Something went wrong"
    });
  }
};
