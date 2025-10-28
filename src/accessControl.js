export default {
  unlock: async (req, res) => {
    const { device_id, tx_ref, verified } = req.body;

    if (!verified)
      return res.status(403).json({ ok: false, error: "verification_failed" });

    console.log(`[ACCESS] Unlock triggered for ${device_id} via tx ${tx_ref}`);
    return res.json({ ok: true, action: "unlock" });
  },
};
