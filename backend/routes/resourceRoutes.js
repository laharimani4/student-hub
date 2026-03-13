const express = require('express');
const router = express.Router();
const {
    getResources,
    uploadResource,
    rateResource,
    deleteResource
} = require('../controllers/resourceController');

const { protect, admin } = require('../middleware/authMiddleware');

// Get all resources
router.get('/', getResources);

// Get resources by subject
router.get('/:subject', getResources);

// Upload a resource (Requires Authentication)
router.post('/upload', protect, uploadResource);

// Rate a resource (Requires Authentication)
router.post('/rate', protect, rateResource);

// Delete a resource (Requires Admin Authentication)
router.delete('/:id', protect, admin, deleteResource);

module.exports = router;
