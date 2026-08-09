import Devices from "../models/devices.model.js";

const deviceRegisterController= async(req,res)=>{
        try {
            console.log("Device Register Controller Called");
            const {fcmToken, platform} = req.body;
    
            console.log(req.body.fcmToken);
            
            if(!fcmToken || !platform){
                return res.status(400).json({
                    success:false,
                    message:'Missing required fields'
                })
            }
            
            
            const userId =  req.user.id;
    
            if(!userId){
                return res.status(400).json({
                    success:false,
                    message:'User does not exist'
                })
            }
    
            const device = await Devices.create({
                userId:userId,
                fcmToken:fcmToken,
                platform:platform
            })
    
            return res.status(201).json({
                success:true,
                message:'Device is registered successfully',
                device
            });
        } catch (error) {
            return res.status(400).json({
                success:false,
                message:error.message
            })
            
        }

        
    }

    export default deviceRegisterController;