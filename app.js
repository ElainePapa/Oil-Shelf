'use strict';
// ===== The Oil Shelf — Elaine's essential oils, by ailment =====
// Inventory photographed from the shelf. Uses reflect traditional aromatherapy
// practice (Young Living-style usage); refine anytime against the Essential Oil
// Desk Reference. Not medical advice.

const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- the shelf ----------
const OILS = [
  { id: 'lavender', name: 'Lavender', brand: 'Young Living', size: '15 ml', kind: 'single',
    blurb: 'The all-purpose calmer — the one to reach for first. Gentle enough for almost everyone.',
    uses: ['sleep', 'stress', 'headache', 'skin', 'bites', 'womens', 'congestion'] },
  { id: 'peppermint', name: 'Peppermint Vitality', brand: 'Young Living', size: '5 ml', kind: 'single',
    blurb: 'Cooling and awakening. The Vitality label means it’s the dietary line — okay as a flavor/internal drop.',
    cautions: 'Keep well away from eyes and away from babies’ and young children’s faces.',
    uses: ['headache', 'digestion', 'energy', 'focus', 'congestion', 'muscles', 'bites'] },
  { id: 'frankincense', name: 'Frankincense', brand: 'Young Living + MOM Organic (serrata)', size: '15 ml × 2', kind: 'single',
    blurb: 'You have two bottles — Young Living and an organic Boswellia serrata. The meditative skin-and-calm workhorse.',
    uses: ['stress', 'focus', 'skin', 'immune', 'headache', 'congestion'] },
  { id: 'bergamot', name: 'Bergamot', brand: 'Young Living', size: '15 ml × 2', kind: 'single',
    blurb: 'Sunny citrus that both lifts and relaxes — lovely in a morning diffuser.',
    cautions: 'Photosensitizing — no direct sun or tanning on skin where it’s applied for 12–24 hours.',
    uses: ['mood', 'stress', 'womens', 'skin'] },
  { id: 'clove', name: 'Clove', brand: 'Young Living', size: '15 ml', kind: 'single',
    blurb: 'Warm, spicy and numbing — the classic gum-and-tooth comfort oil, and an immune-support staple.',
    cautions: 'A “hot” oil — always dilute well with a carrier oil before it touches skin.',
    uses: ['teeth', 'immune', 'muscles', 'digestion'] },
  { id: 'oregano', name: 'Oregano', brand: 'Young Living', size: '15 ml', kind: 'single',
    blurb: 'The heavy hitter for immune season.',
    cautions: 'VERY hot — dilute heavily (1 drop in a teaspoon of carrier) and keep to short stretches, classically on the soles of the feet.',
    uses: ['immune'] },
  { id: 'cinnamon-bark', name: 'Cinnamon Bark', brand: 'Young Living', size: '5 ml', kind: 'single',
    blurb: 'Cozy, warming, immune-supportive — a drop in the diffuser makes the whole house smell like fall.',
    cautions: 'VERY hot — dilute heavily before any skin use.',
    uses: ['immune', 'energy'] },
  { id: 'basil', name: 'Basil', brand: 'Young Living', size: '15 ml', kind: 'single',
    blurb: 'Herbaceous and clearing — for tight muscles and a tired mind.',
    uses: ['muscles', 'headache', 'focus', 'digestion'] },
  { id: 'cedarwood', name: 'Cedarwood', brand: 'Young Living', size: '15 ml', kind: 'single',
    blurb: 'Soft, woodsy and grounding — a sleep-time favorite and kind to scalp and hair.',
    uses: ['sleep', 'stress', 'skin', 'focus', 'bites'] },
  { id: 'lemongrass', name: 'Lemongrass', brand: 'Aroma Land', size: '10 ml', kind: 'single',
    blurb: 'Bright and purifying — traditional for ligaments and tendons, and bugs hate it.',
    cautions: 'Can irritate skin — dilute before topical use.',
    uses: ['muscles', 'bites', 'energy', 'mood', 'immune'] },
  { id: 'palo-santo', name: 'Palo Santo', brand: 'Young Living', size: '5 ml', kind: 'single',
    blurb: '“Holy wood” — grounding and clearing, a meditation companion.',
    uses: ['focus', 'stress'] },
  { id: 'clary-sage', name: 'Clary Sage Roll-On', brand: 'Silk Road Organic', size: '10 ml, pre-diluted', kind: 'single',
    blurb: 'The women’s-balance classic, already diluted and ready to roll on.',
    cautions: 'Traditionally avoided during pregnancy.',
    uses: ['womens', 'stress', 'sleep'] },
  // blends
  { id: 'm-grain', name: 'M-Grain', brand: 'Young Living', size: '5 ml', kind: 'blend',
    blurb: 'Young Living’s head-tension blend — basil, marjoram, lavender, peppermint, Roman chamomile and helichrysum.',
    uses: ['headache'] },
  { id: 'valor', name: 'Valor', brand: 'Young Living', size: '15 ml', kind: 'blend',
    blurb: 'The courage-and-calm blend — famously nicknamed “chiropractor in a bottle” for neck and shoulders.',
    uses: ['stress', 'sleep', 'muscles', 'focus'] },
  { id: 'joy', name: 'Joy', brand: 'Young Living', size: '5 ml', kind: 'blend',
    blurb: 'Rose, jasmine and citrus — worn over the heart for exactly what the label says.',
    uses: ['mood', 'stress'] },
  { id: 'gathering', name: 'Gathering', brand: 'Young Living', size: '5 ml', kind: 'blend',
    blurb: 'A harmonizing blend — diffuse when people are coming together (or need to get on the same page).',
    uses: ['mood', 'focus'] },
  { id: 'transformation', name: 'Transformation', brand: 'Young Living', size: '15 ml', kind: 'blend',
    blurb: 'For turning the page — diffuse when you’re working on a change or a fresh start.',
    uses: ['mood', 'focus'] },
  { id: 'white-angelica', name: 'White Angelica', brand: 'Young Living', size: '5 ml', kind: 'blend',
    blurb: 'A comforting, protective blend — a drop brushed over shoulders and wrists before a hard day.',
    uses: ['stress'] },
  { id: 'gentle-baby', name: 'Gentle Baby', brand: 'Young Living', size: '5 ml', kind: 'blend',
    blurb: 'The softest blend on the shelf — designed for little ones and delicate skin (mamas love it too).',
    uses: ['sleep', 'stress', 'skin'] },
  { id: 'muscle-cool', name: 'Muscle Cool Blend', brand: 'Aroma Land', size: '10 ml', kind: 'blend',
    blurb: 'Purpose-made massage blend for sore, hard-worked muscles.',
    uses: ['muscles'] },
  { id: 'beauty-sleep', name: 'Beauty Sleep', brand: 'Huntington Home', size: '10 ml', kind: 'blend',
    blurb: 'A bedtime diffuser blend — wind-down in a bottle.',
    uses: ['sleep'] },
];

