import express from "express";
import axios from "axios";

const router = express.Router();

router.post("/", async (req, res) => {
  const { language, version, files } = req.body;

  if (!language || !files) {
    return res.status(400).json({ error: "Language and files are required" });
  }

  try {
    const response = await axios.post(
      "https://emkc.org/api/v2/piston/execute",
      {
        language,
        version,
        files,
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error("Piston Execution Error:", error.message);
    res.status(500).json({
      error: "Failed to execute code",
      details: error.response?.data?.message || error.message,
    });
  }
});

export default router;
