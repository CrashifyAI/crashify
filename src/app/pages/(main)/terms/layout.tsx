import type { Metadata } from 'next';

// Page title and description for search engines. No visual change.
export const metadata: Metadata = {
    title: "Terms and Conditions | Crashify",
    description:
        "Terms and conditions for Crashify's motor vehicle assessing services.",
    alternates: { canonical: '/pages/terms' },
    openGraph: {
        title: "Terms and Conditions | Crashify",
        description:
            "Terms and conditions for Crashify's motor vehicle assessing services.",
        url: '/pages/terms',
        images: [
            {
                url: '/opengraph-image.png',
                width: 1200,
                height: 630,
                alt: 'Crashify logo',
            },
        ],
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
