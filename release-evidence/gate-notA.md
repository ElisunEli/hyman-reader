# Blind scan gate for machine replacements

**Fail**. 33/40 bands supported B, 2 supported A, 4 showed another reading and 1 were unresolved.

The release gate requires at least 36 of 40 matches to B (90%). A draw without replacement used Python’s random sampler, seed 20261203, over the card-ID-sorted population of exact proposed replacements, excluding the 72 notA cards in the earlier model audit. The model read the scan bands with numbered labels and OCR flanks, before opening the A/B key. Scoring folds Hebrew final forms and ignores punctuation, as the card data does. A missing or ambiguous target counts against B. The bands use the accuracy sample’s verified scan inputs and five-line band geometry. This is a model reading, with no human ground truth.

SHA-256 of the saved blind readings: `ea6a8903749daabb74ed374d7ae11da70dca6375253622bc7bd7a1ec83b58061`.

| # | Card ID | Band | Blind reading | A | B | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | `v3-p0391-left:59` | [01](gate-bands/01.webp) | קאיוס | קאיומ | קאיוס | B |
| 02 | `v1-p0178-right:1248-1256:69c521ec25` | [02](gate-bands/02.webp) | מובא | מזבא | מובא | B |
| 03 | `v1-p0081-right:1049-1055:719474dc0a` | [03](gate-bands/03.webp) | הילקוט | הילקיט | הילקוט | B |
| 04 | `v3-p0408-left:196` | [04](gate-bands/04.webp) | ובע״ז | ובעו | ובעז | B |
| 05 | `v1-p0234-left:154-164:68224ff780` | [05](gate-bands/05.webp) | ב״ד | בר | בד | B |
| 06 | `v1-p0400-left:0-5:27b849772e` | [06](gate-bands/06.webp) | — | הכבלי | הבבלי | unresolved |
| 07 | `v1-p0359-right:122` | [07](gate-bands/07.webp) | חננאל | הננאל | חננאל | B |
| 08 | `v1-p0399-left:6-12:84f7fffc7f` | [08](gate-bands/08.webp) | מבקשים | מכקשימ | מבקשימ | B |
| 09 | `v1-p0125-left:104` | [09](gate-bands/09.webp) | ור״ז | ורו | ורז | B |
| 10 | `v2-p0251-left:187` | [10](gate-bands/10.webp) | אחזני | אחוני | אחזני | B |
| 11 | `v3-p0408-right:132` | [11](gate-bands/11.webp) | במקום | במקימ | במקומ | B |
| 12 | `v2-p0019-left:154` | [12](gate-bands/12.webp) | יודן | יורנ | יודנ | B |
| 13 | `v1-p0182-right:324-334:47f83f81d4` | [13](gate-bands/13.webp) | נזכר | נוכר | נזכר | B |
| 14 | `v3-p0339-left:165` | [14](gate-bands/14.webp) | איזוהו | איוהו | איזהו | neither |
| 15 | `v1-p0135-left:49` | [15](gate-bands/15.webp) | סו | סו | סז | A |
| 16 | `v2-p0377-left:88` | [16](gate-bands/16.webp) | אזלא | אולה | אזלה | neither |
| 17 | `v2-p0239-right:66` | [17](gate-bands/17.webp) | קלו | קלו | קלז | A |
| 18 | `v2-p0097-left:235` | [18](gate-bands/18.webp) | ר״ז | רו | רז | B |
| 19 | `v2-p0113-left:82-92:7d750cfa68` | [19](gate-bands/19.webp) | ובסוטה | ובסופה | ובסוטה | B |
| 20 | `v3-p0066-right:95` | [20](gate-bands/20.webp) | פגע | פנע | פגע | B |
| 21 | `v3-p0152-right:102` | [21](gate-bands/21.webp) | חזי | חוי | חזי | B |
| 22 | `v3-p0047-right:99` | [22](gate-bands/22.webp) | טז | טו | טז | B |
| 23 | `v1-p0207-left:1278-1289:fdfbe8f7fa` | [23](gate-bands/23.webp) | נאמר | ינאמר | שנאמר | neither |
| 24 | `v3-p0173-right:42` | [24](gate-bands/24.webp) | וזעף | וועפ | וזעפ | B |
| 25 | `v2-p0092-right:142` | [25](gate-bands/25.webp) | לישב | רישב | לישב | B |
| 26 | `v1-p0397-right:44` | [26](gate-bands/26.webp) | ופאמפיוס | ופאמפיומ | ופאמפיוס | B |
| 27 | `v2-p0267-left:603-612:f09fd9d7b1` | [27](gate-bands/27.webp) | שבל״ס | שבלמ | שבלס | B |
| 28 | `v1-p0355-right:169` | [28](gate-bands/28.webp) | הרכינס | הרכנימ | הרכניס | neither |
| 29 | `v2-p0274-left:33-47:d3e649aaa7` | [29](gate-bands/29.webp) | תחת | החת | תחת | B |
| 30 | `v2-p0113-left:504-514:e3217bdefb` | [30](gate-bands/30.webp) | כברכות | כבוכות | כברכות | B |
| 31 | `v2-p0224-left:176` | [31](gate-bands/31.webp) | עכו״ם | עכימ | עכומ | B |
| 32 | `v1-p0184-left:144-151:df218c30af` | [32](gate-bands/32.webp) | דנזיקין | דנויקינ | דנזיקינ | B |
| 33 | `v2-p0389-left:50` | [33](gate-bands/33.webp) | ובזבחים | ובזכחימ | ובזבחימ | B |
| 34 | `v2-p0057-right:463-470:cb8f6e0938` | [34](gate-bands/34.webp) | ריח | ריה | ריח | B |
| 35 | `v1-p0068-right:19-26:3c527ca1eb` | [35](gate-bands/35.webp) | זביד | זכיד | זביד | B |
| 36 | `v2-p0058-right:189` | [36](gate-bands/36.webp) | עוקבא | עוקכא | עוקבא | B |
| 37 | `v3-p0197-right:171` | [37](gate-bands/37.webp) | תיבת | תיכת | תיבת | B |
| 38 | `v2-p0210-right:1385-1397:3b512223e9` | [38](gate-bands/38.webp) | וכל | ופל | וכל | B |
| 39 | `v2-p0143-right:135-144:da3a87eacb` | [39](gate-bands/39.webp) | אזכרה | אוכרה | אזכרה | B |
| 40 | `v1-p0073-left:1059-1073:af5bd52e8a` | [40](gate-bands/40.webp) | רבה | רכה | רבה | B |
