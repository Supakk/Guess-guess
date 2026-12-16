import { NextResponse } from 'next/server';
import { z } from 'zod';
import { site } from '@/lib/site';

const enquirySchema = z.object({
	name: z.string().trim().min(1),
	email: z.email(),
	message: z.string().trim().min(1),
});

// Without a verified domain, Resend only delivers to the address that owns the account,
// so RESEND_API_KEY must come from an account registered with `site.email`.
async function deliver({ name, email, message }: z.infer<typeof enquirySchema>) {
	const key = process.env.RESEND_API_KEY;
	if (!key) {
		console.error('RESEND_API_KEY is not set; enquiry not delivered');
		return false;
	}

	try {
		const response = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
			body: JSON.stringify({
				from: `${site.name} <onboarding@resend.dev>`,
				to: [site.email],
				reply_to: email,
				subject: `New enquiry from ${name}`,
				text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
			}),
		});
		if (!response.ok) console.error('Resend rejected the enquiry', response.status, await response.text());
		return response.ok;
	} catch (error) {
		console.error('Could not reach Resend', error);
		return false;
	}
}

export async function POST(request: Request) {
	const formData = await request.formData();
	const parsed = enquirySchema.safeParse({
		name: formData.get('name'),
		email: formData.get('email'),
		message: formData.get('message'),
	});

	if (!parsed.success) {
		return new NextResponse('Missing or invalid fields', { status: 400 });
	}

	const sent = await deliver(parsed.data);

	return NextResponse.redirect(new URL(`/contact?sent=${sent}`, request.url), 303);
}