// ---------- ailments: which of YOUR oils help, and how ----------
const AILMENTS = [
  { id: 'headache', icon: '🤕', title: 'Headache & Migraine', oils: [
    { oil: 'm-grain', tip: 'The one made for this — a diluted drop on temples, forehead and back of the neck at the very first sign.' },
    { oil: 'peppermint', tip: 'A drop with carrier oil on the temples and base of the skull (keep well away from eyes).' },
    { oil: 'lavender', tip: 'On the temples or diffused — pairs beautifully with peppermint for tension heads.' },
    { oil: 'basil', tip: 'Rubbed diluted into the back of the neck when it’s a “tight-shoulders” headache.' },
    { oil: 'frankincense', tip: 'Diffuse and breathe slowly when stress is the trigger.' },
  ] },
  { id: 'sleep', icon: '😴', title: 'Sleep & Restlessness', oils: [
    { oil: 'beauty-sleep', tip: 'Diffuse in the bedroom starting ~30 minutes before lights out.' },
    { oil: 'lavender', tip: 'Diffuse, or a drop on the corner of the pillow / bottoms of the feet.' },
    { oil: 'cedarwood', tip: 'Diffuse with lavender — a classic deep-sleep pairing.' },
    { oil: 'valor', tip: 'A drop on the big toes or wrists at bedtime for a racing mind.' },
    { oil: 'gentle-baby', tip: 'The one for kids’ rooms — diffuse well diluted.' },
    { oil: 'clary-sage', tip: 'Roll on the wrists when hormones are what’s keeping you up.' },
  ] },
  { id: 'stress', icon: '😮‍💨', title: 'Stress & Anxious Moments', oils: [
    { oil: 'lavender', tip: 'Diffuse, add to a warm bath, or inhale straight from the bottle.' },
    { oil: 'frankincense', tip: 'A drop in the palms — cup over the nose and take five slow breaths.' },
    { oil: 'valor', tip: 'Wrists and back of neck before hard conversations or travel.' },
    { oil: 'white-angelica', tip: 'Brushed over the shoulders like armor before a heavy day.' },
    { oil: 'bergamot', tip: 'Diffused — citrus that settles rather than revs.' },
    { oil: 'palo-santo', tip: 'Diffuse to clear the air, literally and figuratively.' },
  ] },
  { id: 'mood', icon: '☀️', title: 'Mood & Uplift', oils: [
    { oil: 'joy', tip: 'A drop over the heart — the classic use.' },
    { oil: 'bergamot', tip: 'In the morning diffuser to start the day brighter (sun caution on skin).' },
    { oil: 'transformation', tip: 'Diffuse while journaling or starting something new.' },
    { oil: 'gathering', tip: 'Diffuse before family gatherings — sets the tone.' },
    { oil: 'lemongrass', tip: 'Bright and fresh in the diffuser — instant clean-slate feeling.' },
  ] },
  { id: 'muscles', icon: '💪', title: 'Sore Muscles & Joints', oils: [
    { oil: 'muscle-cool', tip: 'Massage into hard-worked muscles after pickleball or the gym.' },
    { oil: 'lemongrass', tip: 'Well diluted over tendons and ligaments — the traditional “connector” oil.' },
    { oil: 'basil', tip: 'Diluted into tight shoulders and neck.' },
    { oil: 'peppermint', tip: 'A cooling diluted rub for overworked legs.' },
    { oil: 'clove', tip: 'Warming for deep, old aches — dilute generously.' },
    { oil: 'valor', tip: 'Along the spine and neck — its famous use.' },
  ] },
  { id: 'immune', icon: '🛡️', title: 'Immune Support', oils: [
    { oil: 'oregano', tip: 'The classic: heavily diluted on the soles of the feet during sniffle season. Short stints only.' },
    { oil: 'clove', tip: 'One of the strongest antioxidant oils — diffuse, or diluted on feet.' },
    { oil: 'cinnamon-bark', tip: 'Diffuse with clove and citrus for a homemade “thieves-style” blend.' },
    { oil: 'frankincense', tip: 'Diffuse daily through the season.' },
    { oil: 'lemongrass', tip: 'Purifying in the diffuser for stale sickroom air.' },
  ] },
  { id: 'congestion', icon: '🤧', title: 'Congestion & Sinuses', oils: [
    { oil: 'peppermint', tip: 'A drop in a bowl of steaming water — towel over head, breathe (eyes closed).' },
    { oil: 'frankincense', tip: 'Diffuse at night when stuffy.' },
    { oil: 'lavender', tip: 'For seasonal sniffles — diffuse with peppermint.' },
  ] },
  { id: 'digestion', icon: '🫄', title: 'Digestion & Tummy', oils: [
    { oil: 'peppermint', tip: 'Vitality-labeled: one drop in water or a veggie capsule after heavy meals — or diluted, rubbed clockwise on the belly.' },
    { oil: 'basil', tip: 'Diluted over the abdomen for cramps and sluggishness.' },
    { oil: 'clove', tip: 'A traditional digestive spice — a diluted drop over the belly.' },
  ] },
  { id: 'focus', icon: '🎯', title: 'Focus & Meditation', oils: [
    { oil: 'peppermint', tip: 'A whiff from the bottle is the fastest reset in the collection.' },
    { oil: 'basil', tip: 'Diffuse while working — traditional for mental fatigue.' },
    { oil: 'frankincense', tip: 'The meditation oil — diffuse or a drop on the crown.' },
    { oil: 'palo-santo', tip: 'Grounding before prayer or meditation.' },
    { oil: 'cedarwood', tip: 'Grounding focus for restless study sessions.' },
    { oil: 'transformation', tip: 'When focus needs a mindset shift, not just caffeine.' },
  ] },
  { id: 'skin', icon: '✨', title: 'Skin, Hair & Beauty', oils: [
    { oil: 'lavender', tip: 'The skin soother — minor irritations, after-sun, a drop in moisturizer.' },
    { oil: 'frankincense', tip: 'A drop in night cream — the classic for mature skin.' },
    { oil: 'gentle-baby', tip: 'For delicate or irritated skin, well diluted.' },
    { oil: 'cedarwood', tip: 'Massaged (diluted) into the scalp; traditional for fuller-looking hair.' },
    { oil: 'bergamot', tip: 'For oily skin — but strictly no sun afterward.' },
  ] },
  { id: 'womens', icon: '🌸', title: 'Women’s Balance & PMS', oils: [
    { oil: 'clary-sage', tip: 'The purpose-bought one: roll over the lower abdomen and inner ankles during your cycle.' },
    { oil: 'lavender', tip: 'For the tension and the sleep disruption that come along with it.' },
    { oil: 'bergamot', tip: 'Diffuse for the mood swings.' },
  ] },
  { id: 'teeth', icon: '🦷', title: 'Toothache & Gums', oils: [
    { oil: 'clove', tip: 'The dental classic — a diluted trace on the sore gum to numb it until you can see the dentist. Don’t swallow; keep it a stop-gap.' },
  ] },
  { id: 'bites', icon: '🦟', title: 'Bug Bites & Repelling', oils: [
    { oil: 'lemongrass', tip: 'Bugs hate it — diffuse on the lanai, or dilute into a spritz for skin.' },
    { oil: 'cedarwood', tip: 'The other repellent — great combined with lemongrass.' },
    { oil: 'lavender', tip: 'Dab (neat is okay for most adults) on bites to calm the itch.' },
    { oil: 'peppermint', tip: 'Diluted, cools an itchy bite fast.' },
  ] },
  { id: 'energy', icon: '⚡', title: 'Energy & Alertness', oils: [
    { oil: 'peppermint', tip: 'Inhale from the bottle, or one drop on the back of the neck (diluted).' },
    { oil: 'lemongrass', tip: 'Diffuse for a bright afternoon pick-up.' },
    { oil: 'cinnamon-bark', tip: 'Warm and rousing in the diffuser on slow mornings.' },
    { oil: 'joy', tip: 'When low energy is really low mood.' },
  ] },
];

