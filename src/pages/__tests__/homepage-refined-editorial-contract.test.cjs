const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const home = path.resolve(__dirname, '../index.astro');
const source = fs.readFileSync(home, 'utf8');

test('homepage leads with medical and adult-use entry points plus local guides', () => {
  const hero = source.slice(source.indexOf('id="authority-hero"'), source.indexOf('id="municipality-explorer"'));
  assert.match(hero, /<h2 id="medical-path">Medical cannabis in Maine<\/h2>/);
  assert.match(hero, /href="\/blog\/maine-medical-marijuana-patient-guide"/);
  assert.match(hero, /<h2 id="adult-use-path">Adult-use cannabis in Maine<\/h2>/);
  assert.match(hero, /href="https:\/\/www.maine.gov\/dafs\/ocp\/resources\/faq"/);
  assert.match(hero, /href="#municipality-explorer"/);
});

test('quick links come before the longer explanations and use inline consent', () => {
  const links = source.match(/<nav class="consumer-hero__links"[\s\S]*?<\/nav>/);
  assert.ok(links);
  assert.ok(links.index < source.indexOf('class="consumer-hero__paths"'));
  assert.equal((links[0].match(/<a /g) || []).length, 3);
  assert.match(source, /inlineConsent=\{true\}/);
});

test('homepage includes the evidence-strip content section', () => {
  assert.match(source, /<section id="evidence-strip"[\s\S]*?<EvidenceStrip items=\{evidence\} \/>/);
});

test('homepage includes the operator-pathways content section', () => {
  assert.match(source, /<section id="operator-pathways"[\s\S]*?<OperatorPathways pathways=\{pathways\} \/>/);
});

test('homepage includes the featured-analysis content section', () => {
  assert.match(source, /<section id="featured-analysis"[\s\S]*?<FeaturedAnalysis story=\{featuredStory\} \/>/);
});

test('homepage includes the municipality-explorer content section', () => {
  assert.match(source, /<section id="municipality-explorer"[\s\S]*?<MunicipalityExplorer rows=\{municipalities\} \/><MaineMapReference \/>/);
});

test('homepage includes the latest-intelligence content section', () => {
  assert.match(source, /<section id="latest-intelligence"[\s\S]*?<LatestIntelligence items=\{intelligence\} \/>/);
});

test('homepage does not mount the newsletter or paid research pitches', () => {
  assert.doesNotMatch(source, /<(?:NewsletterInvitation|CrossLinkFromGuide|SiteTour)\b|commit to a paid tier/);
});

test('homepage includes the trust-layer content section', () => {
  assert.match(source, /<section id="trust-layer"[\s\S]*?<TrustLayer sourceLinks=\{[\s\S]*?\} \/>/);
});

test('homepage content sections appear in the canonical exact order', () => {
  const order = [
    'authority-hero',
    'municipality-explorer',
    'featured-analysis',
    'latest-intelligence',
    'operator-pathways',
    'evidence-strip',
    'trust-layer',
  ];
  const positions = order.map((id) => source.indexOf(`<section id="${id}"`));
  assert.ok(positions.every((pos) => pos !== -1), 'all required sections must be present');
  const sorted = [...positions].sort((a, b) => a - b);
  assert.deepEqual(positions, sorted);
});

test('homepage removes the retired composition', () => {
  assert.doesNotMatch(source, /import[\s\S]*?from\s+['"][^'"]*(?:AnimatedBackdrop|SiteHealthStrip)[^'"]*['"]|<(?:AnimatedBackdrop|SiteHealthStrip)\b|\b(?:tour-carousel|mission-manifesto|journey-detail)\b/);
});

test('homepage source owns exactly one H1', () => {
  const h1Count = (source.match(/<h1\b/g) || []).length;
  assert.equal(h1Count, 1);
});
