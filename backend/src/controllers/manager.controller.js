import Manager from "../models/Manager.model.js";
import { asyncHandler } from "../utils/asyncHandler.util.js"

export const getAllManagers = asyncHandler(async (req, res) => {
    const data = await Manager.find();
    res.status(200).json({ message: "Details of all managers!", data });
});

export const addManager = asyncHandler(async (req, res) => {
    const { name, email, designation } = req.body;

    if (!name || !email || !designation) {
        return res.status(400).json({ message: "All fields are required!" });
    }

    const manager = await Manager.findOne({ email });
    if (manager) {
        return res.status(409).json({ message: "Manager added successfully!" });
    }

    const data = {
        name,
        email,
        salary: "0",
        status: true,
        designation
    };

    await Manager.create(data);
    res.status(201).json({ message: "Manager registered successfully!", data });
});

export const updateManager = asyncHandler(async (req, res) => {
    const { email, name, salary, designation, status } = req.body;
    const id = req.params.id;

    if (!id) {
        return res.status(404).json({ message: "ID is not provided!" });
    }

    const data = {};
    if (name) data.name = name;
    if (email) data.email = email;
    if (salary) data.salary = salary;
    if (designation) data.designation = designation;
    if (status) data.status = status;

    await Manager.findByIdAndUpdate(id, { $set: data }, { new: true });
    res.status(200).json({ message: "Updatation of manager done!" });
});

export const deleteManager = asyncHandler(async (req, res) => {
    const id = req.params.id;

    if (!id) {
        return res.status(404).json({ message: "ID is not provided!" });
    }

    const data = await Manager.findByIdAndDelete(id);
    res.status(200).json({ message: "Manager data deleted!", data });
});

export const pagination = asyncHandler(async (req, res) => {
    let skip = req.query.page || 0;
    let limit = req.query.limit || 10;

    if (!skip || !limit) {
        return res.status(400).json({ message: "Skip and limit are missing!" });
    }

    const data = await Manager.find().skip(skip).limit(limit);
    res.status(200).json({ message: "Paginate Data", data });
});

export const multipleDelete = asyncHandler(async (req, res) => {
    const { name, email, salary, designation, status } = req.body;
    const id = req.params.id;

    if (!id) {
        return res.status(400).json({ message: "ID is not provided!" });
    }

    if (!name || !email || !salary || !designation || !status) {
        return res.status(400).json({ message: "Fill up all data to delete!" });
    }

    const info = {
        name,
        email,
        salary,
        designation,
        status
    }

    const data = Manager.deleteMany(info);
    res.status(200).json({ message: "Data deleted!", data });
});