const SAFETY = [
  { icon: '🥥', title: 'Dilute — especially the “hot” oils', body: 'Oregano, Clove, Cinnamon Bark and Lemongrass can burn skin used neat. Dilute in a carrier (coconut, olive, jojoba) — a good default is 1–2 drops per teaspoon of carrier, and go weaker for the hot ones.' },
  { icon: '☀️', title: 'Bergamot + sun don’t mix', body: 'Bergamot (like most citrus) is photosensitizing. Skin it touches shouldn’t see direct sun or tanning beds for 12–24 hours — diffusing is always fine.' },
  { icon: '🤰', title: 'Pregnancy & nursing', body: 'Run oils past your doctor. Clary Sage in particular is traditionally avoided during pregnancy.' },
  { icon: '🧒', title: 'Little ones', body: 'Stick to the gentle oils (Lavender, Gentle Baby), well diluted. Keep Peppermint away from babies’ and young children’s faces and chests.' },
  { icon: '🐾', title: 'Pets', body: 'Cats especially are sensitive to essential oils. Diffuse in ventilated rooms with an exit path, and never apply oils to pets.' },
  { icon: '👀', title: 'Eyes & ears', body: 'Never in either. If oil gets in an eye, flush with a carrier oil (not water), then rinse.' },
  { icon: '⚕️', title: 'Not medical advice', body: 'These are traditional aromatherapy uses, not treatment. Anything persistent, severe or worrying belongs with your doctor.' },
];

