'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Button from './Button';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { siteConfig } from '@/config/site';

const StaggeredMenu = dynamic(() => import('./StaggeredMenu'), { ssr: false });
const CardNav = dynamic(() => import('./CardNav'), { ssr: false });
import type { CardNavItem } from './CardNav';

export default function Header() {
    const locale = useLocale();
    const t = useTranslations('Nav');
    const pathname = usePathname();
    const [showCardNav, setShowCardNav] = useState(false);

    // Check if we're on a page with green hero (Contact, About, Services, Work listing)
    // Exclude individual case study pages (/work/[id])
    const isGreenHeroPage = pathname?.includes('/contact') ||
        pathname?.includes('/about') ||
        pathname?.includes('/services') ||
        pathname?.includes('/blog') ||
        (pathname?.includes('/work') && !pathname?.match(/\/work\/[^/]+$/));

    useEffect(() => {
        const handleScroll = () => {
            setShowCardNav(window.scrollY > 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { label: t('about'), href: `/${locale}/about` },
        { label: t('services'), href: `/${locale}/services` },
        { label: t('work'), href: `/${locale}/work` },
        { label: t('blog'), href: `/${locale}/blog` },
    ];

    const cardNavItems: CardNavItem[] = [
        {
            label: 'Company',
            bgColor: '#3A5A40',
            textColor: '#ffffff',
            links: [
                { label: 'About', href: `/${locale}/about`, ariaLabel: 'About Us' },
                { label: 'Contact', href: `/${locale}/contact`, ariaLabel: 'Contact' }
            ]
        },
        {
            label: 'Services',
            bgColor: '#E3E3DC',
            textColor: '#1A1A1A',
            links: [
                { label: 'Development', href: `/${locale}/services`, ariaLabel: 'Development Services' },
                { label: 'Design', href: `/${locale}/services`, ariaLabel: 'Design Services' }
            ]
        },
        {
            label: 'Work',
            bgColor: '#1A1A1A',
            textColor: '#ffffff',
            links: [
                { label: 'Projects', href: `/${locale}/work`, ariaLabel: 'Recent Projects' },
                { label: 'Case Studies', href: `/${locale}/work`, ariaLabel: 'Case Studies' }
            ]
        }
    ];

    return (
        <>
            {/* Decorative layered wave shape */}
            <svg
                className="absolute top-0 left-0 w-full h-auto z-40 pointer-events-none"
                viewBox="0 0 900 150"
                preserveAspectRatio="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ minHeight: '150px' }}
            >
                <path d="M0 45L21.5 46.8C43 48.575 86 52.175 128.8 53.25C171.7 54.325 214.3 53.025 257.2 53.625C300 54.325 343 57.175 385.8 55.2C428.7 53.25 471.3 46.5 514.2 46.425C557 46.35 600 53.025 642.8 55.625C685.7 58.325 728.3 57.175 771.2 54.55C814 51.925 857 47.825 878.5 45.8L900 43.75L900 0L878.5 0C857 0 814 0 771.2 0C728.3 0 685.7 0 642.8 0C600 0 557 0 514.2 0C471.3 0 428.7 0 385.8 0C343 0 300 0 257.2 0C214.3 0 171.7 0 128.8 0C86 0 43 0 21.5 0L0 0Z" fill="#D4D4CC" opacity="0.8"></path>
                <path d="M0 36.25L21.5 36.5C43 36.75 86 37.25 128.8 39.3C171.7 41.325 214.3 44.925 257.2 47L300 49 343 49.5 385.8 47.05C428.7 44.575 471.3 39.175 514.2 37C557 34.825 600 35.925 642.8 36C685.7 36.075 728.3 35.175 771.2 34.45C814 33.75 857 33.25 878.5 33L900 32.75L900 0L878.5 0C857 0 814 0 771.2 0C728.3 0 685.7 0 642.8 0C600 0 557 0 514.2 0C471.3 0 428.7 0 385.8 0C343 0 300 0 257.2 0C214.3 0 171.7 0 128.8 0C86 0 43 0 21.5 0L0 0Z" fill="#DDD9D3" opacity="0.85"></path>
                <path d="M0 35.25L21.5 33.3C43 31.325 86 27.425 128.8 26.75C171.7 26.075 214.3 28.675 257.2 28.825C300 29 343 26.75 385.8 26.575C428.7 26.425 471.3 28.325 514.2 30.425C557 32.5 600 34.75 642.8 35.075C685.7 35.425 728.3 33.825 771.2 32.2C814 30.575 857 28.925 878.5 28.075L900 27.25L900 0L878.5 0C857 0 814 0 771.2 0C728.3 0 685.7 0 642.8 0C600 0 557 0 514.2 0C471.3 0 428.7 0 385.8 0C343 0 300 0 257.2 0C214.3 0 171.7 0 128.8 0C86 0 43 0 21.5 0L0 0Z" fill="#E3E3DC" opacity="0.9"></path>
                <path d="M0 21L21.5 21.7C43 22.425 86 23.825 128.8 24.3C171.7 24.75 214.3 24.25 257.2 24.125C300 24 343 24.25 385.8 25.125C428.7 26 471.3 27.5 514.2 26.375C557 25.25 600 21.5 642.8 19.375C685.7 17.25 728.3 16.75 771.2 17.8C814 18.825 857 21.425 878.5 22.7L900 24L900 0L878.5 0C857 0 814 0 771.2 0C728.3 0 685.7 0 642.8 0C600 0 557 0 514.2 0C471.3 0 428.7 0 385.8 0C343 0 300 0 257.2 0C214.3 0 171.7 0 128.8 0C86 0 43 0 21.5 0L0 0Z" fill="#E8E8E0" opacity="0.95"></path>
            </svg>

            <AnimatePresence>
                {!showCardNav && (
                    <motion.header
                        key="default-header"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="absolute top-0 left-0 w-full z-50 pt-3 px-6 block"
                    >
                        <div className="hidden md:grid max-w-[1300px] mx-auto grid-cols-3 items-center">
                            {/* Left: Navigation */}
                            <nav className="flex items-center gap-12 justify-start">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        className={`font-semibold text-xs tracking-widest uppercase transition-colors ${isGreenHeroPage
                                            ? 'text-white hover:text-white/70'
                                            : 'text-[var(--color-text-main)] hover:text-[var(--color-primary)]'
                                            }`}
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </nav>

                            {/* Center: Logo */}
                            <div className="flex justify-center">
                                <Link
                                    href={`/${locale}`}
                                    className={`text-3xl font-black tracking-tighter mt-8 ${isGreenHeroPage ? 'text-white' : 'text-[var(--color-primary)]'
                                        }`}
                                >
                                    -WeReact-
                                </Link>
                            </div>

                            {/* Right: CTA (Desktop) */}
                            <div className="justify-end hidden md:flex">
                                <Link href={`/${locale}/contact`}>
                                    <Button
                                        variant="primary"
                                        className={`px-8 py-3 text-xs font-bold uppercase tracking-widest rounded-none shadow-none ${isGreenHeroPage ? '!bg-[var(--color-background-main)] !text-[var(--color-primary)] hover:!bg-[var(--color-background-main)]/90' : ''
                                            }`}
                                    >
                                        {t('startProject')}
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        {/* Mobile Header Layout */}
                        <div className="md:hidden w-full flex justify-between items-center h-full mt-2">
                            {/* Left: Logo */}
                            <Link href={`/${locale}`} className={`text-2xl font-black tracking-tighter z-50 relative pointer-events-auto leading-none flex items-center ${isGreenHeroPage ? 'text-white' : 'text-[var(--color-primary)]'
                                }`}>
                                -WeReact-
                            </Link>

                            {/* Right: Menu */}
                            <div className="relative h-10 w-10 flex items-center justify-center mr-2">
                                <StaggeredMenu
                                    items={[
                                        { label: t('home'), ariaLabel: t('home'), link: `/${locale}/` },
                                        { label: t('about'), ariaLabel: t('about'), link: `/${locale}/about` },
                                        { label: t('services'), ariaLabel: t('services'), link: `/${locale}/services` },
                                        { label: t('work'), ariaLabel: t('work'), link: `/${locale}/work` },
                                        { label: t('blog'), ariaLabel: t('blog'), link: `/${locale}/blog` },
                                        { label: t('contact'), ariaLabel: t('contact'), link: `/${locale}/contact` }
                                    ]}
                                    socialItems={[
                                        { label: 'Facebook', link: siteConfig.business.facebook },
                                        { label: 'Instagram', link: siteConfig.business.sameAs[0] },
                                        { label: 'Twitter', link: siteConfig.business.sameAs[1] }
                                    ]}
                                    className="mobile-menu-override"
                                    staticPosition={true}
                                    menuButtonColor={isGreenHeroPage ? '#ffffff' : '#3A5A40'}
                                />
                            </div>
                        </div>
                    </motion.header>
                )}
            </AnimatePresence>

            {/* Scroll Reveal Card Nav */}
            <AnimatePresence>
                {showCardNav && (
                    <motion.div
                        key="card-nav-wrapper"
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -100, opacity: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="fixed top-0 left-0 w-full z-[100] flex justify-center pointer-events-none"
                    >
                        <div className="pointer-events-auto w-full flex justify-center">
                            <CardNav
                                logo=""
                                items={cardNavItems}
                                baseColor="#ffffff"
                                menuColor="#1A1A1A"
                                buttonBgColor="#3A5A40"
                                buttonTextColor="#ffffff"
                                className="!relative !top-4 !left-auto !translate-x-0"
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
