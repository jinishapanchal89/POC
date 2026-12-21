import { expect, test } from '../fixtures/fixtures';

test('search Google for Amazon and open the first mocked result', async ({
  googleSearchPage,
  searchData,
}) => {
  await googleSearchPage.open(searchData.googleUrl);
  await googleSearchPage.search(searchData.query);

  const destinationPage = await googleSearchPage.clickFirstResult();
  await destinationPage.waitForLoadState('domcontentloaded');

  const hostname = new URL(destinationPage.url()).hostname.toLowerCase();
  const isAmazonDomain = searchData.expectedAmazonDomains.some(
    (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
  );

  expect(isAmazonDomain, `Expected an Amazon domain, got ${hostname}`).toBe(true);
  await expect(destinationPage).toHaveTitle(/Amazon/i);
});
