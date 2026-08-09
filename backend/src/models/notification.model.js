import mongoose,{Schema} from 'mongoose';

const notificationSchema = new Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    title:{
        type:String,
        required:true
    },
    body:{
        type:String,
        required:true
    },
    status:{
        type:String,
        required:true,
        enum:['pending','sent','failed']
    }
},{timestamps:true})

const notification = mongoose.model('Notification', notificationSchema);

export default notification;