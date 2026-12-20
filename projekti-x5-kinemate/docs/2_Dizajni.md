# 2. Dizajnimi i aplikacioneve

## Palët e interesit
- Vizitori: kërkon filmat dhe oraret.
- Operatori: menaxhon rezervimet dhe shikon statistikat.
- Administratori i sistemit: mirëmban katalogun dhe databazën.
- Profesori: vlerëson funksionet dhe dokumentacionin.

Rolet janë model konceptual; prototipi nuk ka autentikim ose autorizim real.

## Kërkesat funksionale
| ID | Kërkesa |
|---|---|
| RF1 | Shfaq pesë shfaqje fillestare dhe mundëson kërkimin sipas titullit, kinemasë ose zhanrit. |
| RF2 | Shton rezervim me emër fiktiv 2–60 karaktere, shfaqje ekzistuese dhe sasi të plotë 1–6, brenda vendeve të lira. |
| RF3 | Ndryshon rezervimin ekzistues duke ruajtur ID-në dhe duke aplikuar validimet e RF2. |
| RF4 | Fshin një rezervim vetëm pas konfirmimit. |
| RF5 | Shfaq dhe filtron rezervimet sipas emrit ose filmit dhe përditëson numrin e rezervimeve, sasinë dhe vlerën totale. |
| RF6 | Ruan rezervimet në localStorage pas çdo ndryshimi dhe i rikthen pas rifreskimit në të njëjtin shfletues/origjinë. |

## Kërkesat jofunksionale
| ID | Kërkesa |
|---|---|
| RNF1 | Faqja të përdoret në gjerësi 390 px dhe 1280 px, pa lëvizje horizontale të gjithë faqes (tabela mund të lëvizë brenda vetes). |
| RNF2 | Çdo tekst nga formulari shfaqet me textContent, jo innerHTML; nuk ruhen të dhëna personale reale. |
| RNF3 | Të gjitha fushat kanë etiketa, gabimet shfaqen me tekst dhe kontrollet mund të përdoren me tastierë. |

## User stories
1. Si vizitor, dua të kërkoj filmat dhe oraret, që të zgjedh shfaqjen e përshtatshme.
2. Si operator, dua të shtoj rezervim, që të regjistroj biletat.
3. Si operator, dua të ndryshoj rezervim, që të korrigjoj gabimet.
4. Si operator, dua të fshij rezervim me konfirmim, që të liroj vendet.
5. Si operator, dua të shoh statistikat dhe rezervimet e ruajtura, që të kontrolloj aktivitetin.

## Skica e ekranit
![Skica](wireframe.png)

## Tabela e entiteteve
PK = çelësi primar; FK = çelësi i huaj. PK nënkupton NOT NULL dhe unikësi.

| Entiteti | Atributi | Tipi | Rregullat |
|---|---|---|---|
| kinemate | id | INT | PK |
| kinemate | emri | VARCHAR(80) | NOT NULL, UNIQUE |
| kinemate | qyteti | VARCHAR(60) | NOT NULL, DEFAULT 'Prishtinë' |
| filmat | id | INT | PK |
| filmat | titulli | VARCHAR(100) | NOT NULL, UNIQUE |
| filmat | kohezgjatja | INT | NOT NULL, CHECK 1–300 |
| zhanret | id | INT | PK |
| zhanret | emri | VARCHAR(40) | NOT NULL, UNIQUE |
| filmi_zhanri | filmi_id | INT | PK pjesë e përbërë, FK → filmat.id, NOT NULL |
| filmi_zhanri | zhanri_id | INT | PK pjesë e përbërë, FK → zhanret.id, NOT NULL |
| shfaqjet | id | INT | PK |
| shfaqjet | filmi_id | INT | FK → filmat.id, NOT NULL |
| shfaqjet | kinemaja_id | INT | FK → kinemate.id, NOT NULL |
| shfaqjet | data_shfaqjes | DATE | NOT NULL |
| shfaqjet | ora | TIME | NOT NULL |
| shfaqjet | cmimi | DECIMAL(6,2) | NOT NULL, CHECK > 0 |
| shfaqjet | kapaciteti | INT | NOT NULL, CHECK > 0 |
| biletat | id | INT | PK |
| biletat | shfaqja_id | INT | FK → shfaqjet.id, NOT NULL |
| biletat | emri_fiktiv | VARCHAR(60) | NOT NULL, CHECK gjatësia 2–60 pas trim |
| biletat | sasia | INT | NOT NULL, DEFAULT 1, CHECK 1–6 |

