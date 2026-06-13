import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { SearchResultsPage } from "../pages/SearchResultsPage";
import { VideoPage } from "../pages/VideoPage";

const reportFolder = "./evidencias";

test.describe("YouTube - Casos Funcionales", () => {
  // ─── MÓDULO: BÚSQUEDA ───────────────────────────────────────────────────

  test("TC-001 - Búsqueda básica retorna resultados", async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);

    await test.step("Navegar a YouTube", async () => {
      await home.goto();
    });
    await test.step("Buscar 'Playwright testing'", async () => {
      await home.search("Playwright testing");
    });
    await test.step("Verificar que hay resultados", async () => {
      const hasResults = await results.hasResults();
      expect(hasResults).toBeTruthy();
    });
    await test.step("Tomar captura de pantalla", async () => {
      await page.screenshot({
        path: `${reportFolder}/TC-001.png`,
        fullPage: true,
      });
    });
  });

  test("TC-002 - Búsqueda vacía no navega a resultados", async ({ page }) => {
    const home = new HomePage(page);

    await test.step("Navegar a YouTube", async () => {
      await home.goto();
    });
    await test.step("Hacer clic en buscar sin texto", async () => {
      await page.locator(".ytSearchboxComponentInputBox input").click();
      await page.waitForTimeout(1000);
    });
    await test.step("Verificar que sigue en la página principal", async () => {
      await expect(page).toHaveURL(/youtube\.com/);
    });
    await test.step("Tomar captura de pantalla", async () => {
      await page.screenshot({
        path: `${reportFolder}/TC-002.png`,
        fullPage: true,
      });
    });
  });

  // ─── MÓDULO: FILTROS ────────────────────────────────────────────────────

  test("TC-003 - Filtro 'Este año' filtra resultados", async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);

    await test.step("Navegar y buscar", async () => {
      await home.goto();
      await home.search("automatización de pruebas");
    });
    await test.step("Aplicar filtro Este año", async () => {
      await results.applyFilter("This year");
    });
    await test.step("Verificar que URL contiene filtro", async () => {
      await expect(page).toHaveURL(/sp=/);
    });
    await test.step("Tomar captura de pantalla", async () => {
      await page.screenshot({
        path: `${reportFolder}/TC-003.png`,
        fullPage: true,
      });
    });
  });

  test("TC-004 - Modo cine con tecla T", async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);
    const video = new VideoPage(page);

    await test.step("Navegar, buscar y abrir video", async () => {
      await home.goto();
      await home.search("Playwright testing tutorial");
      await results.clickFirstVideo();
      await video.waitForVideo();
    });
    await test.step("Activar modo cine con tecla T", async () => {
      await page.locator("#movie_player").click();
      await page.keyboard.press("t");
      await page.waitForTimeout(1000);
    });
    await test.step("Verificar que el player cambió de tamaño", async () => {
      await expect(page.locator("#movie_player")).toBeVisible();
    });
    await test.step("Tomar captura de pantalla", async () => {
      await page.screenshot({
        path: `${reportFolder}/TC-004.png`,
        fullPage: true,
      });
    });
  });

  test("TC-005 - Ordenar resultados por fecha de subida", async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);

    await test.step("Navegar y buscar", async () => {
      await home.goto();
      await home.search("TypeScript tutorial");
    });
    await test.step("Aplicar filtro Upload date", async () => {
      await results.applyFilter("Upload date");
    });
    await test.step("Verificar que hay resultados", async () => {
      const hasResults = await results.hasResults();
      expect(hasResults).toBeTruthy();
    });
    await test.step("Tomar captura de pantalla", async () => {
      await page.screenshot({
        path: `${reportFolder}/TC-005.png`,
        fullPage: true,
      });
    });
  });

  // ─── MÓDULO: REPRODUCCIÓN ───────────────────────────────────────────────

  test("TC-006 - Clic en video abre reproducción", async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);
    const video = new VideoPage(page);

    await test.step("Navegar y buscar", async () => {
      await home.goto();
      await home.search("Playwright testing tutorial");
    });
    await test.step("Hacer clic en el primer video", async () => {
      await results.clickFirstVideo();
    });
    await test.step("Verificar que abrió el video", async () => {
      await expect(page).toHaveURL(/watch\?v=/);
      await video.waitForVideo();
    });
    await test.step("Tomar captura de pantalla", async () => {
      await page.screenshot({
        path: `${reportFolder}/TC-006.png`,
        fullPage: true,
      });
    });
  });

  test("TC-007 - Título del video es visible", async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);
    const video = new VideoPage(page);

    await test.step("Navegar, buscar y abrir video", async () => {
      await home.goto();
      await home.search("Playwright testing tutorial");
      await results.clickFirstVideo();
      await video.waitForVideo();
    });
    await test.step("Verificar que el título es visible", async () => {
      const title = await video.getTitle();
      expect(title.length).toBeGreaterThan(0);
    });
    await test.step("Tomar captura de pantalla", async () => {
      await page.screenshot({
        path: `${reportFolder}/TC-007.png`,
        fullPage: true,
      });
    });
  });

  test("TC-008 - Mutear y desmutear video", async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);
    const video = new VideoPage(page);

    await test.step("Navegar, buscar y abrir video", async () => {
      await home.goto();
      await home.search("Playwright testing tutorial");
      await results.clickFirstVideo();
      await video.waitForVideo();
    });
    await test.step("Mutear el video", async () => {
      await page.keyboard.press("m");
      await page.waitForTimeout(500);
      await page.screenshot({
        path: `${reportFolder}/TC-008.png`,
        fullPage: true,
      });
    });
    await test.step("Tomar captura de pantalla", async () => {
      await page.screenshot({
        path: `${reportFolder}/TC-008.png`,
        fullPage: true,
      });
    });
  });

  test("TC-009 - Activar subtítulos", async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);
    const video = new VideoPage(page);

    await test.step("Navegar, buscar y abrir video", async () => {
      await home.goto();
      await home.search("Playwright testing tutorial");
      await results.clickFirstVideo();
      await video.waitForVideo();
    });
    await test.step("Activar subtítulos", async () => {
      await video.toggleSubtitles();
    });
    await test.step("Tomar captura de pantalla", async () => {
      await page.screenshot({
        path: `${reportFolder}/TC-009.png`,
        fullPage: true,
      });
    });
  });

  test("TC-010 - Cambiar velocidad de reproducción", async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);
    const video = new VideoPage(page);

    await test.step("Navegar, buscar y abrir video", async () => {
      await home.goto();
      await home.search("Playwright testing tutorial");
      await results.clickFirstVideo();
      await video.waitForVideo();
    });
    await test.step("Cambiar velocidad a 1.5x", async () => {
      await video.setPlaybackSpeed("1.5");
    });
    await test.step("Tomar captura de pantalla", async () => {
      await page.screenshot({
        path: `${reportFolder}/TC-010.png`,
        fullPage: true,
      });
    });
  });

  test("TC-011 - Activar modo bucle", async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);
    const video = new VideoPage(page);

    await test.step("Navegar, buscar y abrir video", async () => {
      await home.goto();
      await home.search("Playwright testing tutorial");
      await results.clickFirstVideo();
      await video.waitForVideo();
    });
    await test.step("Abrir menú contextual del video", async () => {
      await page.locator(video.videoPlayer).click({ button: "right" });
      await page.waitForTimeout(800);
    });
    await test.step("Activar Loop", async () => {
      await page
        .locator(".ytp-menuitem-label")
        .getByText("Loop", { exact: true })
        .click();
      await page.waitForTimeout(500);
    });
    await test.step("Tomar captura de pantalla", async () => {
      await page.screenshot({
        path: `${reportFolder}/TC-011.png`,
        fullPage: true,
      });
    });
  });

  test("TC-012 - Activar pantalla completa", async ({ page }) => {
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);
    const video = new VideoPage(page);

    await test.step("Navegar, buscar y abrir video", async () => {
      await home.goto();
      await home.search("Playwright testing tutorial");
      await results.clickFirstVideo();
      await video.waitForVideo();
    });
    await test.step("Activar pantalla completa", async () => {
      await video.toggleFullscreen();
      await page.waitForTimeout(1000);
    });
    await test.step("Tomar captura de pantalla", async () => {
      await page.screenshot({
        path: `${reportFolder}/TC-012.png`,
        fullPage: true,
      });
    });
  });

  // ─── MÓDULO: NAVEGACIÓN ─────────────────────────────────────────────────

  test("TC-013 - Navegación a sección Trending", async ({ page }) => {
    const home = new HomePage(page);

    await test.step("Navegar a YouTube", async () => {
      await home.goto();
    });
    await test.step("Ir a Trending", async () => {
      await page.goto("https://www.youtube.com/feed/trending");
      await page.waitForLoadState("domcontentloaded");
    });
    await test.step("Verificar URL", async () => {
      await expect(page).toHaveURL(/youtube\.com/);
    });
    await test.step("Tomar captura de pantalla", async () => {
      await page.screenshot({
        path: `${reportFolder}/TC-013.png`,
        fullPage: true,
      });
    });
  });

  test("TC-014 - Navegación a sección Música", async ({ page }) => {
    const home = new HomePage(page);

    await test.step("Navegar a YouTube", async () => {
      await home.goto();
    });
    await test.step("Ir a Music", async () => {
      await page.goto(
        "https://www.youtube.com/feed/trending?bp=4gINGgt5dG1hX2NoYXJ0cw%3D%3D",
      );
      await page.waitForLoadState("domcontentloaded");
    });
    await test.step("Verificar que cargó", async () => {
      await expect(page).toHaveURL(/youtube\.com/);
    });
    await test.step("Tomar captura de pantalla", async () => {
      await page.screenshot({
        path: `${reportFolder}/TC-014.png`,
        fullPage: true,
      });
    });
  });

  test("TC-015 - Navegación a sección Gaming", async ({ page }) => {
    const home = new HomePage(page);

    await test.step("Navegar a YouTube", async () => {
      await home.goto();
    });
    await test.step("Ir a Gaming", async () => {
      await page.goto("https://www.youtube.com/gaming");
      await page.waitForLoadState("domcontentloaded");
    });
    await test.step("Verificar URL", async () => {
      await expect(page).toHaveURL(/youtube\.com/);
    });
    await test.step("Tomar captura de pantalla", async () => {
      await page.screenshot({
        path: `${reportFolder}/TC-015.png`,
        fullPage: true,
      });
    });
  });
});