// ---------- render ----------
const oilById = id => OILS.find(o => o.id === id);
const ailmentById = id => AILMENTS.find(a => a.id === id);
let tab = 'ailments', q = '';

function chip(aid) { const a = ailmentById(aid); return a ? `<button class="chip" data-goto="${a.id}">${a.icon} ${esc(a.title)}</button>` : ''; }

function oilCard(o) {
  return `<section class="card oil-card" id="oil-${o.id}">
    <div class="card-head"><h2>${esc(o.name)}</h2><span class="kind ${o.kind}">${o.kind === 'blend' ? 'blend' : 'single oil'}</span></div>
    <div class="oil-meta">${esc(o.brand)} · ${esc(o.size)}</div>
    <p>${esc(o.blurb)}</p>
    ${o.cautions ? `<div class="caution">⚠️ ${esc(o.cautions)}</div>` : ''}
    <div class="chips">${o.uses.map(chip).join('')}</div>
  </section>`;
}

function ailmentCard(a) {
  const rows = a.oils.map(x => { const o = oilById(x.oil); return o ? `
    <div class="a-oil"><button class="a-name" data-gotooil="${o.id}">${esc(o.name)}</button><span class="a-tip">${esc(x.tip)}</span></div>` : ''; }).join('');
  return `<section class="card" id="ail-${a.id}">
    <div class="card-head"><span class="card-ic">${a.icon}</span><h2>${esc(a.title)}</h2></div>
    ${rows}
  </section>`;
}

