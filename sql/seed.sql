INSERT INTO categorias (nome) VALUES
('Hortaliças'), ('Frutas'), ('Laticínios'), ('Mel e Doces'), ('Panificados'), ('Ovos');

INSERT INTO produtores (nome, descricao, cidade, telefone, imagem_url) VALUES
('Dona Alzira', 'Agricultora há 30 anos, cultiva hortaliças sem veneno no sítio da família.', 'Ibiúna', '(15) 99111-0001', 'https://picsum.photos/seed/produtor1/600/400'),
('Sítio Bela Vista', 'Pomar familiar com frutas da estação colhidas no ponto.', 'Piedade', '(15) 99111-0002', 'https://picsum.photos/seed/produtor2/600/400'),
('Laticínios Serra Verde', 'Queijos e iogurtes artesanais feitos com leite de produção própria.', 'São Roque', '(11) 99111-0003', 'https://picsum.photos/seed/produtor3/600/400'),
('Apiário Flor do Campo', 'Mel puro e derivados de apicultura sustentável.', 'Mairinque', '(11) 99111-0004', 'https://picsum.photos/seed/produtor4/600/400'),
('Padaria da Roça', 'Pães e bolos de forno a lenha, com farinha local.', 'Ibiúna', '(15) 99111-0005', 'https://picsum.photos/seed/produtor5/600/400');

INSERT INTO produtos (nome, descricao, preco, unidade, disponivel, imagem_url, categoria_id, produtor_id) VALUES
('Alface crespa', 'Maço de alface fresca colhida no dia.', 3.50, 'maço', TRUE, 'https://picsum.photos/seed/produto1/600/400', 1, 1),
('Couve manteiga', 'Couve fresca, ótima para refogar.', 3.00, 'maço', TRUE, 'https://picsum.photos/seed/produto2/600/400', 1, 1),
('Tomate orgânico', 'Tomate maduro cultivado sem agrotóxicos.', 9.90, 'kg', TRUE, 'https://picsum.photos/seed/produto3/600/400', 1, 1),
('Cenoura', 'Cenoura doce e crocante.', 5.50, 'kg', FALSE, 'https://picsum.photos/seed/produto4/600/400', 1, 1),
('Laranja pera', 'Laranja suculenta para suco.', 4.80, 'kg', TRUE, 'https://picsum.photos/seed/produto5/600/400', 2, 2),
('Banana prata', 'Banana prata madura na medida.', 6.20, 'kg', TRUE, 'https://picsum.photos/seed/produto6/600/400', 2, 2),
('Mamão papaia', 'Mamão doce, colhido maduro.', 7.50, 'un', TRUE, 'https://picsum.photos/seed/produto7/600/400', 2, 2),
('Morango', 'Bandeja de morangos frescos.', 12.00, 'bandeja', FALSE, 'https://picsum.photos/seed/produto8/600/400', 2, 2),
('Queijo minas frescal', 'Queijo fresco artesanal, 500 g.', 22.00, 'un', TRUE, 'https://picsum.photos/seed/produto9/600/400', 3, 3),
('Iogurte natural', 'Iogurte sem conservantes, pote de 500 ml.', 8.50, 'un', TRUE, 'https://picsum.photos/seed/produto10/600/400', 3, 3),
('Manteiga de garrafa', 'Manteiga clarificada artesanal, 200 g.', 18.00, 'un', TRUE, 'https://picsum.photos/seed/produto11/600/400', 3, 3),
('Requeijão cremoso', 'Requeijão caseiro, pote de 250 g.', 11.00, 'un', FALSE, 'https://picsum.photos/seed/produto12/600/400', 3, 3),
('Mel de eucalipto', 'Mel puro, vidro de 500 g.', 28.00, 'un', TRUE, 'https://picsum.photos/seed/produto13/600/400', 4, 4),
('Mel de laranjeira', 'Mel claro e suave, vidro de 500 g.', 30.00, 'un', TRUE, 'https://picsum.photos/seed/produto14/600/400', 4, 4),
('Geleia de goiaba', 'Geleia caseira sem corantes, 300 g.', 14.00, 'un', TRUE, 'https://picsum.photos/seed/produto15/600/400', 4, 4),
('Pão caseiro', 'Pão de fermentação natural, 500 g.', 10.00, 'un', TRUE, 'https://picsum.photos/seed/produto16/600/400', 5, 5),
('Bolo de fubá', 'Bolo de fubá macio feito na hora.', 16.00, 'un', TRUE, 'https://picsum.photos/seed/produto17/600/400', 5, 5),
('Broa de milho', 'Broa tradicional crocante por fora.', 9.00, 'un', TRUE, 'https://picsum.photos/seed/produto18/600/400', 5, 5),
('Ovos caipiras', 'Dúzia de ovos de galinhas criadas soltas.', 15.00, 'dúzia', TRUE, 'https://picsum.photos/seed/produto19/600/400', 6, 1),
('Ovos de codorna', 'Cartela com 30 ovos de codorna.', 12.00, 'cartela', TRUE, 'https://picsum.photos/seed/produto20/600/400', 6, 2);

INSERT INTO feiras (titulo, descricao, local, data_hora) VALUES
('Feira de Natal da Cooperativa', 'Edição especial com cestas de Natal e degustações.', 'Praça da Matriz, Ibiúna', '2026-12-19 08:00:00'),
('Feira de Verão', 'Frutas da estação e sucos naturais.', 'Parque Municipal, Piedade', '2027-01-09 07:30:00'),
('Feira do Produtor', 'Encontro mensal com todos os produtores.', 'Sede da Cooperativa, Ibiúna', '2027-01-23 08:00:00'),
('Feira de Queijos e Mel', 'Oficina de queijos e degustação de méis.', 'Centro Cultural, São Roque', '2027-02-06 09:00:00');
