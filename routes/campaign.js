const express = require('express');
const router = express.Router();
const controller = require('../controllers/campaign_controller');

// Routes
router.get('/', controller.getAllCampaigns);
router.post('/', controller.addCampaign);
router.put('/:id', controller.updateStatus);
router.delete('/:id', controller.deleteCampaign);

module.exports = router;
