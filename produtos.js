// =========================================================
// ARRAY ÚNICO E CONSOLIDADO: 'produtos' (82 itens no total)
// O array foi definido com 'let' para permitir a concatenação
// dos novos itens logo em seguida.
// =========================================================
let produtos = [
    // --- 63 Produtos Originais + 12 Novos Produtos de Ração/Frango ---
    { nome: "Abacaxi", descricao: "Produto: Abacaxi <br> Preço Atual: R$ 5,99 <br> Preço Original: R$ 7,99 <br> Atacado: ABACAXI CX C/10 UN", preco: "65,00 por 59,90", imagem: "imagens/abacaxi.jpg", precoAtacado: 59.90 },
    { nome: "Abs Always Suave c/ Abas", descricao: "Produto: Abs Always Suave c/ Abas <br> Preço Atual: R$ 5,39 <br> Preço Original: R$ 7,19 <br> Atacado: Não disponível", preco: "Não disponível", imagem: "imagens/abs.jpg", precoAtacado: null },
    { nome: "Açúcar Barraçol 1kg", descricao: "Produto: Açúcar Barraçol 1kg <br> Preço Atual: R$ 3,99 <br> Preço Original: - <br> Atacado: ACUCAR BARRALCOOL 1KG FDC/30", preco: "116,00", imagem: "imagens/acucar.jpg", precoAtacado: 116.00 },
    { nome: "Água Sanitária Qualybril 1L", descricao: "Produto: Água Sanitária Qualybril 1L <br> Preço Atual: R$ 10,00 <br> Preço Original: - <br> Atacado: AGUA SANITARIA QUALYBRIL 1LT CX12UN", preco: "24,59 por 20,00", imagem: "imagens/agua.jpg", precoAtacado: 20.00 },
    { nome: "Amaciante Brilhante 2L", descricao: "Produto: Amaciante Brilhante Toque de Carinho 2L <br> Preço Atual: R$ 4,99 <br> Preço Original: R$ 5,99 <br> Atacado: AMACIANTE BRINORT TOQUE DE CARINHO 2L FD/6 UN", preco: "35,99 por 29,94", imagem: "imagens/amaciante.jpg", precoAtacado: 29.94 },
    { nome: "Banana Prata (Kg)", descricao: "Produto: Banana Prata (Kg) <br> Preço Atual: R$ 4,99 <br> Preço Original: R$ 5,99 <br> Atacado: BANANA PRATA CAIXA 20KG", preco: "94,00", imagem: "imagens/banana.jpg", precoAtacado: 94.00 },
    { nome: "Biscoito Cream Cracker", descricao: "Produto: Biscoito Cream Cracker Peti Van Tost 350g <br> Preço Atual: R$ 3,99 <br> Preço Original: R$ 4,39 <br> Atacado: BISCOITO CREAM CRACKER PETYAN 350G CX C/20", preco: "69,90", imagem: "imagens/biscoito.jpg", precoAtacado: 69.90 },
    { nome: "Café Puro 100g", descricao: "Produto: Café Puro 100g <br> Preço Atual: R$ 11,99 <br> Preço Original: - <br> Atacado: CAFE PURO 100G FD C/50", preco: "363,59 por 299,75", imagem: "imagens/puro100g.jpg", precoAtacado: 299.75 },
    { nome: "Feijão Carioca Dona de 1kg", descricao: "Produto: Feijão Carioca Dona de 1kg <br> Atacado: FEIJÃO CARIOCA DONA DE 1KG FD C/10", preco: "72,59", imagem: "imagens/feijao.jpg", precoAtacado: 72.59 },
    { nome: "Óleo de Soja Concordia 900ml", descricao: "Produto: Óleo de Soja Concordia 900ml <br> Atacado: ÓLEO DE SOJA CONCORDIA 900ML CX C/20UN", preco: "184,99 por 179,8", imagem: "imagens/oleo.jpg", precoAtacado: 179.80 },
    { nome: "Macarrão Comum Spaguetto 400g", descricao: "Atacado: MACARRAO COMUM SPAGUETTO 400G FDC/20", preco: "46,69 por 40,00", imagem: "imagens/macarrao.jpg", precoAtacado: 40.00 },
    { nome: "Sabão Cutia 500g", descricao: "Atacado: SABAO CUTIA 500G CX C/40", preco: "188,00 por 159,6", imagem: "imagens/cutia.jpg", precoAtacado: 159.60 },
    { nome: "Sabão em Pó Ala Rosas e Flor de Lis 400g", descricao: "Atacado: SABAO EM PO ALA ROSAS E FLOR DE LIS 400G FD27", preco: "98,00 por 90,00", imagem: "imagens/ala.jpg", precoAtacado: 90.00 },
    { nome: "Frango Maringá CX 20KG", descricao: "Atacado: FRANGO MARINGA CX 20KG", preco: "216,99 por 199,8", imagem: "imagens/maringa.jpg", precoAtacado: 199.80 },
    { nome: "Salsicha Mana Caixa 6X3 18KG", descricao: "Atacado: SALSICHA MANA CAIXA 6X3 18KG", preco: "189,00", imagem: "imagens/mana.jpg", precoAtacado: 189.00 },
    { nome: "Salsicha Mana Caixa 4X5 20KG", descricao: "Atacado: SALSICHA MANA CAIXA 4X5 20KG", preco: "189,00", imagem: "imagens/mana.jpg", precoAtacado: 189.00 },
    { nome: "Leite Líquido Elege Integral 1L", descricao: "Atacado: LEITE LIQUIDO ELEGE INTEGRAL 1L CX/12", preco: "92,49 por 83,88", imagem: "imagens/elege.jpg", precoAtacado: 83.88 },
    { nome: "Margarina Deline 250g", descricao: "Atacado: MARGARINA DELINE 250G CX24", preco: "95,00", imagem: "imagens/deline.jpg", precoAtacado: 95.00 },
    { nome: "Frango Empanado Nobre UN CX C/30", descricao: "Atacado: FRANGO EMPANADO NOBRE UN CX C/30", preco: "65,00 por 60,00", imagem: "imagens/nobre.jpg", precoAtacado: 60.00 },
    { nome: "Biscoito Petit Cracker 400g", descricao: "Atacado: BISCOITO PETIT CRAKER 400G CX/20", preco: "179,80", imagem: "imagens/peti.jpg", precoAtacado: 179.80 },
    { nome: "Macarrão Favorita 400g", descricao: "Atacado: MACARRAO FAVORITA 400G FD C/20", preco: "69,49 por 66,66", imagem: "imagens/favorita.jpg", precoAtacado: 66.66 },
    { nome: "Molho Pomarola Tradicional 260g", descricao: "Atacado: MOLHO POMAROLA TRADICIONAL 260G CX C/27", preco: "89,69 por 74,25", imagem: "imagens/pomarola.jpg", precoAtacado: 74.25 },
    { nome: "Leite Condensado Mococa 395g", descricao: "Atacado: LEITE CONDENSADO MISTURA LACTEA MOCOCA 395G CX27UN", preco: "131,49", imagem: "imagens/mococa.jpg", precoAtacado: 131.49 },
    { nome: "Maionese Hellmann's Sachê 200g", descricao: "Atacado: MAIONESE HELLMANNS SACHE 200G CX/24", preco: "149,00 por 143,76", imagem: "imagens/maionese.jpg", precoAtacado: 143.76 },
    { nome: "Calabresa Nobre Caixa 10KG", descricao: "Atacado: CALABRESA NOBRE CAIXA 10KG", preco: "270,00", imagem: "imagens/calabresa-nobre.jpg", precoAtacado: 270.00 },
    { nome: "Salsicha HotDog Donali 3KG", descricao: "Atacado: SALSICHA HOTDOG DONALI 3KG CAIXA 18KG", preco: "146,00", imagem: "imagens/salsicha-donali.jpg", precoAtacado: 146.00 },
    { nome: "Calabresa Nobre PCT 2KG", descricao: "Atacado: CALABRESA NOBRE PCT 2KG", preco: "54,99", imagem: "imagens/calabresa-nobre.jpg", precoAtacado: 54.99 },
    { nome: "Salsicha Mana PCT 5KG", descricao: "Atacado: SALSICHA MANA PCT 5KG", preco: "44,99", imagem: "imagens/mana.jpg", precoAtacado: 44.99 },
    { nome: "Salsicha HotDog Donali PCT 3KG", descricao: "Atacado: SALSICHA HOTDOG DONALI PCT 3KG", preco: "27,49", imagem: "imagens/salsicha-donali.jpg", precoAtacado: 27.49 },
    { nome: "Detergente Limpol Coco 500ml", descricao: "Atacado: DETERGENTE LIMPOL COCO 500ML CX C/24", preco: "78,69", imagem: "imagens/limpol-coco.jpg", precoAtacado: 78.69 },
    { nome: "Detergente Limpol Maçã 500ml", descricao: "Atacado: DETERGENTE LIMPOL MACA 500ML CX C/24", preco: "75,00", imagem: "imagens/limpol-maca.jpg", precoAtacado: 75.00 },
    { nome: "Detergente Limpol Cristal 500ml", descricao: "Atacado: DETERGENTE LIMPOL CRISTAL 500ML CX C/24", preco: "75,00", imagem: "imagens/limpol-cristal.jpg", precoAtacado: 75.00 },
    { nome: "Limpa Alumínio Econômico 500ml", descricao: "Atacado: LIMPA ALUMINIO ECONOMICO 500ML CX/24", preco: "52,00", imagem: "imagens/limpa-aluminio.jpg", precoAtacado: 52.00 },
    { nome: "Desinfetante Brinort Eucalipto 2L", descricao: "Atacado: DESINFETANTE BRINORT EUCALIPTO 2L FD C/6", preco: "42,09", imagem: "imagens/brinort-eucalipto.jpg", precoAtacado: 42.09 },
    { nome: "Desinfetante Brinort Floral 2L", descricao: "Atacado: DESINFETANTE BRINORT FLORAL 2L FD C/6", preco: "37,49", imagem: "imagens/brinort-floral.jpg", precoAtacado: 37.49 },
    { nome: "Desinfetante Brinort Jasmim 2L", descricao: "Atacado: DESINFETANTE BRINORT JASMIM 2L FD C/6", preco: "42,09", imagem: "imagens/brinort-jasmim.jpg", precoAtacado: 42.09 },
    { nome: "Desinfetante Brinort Jasmim 500ml", descricao: "Atacado: DESINFETANTE BRINORT JASMIM 500ML FD12", preco: "28,59", imagem: "imagens/brinort-jasmim-500.jpg", precoAtacado: 28.59 },
    { nome: "Desinfetante Brinort Lavanda 500ml", descricao: "Atacado: DESINFETANTE BRINORT LAVANDA 500 ML FDC/12", preco: "25,59", imagem: "imagens/brinort-lavanda.jpg", precoAtacado: 25.59 },
    { nome: "Desinfetante Hiperplus Floral 2L", descricao: "Atacado: DESINFETANTE HIPERPLUS FLORAL 2L FDC/6", preco: "45,59", imagem: "imagens/hiperplus-floral.jpg", precoAtacado: 45.59 },
    { nome: "Desinfetante Qualybril Eucalipto 2L", descricao: "Atacado: DESINFETANTE QUALYBRIL EUCALIPTO 2L FDC/06", preco: "34,59", imagem: "imagens/qualybril-eucalipto.jpg", precoAtacado: 34.59 },
    { nome: "Desinfetante Qualybril Eucalipto 500ml", descricao: "Atacado: DESINFETANTE QUALYBRIL EUCALIPTO 500ML FD/12", preco: "25,00", imagem: "imagens/qualybril-eucalipto-500.jpg", precoAtacado: 25.00 },
    { nome: "Desinfetante Qualybril Floral 500ml", descricao: "Atacado: DESINFETANTE QUALYBRIL FLORAL 500ML FD/12", preco: "25,00", imagem: "imagens/qualybril-floral.jpg", precoAtacado: 25.00 },
    { nome: "Desinfetante Qualybril Flores 500ml", descricao: "Atacado: DESINFETANTE QUALYBRIL FLORES 500ML FD12", preco: "25,00", imagem: "imagens/qualybril-flores.jpg", precoAtacado: 25.00 },
    { nome: "Desinfetante Qualybril Lavanda 2L", descricao: "Atacado: DESINFETANTE QUALYBRIL LAVANDA 2L FDC/6", preco: "28,00", imagem: "imagens/qualybril-lavanda.jpg", precoAtacado: 28.00 },
    { nome: "Desinfetante Qualybril Lavanda 500ml", descricao: "Atacado: DESINFETANTE QUALYBRIL LAVANDA 500ML FDC/12", preco: "25,00", imagem: "imagens/qualybril-lavanda-500.jpg", precoAtacado: 25.00 },
    { nome: "Desinfetante Qualybril Pinho 2L", descricao: "Atacado: DESINFETANTE QUALYBRIL PINHO 2LT FDC/06", preco: "37,79", imagem: "imagens/qualybril-pinho.jpg", precoAtacado: 37.79 },
    { nome: "Desinfetante Qualybril Pinho 500ml", descricao: "Atacado: DESINFETANTE QUALYBRIL PINHO 500ML FDC/12", preco: "25,00", imagem: "imagens/qualybril-pinho-500.jpg", precoAtacado: 25.00 },
    { nome: "Desinfetante Qualybril Talco 2L", descricao: "Atacado: DESINFETANTE QUALYBRIL TALCO 2L FDC06", preco: "28,00", imagem: "imagens/qualybril-talco.jpg", precoAtacado: 28.00 },
    { nome: "Desinfetante Qualybril Talco 500ml", descricao: "Atacado: DESINFETANTE QUALYBRIL TALCO 500ML FDC/12", preco: "25,00", imagem: "imagens/qualybril-talco-500.jpg", precoAtacado: 25.00 },
    { nome: "Sabão em Pó Ala Coco 400g", descricao: "Atacado: SABAO EM PO ALA CUIDADO DO COCO 400G FDC/27", preco: "102,49", imagem: "imagens/ala-coco.jpg", precoAtacado: 102.49 },
    { nome: "Sabão em Pó Ala Lavanda 400g", descricao: "Atacado: SABAO EM PO ALA LAVANDA 400G FDC27", preco: "98,00", imagem: "imagens/ala-lavanda.jpg", precoAtacado: 98.00 },
    { nome: "Sabão em Pó Ala Limão 400g", descricao: "Atacado: SABAO EM PO ALA LIMAO & BICAR 400G FD/27", preco: "106,99", imagem: "imagens/ala-limao.jpg", precoAtacado: 106.99 },
    { nome: "Sabão em Pó Ala Rosas 400g", descricao: "Atacado: SABAO EM PO ALA ROSAS E FLOR DE LIS 400G FD27", preco: "98,00", imagem: "imagens/ala-rosas.jpg", precoAtacado: 98.00 },
    { nome: "Lã de Aço Assolan 45g", descricao: "Atacado: LA DE ACO ASSOLAN 45G CX C/20UN", preco: "46,69", imagem: "imagens/assolan.jpg", precoAtacado: 46.69 },
    { nome: "Composto Lácteo Dobon 120g", descricao: "Atacado: COMPOSTO LACTEO DOBON 120G FD C/80", preco: "354,00", imagem: "imagens/dobon-120.jpg", precoAtacado: 354.00 },
    { nome: "Composto Lácteo Dobon 400g", descricao: "Atacado: COMPOSTO LACTEO DOBON 400G FD25", preco: "361,00", imagem: "imagens/dobon-400.jpg", precoAtacado: 361.00 },
    { nome: "Composto Lácteo Duleve 120g", descricao: "Atacado: COMPOSTO LACTEO DULEVE 120G FDC/60", preco: "278,00", imagem: "imagens/duleve-120.jpg", precoAtacado: 278.00 },
    { nome: "Composto Lácteo Duleve 400g", descricao: "Atacado: COMPOSTO LACTEO DULEVE 400G FD C/25", preco: "275,00", imagem: "imagens/duleve-400.jpg", precoAtacado: 275.00 },
    { nome: "Composto Lácteo Natumilk 120g", descricao: "Atacado: COMPOSTO LACTEO NATUMILK 120G FDC/60", preco: "154,00", imagem: "imagens/natumilk-120.jpg", precoAtacado: 154.00 },
    { nome: "Composto Lácteo Natumilk 400g", descricao: "Atacado: COMPOSTO LACTEO NATUMILK 400G FDC/18", preco: "154,00", imagem: "imagens/natumilk-400.jpg", precoAtacado: 154.00 },
    { nome: "Feijão Carioca da Casa 1kg", descricao: "Atacado: FEIJAO CARIOCA DA CASA 1KG FD C/10", preco: "68,00", imagem: "imagens/feijao.jpg", precoAtacado: 68.00 },
    { nome: "Feijão Carioca Dona de 1kg", descricao: "Atacado: FEIJAO CARIOCA DONA DE 1KG FD C/10", preco: "72,59", imagem: "imagens/feijao.jpg", precoAtacado: 72.59 },
    { nome: "Feijão Carioca Dona de 500g", descricao: "Atacado: FEIJAO CARIOCA DONA DE 500G FD C/20", preco: "71,29", imagem: "imagens/feijao.jpg", precoAtacado: 71.29 },
    { nome: "Feijão Carioca Kicaldo T1 1kg", descricao: "Atacado: FEIJAO CARIOCA KICALDO T1 1KG FD C/10", preco: "80,00", imagem: "imagens/feijao.jpg", precoAtacado: 80.00 },
    { nome: "Feijão Fradinho Kicaldo T1 1kg", descricao: "Atacado: FEIJAO FRADINHO KICALDO T1 1KG FDC/10", preco: "65,00", imagem: "imagens/feijao.jpg", precoAtacado: 65.00 },
    { nome: "Feijão Jalo Dona de 1kg", descricao: "Atacado: FEIJAO JALO DONA DE 1KG FD C/10", preco: "93,00", imagem: "imagens/feijao.jpg", precoAtacado: 93.00 },
    { nome: "Feijão Jalo Dona de 500g", descricao: "Atacado: FEIJAO JALO DONA DE 500G FD C/20", preco: "91,00", imagem: "imagens/feijao.jpg", precoAtacado: 91.00 },
    { nome: "Feijão Preto Dona de 1kg", descricao: "Atacado: FEIJAO PRETO DONA DE 1KG FD C/10", preco: "61,00", imagem: "imagens/feijao.jpg", precoAtacado: 61.00 },
    { nome: "Feijão Preto Dona de 500g", descricao: "Atacado: FEIJAO PRETO DONA DE 500G FD C/20", preco: "61,00", imagem: "imagens/feijao.jpg", precoAtacado: 61.00 },
    { nome: "Feijão Rajado Dona de 500g", descricao: "Atacado: FEIJAO RAJADO DONA DE 500G FDC/20", preco: "83,00", imagem: "imagens/feijao.jpg", precoAtacado: 83.00 },
    { nome: "Feijão Rajado Kicaldo T1 1kg", descricao: "Atacado: FEIJAO RAJADO KICALDO T1 1KG FD C/10", preco: "83,00", imagem: "imagens/feijao.jpg", precoAtacado: 83.00 },
    { nome: "Refrigerante Flesh Cola 2L", descricao: "Atacado: REFRIGERANTE FLESH COLA 2L PCT C/09", preco: "47,00", imagem: "imagens/refrigerante-flesh.jpg", precoAtacado: 47.00 },
    { nome: "Sal Veneza 1kg", descricao: "Atacado: SAL VENEZA 1KG FD C/30", preco: "44,39", imagem: "imagens/sal-veneza.jpg", precoAtacado: 44.39 },
    { nome: "Sal Moído Potiguar 1kg", descricao: "Atacado: SAL MOIDO POTIGUAR 1KG FD C/30", preco: "42,49", imagem: "imagens/sal-potiguar.jpg", precoAtacado: 42.49 },
    { nome: "Abs Always Suave s/ Abas", descricao: "Atacado: ABS ALWAYS SUAVE S/ ABAS C/8UN CX24", preco: "155,69", imagem: "imagens/abs.jpg", precoAtacado: 155.69 },
    { nome: "Macarrão Bonsabor Espaguete 400g", descricao: "Atacado: MACARRAO BONSABOR ESPAGUETE 400G FD C/14", preco: "36,09", imagem: "imagens/macarrao-bonsabor.jpg", precoAtacado: 36.09 },
    { nome: "Macarrão Comum Spaguetto 400g", descricao: "Atacado: MACARRAO COMUM SPAGUETTO 400G FDC/20", preco: "46,69", imagem: "imagens/macarrao.jpg", precoAtacado: 46.69 },
    { nome: "Macarrão Favorita 400g", descricao: "Atacado: MACARRAO FAVORITA 400G FD C/20", preco: "69,49", imagem: "imagens/favorita.jpg", precoAtacado: 69.49 },
    { nome: "Macarrão Qdelicia 400g", descricao: "Atacado: MACARRAO QDELICIA 400G FD C/20", preco: "44,99", imagem: "imagens/macarrao-qdelicia.jpg", precoAtacado: 44.99 },
    { nome: "Creme de Leite Itambé 200g", descricao: "Atacado: CREME DE LEITE ITAMBE 200G CX C/27", preco: "125,00", imagem: "imagens/creme-leite-itambe.jpg", precoAtacado: 125.00 },
    { nome: "Creme de Leite Mococa Tradicional 200g", descricao: "Atacado: CREME DE LEITE MOCOCA TRADICIONAL 200G CX 27UN", preco: "89,99", imagem: "imagens/creme-leite-mococa.jpg", precoAtacado: 89.99 },
    { nome: "Creme de Leite Triângulo Mistura Láctea 200g", descricao: "Atacado: CREME DE LEITE TRIANGULO MISTURA LACTEA 200G CX/27", preco: "69,00", imagem: "imagens/creme-leite-triangulo.jpg", precoAtacado: 69.00 },
    { nome: "Bebida Láctea Mocoquinha Chocolate 200ml", descricao: "Atacado: BEBIDA LACTEA MOCOQUINHA CHOCOLATE 200ML CX27", preco: "45,00", imagem: "imagens/mocoquinha-chocolate.jpg", precoAtacado: 45.00 },
    { nome: "Frango a Passarinho Aurora 1kg", descricao: "Atacado: FRANGO A PASSARINHO AURORA 1KG CX10", preco: "222,69", imagem: "imagens/frango-passarinho-aurora.jpg", precoAtacado: 222.69 },
    { nome: "Frango a Passarinho Sadia 1kg", descricao: "Atacado: FRANGO A PASSARINHO SADIA 1KG CX C8", preco: "128,99", imagem: "imagens/frango-passarinho-sadia.jpg", precoAtacado: 128.99 },
    { nome: "Frango a Passarinho Seara 1kg", descricao: "Atacado: FRANGO A PASSARINHO SEARA 1KG CX C/12", preco: "198,00", imagem: "imagens/frango-passarinho-seara.jpg", precoAtacado: 198.00 },
    { nome: "Leite Condensado Mococa 395g", descricao: "Atacado: LEITE CONDENSADO MOCOCA 395G CX C/27UN", preco: "210,00", imagem: "imagens/mococa-condensado.jpg", precoAtacado: 210.00 },
    { nome: "Banana Pacovan CX 20kg", descricao: "Atacado: BANANA PACOVAN CX 20KG", preco: "130,00", imagem: "imagens/banana-pacovan.jpg", precoAtacado: 130.00 },
    { nome: "Melão Amarelo CX 13kg", descricao: "Atacado: MELAO AMARELO CX 13KG", preco: "97,00", imagem: "imagens/melao-amarelo.jpg", precoAtacado: 97.00 },
    { nome: "Abacate CX 18kg", descricao: "Atacado: ABACATE CX 18KG", preco: "170,00", imagem: "imagens/abacate.jpg", precoAtacado: 170.00 },
    { nome: "Ovo Branco Tipo 2 CAIXA C/12FORMAS", descricao: "Atacado: OVO BRANCO TIPO 2 CAIXA C/12FORMAS", preco: "195,00", imagem: "imagens/ovo.jpg", precoAtacado: 195.00 },
    { nome: "Ovo Branco Tipo 2 C/15 UN", descricao: "Atacado: OVO BRANCO TIPO 2 C/15 UN", preco: "10,59", imagem: "imagens/ovo.jpg", precoAtacado: 10.59 },
    { nome: "Margarina Deline 500g", descricao: "Atacado: MARGARINA DELINE 500G CX C/12", preco: "102,00", imagem: "imagens/deline-500g.jpg", precoAtacado: 102.00 },
    { nome: "Margarina Doriana c/ Sal 250g", descricao: "Atacado: MARGARINA DORIANA C/SAL 250G CX C/24", preco: "127,25", imagem: "imagens/doriana.jpg", precoAtacado: 127.25 },
    { nome: "Margarina Primor 250g", descricao: "Produto: MARGARINA PRIMOR 250 GR", preco: "3,49", imagem: "imagens/primor.jpg", precoAtacado: null },
    { nome: "Hambúrguer Friboi", descricao: "Atacado: HAMBURGUER FRIBOI CX C/36", preco: "53,00", imagem: "imagens/hamburguer-friboi.jpg", precoAtacado: 53.00 },

    // --- 12 Novos Produtos de Ração e Frango (Do seu array original) ---
    {
        nome: "Ração All Dog Adulto Carne/Cereais 25KG",
        descricao: "Atacado: RACAO ALL DOG ADULTO CARNE/CEREAIS 25KG",
        preco: "R$ 265,99",
        imagem: "imagens/padrao.jpg",
        precoAtacado: 265.99
    },
    {
        nome: "Ração Pedigree Adulto Carne/Veg 20KG",
        descricao: "Atacado: RACAO PEDIGREE ADULTO CARNE/VEG PCT 20KG",
        preco: "R$ 278,00",
        imagem: "imagens/padrao.jpg",
        precoAtacado: 278.00
    },
    {
        nome: "Ração Alpo Cães Adulto 18KG",
        descricao: "Atacado: RACAO ALPO CAES ADULTO CAR/FRG/CER/VEG 18KG",
        preco: "R$ 194,59",
        imagem: "imagens/padrao.jpg",
        precoAtacado: 194.59
    },
    {
        nome: "Ração Alpo Cães Filhote 10,1KG",
        descricao: "Atacado: RACAO ALPO CAES FILHOTE CAR/FRG/CER/VEG 10,1KG",
        preco: "R$ 157,79",
        imagem: "imagens/padrao.jpg",
        precoAtacado: 157.79
    },
    {
        nome: "Ração All Dog Adulto Carne/Cereais 15KG",
        descricao: "Atacado: RACAO ALL DOG ADULTO CARNE/CEREAIS 15KG",
        preco: "R$ 159,59",
        imagem: "imagens/padrao.jpg",
        precoAtacado: 159.59
    },
    {
        nome: "Ração Cães Adultos Family Plus 15 KG",
        descricao: "Atacado: RACAO CAES ADULTOS FAMILY PLUS 15 KG",
        preco: "R$ 85,29",
        imagem: "imagens/padrao.jpg",
        precoAtacado: 85.29
    },
    {
        nome: "Ração Gatos Whiskas Filhote Carne 10,1KG",
        descricao: "Atacado: RACAO GATOS WHISKAS FILHOTE CARNE 10,1KG",
        preco: "R$ 228,29",
        imagem: "imagens/padrao.jpg",
        precoAtacado: 228.29
    },
    {
        nome: "Ração Dogmil Prime Filhotes 15KG",
        descricao: "Atacado: RACAO DOGMIL PRIME FILHOTES 15KG",
        preco: "R$ 232,00",
        imagem: "imagens/padrao.jpg",
        precoAtacado: 232.00
    },
    {
        nome: "Ração Friskies Mar de Sabores 20KG",
        descricao: "Atacado: RACAO FRISKIES MAR DE SABORES 20KG",
        preco: "R$ 348,09",
        imagem: "imagens/padrao.jpg",
        precoAtacado: 348.09
    },
    {
        nome: "Ração Dogmil Prime Médio e Grande Porte 15KG",
        descricao: "Atacado: RACAO DOGMIL PRIME MEDIO E GRANDE PORTE 15KG",
        preco: "R$ 225,00",
        imagem: "imagens/padrao.jpg",
        precoAtacado: 225.00
    },
    {
        nome: "Ração Buddy Free 14 KG",
        descricao: "Atacado: RACAO BUDDY FREE 14 KG",
        preco: "R$ 125,00",
        imagem: "imagens/padrao.jpg",
        precoAtacado: 125.00
    },
    {
        nome: "Frango Pioneiro CX 20KG",
        descricao: "Atacado: FRANGO PIONEIRO CX 20KG",
        preco: "R$ 218,49",
        imagem: "imagens/padrao.jpg",
        precoAtacado: 218.49
    }
];

