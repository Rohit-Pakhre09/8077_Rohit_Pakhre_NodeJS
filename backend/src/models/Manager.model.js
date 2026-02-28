import mongoose from "mongoose";

const managerSchema = new mongoose.Schema({
    name: {
        type: String,
        lowercase: true,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    salary: {
        type: String,
        required: true,
        default: "0"
    },
    designation: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

const Manager = mongoose.model("Manager", managerSchema);
export default Manager;