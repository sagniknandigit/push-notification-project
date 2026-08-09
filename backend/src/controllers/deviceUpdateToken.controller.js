import Devices from "../models/devices.model.js";


const deviceUpdateTokenController=async(req,res)=>{
    try {
        const {newfcmToken, platform}= req.body;

        if(!newfcmToken || !platform){
            return res.status(400).json({
                success:false,
                message:'Missing required fields'
            })
        }
    
        const userId = req.user.id;
    
        const result = await Devices.findOneAndUpdate({userId,platform},{
            fcmToken: newfcmToken
        },{new:true});
    
        if(!result){
            return res.status(400).json({
                success:false,
                message:'Device not found'
            })
        }
    
        return res.status(200).json({
            success:true,
            message:'Updation successful',
            result:result
        })
    
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

export default deviceUpdateTokenController;