const authService = require('./auth.service');

const register = async (req, res, next) => {
  try {
    const { email, password, fullName, phone, role } = req.body;
    
    // In a real app, validate input here

    const user = await authService.registerUser({ email, password, fullName, phone, role });
    
    res.status(201).json({
      status: 'success',
      message: 'User registered successfully',
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    // In a real app, validate input here

    const result = await authService.loginUser(email, password);
    
    res.status(200).json({
      status: 'success',
      message: 'Logged in successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const googleLogin = async (req, res, next) => {
  try {
    const { token } = req.body;
    const result = await authService.googleLogin(token);
    
    res.status(200).json({
      status: 'success',
      message: 'Đăng nhập Google thành công',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const facebookLogin = async (req, res, next) => {
  try {
    const { token } = req.body;
    const result = await authService.facebookLogin(token);
    
    res.status(200).json({
      status: 'success',
      message: 'Đăng nhập Facebook thành công',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  googleLogin,
  facebookLogin,
};
