import express, { Request, Response, NextFunction } from 'express';
import { Service, getAllService, Action, getAllActionByService, Reaction, getAllReactionByService, getServiceById } from './service.query';
import { checkApiKey, checkAccessToken } from '../../middleware/auth';
import { checkServiceId } from '../../middleware/notFound';

const router = express.Router();

// Request GET all reaction of one service
router.get('/:id/reactions', checkApiKey, checkAccessToken, checkServiceId, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const serviceId: number = parseInt(req.params.id, 10);
    const reactionsInfo: Reaction[] = await getAllReactionByService(serviceId);

    res.send(reactionsInfo);
  } catch (error) {
    console.error('Service GET all reaction by service error:', error);
    res.status(500).send(error);
  }
});

// Request GET all action of one service
router.get('/:id/actions', checkApiKey, checkAccessToken, checkServiceId, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const serviceId: number = parseInt(req.params.id, 10);
    const actionsInfo: Action[] = await getAllActionByService(serviceId);

    res.send(actionsInfo);
  } catch (error) {
    console.error('Service GET all action by service error:', error);
    res.status(500).send(error);
  }
});

// Request GET all info of one service
router.get('/:id', checkApiKey, checkAccessToken, checkServiceId, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const serviceId: number = parseInt(req.params.id, 10);
    const serviceInfo: Service = await getServiceById(serviceId);

    res.send(serviceInfo);
  } catch (error) {
    console.error('Service GET all action by service error:', error);
    res.status(500).send(error);
  }
});

// Request GET all services
router.get('/', checkApiKey, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const servicesInfo: Service[] = await getAllService();

    res.send(servicesInfo);
  } catch (error) {
    console.error('Service GET error:', error);
    res.status(500).send(error);
  }
});

export default router;
