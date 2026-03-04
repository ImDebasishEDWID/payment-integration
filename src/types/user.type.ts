
export default interface UserType{
    name?:string,
    email?: string,
    mobile: string,
    address?: string,
    isPaidUser?: boolean,
    fcmToken?: string,
    walletBalance?: number,
    isActive?: boolean,
    password?: string,
    isDeleted?: boolean
}