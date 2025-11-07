import Company from "../models/Company.js";


export const createCompany = async (req, res) => {
  try {
    const company = new Company({ ...req.body, createdBy: req.user._id });
    await company.save();
    res.status(201).json(company);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


export const getCompanies = async (req, res) => {
  try {
    const companies = await Company.find().populate("recruiters", "name email");
    res.json(companies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getCompanyById = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id).populate("recruiters", "name email");
    if (!company) return res.status(404).json({ message: "Company not found" });
    res.json(company);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const updateCompany = async (req, res) => {
  try {
    const company = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!company) return res.status(404).json({ message: "Company not found" });
    res.json(company);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


export const deleteCompany = async (req, res) => {
  try {
    const company = await Company.findByIdAndDelete(req.params.id);
    if (!company) return res.status(404).json({ message: "Company not found" });
    res.json({ message: "Company deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
