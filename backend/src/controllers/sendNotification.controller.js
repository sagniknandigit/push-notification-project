import notification from "../models/notification.model.js";
import notificationQueue from "../components/queue.js";


const sendNotificationController= async(req,res)=>{
    try {
        const {title,body} = req.body;
    
        if(!title || !body){
            return res.status(400).json({
                success:false,
                message:'Missing required fields'
            })
        }

        const result = await notification.create({
            userId: req.user.id,
            title:title,
            body: body,
            status: 'pending'
        })

        await notificationQueue.add('send-notifications', {
            _id: result._id,
            userId: result.userId,
            title:result.title,
            body:result.body,
            status: result.status
        });

        return res.status(201).json({
            success:true,
            message:'Notification is send successfully',
            notification: result
        })

    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
        
    }

}

export default sendNotificationController;