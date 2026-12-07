# Budgetkollen

Privatekonomi i samhällskunskap åk 4–6 (Lgr22 SH.4-6.2.1). Statisk app, allt lokalt:
ingen talsyntes, inga konton, ingen reklam, inga länkar ut.

- Nivå 1: inkomst eller utgift (lön, veckopeng, försäljning / busskort, biobiljett)
- Nivå 2: vad ryms i budgeten när det nödvändiga är betalt (exakt en sak har råd)
- Nivå 3: hur många månader ett sparmål tar (mål delat med månadssparande)

15 uppgifter, 15 stjärnor, 55 förinspelade mp3 (OmniVoice via Shipholm, voice `omni`, CC BY-NC – credited in the adults' section).

    python3 generate.py     # samlar appens repliker till stemmer.json
    python3 mp3.py          # spelar in ljud/<hash>.mp3 + ljud/lines.js
    node verify.cjs         # 0 fel = data, rösttäckning och Lgr22-citat stämmer
