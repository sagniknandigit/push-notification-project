import User from '../models/user.model.js';
import bcrypt from 'bcrypt';
import generate_jwt from '../components/generate_jwt_token.js';

const loginController = async(req,res)=>{
    const {email,password} = req.body;

    if(!email || !password){
        return res.status(400).json({
            success:false,
            message:'Kindly fill up all the required fields'
        })
    }

    const user = await User.findOne({email});

    if(!user){
        return res.status(404).json({
            success:false,
            message:'User does not exist'
        })
    }

    const isPasswordMatch = await bcrypt.compare(password,user.password);
    console.log(isPasswordMatch);

    if(isPasswordMatch===false){
        return res.status(401).json({
            success:false,
            message:'Password do not match'
        })
    }

    const token = generate_jwt(user);

    return res.status(200).json({
        success:true,
        token,
        user: {
            _id: user._id,
            name: user.name,
            email: user.email
        },
        message:'USer authenticated successfully'
    })

}

export default loginController;