function matches(text) { return text.toLowerCase().includes(q); }
function render() {
  let html = '';
  if (tab === 'ailments') {
    const list = q ? AILMENTS.filter(a => matches(a.title) || a.oils.some(x => { const o = oilById(x.oil); return o && matches(o.name); })) : AILMENTS;
    html = list.map(ailmentCard).join('') || '<p class="none">Nothing matches — try the My Oils tab?</p>';
  } else if (tab === 'oils') {
    const list = q ? OILS.filter(o => matches(o.name) || matches(o.brand) || matches(o.blurb) || o.uses.some(u => { const a = ailmentById(u); return a && matches(a.title); })) : OILS;
    const singles = list.filter(o => o.kind === 'single'), blends = list.filter(o => o.kind === 'blend');
    html = (singles.length ? `<h3 class="group-h">Single oils</h3>` + singles.map(oilCard).join('') : '')
      + (blends.length ? `<h3 class="group-h">Blends</h3>` + blends.map(oilCard).join('') : '')
      || '<p class="none">Nothing matches — try the Ailments tab?</p>';
  } else {
    html = SAFETY.map(s => `<section class="card safety"><div class="card-head"><span class="card-ic">${s.icon}</span><h2>${esc(s.title)}</h2></div><p>${esc(s.body)}</p></section>`).join('');
  }
  $('#view').innerHTML = html;
}

document.getElementById('tabs').addEventListener('click', e => {
  const b = e.target.closest('.tab'); if (!b) return;
  tab = b.dataset.tab;
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t === b));
  render();
});
$('#search').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); render(); });
document.addEventListener('click', e => {
  const g = e.target.closest('[data-goto]');
  if (g) { tab = 'ailments'; syncTabs(); render(); jump('ail-' + g.dataset.goto); return; }
  const go = e.target.closest('[data-gotooil]');
  if (go) { tab = 'oils'; syncTabs(); render(); jump('oil-' + go.dataset.gotooil); }
});
function syncTabs() { document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab)); }
function jump(id) { const el = document.getElementById(id); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1600); } }

render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
