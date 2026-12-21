## Context

The project has a Playwright TypeScript test using a custom fixture, a page-object class, JSON test data, and `page.route` mocks. This change adds one successful redirect scenario without relying on Facebook or Flipkart availability or page changes.

## Goals / Non-Goals

**Goals:**
- Follow a client-side JavaScript redirect from a configured Facebook source URL to a configured Flipkart destination URL.
- Verify the final URL and a stable destination heading.
- Keep the scenario aligned with the existing page-object, fixture, and test-data layout.

**Non-Goals:**
- Test either live site or its production behavior.
- Add failure, timeout, or redirect-loop scenarios.
- Change application code or add dependencies.

## Decisions

- Intercept the configured source and destination hosts with Playwright routes. The mocked source serves a small page that navigates with `window.location.href`; the mocked destination serves the configured heading. This exercises a real browser-side navigation while keeping the test deterministic. Live-site automation was rejected because external availability, consent screens, and markup changes would make the test unreliable.
- Store source URL, destination URL, and expected heading in a dedicated JSON test-data file, and expose the test setup through the existing custom-fixture pattern. Put navigation and destination assertions in a page object, consistent with the current test structure.
- Wait on Playwright URL and locator assertions rather than fixed sleeps so the test synchronizes on observable outcomes.

## Risks / Trade-offs

- Mocked pages do not prove that Facebook or Flipkart currently behaves this way. This is intentional: the test verifies the requested redirect automation flow, not either site's production integration.
- The mock heading is stable but does not validate Flipkart's real content or layout.

## Migration Plan

No migration is required. The change is test-only and can be reverted by removing its dedicated test, page object, fixture support, and JSON data.

## Open Questions

None. The redirect mechanism, positive-only scope, and destination checks were clarified before planning.
