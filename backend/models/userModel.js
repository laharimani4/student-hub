let users = [];
let currentId = 1;

const User = {
    // Find user by email
    findByEmail: async (email) => {
        return users.find(u => u.email === email);
    },

    // Find user by ID
    findById: async (id) => {
        const user = users.find(u => u.id === id);
        if (user) {
            return { id: user.id, name: user.name, email: user.email, role: user.role };
        }
        return null;
    },

    // Create a new user
    create: async (userData) => {
        const { name, email, password, role } = userData;
        const newUser = {
            id: currentId++,
            name,
            email,
            password,
            role: role || 'student'
        };
        users.push(newUser);
        return newUser.id;
    }
};

module.exports = User;
