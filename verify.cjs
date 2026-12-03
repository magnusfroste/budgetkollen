#!/usr/bin/env node
/* verify.cjs – Budgetkollen. Kör: node verify.cjs
   Kontrollerar data mot en handskriven tabell, räknar om varje belopp oberoende
   av appens data, att varje fråga har exakt ett rätt svar, att svaret inte står i
   frågan, att varje replik har en mp3-fil och att appen inte använder talsyntes. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const rot = __dirname;
const ctx = { window: {}, console };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(rot, 'public/data.js'), 'utf8'), ctx);
const D = ctx.window.NV;

let fel = [];
const ok = (c, m) => { if (!c) fel.push(m); };

ok(D && D.nivaer && D.nivaer.length === 3, 'tre nivåer');
ok(D.FIGURER === 5, 'fem uppgifter per nivå');

/* nivå 1: handskrivet facit, inkomst eller utgift */
const FACIT1 = {
  'Du får lön för sommarjobbet. Är det en inkomst eller en utgift?': 'Inkomst',
  'Du köper ett busskort för hela månaden. Är det en inkomst eller en utgift?': 'Utgift',
  'Du får veckopeng av en vuxen. Är det en inkomst eller en utgift?': 'Inkomst',
  'Du går på bio med en kompis och betalar din biljett. Är det en inkomst eller en utgift?': 'Utgift',
  'Du säljer en bok du inte läser längre. Är det en inkomst eller en utgift?': 'Inkomst'
};

/* nivå 2: inkomst och fasta kostnader; rätt svar är det enda som ryms */
const FACIT2 = {
  'Du har 200 kr. Busskortet kostar 80 kr och maten 60 kr. Vilken sak har du råd med?': [200, [80, 60]],
  'Du har 150 kr. Presenten kostar 70 kr och bussen 30 kr. Vilken sak har du råd med?': [150, [70, 30]],
  'Du har 300 kr. Skorna kostar 180 kr och bussen 40 kr. Vilken sak har du råd med?': [300, [180, 40]],
  'Du har 120 kr. Biobiljetten kostar 90 kr. Vilken sak har du råd med?': [120, [90]],
  'Du har 500 kr. Cykelreparationen kostar 350 kr och bussen 50 kr. Vilken sak har du råd med?': [500, [350, 50]]
};

/* nivå 3: sparmål och sparbelopp per månad */
const FACIT3 = {
  'Du lägger undan 50 kr varje månad. Hörlurarna kostar 200 kr. Hur många månader tar det?': [200, 50],
  'Du sparar 30 kr i månaden till en present för 150 kr. Hur många månader tar det?': [150, 30],
  'Du lägger undan 25 kr i månaden. Skorna kostar 150 kr. Hur många månader tar det?': [150, 25],
  'Du sparar 45 kr i månaden till ett spel för 180 kr. Hur många månader tar det?': [180, 45],
  'Du lägger undan 90 kr i månaden till en cykel för 450 kr. Hur många månader tar det?': [450, 90]
};

const kr = (t) => {
  const m = String(t).match(/(\d+)\s*kr/);
  return m ? Number(m[1]) : null;
};
const man = (t) => {
  const m = String(t).match(/^(\d+)\s*månad/);
  return m ? Number(m[1]) : null;
};

const alla = [];
const BILDER = new Set(['mynt', 'buss', 'biljett', 'plangbok', 'present', 'spargris', 'kalender']);

D.nivaer.forEach((nv, ni) => {
  ok(nv.uppgifter.length === 5, `nivå ${ni + 1} har fem uppgifter`);
  ok(!!nv.intro && !!nv.fel1, `nivå ${ni + 1} har intro och första ledtråd`);
  nv.uppgifter.forEach((u) => {
    alla.push(u);
    ok(BILDER.has(u.bild), `okänd bild: ${u.bild}`);
    ok(new Set(u.alt).size === u.alt.length, `dubbla alternativ: ${u.q}`);
    ok(u.alt.filter((a) => a === u.svar).length === 1, `exakt ett rätt: ${u.q}`);
    ok(!u.q.includes(u.svar), `svaret står i frågan: ${u.q}`);
    ok(!!u.bra && !!u.fel2, `förklaring och ledtråd 2: ${u.q}`);
    ok(u.bra.startsWith('Rätt!'), `förklaringen börjar med Rätt!: ${u.q}`);
  });
});

/* nivå 1 – två brickor och rätt klass */
D.nivaer[0].uppgifter.forEach((u) => {
  ok(u.alt.length === 2, `nivå 1 har två svar: ${u.q}`);
  ok(FACIT1[u.q] !== undefined, `frågan saknas i facit 1: ${u.q}`);
  ok(FACIT1[u.q] === u.svar, `fel svar i nivå 1: ${u.q}`);
  ok(u.alt.includes('Inkomst') && u.alt.includes('Utgift'), `brickorna är Inkomst/Utgift: ${u.q}`);
});

