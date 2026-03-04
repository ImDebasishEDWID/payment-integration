import Joi from "joi";
import { PaymentMethod, PaymentStatus } from "../utils/enum.utils";

export default class TransactionValidator {
    public static instance: TransactionValidator = new TransactionValidator();
    private constructor() {}

    public paymentHistorySchema = Joi.object({
        status: Joi.string()
            .trim()
            .valid(...Object.values(PaymentStatus))
            .messages({
                "string.base": `"status" should be a type of 'text'`,
                "any.only": `"status" must be one of ${Object.values(PaymentStatus).join(", ")}`,
            }),
        page: Joi.number().integer().min(1).default(1).messages({
            "number.base": `"page" should be a type of 'number'`,
            "number.integer": `"page" must be an integer`,
            "number.min": `"page" must be at least {#limit}`,
        }),
        limit: Joi.number().integer().min(1).max(100).default(10).messages({
            "number.base": `"limit" should be a type of 'number'`,
            "number.integer": `"limit" must be an integer`,
            "number.min": `"limit" must be at least {#limit}`,
            "number.max": `"limit" must be less than or equal to {#limit}`,
        }),
    }).unknown(true);

    public buyProfileBoostPackageSchema = Joi.object({
        packageId: Joi.string().hex().length(24).required().messages({
            "any.required": `"packageId" is required`,
            "string.base": `"packageId" should be a type of 'text'`,
            "string.length": `"packageId" length must be {#limit}`,
        }),
        paymentMethod: Joi.string()
            .trim()
            .valid(...Object.values(PaymentMethod))
            .required()
            .messages({
                "string.base": `"paymentChannel" should be a type of 'text'`,
                "any.only": `"paymentChannel" must be one of ${Object.values(PaymentMethod).join(", ")}`,
            }),
        cardNumber: Joi.string().length(16).trim().messages({
            "any.required": `"cardNumber" is required`,
            "string.base": `"cardNumber" should be a type of 'text'`,
            "string.length": `"cardNumber" length must be {#limit}`,
        }),
        cardExpiryMonth: Joi.string().length(2).trim().messages({
            "any.required": `"cardExpiryMonth" is required`,
            "string.base": `"cardExpiryMonth" should be a type of 'text'`,
            "string.length": `"cardExpiryMonth" length must be {#limit}`,
        }),
        cardExpiryYear: Joi.string().length(2).trim().messages({
            "any.required": `"cardExpiryYear" is required`,
            "string.base": `"cardExpiryYear" should be a type of 'text'`,
            "string.length": `"cardExpiryYear" length must be {#limit}`,
        }),
        cardCvv: Joi.string().length(3).trim().messages({
            "any.required": `"cardCvv" is required`,
            "string.base": `"cardCvv" should be a type of 'text'`,
            "string.length": `"cardCvv" length must be {#limit}`,
        }),
    });
    public buyTokenPackageSchema = Joi.object({
        packageId: Joi.string().hex().length(24).required().messages({
            "any.required": `"packageId" is required`,
            "string.base": `"packageId" should be a type of 'text'`,
            "string.length": `"packageId" length must be {#limit}`,
        }),
        paymentMethod: Joi.string()
            .trim()
            .valid(...Object.values(PaymentMethod))
            .required()
            .messages({
                "string.base": `"paymentChannel" should be a type of 'text'`,
                "any.only": `"paymentChannel" must be one of ${Object.values(PaymentMethod).join(", ")}`,
            }),
        cardNumber: Joi.string().length(16).trim().messages({
            "any.required": `"cardNumber" is required`,
            "string.base": `"cardNumber" should be a type of 'text'`,
            "string.length": `"cardNumber" length must be {#limit}`,
        }),
        cardExpiryMonth: Joi.string().length(2).trim().messages({
            "any.required": `"cardExpiryMonth" is required`,
            "string.base": `"cardExpiryMonth" should be a type of 'text'`,
            "string.length": `"cardExpiryMonth" length must be {#limit}`,
        }),
        cardExpiryYear: Joi.string().length(2).trim().messages({
            "any.required": `"cardExpiryYear" is required`,
            "string.base": `"cardExpiryYear" should be a type of 'text'`,
            "string.length": `"cardExpiryYear" length must be {#limit}`,
        }),
        cardCvv: Joi.string().length(3).trim().messages({
            "any.required": `"cardCvv" is required`,
            "string.base": `"cardCvv" should be a type of 'text'`,
            "string.length": `"cardCvv" length must be {#limit}`,
        }),
    });

