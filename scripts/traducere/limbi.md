# Convențiile fiecărei limbi

Se aplică la traducerea articolelor în cele 27 de limbi adăugate (`it es pt de hu uk ru bg sr mk pl cs sk hr sq el hy tr crh rmy rue yi eo la ja ko zh`). Scopul: text natural, ca scris de un jurnalist nativ, nu traducere cuvânt cu cuvânt. Înainte de a începe o limbă, deschide și **două articole deja traduse în ea** (de ex. `content/i18n/<cod>/posts/nurnberg-1561-batalia-din-cer.md` și `roswell-1947.md`) și folosește aceleași alegeri: formatul datelor, ghilimelele, spațierea, vocabularul (răpire, val, apariție, martor etc.). Pentru termeni, vezi și interfața: `single/i18n/<cod>.json` (cheile sunt texte românești).

## Reguli comune tuturor limbilor

- Se traduce din **engleză** (`content/i18n/en/posts/<slug>.md`, deja exportată în părți); când engleza e neclară, se verifică originalul românesc din `content/posts/<slug>.md`.
- Nu se scurtează, nu se adaugă, nu se rezumă. Același număr de paragrafe, titluri, liste, citate (`>`), îngroșări (`**`) și accentuări (`*`).
- Substituenții `§N` (adrese, legături, imagini) rămân exact la locul lor; adresele nu se traduc.
- **Numele de persoane rămân în grafia latină** din engleză (și în limbile cu alt alfabet). La fel: UAP, NHI, ASFAN, RUFOR, CNRED, numele proiectelor (Project Blue Book, Project Sign, Project Mogul), numele de emisiuni, edituri, reviste.
- Țările, regiunile și statele SUA: numele din `single/i18n/<cod>.json` (cheia `tags`) sau forma uzuală din limbă. Orașele mari au exonim; localitățile mici, bazele militare, instituțiile rămân în forma originală (cu diacriticele românești: ș, ț, ă, â, î).
- Cifrele, anii, numerele de ordine, procentele rămân neschimbate (se poate schimba doar scrierea: separatorul de mii, „1.000” sau „1 000”, după limbă).
- Titlul (`title`) și rezumatul (`summary`) se traduc la fel de atent ca textul; un rezumat care se termină cu „…” se termină tot cu „…”. Un rezumat care e de fapt un nume de fișier sau o legendă fără sens (ex. „moreni prut1”, „aviators photo”) se lasă neschimbat.
- Niciun rând nu începe cu „N. ” (cifră + punct + spațiu) decât dacă și în engleză e listă numerotată: markdownul îl transformă în listă și strică structura. Reformulează (ex. „În 1947, …” rămâne în text, nu la început de rând cu „1947. ”).
- Îngroșarea `**…**` nu poate conține `*` în interior; accentuarea se scrie `*…*`.
- Text fără greșeli de alfabet: într-un cuvânt nu se amestecă litere latine cu chirilice, grecești, armenești sau ebraice (verificarea automată le prinde).

## Termenul „OZN” (UFO) și ghilimelele

| Cod | Limbă | „OZN” | Ghilimele | Note |
|---|---|---|---|---|
| it | italiană | UFO | “ ” | apostrof ’ |
| es | spaniolă | OVNI | “ ” | |
| pt | portugheză | OVNI | « » | |
| de | germană | UFO (compuse: UFO-Sichtung) | „ “ | |
| hu | maghiară | UFO (UFO-észlelés) | „ ” | |
| uk | ucraineană | НЛО | « » | apostrof ’ în cuvinte |
| ru | rusă | НЛО | « » | |
| bg | bulgară | НЛО | „ “ | |
| sr | sârbă (chirilică) | НЛО | „ “ | doar chirilica |
| mk | macedoneană | НЛО | „ “ | „сѐ” (cu accent grav) |
| pl | poloneză | UFO | „ ” | |
| cs | cehă | UFO | „ “ | |
| sk | slovacă | UFO | „ “ | |
| hr | croată | NLO | „ “ | |
| sq | albaneză | UFO (UFO-) | „ ” | |
| el | greacă | UFO (litere latine) | « » | |
| hy | armeană | ԱԹՕ | « » | |
| tr | turcă | UFO | “ ” | sufixe cu apostrof după nume proprii (Nürnberg’de) |
| crh | tătara crimeeană (alfabet latin) | UFO | “ ” | |
| rmy | romani (vlah) | UFO | „ ” | |
| rue | rusină | UFO | « » | chirilică |
| yi | idiș | UFO | „ “ | de la dreapta la stânga; litere cu semne vocalice ca în articolele existente; nume latine în text, ca în articolele existente |
| eo | esperanto | UFO | “ ” | ĉ ĝ ĥ ĵ ŝ ŭ |
| la | latină | UFO | “ ” | |
| ja | japoneză | UFO | 「 」 | vezi mai jos |
| ko | coreeană | UFO | “ ” | vezi mai jos |
| zh | chineză simplificată | UFO | “ ” | vezi mai jos |

## Japoneza, coreeana, chineza, idișul (detalii)

- **ja**: stil politicos (です・ます); `〜` pentru intervale (U+301C, nu U+FF5E); nume latine lipite de text japonez, fără spații („Lubbockの光”); „アブダクション” (răpire), „ペンタゴン”, „ゴーストロケット”; numere de ordine „第N号／第N巻”; ani „1909年”.
- **ko**: stil formal (-습니다); ghilimele “ ”; intervale cu linie „–” („1933–1934년”); nume latine cu particulă lipită („Lubbock의 불빛”); „납치” (răpire), „펜타곤”, „고스트 로켓”; „제N호/제N권”; titluri cu spațiu înainte de „(”.
- **zh**: ghilimele “ ” și paranteze （）pline; spațiu între cuvintele latine și caracterele chinezești („Hill 事件”, „Rendlesham 森林”); date complete compacte („1566年8月7日”); an solitar sau interval urmat de „年” + substantiv, cu spațiu („1933–1934 年”); „绑架” (răpire), „浪潮” (val), „目击潮” (flap), „五角大楼”, „国会听证会”; provinciile canadiene cu „省”.
- **yi**: ghilimele „ “; datele „D lună YYYY” fără prepoziție; liniuță de legătură maqaf „־” unde o folosesc articolele existente; verifică afișarea cu `node scripts/traducere/traducere.mjs check yi …` (amestecul de alfabete).
- **sr**: numai chirilică; **crh**: numai alfabet latin crimeeano-tătar; **rue**: chirilică rusină (nu rusă); **la**: latină clasică simplă, fără neologisme inutile; **eo**: formă de bază a esperantoului, cu literele supraînsemnate.

## Dacă ai îndoieli

Alege varianta simplă și naturală; păstrează sensul; nu inventa fapte. Un termen care nu are echivalent consacrat rămâne în forma din engleză, între ghilimelele limbii, cu o scurtă lămurire doar dacă o face și textul-sursă.
