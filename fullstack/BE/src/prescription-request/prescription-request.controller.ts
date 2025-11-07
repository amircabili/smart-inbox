import { Request, Response } from 'express';
import { prescriptionRequestService } from './prescription-request.service';
import { GetPrescriptionRequestsQuery } from './prescription-request.interface';
import { PrescriptionReplyRequest } from './prescription-reply.schema';
import { PrescriptionRequest } from '../common/types';
import { logger } from '../config/logger';

export class PrescriptionRequestController {
  async getRequests(req: Request, res: Response): Promise<void> {
    const query = req.query as unknown as GetPrescriptionRequestsQuery;
    const result = prescriptionRequestService.getAllRequests(query);
    res.json(result);
  }

  async reply(req: Request, res: Response): Promise<void> {
    const replyData = req.body as PrescriptionReplyRequest;
    logger.info({ requestId: replyData.requestId, messageLength: replyData.message.length }, 'Reply received');
    res.json({ success: true, message: 'Reply received successfully' });
  }

  async createRequest(req: Request, res: Response): Promise<void> {
    const body = req.body as Partial<PrescriptionRequest>;

    if (!body.type || !body.senderName || !body.message) {
      res.status(400).json({ error: 'Missing required fields: type, senderName, message' });
      return;
    }

    const newRequest = prescriptionRequestService.createRequest({
      type: body.type,
      senderName: body.senderName,
      message: body.message,
    });

    logger.info({ requestId: newRequest.id, type: newRequest.type }, 'New request created');
    res.status(201).json(newRequest);
  }

  async updateRequest(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const updates = req.body as Partial<PrescriptionRequest>;

    const updatedRequest = prescriptionRequestService.updateRequest(id, updates);

    if (!updatedRequest) {
      res.status(404).json({ error: 'Request not found' });
      return;
    }

    logger.info({ requestId: id, updates }, 'Request updated');
    res.status(200).json(updatedRequest);
  }

  async deleteRequest(req: Request, res: Response): Promise<void> {
    const { id } = req.params;

    const deleted = prescriptionRequestService.deleteRequest(id);

    if (!deleted) {
      res.status(404).json({ error: 'Request not found' });
      return;
    }

    logger.info({ requestId: id }, 'Request deleted');
    res.status(200).json({ success: true, message: 'Request deleted successfully' });
  }
}

export const prescriptionRequestController = new PrescriptionRequestController();

