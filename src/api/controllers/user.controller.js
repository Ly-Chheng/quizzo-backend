'use strict';
const UserService = require('../../services/user.service');
const httpStatus = require('../../constants/httpStatus');
const {logger} = require('../../utils/index');

exports.getUsers = async (req, res) => {
  try {
    const users = await UserService.getUsers();
    if (!users || users.length === 0) {
      const error = new Error('User not found');
      error.status = httpStatus.NOT_FOUND;
      throw error;
    }
    return res.status(httpStatus.OK).json({ success: true, data: users });
  } catch (err) {
    logger.error('Error fetching users', err);
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: 'Server Error'
    });
  }
};

exports.getUserById = async (req, res) => {
    try {
      const userId = req.params.id;
      const user = await UserService.getUserById(userId);
      if (!user) {
          const error = new Error('User not found');
          error.status = httpStatus.NOT_FOUND;
          throw error;
      }

      res.status(httpStatus.OK).json({ success: true, data: user });
    } catch (error) {
        console.error(error);
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: 'Server Error' });
    }
},

exports.createUser = async (req, res) => {
    try {
        const newUser = await UserService.createUser(req.body);
        res.status(httpStatus.CREATED).json(newUser);
    } catch (error) {
        logger.error('Error creating user', error);
        res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ success: false, message: 'Server Error' });
    }
};