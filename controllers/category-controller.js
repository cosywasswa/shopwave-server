import prisma from '../utilities/prisma.js'
import { categoryValidation } from '../utilities/validations.js'

export const createCategory = async(req, res)=>{
    try {
        const {error, value} = categoryValidation.validate(req.body)
        if(error){
            return res.status(400).json({message: error.details[0].message})
        }
        const {name} = value;

        const category = await prisma.category.create({
            data: {
                name
            }
        })
        return res.status(201).json({success: true, data: category})
    } catch (error) {
        return res.status(500).json({message: error?.message})
    }

}

export const getCategories = async(req, res)=>{
    
}