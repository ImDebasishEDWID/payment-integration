export type MethodResponseType<T> = {
    status: boolean;
    message?: string;
    data?: T;
};
