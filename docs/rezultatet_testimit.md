# Rezultatet paraprake të testimit

Më 16.12.2026 u kontrollua sintaksa e JavaScript me Node.js dhe u testua logjika me objekte simuluese të DOM-it dhe localStorage. Ky është test i logjikës, jo ekzekutim real në shfletues.

| Testi | Rezultati i logjikës |
|---|---|
| TC01 | PASS |
| TC02 | PASS |
| TC03 | PASS |
| TC04 | PASS |
| TC05 | PASS |
| TC06 | PASS |
| TC07 | PASS |
| TC08 | PASS |
| TC09 | PASS |
| Kapaciteti | PASS |
| TC10 | Në pritje – kërkon shfletues real |

Për TC09 u verifikua caktimi i textContent; verifikimi vizual dhe Console mbeten për shfletuesin real.

## SQL – kontroll paraprak i kufizuar
Skedarët u ekzekutuan në SQLite me FK aktiv dhe funksion CHAR_LENGTH të përshtatur. Ky nuk zëvendëson importin në MySQL/MariaDB përmes phpMyAdmin.

- kinemate: 5 rreshta
- filmat: 5 rreshta
- zhanret: 5 rreshta
- filmi_zhanri: 5 rreshta
- shfaqjet: 5 rreshta
- biletat: 5 rreshta
- FK: PASS – FOREIGN KEY constraint failed
- CHECK: PASS – CHECK constraint failed: sasia BETWEEN 1 AND 6

Importi real në phpMyAdmin, pamja e ekranit dhe provat online janë në pritje.
