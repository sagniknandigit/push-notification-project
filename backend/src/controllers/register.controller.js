import User from "../models/user.model.js";
import bcrypt from 'bcrypt';


const registerController = async (req,res)=>{
    const {name, email, password} = req.body;

    if(!name || !email || !password){
        return res.status(400).json({
            success:false,
            message:'Please fill up the required fields'
        });
    }

    const existingEmail = await User.findOne({email});
    if(existingEmail){
        return res.status(409).json({
            success:false,
            message:'Email already exists'
        })
    }

    const hashedPassword = await bcrypt.hash(password,10);

    const user = await User.create({
        name,
        email,
        password:hashedPassword
    });

    return res.status(200).json({
        success:true,
        message:'User registration successful'
    });
}



export default registerController;