import { json, type RequestEvent } from '@sveltejs/kit';
import { db } from '$lib/server/db/index.js';
import { users, verificationTokens } from '$lib/server/db/schema.js';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import { sendVerificationEmail } from '$lib/server/email.js';

export const POST = async ({ request }: RequestEvent) => {
	try {
		const { name, email, password } = await request.json();

		// Validation
		if (!email || !password) {
			return json({ error: 'Email and password are required' }, { status: 400 });
		}

		if (password.length < 8) {
			return json({ error: 'Password must be at least 8 characters' }, { status: 400 });
		}

		// Check if user already exists
		const existingUser = await db.query.users.findFirst({
			where: eq(users.email, email)
		});

		if (existingUser) {
			return json({ error: 'User with this email already exists' }, { status: 400 });
		}

		// Hash password
		const hashedPassword = await bcrypt.hash(password, 12);

		// Create user (emailVerified is null, meaning not verified)
		const [newUser] = await db
			.insert(users)
			.values({
				name: name || null,
				email,
				password: hashedPassword,
				emailVerified: null
			})
			.returning({
				id: users.id,
				email: users.email,
				name: users.name
			});

		// Create verification token
		const token = crypto.randomUUID();
		const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

		await db.insert(verificationTokens).values({
			identifier: email,
			token,
			expires
		});

		// Send verification email
		try {
			await sendVerificationEmail(email, token);
		} catch (emailError) {
			console.error('Failed to send verification email:', emailError);
			// Don't fail registration if email fails, user can request new verification
		}

		return json(
			{ 
				user: newUser, 
				message: 'Account created successfully! Please check your email to verify your account.' 
			}, 
			{ status: 201 }
		);
	} catch (error) {
		console.error('Registration error:', error);
		return json({ error: 'Internal server error' }, { status: 500 });
	}
};