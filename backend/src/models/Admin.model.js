import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
    userName: {
        type: String,
        lowercase: true,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    confirmPassword: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        default: false
    },
    refreshToken: {
        type: String,
        default: ""
    }
}, { timestamps: true });

const Admin = mongoose.model("Admin", adminSchema);
export default Admin;