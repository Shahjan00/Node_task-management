const Joi = require('joi');

// User validation schemas
const registerSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required'
  }),
  password: Joi.string().min(6).required().messages({
    'string.min': 'Password must be at least 6 characters long',
    'any.required': 'Password is required'
  })
});

const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required'
  }),
  password: Joi.string().required().messages({
    'any.required': 'Password is required'
  })
});

// Task validation schemas
const createTaskSchema = Joi.object({
  title: Joi.string().trim().max(200).required().messages({
    'string.max': 'Title must be less than 200 characters',
    'any.required': 'Title is required'
  }),
  description: Joi.string().trim().max(1000).optional().allow(''),
  dueDate: Joi.date().iso().greater('now').required().messages({
    'date.format': 'Due date must be a valid ISO date',
    'date.greater': 'Due date must be in the future',
    'any.required': 'Due date is required'
  }),
  status: Joi.string().valid('pending', 'completed').optional().default('pending')
});

const updateTaskSchema = Joi.object({
  title: Joi.string().trim().max(200).optional(),
  description: Joi.string().trim().max(1000).optional().allow(''),
  dueDate: Joi.date().iso().greater('now').optional(),
  status: Joi.string().valid('pending', 'completed').optional()
}).min(1).messages({
  'object.min': 'At least one field must be provided for update'
});

// Validation middleware
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    
    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.details.map(detail => ({
          field: detail.path.join('.'),
          message: detail.message
        }))
      });
    }
    
    next();
  };
};

// Param validation
const validateObjectId = (req, res, next) => {
  const { id } = req.params;
  
  if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid task ID format'
    });
  }
  
  next();
};

module.exports = {
  registerSchema,
  loginSchema,
  createTaskSchema,
  updateTaskSchema,
  validate,
  validateObjectId
};
