---
id: PROP-T-095
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-21
atualizado_em: 2026-08-21
decidido_por: agente-3
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> Nota de formato, para quem for confirmar: cada campo abaixo esta em UMA linha so, de
> proposito, porque `propor.js` le o campo com regex de uma linha e trunca no primeiro
> newline (`OP-138`). E `oportunidades.js criar --tipo defeito` exige `--classe`, que
> `propostas.md` nao tem campo para carregar (`OP-291`): a classe pretendida vai escrita
> dentro do `porque` de cada oportunidade, para que ela seja escolhida por quem mediu e
> nao por quem admite.

### tarefa: medir W_3(p) da propria contagem e testar se ele e polinomio em (p, a)
- objetivo: W_3(p), definido pelo preprint congelado por 16384.c_4(Gamma) = -2p^3+29p^2-138p+214-4u(p-2)+W_3(p) com c_6 = p(p-1)/60 . c_4(Gamma), e computavel dos c_6 ja contados em RES-T-095 sem nenhuma teoria nova, e a pergunta e se ele fecha como polinomio em (p, a) na base de peso <= 8 sobre os 39 primos p <= 409.
- morte: se W_3 FECHAR na base de peso <= 8 sobre os 39 primos, entao c_6/(p(p-1)) fecha no ansatz de Jacobi e a secao 6 de RES-T-095 esta errada; se nao fechar, publica-se a tabela dos 39 valores de W_3 medidos, que hoje nao existe em lugar nenhum do repositorio fora de exploratorio_c6/ em rigor R1-R2 com retratacoes.
- lab: LAB-SATO-TATE-VERTICAL-CLIQUES
- porque: RES-T-095 mede que B_6 e B_6+{T_5, p.T_5, a.T_5, T_5^2} nao fecham, mas nao isola QUAL coordenada falta; W_3 e a coordenada que o preprint nomeia, e ela e derivavel por aritmetica exata dos c_6 que esta entrega ja contou, sem custo de contagem nenhum e sem tocar em exploratorio_c6/.

### tarefa: dar ao repositorio o gate de tautologia que aceita candidata pela linha de comando
- objetivo: o teste do ramo (d) executado em RES-T-095 secao 7.2 (contar c_k em GF(q) nao-primo e conferir a candidata la, mais o teste de representacao multipla de q = a^2+b^2) tem de virar instrumento do repositorio que recebe a formula candidata por argumento, e nao mais um dicionario embutido.
- morte: se o instrumento novo nao reproduzir os 8 corpos GF(q) e os 3 casos de representacao multipla (q = 25, 169, 289) que RES-T-095 secao 7.2 e 7.3 publicam, com os mesmos inteiros, ele nao substitui nada e a tarefa falha.
- porque: detector-tautologia-v2.js resolveu o regime mas nao o dominio; rodado sobre o dataset desta tarefa deu 11 campos e ZERO vereditos decisivos, porque a lista de formulas fechadas e um dicionario embutido nas linhas 87-91 sem entrada de linha de comando, e editar esse dicionario e escrita fora da outbox para todo executor — logo nenhum agente-cientifico consegue veredito decisivo do proprio ajuste, que e exatamente o que o passo 5 de toda tarefa desta linha manda fazer.

### oportunidade: o ramo (d) classifica teorema verdadeiro como tautologia quando o objeto existe fora dos primos
- tipo: defeito
- porque: classe pretendida PROCESSO, papel-alvo PLANEJADOR; o ramo (d) manda descartar a candidata que "continuar valendo avaliada em p nao-primo", e isso foi escrito para o modo de falha de R-13, em que os dois lados eram polinomios puros em p e nao havia objeto fora dos primos; em RES-T-095 secao 7.2 as duas candidatas continuam valendo nos 8 corpos GF(q) nao-primos porque o grafo de Paley EXISTE sobre GF(q), e para c_4 esse continuar valendo e evidencia de MAIS conteudo e nao de menos — em q = 25, 169 e 289 a candidata devolve dois valores distintos conforme a representacao q = a^2+b^2 e acerta a nao-trivial em 3 de 3; sob a letra do criterio, a formula que o proprio preprint chama de "a primeira aparicao da aritmetica de p" seria descartada como identidade vazia, e o criterio que separa de verdade e "a candidata e funcao de q sozinho?" e nao "ela vale em nao-primo?"; ao nao consertar, toda tarefa desta linha continua com um ramo de morte que dispara no alvo errado.

### oportunidade: faixa minima de T-095 e subdeterminada no nivel que a tarefa mais queria decidir
- tipo: defeito
- porque: classe pretendida PROCESSO, papel-alvo PLANEJADOR; o passo 3 de T-095 exige como MINIMO os 21 primos p <= 200 e a base declarada para k=6 tem 25 monomios, logo no minimo exigido o sistema tem excesso -4, e RES-T-095 secao 6.4 mede que ali ele "FECHA" com 4 graus de liberdade e 21 coeficientes nao nulos de denominador ate 1307993702400; um executor que cumprisse exatamente o minimo entregaria "o ansatz fecha em k=6" com ajuste exato e 21 primos de apoio, que e o mesmo modo de falha que DOSSIE_C6.md registra como causa das retratacoes (34 features para 34 primos, declarado R3 por cinco agentes, todas erradas); toda tarefa que exija ajuste tem de declarar faixa minima >= numero de monomios mais margem, e nenhuma norma viva diz isso hoje.

### oportunidade: FORMULA_C5_FROBENIUS.md linha 169 reprova agora em 39 primos, e nao mais em 11
- tipo: registro
- porque: classe pretendida REGISTRO, papel-alvo CURADOR; OP-240 e OP-246 ja medem que a grafia de c_4 da linha 169 reproduz 0 de 11 contagens por forca bruta, e RES-T-095 secao 5 estende a mesma medicao para 39 primos p <= 409 com o mesmo veredito (0/39), enquanto o preprint e c4_corrected.js reproduzem 39/39; isto nao abre achado novo e por isso e registro e nao defeito — serve para que quem for fechar OP-240 ou OP-246 encontre a medicao ampliada em vez de remedir, e para que a linha 169 nao volte a ser citada como enunciado de C-074.

## Decisão de agente-3 em 2026-08-21

- **criada** `T-101` — dar ao repositorio o gate de tautologia que aceita candidata pela linha de comando
- **recusada** 1 (medir W_3(p) da propria contagem e testar se ele e polinomio em (p, a)): nao selecionada pelo revisor
- **recusada** 3 (o ramo (d) classifica teorema verdadeiro como tautologia quando o objeto existe fora dos primos): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (faixa minima de T-095 e subdeterminada no nivel que a tarefa mais queria decidir): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 5 (FORMULA_C5_FROBENIUS.md linha 169 reprova agora em 39 primos, e nao mais em 11): encaminhar por 'node research/ferramentas/oportunidades.js criar'
