DELETE FROM buku;
DELETE FROM kategori;
ALTER TABLE buku AUTO_INCREMENT = 1;
ALTER TABLE kategori AUTO_INCREMENT = 1;

INSERT INTO kategori (nama) VALUES
('Novel'), ('Pengembangan Diri'), ('Pemrograman'), ('Sains'), ('Sejarah'), ('Komik');

INSERT INTO buku (judul, penulis, tahun, stok, kategori_id) VALUES
('Laskar Pelangi', 'Andrea Hirata', 2005, 7, 1),
('Bumi Manusia', 'Pramoedya Ananta Toer', 1980, 4, 1),
('Ronggeng Dukuh Paruk', 'Ahmad Tohari', 1982, 0, 1),
('Cantik Itu Luka', 'Eka Kurniawan', 2002, 3, 1),
('Filosofi Teras', 'Henry Manampiring', 2018, 9, 2),
('Atomic Habits', 'James Clear', 2018, 5, 2),
('Clean Code', 'Robert C. Martin', 2008, 2, 3),
('The Pragmatic Programmer', 'Andrew Hunt dan David Thomas', 1999, 1, 3),
('Eloquent JavaScript', 'Marijn Haverbeke', 2011, 6, 3),
('Cosmos', 'Carl Sagan', 1980, 2, 4),
('A Brief History of Time', 'Stephen Hawking', 1988, 0, 4),
('Sapiens', 'Yuval Noah Harari', 2011, 8, 5);