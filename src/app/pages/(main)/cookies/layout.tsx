import type { Metadata } from 'next';

// Page title and description for search engines. No visual change.
export const metadata: Metadata = {
    title: 'Cookie Policy | Crashify',
    description:
        'The cookies used on www.crashify.com.au.',
    alternates: { canonical: '/pages/cookies' },
    openGraph: {
        title: 'Cookie Policy | Crashify',
        description:
            'The cookies used on www.crashify.com.au.',
        url: '/pages/cookies',
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
