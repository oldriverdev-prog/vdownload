const functions = require("firebase-functions");
const express = require("express");
const cors = require("cors");
const ytdl = require("@distube/ytdl-core");

const app = express();
app.use(cors());

app.get("/download", async (req, res) => {
  try {
    const videoURL = req.query.url;
    const type = req.query.type || "mp4";
    const quality = req.query.quality || "highest";

    if (!ytdl.validateURL(videoURL)) {
      return res.status(400).send("URL inválida");
    }

    res.setHeader(
        "Content-Type",
            type === "mp3" ? "audio/mpeg" : "video/mp4",
    );

    if (type === "mp3") {
      ytdl(videoURL, {
        filter: "audioonly",
        quality: "highestaudio",
      }).pipe(res);
    } else {
      ytdl(videoURL, {quality}).pipe(res);
    }
  } catch (error) {
    console.error(error);
    res.status(500).send("Error en la descarga");
  }
});

// Exportar como función HTTPS
exports.api = functions.https.onRequest(app);
