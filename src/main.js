import express from "express";
import dotenv from "dotenv";
import deviceAuth from "./deviceAuth.js";
import qrSync from "./qrSync.js";
import accessControl from "./accessControl.js";

dotenv.config();
const app = express();
app.use(express.json());

app.post("/device/register", deviceAuth.register);
app.post("/device/sync", qrSync.sync);
app.post("/access/unlock", accessControl.unlock);

const PORT = process.env.PORT || 4021;
app.listen(PORT, () => console.log(`Node One Firmware API running on port ${PORT}`));
