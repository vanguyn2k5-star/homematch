const Joi = require('joi');

const addItemSchema = {
  body: Joi.object().keys({
    productId: Joi.number().integer().required(),
    productType: Joi.string().valid('Design', 'Service').required(),
    quantity: Joi.number().integer().min(1).default(1),
  }),
};

const updateItemSchema = {
  params: Joi.object().keys({
    itemId: Joi.number().integer().required(),
  }),
  body: Joi.object().keys({
    quantity: Joi.number().integer().min(1).required(),
  }),
};

const removeItemSchema = {
  params: Joi.object().keys({
    itemId: Joi.number().integer().required(),
  }),
};

module.exports = {
  addItemSchema,
  updateItemSchema,
  removeItemSchema,
};
