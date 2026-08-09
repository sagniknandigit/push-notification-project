import { Worker} from "bullmq";
import redis from "../config/redis.js";
import Devices from "../models/devices.model.js";
import {getMessaging} from 'firebase-admin/messaging';
import notification from "../models/notification.model.js";


const worker = new Worker('send-notification-queue',async(job)=>{
    try {
        // console.log(`Worker is currently working on ${job.id}`)
    
        console.log(job.data);
    
        const devices = await Devices.find({userId:job.data.userId}); //finding all devices with the same userId
        console.log(devices);
    
        if(devices.length===0){
            throw new Error('No devices found')
        }
    
        for(const device of devices){
            try {
                await getMessaging().send({
                    token:device.fcmToken,
                    notification:{
                        title:job.data.title,
                        body:job.data.body,
                    }
                });
            } catch (error) {
                console.error(`Failed to send to device ${device.fcmToken}:`, error.message);
                // If the token is invalid or unregistered, delete it from the database
                if (error.code === 'messaging/invalid-registration-token' || error.code === 'messaging/registration-token-not-registered') {
                    console.log(`Deleting invalid token from database: ${device.fcmToken}`);
                    await Devices.findByIdAndDelete(device._id);
                }
            }
        }

        await notification.findByIdAndUpdate(job.data._id,{
            status:'sent'
        },{new:true});

    } catch (error) {
        await notification.findByIdAndUpdate(job.data._id,{
            status:'failed'
        },{new:true});
        throw error;
    }
},{connection:redis});

worker.on('completed',(job)=>{
    console.log(`Job with ${job.id} is executed successfully`)
});

worker.on('failed',(job,err)=>{
    console.log(`Job with ${job.id} failed`);
    console.log(err.message);
})

export default worker;