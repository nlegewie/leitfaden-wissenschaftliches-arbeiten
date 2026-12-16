---
title: "3.4.1 Frage und Plan"
parent: "3.4 Quantitative Arbeiten"
grand_parent: "3 Arbeitstypen"
nav_order: 1
---

# Frage und Plan

*[Quantitative Arbeiten](04-quantitative-arbeiten.md) › Teil 1 von 7*

Diese Seite behandelt Aspekte und Arbeitsschritte vor der Analyse:

1. eine Frage, die du mit Daten beantworten kannst,
2. eine klar benannte Zielgröße,
3. ein Vergleich, der die beabsichtigte Aussage trägt, und
4. ein Plan, der festhält, was du prüfen willst.

## Welche Frage, welche Zielgröße?

**Beginne mit einer soziologischen Frage, nicht mit einem Datensatz oder einer Methode.** „Wie unterscheidet sich X zwischen Gruppen?" oder „Was erklärt X?" kommt vor „Ich möchte eine Regression rechnen".

**Sag, welche Art von Frage du stellst.** Jede Art verlangt ein anderes Vorgehen und erlaubt andere Schlüsse:

| Art der Frage | Beispiel | Worauf es ankommt |
|---|---|---|
| **Beschreiben** | Wie verbreitet ist X, wie hat es sich verändert, wie unterscheiden sich Gruppen? | Gute Daten über die richtige Population, saubere Messung |
| **Vorhersagen** | Wer wird voraussichtlich X tun? | Wie gut das Modell bei Fällen vorhersagt, die nicht in die Schätzung eingegangen sind |
| **Erklären** | Bewirkt X eine Veränderung in Y? | Ob die verglichenen Gruppen wirklich vergleichbar sind |

