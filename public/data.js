/* Budgetkollen – data och ALL text appen SÄGER, inklusive ihopsatta meningar.
   generate.py läser denna fil med node och plockar ut exakt samma strängar som
   appen kommer att tala, så varje mening får en mp3-fil. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var FARG = ['#2E6B57', '#B4552D', '#4E7A33'];

  /* ------------------------------------------------------------------
     NIVÅ 1 – inkomst eller utgift
     ------------------------------------------------------------------ */
  var niva1 = {
    nr: 1, namn: 'Nivå 1', typ: 'inkomst',
    intro: 'Nivå 1. Inkomst eller utgift? Pengar som kommer in, och pengar som går ut.',
    fel1: 'Inte den. Fråga dig: får du pengar, eller betalar du?',
    uppgifter: [
      { bild: 'mynt',
        q: 'Du får lön för sommarjobbet. Är det en inkomst eller en utgift?',
        alt: ['Inkomst', 'Utgift'],
        svar: 'Inkomst',
        bra: 'Rätt! Lön för arbete är en inkomst. Pengarna kommer in för att du har jobbat.',
        fel2: 'Inkomst – lön för arbete är pengar som kommer in.' },
      { bild: 'buss',
        q: 'Du köper ett busskort för hela månaden. Är det en inkomst eller en utgift?',
        alt: ['Inkomst', 'Utgift'],
        svar: 'Utgift',
        bra: 'Rätt! Busskortet är en utgift. Det är en sak du betalar varje månad för att kunna åka.',
        fel2: 'Utgift – busskortet är något du betalar för.' },
      { bild: 'mynt',
        q: 'Du får veckopeng av en vuxen. Är det en inkomst eller en utgift?',
        alt: ['Inkomst', 'Utgift'],
        svar: 'Inkomst',
        bra: 'Rätt! Veckopeng är en inkomst. Pengarna kommer in utan att du har köpt något.',
        fel2: 'Inkomst – veckopeng är pengar som kommer in.' },
      { bild: 'biljett',
        q: 'Du går på bio med en kompis och betalar din biljett. Är det en inkomst eller en utgift?',
        alt: ['Inkomst', 'Utgift'],
        svar: 'Utgift',
        bra: 'Rätt! Biobiljetten är en utgift. Du betalar för något du vill göra.',
        fel2: 'Utgift – du betalar för biljetten.' },
      { bild: 'mynt',
        q: 'Du säljer en bok du inte läser längre. Är det en inkomst eller en utgift?',
        alt: ['Inkomst', 'Utgift'],
        svar: 'Inkomst',
        bra: 'Rätt! När du säljer något får du betalt, och då är det en inkomst.',
        fel2: 'Inkomst – du får betalt för boken.' }
    ]
  };

  /* ------------------------------------------------------------------
     NIVÅ 2 – ryms det i budgeten?
     ------------------------------------------------------------------ */
  var niva2 = {
    nr: 2, namn: 'Nivå 2', typ: 'budget',
    intro: 'Nivå 2. Ryms det? Räkna ut vad du har kvar när det nödvändiga är betalt.',
    fel1: 'Inte den. Räkna först ut hur mycket du har kvar när det du måste betala är betalt.',
    uppgifter: [
      { bild: 'plangbok',
        q: 'Du har 200 kr. Busskortet kostar 80 kr och maten 60 kr. Vilken sak har du råd med?',
        alt: ['Boken för 50 kr', 'Spelet för 120 kr', 'Hörlurarna för 95 kr'],
        svar: 'Boken för 50 kr',
        bra: 'Rätt! 200 minus 80 minus 60 är 60 kr kvar. Boken för 50 kr ryms, de andra kostar mer.',
        fel2: 'Boken för 50 kr – du har 60 kr kvar efter busskortet och maten.' },
      { bild: 'present',
        q: 'Du har 150 kr. Presenten kostar 70 kr och bussen 30 kr. Vilken sak har du råd med?',
        alt: ['Godiset för 45 kr', 'Filmen för 80 kr', 'Tröjan för 120 kr'],
        svar: 'Godiset för 45 kr',
        bra: 'Rätt! 150 minus 70 minus 30 är 50 kr kvar. Godiset för 45 kr ryms.',
        fel2: 'Godiset för 45 kr – du har 50 kr kvar efter presenten och bussen.' },
      { bild: 'plangbok',
        q: 'Du har 300 kr. Skorna kostar 180 kr och bussen 40 kr. Vilken sak har du råd med?',
        alt: ['Bollen för 75 kr', 'Jackan för 200 kr', 'Hörlurarna för 150 kr'],
        svar: 'Bollen för 75 kr',
        bra: 'Rätt! 300 minus 180 minus 40 är 80 kr kvar. Bollen för 75 kr ryms.',
        fel2: 'Bollen för 75 kr – du har 80 kr kvar efter skorna och bussen.' },
      { bild: 'biljett',
        q: 'Du har 120 kr. Biobiljetten kostar 90 kr. Vilken sak har du råd med?',
        alt: ['Popcorn för 25 kr', 'Läsk och godis för 60 kr', 'Affischen för 45 kr'],
        svar: 'Popcorn för 25 kr',
        bra: 'Rätt! 120 minus 90 är 30 kr kvar. Popcornet för 25 kr ryms.',
        fel2: 'Popcorn för 25 kr – du har 30 kr kvar efter biljetten.' },
      { bild: 'kalender',
        q: 'Du har 500 kr. Cykelreparationen kostar 350 kr och bussen 50 kr. Vilken sak har du råd med?',
        alt: ['Hjälmen för 95 kr', 'Cykeln för 900 kr', 'Väskan för 150 kr'],
        svar: 'Hjälmen för 95 kr',
        bra: 'Rätt! 500 minus 350 minus 50 är 100 kr kvar. Hjälmen för 95 kr ryms.',
        fel2: 'Hjälmen för 95 kr – du har 100 kr kvar efter reparationen och bussen.' }
    ]
  };

  /* ------------------------------------------------------------------
     NIVÅ 3 – spara till ett mål
     ------------------------------------------------------------------ */
  var niva3 = {
    nr: 3, namn: 'Nivå 3', typ: 'spara',
    intro: 'Nivå 3. Spara. Hur många månader tar det innan du har råd?',
    fel1: 'Inte den. Dela det saken kostar med det du lägger undan varje månad.',
    uppgifter: [
      { bild: 'spargris',
        q: 'Du lägger undan 50 kr varje månad. Hörlurarna kostar 200 kr. Hur många månader tar det?',
        alt: ['3 månader', '4 månader', '6 månader'],
        svar: '4 månader',
        bra: 'Rätt! 200 kr delat på 50 kr i månaden blir 4 månader.',
        fel2: '4 månader – 200 kr delat på 50 kr blir 4.' },
      { bild: 'spargris',
        q: 'Du sparar 30 kr i månaden till en present för 150 kr. Hur många månader tar det?',
        alt: ['3 månader', '5 månader', '8 månader'],
        svar: '5 månader',
        bra: 'Rätt! 150 kr delat på 30 kr i månaden blir 5 månader.',
        fel2: '5 månader – 150 kr delat på 30 kr blir 5.' },
      { bild: 'kalender',
        q: 'Du lägger undan 25 kr i månaden. Skorna kostar 150 kr. Hur många månader tar det?',
        alt: ['4 månader', '6 månader', '9 månader'],
        svar: '6 månader',
        bra: 'Rätt! 150 kr delat på 25 kr i månaden blir 6 månader.',
        fel2: '6 månader – 150 kr delat på 25 kr blir 6.' },
      { bild: 'spargris',
        q: 'Du sparar 45 kr i månaden till ett spel för 180 kr. Hur många månader tar det?',
        alt: ['3 månader', '4 månader', '6 månader'],
        svar: '4 månader',
        bra: 'Rätt! 180 kr delat på 45 kr i månaden blir 4 månader.',
        fel2: '4 månader – 180 kr delat på 45 kr blir 4.' },
      { bild: 'present',
        q: 'Du lägger undan 90 kr i månaden till en cykel för 450 kr. Hur många månader tar det?',
        alt: ['4 månader', '5 månader', '7 månader'],
        svar: '5 månader',
        bra: 'Rätt! 450 kr delat på 90 kr i månaden blir 5 månader. Då har du sparat ihop hela summan.',
        fel2: '5 månader – 450 kr delat på 90 kr blir 5.' }
    ]
  };

  var nivaer = [niva1, niva2, niva3];

  function fraga(u) { return u.q; }
  function bra(u) { return u.bra; }
  function fel1(nv) { return nv.fel1; }
  function fel2(u) { return u.fel2; }

  /* Frågans egna alternativ, exakt ett rätt */
  function alternativ(u) {
    return u.alt.map(function (t, i) {
      return { t: t, k: t, farg: FARG[i % FARG.length], ratt: t === u.svar };
    });
  }

  var FRASER = {
    start: 'Välkommen! Lär dig vad som är inkomst och utgift, hur en budget räcker och hur länge du behöver spara.',
    klarniva: 'Nivån är klar!',
    klar: 'Alla nivåer är klara! Du kan pengar och budget!',
    saknasLjud: 'Ljudet är av. Du kan fortsätta tyst.'
  };

  G.NV = {
    nivaer: nivaer,
    fraga: fraga, bra: bra, fel1: fel1, fel2: fel2,
    alternativ: alternativ, FRASER: FRASER, FIGURER: 5
  };
})();
