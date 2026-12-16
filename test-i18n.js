const { getRequestConfig } = require('next-intl/server');
const { notFound } = require('next/navigation');

const locales = ['pt', 'en'];

const requestConfig = getRequestConfig(async ({ locale }) => {
  console.log('getRequestConfig called with locale:', locale);
  if (!locales.includes(locale)) {
    notFound();
  }
  const messages = (await import(`./messages/${locale}.json`)).default;
  console.log('Messages loaded for:', locale, Object.keys(messages));
  return { messages };
});

module.exports = requestConfig;
module.exports.locales = locales;
module.exports.defaultLocale = 'pt';

console.log('Module exported:', typeof module.exports);
