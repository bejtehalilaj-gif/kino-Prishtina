-- Ekzekuto SECILËN komandë gabim veçmas në phpMyAdmin.
-- Pritet refuzim për FK: shfaqja 999 nuk ekziston.
INSERT INTO biletat (id,shfaqja_id,emri_fiktiv,sasia) VALUES (99,999,'Vizitori Test',2);
-- Pritet refuzim për CHECK: lejohet vetëm sasia 1–6.
INSERT INTO biletat (id,shfaqja_id,emri_fiktiv,sasia) VALUES (100,1,'Vizitori Test',7);
-- Kontrolli: duhet të japë 5 rreshta, nëse databaza është e sapoimportuar.
SELECT * FROM biletat;
