import type { Metadata } from 'next';

// Page title and description for search engines. No visual change.
export const metadata: Metadata = {
    title: 'Motor Assessing Services | Desktop and Onsite, Australia-wide | Crashify',
    description:
        'Desktop assessments, onsite inspections, total loss, third party fair and reasonable, rectification and post-repair inspections. Australia-wide.',
    alternates: { canonical: '/pages/services' },
    openGraph: {
        title: 'Motor Assessing Services | Desktop and Onsite, Australia-wide | Crashify',
        description:
            'Desktop assessments, onsite inspections, total loss, third party fair and reasonable, rectification and post-repair inspections. Australia-wide.',
        url: '/pages/services',
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
