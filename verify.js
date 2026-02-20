// Static verification – no npm. Run: node verify.js
const fs = require('fs');
const path = require('path');

const projectRoot = __dirname;
let passed = 0;
let failed = 0;

function check(name, condition) {
  if (condition) {
    console.log('PASS: ' + name);
    passed++;
  } else {
    console.log('FAIL: ' + name);
    failed++;
  }
}

const indexHtml = fs.readFileSync(path.join(projectRoot, 'index.html'), 'utf8');
const appJs = fs.readFileSync(path.join(projectRoot, 'js', 'app.js'), 'utf8');
const stylesCss = fs.readFileSync(path.join(projectRoot, 'css', 'styles.css'), 'utf8');

check('index.html exists and contains label "Enter Your Name"', indexHtml.includes('Enter Your Name'));
check('index.html contains input placeholder "Type your name here"', indexHtml.includes('Type your name here'));
check('index.html contains button "Greet"', indexHtml.includes('>Greet</button>'));
check('index.html has greeting output element', indexHtml.includes('greeting-output'));
check('index.html has animation layer', indexHtml.includes('animation-layer'));

check('app.js shows greeting (Hello + name)', appJs.includes("'Hello ' + name") || appJs.includes('"Hello " + name'));
check('app.js has confetti animation', appJs.includes('runConfetti') || appJs.includes('confetti'));
check('app.js has party popper animation', appJs.includes('runPartyPopper') || appJs.includes('partyPopper'));
check('app.js has glowing burst animation', appJs.includes('runGlowingBurst') || appJs.includes('glowBurst'));
check('app.js has fireworks animation', appJs.includes('runFireworks') || appJs.includes('firework'));
check('app.js clears animations (clearAnimations / innerHTML)', appJs.includes('clearAnimations') && appJs.includes("innerHTML = ''"));
check('app.js triggers one random animation on greet', appJs.includes('triggerRandomAnimation') && appJs.includes('Math.random()'));

check('styles.css has confetti keyframes', stylesCss.includes('confettiFall'));
check('styles.css has party popper keyframes', stylesCss.includes('partyPopperOut'));
check('styles.css has glow burst keyframes', stylesCss.includes('glowBurst'));
check('styles.css has firework keyframes', stylesCss.includes('fireworkExplode'));

console.log('\n---');
console.log('Total: ' + passed + ' passed, ' + failed + ' failed');
process.exit(failed > 0 ? 1 : 0);
