export enum ResponseStatus {
    SUCCESS = "success",
    ERROR = "error",
    FAIL = "fail",
}

export enum HttpMethod {
    GET = "GET",
    POST = "POST",
    PUT = "PUT",
    PATCH = "PATCH",
    DELETE = "DELETE",
}

export enum HttpStatusCode {
    OK = 200,
    BAD_REQUEST = 400,
    UNAUTHORIZED = 401,
    FORBIDDEN = 403,
    NOT_FOUND = 404,
    INTERNAL_SERVER_ERROR = 500,
    SERVICE_UNAVAILABLE = 503,
    GATEWAY_TIMEOUT = 504,
    BAD_GATEWAY = 502,
    UNPROCESSABLE_ENTITY = 422,
    CONFLICT = 409,
    TOO_MANY_REQUESTS = 429,
    NOT_IMPLEMENTED = 501,
    MOVED_PERMANENTLY = 301,
}

export enum Login {
    MOBILE = "mobile",
}

export enum Device {
    IOS = "ios",
    ANDROID = "android",
    WEB = "web",
    UNKNOWN = "unknown",
}

export enum HeadersKeys {
    xAppVersion = "x-app-version",
    xAppPlatform = "x-app-platform",
    xAppId = "x-app-id",
    xUserId = "x-user-id",
    xUsername = "x-username",
    xSessionId = "x-session-id",
    xUserRole = "x-user-role",
}

export enum OtpContext {
    LOGIN = "login",
    SIGNUP = "signup",
    FORGOT_PASSWORD = "forgot_password",
    VERIFY_MOBILE = "verify_mobile",
    ADMIN_LOGIN = "admin_login",
}

export enum PaymentMethod {
    UPI = "UPI",
    CARD = "CARD",
    NET_BANKING = "NETBANKING",
    QR = "QR",
}

export enum PaymentStatus {
    PENDING = "Pending",
    COMPLETED = "Completed",
    FAILED = "Failed",
    REFUNDED = "Refunded",
    CANCELLED = "Cancelled",
    EXPIRED = "Expired",
    PROCESSING = "Processing",
}

export enum PaymentChannel {
    RAZORPAY = "RAZORPAY",
    STRIPE = "STRIPE",
    PAYPAL = "PAYPAL",
    PHONEPE = "PHONEPE",
    CASHFREE = "CASHFREE",
    WALLET = "WALLET",
    COD = "COD",
    DEMO = "DEMO",
}

export enum UserRole {
    RECRUITER = "recruiter",
    JOB_SEEKER = "job_seeker",
}

export enum InstitutionType {
    SCHOOL = "school",
    COLLEGE = "college",
    PARENT = "parent",
}

export enum JobSeekerCategory {
    SCHOOL = "school",
    COLLEGE = "college",
    TUTOR = "tutor",
}

export enum JobSeekerStatus {
    ACTIVE = "active",
    INACTIVE = "inactive",
}

export enum JobType {
    FULL_TIME = "Full-Time",
    PART_TIME = "Part-Time",
    TEMPORARY = "Temporary",
}

export enum GenderPreference {
    MALE = "Male",
    FEMALE = "Female",
    ANY = "Any",
}

export enum SchoolLevel {
    PRE_PRIMARY = "Pre-Primary",
    PRIMARY = "Primary",
    HIGH_SCHOOL = "High School",
}

export enum CollegeLevel {
    JUNIOR_COLLEGE = "Junior College",
    DEGREE_COLLEGE = "Degree College",
    BED_COLLEGE = "B.ED College",
}

export enum JobStatus {
    ACTIVE = "active",
    EXPIRED = "expired",
    INACTIVE = "inactive",
}

export enum ApplicationStatus {
    APPLIED = "applied",
    SHORTLISTED = "shortlisted",
    HIRED = "hired",
    REJECTED = "rejected",
}

export enum MessageType {
    TEXT = "text",
    IMAGE = "image",
    FILE = "file",
}

export enum TransactionType {
    CREDIT = "credit",
    DEBIT = "debit",
}

export enum TransactionStatus {
    FAILED = "failed",
    SUCCESS = "success",
    PROCESSING = "processing",
}

export enum BookmarkStatus {
    ACTIVE = "active",
    INACTIVE = "inactive",
}
export enum PackageStatus {
    ACTIVE = "active",
    INACTIVE = "inactive",
}

export enum PackageHistoryStatus {
    ACTIVE = "active",
    EXPIRED = "expired",
    FAILED = "failed",
    PROCESSING = "processing",
}

export enum PackageType {
    JOB_ACTIVE = "job_active",
    PROFILE_BOOST = "profile_boost",
    TOKEN_PURCHASE = "token_purchase"
}

export enum MessageChatStatus {
    SENT = "sent",
    DELIVERED = "delivered",
    READ = "read",
    FAILED = "failed",
    DELETED = "deleted",
}

export enum MessageChatType {
    TEXT = "text",
    IMAGE = "image",
    FILE = "file",
}

export enum ChatAndCallStatus {
    FREE = "free",
    EXIST = "exist",
    PAID = "paid",
}
