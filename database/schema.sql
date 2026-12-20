-- MySQL 8.0.16+ / MariaDB me CHECK aktiv.
-- Krijo një databazë bosh në phpMyAdmin, zgjidhe dhe importo këtë skedar.
CREATE TABLE kinemate (
  id INT PRIMARY KEY,
  emri VARCHAR(80) NOT NULL UNIQUE,
  qyteti VARCHAR(60) NOT NULL DEFAULT 'Prishtinë'
);
CREATE TABLE filmat (
  id INT PRIMARY KEY,
  titulli VARCHAR(100) NOT NULL UNIQUE,
  kohezgjatja INT NOT NULL CHECK (kohezgjatja BETWEEN 1 AND 300)
);
CREATE TABLE zhanret (
  id INT PRIMARY KEY,
  emri VARCHAR(40) NOT NULL UNIQUE
);
CREATE TABLE filmi_zhanri (
  filmi_id INT NOT NULL,
  zhanri_id INT NOT NULL,
  PRIMARY KEY (filmi_id, zhanri_id),
  FOREIGN KEY (filmi_id) REFERENCES filmat(id),
  FOREIGN KEY (zhanri_id) REFERENCES zhanret(id)
);
CREATE TABLE shfaqjet (
  id INT PRIMARY KEY,
  filmi_id INT NOT NULL,
  kinemaja_id INT NOT NULL,
  data_shfaqjes DATE NOT NULL,
  ora TIME NOT NULL,
  cmimi DECIMAL(6,2) NOT NULL CHECK (cmimi > 0),
  kapaciteti INT NOT NULL CHECK (kapaciteti > 0),
  FOREIGN KEY (filmi_id) REFERENCES filmat(id),
  FOREIGN KEY (kinemaja_id) REFERENCES kinemate(id),
  UNIQUE (kinemaja_id, data_shfaqjes, ora)
);
CREATE TABLE biletat (
  id INT PRIMARY KEY,
  shfaqja_id INT NOT NULL,
  emri_fiktiv VARCHAR(60) NOT NULL CHECK (CHAR_LENGTH(TRIM(emri_fiktiv)) BETWEEN 2 AND 60),
  sasia INT NOT NULL DEFAULT 1 CHECK (sasia BETWEEN 1 AND 6),
  FOREIGN KEY (shfaqja_id) REFERENCES shfaqjet(id)
);
