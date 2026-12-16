---
title: "3.4.6 Zahlen, Tabellen, Abbildungen"
parent: "3.4 Quantitative Arbeiten"
grand_parent: "3 Arbeitstypen"
nav_order: 6
---

# Zahlen, Tabellen, Abbildungen

*[Quantitative Arbeiten](04-quantitative-arbeiten.md) › Teil 6 von 7*

Diese Seite behandelt, wie du Ergebnisse so berichtest, dass Leser:innen sie richtig verstehen: in Sätzen, Tabellen und Abbildungen. Was Konfidenzintervalle und p-Werte bedeuten, steht unter [Unsicherheit und Inferenz](04d-quantitativ-analyse.md#unsicherheit-und-inferenz).

## Größe, nicht nur Signifikanz

**Berichte, wie groß ein Ergebnis ist, nicht nur, ob es signifikant ist.** Gib die Schätzung in den ursprünglichen Einheiten an (Euro, Jahre, Prozentpunkte) und sag, ob der Unterschied inhaltlich ins Gewicht fällt. Bei sehr großen Stichproben werden auch winzige, unwichtige Unterschiede signifikant.

**Wenn du eine Regression rechnest: Ein niedriges R² ist bei Individualdaten normal.** Den größten Teil der Unterschiede zwischen Menschen erklärt kein gemessener Faktor. Ein niedriges R² macht einen Zusammenhang nicht unwichtig, und ein hohes R² macht ihn nicht kausal. Die Erklärungskraft zu reflektieren (siehe [Aussagen im Rahmen der Evidenz](../01-anforderungen/05-analyse-und-evidenz.md#aussagen-im-rahmen-der-evidenz)) heißt also: R² einordnen, nicht maximieren.

## Der vollständige Ergebnissatz

**Schreib jeden Ergebnissatz so, dass er für sich allein verständlich ist.** Er nennt

- den **Vergleich** (wer gegenüber wem),
- die **Richtung**,
- die **Größe mit Einheit**,
- ob es sich um einen **Durchschnitt** handelt,
- und welche **Art von Aussage** es ist (Zusammenhang oder Effekt, und unter welcher Annahme).

Beispiel (mit erfundenen Zahlen): „Unter Befragten ohne Abitur gaben 29 % an, großes Vertrauen in den Bundestag zu haben, unter Befragten mit Hochschulabschluss 41 %. Das ist ein Unterschied von 12 Prozentpunkten (95-%-Konfidenzintervall: 8 bis 16; n = 2.140; Umfragedaten, nur Zusammenhang)."

**Die Einheit ergibt sich aus der Variable:**

| Was du berichtest | Einheit |
|---|---|
| Mittelwert einer 0/1-Variable | Anteil, als Prozent zu lesen |
| Differenz zweier Anteile; Koeffizient einer 0/1-abhängigen Variable im linearen Modell | **Prozentpunkte** (nicht Prozent) |
| Koeffizient einer metrischen abhängigen Variable | Einheit dieser Variable |
| abhängige Variable logarithmiert, erklärende metrisch | 100 · b ≈ prozentuale Veränderung der abhängigen Variable je Einheit (nur für kleine b) |
| abhängige Variable metrisch, erklärende logarithmiert | b/100 ≈ Veränderung der abhängigen Variable in ihrer Einheit, wenn die erklärende um 1 % steigt |
| beide logarithmiert | b ≈ prozentuale Veränderung der abhängigen Variable, wenn die erklärende um 1 % steigt (Elastizität) |

Die Regeln für logarithmierte Variablen setzen den natürlichen Logarithmus voraus. Von 20 % auf 30 % ist ein Anstieg um 10 Prozentpunkte, aber um 50 Prozent.

## Koeffizienten als Unterschiede zwischen Fällen lesen

**Lies Regressionskoeffizienten als Unterschiede zwischen Fällen,** etwa: „Personen mit einem zusätzlichen Bildungsjahr berichten im Durchschnitt um 0,3 Punkte höheres Vertrauen, bei gleichem Alter und Geschlecht." Das vergleicht verschiedene Personen. Es sagt nicht, was geschähe, wenn eine Person ein Jahr mehr Bildung erhielte. Kausale Verben verwendest du nur, wenn dein [Design sie trägt](04e-quantitativ-schlussfolgern.md#kausale-aussagen-nur-mit-passendem-design).

**Der Achsenabschnitt** ist der vorhergesagte Wert, wenn alle erklärenden Variablen null sind. Das ist oft unsinnig (Einkommen null, Alter null) und dann nicht interpretierbar. Zentriere die Variablen, wenn du ihn deuten willst.

## Risiken absolut und relativ

**Berichte Risiken und Anteile absolut und relativ.** „20 % höheres Risiko" kann einen Anstieg von 5 auf 6 Fälle von 100 bedeuten. Nenne immer den Ausgangswert.

- **Odds Ratios aus logistischen Regressionen sind keine relativen Risiken.** Sie übertreiben den Unterschied, wenn das Ergebnis häufig ist. Übersetze sie in vorhergesagte Wahrscheinlichkeiten oder Prozentpunktdifferenzen (durchschnittliche Marginaleffekte). Odds Ratios aus Modellen mit unterschiedlichen Kontrollvariablen kannst du zudem nicht direkt vergleichen, selbst wenn die Kontrollen nicht mit der erklärenden Variable zusammenhängen. Durchschnittliche Marginaleffekte kannst du dagegen weitgehend vergleichen.
- **Relative Maße haben ihren Platz,** wenn sich der Ausgangswert zwischen Gruppen, Orten oder Zeiträumen unterscheidet, etwa bei der Wirksamkeit eines Impfstoffs. Berichte beides und lass die Leser:innen den Ausgangswert sehen.

## Worauf sich eine Zahl bezieht

- **Vergleiche Raten, nicht Summen, wenn Gruppen unterschiedlich groß sind.** 300 Fälle unter 1.000 Personen sind eine niedrigere Rate als 200 unter 500.
- **Jeder Prozentwert braucht seine Basis,** jede Rate auch ihren Zeitraum (pro Jahr? pro 1.000 Einwohner:innen?).
- **Nimm beim Vergleich von Risiken einen festen Nenner:** „7 von 1.000" gegenüber „12 von 1.000", nicht „1 von 143" gegenüber „1 von 83".
- **Achte auf die Rahmung.** „95 % überleben" und „5 % sterben" beschreiben dieselbe Tatsache und hinterlassen einen anderen Eindruck. Wähle eine neutrale Darstellung oder nenne beides.

## Bedingte Anteile richtig herum

**Der Anteil von X unter Y ist nicht der Anteil von Y unter X.** Ein Beispiel: 90 % aller Beschäftigten arbeiten Vollzeit. Teilzeitkräfte sind deutlich häufiger unzufrieden (30 % gegenüber 10 %). Trotzdem sind die meisten Unzufriedenen Vollzeitkräfte, nämlich 9 von 12. Dasselbe Muster zeigte sich 2021 in Großbritannien. Zeitweise entfiel die Mehrheit der Covid-Todesfälle auf Geimpfte, obwohl die Impfung das Sterberisiko stark senkte. Der Grund: Fast alle Älteren waren geimpft (Spiegelhalter 2024, Kap. 7).

**Entscheide in einer Kreuztabelle, innerhalb welcher Variable du prozentuierst.** Meist ist das die erklärende Variable, sodass jede verglichene Gruppe 100 % ergibt. Vermerke das in der Tabelle und formuliere den Satz entsprechend („Unter Frauen sind es 40 % …").

## Unsicherheit und Tests berichten

- **Gib zu jeder Analyse die Unsicherheit an** (Standardfehler oder Konfidenzintervall) **und die Fallzahl n.**
- **Nenne exakte p-Werte** statt nur Sternchen oder „p < 0,05".
- **Schreib „statistisch signifikant" aus.** Im Alltagsdeutsch heißt *signifikant* auch „bedeutsam". Alternativ kannst du sagen, ein Ergebnis sei von null unterscheidbar. Çetinkaya-Rundel und Hardin sprechen deshalb von *statistically discernible*.
- **Berichte alle Tests, die du für deine Hypothesen gerechnet hast,** auch die, die sie nicht bestätigt haben. Sag, wie viele Tests es insgesamt waren (siehe [Viele Tests](04d-quantitativ-analyse.md#viele-tests-subgruppen-abweichungen-vom-plan)).

## Tabellen

**Mach Tabellen lesbar:**

- klare Variablenbezeichnungen (nicht `v231_rec`) und Einheiten
- in Regressionstabellen die Referenzkategorie kategorialer Variablen
- n
- eine Anmerkung, was die Zahlen sind (Anteile, Mittelwerte, Koeffizienten; Standardfehler in Klammern, Konfidenzintervalle …)
- nichts, was niemand braucht. Ausführliche Ausgaben gehören in den [Anhang](../01-anforderungen/08-formales.md#anhang).

Ordne Kategorien nach ihrer Bedeutung: Antworten auf einer Skala (stimme zu … stimme nicht zu) in der Reihenfolge der Skala, andere Kategorien nach Größe, nie alphabetisch, nur weil die Software es so macht. Das gilt auch für Abbildungen.

## Abbildungen

**Jede Abbildung beantwortet eine Frage.** Ihr Titel oder ihre Beschriftung nennt den Befund („Vertrauen sinkt mit dem Alter"), nicht nur die Variablen.

**Zeig die Daten und ihre Streuung, nicht nur Mittelwerte.** Punktdiagramme, Histogramme und Boxplots mit Punkten sind informativer als bloße Balken mit Mittelwerten.

- Vergleichst du Verteilungen sehr unterschiedlich großer Gruppen, zeig Anteile (Prozent oder Dichte), keine Häufigkeiten. Sonst dominiert die größere Gruppe das Bild.
- Bei vielen Fällen oder wenigen verschiedenen Werten überlagern sich Punkte: Verwende Transparenz oder leichtes zufälliges Versetzen (*Jitter*).
- Balken statt Tortendiagramme, und nie 3D-Effekte.

**Verwende ehrliche Skalen.** Balken beginnen bei null. Verwende keine zwei y-Achsen. Logarithmische Skalen nimmst du nur, wenn Verhältnisse zählen, und beschriftest sie dann als solche. Liegen alle Werte in einem engen Bereich (etwa 86–99 %), verbergen Balken ab null die Unterschiede, und abgeschnittene Balken übertreiben sie. Nimm dann ein Punktdiagramm mit passender Achse.

**Beschrifte direkt, nenne Quelle und Stichprobe, zeig die Unsicherheit** (Fehlerbalken, Bänder) und sag, was die Balken bedeuten (Standardfehler oder 95-%-Konfidenzintervall). Fehlerbalken suggerieren eine scharfe Grenze, als wäre jeder Wert innerhalb gleich plausibel und jeder außerhalb unmöglich. Schattierte Bänder oder Darstellungen der ganzen Verteilung vermeiden diesen Eindruck.

**Setze Farbe mit Absicht ein,** lesbar für Menschen mit Farbsehschwäche und im Schwarz-Weiß-Druck. Für geordnete Kategorien nimm eine Farbe von hell nach dunkel statt unzusammenhängender Farben. Schrift muss lesbar sein.

**Zeig bei kleinen oder seltenen Gruppen das Rauschen.** Raten kleiner Einheiten (Kreise, Schulen, kleine Subgruppen) streuen zufallsbedingt stärker. Ein Diagramm der Rate gegen die Gruppengröße, mit dem zufällig zu erwartenden Bereich (*Funnel Plot*), verhindert, dass du Zufallsextreme als Befunde liest. Dasselbe gilt für Ranglisten: Wenn sich die Intervalle weit überlappen, ist die Reihenfolge weitgehend Zufall.

**Wenn du Regressionen berichtest, erwäge Koeffizientenplots statt Regressionstabellen im Haupttext,** mit der vollständigen Tabelle im Anhang.

---
<!-- nav -->

← [Schlussfolgern](04e-quantitativ-schlussfolgern.md) · [Kapitelübersicht](README.md) · [Startseite](../index.md) · [Schreiben und dokumentieren](04g-quantitativ-schreiben-und-dokumentieren.md) →
