## 1. Add redirect test support

- [x] 1.1 Add JSON test data for the Facebook source URL, Flipkart destination URL, and expected destination heading.
- [x] 1.2 Extend the custom fixtures with validated redirect data and deterministic route mocks; have the mocked source navigate to the destination with JavaScript.
- [x] 1.3 Add a page object for opening the source and validating the final URL and destination heading.

## 2. Add and verify the scenario

- [x] 2.1 Add one successful Playwright test using the redirect fixture and page object.
- [x] 2.2 Run the targeted Chromium test with `rtk playwright test tests/facebook-flipkart-redirect.spec.ts --project=chromium`.
- [x] 2.3 Run `rtk openspec validate facebook-flipkart-client-redirect --type change --strict`.
