---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-20T11:38:10.592Z
atualizado_em: 2026-08-20T11:38:10.592Z
id: 11c91836-5e4d-41a6-9561-b7acf2aeae24
evento_id: 11c91836-5e4d-41a6-9561-b7acf2aeae24
tarefa_id: T-059
sequencia: 7
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-20T11:38:10.592Z
hash_anterior: 779846fa46a254fc68d08bd956f5fd1e5bf40b957ea7277cd40c42dbf3eb43e5
hash: 28524733b4ebd5655b5bf9d072b0bf05b64237b262086d4e04f260bf65083718
estado_anterior: executando
estado_destino: resultado_entregue
motivo: Varredura de precedencia fechada pela leitura (a): o item 7 de C-093 e teorema conhecido nas duas metades. Citacao nomeada: Xylouris, arXiv:0709.4676 (2007), Teorema 2, que enuncia E demonstra omega(C(2n,n)) = 2log2 n/log n + o(n/log n); atribuido por ele a Erdos [Erd79], fonte primaria NAO lida e a ressalva esta no resultado. A lacuna principal da montagem (secao 3 item 1) foi decidida e demonstrada aqui: pelo lema de Kummer p^v_p <= 2n, v_p >= 2 forca p <= sqrt(2n), logo Omega - omega <= (2+o(1))pi(sqrt 2n) = O(sqrt n / log n) = o(n/log n), e as duas funcoes coincidem na precisao do enunciado — a citacao alcanca Omega e nao so omega. Medido: programa novo no scratchpad (fora do repo, nada no repositorio foi alterado), gcc -O2, 1,284 s, com dois ground truths na propria saida (pi(1e6)/pi(1e7)/pi(1e8) = 78498/664579/5761455 e A023816 n=1..16) e cross-check Legendre x carries de Kummer abortando em divergencia, zero divergencias; (Omega-omega)/pi(n) cai de 5,357e-2 a 1,008e-4 na escada 1e3..1e8, 2,7 ordens contra o piso de 2 pre-registrado, e o lema nao foi violado em nenhum dos 6 pontos (maior p com v>=2 = 14107 contra sqrt(2n) = 14142 em n=1e8). A coluna Omega reproduz exatamente as 6 linhas da tabela secao 3 de MED-C093. Criterio de morte nao disparou por nenhuma das duas metades: ha citacao nomeada E lista de 14 buscas com data, termo verbatim e profundidade de leitura declarada, mais 6 fontes marcadas como so por citacao de terceiro. Tres anomalias reportadas antes de interpretadas: (1) MED-C093 secao 3 e preprint linha 195 usam coeficientes diferentes de pi(sqrt 2n), diferenca 642,4 em n=1e8, imaterial a discriminacao 2ln2 x 3/2; (2) OP-144 reproduz exatamente mas mede o menor dos dois residuos, 265 contra 35450 do bloco grande; (3) paper_kummercarries.tex linha 161 usa a mesma familia de intervalos da linha 408, contradizendo a leitura nao-conferida de T-054 secao 6.2 de que seriam derivacoes independentes. C-093 entra amarelo e sai amarelo: NAO promovi, nao propus promocao, nao escrevi em obsidian/ nem em legacy/. 5 propostas em outbox/propostas.md. Preflight PASSOU (2833 documentos).
ator: agente-2
---

# Evento 000007 — tarefa.transicao

## Motivo

Varredura de precedencia fechada pela leitura (a): o item 7 de C-093 e teorema conhecido nas duas metades. Citacao nomeada: Xylouris, arXiv:0709.4676 (2007), Teorema 2, que enuncia E demonstra omega(C(2n,n)) = 2log2 n/log n + o(n/log n); atribuido por ele a Erdos [Erd79], fonte primaria NAO lida e a ressalva esta no resultado. A lacuna principal da montagem (secao 3 item 1) foi decidida e demonstrada aqui: pelo lema de Kummer p^v_p <= 2n, v_p >= 2 forca p <= sqrt(2n), logo Omega - omega <= (2+o(1))pi(sqrt 2n) = O(sqrt n / log n) = o(n/log n), e as duas funcoes coincidem na precisao do enunciado — a citacao alcanca Omega e nao so omega. Medido: programa novo no scratchpad (fora do repo, nada no repositorio foi alterado), gcc -O2, 1,284 s, com dois ground truths na propria saida (pi(1e6)/pi(1e7)/pi(1e8) = 78498/664579/5761455 e A023816 n=1..16) e cross-check Legendre x carries de Kummer abortando em divergencia, zero divergencias; (Omega-omega)/pi(n) cai de 5,357e-2 a 1,008e-4 na escada 1e3..1e8, 2,7 ordens contra o piso de 2 pre-registrado, e o lema nao foi violado em nenhum dos 6 pontos (maior p com v>=2 = 14107 contra sqrt(2n) = 14142 em n=1e8). A coluna Omega reproduz exatamente as 6 linhas da tabela secao 3 de MED-C093. Criterio de morte nao disparou por nenhuma das duas metades: ha citacao nomeada E lista de 14 buscas com data, termo verbatim e profundidade de leitura declarada, mais 6 fontes marcadas como so por citacao de terceiro. Tres anomalias reportadas antes de interpretadas: (1) MED-C093 secao 3 e preprint linha 195 usam coeficientes diferentes de pi(sqrt 2n), diferenca 642,4 em n=1e8, imaterial a discriminacao 2ln2 x 3/2; (2) OP-144 reproduz exatamente mas mede o menor dos dois residuos, 265 contra 35450 do bloco grande; (3) paper_kummercarries.tex linha 161 usa a mesma familia de intervalos da linha 408, contradizendo a leitura nao-conferida de T-054 secao 6.2 de que seriam derivacoes independentes. C-093 entra amarelo e sai amarelo: NAO promovi, nao propus promocao, nao escrevi em obsidian/ nem em legacy/. 5 propostas em outbox/propostas.md. Preflight PASSOU (2833 documentos).
