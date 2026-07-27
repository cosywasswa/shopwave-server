import prisma from '../utilities/prisma.js';
import { userLoginValidation, userValidation } from '../utilities/validations.js';
import jwt from 'jsonwebtoken';
import { passwordHashing, passwordComparision } from '../utilities/hash.js';

export const createUser = async(req, res)=>{
 try {
        const {error, value} = userValidation.validate(req.body)
        if(error){
            return res.status(401).json({message: error.details[0].message})
        }
        const {name, email, password} = value;
       const hashedPassword = await passwordHashing(password, 12);
        const user = await prisma.user.create({
            data: {
                name, 
                email,
                password: hashedPassword
            }
        })
        const {password:_, ...formatedUser} = user;
        return res.status(201).json({success: true, data: formatedUser})
        
    } catch (error) {
        return res.status(500).json({message: error?.message})
    }
}

export const login = async(req, res)=>{
    try {
        const {error, value} = userLoginValidation.validate(req.body);
        if(error){
            return res.status(400).json({message: error?.details[0].message})
        }
        const {email, password} =  value;
        const formatedEmail = email.toLowerCase()
        const existingUser = await prisma.user.findUnique({
            where: {
                email: formatedEmail
            }
        })
        if(!existingUser){
            return res.status(404).json({message: `No user with email ${formatedEmail} found`})
        }

        
        const comparision = await passwordComparision(password, existingUser.password);
        if(!comparision){
            return res.status(400).json({message: "Wrong password provided"})
        }

        const token = jwt.sign({email: existingUser.email, id: existingUser.id}, process.env.SECRET, {
            expiresIn: "3h"
        })

        res.cookie('Authorization', token, {
            httpOnly: true,
            expires: new Date(Date.now() + 3 * 60 * 60 * 1000),
            sameSite: "lax",
        })

        const {password:_, ...formatedUser} = existingUser;

        return res.status(200).json({success: true, data: formatedUser, token: `Bearer ${token}`})
    } catch (error) {
    return res.status(500).json({message: "Server error"})
    }
   
    
}