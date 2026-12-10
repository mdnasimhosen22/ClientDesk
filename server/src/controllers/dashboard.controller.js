// Dashboard controller।
import * as dashboardService from '../services/dashboard.service.js';

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export const get = wrap(async (req, res) => res.json(dashboardService.getDashboard(req.user)));
