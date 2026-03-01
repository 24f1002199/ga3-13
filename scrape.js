const { chromium } = require("playwright");

async function run() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  let totalSum = 0;

  for (let seed = 61; seed <= 70; seed++) {
    const url = `https://sanand0.github.io/tdsdata/playwright_sum/?seed=${seed}`;
    await page.goto(url, { waitUntil: "networkidle" });

    // Grab ALL visible text inside tables
    const textContent = await page.$$eval("table", tables =>
      tables.map(t => t.innerText).join(" ")
    );

    // Extract all numbers using regex
    const numbers = textContent.match(/\d+/g) || [];

    const pageSum = numbers
      .map(n => Number(n))
      .reduce((a, b) => a + b, 0);

    totalSum += pageSum;
  }

  await browser.close();

  // IMPORTANT: exact format for grader
  console.log("TOTAL_SUM=" + totalSum);
}

run();
