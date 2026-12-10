// Document controller: upload (multer) ar delete।
import * as documentModel from '../models/document.model.js';
import * as clientService from '../services/client.service.js';
import { uid } from '../utils/id.js';
import { todayISO } from '../utils/date.js';
import { badRequest, notFound } from '../utils/response.js';

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export const upload = wrap(async (req, res) => {
  if (!req.file) throw badRequest('No file provided.');
  const clientId = req.body.clientId;
  clientService.assertClientVisible(req.user, clientId);
  const doc = documentModel.createDocument({
    id: uid('d'),
    clientId,
    name: req.file.originalname,
    size: req.file.size,
    uploadedBy: req.user.id,
    uploadedAt: todayISO(),
  });
  res.status(201).json(doc);
});

export const remove = wrap(async (req, res) => {
  const doc = documentModel.getDocument(req.params.id);
  if (!doc) throw notFound('Document not found.');
  documentModel.deleteDocument(req.params.id);
  res.json({ ok: true });
});
