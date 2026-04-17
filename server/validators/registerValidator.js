const { body } = require('express-validator');

module.exports = [
  body('fullName').isLength({ min: 3 }).withMessage('Full Name must be at least 3 characters'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
    .matches(/[a-z]/).withMessage('Password must contain lowercase')
    .matches(/[A-Z]/).withMessage('Password must contain uppercase')
    .matches(/\d/).withMessage('Password must contain a number'),
  body('confirmPassword').custom((value, { req }) => {
    if (value !== req.body.password) throw new Error('Passwords do not match');
    return true;
  }),
  body('role').notEmpty().withMessage('Role is required'),
  // body('electionInterest').custom((value, { req }) => {
  //   if (req.body.role !== 'electionCommittee' && !value) {
  //     throw new Error('Election interest is required for non-committee users');
  //   }
  //   return true;
  // })
];
