# Budgetkollen – koncept

**Mål (en sak):** eleven ska kunna skilja inkomst från utgift, räkna ut vad som ryms i en budget och
hur många månader ett sparmål tar.

**Målgrupp:** samhällskunskap åk 4–6 (10–12 år), Lgr22 SH.4-6.2.1
("Privatekonomi och relationen mellan arbete, inkomst och konsumtion.").

**Kärnmekanik:** en scen ritas i kod (mynt, sedlar, prislappar, spargris) och eleven trycker på ett
av två eller tre stora svarskort. Ett tryck per fråga, inget drag, ingen text som måste läsas –
frågan skrivs och läses upp.

**Nivåer (5 uppgifter var):**
1. Inkomst eller utgift: lön för sommarjobbet, veckopeng, såld bok / busskort, biobiljett.
2. Vad ryms i budgeten: en summa, några nödvändiga utgifter, och exakt en av tre saker har eleven råd med.
3. Sparmål: mål delat med månadssparande = antal månader.

**5-minuterssession:** 15 frågor, stjärna bara vid rätt på första försöket, "en runda till" på slutet.

**Belöning barnet kan berätta om:** "Jag klarade 14 av 15 stjärnor och räknade ut att det tar fyra
månader att spara till hörlurarna."

**Vad barnet lär:** privatekonomins tre begrepp och huvudräkning med hela kronor; sambandet mellan
arbete → inkomst → konsumtion.

**Varför det funkar på iPad:** allt ryms utan scroll i liggande och stående, svarskorten är 88–96 px
höga, ljudet kan stängas av och varje replik står också skriven.

## Testplan (mätbara krav)

- Spelbart med bara fingrar: hela rundan 15/15 med `Input.dispatchTouchEvent` på driftsatt URL.
- Allt ryms: `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0` i 1024×768, 768×1024,
  390×844, 1440×900, både på startskärmen och i spelet.
- Svensk text i barnets nivå; fråga och förklaring skrivs och läses upp.
- Återkoppling + nytt försök: fel 1 ger riktad ledtråd, fel 2 pulsar rätt bricka, ingen stjärna förloras.
- Ingen inloggning, ingen reklam, inga länkar ut, inga uppgifter om barn.
- Korrekt fakta: all aritmetik kontrolleras av `node verify.cjs` mot handskrivet facit.
- Lgr22-citatet ordagrant ur Skolverkets text.
- Kottens hörn (80×80 px) tomt i start, spel och slut.
- Kortbild 1200×900 från ett spelmoment.
