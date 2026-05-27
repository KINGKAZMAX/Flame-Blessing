const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('mobile UI exposes exhibition status, live count, and accessible controls', () => {
  const html = read('public/index.html');

  assert.match(html, /id="connectionStatus"/);
  assert.match(html, /id="participantCount"/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /aria-label="輸入祝福"/);
  assert.match(html, /<main[^>]+class="app-container"/);
});

test('visual system includes design tokens, reduced-motion support, and touch affordance', () => {
  const css = read('public/style.css');

  assert.match(css, /:root\s*\{/);
  assert.match(css, /--accent-gold:\s*#D4AF37/i);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /\.send-btn[\s\S]*cursor:\s*pointer/);
  assert.match(css, /\.flame-canvas/);
});

test('interaction layer keeps websocket protocol and adds local preview feedback', () => {
  const js = read('public/app.js');

  assert.match(js, /type:\s*['"]new_fire['"]/);
  assert.match(js, /participantCount/);
  assert.match(js, /connectionStatus/);
  assert.match(js, /navigator\.vibrate/);
  assert.match(js, /class\s+WebSocketManager/);
});

test('deployment honors platform port and provides container config', () => {
  const server = read('server.js');
  const dockerfile = read('Dockerfile');
  const dockerignore = read('.dockerignore');

  assert.match(server, /process\.env\.PORT/);
  assert.match(server, /Number\(process\.env\.PORT\)\s*\|\|\s*3000/);
  assert.doesNotMatch(server, /const\s+PORT\s*=\s*3000/);
  assert.match(dockerfile, /FROM\s+node:22/);
  assert.match(dockerfile, /ENV\s+NODE_ENV=production/);
  assert.match(dockerfile, /ENV\s+PORT=8080/);
  assert.match(dockerfile, /EXPOSE\s+8080/);
  assert.match(dockerfile, /npm\s+ci/);
  assert.match(dockerignore, /node_modules/);
  assert.match(dockerignore, /database\.sqlite/);
});


test('three.js flame stage is present and wired for spline-inspired interaction', () => {
  const html = read('public/index.html');
  const css = read('public/style.css');
  const js = read('public/app.js');

  assert.match(html, /id="flameCanvas"/);
  assert.match(html, /id="flameFallback"/);
  assert.match(js, /let\s+THREE\s+=\s+window\.THREE/);
  assert.match(js, /three\.module\.js/);
  assert.match(js, /class\s+ThreeFlameStage/);
  assert.match(js, /new\s+THREE\.CatmullRomCurve3/);
  assert.match(js, /ShaderMaterial/);
  assert.match(js, /boost\(/);
  assert.match(js, /setMessages\(/);
  assert.match(css, /\.flame-canvas/);
});

test('flame rendering is grounded in the real reference fire image', () => {
  const html = read('public/index.html');
  const css = read('public/style.css');
  const js = read('public/app.js');

  assert.match(html, /id="referenceFirePlate"/);
  assert.match(css, /\.reference-fire-plate/);
  assert.match(css, /center-img\.png/);
  assert.match(css, /mix-blend-mode:\s*screen/);
  assert.match(js, /createReferencePlate/);
  assert.match(js, /createSmokeLayer/);
  assert.match(js, /drawRealisticFlameTongues/);
  assert.match(js, /drawReferenceFirePlate/);
  assert.match(js, /uTurbulence/);
});

test('reference fire plate is masked by luminance instead of showing a photo rectangle', () => {
  const css = read('public/style.css');
  const js = read('public/app.js');

  assert.match(css, /\.reference-fire-plate[\s\S]*mask-image/);
  assert.match(js, /uMap/);
  assert.match(js, /texture2D\(uMap/);
  assert.match(js, /smoothstep\(0\.18,\s*0\.68,\s*luminance/);
});

test('canvas fallback also extracts bright fire pixels from the reference image', () => {
  const js = read('public/app.js');

  assert.match(js, /createReferenceMaskCanvas/);
  assert.match(js, /getImageData/);
  assert.match(js, /data\[i \+ 3\]/);
});

test('bottom interaction dock feels premium and uses the retro title type on the CTA', () => {
  const html = read('public/index.html');
  const css = read('public/style.css');

  assert.match(html, /aria-describedby="inputHint"/);
  assert.match(css, /\.control-bar::before/);
  assert.match(css, /\.input-shell::before/);
  assert.match(css, /\.input-shell::after/);
  assert.match(css, /\.send-btn::before/);
  assert.match(css, /\.send-btn[\s\S]*font-family:\s*'HuiWen'/);
  assert.match(css, /\.send-btn[\s\S]*text-shadow/);
});

test('bottom input becomes a textured vertical letter sheet', () => {
  const html = read('public/index.html');
  const css = read('public/style.css');

  assert.match(html, /<textarea[^>]+id="blessInput"/);
  assert.match(html, /class="letter-rule"/);
  assert.match(css, /--letter-red:\s*#9f1117/i);
  assert.match(css, /\.control-bar[\s\S]*background:[\s\S]*repeating-linear-gradient\(90deg/);
  assert.match(css, /\.control-bar::after[\s\S]*mix-blend-mode:\s*multiply/);
  assert.match(css, /\.bless-input[\s\S]*writing-mode:\s*vertical-rl/);
  assert.match(css, /\.bless-input[\s\S]*text-orientation:\s*upright/);
  assert.match(css, /\.bless-input[\s\S]*resize:\s*none/);
  assert.match(css, /\.send-btn[\s\S]*writing-mode:\s*vertical-rl/);
});

test('input text is normalized to traditional chinese and ignite button reads like a red seal', () => {
  const html = read('public/index.html');
  const css = read('public/style.css');
  const js = read('public/app.js');

  assert.match(html, />點燃<\/button>/);
  assert.match(js, /simplifiedToTraditionalMap/);
  assert.match(js, /toTraditionalChinese/);
  assert.match(js, /normalizeText\s*=\s*\(value\)\s*=>\s*toTraditionalChinese/);
  assert.match(js, /sendBtn\.textContent\s*=\s*'點燃'/);
  assert.match(css, /\.send-btn[\s\S]*linear-gradient\(180deg,\s*#ec5a2d/);
  assert.match(css, /\.send-btn::before[\s\S]*filter:\s*blur/);
  assert.match(css, /\.send-btn::after[\s\S]*box-shadow:[\s\S]*inset/);
});

test('three.js blessing text supports long vertical rendering', () => {
  const html = read('public/index.html');
  const js = read('public/app.js');

  assert.match(html, /最多四十字/);
  assert.match(html, /maxlength="40"/);
  assert.match(js, /MAX_BLESSING_LENGTH\s*=\s*40/);
  assert.match(js, /slice\(0,\s*MAX_BLESSING_LENGTH\)/);
  assert.match(js, /drawVerticalBlessingText/);
  assert.match(js, /rowsPerColumn/);
  assert.match(js, /createTextSprite[\s\S]*drawVerticalBlessingText/);
  assert.match(js, /baseScale/);
  assert.match(js, /drawCanvasMessages[\s\S]*drawVerticalBlessingText/);
});

test('hero stage removes auxiliary captions and only keeps the main blessing title', () => {
  const html = read('public/index.html');

  assert.doesNotMatch(html, /REALISTIC INTERACTIVE FLAME/);
  assert.doesNotMatch(html, /class="eyebrow"/);
  assert.doesNotMatch(html, /class="seal-text"/);
  assert.doesNotMatch(html, /class="subtitle"/);
  assert.doesNotMatch(html, /class="flame-caption"/);
  assert.match(html, /id="mainTitle"/);
});

test('three.js upgrade remains the active target for all ignite effects', () => {
  const js = read('public/app.js');

  assert.match(js, /let\s+threeFlame\s+=\s+new\s+ThreeFlameStage/);
  assert.match(js, /const\s+getFlameStage\s*=\s*\(\)\s*=>\s*threeFlame/);
  assert.match(js, /threeFlame\s*=\s*upgraded/);
  assert.match(js, /getFlameStage\(\)\.setMessages/);
  assert.match(js, /getFlameStage\(\)\.boost\(data\.text\)/);
  assert.match(js, /getFlameStage\(\)\.boost\(text\)/);
});

test('ignite effect includes realistic reference fire boost, spark burst, and text trajectory', () => {
  const js = read('public/app.js');

  assert.match(js, /createReferenceFlameField/);
  assert.match(js, /sampleReferenceFirePixels/);
  assert.match(js, /uBurst/);
  assert.match(js, /targetBurst/);
  assert.match(js, /createMessageTrajectory/);
  assert.match(js, /addTrajectoryMessage/);
  assert.match(js, /addSparkBurst\(\)/);
});

test('horizontal white danmu captions are disabled while flame trajectory text remains', () => {
  const css = read('public/style.css');
  const js = read('public/app.js');

  assert.match(css, /\.danmu-container[\s\S]*display:\s*none/);
  assert.match(js, /enableHorizontalDanmu\s*=\s*false/);
  assert.match(js, /if\s*\(!this\.enableHorizontalDanmu\)\s*return/);
  assert.match(js, /addTrajectoryMessage/);
});