Dasselbe Verfahren kann allen drei Zielen dienen. Das Ziel entscheidet, wie du das Ergebnis liest. Für eine beschreibende Frage reichen oft Anteile, Mittelwerte und ihre Unterschiede zwischen Gruppen. Wenn du ein Modell schätzt, entscheidet das Ziel auch, was ein gutes Modell ist. Für eine Vorhersage zählt, wie gut das Modell neue Fälle vorhersagt (Trefferquote oder Vorhersagefehler). Für eine kausale Frage ist die Erklärungskraft (R²) nebensächlich. (Einordnen solltest du sie trotzdem (siehe [Größe, nicht nur Signifikanz](04f-quantitativ-zahlen-tabellen-abbildungen.md#größe-nicht-nur-signifikanz)).) Kausale Analysen sind anspruchsvoll und für eine Hausarbeit oder eine BA-Arbeit oft zu ambitioniert. **Eine gute beschreibende Arbeit ist besser als eine schwache kausale.**

> [!IMPORTANT]
> Bevor du irgendetwas rechnest, formuliere die **Zielgröße deiner Analyse** **in Worten, ohne jede Modellnotation**. Die Zielgröße (englisch *estimand*) ist der Vergleich, den du schätzen willst, nicht die abhängige Variable. Frage dich, über welche Einheiten, in welcher Population, welcher Vergleich, zu welchem Zeitpunkt stattfinden soll. Zum Beispiel:
>
> „Der Unterschied im Vertrauen in Institutionen zwischen ostdeutschen Befragten mit und ohne Vereinsmitgliedschaft, im Jahr 2023."
>
> Erst danach überlegst du, welches statistische Verfahren diese Größe unter welchen Annahmen schätzen kann. Für das Beispiel reicht ein Vergleich zweier Mittelwerte. Eine Regression brauchst du erst, wenn du etwa Alter oder Bildung konstant halten willst. 
>
> Wenn du den Satz zur Zielgröße nicht formulieren kannst, hast du meist noch keine Forschungsfrage, sondern nur ein Thema oder eine Variablenliste.

<details markdown="1">
<summary markdown="span"><b>Vertiefung:</b> Warum der Umweg über die Zielgröße lohnt</summary>

<br>

Der Umweg über die Definition der Zielgröße trennt die theoretische Frage von der statistischen Technik. Er macht sichtbar, welche Annahmen zwischen der Größe liegen, die dich eigentlich interessiert, und den Werten, die du mit Hilfe deiner Daten und Analyseverfahren konkret berechnest. Oft zeigt sich dabei, dass ein Wert gar nicht die Größe schätzt, nach der die Frage verlangt. Der Gedanke stammt aus Lundberg, Johnson und Stewart (2021), *What Is Your Estimand?* (siehe [Weiterführende Literatur](../04-nachschlagen/04-weiterfuehrende-literatur.md#zu-forschungsfrage-design-und-analyse)).

</details>

## Beantwortbar mit Daten, an die du rankommst

**Prüfe, ob es Daten gibt, bevor du dich auf ein Thema festlegst.** Für manche Fragen gibt es keinen zugänglichen Datensatz, mit dessen Hilfe man diese beantworten könnte. Ein typischer Fall ist die Frage, *warum* sich etwas über die Zeit verändert hat: Ein Trend allein verrät seine Ursache nicht, und oft existieren sehr viele mögliche Erklärungen. Schon eine Veränderung festzustellen setzt voraus, dass du vergleichbare Daten von vorher und nachher hast. Manche Datensätze brauchen außerdem Wochen bis zur Freigabe (siehe [Daten finden oder erheben](04b-quantitativ-daten-finden-und-erheben.md#worauf-du-achten-solltest)).

**Halte den Umfang klein.** Eine klare Frage, gut beantwortet, ist mehr wert als fünf Fragen, oberflächlich behandelt. Eine Hausarbeit beantwortet in der Regel eine Frage mit einer Hauptanalyse.

## Welcher Vergleich trägt welche Aussage?

Ob du verallgemeinern und von Ursachen sprechen darfst, entscheidet sich nicht in der Analyse, sondern im Design. Zwei Fragen helfen: Hast du eine Zufallsstichprobe? Und wurde die erklärende Variable zufällig zugeteilt?

| | Erklärende Variable **zufällig zugeteilt** (Experiment) | Erklärende Variable **nicht zufällig zugeteilt** (Beobachtungsdaten) |
|---|---|---|
| **Zufallsstichprobe** | Kausalaussage und Verallgemeinerung auf die Population möglich (selten) | Verallgemeinerung möglich, Kausalaussage nicht ohne weitere Annahmen (typisch für ALLBUS, ESS, SOEP, ...) |
| **keine Zufallsstichprobe** | Kausalaussage für die Teilnehmenden, Verallgemeinerung braucht ein eigenes Argument | Weder noch: Zusammenhänge in der untersuchten Gruppe (typisch für eigene Online-Umfragen) |

Die meisten studentischen Arbeiten liegen in der rechten Spalte. Das ist kein Mangel, solange die Schlüsse dazu passen (siehe [Schlussfolgern](04e-quantitativ-schlussfolgern.md#kausale-aussagen-nur-mit-passendem-design)).

## Hypothesen vorab festhalten

**Entscheide, ob deine Untersuchung konfirmatorisch oder explorativ ist, und sag es in der Arbeit.**

- *Konfirmatorisch* heißt: Du prüfst Hypothesen, die vorher feststanden.
- *Explorativ* heißt: Du schaust dich in den Daten um und gewinnst neue Hypothesen.

Eine explorative Arbeit formuliert statt Hypothesen offene Forschungsfragen. Halte dann fest, welche Vergleiche du dir ansiehst und wie du kodierst.

Beides ist legitim. Problematisch ist nur, explorativ vorzugehen und das Ergebnis dann so darzustellen, als hättest du es von Anfang an vorhergesagt (im Englischen *HARKing*, „hypothesising after the results are known"). Was sich dadurch in der Analyse ändert, steht unter [Viele Tests, Subgruppen, Abweichungen vom Plan](04d-quantitativ-analyse.md#viele-tests-subgruppen-abweichungen-vom-plan).

Sofern du konfirmatorisch arbeiten willst: **Leite deine Hypothesen aus der Theorie ab und halte sie fest, bevor du Ergebnisse siehst.** Sag, welche Richtung du erwartest und warum (siehe [Theoretischer Rahmen](../01-anforderungen/04-begriffe.md#der-theoretische-rahmen)). Schreib sie früh und mit Datum auf. Bei einer Abschlussarbeit gehören sie ins [Exposé](../01-anforderungen/01-formate.md#exposés).

**Plane die Analyse, bevor du sie rechnest.** Halte fest, welche Vergleiche dich interessieren, welche Kontrollvariablen du gegebenenfalls aufnimmst, wie du zentrale Variablen kodierst und welche Fälle du ausschließt. Viele kleine Entscheidungen, die erst nach einem Blick auf die Ergebnisse fallen, schieben Befunde in Richtung Signifikanz, auch ohne böse Absicht.

<details markdown="1">
<summary markdown="span"><b>Vertiefung (vor allem für MA-Arbeiten):</b> Präregistrierung</summary>

<br>

Du kannst deinen Analyseplan vorab mit Zeitstempel hinterlegen, etwa beim Open Science Framework (osf.io). Eine Präregistrierung nennt Hypothesen, Daten, Variablen, Fallauswahl und die geplanten Modelle ([einen Leitfaden findest du hier](https://www.cos.io/initiatives/prereg)). Abweichungen davon sind erlaubt. Du benennst und begründest sie aber in der Arbeit. Ein datierter Analyseplan im Anhang ist zwar nicht gleichwertig, aber ist in vielen Fällen vollkommen in Ordnung (vor allem für Hausarbeiten und Ba-Arbeiten).

</details>

## Von Anfang an im Skript arbeiten

**Rechne in einem Skript (R, Stata, SPSS-Syntax, Python), nicht durch Klicken.** Jede Zahl in deiner Arbeit sollte aus einem Skript stammen. Warum das wichtig ist, zeigt ein bekanntes Beispiel. Reinhart und Rogoff (2010) veröffentlichten einen einflussreichen ökonomischen Aufsatz zur Staatsverschuldung. Ein Doktorand rechnete ihn für eine Seminaraufgabe nach. Er fand unter anderem einen Tabellenkalkulationsfehler, durch den fünf Länder in der Berechnung fehlten (Herndon, Ash und Pollin 2014). Ein Skript macht solche Fehler auffindbar.

- **Lass die Rohdaten unangetastet.** Arbeite mit einer Kopie. Alle Umkodierungen macht das Skript.
- **Gliedere und kommentiere das Skript:** Datenaufbereitung, Deskription, Analyse, Abbildungen. Es muss nach einem Neustart von oben bis unten durchlaufen.
- **Setze einen Startwert,** wenn irgendetwas durch Zufall generiert wird (z.B. Bootstrap, Simulation, multiple Imputation, Zufallsauswahl), in R mit `set.seed()`, und nenne ihn, damit jede Zahl exakt reproduzierbar ist.
- **Notiere Software- und Paketversionen** (in R etwa mit `sessionInfo()`). Sie gehören in die [Dokumentation](04g-quantitativ-schreiben-und-dokumentieren.md#dokumentation).

---
<!-- nav -->

← [Quantitative Arbeiten (Übersicht)](04-quantitative-arbeiten.md) · [Kapitelübersicht](README.md) · [Startseite](../index.md) · [Daten finden oder erheben](04b-quantitativ-daten-finden-und-erheben.md) →