    public buyJobActivePackageSchema = Joi.object({
        packageId: Joi.string().hex().length(24).required().messages({
            "any.required": `"packageId" is required`,
            "string.base": `"packageId" should be a type of 'text'`,
            "string.length": `"packageId" length must be {#limit}`,
        }),
        jobActiveId: Joi.string().hex().length(24).required().messages({
            "any.required": `"jobActiveId" is required`,
            "string.base": `"jobActiveId" should be a type of 'text'`,
        }),
        paymentMethod: Joi.string()
            .trim()
            .valid(...Object.values(PaymentMethod))
            .required()
            .messages({
                "string.base": `"paymentChannel" should be a type of 'text'`,
                "any.only": `"paymentChannel" must be one of ${Object.values(PaymentMethod).join(", ")}`,
            }),
        cardNumber: Joi.string().length(16).trim().messages({
            "any.required": `"cardNumber" is required`,
            "string.base": `"cardNumber" should be a type of 'text'`,
            "string.length": `"cardNumber" length must be {#limit}`,
        }),
        cardExpiryMonth: Joi.string().length(2).trim().messages({
            "any.required": `"cardExpiryMonth" is required`,
            "string.base": `"cardExpiryMonth" should be a type of 'text'`,
            "string.length": `"cardExpiryMonth" length must be {#limit}`,
        }),
        cardExpiryYear: Joi.string().length(2).trim().messages({
            "any.required": `"cardExpiryYear" is required`,
            "string.base": `"cardExpiryYear" should be a type of 'text'`,
            "string.length": `"cardExpiryYear" length must be {#limit}`,
        }),
        cardCvv: Joi.string().length(3).trim().messages({
            "any.required": `"cardCvv" is required`,
            "string.base": `"cardCvv" should be a type of 'text'`,
            "string.length": `"cardCvv" length must be {#limit}`,
        }),
    });

    public buyTokensSchema = Joi.object({
        amount: Joi.number().required().messages({
            "any.required": `"amount" is required`,
            "number.base": `"amount" should be a type of 'number'`,
        }),
        paymentMethod: Joi.string()
            .trim()
            .valid(...Object.values(PaymentMethod))
            .required()
            .messages({
                "string.base": `"paymentChannel" should be a type of 'text'`,
                "any.only": `"paymentChannel" must be one of ${Object.values(PaymentMethod).join(", ")}`,
            }),
        cardNumber: Joi.string().length(16).trim().messages({
            "any.required": `"cardNumber" is required`,
            "string.base": `"cardNumber" should be a type of 'text'`,
            "string.length": `"cardNumber" length must be {#limit}`,
        }),
        cardExpiryMonth: Joi.string().length(2).trim().messages({
            "any.required": `"cardExpiryMonth" is required`,
            "string.base": `"cardExpiryMonth" should be a type of 'text'`,
            "string.length": `"cardExpiryMonth" length must be {#limit}`,
        }),
        cardExpiryYear: Joi.string().length(2).trim().messages({
            "any.required": `"cardExpiryYear" is required`,
            "string.base": `"cardExpiryYear" should be a type of 'text'`,
            "string.length": `"cardExpiryYear" length must be {#limit}`,
        }),
        cardCvv: Joi.string().length(3).trim().messages({
            "any.required": `"cardCvv" is required`,
            "string.base": `"cardCvv" should be a type of 'text'`,
            "string.length": `"cardCvv" length must be {#limit}`,
        }),
    });
}
