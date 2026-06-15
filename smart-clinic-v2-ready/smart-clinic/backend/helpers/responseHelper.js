/**
 * Smart Clinic — Unified API Response Helper
 * backend/helpers/responseHelper.js
 */
'use strict';
const ok   = (res, data, message='تم بنجاح', code=200) =>
  res.status(code).json({ success:true, message, data });
const fail = (res, message='حدث خطأ', code=400) =>
  res.status(code).json({ success:false, message });
const paginate = (res, data, total, page, perPage) =>
  res.json({ success:true, data, meta:{ total, page, perPage, pages: Math.ceil(total/perPage) }});
module.exports = { ok, fail, paginate };
