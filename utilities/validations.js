import Joi from 'joi';

export const userValidation = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().required().min(4)
})

export const userLoginValidation = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required().min(4)
})

export const productValidation = Joi.object({
    name: Joi.string().required(),
    description: Joi.string().required(),
    price: Joi.number().required(),
    categoryId: Joi.number().required()
})

export const categoryValidation = Joi.object({
    name: Joi.string().required()
})