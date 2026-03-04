export interface PaymentInput {
    amount: number;
    currency: "INR";
    orderId: string;
    cardNumber?: string;
    cardExpiryMonth?: string;
    cardExpiryYear?: string;
    cardCvv?: string;
    customerDetails?: {
        id?: string;
        name?: string;
        email?: string;
        phone?: string;
    };
}