// =========================================================
// NOVOS PRODUTOS A SEREM ADICIONADOS (7 Itens)
// O array original 'produtos' será atualizado com estes novos.
// =========================================================
const novosProdutos = [
    {
        nome: "Água Sanitária Brilux 1L",
        descricao: "Atacado: AGUA SANITARIA BRILUX 1L CX C/12",
        preco: "R$ 32,79",
        imagem: "imagens/padrao.jpg", // Substitua pelo caminho da imagem real
        precoAtacado: 32.79
    },
    {
        nome: "Água Sanitária Econômica 1L",
        descricao: "Atacado: AGUA SANITARIA ECONOMICA 1L CX/12",
        preco: "R$ 38,00",
        imagem: "imagens/padrao.jpg", // Substitua pelo caminho da imagem real
        precoAtacado: 38.00
    },
    {
        nome: "Água Sanitária Qualybril 1L (Novo Preço)",
        descricao: "Atacado: AGUA SANITARIA QUALYBRIL 1LT CX12UN",
        preco: "R$ 24,59",
        imagem: "imagens/agua.jpg", // Imagem existente
        precoAtacado: 24.59
    },
    {
        nome: "Amaciante Brinort Premium 2L",
        descricao: "Atacado: AMACIANTE BRINORT PREMIUM 2L FD C6",
        preco: "R$ 35,99",
        imagem: "imagens/padrao.jpg", // Substitua pelo caminho da imagem real
        precoAtacado: 35.99
    },
    {
        nome: "Amaciante Downy Frescor da Primavera 1,5L",
        descricao: "Atacado: AMACIANTE CONC DOWNY FRESCOR DA PRIMAVERA 1,5L FD/ 9 UN",
        preco: "R$ 269,91",
        imagem: "imagens/padrao.jpg", // Substitua pelo caminho da imagem real
        precoAtacado: 269.91
    },
    {
        nome: "Bolacha de Motor Papaguara 300g",
        descricao: "Atacado: BOLACHA DE MOTOR PAPAGUARA 300G CX 24UN",
        preco: "R$ 160,49",
        imagem: "imagens/padrao.jpg", // Substitua pelo caminho da imagem real
        precoAtacado: 160.49
    },
    {
        nome: "Sal Moído Potiguar 1kg (Novo Preço)",
        descricao: "Atacado: SAL MOIDO POTIGUAR 1KG FD C/30",
        preco: "R$ 42,49",
        imagem: "imagens/sal-potiguar.jpg", // Imagem existente
        precoAtacado: 42.49
    }
];

// O array 'produtos' é atualizado com a concatenação dos novos itens.
produtos = produtos.concat(novosProdutos);

console.log(`O array 'produtos' agora tem ${produtos.length} itens.`);
// console.log(produtos); // Descomente para ver todos os 82 itens no console.