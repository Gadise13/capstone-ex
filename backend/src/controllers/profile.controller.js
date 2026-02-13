const profileService = require("../services/profile.service");

exports.getMyProfile = async (req, res) => {
  try {
    const userId = Number(req.user.user_id);
    const data = await profileService.getMyProfile(userId);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateMyProfile = async (req, res) => {
  try {
    const userId = Number(req.user.user_id);
    const data = await profileService.updateMyProfile(userId, req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
