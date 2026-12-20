# Kino Prishtina – filmat, shfaqjet dhe biletat

Projekt përfundimtar X-5. Aplikacioni web demonstron shfaqjen e filmave dhe rezervimin e biletave në kinema fiktive në Prishtinë. Nuk kryhen rezervime apo pagesa reale.

![Skica e aplikacionit](docs/wireframe.png)

Pas hapjes në shfletues, shto një pamje reale docs/screenshot.png dhe zëvendëso skicën këtu.

## Funksionet
- Shfaqje të filmave, orareve, çmimeve dhe vendeve të lira.
- Kërkim sipas filmit, kinemasë ose zhanrit.
- Shtim, ndryshim dhe fshirje e rezervimeve (CRUD).
- Validim i emrit fiktiv, shfaqjes, sasisë 1–6 dhe kapacitetit.
- Kërkim i rezervimeve dhe statistika automatike.
- Ruajtja e rezervimeve në localStorage.
- Dizajn responsive për desktop dhe telefon.

## Teknologjitë dhe hapat
HTML semantik, CSS, JavaScript pa librari; SQL për modelin relacional. Mjetet: VS Code (për redaktim), shfletues/DevTools (testim), draw.io (redaktim ERD), phpMyAdmin (import SQL), GitHub (publikim).

1. Analizova kërkesat dhe strukturën e të dhënave.
2. Përgatita modelin SQL dhe skicën e ekranit.
3. Ndërtova ndërfaqen HTML/CSS dhe vargjet e objekteve në JS.
4. Implementova formularin, CRUD, filtrimin, statistikat dhe ruajtjen.
5. Përgatita dokumentacionin dhe testet; publikimi dhe ritestimi bëhen para dorëzimit.

## Si hapet
Shkarko projektin, nxirre nga ZIP dhe hape index.html në shfletues. Për ruajtje të qëndrueshme rekomandohet Live Server (VS Code) ose server lokal: `python -m http.server 8000`, pastaj `http://localhost:8000/`. Nuk nevojitet instalim librarish.

Për SQL krijo databazë bosh kino_prishtina në phpMyAdmin, importo database/schema.sql, pastaj database/seed.sql. Provo veçmas komandat në database/testet.sql. SQL është i ndarë nga prototipi statik; GitHub Pages nuk ekzekuton backend apo MySQL.

## Dokumentet
- [Bazat](docs/1_Bazat.md)
- [Dizajnimi](docs/2_Dizajni.md)
- [ERD](docs/erd.png) dhe [burimi draw.io](docs/erd.drawio)
- [Testimi](docs/3_Testimi.md)
- [Publikimi](docs/4_Publikimi.md)

## GitHub Pages
Lidhja: PËR T'U PLOTËSUAR pas aktivizimit në GitHub.
## Përdorimi i AI
Gjatë realizimit të projektit kam përdorur AI në një masë të vogël, kryesisht për sqarimin e disa pjesëve të kodit dhe për ndihmë në zgjidhjen e disa gabimeve ne kod,problemeve.

## Materialet e huaja
Nuk ka fotografi, fonte të shkarkuara, biblioteka apo ikona të palëve të treta. Fontet e sistemit nuk shpërndahen. Dekorimet janë CSS dhe Unicode. Diagramet janë krijuar për projektin.

## Autori
PËR T'U PLOTËSUAR: emri i përdoruesit në GitHub (ose pseudonimi).

## Licenca
MIT – shih [LICENSE](LICENSE).

## Testimi paraprak i logjikës
Nëse ke Node.js, nga dosja e projektit ekzekuto `node tests/test_logic.js`.
Ky kontroll përdor simulim të DOM-it dhe nuk zëvendëson testet në shfletues. Shih [rezultatet](docs/rezultatet_testimit.md).
