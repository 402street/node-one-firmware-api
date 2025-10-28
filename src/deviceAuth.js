import axios from "axios";

export default {
  register: async (req, res) => {
    const { device_id, firmware, public_key } = req.body;
    if (!device_id || !public_key)
      return res.status(400).json({ ok: false, error: "invalid_device_data" });

    try {
      const response = await axios.post(`${process.env.BACKEND_URL}/devices`, {
        device_id,
        firmware,
        public_key,
      });

      return res.json({
        ok: true,
        message: "device registered",
        assigned_token: response.data.token || "x402-simulated-token",
      });
    } catch (err) {
      return res.status(500).json({ ok: false, error: "backend_unreachable" });
    }
  },
};
