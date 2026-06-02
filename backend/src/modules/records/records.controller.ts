import { Request, Response } from 'express';

import { recordsService } from './records.service';

class RecordsController {
  async getRecords(req: Request, res: Response): Promise<void> {
    const limit = Math.min(Number(req.query['limit']) || 10, 100);
    const offset = Math.max(Number(req.query['offset']) || 0, 0);

    try {
      const result = await recordsService.findAllByTenant(
        req.tenant!.id,
        limit,
        offset,
      );
      res.json(result);
    } catch {
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }

  async createRecord(req: Request, res: Response): Promise<void> {
    const { name, description } = req.body;

    if (!name || typeof name !== 'string') {
      res.status(400).json({ error: 'El campo "name" es obligatorio.' });
      return;
    }

    try {
      const record = await recordsService.create(
        req.tenant!.id,
        name.trim(),
        description ?? '',
      );
      res.status(201).json(record);
    } catch {
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }
}

export const recordsController = new RecordsController();
