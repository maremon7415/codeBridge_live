import express from "express";
import axios from "axios";
import rateLimit from "express-rate-limit";
import { body, validationResult } from "express-validator";

const router = express.Router();

// Restrict frequent execute requests
const execLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5,
  message: { error: "Too many execution requests. Try again later." },
});

router.post(
  "/",
  execLimiter,
  [body("language").isString().notEmpty(), body("files").isArray({ min: 1 })],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { language, version, files } = req.body;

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
      console.error(
        "Piston Execution Error:",
        error?.response?.data || error.message
      );
      res.status(500).json({ error: "Failed to execute code" });
    }
  }
);

export default router;