/* nivå 2 – räkna om: exakt en sak får plats, och det är den appen säger */
D.nivaer[1].uppgifter.forEach((u) => {
  const f = FACIT2[u.q];
  ok(!!f, `frågan saknas i facit 2: ${u.q}`);
  if (!f) return;
  const kvar = f[0] - f[1].reduce((a, b) => a + b, 0);
  ok(kvar > 0, `inget kvar i budgeten: ${u.q}`);
  const priser = u.alt.map(kr);
  ok(priser.every((p) => p !== null), `alla svar har ett pris i kr: ${u.q}`);
  ok(u.alt.length === 3, `tre svar i nivå 2: ${u.q}`);
  const ryms = priser.filter((p) => p <= kvar);
  ok(ryms.length === 1, `exakt en sak ryms (kvar ${kvar} kr, priser ${priser.join('/')}): ${u.q}`);
  ok(kr(u.svar) === Math.max(...ryms), `rätt svar är den sak som ryms: ${u.q}`);
  ok(u.alt.filter((t) => kr(t) === kr(u.svar)).length === 1, `priserna är olika: ${u.q}`);
});

/* nivå 3 – dela sparmålet med det som läggs undan varje månad */
D.nivaer[2].uppgifter.forEach((u) => {
  const f = FACIT3[u.q];
  ok(!!f, `frågan saknas i facit 3: ${u.q}`);
  if (!f) return;
  const [mal, per] = f;
  ok(mal % per === 0, `målet går jämnt upp: ${u.q}`);
  ok(man(u.svar) === mal / per, `rätt antal månader (${mal}/${per}): ${u.q}`);
  ok(u.alt.length === 3, `tre svar i nivå 3: ${u.q}`);
  ok(u.alt.map(man).every((m) => m !== null), `alla svar är antal månader: ${u.q}`);
  ok(u.alt.map(man).filter((m) => m === mal / per).length === 1, `bara ett rätt antal månader: ${u.q}`);
  /* frågan ska nämna båda talen, annars går den inte att räkna */
  ok(u.q.includes(String(mal)) && u.q.includes(String(per)), `frågan har båda talen: ${u.q}`);
});

ok(alla.length === 15, `15 uppgifter, fick ${alla.length}`);
ok(new Set(alla.map((u) => u.q)).size === 15, 'alla frågor är olika');
ok(new Set(alla.map((u) => u.bild)).size >= 6, 'minst sex olika bilder');
ok(new Set(alla.map((u) => u.svar)).size >= 8, 'svaren varierar');

/* varje replik appen säger har en mp3-fil */
const ljud = path.join(rot, 'public/ljud');
const lines = fs.readFileSync(path.join(ljud, 'lines.js'), 'utf8');
const ROST = JSON.parse(lines.replace(/^window\.__ROST = /, '').replace(/;\s*$/, ''));
const sagas = Object.values(D.FRASER);
D.nivaer.forEach((nv) => {
  sagas.push(nv.intro, nv.fel1);
  nv.uppgifter.forEach((u) => sagas.push(u.q, u.bra, u.fel2));
});
const unika = [...new Set(sagas)];
unika.forEach((t) => {
  const id = ROST[t];
  ok(!!id, `saknar röstnyckel: ${t}`);
  if (id) {
    const f = path.join(ljud, id + '.mp3');
    ok(fs.existsSync(f) && fs.statSync(f).size > 400, `saknar mp3: ${t}`);
  }
});
ok(Object.keys(ROST).length === unika.length, `lines.js har ${Object.keys(ROST).length} nycklar, appen säger ${unika.length}`);

/* ingen talsyntes, rätt scriptordning, kodsnutten och Lgr22-citatet */
const app = fs.readFileSync(path.join(rot, 'public/app.js'), 'utf8');
const html = fs.readFileSync(path.join(rot, 'public/index.html'), 'utf8');
ok(!/speechSynthesis/.test(app + html), 'ingen speechSynthesis i koden');
ok(html.indexOf('ljud/lines.js') < html.indexOf('ljud/rosten.js'), 'lines.js före rosten.js');
ok(html.includes('https://www.skolappar.org/kotten.js'), 'kodsnutten kotten.js finns');
ok(html.includes('Privatekonomi och relationen mellan arbete, inkomst och konsumtion.'),
  'Lgr22-citatet är ordagrant');
ok(html.includes('SH.4-6.2.1'), 'Lgr22-id finns');

if (fel.length) {
  console.log(fel.join('\n'));
  console.log(`\n${fel.length} fel`);
  process.exit(1);
}
console.log(`${alla.length} uppgifter, ${Object.keys(ROST).length} meningar, ${D.nivaer.length} nivåer`);
console.log('0 fel');
