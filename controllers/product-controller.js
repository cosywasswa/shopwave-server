import prisma from '../utilities/prisma.js';
import cloudinary from '../utilities/cloudinary.js';
import { productValidation } from '../utilities/validations.js';

export const createProduct = async(req, res)=>{
    
    try {
        const {error, value} = productValidation.validate(req.body);
        if(error){
            return res.status(400).json({message: error.details[0].message})
        }
        const {name, description, price, categoryId} = value;
        const result = await cloudinary.uploader.upload(
            req.file.path,
            {
                folder: "shopwave/products"
            }
        )

        const product = await prisma.product.create({
            data: {
                name,
                description,
                price,
                categoryId: BigInt(categoryId),
                imageUrl: result.secure_url
            }
        })
        return res.status(201).json({success: true, data: product})
        
    } catch (error) {
        return res.status(500).json({message: error.message})
    }

}

export const getProducts = async(req, res)=>{
    try {
        const products = await prisma.product.findMany({
            include: {
                category: true
            }
        })
        const formatedProducts = products.map((product)=>({
            id: product.id,
            name: product.name,
            description: product.description,
            price: Number(product.price),
            imageUrl: product.imageUrl,
            category: product.category.name
        }))
        return res.status(200).json({success: true, data: formatedProducts})
    } catch (error) {
        return res.status(500).json({message: error.message})
    }
    
}

export const getProduct = async(req, res)=>{
    try {
        const {id} = req.params;
        const product = await prisma.product.findUnique({
            where: {
                id: BigInt(req.params)
            },
            include: {
                category: true
            }
        })
        const formatedProduct = {
            id: product.id,
            name: product.name,
            description: product.description,
            price: Number(product.price),
            imageUrl: product.imageUrl,
            category: product.category.name

        }

        return res.status(200).json({data: formatedProduct})
    } catch (error) {
        return res.status(500).json({message: error.message})
    }
}