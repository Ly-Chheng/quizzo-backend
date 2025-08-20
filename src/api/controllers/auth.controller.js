const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, RefreshToken, VerifyOTP } = require('../../db/models/index');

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
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(httpStatus.UNAUTHORIZED).json({ message: 'Invalid credentials' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(httpStatus.UNAUTHORIZED).json({ message: 'Invalid credentials' });
    }

    const payload = { id: user.id, email: user.email };
    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
    const refreshToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "7d" });
    await RefreshToken.create({ token: refreshToken, userId: user.id, expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) });
    res.status(httpStatus.OK).json({ message: 'Login successful', accessToken, refreshToken });
  } catch (err) {
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Server error', error: err.message });
  }
};

exports.refreshToken = async (req, res) => {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken) return res.status(httpStatus.UNAUTHORIZED).json({ error: "Refresh token required" });

      const refresh = await RefreshToken.findOne({ where: { token: refreshToken } });
      logger.info("Refresh token found:", refresh);
      if (!refresh) {
        return res.status(httpStatus.UNAUTHORIZED).json({ message: 'Invalid refresh token' });
      }
      jwt.verify(refreshToken, process.env.JWT_SECRET, (err, user) => {
        const payload = { id: user.id, email: user.email };
        if (err) return res.status(httpStatus.FORBIDDEN).json({ error: "Invalid refresh token" });
        const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.status(httpStatus.OK).json({ message: 'Token refreshed successfully', accessToken });
      });

    } catch (err) {
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Server error', error: err.message });
  }
}

exports.forgetPassword = async (req, res) => {
    try {
      const { email } = req.body;
      const existingUser = await User.findOne({ where: { email } });
      if (!existingUser) {
        return res.status(httpStatus.NOT_FOUND).json({ message: 'User not found' });
      }
      const otp = Math.floor(1000 + Math.random() * 9000);
      const check_otp = await VerifyOTP.findOne({ where: { userId: existingUser.id } });
      if (check_otp) {
        if (check_otp.counter < 5) {
          await VerifyOTP.update({ otp, counter: check_otp.counter + 1 }, { where: { userId: existingUser.id } });
          res.status(httpStatus.ACCEPTED).json({ message: `Password reset link sent to ${email}`, otp });
        } else {
          return res.status(httpStatus.BAD_REQUEST).json({ message: 'OTP limit exceeded' });
        }
      } else {
        await VerifyOTP.create({ otp, userId: existingUser.id, expires: new Date(Date.now() + 15 * 60 * 1000), counter: 1 });
        res.status(httpStatus.OK).json({ message: `Password reset link sent to ${email}`, otp });
      }
    } catch (err) {
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Server error', error: err.message });
  }
}

exports.verifyOtp = async (req, res) => {
  try {
    const { otp, email } = req.body;
    
  } catch (err) {
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Server error', error: err.message });
  }
}

exports.changePassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    const existingUser = await User.findOne({ where: { email } });
    if (!existingUser) {
      return res.status(httpStatus.NOT_FOUND).json({ message: 'User not found' });
    }
    // Verify OTP (in a real application, you would check this against a stored value)
    if (otp !== existingUser.otp) {
      return res.status(httpStatus.BAD_REQUEST).json({ message: 'Invalid OTP' });
    }
    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    existingUser.password = hashedPassword;
    await existingUser.save();
    res.status(httpStatus.OK).json({ message: 'Password changed successfully' });
  } catch (err) {
    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Server error', error: err.message });
  }
}

exports.logout = async (req, res) => {
    try {
      const { refreshToken } = req.body;
      jwt.verify(refreshToken, process.env.JWT_SECRET, async (err, user) => { 
        const refresh = await RefreshToken.destroy({ where: { userId: user.id } });
        if (!refresh) {
          return res.status(httpStatus.UNAUTHORIZED).json({ message: 'Invalid refresh token' });
        }
          res.status(httpStatus.OK).json({ message: 'Logged out successfully' });
      });
      
    } catch (err) {
      res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ message: 'Server error', error: err.message });
  }
}