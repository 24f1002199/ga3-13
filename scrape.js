const { chromium } = require("playwright");

async function run() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  let totalSum = 0;

  for (let seed = 61; seed <= 70; seed++) {
    const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;

    await page.goto(url);

    // 🔥 WAIT until table exists (critical)
    await page.waitForSelector("table");

    // Extract all numbers from table cells
    const numbers = await page.$$eval("table td", cells =>
      cells
        .map(td => parseInt(td.textContent.trim(), 10))
        .filter(n => !isNaN(n))
    );

    const pageSum = numbers.reduce((a, b) => a + b, 0);
    totalSum += pageSum;
  }

  await browser.close();

  // EXACT format grader expects
  console.log("TOTAL_SUM=" + totalSum);
}

run();
