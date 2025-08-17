'use strict';
const UserService = require('../../services/user.service');
const httpStatus = require('../../constants/httpStatus');
const {logger} = require('../../utils/index');

exports.getUsers = async (req, res) => {
  try {
    const users = await UserService.getUsers();
    if (!users || users.length === 0) {
      return res.status(httpStatus.NOT_FOUND).json({
        success: false,
        message: 'No users found.'
      });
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
            return res.status(httpStatus.NOT_FOUND).json({
                success: false,
                message: 'User not found.'
            });
        }

        res.status(httpStatus.OK).json({ success: true, data: users });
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