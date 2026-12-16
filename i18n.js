const { notFound } = require('next/navigation');
const { getRequestConfig } = require('next-intl/server');

const locales = ['pt', 'en'];
const defaultLocale = 'pt';

const requestConfig = getRequestConfig(async ({ locale }) => {
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale)) {
    notFound();
  }

  return {
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});

module.exports = requestConfig;
module.exports.locales = locales;
module.exports.defaultLocale = defaultLocale;
