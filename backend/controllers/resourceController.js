const Resource = require('../models/resourceModel');
const Review = require('../models/reviewModel');

// @desc    Get all resources (optional filter by subject)
// @route   GET /api/resources
// @route   GET /api/resources/:subject
// @access  Public
const getResources = async (req, res) => {
    try {
        const subject = req.params.subject || req.query.subject;
        const resources = await Resource.findAll(subject);
        res.json(resources);
    } catch (error) {
        console.error('Error fetching resources:', error);
        res.status(500).json({ message: 'Server error while fetching resources' });
    }
};

// @desc    Upload new resource
// @route   POST /api/resources/upload
// @access  Private
const uploadResource = async (req, res) => {
    try {
        const { title, description, department, semester, subject, file_link } = req.body;

        if (!title || !department || !semester || !subject || !file_link) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        const resourceId = await Resource.create({
            title,
            description,
            department,
            semester,
            subject,
            file_link,
            uploaded_by: req.user.id
        });

        res.status(201).json({ 
            message: 'Resource uploaded successfully',
            resourceId 
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ message: 'Server error during upload' });
    }
};

// @desc    Rate and review a resource
// @route   POST /api/resources/rate
// @access  Private
const rateResource = async (req, res) => {
    try {
        const { resource_id, rating, comment } = req.body;

        if (!resource_id || !rating) {
            return res.status(400).json({ message: 'Resource ID and rating are required' });
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({ message: 'Rating must be between 1 and 5' });
        }

        // Add review
        await Review.create({
            user_id: req.user.id,
            resource_id,
            rating,
            comment
        });

        // Update resource average rating
        await Resource.updateRating(resource_id);

        res.status(201).json({ message: 'Review added successfully' });
    } catch (error) {
        console.error('Rating error:', error);
        if (error.message.includes('already reviewed')) {
            return res.status(400).json({ message: error.message });
        }
        res.status(500).json({ message: 'Server error while submitting rating' });
    }
};

// @desc    Delete a resource
// @route   DELETE /api/resources/:id
// @access  Private/Admin
const deleteResource = async (req, res) => {
    try {
        const resourceId = req.params.id;

        // Check if resource exists
        const resource = await Resource.findById(resourceId);
        
        if (!resource) {
            return res.status(404).json({ message: 'Resource not found' });
        }

        await Resource.delete(resourceId);
        res.json({ message: 'Resource removed successfully' });
    } catch (error) {
        console.error('Delete error:', error);
        res.status(500).json({ message: 'Server error while deleting resource' });
    }
};

module.exports = {
    getResources,
    uploadResource,
    rateResource,
    deleteResource
};
