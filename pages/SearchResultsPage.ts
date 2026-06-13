import { Page } from "@playwright/test";

export class SearchResultsPage {
  readonly page: Page;

  readonly videoResults = 'ytd-video-renderer';
  readonly firstVideo = 'ytd-video-renderer #video-title';

  constructor(page: Page) {
    this.page = page;
  }

  async hasResults(): Promise<boolean> {
    await this.page.waitForSelector(this.videoResults, { timeout: 15000 });
    const count = await this.page.locator(this.videoResults).count();
    return count > 0;
  }

  async openFilters() {
    await this.page.locator('button[aria-label="Search filters"]').click();
    await this.page.waitForTimeout(1500);
  }

  async applyFilter(filterName: string) {
    await this.openFilters();
    await this.page.getByText(filterName, { exact: true }).first().click();
    await this.page.waitForLoadState("domcontentloaded");
    await this.page.waitForTimeout(2000);
  }

  async clickFirstVideo() {
    await this.page.locator(this.firstVideo).first().click();
    await this.page.waitForLoadState("domcontentloaded");
  }

  async getFirstResultTitle(): Promise<string> {
    await this.page.waitForSelector(this.firstVideo, { timeout: 15000 });
    return await this.page.locator(this.firstVideo).first().innerText();
  }
}