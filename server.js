const express = require("express");
const cors = require("cors");
const fs = require("fs");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors());
app.use(express.json());

// 🔥 CONFIG EMAIL (GANTI EMAIL & PASSWORD)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "alexanderx552@gmail.com",
    pass: "pypm zqkh lcvg cwsb"
  }
});

// ROUTE KIRIM DATA
app.post("/kirim", (req, res) => {
  const data = req.body;

  console.log("DATA MASUK:", data);

  // SIMPAN KE JSON
  let db = [];
  try {
    db = JSON.parse(fs.readFileSync("data.json"));
  } catch {}

  db.push(data);
  fs.writeFileSync("data.json", JSON.stringify(db, null, 2));

  // KIRIM EMAIL
  const mailOptions = {
    from: "saputroalex09@gmail.com",
    to: "alexanderx552@gmail.com",
    subject: "Hasil Quiz User",
    text: `
Nama: ${data.user}
Email: ${data.email}
Role: ${data.role}
Nilai: ${data.nilai}
    `
  };

  transporter.sendMail(mailOptions, (err, info) => {
    if (err) {
      console.log("ERROR EMAIL:", err);
      return res.status(500).send("Gagal kirim email");
    }

    console.log("EMAIL TERKIRIM:", info.response);
    res.send("Berhasil!");
  });
});

// JALANKAN SERVER
app.listen(3000, () => {
  console.log("Server jalan di http://localhost:3000");
});