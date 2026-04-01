import express, { Request, Response, NextFunction } from 'express';
import { Reaction, getAllReaction, addReaction} from './reaction.query';
import { checkApiKey, checkAccessToken } from '../../middleware/auth';
import { checkAccountId } from '../../middleware/notFound';

const router = express.Router();

// Request GET all reactions and if they works for this account
router.get('/:id/account', checkApiKey, checkAccessToken, checkAccountId, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId: number = parseInt(req.params.id, 10);
    const reactionsInfo: any[] = await getAllReaction();
    let listAction: Reaction[] = [];

    for (let i: number = 0; i < reactionsInfo.length; i += 1) {
      let reaction: Reaction = await addReaction(reactionsInfo[i], accountId);
      listAction.push(reaction);
    }
    res.send(listAction);
  } catch (error) {
    console.error('Reaction GET id/account error:', error);
    res.status(500).send(error);
  }
});

// Request GET all reactions
router.get('/', checkApiKey, checkAccessToken, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const reactionsInfo: any[] = await getAllReaction();

    res.send(reactionsInfo);
  } catch (error) {
    console.error('Reaction GET error:', error);
    res.status(500).send(error);
  }
});

export default router;
