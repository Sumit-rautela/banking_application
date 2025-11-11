const authService = require("../services/authService");

class AuthController {
  async login(req, res, next) {
    try {
      console.log("📨 Login request received:", { username: req.body.username });
      const { username, password } = req.body;
      const result = await authService.login(username, password);
      console.log("✅ Login successful for:", username);
      res.json(result);
    } catch (err) {
      console.error("❌ Login failed:", err.message);
      next(err);
    }
  }
}

module.exports = new AuthController();
