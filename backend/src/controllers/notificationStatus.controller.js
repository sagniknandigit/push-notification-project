import notification from "../models/notification.model.js";


const notificationStatusController = async(req,res)=>{
    try {
        const {notificationId} = req.params;
        const userId = req.user.id;

        const notificationObj = await notification.findOne({
            _id: notificationId,
            userId
        });

        if(!notificationObj){
            return res.status(404).json({
                success:false,
                message:'Notification not found'
            })
        }

        const notificationStatus = notificationObj.status;

        if(!notificationStatus){
            return res.status(400).json({
                success:false,
                message:'Status not found'
            })
        }

        return res.status(200).json({
            success:true,
            message:'Notification status fetched successfully',
            notficationStatus: notficationStatus
        })

    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }

}

export default notificationStatusController;