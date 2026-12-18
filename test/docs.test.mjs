import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const exists = (file) => fs.existsSync(path.join(root, file));
const sizeOf = (file) => fs.statSync(path.join(root, file)).size;
const README = 'README.md';
const README_EN = 'README.en.md';
const manifest = JSON.parse(read('package.json'));
const readmeZh = read(README);
const readmeEn = read(README_EN);
const readme = [readmeZh, readmeEn].join('\n');
const locales = {
  en: JSON.parse(read('locale/en.json')),
  zh: JSON.parse(read('locale/zh.json')),
};

const ordered = (text, needles) => {
  let cursor = -1;
  for (const needle of needles) {
    const at = text.indexOf(needle, cursor + 1);
    assert.ok(at > cursor, `${needle} should appear after the previous section`);
    cursor = at;
  }
};

test('every locale ships a title, the same bilingual description and a detail document', () => {
  for (const [lang, doc] of Object.entries(locales)) {
    assert.equal(typeof doc.meta?.title, 'string', `${lang}: meta.title`);
    assert.ok(doc.meta.title.trim().length > 0, `${lang}: meta.title is empty`);
    assert.ok(doc.meta.title.includes('dsh-turn-sieve'), `${lang}: title names the plugin`);
    assert.equal(typeof doc.meta?.description, 'string', `${lang}: meta.description`);
    assert.ok(doc.meta.description.trim().length > 200, `${lang}: meta.description is too short`);
    assert.equal(typeof doc.meta?.detail, 'string', `${lang}: meta.detail`);
  }
  assert.equal(locales.en.meta.detail, 'docs/DETAIL.md');
  assert.equal(locales.zh.meta.detail, 'docs/DETAIL.zh.md');
  assert.equal(locales.en.meta.description, locales.zh.meta.description, 'both market locales publish the same bilingual description');
  const description = locales.zh.meta.description;
  assert.match(description, /[\u4e00-\u9fff]/, 'market description has a Chinese body');
  assert.match(description, /DeepSeek Harness 0\.3\.0-rc\.4/, 'market description names the verified host');
  assert.match(description, /Turn Sieve is a context-cleaning plugin/, 'market description continues in English after the Chinese');
  assert.ok(description.indexOf('Turn Sieve is') > description.indexOf('Agent 工具'), 'English market description follows the Chinese body');
});

test('every published description is concise and bilingual, with no language labels', () => {
  const descriptions = [manifest.description, locales.zh.meta.description, locales.en.meta.description];
  for (const description of descriptions) {
    assert.ok(description.length > 100 && description.length < 800, 'description stays short enough for a marketplace');
    assert.match(description, /[\u4e00-\u9fff]/, 'description contains Chinese');
    assert.ok(/[A-Za-z]{4,}/.test(description), 'description contains English');
    assert.ok(!/(?:^|\n)\s*(?:#{1,6}\s*)?(?:\*\*)?(?:中文|English|简体中文|Chinese)(?:\*\*)?\s*(?:\n|$)/.test(description), 'no language heading or label');
    assert.ok(!/Chinese\s*\/\s*English|中文\s*\/\s*English|English\s*\/\s*Chinese/.test(description), 'no language-pair tag');
  }
  assert.match(manifest.description, /DeepSeek Harness 0\.3\.0-rc\.4/, 'npm description names the verified host');
  assert.ok(manifest.description.indexOf('Turn Sieve for DeepSeek Harness') > manifest.description.indexOf('turn_sieve 工具'), 'npm description continues in English after Chinese');
});

test('each declared detail document exists, is small and holds exactly one image', () => {
  for (const [lang, doc] of Object.entries(locales)) {
    const detail = doc.meta.detail;
    assert.ok(/\.(md|markdown)$/.test(detail), `${lang}: detail ends in .md or .markdown`);
    assert.ok(!detail.startsWith('/') && !detail.includes('\\') && !detail.startsWith('..'), `${lang}: detail stays inside the package`);
    assert.ok(exists(detail), `${lang}: ${detail} exists`);
    assert.ok(sizeOf(detail) < 1024 * 1024, `${lang}: detail stays under pluginManager.detailMaxBytes`);

    const text = read(detail);
    const lines = text.split('\n').filter((line) => line.trim() !== '');
    assert.equal(lines.length, 1, `${lang}: the detail document is one image line, no headings or install steps`);
    assert.ok(!text.includes('#'), `${lang}: no heading in the detail document`);

    const image = lines[0].match(/^!\[([^\]]+)\]\(([^)]+)\)$/);
    assert.ok(image, `${lang}: the single line is a markdown image`);
    assert.ok(image[1].trim().length > 20, `${lang}: alternative text describes the feature`);
    const target = path.posix.join(path.posix.dirname(detail), image[2]);
    assert.ok(exists(target), `${lang}: ${target} exists beside the document`);
  }
});

