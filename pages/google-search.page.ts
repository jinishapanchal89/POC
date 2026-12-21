import { Page } from '@playwright/test';

export class GoogleSearchPage {
  constructor(private readonly page: Page) {}

  async open(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async search(query: string): Promise<void> {
    await this.page.getByRole('combobox', { name: 'Search' }).fill(query);
    await this.page.getByRole('combobox', { name: 'Search' }).press('Enter');

    const firstResult = this.page.getByRole('main').getByRole('link').first();
    const captcha = this.page.getByText('unusual traffic', { exact: false });
    const outcome = await Promise.race([
      firstResult.waitFor({ state: 'visible' }).then(() => 'results'),
      captcha.waitFor({ state: 'visible' }).then(() => 'captcha'),
    ]);

    if (outcome === 'captcha') {
      throw new Error('Google blocked the search with an unusual-traffic CAPTCHA.');
    }
  }

  async clickFirstResult(): Promise<Page> {
    const popupPromise = this.page.waitForEvent('popup', { timeout: 1000 }).catch((error: unknown) => {
      if (error instanceof Error && error.name === 'TimeoutError') {
        return null;
      }
      throw error;
    });
    await this.page.getByRole('main').getByRole('link').first().click();
    return (await popupPromise) ?? this.page;
  }
}
