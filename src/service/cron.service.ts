import { CronJob } from "cron";
import EnvData from "../data/env.data";
import JobsController from "../controllers/core/jobs.controller";
import UserController from "../controllers/user/user.controller";
import PackageController from "../controllers/payment/package.controller";
import NotificationController from "../controllers/admin/notification.controller";
import NotificationDb from "../db/mongo/notification.mongo";
import { UserModel } from "../db/mongo/user.mongo";
import { NotificationType } from "../types/notification.type";

export default class CronJobsService {
    public static instance: CronJobsService = new CronJobsService();
    private everyMinuteCron: string = "* * * * *";
    private everyDayCron: string = "0 0 * * *";

    private constructor() {}

    public initializeCronJobs() {
        if (EnvData.SERVER_ENV !== "dev" && process.env.name !== EnvData.SERVER_PRIMARY_INSTANCE_NAME) return;
        new CronJob(this.everyMinuteCron, async() => {
            await this.processScheduledNotifications();
        }, null, true, "Asia/Kolkata").start();
        new CronJob(
            this.everyDayCron,
            async () => {
                JobsController.instance.jobExpireCheck();
                UserController.instance.profileBoostExpireCheck();
                PackageController.instance.packageExpireCheck();  
            },
            null,
            true,
            "Asia/Kolkata"
        ).start();
    }
    private async processScheduledNotifications() {
    try {
      const now = new Date();
      
      const notifications = await NotificationDb.find({
        scheduledTime: { $lte: now },
        status: "pending"
      });
      for (const notification of notifications) {
        // Send Notification
        notification.status = "sent";
        notification.sentAt = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
        await notification.save();
        await this.sendNotification(notification);      
      }

    } catch (error) {
      console.error("Cron error:", error);
    }
  }

  private async sendNotification(notification: NotificationType) {
    console.log(`Sending notification: (id-${notification._id}, message: ${notification.message})`);
    const deviceTokens: string[] = [];
    const title = notification?.title || "";
    const idsCount = notification?.userIds?.length || 0;
    if(idsCount===0 && !notification.role){
      console.log(`notification send from "to all users"`);
       await NotificationController.instance.sendToTopic("all",title,notification.message,notification.imgUrl);
    }else if(idsCount>0){
      console.log(`notification send from "to some specific users"`);
       const allTokens = await UserModel.find({ _id: { $in: notification.userIds }, isActive: true }, { fcmToken: 1 }).select("fcmToken");
       allTokens.forEach((user) => {
            if (user.fcmToken) {
                deviceTokens.push(user.fcmToken);
            }
        });
        
       await NotificationController.instance.sendToDeviceUserIds(deviceTokens,title,notification.message,notification.imgUrl);
    }else{
      console.log(`notification send from rolewise, role:${notification.role}`);
       const allTokens = await UserModel.find({ role:notification.role, isActive:true} ).select("fcmToken");
       console.log("all tokens:",allTokens);
       allTokens.forEach((user)=>{
          if(user.fcmToken){
             deviceTokens.push(user.fcmToken);
          }
       })
       console.log("device tokens:",deviceTokens);
       await NotificationController.instance.sendToDeviceUserIds(deviceTokens,title,notification.message,notification.imgUrl);
    }
  }
}
