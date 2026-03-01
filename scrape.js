const { chromium } = require("playwright");

async function run() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  let totalSum = 0;

  for (let seed = 61; seed <= 70; seed++) {
    const url = `https://sanand0.github.io/tdsdata/playwright_sum/?seed=${seed}`;
    await page.goto(url, { waitUntil: "networkidle" });

    const numbers = await page.$$eval("table td", cells =>
      cells.map(td => Number(td.innerText)).filter(n => !isNaN(n))
    );

    const pageSum = numbers.reduce((a, b) => a + b, 0);
    totalSum += pageSum;
  }

  console.log("FINAL_TOTAL_SUM =", totalSum);

  await browser.close();
}

run();
