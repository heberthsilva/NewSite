'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from '@/components/providers/ThemeProvider';
import { useTranslations, useLocale } from 'next-intl';
import { Menu, X, Sun, Moon, Monitor, Globe, ChevronDown } from 'lucide-react';
import { locales, localeNames, localeFlags } from '@/i18n';

const navigation = [
  { name: 'home', href: '/' },
  { name: 'about', href: '/about' },
  { name: 'projects', href: '/projects' },
  { name: 'skills', href: '/skills' },
  { name: 'experience', href: '/experience' },
  { name: 'contact', href: '/contact' },
  { name: 'resume', href: '/resume' },
];

export default function Header({ locale }: { locale: 'pt' | 'en' }) {
  const t = useTranslations('common.navigation');
  const currentLocale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [localeMenuOpen, setLocaleMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLocaleChange = (newLocale: 'pt' | 'en') => {
    const path = pathname.replace(`/${currentLocale}`, `/${newLocale}`);
    router.push(path);
    setLocaleMenuOpen(false);
  };

  const currentLocaleInfo = locales.find((l) => l === currentLocale) || 'pt';

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/95 border-border border-b shadow-sm backdrop-blur-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link
              href={`/${currentLocale}`}
              className="text-foreground text-xl font-bold transition-opacity hover:opacity-80"
              aria-label="Heberth Silva - Home"
            >
              HS
            </Link>

            <div className="hidden md:flex md:items-center md:gap-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={`/${currentLocale}${item.href}`}
                  className={`hover:text-primary text-sm font-medium transition-colors ${
                    pathname === `/${currentLocale}${item.href}` ||
                    (item.href === '/' && pathname === `/${currentLocale}`)
                      ? 'text-primary'
                      : 'text-muted-foreground'
                  }`}
                >
                  {t(item.name as keyof (typeof navigation)[0]['name'])}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setLocaleMenuOpen(!localeMenuOpen)}
                className="text-foreground hover:bg-accent flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                aria-label="Change language"
                aria-expanded={localeMenuOpen}
              >
                <span role="img" aria-label={localeFlags[currentLocaleInfo as 'pt' | 'en']}>
                  {localeFlags[currentLocaleInfo as 'pt' | 'en']}
                </span>
                <span className="hidden sm:inline">
                  {localeNames[currentLocaleInfo as 'pt' | 'en']}
                </span>
                <ChevronDown className="h-4 w-4" />
              </button>

              {localeMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setLocaleMenuOpen(false)}
                    aria-hidden="true"
                  />
                  <div className="bg-popover border-border absolute right-0 z-50 mt-2 w-40 rounded-lg border py-1 shadow-lg">
                    {locales.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => handleLocaleChange(loc as 'pt' | 'en')}
                        className={`flex w-full items-center gap-2 px-4 py-2 text-left text-sm transition-colors ${
                          loc === currentLocale
                            ? 'bg-primary text-primary-foreground'
                            : 'hover:bg-accent'
                        }`}
                      >
                        <span role="img" aria-label={localeFlags[loc]}>
                          {localeFlags[loc]}
                        </span>
                        {localeNames[loc]}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setThemeMenuOpen(!themeMenuOpen)}
                className="text-foreground hover:bg-accent rounded-lg p-2 transition-colors"
                aria-label="Change theme"
                aria-expanded={themeMenuOpen}
              >
                {resolvedTheme === 'dark' ? (
                  <Moon className="h-5 w-5" />
                ) : (
                  <Sun className="h-5 w-5" />
                )}
              </button>

              {themeMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setThemeMenuOpen(false)}
                    aria-hidden="true"
                  />
                  <div className="bg-popover border-border absolute right-0 z-50 mt-2 w-40 rounded-lg border py-1 shadow-lg">
                    {(['light', 'dark', 'system'] as Theme[]).map((t) => (
                      <button
                        key={t}
                        onClick={() => {
                          setTheme(t);
                          setThemeMenuOpen(false);
                        }}
                        className={`flex w-full items-center gap-2 px-4 py-2 text-left text-sm transition-colors ${
                          theme === t ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'
                        }`}
                      >
                        {t === 'light' && <Sun className="h-4 w-4" />}
                        {t === 'dark' && <Moon className="h-4 w-4" />}
                        {t === 'system' && <Monitor className="h-4 w-4" />}
                        {t.charAt(0).toUpperCase() + t.slice(1)}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-foreground hover:bg-accent rounded-lg p-2 transition-colors md:hidden"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
            mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="border-border space-y-2 border-t py-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={`/${currentLocale}${item.href}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`block rounded-lg px-4 py-2 text-base font-medium transition-colors ${
                  pathname === `/${currentLocale}${item.href}` ||
                  (item.href === '/' && pathname === `/${currentLocale}`)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                }`}
              >
                {t(item.name as keyof (typeof navigation)[0]['name'])}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}

type Theme = 'light' | 'dark' | 'system';
