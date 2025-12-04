import express from 'express';
import {
    insertSalesTeam,
    insertSalesOverview,
    insertSalesMetric,
    insertSalesEntry,
    insertProject,
    insertProjectOnboarding,
    insertClient,
    insertMonthlyFinancial,
    insertUser
} from '../controllers/adminController.js'; 

const router = express.Router();

router.post('/insertSalesTeam',                        insertSalesTeam);
router.post('/insertSalesOverview',                    insertSalesOverview);
router.post('/insertSalesMetric',                      insertSalesMetric);
router.post('/insertSalesEntry',                       insertSalesEntry);
router.post('/insertProject',                          insertProject);
router.post('/insertProjectOnboarding',                insertProjectOnboarding);
router.post('/insertClient',                           insertClient);
router.post('/insertMonthlyFinancial',                 insertMonthlyFinancial);
router.post('/insertUser',                             insertUser);

export default router;