const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");

const chromePaths = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    path.join(process.env.LOCALAPPDATA || "", "Google\\Chrome\\Application\\chrome.exe")
];

function findChrome() {
    for (const chromePath of chromePaths) {
        if (fs.existsSync(chromePath)) {
            console.log("✅ Chrome encontrado en:", chromePath);
            return chromePath;
        }
    }
    throw new Error("❌ No se encontró Chrome en las rutas conocidas.");
}

(async () => {
    try {
        const browser = await puppeteer.launch({
            headless: false,
            executablePath: findChrome(),
            userDataDir: 'C:\\Users\\WILLIAN SANCHEZ\\AppData\\Local\\Google\\Chrome\\User Data',
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-gpu',
                '--disable-software-rasterizer',
                '--disable-dev-shm-usage',
                '--disable-extensions',
                '--remote-debugging-port=9222'
            ]
        });

        console.log("🚀 Chrome abierto!");
        const page = await browser.newPage();
        await page.goto("https://www.google.com");
        console.log("🌍 Google cargado.");
    } catch (err) {
        console.error("❌ Error lanzando Chrome:", err);
    }
})();
