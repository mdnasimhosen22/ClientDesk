// Interaction controller: add, delete, follow-up done/undo।
import * as interactionModel from '../models/interaction.model.js';
import * as clientService from '../services/client.service.js';
import { uid } from '../utils/id.js';
import { notFound } from '../utils/response.js';

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export const create = wrap(async (req, res) => {
  const { clientId, type, summary, date, followUpDate } = req.body;
  clientService.assertClientVisible(req.user, clientId); // staff শুধু নিজের client এ
  const item = interactionModel.createInteraction({
    id: uid('i'),
    clientId,
    type,
    summary: summary.trim(),
    date,
    followUpDate: followUpDate || null,
    followUpDone: false,
    userId: req.user.id,
  });
  res.status(201).json(item);
});

export const remove = wrap(async (req, res) => {
  const item = interactionModel.getInteraction(req.params.id);
  if (!item) throw notFound('Interaction not found.');
  interactionModel.deleteInteraction(req.params.id);
  res.json({ ok: true });
});

export const complete = wrap(async (req, res) => {
  const item = interactionModel.setFollowUpDone(req.params.id, true);
  if (!item) throw notFound('Interaction not found.');
  res.json(item);
});

export const reopen = wrap(async (req, res) => {
  const item = interactionModel.setFollowUpDone(req.params.id, false);
  if (!item) throw notFound('Interaction not found.');
  res.json(item);
});
