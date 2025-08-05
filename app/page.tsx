import AcmeLogo from '@/app/ui/acme-logo';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import styles from '@/app/ui/home.module.css';
import { lusitana } from '@/app/ui/fonts';
import Image from 'next/image';

export default function Page() {
    return (
        <main className="flex min-h-screen flex-col p-6 bg-white">
            {/* Header / Logo Section */}
            <div className="mb-8 flex items-center justify-start bg-blue-500 p-4 rounded-lg">
                <AcmeLogo />
            </div>

            {/* Main Content */}
            <div className="flex flex-col-reverse md:flex-row items-center gap-8">
                {/* Text Content */}
                <div className="flex flex-col justify-center gap-6 rounded-lg bg-gray-50 p-6 md:p-10 md:w-1/2 shadow-md">
                    <div className={styles.shape} />
                    <p className={`${lusitana.className} text-gray-800 text-lg`}>
                        <strong className="text-gray-900">Welcome to Acme.</strong> This is the example for the{' '}
                        <a
                            href="https://nextjs.org/learn/"
                            className="text-blue-600 underline hover:text-blue-800"
                        >
                            Next.js Learn Course
                        </a>
                        , brought to you by Vercel.
                    </p>
                    <Link
                        href="/login"
                        className="inline-flex items-center gap-3 self-start rounded-md bg-blue-600 px-6 py-3 text-white text-sm md:text-base font-medium hover:bg-blue-500 transition"
                    >
                        <span>Log in</span>
                        <ArrowRightIcon className="w-5 h-5 md:w-6 md:h-6" />
                    </Link>
                </div>

                {/* Hero Image */}
                <div className="flex items-center justify-center md:w-1/2">
                    <Image
                        src="/hero-desktop.png"
                        width={1000}
                        height={760}
                        className="hidden md:block"
                        alt="Screenshots of the dashboard project showing desktop version"
                    />
                    <Image
                        src="/hero-mobile.png"
                        width={560}
                        height={620}
                        className="block md:hidden"
                        alt="Screenshot of the dashboard project showing mobile version"
                    />
                </div>
            </div>
        </main>
    );
}
