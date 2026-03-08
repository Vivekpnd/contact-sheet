const express = require("express");
const cors = require("cors");

const contactRoutes = require("./routes/contactRoutes");

const app = express();

/* ---------- Middleware ---------- */

app.use(cors());
app.use(express.json());

/* ---------- Routes ---------- */

app.use("/api/contact", contactRoutes);

/* ---------- Health Check ---------- */

app.get("/", (req, res) => {
  res.send("Portfolio Backend Running 🚀");
});

/* ---------- Server ---------- */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});