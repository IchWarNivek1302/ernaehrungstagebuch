# Rezepte und Anleitungen

Auslöser: „Rezept“ oder Portionsangaben („gibt 4 Portionen, 1,3 gegessen“). Erst Rezept anlegen, dann den Anteil ins Tagebuch.

## Rezept anlegen – genau dieses Format, sonst findet die App das Rezept nicht

1. Nährwerte jeder Zutat für die GESAMTE Rezeptmenge ermitteln (nicht pro Portion, nicht pro 100 g), über Suche/Quellen wie beim Eintrag.
2. Name prüfen: Rezepte!A5:A lesen. Gibt es den Namen schon, nachfragen (ändern oder neuer Name), nie ein zweites Rezept mit gleichem Namen.
3. Startzeile: Status!B23 = letzte belegte Zeile im Tab Rezepte. Kopfzeile = B23 + 2 (eine Leerzeile Abstand). Ist B23 leer oder kleiner als 3: Kopfzeile = 5. Die Zeilen ab dort müssen leer sein (kurz lesen), sonst unter dem letzten Block weitermachen.
4. Den ganzen Block mit EINEM update_formulas-Aufruf schreiben (Bereich A<Kopf>:G<letzte Zutat>), nie append_values, nie andere Spalten als A–G.

So sieht ein Block aus (Beispiel: Kopf in Zeile 40, drei Zutaten in 41–43):

| Zeile | A | B | C | D (kcal) | E (Eiweiß) | F (KH) | G (Fett) |
|---|---|---|---|---|---|---|---|
| 40 | Chili con Carne | 4 | pro Portion | `=ROUND(SUM(D41:D43)/$B40)` | `=ROUND(SUM(E41:E43)/$B40*10)/10` | `=ROUND(SUM(F41:F43)/$B40*10)/10` | `=ROUND(SUM(G41:G43)/$B40*10)/10` |
| 41 | Rinderhackfleisch 5 % Fett | | 500 g | 610 | 105 | 0 | 21 |
| 42 | Kidneybohnen (Dose, abgetropft) | | 1 Dose (250 g) | 248 | 19 | 33 | 1.5 |
| 43 | Zwiebel | | 1 Stück (80 g) | 32 | 1 | 6.4 | 0.2 |

Pflicht-Regeln:
- Kopfzeile Spalte C ist GENAU der Text `pro Portion` (klein, ohne Doppelpunkt, ohne Zusatz). Daran erkennt die App ein Rezept.
- Kopfzeile Spalte A: nur der Rezeptname (keine Portionen, keine Klammern, kein „Rezept:“). Spalte B: nur die Zahl der Portionen (4, nicht „4 Portionen“).
- Kopfzeile D–G: die vier Formeln wie oben, mit den echten Zeilennummern. Formeln ohne Komma und ohne Semikolon (deutsches Sheet), als Formel schreiben, nicht als Text.
- Zutatenzeilen: A Zutat, B LEER, C Menge mit Einheit („500 g“, „1 Dose (250 g)“), D kcal als ganze Zahl, E Eiweiß, F Kohlenhydrate, G Fett als reine Zahlen (Punkt als Dezimaltrennzeichen, keine Einheiten, kein Text).
- Reihenfolge D–G ist immer kcal, Eiweiß, KH, Fett. Keine Zucker-, Salz- oder Ballaststoff-Spalten im Rezept.
- Im Block keine Überschrift, keine Summenzeile, keine Leerzeile. Nach dem Block bleibt eine Zeile leer.

5. Aussehen (Nebensache, darf scheitern, das Rezept bleibt trotzdem): ein update_spreadsheet (sheetId des Tabs Rezepte): Kopfzeile A:G Hintergrund #FCE3C0, fett; Zutaten in A kursiv grau (#59606B); Zutatenzeilen gruppieren (addDimensionGroup) und einklappen.
6. Kontrolle (Pflicht, vor der Antwort): A<Kopf>:G<letzte Zutat> wieder lesen. Prüfen: C der Kopfzeile = „pro Portion“; D–G der Kopfzeile zeigen Zahlen (kein #ERROR!, #NAME?, #DIV/0!); Summe der kcal aller Zutaten ÷ Portionen ≈ D der Kopfzeile. Stimmt etwas nicht: sofort korrigieren und nochmal prüfen. Erst dann melden: „Rezept „Name“ angelegt: X Portionen, je Y kcal, Z g Eiweiß.“
7. Tagebuch (nur wenn gegessen): je Zutat Gesamtwert × gegessene Portionen ÷ Portionen, alle Spalten. J = Rezeptname, Menge z. B. „1,3 von 4 Portionen (Anteil von 220 g)“.
8. „Wieder: Rezept, X Portionen“: Rezepte!A5:G bis Zeile Status!B23 lesen, den Block mit diesem Namen nehmen (Kopfzeile = C „pro Portion“), Zusatzwerte je Zutat über die Suche.

## Rezept ändern
Nur den bestehenden Block ändern (Zeilen einfügen/löschen innerhalb des Blocks), Formeln der Kopfzeile auf die neuen Zeilen anpassen, danach Schritt 6 (Kontrolle).

## Anleitung (nur wenn ausdrücklich gewünscht)
Tab Anleitungen A–C (Rezept | Schritt | Anleitung). Kopfzeile #FCE3C0 fett, in A GENAU der Rezeptname wie im Tab Rezepte (ohne Portionen/Klammern) – nur so ordnet die App zu. Darunter: erste Zeile B „Zutaten“, dann nummerierte Schritte, optional „Hinweis“, eine Leerzeile Abstand.
