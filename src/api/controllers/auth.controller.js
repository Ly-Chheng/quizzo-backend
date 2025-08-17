const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, RefreshToken} = require('../../db/models/index');
const httpStatus = require('../../constants/httpStatus');
const {logger, passwordHelper} = require('../../utils/index');

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    // Check if user exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(httpStatus.BAD_REQUEST).json({ message: 'User already exists' });
    }
    // Hash password
    const hashedPassword = await passwordHelper.hashPassword(password);
    // Create user
    const user = await User.create({ name, email, password: hashedPassword });
    res.status(httpStatus.CREATED).json({ message: 'User registered successfully', user });
  } catch (err) {
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Server error', error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    // Check if user exists
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(httpStatus.UNAUTHORIZED).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(httpStatus.UNAUTHORIZED).json({ message: 'Invalid credentials' });
    }

    // Create token
    const payload = { id: user.id, email: user.email };
    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
    const refreshToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "7d" });

    await RefreshToken.create({ token: refreshToken, userId: user.id, expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) });

    res.status(httpStatus.OK).json({ message: 'Login successful', accessToken, refreshToken });
  } catch (err) {
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Server error', error: err.message });
  }
};
