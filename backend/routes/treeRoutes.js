import express from 'express';
import {
  registerTree,
  getTrees,
  getTreeById,
  updateTreeCondition,
} from '../controllers/treeController.js';
import { protect, officerOrAdmin } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, registerTree) // Middleware in controller guards against 'citizen' role
  .get(getTrees);

router.route('/:qrCodeId')
  .get(getTreeById);

router.route('/:qrCodeId/condition')
  .put(protect, updateTreeCondition);

export default router;
