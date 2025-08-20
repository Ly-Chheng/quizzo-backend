const mongoose = require('mongoose');
const { User } = require('../db/models/index'); 
const {logger, passwordHelper} = require('../utils/index');

// const userSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: true,
//   },
//   email: {
//     type: String,
//     required: true,
//     unique: true,
//   },
//   age: {
//     type: Number,
//   },
//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },
// });

// const User = mongoose.model('User', userSchema);
// --- End of a hypothetical Mongoose User Model ---

// The UserService object encapsulates all the business logic for users.
const UserService = {
  /**
   * Retrieves all users from the database.
   * @returns {Array} An array of all user objects.
   */
  async getUsers() {
    try {
      const users = await User.findAll(); 
      return users;
    } catch (error) {
      logger.error("Error fetching users:", error);
      throw new Error("Failed to fetch users.");
    }
  },

  /**
   * Retrieves a single user by their ID.
   * @param {string} userId - The ID of the user to retrieve.
   * @returns {Object|null} The user object, or null if not found.
   */
  async getUserById(userId) {
    try {
      const user = await User.findByPk(userId);
      return user;
    } catch (error) {
      logger.error(`Error fetching user with ID ${userId}:`, error);
      throw new Error("Failed to fetch user.");
    }
  },

    /**
   * Creates a new user in the database.
   * @param {Object} userData - The data for the new user.
   * @returns {Object} The newly created user object.
   */
  async createUser(userData) {
        try {
      // Use the passwordHelper to hash the plaintext password before saving.
      const hashedPassword = await passwordHelper.hashPassword(userData.password);
      // Create a new user object with the hashed password.
      const newUser = new User({ ...userData,
        password: hashedPassword
      });
      await newUser.save();

      // Use the logger for informational messages.
      logger.info(`New user created: ${newUser.email}`);
      return newUser;
    } catch (error) {
      // Use the logger for error messages.
      logger.error('Error creating user:', error);
      throw new Error("Failed to create user.");
    }
  },

  /**
   * Updates an existing user by their ID.
   * @param {string} userId - The ID of the user to update.
   * @param {Object} updateData - The data to update the user with.
   * @returns {Object|null} The updated user object, or null if not found.
   */
  async updateUser(userId, updateData) {
    try {
      // The { new: true } option returns the updated document instead of the original.
      const updatedUser = await User.findByIdAndUpdate(userId, updateData, { new: true });
      return updatedUser;
    } catch (error) {
      logger.error(`Error updating user with ID ${userId}:`, error);
      throw new Error("Failed to update user.");
    }
  },

  /**
   * Deletes a user by their ID.
   * @param {string} userId - The ID of the user to delete.
   * @returns {Object|null} The deleted user object, or null if not found.
   */
  async deleteUser(userId) {
    try {
      const deletedUser = await User.findByIdAndDelete(userId);
      return deletedUser;
    } catch (error) {
      logger.error(`Error deleting user with ID ${userId}:`, error);
      throw new Error("Failed to delete user.");
    }
  },
};

module.exports = UserService;
