import type { Metadata } from 'next';

// Page title and description for search engines. No visual change.
export const metadata: Metadata = {
    title: 'About Crashify | Independent Motor Vehicle Assessors',
    description:
        'Crashify Pty Ltd is an independent motor vehicle assessing business working for insurers, claims managers, fleet operators and assessing firms.',
    alternates: { canonical: '/pages/about' },
    openGraph: {
        title: 'About Crashify | Independent Motor Vehicle Assessors',
        description:
            'Crashify Pty Ltd is an independent motor vehicle assessing business working for insurers, claims managers, fleet operators and assessing firms.',
        url: '/pages/about',
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
