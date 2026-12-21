import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, Page, test as base } from '@playwright/test';
import { GoogleSearchPage } from '../pages/google-search.page';
import { RedirectPage } from '../pages/redirect.page';

export interface GoogleAmazonSearchData {
  googleUrl: string;
  query: string;
  expectedAmazonDomains: string[];
}

export interface FacebookFlipkartRedirectData {
  sourceUrl: string;
  destinationUrl: string;
  expectedHeading: string;
}

function isGoogleAmazonSearchData(value: unknown): value is GoogleAmazonSearchData {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const data = value as Record<string, unknown>;
  return (
    typeof data.googleUrl === 'string' &&
    typeof data.query === 'string' &&
    Array.isArray(data.expectedAmazonDomains) &&
    data.expectedAmazonDomains.length > 0 &&
    data.expectedAmazonDomains.every(
      (domain: unknown) => typeof domain === 'string' && domain.length > 0,
    )
  );
}

function isHttpUrl(value: unknown): value is string {
  if (typeof value !== 'string' || value.length === 0) {
    return false;
  }

  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function isFacebookFlipkartRedirectData(
  value: unknown,
): value is FacebookFlipkartRedirectData {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const data = value as Record<string, unknown>;
  return (
    isHttpUrl(data.sourceUrl) &&
    isHttpUrl(data.destinationUrl) &&
    typeof data.expectedHeading === 'string' &&
    data.expectedHeading.length > 0
  );
}

const parsedData: unknown = JSON.parse(
  readFileSync(resolve(__dirname, '..', 'testdata', 'google-amazon-search.json'), 'utf8'),
);

if (!isGoogleAmazonSearchData(parsedData)) {
  throw new Error('Invalid test data in testdata/google-amazon-search.json.');
}

const parsedRedirectData: unknown = JSON.parse(
  readFileSync(resolve(__dirname, '..', 'testdata', 'facebook-flipkart-redirect.json'), 'utf8'),
);

if (!isFacebookFlipkartRedirectData(parsedRedirectData)) {
  throw new Error('Invalid test data in testdata/facebook-flipkart-redirect.json.');
}

async function mockRedirectHosts(
  page: Page,
  data: FacebookFlipkartRedirectData,
): Promise<void> {
  const sourceHost = new URL(data.sourceUrl).hostname;
  const destinationHost = new URL(data.destinationUrl).hostname;

  await page.route('**/*', async (route) => {
    await route.abort();
  });

  await page.route(
    (url) => url.hostname === sourceHost,
    async (route) => {
      const destinationUrl = JSON.stringify(data.destinationUrl);
      const body = `<!doctype html><html><body><script>window.location.href = ${destinationUrl};</script></body></html>`;
      await route.fulfill({ contentType: 'text/html', body });
    },
  );

  await page.route(
    (url) => url.hostname === destinationHost,
    async (route) => {
      const body = `<!doctype html><html><body><h1>${data.expectedHeading}</h1></body></html>`;
      await route.fulfill({ contentType: 'text/html', body });
    },
  );
}

export const test = base.extend<{
  googleSearchPage: GoogleSearchPage;
  searchData: GoogleAmazonSearchData;
  facebookFlipkartRedirectPage: RedirectPage;
  redirectData: FacebookFlipkartRedirectData;
}>({
  googleSearchPage: async ({ page, searchData }, use) => {
    const googleHost = new URL(searchData.googleUrl).hostname;
    const amazonDomain = searchData.expectedAmazonDomains[0];

    await page.route((url) => url.hostname === googleHost, async (route) => {
      const requestUrl = new URL(route.request().url());
      const body =
        requestUrl.pathname === '/search'
          ? `<!doctype html><html><head><title>Google Search</title></head><body><main><a href="https://${amazonDomain}/">Amazon</a></main></body></html>`
          : '<!doctype html><html><head><title>Google</title></head><body><form action="/search"><input role="combobox" name="q" aria-label="Search"></form></body></html>';

      await route.fulfill({ contentType: 'text/html', body });
    });

    await page.route(
      (url) => url.hostname === amazonDomain || url.hostname.endsWith(`.${amazonDomain}`),
      async (route) => {
        await route.fulfill({
          contentType: 'text/html',
          body: '<!doctype html><html><head><title>Amazon</title></head><body><h1>Amazon</h1></body></html>',
        });
      },
    );

    await use(new GoogleSearchPage(page));
  },
  facebookFlipkartRedirectPage: async ({ page, redirectData }, use) => {
    await mockRedirectHosts(page, redirectData);
    await use(new RedirectPage(page));
  },
  searchData: async ({}, use) => {
    await use(parsedData);
  },
  redirectData: async ({}, use) => {
    await use(parsedRedirectData);
  },
});

export { expect };
