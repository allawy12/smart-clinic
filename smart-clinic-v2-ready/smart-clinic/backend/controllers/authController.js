/**
 * Smart Clinic — Auth Controller
 * backend/controllers/authController.js
 */
'use strict';
const User = require('../models/User');
const jwt  = require('../config/jwt');
const { ok, fail } = require('../helpers/responseHelper');

module.exports = {
  /**
   * POST /api/auth/login
   */
  async login(req, res, next) {
    try {
      const { username, password } = req.body;
      if (!username || !password) return fail(res, 'اسم المستخدم وكلمة المرور مطلوبان', 422);

      const user = await User.findByUsername(username);
      if (!user) return fail(res, 'اسم المستخدم أو كلمة المرور غير صحيحة', 401);

      const valid = await User.verifyPassword(password, user.password);
      if (!valid) return fail(res, 'اسم المستخدم أو كلمة المرور غير صحيحة', 401);

      const token = jwt.sign({ id: user.id, username: user.username, role: user.role, name: user.name });
      ok(res, { token, user: { id:user.id, username:user.username, role:user.role, name:user.name } }, 'تم تسجيل الدخول بنجاح');
    } catch (e) { next(e); }
  },

  /**
   * GET /api/auth/me
   */
  async me(req, res) {
    ok(res, req.user, 'بيانات المستخدم الحالي');
  },

  /**
   * POST /api/auth/register — admin only: create staff accounts (doctor/receptionist/admin)
   */
  async register(req, res, next) {
    try {
      const { username, password, name, role } = req.body;
      if (!username || !password || !name) return fail(res, 'اسم المستخدم وكلمة المرور والاسم مطلوبون', 422);
      const allowedRoles = ['admin','doctor','receptionist'];
      const finalRole = allowedRoles.includes(role) ? role : 'receptionist';

      const existing = await User.findByUsername(username);
      if (existing) return fail(res, 'اسم المستخدم مستخدم من قبل', 409);

      const id = await User.create({ username, password, role: finalRole, name });
      ok(res, { id, username, name, role: finalRole }, 'تم إنشاء الحساب بنجاح', 201);
    } catch (e) { next(e); }
  },

  /**
   * POST /api/auth/logout
   */
  async logout(req, res) {
    // JWT is stateless — client should discard token
    ok(res, null, 'تم تسجيل الخروج');
  }
};
