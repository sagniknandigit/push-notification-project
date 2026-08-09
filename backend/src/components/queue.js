import {Queue} from 'bullmq';
import redis from '../config/redis.js';

const notificationQueue = new Queue('send-notification-queue',{connection:redis});

export default notificationQueue;