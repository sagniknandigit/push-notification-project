import mongoose,{Schema} from 'mongoose';

const deviceSchema = new Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,

    },
    fcmToken:{
        type:String,
        required:true,
        unique:true
    },
    platform:{
        type:String,
        required:true,
        enum:['Android','iOS']
    }
},{timestamps:true})

const Devices = mongoose.model('Device',deviceSchema);

export default Devices;