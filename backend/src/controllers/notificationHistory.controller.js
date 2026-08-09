import notification from "../models/notification.model.js";


const notificationHistoryController=async(req,res)=>{
    try {
        const userId = req.user.id;
    
        if(!userId){
            return res.status(400).json({
                success:false,
                message:'User not found'
            })
        }

        const notifications = await notification.find({userId});
        console.log(notifications);

        if(notifications.length===0){
            return res.status(404).json({
                success:false,
                message:'No notification to show'                
            })
        }

        return res.status(200).json({
            success:true,
            message:'Notifications fetched successfully',
            notifications: notifications
        })

    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
    
}

export default notificationHistoryController;