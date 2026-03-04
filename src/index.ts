import express from "express";
import type { NextFunction, Request, Response } from "express";
import EnvData from "./data/env.data";
import { HttpStatusCode, ResponseStatus } from "./utils/enum.utils";
import { ResponseType } from "./types/response.type";
import MongoDB from "./db/mongo/db";

import AuthRoute from "./routes/auth.route";

// Initialize MongoDB connection
MongoDB.instance.connect().catch((error) => {
    console.error("Failed to connect to MongoDB:", error);
    process.exit(1);
});

//Initialize Cron
CronJobsService.instance.initializeCronJobs();

//Initialize Message Chat
import "./db/mongo/message.chat.mongo";


CommonUtils.instance.testFunc();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/public", express.static("public"));
// app.use(express.static("public"));

app.use((req: Request, res: Response, next: NextFunction) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept,app-id,Authorization,platform,app-version,hash,x-access-token,app-type");
    res.header("Access-Control-Expose-Headers", "x-access-token,Authorization");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH");
    next();
});

// Routes
app.use("/api/v1/auth", AuthRoute.instance.router);


// Admin Routes


app.use(async (req: Request, res: Response) => {
    console.log(`Received request: ${req.method} ${req.originalUrl}`);

    const response: ResponseType = {
        status: ResponseStatus.ERROR,
        message: "Unauthorized access",
    };
    return res.status(HttpStatusCode.UNAUTHORIZED).json(response);
});

app.listen(EnvData.PORT, () => {
    console.log(`Proxy server is running on ${EnvData.SERVER_URL}`);
});
