import { Router } from 'express';
import { prescriptionRequestController } from './prescription-request.controller';
import { validateQuery, validateBody } from '../middleware/validate';
import { getPrescriptionRequestsQuerySchema } from './prescription-request.schema';
import { prescriptionReplyRequestSchema } from './prescription-reply.schema';

export const prescriptionRequestRoutes = Router();

prescriptionRequestRoutes.get('/', validateQuery(getPrescriptionRequestsQuerySchema), (req, res, next) => {
  prescriptionRequestController.getRequests(req, res).catch(next);
});

prescriptionRequestRoutes.post('/', (req, res, next) => {
  prescriptionRequestController.createRequest(req, res).catch(next);
});

prescriptionRequestRoutes.put('/:id', (req, res, next) => {
  prescriptionRequestController.updateRequest(req, res).catch(next);
});

prescriptionRequestRoutes.delete('/:id', (req, res, next) => {
  prescriptionRequestController.deleteRequest(req, res).catch(next);
});

prescriptionRequestRoutes.post('/reply', validateBody(prescriptionReplyRequestSchema), (req, res, next) => {
  prescriptionRequestController.reply(req, res).catch(next);
});

