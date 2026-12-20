# 4. Publikimi i aplikacioneve

## Mjediset dhe komponentët
- Zhvillim: skedarët lokalë, VS Code, shfletues dhe phpMyAdmin për SQL.
- Testim: shfletues lokal + databazë e pavarur.
- Prodhim demonstrues: GitHub Pages (host statik HTTPS); serveri shpërndan HTML, CSS, JS dhe dokumentet. Nuk ekzekuton PHP/MySQL. Shfletuesi ekzekuton JS dhe ruan rezervimet lokale.
- Në sistem të ardhshëm dinamik: API/backend, server i databazës, autentikim, autorizim dhe backup.

## Hapat
1. Hap dosjen e projektit dhe index.html; kontrollo funksionet.
2. Përditëso README me emrin e përdoruesit, rezultatet reale dhe lidhjet.
3. Krijo repository publik projekti-x5-kinemate në GitHub.
4. Ngarko strukturën duke përdorur commit-e të vërteta (minimumi 10 sipas rregullit).
5. Settings → Pages → Deploy from a branch → main → / (root) → Save.
6. Prit publikimin. Hape adresën që shfaq GitHub dhe kryej smoke testin.
7. Vendos adresën e Pages në README, ruaje ndryshimin me commit dhe dërgo të dyja lidhjet.

## Siguria
Vetëm të dhëna fiktive; pa fjalëkalime, token ose çelësa. textContent shmang interpretimin e tekstit të formularit si HTML. localStorage nuk është ruajtje e sigurt për të dhëna personale. Nuk ka autentikim ose rezervim real. Validimi në frontend nuk zëvendëson validimin në backend në një sistem real.

## Rollback
Nëse versioni i ri ka gabim, identifiko commit-in e fundit të mirë, bëj revert të commit-it problematik ose rikthe ndryshimin me një commit të ri, pastaj prit deploy dhe ritesto. Mos fshi historikun. Të dhënat në localStorage janë lokale dhe nuk rikthehen automatikisht nga rollback i kodit.

## Smoke testi online (plotësohet pas publikimit)
| ID | Kontrolli | Statusi |
|---|---|---|
| SM01 | Pages hapet në HTTPS, stili ngarkohet, Console pa gabime | Në pritje |
| SM02 | Shfaqen filmat dhe kërkimi funksionon | Në pritje |
| SM03 | Shto rezervim të vlefshëm; statistikat përditësohen | Në pritje |
| SM04 | Sasia 0 ose 7 refuzohet me mesazh | Në pritje |
| SM05 | Ndrysho/fshi rezervim, pastaj rifresko dhe kontrollo ruajtjen | Në pritje |
| SM06 | Hap faqen në telefon/390 px; formulari dhe tabela përdoren | Në pritje |

Data e testimit: ______
URL e Pages: ______
Testuesi: ______
Rezultati i përgjithshëm: ______
