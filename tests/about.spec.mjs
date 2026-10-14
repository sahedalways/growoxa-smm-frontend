import { test, expect } from "@playwright/test";

async function open(page, route = "/about/") {
  await page.goto(route);
  await page.locator('html[data-site-ready="true"]').waitFor();
}

test.describe("About hero", () => {
  test("keeps the original artwork, gradient headline and two section CTAs", async ({
    page,
  }) => {
    await open(page);
    await expect(page.locator("#about-title")).toContainText("Get to know");
    await expect(page.locator("#about-title")).toContainText("Growoxa.");
    await expect(page.locator("#about-hero img.about-hero-mesh")).toHaveCount(1);
    await expect(page.locator("#about-hero .hero-grid")).toHaveCount(1);
    await expect(page.locator('#about-hero a[href="#our-story"]')).toHaveText(
      /Read our story/,
    );
    await expect(page.locator('#about-hero a[href="#mission"]')).toHaveText(
      /Our mission/,
    );
  });

  test("drops the rejected avatar/rating row and the old signup promo", async ({
    page,
  }) => {
    await open(page);
    await expect(page.locator("#about-hero")).not.toContainText(
      "Our story. Our purpose.",
    );
    await expect(page.locator("#signup")).toHaveCount(0);
    await expect(page.locator("[data-about-stat]")).toHaveCount(0);
    await expect(page.locator("[data-about-faq]")).toHaveCount(0);
    await expect(page.locator("[data-about-values]")).toHaveCount(0);
    await expect(page.locator("#about-platforms")).toHaveCount(0);
  });

  test("hero anchors scroll to the right sections under the sticky header", async ({
    page,
  }) => {
    await open(page);
    await page.locator('#about-hero a[href="#our-story"]').click();
    await expect(page).toHaveURL(/#our-story$/);
    await expect(page.locator("#story-title")).toBeInViewport();

    await page.locator('#about-hero a[href="#mission"]').click();
    await expect(page).toHaveURL(/#mission$/);
    await expect(page.locator("#mission-title")).toBeInViewport();
  });
});

test.describe("About story", () => {
  test("is server-rendered copy with the styled quote", async ({ page }) => {
    await open(page);
    await expect(page.locator("#story-title")).toContainText("A simple idea.");
    await expect(page.locator("#our-story")).toContainText(
      "Less guesswork. More understanding.",
    );
    await expect(page.locator("#our-story")).toContainText(
      "The belief behind what we build.",
    );
  });

  test("shows only the bare 8px-rounded artwork, with no enclosing card", async ({
    page,
  }) => {
    await open(page);
    const figure = page.locator("[data-story-visual]");
    await expect(figure).toHaveCount(1);
    const images = figure.locator("img");
    await expect(images).toHaveCount(1);
    await expect(images.first()).toHaveAttribute(
      "src",
      /pulsegrow-about-story\.png/,
    );
    await expect
      .poll(async () =>
        images.first().evaluate((el) => getComputedStyle(el).borderRadius),
      )
      .toBe("8px");
    // No card chrome around it: no border, background or shadow on the figure.
    await expect
      .poll(async () =>
        figure.evaluate((el) => {
          const style = getComputedStyle(el);
          return [
            style.borderTopWidth,
            style.backgroundImage === "none" && style.backgroundColor,
            style.boxShadow,
          ].join("|");
        }),
      )
      .toBe("0px|rgba(0, 0, 0, 0)|none");
    await expect(figure.locator("figcaption")).toHaveCount(0);
  });

  test("puts text left and image right on desktop", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop-only geometry; mobile stacks the two columns");
    await open(page);
    const content = page.locator("#our-story [data-about-reveal]").first();
    const visual = page.locator("[data-story-visual]");
    const a = await content.boundingBox();
    const b = await visual.boundingBox();
    expect(a.x).toBeLessThan(b.x);
  });
});

test.describe("About mission and vision", () => {
  test("renders both purpose cards from server data", async ({ page }) => {
    await open(page);
    await expect(page.locator("#mission-title")).toContainText(
      "Make every next step clearer.",
    );
    await expect(page.locator("#vision-title")).toContainText(
      "A more thoughtful way to grow.",
    );
    await expect(page.locator("[data-purpose-content]")).toHaveCount(2);
    await expect(page.locator("[data-purpose-media] img")).toHaveCount(2);
  });

  test("alternates on desktop: mission content left, vision image left", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "desktop-only geometry");
    await open(page);
    for (const [id, imageFirst] of [
      ["mission", false],
      ["vision", true],
    ]) {
      const copy = await page
        .locator(`#${id} [data-purpose-content]`)
        .boundingBox();
      const media = await page.locator(`#${id} [data-purpose-media]`).boundingBox();
      if (imageFirst) expect(media.x).toBeLessThan(copy.x);
      else expect(copy.x).toBeLessThan(media.x);
    }
  });

  test("keeps text first and image second in the DOM for mobile stacking", async ({
    page,
  }) => {
    await open(page);
    const order = await page.evaluate(() =>
      [...document.querySelectorAll("[data-purpose-content], [data-purpose-media]")].map(
        (el) => el.dataset.purposeContent !== undefined ? "content" : "media",
      ),
    );
    expect(order).toEqual(["content", "media", "content", "media"]);
  });

  test("mobile stacks copy above the image", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile-only geometry");
    await open(page);
    const copy = await page.locator("#mission [data-purpose-content]").boundingBox();
    const media = await page.locator("#mission [data-purpose-media]").boundingBox();
    expect(copy.y).toBeLessThan(media.y);
  });
});

