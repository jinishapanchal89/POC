import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test as base } from '@playwright/test';
import { GoogleSearchPage } from '../pages/google-search.page';

export interface GoogleAmazonSearchData {
  googleUrl: string;
  query: string;
  expectedAmazonDomains: string[];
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

const parsedData: unknown = JSON.parse(
  readFileSync(resolve(__dirname, '..', 'testdata', 'google-amazon-search.json'), 'utf8'),
);

if (!isGoogleAmazonSearchData(parsedData)) {
  throw new Error('Invalid test data in testdata/google-amazon-search.json.');
}

export const test = base.extend<{
  googleSearchPage: GoogleSearchPage;
  searchData: GoogleAmazonSearchData;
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
  searchData: async ({}, use) => {
    await use(parsedData);
  },
});

export { expect };