test('both locales share one text-free preview illustration', () => {
  const images = Object.values(locales).map((doc) => {
    const detail = doc.meta.detail;
    const line = read(detail).split('\n').find((entry) => entry.startsWith('!['));
    return path.posix.join(path.posix.dirname(detail), line.match(/\(([^)]+)\)/)[1]);
  });
  assert.deepEqual(images, ['docs/preview.svg', 'docs/preview.svg']);

  const svg = read('docs/preview.svg');
  assert.ok(sizeOf('docs/preview.svg') < 1024 * 1024, 'preview stays far below the 5 MiB image limit');
  assert.ok(svg.includes('xmlns="http://www.w3.org/2000/svg"'), 'self-contained svg namespace');
  assert.ok(svg.includes('width="640"'), '640 canvas units wide');
  assert.ok(svg.includes('height="300"'), '300 canvas units high');
  assert.ok(svg.includes('viewBox="0 0 640 300"'), 'matching viewBox');
  for (const forbidden of ['<text', '<script', '<style', 'foreignObject', '<image', 'xlink:href', '@import', 'href=']) {
    assert.ok(!svg.includes(forbidden), `preview.svg avoids ${forbidden}`);
  }
  assert.ok(!svg.replace('xmlns="http://www.w3.org/2000/svg"', '').includes('http'), 'no remote resources');
  assert.ok(svg.includes('fill-opacity') && svg.includes('#3f7dfa'), 'translucent neutrals plus one accent readable on both themes');
});

