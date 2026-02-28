import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import adminAuth from "./src/routes/adminAuth.routes.js";
import managerRoute from "./src/routes/manager.routes.js"

export const app = express();

app.use(express.json());
app.use(cors());
app.use(cookieParser());

// Routes
app.use("/api/auth/admin", adminAuth);
app.use("/api/manager", managerRoute);