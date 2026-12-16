# Karte der App-Dateien

Automatisch erzeugt von `tools/build.py` – nicht von Hand ändern.

Die App ist **eine** Datei (`app.html` bzw. `index.html`), die beim Bauen aus diesen Teilen zusammengesetzt wird.
Für eine Änderung brauchst du meist nur **einen** Teil. Suche hier nach dem Stichwort (z. B. „Kniebeuge“, „VBT“, „Export“) oder dem Funktionsnamen.

| Datei | Größe | Inhalt |
|---|---|---|
| `000_kopf.html` | 1 KB (~0k Tokens) | Seitenaufbau (HTML) |
| `010_design-basis.css` | 37 KB (~10k Tokens) | Ritter-Plakate (Battles, Monster, Fehde, Chronik) |
| `020_design-basis-2.css` | 31 KB (~9k Tokens) | Aussehen (CSS) |
| `030_seitenaufbau.html` | 27 KB (~7k Tokens) | Seitenaufbau (HTML) |
| `040_start-skript.js` | 0 KB (~0k Tokens) | Programmlogik |
| `050_quellen.js` | 3 KB (~1k Tokens) | Quellen |
| `060_mathe-vom-1rm.js` | 4 KB (~1k Tokens) | Mathe (RTS-Tabelle, Wdh + (10−RPE) → % vom 1RM) |
| `070_uebungspool.js` | 9 KB (~2k Tokens) | Übungspool (nach Bewegungen) |
| `080_aufwaermen-prehab.js` | 7 KB (~2k Tokens) | Aufwärmen & Prehab |
| `090_plan.js` | 14 KB (~4k Tokens) | Plan |
| `092_hauptuebungen-varianten.js` | 20 KB (~6k Tokens) | Hauptübungen: Varianten-Bibliothek (Pascal: RNG4, RNG klassisch, RnG Hypertrophie, 3-Tage) + Empfehlungen |
| `096_vena-testplan.js` | 6 KB (~1k Tokens) | Programmlogik |
| `097_plan-wechsel.js` | 3 KB (~0k Tokens) | Plan-Wechsel per Knopf (Kopfzeile „⇄ Plan“) |
| `100_belastung-anpassen-sofort-fuer.js` | 4 KB (~1k Tokens) | Belastung anpassen: sofort für den Rest des Blocks |
| `110_cue-des-tages.js` | 4 KB (~1k Tokens) | Cue des Tages |
| `120_zustand.js` | 0 KB (~0k Tokens) | Zustand |
| `130_speichern.js` | 4 KB (~1k Tokens) | Speichern |
| `140_log-helfer.js` | 1 KB (~0k Tokens) | Log-Helfer |
| `150_render-training.js` | 11 KB (~3k Tokens) | Render: Training |
| `160_vbt.js` | 3 KB (~0k Tokens) | VBT |
| `170_verlauf-prs.js` | 14 KB (~4k Tokens) | Verlauf / PRs |
| `180_render-training.js` | 22 KB (~6k Tokens) | Render: Training |
| `185_tagesfeedback.js` | 6 KB (~1k Tokens) | Tagesfeedback: was ist heute von den Erwartungen abgewichen + Learnings (automatisch und selbst eingetragen) |
| `186_qwik-screenshot.js` | 10 KB (~3k Tokens) | Programmlogik |
| `187_maxxing.js` | 6 KB (~1k Tokens) | Programmlogik |
| `190_render-fortschritt.js` | 6 KB (~1k Tokens) | Render: Fortschritt |
| `200_render-vbt.js` | 10 KB (~3k Tokens) | Render: VBT |
| `210_render-block-check.js` | 2 KB (~0k Tokens) | Render: Block-Check |
| `220_render-einstellungen.js` | 3 KB (~1k Tokens) | Render: Einstellungen |
| `230_render-wissen.js` | 0 KB (~0k Tokens) | Render: Wissen |
| `240_regeln-in-eigenen-worten.js` | 33 KB (~9k Tokens) | Regeln (IPF Technische Regeln, BVDK-Übersetzung Stand 16.03.2025) – in eigenen Worten zusammengefasst |
| `250_render-uebungen.js` | 11 KB (~3k Tokens) | Render: Übungen (Prehab & Pool) |
| `252_render-hauptuebungen.js` | 8 KB (~2k Tokens) | Render: Hauptübungen (Varianten wählen, Sätze/Wdh/RPE, Reihenfolge, Bibliothek mit Empfehlungen) |
| `260_render-uebungen-daten-ins.js` | 43 KB (~12k Tokens) | Programmlogik |
| `270_in-season-deine-belegung.js` | 1 KB (~0k Tokens) | In-Season: deine Belegung von Pascals Platzhaltern |
| `280_plaene-zyklen.js` | 4 KB (~1k Tokens) | Pläne & Zyklen |
| `290_plaene-zyklen-daten-svs.js` | 22 KB (~6k Tokens) | Programmlogik |
| `300_plaene-zyklen-2.js` | 10 KB (~3k Tokens) | Programmlogik |
| `310_saison-ziele-wettkampf-plaene.js` | 13 KB (~3k Tokens) | Saison: Ziele, Wettkampf, Pläne, Archiv, Export |
| `320_rangliste-geklettert-effekt-bild.js` | 22 KB (~6k Tokens) | Rangliste geklettert: Effekt + Bild wie bei geknackten Zielen |
| `330_pr-momente.js` | 6 KB (~1k Tokens) | PR-Momente |
| `340_tageskopf-tagesabschluss.js` | 5 KB (~1k Tokens) | Tageskopf & Tagesabschluss |
| `350_tiefe-messer.js` | 12 KB (~3k Tokens) | Tiefe-Messer (IPF/BVDK-Regel Kniebeuge) |
| `360_automatische-erkennung.js` | 12 KB (~3k Tokens) | Automatische Erkennung (MediaPipe Pose Landmarker, Dateien liegen im Artifact unter mp/) |
| `370_video-auswertung-hantelgeschwindigkeit-aus.js` | 24 KB (~7k Tokens) | Video-Auswertung: Hantelgeschwindigkeit aus Video (Rahmen wie Qwik) + Sticking Point |
| `380_vbt-auswertung-uebungen-vergleichen.js` | 8 KB (~2k Tokens) | VBT-Auswertung: Übungen vergleichen, Entwicklung über alle Wochen |
| `390_wochen-blockrueckblick.js` | 6 KB (~1k Tokens) | Wochen- & Blockrückblick (nur Steigerungen) |
| `391_rueckblick-belohnung.js` | 12 KB (~3k Tokens) | Wochen-/Blockrückblick: Bilanz, Punkte & Rang, Abzeichen, Highlights, Learnings |
| `400_umfaenge-als-wachsende-figur.js` | 4 KB (~1k Tokens) | Umfänge als wachsende Figur (Zeitraffer) |
| `410_gymbuddies-profil-freunde-battles.js` | 9 KB (~2k Tokens) | Gymbuddies: Profil, Freunde, Battles (Firebase, nur in der installierten App) |
| `420_buddy-neuigkeiten-prs-ziele.js` | 13 KB (~4k Tokens) | Buddy-Neuigkeiten: PRs (echte Kilos), Ziele, Monster-Einheiten |
| `430_ritter-plakate.js` | 12 KB (~3k Tokens) | Ritter-Plakate |
| `440_wettkampftag-cockpit.js` | 22 KB (~6k Tokens) | Wettkampftag-Cockpit (Heber & Betreuer) |
| `450_angeheftete-uebungsnotizen.js` | 1 KB (~0k Tokens) | Angeheftete Übungsnotizen |
| `460_wochenvolumen-pro-muskelgruppe.js` | 10 KB (~3k Tokens) | Wochenvolumen pro Muskelgruppe (fraktional: Hauptmuskel 1, Mithelfer 0,5) |
| `470_rangliste-aus-openipf-meilensteine.js` | 32 KB (~9k Tokens) | Rangliste aus OpenIPF (in „DM-Norm & Rangliste“) + Meilensteine |
| `480_koerpergewicht.js` | 14 KB (~4k Tokens) | Körpergewicht |
| `490_gruppen-farben.js` | 0 KB (~0k Tokens) | Gruppen-Farben |
| `500_tagesform-block-check-hinweis.js` | 5 KB (~1k Tokens) | Tagesform, Block-Check-Hinweis, Quellen |
| `510_alle-texte-bearbeitbar.js` | 1 KB (~0k Tokens) | Alle Texte bearbeitbar |
| `520_kalorien.js` | 5 KB (~1k Tokens) | Kalorien |
| `530_wettkaempfe-log-progression.js` | 24 KB (~7k Tokens) | Wettkämpfe: Log & Progression |
| `540_wettkaempfe-log-progression-daten-lrec.js` | 19 KB (~5k Tokens) | Programmlogik |
| `550_wettkaempfe-log-progression-2.js` | 37 KB (~11k Tokens) | Programmlogik |
| `560_wettkaempfe-log-progression-3.js` | 1 KB (~0k Tokens) | Programmlogik |
| `570_tabs-events.js` | 19 KB (~5k Tokens) | Tabs & Events |
| `580_export-excel-und-pdf.js` | 38 KB (~11k Tokens) | Export: Excel (Aufbau wie RNG4) und PDF |
| `590_export-excel-und-pdf-2.js` | 10 KB (~3k Tokens) | Programmlogik |
| `595_gast-start-und-anleitung.js` | 8 KB (~2k Tokens) | Programmlogik |
| `600_start.js` | 1 KB (~0k Tokens) | Start |
| `610_design-themen.css` | 18 KB (~5k Tokens) | Kreide & Eisen: roher Look; Brutalistisches Plakat / Xerox-Zine: Schwarz, Knochenweiß, ein Rot |
| `620_design-themen-bild.css` | 19 KB (~5k Tokens) | Aussehen (CSS) |
| `630_design-themen-bild.css` | 18 KB (~5k Tokens) | Aussehen (CSS) |
| `640_design-themen-bild.css` | 20 KB (~5k Tokens) | Aussehen (CSS) |
| `650_design-themen-bild.css` | 20 KB (~6k Tokens) | Aussehen (CSS) |
| `660_design-themen-bild.css` | 19 KB (~5k Tokens) | Aussehen (CSS) |
| `670_design-themen-2.css` | 4 KB (~1k Tokens) | Aussehen (CSS) |
| `680_design-themen-bild.css` | 21 KB (~6k Tokens) | Aussehen (CSS) |
| `690_design-themen-bild.css` | 19 KB (~5k Tokens) | Aussehen (CSS) |
| `700_design-themen-3.css` | 0 KB (~0k Tokens) | Aussehen (CSS) |
| `710_design-themen-bild.css` | 33 KB (~9k Tokens) | Aussehen (CSS) |
| `720_design-themen-4.css` | 0 KB (~0k Tokens) | Aussehen (CSS) |
| `730_design-themen-bild.css` | 16 KB (~4k Tokens) | Aussehen (CSS) |
| `740_design-themen-bild.css` | 23 KB (~6k Tokens) | Aussehen (CSS) |
| `750_design-themen-bild.css` | 20 KB (~6k Tokens) | Aussehen (CSS) |
| `760_design-themen-bild.css` | 21 KB (~6k Tokens) | Aussehen (CSS) |
| `770_design-themen-5.css` | 13 KB (~4k Tokens) | Aussehen (CSS) |
| `780_design-themen-bild.css` | 21 KB (~6k Tokens) | Aussehen (CSS) |
| `790_design-themen-bild.css` | 18 KB (~5k Tokens) | Aussehen (CSS) |
| `800_design-themen-6.css` | 12 KB (~3k Tokens) | Aussehen (CSS) |
| `810_design-themen-bild.css` | 25 KB (~7k Tokens) | Aussehen (CSS) |
| `820_design-themen-bild.css` | 26 KB (~7k Tokens) | Aussehen (CSS) |
| `830_design-themen-bild.css` | 19 KB (~5k Tokens) | Aussehen (CSS) |
| `840_design-themen-bild.css` | 22 KB (~6k Tokens) | Aussehen (CSS) |
| `850_design-themen-bild.css` | 21 KB (~6k Tokens) | Aussehen (CSS) |
| `860_design-themen-7.css` | 23 KB (~6k Tokens) | Aussehen (CSS) |
| `870_design-themen-daten.css` | 15 KB (~4k Tokens) | Aussehen (CSS) |
| `880_design-themen-8.css` | 11 KB (~3k Tokens) | Aussehen (CSS) |

