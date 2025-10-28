export default {
  sync: async (req, res) => {
    const { device_id, status, battery } = req.body;
    if (!device_id)
      return res.status(400).json({ ok: false, error: "missing_device_id" });

    console.log(`[SYNC] ${device_id} — ${status} (${battery}% battery)`);
    return res.json({ ok: true, message: "synced" });
  },
};
