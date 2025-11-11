const userService = require("../services/userService");

class UserController {
  async createUser(req, res, next) {
    try {
      console.log("📝 Creating user:", req.body.email);
      console.log("Request user role:", req.user?.role);
      
      const result = await userService.createUser(req.body);
      console.log("✅ User created successfully:", result.userId);
      
      res.status(201).json(result);
    } catch (err) {
      console.error("❌ Error creating user:", err.message);
      next(err);
    }
  }

  async getAllUsers(req, res, next) {
    try {
      const users = await userService.getAllUsers();
      res.json({ users });
    } catch (err) {
      next(err);
    }
  }

  async getUserById(req, res, next) {
    try {
      const user = await userService.getUserById(req.params.id);
      res.json({ user });
    } catch (err) {
      next(err);
    }
  }

  async toggleUserStatus(req, res, next) {
    try {
      const result = await userService.toggleUserStatus(req.params.id);
      res.json(result);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new UserController();
