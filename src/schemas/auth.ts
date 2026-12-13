import * as z from "zod";

export const registerSchema = z.object({
	first_name: z.string().max(225),
	last_name: z.string().max(225),
	email: z.email().max(225),
	password: z.string().max(225),
	
});

export const loginSchema = z.object({
	email: z.email().max(225),
	password: z.string().max(225),
	
});

export const forgotPasswordSchema = z.object({
	password: z.email().max(225),
	passwordConfirmation: z.string().max(225),
}).refine(
	({password, passwordConfirmation}) => (
		password === passwordConfirmation
	),
	{
		error: 'password not matching',
		path: ['passwordConfirmation']
	}
);

export const resetPasswordSchema = z.object({
	token: z.string().max(225),
	password: z.email().max(225),
	newPassword: z.string().max(225),
});