const { chromium } = require("playwright");

async function run() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  let totalSum = 0;

  for (let seed = 61; seed <= 70; seed++) {
    const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;

    await page.goto(url, { waitUntil: "domcontentloaded" });

    // 🔥 CRITICAL: wait for actual table cells
    await page.waitForSelector("#table td");

    const numbers = await page.$$eval("#table td", cells =>
      cells
        .map(td => parseInt(td.textContent.trim(), 10))
        .filter(n => !isNaN(n))
    );

    const pageSum = numbers.reduce((a, b) => a + b, 0);
    totalSum += pageSum;
  }

  await browser.close();

  console.log("TOTAL_SUM=" + totalSum);
}

run();
