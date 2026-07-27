import bcrypt from 'bcrypt';

export const passwordHashing = async(value, saltValue)=>{
    const result = await bcrypt.hash(value, saltValue)
    return result;
}

export const passwordComparision = async(value, saltValue)=>{
    const result = await bcrypt.compare(value, saltValue)
    return result;
}