/**
 * Smart Clinic — Code Generator Helper
 * backend/helpers/codeGenerator.js
 */
'use strict';
const pad = (n, digits=4) => String(n).padStart(digits,'0');
module.exports = {
  patientCode:  (n) => `P-${pad(n)}`,
  invoiceCode:  (n) => `INV-${pad(n)}`,
  labCode:      (n) => `LAB-${pad(n)}`,
  depositCode:  (n) => `DEP-${pad(n)}`,
  receiptCode:  ()  => `RC-${Date.now()}`,
};
