require("dotenv").config(); // <--- tambahkan ini di paling atas

const express = require("express");
const admin = require("firebase-admin");
const app = express();

app.use(express.json());

// Inisialisasi Firebase Admin SDK pakai variabel .env
admin.initializeApp({
  credential: admin.credential.cert(require(process.env.SERVICE_ACCOUNT_PATH)),
});

// Endpoint hapus user
app.post("/deleteUser", async (req, res) => {
  const { uid } = req.body;
  try {
    await admin.auth().deleteUser(uid);
    res.send({ success: true, message: `User ${uid} deleted` });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
