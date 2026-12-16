import type { Metadata } from 'next';
import ContactForm from '@/components/ui/ContactForm';
import { site } from '@/lib/site';

export const metadata: Metadata = {
	title: 'Contact',
	description: 'Tell us what you are thinking. Start a project with Eunyu Studio.',
	alternates: { canonical: '/contact' },
};

export default async function ContactPage({
	searchParams,
}: {
	searchParams: Promise<{ sent?: string }>;
}) {
	const { sent } = await searchParams;

	return (
		<section className="container py-20 md:py-32">
			<p className="eyebrow reveal">Start a project</p>
			<h1 className="reveal mt-8 max-w-3xl text-4xl font-medium leading-[0.95] tracking-[-0.03em] sm:text-6xl sm:leading-[0.92] sm:tracking-tighter md:text-8xl">
				Tell us what you&apos;re thinking.
			</h1>

			{sent === 'true' ? (
				<p className="mt-12 max-w-2xl border-t border-[#332c22] pt-6 text-lg leading-8 text-[#a89a86] sm:mt-20" role="status">
					Thank you — your enquiry is on its way. We usually reply within two working days.
				</p>
			) : (
				<>
					{sent === 'false' && (
						<p className="mt-12 max-w-2xl text-lg leading-8 text-[#c1734a]" role="alert">
							Sorry, your enquiry could not be sent. Please email us directly.
						</p>
					)}
					<ContactForm className="mt-12 max-w-2xl sm:mt-20" />
					<p className="mt-6 max-w-2xl text-[#a89a86]">
						Or email us at{' '}
						<a className="underline underline-offset-4 hover:text-[#c1734a]" href={`mailto:${site.email}`}>{site.email}</a>
					</p>
				</>
			)}
		</section>
	);
}