## Funktionen → Datei

Wenn Claude eine Funktion nennt, findest du hier die Datei dazu.

- `050_quellen.js`: `SRC`
- `060_mathe-vom-1rm.js`: `BLOCK`, `esc`, `fmt`, `LIFT`, `num`, `PCT`, `pct`, `pickR`, `r05`, `r25`, `rpe`, `strk`, `VID`, `wkInfo`
- `070_uebungspool.js`: `CAT`, `CATG`, `POOL`
- `080_aufwaermen-prehab.js`: `curEx`, `DEFPRE`, `DEFPRE_SV`, `DEFPRE_VE`, `exIndex`, `exStat`, `isBW`, `PRE`, `preList`, `REG`, `setPre`, `setSwap`, `slotsNow`, `swKey`, `vidKey`
- `090_plan.js`: `plan`
- `092_hauptuebungen-varianten.js`: `ACCREC`, `accRecHTML`, `MLALIAS`, `mlName`, `MLREC`, `MLSLOTN`, `MLSRC`, `mlSuf`, `MLV`, `MLV_SLOT`, `mlvCur`, `mlvHook`, `mlvItem`, `mlvOrder`, `mlvSet`, `recBox`, `recHTML`
- `096_vena-testplan.js`: `pctInv`, `VE_PH`, `veDays`, `veRir`
- `097_plan-wechsel.js`: `planBtnTxt`, `planPop`, `planPopHTML`
- `100_belastung-anpassen-sofort-fuer.js`: `activePains`, `applyPain`, `hipScope`, `PAIN`, `PAIN_N`, `PAIN_SV`, `painAt`, `painList`, `setPain`, `TOPCUE`
- `110_cue-des-tages.js`: `cueBox`, `CUEDAY`, `cueFor`, `CUEL`, `cueRank`, `CUES`, `TAG`, `tagChip`, `tagCls`, `tagOf`, `TOPSRC`
- `120_zustand.js`: `db`, `DEF`, `orm`, `S`, `W`
- `130_speichern.js`: `bakSave`, `BASE`, `docOf`, `flush`, `loadRemote`, `LSFAIL`, `lsLoad`, `newer`, `queue`, `remT`, `RICHK`, `richness`, `skOf`, `status`, `timers`
- `140_log-helfer.js`: `ex`, `exE1`, `lastAcc`, `lastNote`, `lastVarE1`, `peek`, `setE1`, `topE1`
- `150_render-training.js`: `$`, `accHist`, `accOpts`, `accPR`, `accStr`, `accUp`, `ACH`, `AXS`, `carryNote`, `dayAllDone`, `dayGains`, `DGN`, `dpInfo`, `dpNow`, `dpUp`, `e1PR`, `exMaxKg`, `exName`, `isXL`, `lnOf`, `nextKg`, `noKg`, `prevAcc`, `pvCell`, `pvLbl`, `rpeHi`, `secOnly`, `srcLinks`, `stepTxt`, `targetBox`, `vids`
- `160_vbt.js`: `VBT`, `vbtFor`, `vbtModel0`, `vbtPick`, `vbtPoints`, `vbtPredict`, `VG`, `vgroup`, `VMC`, `VNAME`
- `170_verlauf-prs.js`: `badgeAcc`, `badgeMain`, `badgeMv`, `bestE1Before`, `brakeBadge`, `expMv`, `expMvLoad`, `f2`, `invPctN`, `itemBase`, `lastTopE1`, `mvNeed`, `pedBox`, `plates`, `prevSets`, `pzAvg`, `pzBox`, `pzHist`, `pzIn`, `PZOPEN`, `pzReps`, `pzTarget`, `readiness`, `setsBox`, `wuHist`
- `180_render-training.js`: `auHint`, `liveCalc`, `painBar`, `renderPlan`, `stagNote`, `swapBox`
- `185_tagesfeedback.js`: `fbHold`, `fbHTML`, `fbItem`
- `186_qwik-screenshot.js`: `QW_COLS`, `QW_MVT`, `QW_T`, `qwBadge`, `qwLastFix`, `qwNum`, `qwParse`, `qwParseBoxes`, `qwPrep`, `qwRead`, `qwRun`, `qwStats`, `TESS`, `TESS_W`, `tessLoad`, `tessWorker`
- `187_maxxing.js`: `maxxBest`, `maxxHTML`, `maxxLink`, `maxxOf`, `maxxPlates`, `maxxScan`, `MX_ED`, `mxDef`, `mxEd`, `mxFit`, `mxName`
- `190_render-fortschritt.js`: `applyEdit`, `applyTitle`, `chartRO`, `dayState`, `doneCard`, `EDIT`, `goToday`, `renderProg`, `TX`, `WARM`
- `200_render-vbt.js`: `QW`, `renderVBT`
- `210_render-block-check.js`: `QS`, `renderCheck`
- `220_render-einstellungen.js`: `renderSet`
- `240_regeln-in-eigenen-worten.js`: `renderKnow`, `RG`, `RGC`, `rgHi`, `rgIdx`, `RGIDX`, `RGK`, `rgList`, `rgN`, `RGQ`, `rgRefresh`, `rgSearch`, `RGSYN`, `rgView`
- `250_render-uebungen.js`: `DAYN`, `exPlanDo`, `renderEx`
- `252_render-hauptuebungen.js`: `mainHTML`, `MLCATN`, `mlLog`, `MLLOG`, `mlLogs`, `mlOrigName`, `mlRe`, `mlRPE`, `mlSelHTML`, `mlxAdd`
- `260_render-uebungen-daten-ins.js`: `INS`
- `270_in-season-deine-belegung.js`: `BIG_GOAL`, `defPreIn`, `IN_EX`, `IN_EXTRA`, `IN_V`, `IN_VG`
- `280_plaene-zyklen.js`: `curCyc`, `curPlan`, `IN_FLEX`, `INACC`, `INBLOCK`, `INMAIN`, `isIn`, `isOffP`, `mainItems`, `PT`, `repsTxt`, `rpeTxt`, `svMap`, `wkey`
- `290_plaene-zyklen-daten-svs.js`: `SVS`
- `300_plaene-zyklen-2.js`: `addDays`, `archiveVbt`, `bakNag`, `bestAll`, `bestOfCycle`, `CLC`, `cueLiftOf`, `defPre`, `fDate`, `flushAll`, `fullBackup`, `inDays`, `inName`, `loadCycle`, `mergeW`, `mondayOf`, `newCycle`, `pDate`, `PERSIST`, `preKey`, `restoreCycles`, `SV_ACC`, `SV_DN`, `SV_FLEX`, `SV_MAIN`, `svDays`, `svMain`, `switchCycle`, `today`
- `310_saison-ziele-wettkampf-plaene.js`: `dotsDen`, `dotsOf`, `EDG`, `expTot`, `gcol`, `gfSave`, `GFXCUR`, `goalBars`, `goalCheck`, `goalCol`, `goalFx`, `goalsInit`, `goalVals`, `gOrd`, `gTab`, `lastMeetCls`, `LN`, `MCX`, `meetClsOf`, `pbBox`, `PBO`, `realBest`, `REC`, `scoreBox`, `SEX`, `totFor`, `trainedKg`, `UN`, `weekDots`
- `320_rangliste-geklettert-effekt-bild.js`: `allRows`, `dlSave`, `expPdf`, `expXlsx`, `fISO`, `fname`, `GYO`, `loadLib`, `mkTestPlan`, `NEWC`, `rankCheck`, `rankFx`, `renderPlans`, `renderSaison`, `rkSave`, `totalBox`
- `330_pr-momente.js`: `bestKgBefore`, `goGoals`, `GPEND`, `PEANUT`, `prBreak`, `prCheck`, `prGoalBtn`, `prPop`, `prSave`, `PRSEEN`, `toast`
- `340_tageskopf-tagesabschluss.js`: `ANA`, `dayHead`, `dayStats`, `DEFSEX`, `SLOG`, `sumPoster`
- `350_tiefe-messer.js`: `depthHTML`, `DP`, `dpCam`, `dpFig`, `dpInit`, `IPFRB`
- `360_automatische-erkennung.js`: `dpAuto`, `dpDraw`, `dpEdge`, `dpEval`, `dpOverlay`, `dpPose`, `dpSnapPt`, `dpU`, `mpLoad`, `MPX`
- `370_video-auswertung-hantelgeschwindigkeit-aus.js`: `VA`, `VA_ROM`, `vaClose`, `vaDetect`, `vaDraw`, `vaF2`, `vaFind`, `vaFindReps`, `vaGrab`, `vaGray`, `vaHead`, `vaLoad`, `vaNCC`, `vaOn`, `vaOpen`, `vaPix`, `vaPt`, `vaResFig`, `vaResHTML`, `vaRun`, `vaSave`, `vaSeek`, `vaShow`, `vaSignal`, `vaTgtTxt`, `vaTmpl`
- `380_vbt-auswertung-uebungen-vergleichen.js`: `VA_COL`, `vaAll`, `vaEvalFill`, `vaEvalHTML`, `vaLin`
- `390_wochen-blockrueckblick.js`: `RV_L`, `RV_SLOG_B`, `RV_SLOG_W`, `rvAcc`, `rvBanner`, `rvBlockOf`, `rvCount`, `rvDayDone`, `rvE1`, `rvGoals`, `rvHTML`, `rvInRange`, `rvOpen`, `rvSc`, `rvSets`, `rvSnapGoals`, `rvVbt`, `rvWeekDone`
- `391_rueckblick-belohnung.js`: `isCore`, `RV_BDEF`, `RV_LEG`, `RV_RANKS`, `rvAllDone`, `rvAnyOff`, `rvBadges`, `rvDayPRs`, `rvHigh`, `rvPoints`, `rvRank`, `rvReward`, `rvTotal`, `rvWeekStats`
- `400_umfaenge-als-wachsende-figur.js`: `mzAt`, `mzCard`, `MZF`, `mzFirst`, `MZI`, `mzList`, `mzSet`, `mzSvg`
- `410_gymbuddies-profil-freunde-battles.js`: `BD`, `BD_CAT`, `BD_CATD`, `BD_CYC`, `BD_PT`, `bdEnsureCode`, `bdFS`, `bdGuessDt`, `bdKw`, `bdKwAdd`, `bdKwLbl`, `bdKwStart`, `bdMyStats`, `bdOn`, `bdPeriodStats`, `bdRowsAll`, `bdRowsOf`, `bdWeekStats`
- `420_buddy-neuigkeiten-prs-ziele.js`: `BD_LIVE`, `BD_LIVEM`, `BD_LIVEP`, `bdAv`, `bdCatLbl`, `bdEval`, `bdEvalAll`, `bdEvalRange`, `bdFmt`, `bdG0`, `bdLastDay`, `bdLoad`, `bdMonths`, `bdNeed`, `bdNeedHTML`, `bdPerCalc`, `bdPerMine`, `bdPerOf`, `bdProf`, `bdRngCalc`, `bdRngKey`, `bdRngOf`, `bdScore`, `bdTally`, `bdVbtRow`, `bdVF`, `bdVS`, `bdW`, `EV_LN`, `evDayCheck`, `evDel`, `evFeed`, `evNotify`, `evSet`
- `430_ritter-plakate.js`: `bdAutoScene`, `bdScene`, `bdSceneRng`, `evCard`, `KN_CROSS`, `KN_FL`, `KN_MOG`, `knAvH`, `knChronList`, `knFehde`, `knFs`, `knMonster`, `knN`, `knNs`, `knOrn`, `knQueue`, `knRows`, `knShow`, `knSplit`, `knT`
- `440_wettkampftag-cockpit.js`: `MD_CHK`, `MD_L`, `MD_PL`, `MD_TIPS`, `MD_WU0`, `mdBest`, `mdCard`, `mdCid`, `mdClose`, `mdCueBest`, `mdCues`, `mdData`, `mdHelp`, `mdHM`, `mdLive`, `mdMin`, `mdMine`, `mdOpen`, `mdPlates`, `mdR25`, `mdRender`, `mdSaveSch`, `mdSch`, `mdSug`, `mdTick`, `mdTimes`, `MDU`, `mdWu`, `mdWuRows`
- `450_angeheftete-uebungsnotizen.js`: `PIN_SEEN`, `pinBlock`, `pinKey`
- `460_wochenvolumen-pro-muskelgruppe.js`: `LMZ`, `MUSC`, `musCard`, `musDirect`, `musExplain`, `MUSL`, `MUSL_SUMO`, `MUSLM`, `musLmRow`, `musMap`, `MUSN`, `MUSW`, `musWeek`
- `470_rangliste-aus-openipf-meilensteine.js`: `BD_ALL`, `bdChForm`, `bdCk`, `bdEdForm`, `bdImgFile`, `bdMsH`, `bestIPFMeet`, `cexApply`, `fmtN`, `LR0`, `mlsBox`, `mlsList`, `mlsPick`, `OPLS`, `oplsLoad`, `POOL_HIDE`, `renderBud`, `rkAtPlace`, `rkKey`, `rkSection`, `rkTol`, `wsiAt`, `wsiRank`
- `480_koerpergewicht.js`: `BODY`, `bwAvg`, `bwClass`, `bwRange`, `bwRO`, `bwSorted`, `bwSync`, `bwVerdict`, `bwWeekCard`, `bwWeeks`, `CLS`, `drawBW`, `kwOf`, `MZO`, `renderBW`, `wcBox`, `wkMon`
- `490_gruppen-farben.js`: `GRP`, `GRPN`, `grpOf`
- `500_tagesform-block-check-hinweis.js`: `dueBanner`, `dueBlock`, `figFill`, `FIGS`, `grpOf2`, `SRCG`, `tabDue`, `TAGS`, `tapeChip`, `TFP`
- `510_alle-texte-bearbeitbar.js`: `ATQ`, `ATX`, `ATX2`, `autoTx`
- `520_kalorien.js`: `CATF`, `figOf`, `kcalCard`, `SPRW`
- `530_wettkaempfe-log-progression.js`: `bestIPFDots`, `csvParse`, `dotsAt`, `gymKg`, `gymTot`, `ipfBest12`, `isIPF`, `MDEL`, `MEDIT`, `meetCalc`, `meetChart`, `meetEditor`, `meetsCard`, `meetsSorted`, `MSEL`, `mValid`, `NORM`, `normCls`, `OPLD`, `OPLIMP`, `oplImport`, `OPLO`, `oplOthers`, `oplRank`, `oplUrl`, `rankChart`, `rankChart2`, `rankFor`, `reSaison`
- `540_wettkaempfe-log-progression-daten-lrec.js`: `LREC`
- `550_wettkaempfe-log-progression-2.js`: `ATTP`, `CAL0`, `CALADD`, `calBox`, `calQual`, `failBox`, `failList`, `FAILR`, `foldO`, `lessonsHint`, `lrBeatCheck`, `lrBeatLift`, `lrBeatShow`, `lrBest`, `lrCheck`, `lrecBox`, `lrFx`, `lrFxClose`, `lrHas`, `lrKeys`, `LRN`, `lrNote`, `LRO`, `LRQ`, `lrSetGoal`, `LVS`, `NKIND`, `normBox`, `normCheck`, `normShow`, `normVals`, `prevMeetBox`, `subNav`, `vpBase`, `vpBox`
- `560_wettkaempfe-log-progression-3.js`: `failEditor`
- `570_tabs-events.js`: `AU_F`, `AU_PCT`, `auAnalyze`, `auClassify`, `auCol`, `auData`, `auExpand`, `auLet`, `auNum`, `auParseWb`, `auPct`, `auPlans`, `auRecalc`, `auWeekMeta`, `IA_B`, `IA_E`, `IA_P`, `IA_V`, `IAD`, `iaJonah`, `tab`
- `580_export-excel-und-pdf.js`: `AU_XL`, `auAddFiles`, `auCard`, `auLearn`, `auLoadXlsx`, `day`, `exportPdf`, `exportXlsx`, `IA_HASH`, `IA_L`, `IA_LN`, `IA_Z`, `iaHist`, `iaLive`, `iaMean`, `iaMed`, `iaOwner`, `iaProfile`, `iaSvgE1`, `iaTabVis`, `iaTS`, `iaUnlock`, `migFace`, `render`, `renderAna`, `RIRS`, `show`, `wkOpts`, `XB`, `XC`, `xIdx`, `xlBody`, `xlFlat`, `xlIndiv`, `XLL`, `xlMeets`, `xlRir`, `xlSheet`, `xlVbt`, `xlWeek`, `XMAT`
- `590_export-excel-und-pdf-2.js`: `CAB_FIX`, `cabBox`, `cabKey`, `cabUndo`, `holdMode`, `isCab`, `isCab0`, `isRack`, `rackBox`, `restFor`, `RK_ALIAS`, `setupBox`, `SETUPF`, `startRest`, `timerTick`, `TSTART`, `w0d0`
- `595_gast-start-und-anleitung.js`: `GUEST_PLANS`, `guestCard`, `guestFresh`, `guestInit`, `guestPending`, `guideHTML`, `vbtCls`, `vbtOn`
- `600_start.js`: `lsB`
