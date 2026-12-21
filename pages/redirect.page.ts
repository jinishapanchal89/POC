import { expect, Page } from '@playwright/test';

export class RedirectPage {
  constructor(private readonly page: Page) {}

  async openSource(sourceUrl: string): Promise<void> {
    await this.page.goto(sourceUrl);
  }

  async assertDestination(destinationUrl: string, expectedHeading: string): Promise<void> {
    await expect(this.page).toHaveURL(destinationUrl);
    await expect(this.page.getByRole('heading', { name: expectedHeading })).toBeVisible();
  }
}
