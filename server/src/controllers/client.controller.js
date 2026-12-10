// Client controller।
import * as clientService from '../services/client.service.js';

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export const list = wrap(async (req, res) => res.json(clientService.listClients(req.user)));
export const get = wrap(async (req, res) => res.json(clientService.getClient(req.user, req.params.id)));
export const create = wrap(async (req, res) => res.status(201).json(clientService.createClient(req.user, req.body)));
export const update = wrap(async (req, res) => res.json(clientService.updateClient(req.params.id, req.body)));
export const remove = wrap(async (req, res) => {
  clientService.deleteClient(req.params.id);
  res.json({ ok: true });
});
