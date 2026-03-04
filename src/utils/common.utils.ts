// import { mockSubjects } from "../data/mock/subject.mock";
// import { SubjectModel } from "../db/mongo/subject.mongo";

export default class CommonUtils {
    public static instance: CommonUtils = new CommonUtils();
    private constructor() {}

    public getRandomInt(min: number, max: number): number {
        min = Math.ceil(min);
        max = Math.floor(max);
        return Math.floor(Math.random() * (max - min)) + min; // The maximum is exclusive and the minimum is inclusive
    }

    public generateRandomHexString(length: number): string {
        const characters = "abcdef0123456789";
        let result = "";
        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * characters.length);
            result += characters.charAt(randomIndex);
        }
        return result;
    }

    public generateOrderId(userId: string): string {
        const orderId = `${userId}-${this.generateRandomHexString(8)}`;
        return orderId;
    }

    public async testFunc() {
        // const listData = [1, 2, 3, 4, 5];
        // listData.filter((item) => {
        //     return item % 2 === 0;
        // });
        // console.log(listData);
    }
}
