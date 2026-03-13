let resources = [
    {
        id: 1,
        title: "Database Normalization slides",
        description: "Clear examples of 1NF, 2NF, 3NF.",
        department: "CS",
        semester: 4,
        subject: "DBMS",
        file_link: "https://example.com/dbms.ppt",
        uploaded_by: 1,
        rating: 4.5
    }
];
let currentId = 2;
const Review = require('./reviewModel');

const Resource = {
    // Find all resources with optional subject filter
    findAll: async (subject, limit = 50) => {
        let results = [...resources];
        if (subject) {
            results = results.filter(r => r.subject.toLowerCase().includes(subject.toLowerCase()));
        }
        return results.slice(0, limit).reverse();
    },

    // Find resource by ID
    findById: async (id) => {
        return resources.find(r => r.id === parseInt(id));
    },

    // Create a new resource
    create: async (resourceData) => {
        const { title, description, department, semester, subject, file_link, uploaded_by } = resourceData;
        const newResource = {
            id: currentId++,
            title,
            description,
            department,
            semester: parseInt(semester),
            subject,
            file_link,
            uploaded_by,
            rating: 0
        };
        resources.push(newResource);
        return newResource.id;
    },

    // Delete a resource
    delete: async (id) => {
        const initialLength = resources.length;
        resources = resources.filter(r => r.id !== parseInt(id));
        return initialLength - resources.length; // Returns 1 if deleted, 0 if not
    },
    
    // Update resource rating
    updateRating: async (id) => {
        const resourceId = parseInt(id);
        const resourceReviews = await Review.findByResourceId(resourceId);
        
        const resourceIndex = resources.findIndex(r => r.id === resourceId);
        if (resourceIndex !== -1) {
            if (resourceReviews.length === 0) {
                resources[resourceIndex].rating = 0;
            } else {
                const sum = resourceReviews.reduce((acc, rev) => acc + rev.rating, 0);
                resources[resourceIndex].rating = parseFloat((sum / resourceReviews.length).toFixed(1));
            }
            return 1;
        }
        return 0;
    }
};

module.exports = Resource;
