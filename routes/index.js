import { Router } from 'express';
import { mostrarDashboard } from '../controllers/dashboardController.js';

const router = Router();

router.get('/', mostrarDashboard);

export default router;
