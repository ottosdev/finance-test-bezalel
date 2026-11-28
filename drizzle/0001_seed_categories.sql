-- The 16 default categories, all active, in the order of table 3.2 (categories-001, section 3.2; decision 0017).
INSERT INTO "categories" ("code", "name", "type", "active", "position") VALUES
	('REC-SAL', 'Salário', 'income', true, 1),
	('REC-EXT', 'Renda extra', 'income', true, 2),
	('REC-REN', 'Rendimentos', 'income', true, 3),
	('REC-OUT', 'Outras receitas', 'income', true, 4),
	('DES-MOR', 'Moradia', 'expense', true, 5),
	('DES-CON', 'Contas da casa', 'expense', true, 6),
	('DES-ALI', 'Alimentação', 'expense', true, 7),
	('DES-RES', 'Restaurantes', 'expense', true, 8),
	('DES-TRA', 'Transporte', 'expense', true, 9),
	('DES-SAU', 'Saúde', 'expense', true, 10),
	('DES-EDU', 'Educação', 'expense', true, 11),
	('DES-LAZ', 'Lazer', 'expense', true, 12),
	('DES-ASS', 'Assinaturas', 'expense', true, 13),
	('DES-VES', 'Vestuário', 'expense', true, 14),
	('DES-PRE', 'Presentes', 'expense', true, 15),
	('DES-OUT', 'Outras despesas', 'expense', true, 16);
