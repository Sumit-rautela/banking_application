const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userService = require("./userService");

class AuthService {
  async login(username, password) {
    console.log("🔍 Looking up user:", username);

    const user = await userService.getUserByEmail(username);

    if (!user) {
      console.log("❌ User not found:", username);
      throw { statusCode: 401, message: "Invalid email or password" };
    }

    console.log("✓ User found:", user.email, "Status:", user.status);

    const isPasswordValid = await bcrypt.compare(password, user.password);
    console.log("🔑 Password valid:", isPasswordValid);

    if (!isPasswordValid) {
      console.log("❌ Invalid password for:", username);
      throw { statusCode: 401, message: "Invalid email or password" };
    }

    if (user.status === "inactive") {
      console.log("⚠️ Account inactive:", username);
      throw { statusCode: 403, message: "Account is inactive. Contact administrator." };
    }

    const token = jwt.sign(
      { userId: user.userId, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    console.log("✅ Token generated for:", username);

    return { token, role: user.role, userId: user.userId };
  }
}

module.exports = new AuthService();
