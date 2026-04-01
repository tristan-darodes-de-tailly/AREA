import express, { Request, Response, NextFunction } from 'express';
import { Action, getAllAction, addAction} from './actions.query';
import { checkApiKey, checkAccessToken } from '../../middleware/auth';
import { checkAccountId } from '../../middleware/notFound';

const router = express.Router();

// Request GET all actions and if they works for this account
router.get('/:id/account', checkApiKey, checkAccessToken, checkAccountId, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId: number = parseInt(req.params.id, 10);
    const actionsInfo: any[] = await getAllAction();
    let listAction: Action[] = [];

    for (let i: number = 0; i < actionsInfo.length; i += 1) {
      let action: Action = await addAction(actionsInfo[i], accountId);
      listAction.push(action);
    }
    res.send(listAction);
  } catch (error) {
    console.error('Action GET id/account error:', error);
    res.status(500).send(error);
  }
});

// Request GET all actions
router.get('/', checkApiKey, checkAccessToken, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const actionsInfo: any[] = await getAllAction();
    res.send(actionsInfo);
  } catch (error) {
    console.error('Action GET error:', error);
    res.status(500).send(error);
  }
});

export default router;
