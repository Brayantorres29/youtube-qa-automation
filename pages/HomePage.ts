import { Page } from "@playwright/test";

export class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto("https://www.youtube.com");
    await this.page.waitForLoadState("domcontentloaded");
    await this.page.waitForTimeout(2000);
  }

  async search(term: string) {
    await this.page.locator(".ytSearchboxComponentInputBox input").click();
    await this.page.waitForTimeout(500);
    await this.page.locator(".ytSearchboxComponentInputBox input").fill(term);
    await this.page.keyboard.press("Enter");
    await this.page.waitForLoadState("domcontentloaded");
    await this.page.waitForTimeout(2000);
  }

  async navigateTo(section: string) {
    await this.page.getByRole("link", { name: section, exact: true }).first().click();
    await this.page.waitForLoadState("domcontentloaded");
  }
}