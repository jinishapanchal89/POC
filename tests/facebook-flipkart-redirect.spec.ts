import { test } from '../fixtures/fixtures';

test('redirects from Facebook to Flipkart', async ({
  facebookFlipkartRedirectPage,
  redirectData,
}) => {
  await facebookFlipkartRedirectPage.openSource(redirectData.sourceUrl);
  await facebookFlipkartRedirectPage.assertDestination(
    redirectData.destinationUrl,
    redirectData.expectedHeading,
  );
});
