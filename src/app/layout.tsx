import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
// import Footer from '@/app/components/Footer';
// import Header from './components/Header';
// import ChatBot from './components/ChatBot';
import Script from 'next/script';

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Crashify Pty Ltd',
    description:
        'Independent motor vehicle assessing for insurers, claims managers, fleet operators and assessing firms. Desktop assessments and onsite inspections, Australia-wide.',
    url: 'https://www.crashify.com.au',
    logo: 'https://www.crashify.com.au/logocrash.png',
    image: 'https://www.crashify.com.au/logocrash.png',
    telephone: '+61 1300 655 106',
    email: 'info@crashify.com.au',
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'Level 1, 63-73 Ann Street',
        addressLocality: 'Surry Hills',
        addressRegion: 'NSW',
        postalCode: '2010',
        addressCountry: 'AU',
    },
    areaServed: { '@type': 'Country', name: 'Australia' },
    openingHoursSpecification: [
        {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '07:00',
            closes: '18:00',
        },
        {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Saturday',
            opens: '07:00',
            closes: '15:00',
        },
    ],
    sameAs: [
        'https://www.linkedin.com/company/crashify/',
        'https://x.com/crashifyau',
        'https://www.youtube.com/@CrashifyPtyLtd',
    ],
};

export const metadata: Metadata = {
    title: 'Crashify | Independent Motor Vehicle Assessing | Reports in 48 Hours',
    description:
        'Independent motor vehicle assessments for insurers, claims managers and fleets. Desktop and onsite, Australia-wide. Reports within 48 hours, T&Cs apply.',
    keywords: [
        'motor vehicle assessor',
        'motor assessing',
        'desktop assessment',
        'onsite inspection',
        'total loss assessment',
        'Crashify',
        'vehicle assessments',
        'insurers',
        'fleets',
        'Australia',
    ],
    openGraph: {
        title: 'Crashify | Independent Motor Vehicle Assessing (48-hour reports)',
        description:
            'Independent motor vehicle assessments for insurers, claims managers and fleets. Desktop and onsite, Australia-wide. Reports within 48 hours, T&Cs apply.',
        url: 'https://www.crashify.com.au',
        siteName: 'Crashify',
        images: [
            {
                url: '/og-image.png',
                width: 1200,
                height: 630,
            },
        ],
        locale: 'en_AU',
        type: 'website',
    },
    robots: { index: true, follow: true },
    metadataBase: new URL('https://www.crashify.com.au'),
    alternates: {
        canonical: 'https://www.crashify.com.au',
    },
    // Site ownership checks for Google Search Console and Bing Webmaster
    // Tools. Not visible on the page.
    verification: {
        google: 'yvNPF-gir5dZ2S2edsvsFL-neI0_V1RbwlsoLS91MXQ',
        other: { 'msvalidate.01': 'CA9C83FA837D0AAAEBDD416344018302' },
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en-AU">
            <head>
                <Script
                    id="ld-org"
                    type="application/ld+json"
                    strategy="afterInteractive"
                >
                    {JSON.stringify(orgSchema)}
                </Script>
            </head>
            <body
                className={`${geistSans.variable} ${geistMono.variable} 
            antialiased min-h-screen flex flex-col bg-white`}
            >
                {children}
            </body>
        </html>
    );
}
