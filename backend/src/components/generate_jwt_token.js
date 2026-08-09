import jwt from 'jsonwebtoken';

const generate_jwt = (user)=>{
    return jwt.sign({
        id:user._id,
        email:user.email
    }, process.env.JWT_TOKEN,{
        expiresIn:'7d'
    });
};

export default generate_jwt;