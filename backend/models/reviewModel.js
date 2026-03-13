let reviews = [];
let currentId = 1;
const User = require('./userModel'); // To mock JOIN

const Review = {
    // Get reviews for a resource
    findByResourceId: async (resourceId) => {
        const targetId = parseInt(resourceId);
        const resourceReviews = reviews.filter(r => r.resource_id === targetId);
        
        // Mocking the JOIN with Users table
        const populatedReviews = await Promise.all(resourceReviews.map(async (review) => {
            const user = await User.findById(review.user_id);
            return {
                ...review,
                user_name: user ? user.name : 'Unknown User'
            };
        }));
        
        return populatedReviews.reverse();
    },

    // Create a new review
    create: async (reviewData) => {
        const { user_id, resource_id, rating, comment } = reviewData;
        
        // Check if user already reviewed
        const existing = reviews.find(r => r.user_id === user_id && r.resource_id === parseInt(resource_id));
        
        if (existing) {
            throw new Error('User has already reviewed this resource');
        }

        const newReview = {
            id: currentId++,
            user_id,
            resource_id: parseInt(resource_id),
            rating: parseInt(rating),
            comment,
            created_at: new Date()
        };
        
        reviews.push(newReview);
        return newReview.id;
    }
};

module.exports = Review;