UNIQUE shtesë: (kinemaja_id, data_shfaqjes, ora) te shfaqjet; modeli i thjeshtuar supozon një sallë për kinema. Çelësi i përbërë (filmi_id, zhanri_id) nuk lejon përsëritje të së njëjtës lidhje.

## Matrica CRUD (modeli i roleve)
C = krijo, R = lexo, U = ndrysho, D = fshi; – = nuk ka leje.
| Entiteti | Vizitor | Operator | Administrator |
|---|---|---|---|
| Kinematë | R | R | CRUD |
| Filmat | R | R | CRUD |
| Zhanret | R | R | CRUD |
| Filmi_zhanri | R | R | CRUD |
| Shfaqjet | R | R | CRUD |
| Biletat | – | CRUD | CRUD |

Në prototip, rolet Vizitor/Operator përdorin të njëjtën faqe pa login; CRUD i katalogut nuk është implementuar. Matrica përshkruan sistemin e planifikuar.

## ERD
![ERD](erd.png)

Burimi i editueshëm: [erd.drawio](erd.drawio).
- Kinematë 1:N shfaqjet; një kinema mund të ketë shumë shfaqje.
- Filmat 1:N shfaqjet; një film mund të shfaqet disa herë.
- Shfaqjet 1:N biletat; shumë rezervime i përkasin një shfaqjeje.
- Filmat N:M zhanret; tabela filmi_zhanri e ndan lidhjen në dy 1:N. Të dhënat fillestare kanë pesë lidhje; struktura lejon shumë zhanre për film dhe shumë filma për zhanër.

## Normalizimi deri në 3NF
**Tabela e dobët (0NF):**
| Rezervimi | Emri | Filmi | Zhanret | Kinema | Qyteti | Data/ora | Çmimi | Sasia |
|---|---|---|---|---|---|---|---|---|
| 1 | Vizitori 01 | Përtej Yjeve | Fantashkencë, Aksion | Kino Qendra | Prishtinë | 20.12/18:00 | 5,50 | 2 |
| 2 | Vizitori 06 | Përtej Yjeve | Fantashkencë, Aksion | Kino Qendra | Prishtinë | 20.12/18:00 | 5,50 | 1 |

Anomali: nuk shtohet film pa rezervim; ndryshimi i kinemasë kërkon përditësim në disa rreshta; fshirja e rezervimit të fundit humb informacionin e filmit.

- **1NF:** çdo qelizë përmban një vlerë atomike. Zhanret shumëvlerëshe ndahen në rreshta; caktohet çelës i përbërë (rezervimi_id, zhanri_id).
- **2NF:** hiqen varësitë e pjesshme nga ai çelës. Të dhënat e rezervimit varen vetëm nga rezervimi_id, emri i zhanrit vetëm nga zhanri_id. Krijohen Rezervimi1, Zhanri dhe lidhja Rezervimi_Zhanri si hap i përkohshëm.
- **3NF:** hiqen varësitë transitore: rezervimi_id → shfaqja_id → filmi_id/kinemaja_id; filmi_id → titulli/kohëzgjatja; kinemaja_id → emri/qyteti. Ndajmë 6 tabelat e ERD-së. Zhanri i përket filmit, jo rezervimit, prandaj lidhja përfundimtare është filmi_zhanri. Çdo atribut joçelës varet nga çelësi i tabelës dhe jo nga atribut tjetër joçelës. Totali llogaritet nga sasia × çmimi dhe nuk kopjohet.

## SQL dhe provat
1. Në phpMyAdmin krijo databazën bosh kino_prishtina me utf8mb4.
2. Importo database/schema.sql, pastaj database/seed.sql.
3. Kontrollo që secila nga gjashtë tabelat ka 5 rreshta.
4. Kopjo dhe ekzekuto veçmas dy INSERT-et e database/testet.sql.

| Prova | Rezultati i pritur | Rezultati në phpMyAdmin |
|---|---|---|
| FK: shfaqja_id=999 | Refuzohet sepse nuk ekziston shfaqja | Për t'u plotësuar nga nxënësi |
| CHECK: sasia=7 | Refuzohet sepse është jashtë intervalit 1–6 | Për t'u plotësuar nga nxënësi |

Ruaj pamjet e gabimeve në docs/ dhe shkruaj mesazhin real të serverit. Kontrollo versionin e MySQL/MariaDB që zbaton CHECK. Kufizimet e kapacitetit total zbatohen nga JS në prototip; në sistemin real duhen kontroll transaksional në backend/databazë.
