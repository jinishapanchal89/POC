## ADDED Requirements

### Requirement: Validate a successful client-side redirect
The automated browser test SHALL open the configured Facebook source URL, follow its client-side JavaScript redirect to the configured Flipkart destination, and validate both the final destination URL and its configured heading. The source and destination pages SHALL be controlled mocks so the test does not depend on either live site.

#### Scenario: Facebook redirects to Flipkart
- **GIVEN** test data configures a Facebook source URL, a Flipkart destination URL, and an expected destination heading
- **WHEN** the test opens the mocked source page and its JavaScript redirect runs
- **THEN** the browser reaches the configured Flipkart URL and displays the expected heading
