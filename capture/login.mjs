// Logs into quantcase.ai with QC_EMAIL / QC_PASS and saves the session to state-<name>.json
import {chromium} from 'playwright';
const [name] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({viewport: {width: 1920, height: 1080}, deviceScaleFactor: 1});
await p.goto('https://quantcase.ai/signin', {waitUntil: 'networkidle'});
await p.screenshot({path: `shots/signin.png`});
const inputs = await p.$$eval('input', (els) => els.map((e) => `${e.type}|${e.name}|${e.placeholder}`));
console.log(inputs);
await p.fill('input[type=email], input[name=email]', process.env.QC_EMAIL);
await p.fill('input[type=password]', process.env.QC_PASS);
await p.keyboard.press('Enter');
await p.waitForTimeout(8000);
console.log('url after login:', p.url());
await p.screenshot({path: `shots/after-login-${name}.png`});
await p.context().storageState({path: `state-${name}.json`});
await b.close();