test.describe("About values", () => {
  test("lists the four principle cards with icon and number", async ({ page }) => {
    await open(page);
    await expect(page.locator("#values-title")).toContainText("What we choose");
    const cards = page.locator("#about-values [data-value-icon]");
    await expect(cards).toHaveCount(4);
    for (const title of [
      "Clarity comes first",
      "Support with context",
      "Respect the platforms",
      "Keep getting better",
    ]) {
      await expect(page.locator("#about-values")).toContainText(title);
    }
    await expect(page.locator("#about-values img")).toHaveCount(1);
  });

  test("background spans the full viewport width", async ({ page }) => {
    await open(page);
    const box = await page.locator("#about-values img").boundingBox();
    const viewport = page.viewportSize();
    expect(Math.round(box.width)).toBeGreaterThanOrEqual(viewport.width - 2);
  });

  test("uses four columns on desktop and one on mobile", async ({
    page,
    isMobile,
  }) => {
    await open(page);
    const columns = await page.evaluate(() => {
      const grid = document.querySelector("#about-values [class*='valueGrid']");
      return getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    });
    expect(columns).toBe(isMobile ? 1 : 4);
  });
});

test.describe("About animated section marks", () => {
  test("all three eyebrows carry the shared homepage mark", async ({ page }) => {
    await open(page);
    const marks = page.locator("#main .eyebrow-anim");
    await expect(marks).toHaveCount(3);
    for (const label of ["01 / Our story", "02 / What guides us", "03 / Our principles"]) {
      await expect(page.locator("#main")).toContainText(label);
    }
    await expect(marks.first()).toHaveAttribute("aria-hidden", "true");
    await expect(page.locator("#main .eyebrow-anim .hero-badge-bar")).toHaveCount(9);
    await expect(page.locator("#main .eyebrow-anim .hero-badge-trend")).toHaveCount(3);
    await expect(page.locator("#main .eyebrow-anim .hero-badge-signal")).toHaveCount(3);
  });

  test("reduced motion disables the mark animation", async ({ page }) => {
    await open(page);
    await expect
      .poll(() =>
        page
          .locator("#main .eyebrow-anim .hero-badge-bar")
          .first()
          .evaluate((el) => getComputedStyle(el).animationName),
      )
      .toBe("none");
  });

  test("normal motion preference animates the mark", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await open(page);
    await expect
      .poll(() =>
        page
          .locator("#main .eyebrow-anim .hero-badge-bar")
          .first()
          .evaluate((el) => getComputedStyle(el).animationName),
      )
      .toBe("badge-bar-rise");
  });
});

