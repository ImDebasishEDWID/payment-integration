import Joi from "joi";
import { JobSeekerCategory } from "../utils/enum.utils";

export default class CommonValidator {
    public static instance: CommonValidator = new CommonValidator();
    private constructor() {}

    public idSchema = Joi.object({
        id: Joi.string().trim().hex().length(24).required().messages({
            "string.base": `"id" should be a type of 'text'`,
            "string.hex": `"id" must be a valid hexadecimal string`,
            "string.length": `"id" must be {#limit} characters long`,
            "any.required": `"id" is a required field`,
        }),
    });

    public paginationSchema = Joi.object({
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

    public getRecentCandidatesSchema = Joi.object({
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
        category: Joi.string()
            .trim()
            .valid(...Object.values(JobSeekerCategory))
            .optional()
            .messages({
                "string.base": `"category" should be a type of 'text'`,
                "any.required": `"category" is a required field`,
            }),
    }).unknown(true);

    // public getDashboardDataSchema = Joi.object({
    //     lat: Joi.number().messages({
    //         "number.base": `"lat" should be a type of 'number'`,
    //     }),
    //     lng: Joi.number().messages({
    //         "number.base": `"lng" should be a type of 'number'`,
    //     }),
    // }).unknown(true);

    public getSubjectDataSchema = Joi.object({
        category: Joi.string()
            .trim()
            .valid(...Object.values(JobSeekerCategory))
            .required()
            .messages({
                "string.base": `"category" should be a type of 'text'`,
                "any.required": `"category" is a required field`,
            }),
        institutionType: Joi.string().trim().optional().messages({
            "string.base": `"institutionType" should be a type of 'text'`,
        }),
        subject: Joi.string().trim().optional().messages({
            "string.base": `"institutionType" should be a type of 'text'`,
        }),
    }).unknown(true);

    public dateRangeSchema = Joi.object({
        startDate: Joi.date().required().messages({
            "date.base": `"startDate" should be a type of 'date'`,
        }),
        endDate: Joi.date().min(Joi.ref("startDate")).required().messages({
            "date.base": `"endDate" should be a type of 'date'`,
            "date.min": `"endDate" must be greater than or equal to "startDate"`,
        }),
    }).unknown(true);
}
