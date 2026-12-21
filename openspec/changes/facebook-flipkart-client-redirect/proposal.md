## Why

The project has no deterministic coverage for a browser that navigates from an initial URL to a different destination through client-side JavaScript. A mocked Facebook-to-Flipkart flow will verify this behavior without depending on either live site.

## What Changes

- Add one successful Playwright TypeScript test for a client-side JavaScript redirect from Facebook to Flipkart.
- Reuse the existing page-object, fixture, and JSON test-data structure.
- Verify the final Flipkart URL and a stable heading on the destination page.
- Keep both sites mocked; do not add live-site checks or failure scenarios.

## Capabilities

### New Capabilities
- `browser-redirect-automation`: Covers deterministic browser tests for configured client-side redirects and destination validation.

### Modified Capabilities
- None.

## Impact

Adds a test, page object, fixture support, and a JSON data file under the existing `tests/`, `pages/`, `fixtures/`, and `testdata/` structure. No application code, dependencies, or existing Amazon test behavior changes.
