import jwt from 'jsonwebtoken';

const secret = process.env.SECRET;
export const authenticate = async(req, res, next)=>{
    try {
        let token;
        if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
            token = req.headers.authorization;
        }
        else if(req.cookies.Authorization){
            token = req.cookies.Authorization
        }
        if(!token){
            return res.status(403).json({message: "No token provided"})
        }

        const userToken = token.startsWith("Bearer")? token.split(" ")[1]: token

        const decoded = jwt.verify(userToken, secret);
        req.user = decoded;

        next();
        
    } catch (error) {
        return res.status(403).json({message: error.message})
    }
}