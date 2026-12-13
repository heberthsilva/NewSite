import { createMiddleware } from 'next-intl/middleware'
import { locales, defaultLocale } from './i18n'

const middleware = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always'
})

describe('Middleware', () => {
  it('should redirect root to default locale', () => {
    const request = new Request('https://heberthsilva.com/')
    const response = middleware(request)
    
    expect(response.status).toBe(307)
    expect(response.headers.get('location')).toBe('/pt/')
  })

  it('should allow valid locale paths', () => {
    const request = new Request('https://heberthsilva.com/pt/about')
    const response = middleware(request)
    
    expect(response.status).toBe(200)
  })

  it('should redirect invalid locale to default', () => {
    const request = new Request('https://heberthsilva.com/fr/about')
    const response = middleware(request)
    
    expect(response.status).toBe(307)
    expect(response.headers.get('location')).toBe('/pt/about')
  })
})