test('each language README has its own title, badges and a clickable two-way language pair', () => {
  const zhSwitch = '**简体中文** | [English](README.en.md)';
  const enSwitch = '[简体中文](README.md) | **English**';
  assert.ok(readmeZh.startsWith('# dsh-turn-sieve · 回合筛\n'), 'the Chinese title opens README.md');
  assert.ok(readmeEn.startsWith('# dsh-turn-sieve · Turn Sieve\n'), 'the English title opens README.en.md');
  assert.ok(exists(README_EN), 'the English README is shipped');
  assert.ok(manifest.files.includes(README_EN), 'the npm manifest packages both READMEs');
  assert.equal(readmeZh.split(zhSwitch).length - 1, 1, 'Chinese README marks Chinese active and links to English');
  assert.equal(readmeEn.split(enSwitch).length - 1, 1, 'English README links to Chinese and marks English active');
  assert.equal(readmeZh.match(/^# dsh-turn-sieve/gm)?.length, 1, 'only the Chinese product title appears in README.md');
  assert.equal(readmeEn.match(/^# dsh-turn-sieve/gm)?.length, 1, 'only the English product title appears in README.en.md');

  const zhAt = readmeZh.indexOf('## 安装');
  const enAt = readmeEn.indexOf('## Installation');
  assert.ok(zhAt > 0 && readmeZh.slice(0, zhAt).includes(zhSwitch), 'Chinese switcher sits above the Chinese body');
  assert.ok(enAt > 0 && readmeEn.slice(0, enAt).includes(enSwitch), 'English switcher sits above the English body');
  assert.ok(readmeEn.slice(0, enAt).trimEnd().endsWith(enSwitch), 'the English switcher is the last line before Installation');
  assert.ok(!readmeZh.includes('## Installation'), 'README.md contains only the Chinese body');
  assert.ok(!readmeEn.includes('## 安装'), 'README.en.md contains only the English body');

  const zhPart = readmeZh.slice(zhAt);
  const enPart = readmeEn.slice(enAt);
  assert.ok(zhPart.length > 12000, 'Chinese body is complete');
  assert.ok(enPart.length > 25000, 'English body is complete, not a stub');
  ordered(zhPart, ['## 安装', '## 使用', '## 两种模式', '## 撤销', '## 安全边界', '## 工作原理', '## Agent 工具', '## 外观与特效', '## 限制', '## 更新记录', '## 开发', '## 作者的话', '## 反馈', '## License']);
  ordered(enPart, ['## Installation', '## Usage', '## The two modes', '## Undo', '## Safety boundaries', '## How it works', '## Agent tool', '## Appearance and effects', '## Limitations', '## Changelog', '## Development', '## A note from the author', '## Feedback', '## License']);

  const closing = 'MIT © 2026 Gu You';
  assert.ok(zhPart.trimEnd().endsWith(closing), 'Chinese License closes README.md');
  assert.ok(enPart.trimEnd().endsWith(closing), 'English License closes README.en.md');
});

test('both READMEs document the format-v4 marker coordinates', () => {
  assert.ok(!/step: 0,/.test(readme), 'no stale step: 0 sample');
  assert.equal(readmeZh.split('step: index + 1').length - 1, 1, 'Chinese README documents the positive step');
  assert.equal(readmeEn.split('step: index + 1').length - 1, 1, 'English README documents the positive step');
});

test('the manifest packages the docs and both language READMEs', () => {
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
  for (const entry of ['lib', 'locale', 'docs', 'scripts', 'cordis.patch.yml', README, README_EN, 'LICENSE']) {
    assert.ok(manifest.files.includes(entry), `files lists ${entry}`);
    assert.ok(exists(entry), `${entry} exists on disk`);
  }
  assert.equal(manifest.exports['./locale/*.json'], './locale/*.json');
  assert.equal(manifest.engines.dsh, '>=0.3.0-rc.4', 'the engine floor follows the verified host');
  assert.equal(manifest.engines.node, '>=24.9.0');
  assert.ok(!manifest.dependencies && !manifest.peerDependencies, 'stays dependency-free');
  assert.equal(manifest.dsh.bundle.patch, './cordis.patch.yml', 'declares dsh.bundle (market requirement)');
  assert.ok(read('lib/client.js').includes(`const BUILD = '${manifest.version}+b0';`), 'the client build stamp matches the package version');
});

test('the manifest version matches the newest changelog entry in both languages', () => {
  const rank = (value) => value.split('.').map(Number);
  const newest = (text) => [...text.matchAll(/\*\*(\d+\.\d+\.\d+)\*\*/g)]
    .map((match) => match[1])
    .sort((a, b) => {
      const [x, y] = [rank(a), rank(b)];
      return (x[0] - y[0]) || (x[1] - y[1]) || (x[2] - y[2]);
    })
    .at(-1);
  assert.equal(newest(readme), manifest.version, 'changelog head matches package.json');
  assert.match(readme, new RegExp(`- \\*\\*${manifest.version.replaceAll('.', '\\.')}\\*\\*：适配 DeepSeek Harness`), 'Chinese changelog opens with this release');
  assert.match(readme, new RegExp(`- \\*\\*${manifest.version.replaceAll('.', '\\.')}\\*\\*: adapted to DeepSeek Harness`), 'English changelog opens with this release');
});

test('README documents the verified DSH 0.3.0-rc.4 floor in both languages', () => {
  assert.equal(readme.split('`0.3.0-rc.4`').length - 1, 4, 'both bodies name the floor and the verified host');
  assert.ok(readme.includes('需要 DSH `>= 0.3.0-rc.4`，已在 `0.3.0-rc.4` 上验证'), 'Chinese compatibility statement');
  assert.ok(readme.includes('Requires DSH `>= 0.3.0-rc.4`, verified on `0.3.0-rc.4`'), 'English compatibility statement');
  assert.ok(readme.includes('![DSH 0.3.0-rc.4]'), 'DSH badge shows the verified version');
  assert.ok(!/!\[DSH 0\.2\.2-rc\.5\]/.test(readme), 'the badge no longer advertises the old host');
  assert.ok(/\*\*0\.7\.3\*\*/.test(readme), 'keeps the 0.7.3 historical changelog entry');
});

test('both language bodies describe a host-native panel with no effects switch', () => {
  for (const [start, end] of [['## 外观与特效', '## 限制'], ['## Appearance and effects', '## Limitations']]) {
    const from = readme.indexOf(start);
    const to = readme.indexOf(`\n${end}`, from + start.length);
    assert.ok(from >= 0 && to > from, `${start}: section is present`);
    const section = readme.slice(from, to);
    assert.ok(/\*\*0\.7\.4\*\*/.test(readme), 'keeps the 0.7.4 historical changelog entry');
    assert.ok(!section.includes('dts-effects'), 'does not name the retired effects key');
    assert.ok(!/「特效」开关|Effects switch/.test(section), 'does not promise an effects switch');
    assert.ok(/暂时关闭|paused for now/.test(section), 'says the effects work is paused');
    assert.ok(/邮箱|email/i.test(section), 'invites ideas by email');
    assert.ok(!/blur\(\d+px\)/.test(section), 'no blur radius left to describe');
    assert.ok(!/液态玻璃|liquid glass|liquid-glass/i.test(section), 'stops promising liquid glass');
    assert.ok(/content-visibility/.test(section), 'keeps the long-list note');
  }
  assert.ok(!readme.includes('特效开关面板'), 'project layout no longer advertises a removed switch');
  assert.ok(!readme.includes('panel with an effects switch'), 'English project layout no longer advertises a removed switch');
});

test('both language bodies end with an author note and a separate feedback section', () => {
  const pairs = [
    { note: '## 作者的话', feedback: '## 反馈', changelog: '## 更新记录', license: '## License', person: /学生/, collaboration: /合作/ },
    { note: '## A note from the author', feedback: '## Feedback', changelog: '## Changelog', license: '## License', person: /student/i, collaboration: /collaborat/i },
  ];
  for (const pair of pairs) {
    const changelog = readme.indexOf(pair.changelog);
    const note = readme.indexOf(pair.note);
    const feedback = readme.indexOf(pair.feedback);
    const license = readme.indexOf(`\n${pair.license}`, feedback);
    assert.ok(changelog >= 0 && note > changelog, `${pair.note}: sits after the changelog`);
    assert.ok(feedback > note, `${pair.feedback}: follows the author note`);
    assert.ok(license > feedback, `${pair.note}: feedback sits before the license`);
    const noteText = readme.slice(note, feedback);
    const feedbackText = readme.slice(feedback, license);
    assert.ok(pair.person.test(noteText), `${pair.note}: says who is maintaining it`);
    assert.ok(!noteText.includes('microguyou@outlook.com'), `${pair.note}: the address belongs to the feedback section`);
    assert.ok(/bug/i.test(noteText), `${pair.note}: owns the rough-edges admission`);
    assert.ok(feedbackText.includes('microguyou@outlook.com'), `${pair.feedback}: publishes the contact address`);
    assert.ok(pair.collaboration.test(feedbackText), `${pair.feedback}: invites collaboration`);
  }
});

test('nothing published names the visual reference', () => {
  for (const file of ['package.json', 'locale/zh.json', 'locale/en.json', README, README_EN, 'docs/DETAIL.md', 'docs/DETAIL.zh.md']) {
    assert.ok(!/dsh-our-free-model|Ebony-Vinyl|ofm_|free-model/i.test(read(file)), `${file}: keeps the reference private`);
  }
  for (const file of ['package.json', 'locale/zh.json', 'locale/en.json', 'docs/DETAIL.md', 'docs/DETAIL.zh.md']) {
    assert.ok(!/液态玻璃|liquid glass|liquid-glass/i.test(read(file)), `${file}: drops the liquid-glass wording`);
  }
});

test('the README carries CI, npm, download, GitHub, licence, host, market and contribution badges', () => {
  const workflow = '.github/workflows/ci.yml';
  assert.ok(exists(workflow), 'the CI workflow must exist, otherwise the CI badge renders as "no status"');
  const ci = read(workflow);
  assert.match(ci, /npm test/, 'CI must actually run the suite');
  assert.match(ci, /node-version:\s*\$\{\{\s*matrix\.node\s*\}\}/, 'CI must pin the Node version through the matrix');
  assert.match(ci, /node:\s*\[24\]/, 'CI must run on Node 24, the floor this plugin needs');

  const expected = [
    /actions\/workflows\/ci\.yml\/badge\.svg/, /img\.shields\.io\/npm\/v\/dsh-turn-sieve/, /img\.shields\.io\/npm\/dm\/dsh-turn-sieve/, /img\.shields\.io\/npm\/dt\/dsh-turn-sieve/,
    /img\.shields\.io\/github\/stars\/GuYou9799\/dsh-turn-sieve/, /img\.shields\.io\/github\/v\/release\/GuYou9799\/dsh-turn-sieve/, /License-MIT/, /badge\/DSH-0\.3\.0--rc\.4/,
    /node-%E2%89%A524\.9\.0/, /dshmarket-listed/, /PRs-welcome/,
  ];
  for (const [file, text] of [[README, readmeZh], [README_EN, readmeEn]]) {
    for (const badge of expected) assert.match(text, badge, `${file} carries ${badge}`);
    const head = text.split('\n').slice(0, 20).join('\n');
    for (const badge of expected) assert.match(head, badge, `${file}: ${badge}: badges sit under the title before the language body`);
  }
});

test('the release-age troubleshooting path is documented in both languages', () => {
  const start = readme.indexOf('## 故障排查：更新其他插件时报 release-age 错误');
  const en = readme.indexOf('## Troubleshooting: a release-age error while updating another plugin');
  assert.ok(start > 0 && en > start, 'both troubleshooting headings are present in order');
  const zhPart = readme.slice(start, en);
  const enPart = readme.slice(en);
  for (const part of [zhPart, enPart]) {
    assert.ok(part.includes('scripts/check-release-age.mjs'), 'diagnostic path');
    assert.ok(part.includes('minimumReleaseAgeExclude'), 'the yaml key to edit');
    assert.ok(part.includes('--config.minimum-release-age=0'), 'the one-shot bypass');
    assert.ok(part.includes('link:'), 'must explain why a linked plugin is exempt');
  }
});

test('the release-age diagnostic ships and imports only node builtins', () => {
  assert.ok(manifest.files.includes('scripts'), 'files must ship scripts/');
  const script = read('scripts/check-release-age.mjs');
  assert.match(script, /minimumReleaseAgeExclude/, 'the script must name the setting it edits');
  assert.match(script, /registry\.npmjs\.org/, 'the script must query npm publish times');
  assert.ok(script.includes('/^(link|file|workspace):/'), 'the script must skip local dependencies');
  const imports = [...script.matchAll(/from '([^']+)'/g)].map((match) => match[1]);
  assert.ok(imports.length > 0, 'the script must import node builtins');
  for (const specifier of imports) {
    assert.match(specifier, /^node:/, `only node: builtins are allowed, found ${specifier}`);
  }
});
