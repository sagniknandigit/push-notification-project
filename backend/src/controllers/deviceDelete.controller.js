import Devices from "../models/devices.model.js";

const deviceDeleteController=async(req,res)=>{
    try {
        const {platform} = req.body;

        if(!platform){
            return res.status(400).json({
                success:false,
                message:'Required field is missing'
            })
        }
        
        const userId = req.user.id;
        const device = await Devices.findOneAndDelete({platform,userId});

        if(!device){
            return res.status(400).json({
                success:false,
                message:'Device not found'
            })
        }

        return res.status(200).json({
            success:true,
            message:'Device deleted successfully',
            device:device
        })
    
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
        
    }

}

export default deviceDeleteController;