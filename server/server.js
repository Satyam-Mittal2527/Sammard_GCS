import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";
import multer from "multer";
import fs from "fs";
import { fileURLToPath } from "url";
import path from "path";

// ✅ Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);

// ✅ Socket.IO setup
app.use(cors({
  origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
  methods: ["GET","POST"],
  credentials: true
}));

const io = new Server(httpServer, {
  cors: {
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
    methods: ["GET", "POST"],
  },
});

app.use(cors());

app.use(express.static(path.join(__dirname, "../client/public")));

// ✅ multer config for CSV uploads
const upload = multer({ dest: path.join(__dirname, "uploads") });

let telemetryData = [];
let headers = [];

// ✅ CSV upload endpoint
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/public/Home/main.html"));
});
app.get(`/Graphs/Tab/:id`, (req, res) => {
    // console.log(id)
    const id = req.params.id;
    console.log(id);
    if(id=="1"){
        res.sendFile(path.join(__dirname, '../client/public/Graphs/graphs.html'));
    }
    if(id=="2"){
        res.sendFile(path.join(__dirname, '../client/public/Graphs/graphs_tab2.html'));
    }
    if(id=="3"){
        res.sendFile(path.join(__dirname, '../client/public/Graphs/graphs_tab3.html'));
    }
    if(id=="4"){
        res.sendFile(path.join(__dirname, '../client/public/Graphs/graphs_tab4.html'));
    }
});
app.get(`/GPS`, (req, res) => {
  res.sendFile(path.join(__dirname, "../client/public/GPS/gps.html"));
});


app.post("/upload", upload.single("file"), (req, res) => {
  console.log("Received upload request");

  if (!req.file) {
    console.log("No file uploaded");
    return res.sendStatus(400);
  }

  try {
    console.log("File uploaded:", req.file.originalname);

    const csvText = fs.readFileSync(req.file.path, "utf-8");
    const rows = csvText.trim().split("\n");

    headers = rows.shift().split(",");
    telemetryData = rows.map((r) => {
      const values = r.split(",");
      const obj = {};
      headers.forEach((h, i) => (obj[h] = Number(values[i]) || values[i]));
      return obj;
    });

    fs.unlinkSync(req.file.path); // ✅ delete temp file

    console.log(
      `CSV uploaded. Headers: ${headers.join(", ")}, Rows: ${telemetryData.length}`
    );

    io.emit("telemetry-header", headers);
    startStreaming();

    res.status(200).json({ message: "Upload successful", rowCount: telemetryData.length });
  } catch (err) {
    console.error("Upload error:", err);
    res.sendStatus(500);
  }
});

// ✅ Stream telemetry row by row
function startStreaming() {
  let i = 0;
  const interval = setInterval(() => {
    if (i >= telemetryData.length) {
      clearInterval(interval);
      return;
    }
    io.emit("telemetry", telemetryData[i]);
    i++;
  }, 1000);
}

// ✅ Socket.IO connection
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  if (headers.length) {
    socket.emit("telemetry-header", headers);
  }
});

httpServer.listen(3000, () => console.log("✅ Server running on port 3000"));
