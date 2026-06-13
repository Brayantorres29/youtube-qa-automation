import { Page } from "@playwright/test";

export class VideoPage {
  readonly page: Page;

  readonly videoPlayer = '#movie_player video';
  readonly videoTitle = 'h1.ytd-watch-metadata';
  readonly muteButton = 'button.ytp-mute-button';
  readonly settingsButton = 'button.ytp-settings-button';
  readonly subtitlesButton = 'button.ytp-subtitles-button';
  readonly fullscreenButton = 'button.ytp-fullscreen-button';

  constructor(page: Page) {
    this.page = page;
  }

  async waitForVideo() {
    await this.page.waitForSelector(this.videoPlayer, { timeout: 20000 });
    await this.page.waitForTimeout(2000);
  }

  async getTitle(): Promise<string> {
    await this.page.waitForSelector(this.videoTitle, { timeout: 15000 });
    return await this.page.locator(this.videoTitle).innerText();
  }

  async hoverPlayer() {
    await this.page.locator(this.videoPlayer).hover();
    await this.page.waitForTimeout(800);
  }

  async toggleMute() {
    await this.hoverPlayer();
    await this.page.click(this.muteButton);
    await this.page.waitForTimeout(500);
  }

  async isMuted(): Promise<boolean> {
    const label = await this.page.locator(this.muteButton).getAttribute("aria-label");
    return label?.toLowerCase().includes("unmute") ?? false;
  }

  async toggleSubtitles() {
    await this.hoverPlayer();
    await this.page.click(this.subtitlesButton);
    await this.page.waitForTimeout(500);
  }

  async openSettings() {
    await this.hoverPlayer();
    await this.page.click(this.settingsButton);
    await this.page.waitForTimeout(800);
  }

  async setPlaybackSpeed(speed: string) {
    await this.openSettings();
    await this.page.getByText("Playback speed").click();
    await this.page.waitForTimeout(500);
    await this.page.getByText(speed, { exact: true }).click();
    await this.page.waitForTimeout(500);
  }

  async toggleFullscreen() {
    await this.hoverPlayer();
    await this.page.click(this.fullscreenButton);
    await this.page.waitForTimeout(500);
  }
}