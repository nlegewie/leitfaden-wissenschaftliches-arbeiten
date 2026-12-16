---
title: "3.4.4 Analyse"
parent: "3.4 Quantitative Arbeiten"
grand_parent: "3 Arbeitstypen"
nav_order: 4
---

# Analyse

*[Quantitative Arbeiten](04-quantitative-arbeiten.md) › Teil 4 von 7*

Die Hinweise auf dieser Seite gelten für konfirmatorische und explorative Analysen gleichermaßen. Eine Ausnahme gibt es: Wie du mit vielen Tests, Subgruppen und Abweichungen vom Plan umgehst und wie du dann p-Werte liest, hängt davon ab, ob deine Hypothesen vorher feststanden. Das steht unter [Viele Tests, Subgruppen, Abweichungen vom Plan](#viele-tests-subgruppen-abweichungen-vom-plan). Ob deine Arbeit konfirmatorisch oder explorativ ist, hast du [in der Planung](04a-quantitativ-frage-und-plan.md#hypothesen-vorab-festhalten) entschieden.

## Erst anschauen, dann rechnen

**Geh in dieser Reihenfolge vor: erst einzelne Variablen, dann Zusammenhänge zwischen zwei Variablen, dann, falls deine Frage es verlangt, Analysen mit mehreren Variablen.** Oft beantwortet schon der zweite Schritt deine Frage. Viele Fehler zeigen sich schon in einem einfachen Histogramm oder einer Häufigkeitstabelle: Kodierfehler, nicht als fehlend markierte Codes wie 99, stark schiefe Verteilungen. Sehr unterschiedliche Muster können denselben Mittelwert, dieselbe Standardabweichung und dieselbe Korrelation haben. Erst eine Abbildung zeigt den Unterschied.

Berichte Mittelwerte, Anteile und Effektstärken (etwa Prozentpunktdifferenzen, Cohens d, Cramérs V) auch dann, wenn du anschließend testest. Sie beschreiben deine Daten, unabhängig davon, wie die Stichprobe zustande kam. Ob sie über deine Stichprobe hinaus gelten, sagen sie allerdings nicht.

## Maßzahlen passend zur Verteilung

- **Median für den typischen Fall bei schiefen Variablen** wie Einkommen. Der Mittelwert bleibt die richtige Zahl, wenn es um Summen geht, etwa Steueraufkommen oder Kosten pro Kopf.
- **Anteile für kategoriale Variablen.** Unterschiede zwischen Anteilen gibst du in Prozentpunkten an (siehe [Der vollständige Ergebnissatz](04f-quantitativ-zahlen-tabellen-abbildungen.md#der-vollständige-ergebnissatz)).
- **Berichte neben dem Zentrum auch die Streuung** (Interquartilsabstand oder Standardabweichung). Prüfe außerdem, ob wenige Extremwerte das Ergebnis treiben.
- **Gewichte nach Bevölkerungsgröße, wenn deine Einheiten unterschiedlich groß sind.** Der einfache Durchschnitt über Kreise, Länder oder Schulen ist nicht der Durchschnitt pro Person: Ein Kreis mit 50.000 Einwohner:innen zählt dann so viel wie einer mit 500.000. Wenn deine Frage Menschen betrifft, gewichte nach Bevölkerung.

## Passt das Verfahren zu deinen Daten?

**Nimm das einfachste Verfahren, das deine Frage beantwortet.** Eine Regression ist nicht der Normalfall, sondern ein Werkzeug für bestimmte Fragen. Viele Fragen beantwortest du mit einer gut erklärten Kreuztabelle, einem Vergleich von Anteilen oder Mittelwerten oder einer Korrelation. Das gilt besonders für Hausarbeiten. Einfache Verfahren haben zwei Vorteile: Du machst weniger Fehler, und deine Leser:innen verstehen das Ergebnis sofort. Ein aufwendiges Verfahren bringt keinen Pluspunkt, wenn ein einfaches die Frage ebenso gut beantwortet.

| Deine Frage | Oft reicht |
|---|---|
| Wie verbreitet ist X? | Anteil oder Mittelwert mit Konfidenzintervall |
| Unterscheiden sich Gruppen in einem kategorialen Merkmal? | Kreuztabelle, Differenz in Prozentpunkten, χ²-Test |
| Unterscheiden sich Gruppen in einem metrischen Merkmal? | Vergleich von Mittelwerten oder Medianen, t-Test |
| Hängen zwei geordnete oder metrische Merkmale zusammen? | Streudiagramm, Korrelation (Pearson oder Spearman) |
| Hat sich X über die Zeit verändert? | Werte je Jahr als Linie, Differenz zwischen Zeitpunkten |

**Eine Regression brauchst du vor allem in drei Fällen:** (1) Du willst einen Zusammenhang beschreiben, während du andere Merkmale konstant hältst. (2) Du willst mehrere erklärende Variablen zugleich betrachten. (3) Du willst vorhersagen. Berichte auch dann zuerst den einfachen Vergleich. Er zeigt, wie viel die Kontrollvariablen am Ergebnis ändern.

> [!WARNING]
> Prüfe, ob ein Verfahren tatsächlich das misst, was du wissen willst, und ob es zum **Skalenniveau** deiner Variablen passt. Beispiel: **Cramérs V** behandelt beide Variablen als **nominal** und ignoriert die **Reihenfolge** ordinaler Kategorien. Ein Muster, in dem die Zustimmung mit der Bildung stetig steigt, und ein Muster ohne jede Ordnung können denselben Wert ergeben. Für ordinale Variablen eignen sich Rangkorrelationen (Spearmans ρ, Kendalls τ) oder Modelle für geordnete Kategorien besser.

<details markdown="1">
<summary markdown="span"><b>Vertiefung:</b> Technisch sauber rechnen</summary>

<br>

- **t-Test:** Verwende standardmäßig den **Welch-Test**. Er setzt keine gleichen Varianzen in den Gruppen voraus. In R ist er bei `t.test()` bereits voreingestellt.
- **χ²-Test:** Prüfe, ob die **erwarteten Zellhäufigkeiten** groß genug sind. Die übliche Faustregel: alle mindestens 5 (etwas großzügiger: höchstens 20 % der Zellen unter 5, keine unter 1). Bei kleinen Stichproben ist das oft nicht der Fall. In R zeigt `chisq.test(...)$expected` die erwarteten Häufigkeiten. R warnt außerdem mit „Chi-squared approximation may be incorrect". Fasse dann inhaltlich sinnvolle Kategorien zusammen oder verwende den **exakten Test nach Fisher** (`fisher.test()`).

</details>

## Kontrollvariablen begründen

Kontrollvariablen brauchst du nur, wenn du einen Zusammenhang bei gleichbleibenden anderen Merkmalen betrachten willst. Für eine beschreibende Frage brauchst du oft keine.

**Wähle Kontrollvariablen nach Überlegung, nicht danach, was im Datensatz steht.** Frag bei jeder Kontrolle: Könnte sie sowohl meine erklärende als auch meine abhängige Variable beeinflussen? Dann ist sie ein Confounder (eine Drittvariable, die beide beeinflusst) und gehört in die Analyse.

**Kontrollieren geht auch ohne Regression.** Bei einer oder zwei kategorialen Kontrollvariablen kannst du den Vergleich getrennt in jeder Kategorie rechnen, etwa getrennt für Ost und West. Das ist oft anschaulicher als ein Koeffizient.

- **Kontrolliere nicht für Variablen, die auf dem Wirkungsweg liegen** (Mediatoren) oder Folgen der abhängigen Variable sind, es sei denn, genau das ist deine Frage. Was du konstant hältst, entscheidet, welche Frage du beantwortest.
- **Kontrollieren kann einen Zusammenhang auch vergrößern.** Ein Confounder, der in die Gegenrichtung wirkt, verdeckt einen Teil des Zusammenhangs, bis du ihn konstant hältst.
- **Kontrolle für beobachtete Variablen schließt Verzerrung durch unbeobachtete nicht aus.**

**Prüfe, ob sich die verglichenen Gruppen in den Kontrollvariablen überhaupt überlappen,** und berichte, wie viele Fälle den Vergleich tragen.

**Wirf nicht alle verfügbaren Variablen ins Modell, um zu sehen, was signifikant wird.** Das erzeugt Zufallsbefunde.

<details markdown="1">
<summary markdown="span"><b>Vertiefung:</b> Überlappung und automatische Variablenauswahl</summary>

<br>

**Überlappung.** Kreuztabelliere deine erklärende Variable mit jeder wichtigen Kontrolle, bevor du adjustierst. Ein Beispiel ist eine Studie zu russischem Fernsehen in der Ukraine. Fast alle Befragten nahe der Grenze empfingen den Sender, weiter entfernt fast niemand. Der um die Entfernung adjustierte Vergleich beruhte deshalb auf den wenigen Fällen, die aus dem Muster fielen: 33 von 358 Befragten (aufbereitet bei Llaudet und Imai 2023, Kap. 5). Sag es auch, wenn das Modell in Kombinationen von Merkmalen extrapolieren muss, die in den Daten kaum vorkommen.

**Schrittweise Auswahl.** Automatische Verfahren (*stepwise*), die Variablen nach p-Werten oder Anpassungsmaßen aufnehmen und entfernen, dienen bestenfalls der Vorhersage. Die p-Werte des Endmodells sind nicht mehr gültig.

</details>

## Sind die Beobachtungen unabhängig?

**Standardfehler und p-Werte setzen voraus, dass jeder Fall unabhängige Information beiträgt.** Schüler:innen derselben Schule, Personen im selben Haushalt, wiederholte Antworten derselben Person oder Befragte derselben interviewenden Person sind einander ähnlicher als zufällig gewählte Fälle. Wenn du über Freund:innen von Freund:innen rekrutierst, erhältst du ebenfalls ähnliche Personen. Behandelst du solche Fälle als unabhängig, werden Intervalle zu schmal und p-Werte zu klein.

- **Verwende geclusterte Standardfehler oder ein Mehrebenenmodell** und sag, welches. Geclusterte Standardfehler brauchen viele Cluster (Faustregel: mehrere Dutzend). Bei wenigen Ländern oder Schulen sind sie unzuverlässig. Sag das dann, oder nimm die Cluster als feste Effekte ins Modell auf. Dann kannst du allerdings keine Merkmale der Cluster selbst (etwa Ländermerkmale) untersuchen. Auch Mehrebenenmodelle brauchen genügend Cluster.
- **Analysiere gepaarte Daten als Paare.** Manchmal misst du dieselben Einheiten zweimal (vorher und nachher, beide Partner:innen eines Paares, zwei Klausuren pro Person). Rechne dann mit den Differenzen innerhalb der Paare, statt zwei Gruppen zu vergleichen, als wären sie unabhängig. Das macht den Vergleich meist deutlich genauer.

## Modellannahmen prüfen

**Wenn du eine Regression rechnest, prüfe ihre Annahmen, so weit es geht, grafisch:** Residuenplots für Linearität, Streuung und einflussreiche Fälle. Kollinearität zwischen erklärenden Variablen prüfst du über Korrelationen oder Varianzinflationsfaktoren (VIF). Nicht alle Annahmen wiegen gleich:

- **Linearität und unabhängige Beobachtungen** sind am wichtigsten.
- **Normalverteilte Residuen** spielen in größeren Stichproben kaum eine Rolle. Ein formaler Normalverteilungstest bringt wenig.
- **Ungleiche Streuung der Residuen** (Heteroskedastizität): Verwende robuste Standardfehler und sag, welche.
- **Binäre abhängige Variable:** Prüfe bei einem linearen Wahrscheinlichkeitsmodell, ob die vorhergesagten Werte zwischen 0 und 1 bleiben, oder verwende ein Modell, das das garantiert (logistische Regression).
- **Stark korrelierte erklärende Variablen** machen einzelne Koeffizienten und ihre p-Werte schwer interpretierbar, schaden aber Vorhersagen nicht.
- **Einflussreiche Fälle:** Prüfe, ob sich das Ergebnis ändert, wenn du sie herausnimmst, und berichte beides (siehe [Ausreißer](04c-quantitativ-daten-pruefen.md#ausreißer-nicht-stillschweigend-löschen)).

## Unsicherheit und Inferenz

Wie du Unsicherheit in der Arbeit berichtest, steht unter [Unsicherheit und Tests berichten](04f-quantitativ-zahlen-tabellen-abbildungen.md#unsicherheit-und-tests-berichten). Hier geht es darum, was Standardfehler, Konfidenzintervalle und p-Werte bedeuten.

### Woher kommt der Zufall?

**Sag, woher der Zufall in deiner Analyse stammt.** Davon hängt ab, worüber deine Intervalle und Tests etwas aussagen (vgl. die Tabelle unter [Welcher Vergleich trägt welche Aussage?](04a-quantitativ-frage-und-plan.md#welcher-vergleich-trägt-welche-aussage)):

- **aus einer Zufallsstichprobe:** Dann sagt das Intervall etwas über die Population, aus der die Stichprobe stammt.
- **aus zufälliger Zuteilung in einem Experiment:** Dann sagt es etwas über die Teilnehmenden. Ein signifikanter Effekt in einem Experiment mit Freiwilligen oder ausgewählten Schulen ist noch kein Ergebnis über alle Schüler:innen.
- **aus einem angenommenen Modell:** Wenn deine Daten alle Einheiten umfassen (alle EU-Staaten, alle Kreise, alle Wahlen), gibt es keine Stichprobe. Standardfehler beziehen sich dann auf einen gedachten Prozess, der auch andere Ergebnisse hätte hervorbringen können. Sag das, oder verzichte auf Inferenz und beschreibe.
- **aus gar keinem Zufallsmechanismus (Gelegenheitsstichprobe):** Dann beschreibt ein Test nur, was wäre, wenn sich die Stichprobe wie eine Zufallsstichprobe verhielte. Der p-Wert erlaubt keinen direkten Schluss auf „die Studierenden in Deutschland". Schreib nicht „signifikant, also gibt es den Unterschied in der Bevölkerung", sondern etwa: „Unter der Annahme, dass sich die Stichprobe hier wie eine Zufallsstichprobe verhält, wäre ein Unterschied dieser Größe unwahrscheinlich, wenn es keinen gäbe (p = 0,03)." Wie du die Verzerrung solcher Stichproben abschätzt, steht unter [Daten prüfen](04c-quantitativ-daten-pruefen.md#verzerrung-einer-gelegenheitsstichprobe-abschätzen).

### p-Werte richtig lesen

> [!IMPORTANT]
> Ein p-Wert ist die Wahrscheinlichkeit, ein mindestens so extremes Ergebnis wie das beobachtete zu erhalten, **wenn** die Nullhypothese und alle übrigen Annahmen des Modells zuträfen. Er ist **nicht** die Wahrscheinlichkeit, dass die Hypothese stimmt, und nicht die Wahrscheinlichkeit, dass das Ergebnis „durch Zufall entstanden" ist. Er misst, wie überraschend Daten wie deine wären, wenn es den vermuteten Unterschied nicht gäbe und alle Modellannahmen stimmten. Je kleiner der p-Wert, desto schlechter passen die Daten zu dieser Annahme. Ein p-Wert nahe 0,05 ist nur schwache Evidenz.

### Konfidenzintervalle richtig lesen

**Ein 95-%-Konfidenzintervall heißt nicht: „Der wahre Wert liegt mit 95 % Wahrscheinlichkeit in diesem Intervall."** Sondern: Bei wiederholter Stichprobenziehung enthielten 95 % der so gebildeten Intervalle den wahren Wert, *vorausgesetzt, die Stichprobe unterscheidet sich von der Population nur durch Zufall*. Kürzer: Das Intervall enthält die Werte, die bei diesem Niveau mit deinen Daten vereinbar sind, sofern das Modell stimmt (daher auch *Kompatibilitätsintervall*). Es bezieht sich auf einen Populationswert wie einen Mittelwert, nicht auf Einzelne. Ein 95-%-Intervall für das Durchschnittseinkommen enthält nicht die Einkommen von 95 % der Menschen.

**Ein Konfidenzintervall ist eine Untergrenze deiner Unsicherheit.** Es erfasst nur den Zufallsfehler der Stichprobenziehung. Nichtteilnahme, Messfehler und ein fehlerhafter Auswahlrahmen sind nicht enthalten und schrumpfen mit größerem n kaum. Diskutiere sie gesondert. Auch die Unsicherheit über die Wahl des Modells steckt nicht im Intervall: Verschiedene vertretbare Modelle derselben Daten können Intervalle liefern, die sich nicht einmal überlappen.

### „Nicht signifikant" heißt nicht „kein Effekt"

**Statistisch signifikant ist nicht dasselbe wie wichtig, und nicht signifikant nicht dasselbe wie kein Effekt.** Ein nicht signifikantes Ergebnis kann heißen, dass die Stichprobe zu klein war, um einen Unterschied zu erkennen. Berichte, mit welchem Wertebereich deine Daten vereinbar sind. Umgekehrt ist ein statistisch signifikanter Unterschied nicht automatisch groß (siehe [Größe, nicht nur Signifikanz](04f-quantitativ-zahlen-tabellen-abbildungen.md#größe-nicht-nur-signifikanz)).

## Viele Tests, Subgruppen, Abweichungen vom Plan

**Jeder zusätzliche Test erhöht die Chance auf einen Zufallsbefund.** Auch wenn nirgends ein echter Unterschied besteht, wird jeder Test auf dem 5-%-Niveau mit 5 % Wahrscheinlichkeit (eins von zwanzig) „signifikant". Bei zehn unabhängigen Tests liegt die Wahrscheinlichkeit für mindestens einen solchen Fehlalarm bei etwa 40 %. Das gilt für Subgruppen, alternative abhängige Variablen und alternative Kodierungen gleichermaßen.

Was daraus folgt, hängt davon ab, ob deine Hypothesen vorher feststanden:

| | Konfirmatorisch | Explorativ |
|---|---|---|
| **Hypothesen** | vorab festgehalten, mit Richtung | entstehen beim Analysieren |
| **Zahl der Tests** | auf die Hypothesen beschränkt; Korrektur, wenn mehrere Tests dieselbe Hypothese prüfen (mehrere abhängige Variablen, Subgruppen, Kodierungen); Bonferroni (Signifikanzniveau durch die Zahl der Tests teilen) ist einfach, aber streng; das Holm-Verfahren schützt ebenso gut und findet nie weniger echte Unterschiede | alle Tests zählen, auch die verworfenen; Korrektur oder ausdrücklich als vorläufig kennzeichnen |
| **Einseitig oder zweiseitig** | zweiseitig, außer eine Richtung stand vorab begründet fest | zweiseitig |
| **Muster, die dir erst in den Daten auffallen** | gehören nicht zur Prüfung; als Zusatzbefund kennzeichnen | explorativer Befund, noch nicht geprüft; Hypothese für neue Daten |
| **p-Werte** | wie oben beschrieben lesbar | nur als grobe Orientierung, nicht als Bestätigung |
| **Berichten** | Abweichungen vom Plan benennen und begründen | als explorativ ausweisen, alle Analysen nennen |

**Muster, die dir erst beim Hinsehen auffallen, kannst du nicht an denselben Daten testen.** Wenn dir ein Cluster oder ein Unterschied ins Auge springt, sagt ein Test darauf wenig: Ein anderes Muster an anderer Stelle wäre dir genauso aufgefallen.

**Vergleiche Subgruppen direkt.** „Bei Frauen signifikant, bei Männern nicht signifikant" zeigt nicht, dass sich der Zusammenhang zwischen Frauen und Männern unterscheidet. Der Unterschied zwischen „signifikant" und „nicht signifikant" ist oft selbst nicht signifikant. Teste den Unterschied direkt: Berechne, wie stark sich der Zusammenhang zwischen den Subgruppen unterscheidet, und gib dafür ein Intervall an. In einer Regression geht das mit einem Interaktionsterm.

**Bleib beim Plan, und sag es, wenn du abweichst.** Kleine Entscheidungen nach einem Blick auf die Ergebnisse (wann du aufhörst zu erheben, welche Fälle du ausschließt, welche Kontrollen du ergänzt, wie du eine Variable gruppierst) schieben Befunde in Richtung Signifikanz. Probiere nicht viele Spezifikationen aus, um nur die zu berichten, die „funktioniert". Wenn du erst nach einem Blick auf die Daten auf einen einseitigen Test umsteigst, verdoppelst du die Rate falscher Befunde.

## Belastbarkeit prüfen

**Prüfe in Robustheitsprüfungen Entscheidungen, die auch anders hätten ausfallen können** (andere Kodierung, andere Stichprobenabgrenzung, anderes Verfahren). Berichte die Ergebnisse, mindestens im Anhang. Wie viel solche Entscheidungen ausmachen, zeigt eine Studie von Breznau et al. (2022). Dort prüften 73 Forschungsteams mit denselben Daten dieselbe Hypothese: ob Einwanderung die Unterstützung für Sozialpolitik verringert. Jedes Team traf andere, jeweils vertretbare Entscheidungen, und die Ergebnisse lagen weit auseinander.

<details markdown="1">
<summary markdown="span"><b>Vertiefung (vor allem für MA-Arbeiten):</b> Bootstrap und Permutationstest</summary>

<br>

Wo die Standardformeln zweifelhaft sind, kannst du Standardfehler und Intervalle per **Bootstrap** gewinnen: Du ziehst wiederholt mit Zurücklegen aus deinen eigenen Daten und schaust, wie stark die Schätzung schwankt. Ein **Permutationstest** mischt die Gruppenzugehörigkeit neu und prüft so einen Unterschied zwischen zufällig zugeteilten Gruppen. Vergleiche das Ergebnis mit dem konventionellen Intervall.

Beides ist kein Heilmittel für eine kleine oder nicht repräsentative Stichprobe: Der Bootstrap kann nur so gut sein wie die Stichprobe, aus der er zieht. Er funktioniert schlecht bei sehr wenigen Fällen oder sehr seltenen Ereignissen. Bei geclusterten Daten musst du ganze Cluster ziehen.

</details>

<details markdown="1">
<summary markdown="span"><b>Vertiefung (vor allem für MA-Arbeiten):</b> Vorhersagen gegen eine naive Vergleichsgröße prüfen</summary>

<br>

Wenn deine Frage eine Vorhersage ist, berichte, wie viel besser dein Modell vorhersagt als der Gesamtdurchschnitt oder die häufigste Kategorie. Prüfe das idealerweise an Daten, die nicht in die Schätzung eingegangen sind. Ein Modell, das 70 % der Fälle richtig einordnet, beeindruckt wenig, wenn ohnehin 65 % in eine Kategorie fallen.

Ist eine Kategorie selten, verdeckt die Gesamttrefferquote, wie es den seltenen Fällen ergeht. Berichte getrennt, wie viele der tatsächlichen Fälle jeder Kategorie das Modell richtig erkennt, und nenne den Schwellenwert, mit dem du vorhergesagte Wahrscheinlichkeiten in Kategorien übersetzt hast.

</details>

---
<!-- nav -->

← [Daten prüfen und aufbereiten](04c-quantitativ-daten-pruefen.md) · [Kapitelübersicht](README.md) · [Startseite](../index.md) · [Schlussfolgern](04e-quantitativ-schlussfolgern.md) →
