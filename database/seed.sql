-- Vetëm të dhëna fiktive. Ekzekuto pas schema.sql.
INSERT INTO kinemate (id, emri, qyteti) VALUES
(1,'Kino Qendra','Prishtinë'),(2,'Kino Drita','Prishtinë'),(3,'Kino Aurora','Prishtinë'),(4,'Kino Horizont','Prishtinë'),(5,'Kino Parku','Prishtinë');
INSERT INTO filmat (id,titulli,kohezgjatja) VALUES
(1,'Përtej Yjeve',110),(2,'Hapat e Fundit',95),(3,'Mbrëmje me Miq',100),(4,'Kodi i Humbur',120),(5,'Mbretëria e Erës',85);
INSERT INTO zhanret (id,emri) VALUES
(1,'Fantashkencë'),(2,'Dramë'),(3,'Komedi'),(4,'Aksion'),(5,'Animacion');
INSERT INTO filmi_zhanri (filmi_id,zhanri_id) VALUES (1,1),(2,2),(3,3),(4,4),(5,5);
INSERT INTO shfaqjet (id,filmi_id,kinemaja_id,data_shfaqjes,ora,cmimi,kapaciteti) VALUES
(1,1,1,'2026-12-20','18:00:00',5.50,80),
(2,2,2,'2026-12-20','19:30:00',5.00,60),
(3,3,3,'2026-12-21','17:00:00',4.50,70),
(4,4,4,'2026-12-21','20:00:00',6.00,90),
(5,5,5,'2026-12-22','16:00:00',4.00,50);
INSERT INTO biletat (id,shfaqja_id,emri_fiktiv,sasia) VALUES
(1,1,'Vizitori 01',2),(2,2,'Vizitori 02',1),(3,3,'Vizitori 03',3),(4,4,'Vizitori 04',2),(5,5,'Vizitori 05',4);
