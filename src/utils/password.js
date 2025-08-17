
// Note: You will need to install bcryptjs: `npm install bcryptjs`
const bcrypt = require('bcryptjs');

// The number of salt rounds to use for hashing.
// A higher number is more secure but takes longer. 10 is a good default.
const saltRounds = 10;

const passwordHelper = {
  /**
   * Hashes a plaintext password.
   * @param {string} password - The password to hash.
   * @returns {Promise<string>} The hashed password.
   */
  async hashPassword(password) {
    try {
      const salt = await bcrypt.genSalt(saltRounds);
      const hashedPassword = await bcrypt.hash(password, salt);
      return hashedPassword;
    } catch (error) {
      // In a real-world application, you would log this error.
      // For simplicity, we are throwing a generic error here.
      throw new Error('Failed to hash password.');
    }
  },

  /**
   * Compares a plaintext password to a hashed password.
   * @param {string} plaintextPassword - The password to compare.
   * @param {string} hashedPassword - The stored hashed password.
   * @returns {Promise<boolean>} True if the passwords match, false otherwise.
   */
  async comparePassword(plaintextPassword, hashedPassword) {
    try {
      // bcrypt.compare returns a boolean.
      return await bcrypt.compare(plaintextPassword, hashedPassword);
    } catch (error) {
      throw new Error('Failed to compare password.');
    }
  }
};

module.exports = passwordHelper;