test.describe("About contact invitation", () => {
  test("keeps the button under left-aligned text, image beside it", async ({
    page,
    isMobile,
  }) => {
    await open(page);
    await expect(page.locator("#about-contact-title")).toContainText(
      "Good conversations make better tools.",
    );
    await expect(page.locator("[data-contact-copy]")).toContainText(
      "We would like to hear from you.",
    );
    const link = page.locator('[data-contact-copy] a[href="/contact/"]');
    await expect(link).toHaveText(/Talk to our team/);
    const paragraph = await page
      .locator("[data-contact-copy] p")
      .first()
      .boundingBox();
    const button = await link.boundingBox();
    expect(button.y).toBeGreaterThan(paragraph.y);
    expect(Math.abs(button.x - paragraph.x)).toBeLessThan(4);

    const media = await page.locator("[data-contact-media]").boundingBox();
    if (isMobile) expect(media.y).toBeGreaterThan(button.y);
    else expect(media.x).toBeGreaterThan(button.x);
  });

  test("blends the illustration so no image rectangle shows", async ({ page }) => {
    await open(page);
    const styles = await page
      .locator("[data-contact-media] img")
      .evaluate((el) => {
        const style = getComputedStyle(el);
        return `${style.mixBlendMode}|${style.maskImage !== "none" || style.webkitMaskImage !== "none"}`;
      });
    expect(styles).toBe("screen|true");
  });
});

test.describe("About page integrity", () => {
  test("has no horizontal overflow from 320px to 1440px", async ({ page }) => {
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await open(page);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(1);
    }
  });

  test("every image decodes and there are no console errors", async ({ page }) => {
    const errors = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(String(error)));
    await open(page);
    const broken = await page.evaluate(async () => {
      const images = [...document.images].filter((image) =>
        image.getAttribute("src"),
      );
      await Promise.all(
        images.map((image) => {
          image.loading = "eager";
          return image.decode().catch(() => {});
        }),
      );
      return images
        .filter((image) => image.naturalWidth === 0)
        .map((image) => image.getAttribute("src"));
    });
    expect(broken).toEqual([]);
    expect(errors).toEqual([]);
  });

  test("company copy renders without JavaScript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/about/");
    await expect(page.locator("#about-title")).toContainText("Growoxa.");
    await expect(page.locator("#story-title")).toContainText("A simple idea.");
    await expect(page.locator("#mission-title")).toContainText(
      "Make every next step clearer.",
    );
    await expect(page.locator("#vision-title")).toContainText(
      "A more thoughtful way to grow.",
    );
    await expect(page.locator("#about-values")).toContainText(
      "Clarity comes first",
    );
    await context.close();
  });

  test("marks the route so the runtime can be observed", async ({ page }) => {
    await open(page);
    await expect(page.locator("html")).toHaveAttribute(
      "data-site-path",
      "/about/",
    );
  });
});

test.describe("About client navigation", () => {
  test("About -> Contact -> Back keeps one document and re-runs interactions", async ({
    page,
  }) => {
    await open(page);
    await page.evaluate(() => {
      window.__aboutProbe = "alive";
    });

    await page.locator('[data-contact-copy] a[href="/contact/"]').click();
    await expect(page).toHaveURL(/\/contact\/$/);
    await page.locator('html[data-site-ready="true"]').waitFor();
    // Same document: the probe survived, so this was a client-side transition.
    expect(await page.evaluate(() => window.__aboutProbe)).toBe("alive");
    await expect(page.locator('html[data-site-path="/contact/"]')).toHaveCount(1);
    // The new route's own interactions are live, not left over from About.
    await expect(page.locator("#contact-form")).toBeVisible();
    await page.locator('#contact-form button[type="submit"]').click();
    await expect(page.locator("#contact-subject-error")).toBeVisible();

    await page.goBack();
    await expect(page).toHaveURL(/\/about\/$/);
    await page.locator('html[data-site-ready="true"]').waitFor();
    expect(await page.evaluate(() => window.__aboutProbe)).toBe("alive");
    await expect(page.locator('html[data-site-path="/about/"]')).toHaveCount(1);
    await expect(page.locator("#story-title")).toContainText("A simple idea.");
    await expect(page.locator("#main .eyebrow-anim")).toHaveCount(3);
  });

  test("internal header navigation still reaches other routes", async ({
    page,
    isMobile,
  }) => {
    await open(page);
    if (isMobile) {
      await page.locator("#menu-toggle").click();
      await expect(page.locator("#mobile-menu")).toBeVisible();
      await page.locator('#mobile-menu a[href="/services/"]').click();
    } else {
      await page.locator('header a[href="/services/"]').first().click();
    }
    await expect(page).toHaveURL(/\/services\/$/);
    await page.locator('html[data-site-ready="true"]').waitFor();
    await expect(page.locator("#platform-search")).toBeVisible();
  });
});
