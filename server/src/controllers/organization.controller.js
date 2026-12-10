// Organization controller।
import * as organizationService from '../services/organization.service.js';

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export const list = wrap(async (req, res) => res.json(organizationService.listOrganizations(req.user)));
export const get = wrap(async (req, res) => res.json(organizationService.getOrganization(req.user, req.params.id)));
export const create = wrap(async (req, res) => res.status(201).json(organizationService.createOrganization(req.body)));
export const update = wrap(async (req, res) => res.json(organizationService.updateOrganization(req.params.id, req.body)));
export const remove = wrap(async (req, res) => {
  organizationService.deleteOrganization(req.params.id);
  res.json({ ok: true });
});
