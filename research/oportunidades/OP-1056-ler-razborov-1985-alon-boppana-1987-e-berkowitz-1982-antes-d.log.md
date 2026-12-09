---
id: research.historico.oportunidades-op-1056-ler-razborov-1985-alon-boppana-1987-e-berkowitz-1982-antes-d
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-1056-ler-razborov-1985-alon-boppana-1987-e-berkowitz-1982-antes-d.md
criado_em: 2026-12-03
atualizado_em: 2026-12-03
---

# Histórico — OP-1056-ler-razborov-1985-alon-boppana-1987-e-berkowitz-1982-antes-d.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-03 | sistema | research/labs/clique-maximo-espacos/kfloor-parte2-2026-12-03.md §7 | criacao | achado em research/labs/clique-maximo-espacos/kfloor-parte2-2026-12-03.md §7: Ler Razborov 1985, Alon-Boppana 1987 e Berkowitz 1982 antes de usar a triagem por monotonia na parte 2 | ba6f6929fdc0 |
| 2 | 2026-12-03 | arquiteto | pedido do Guilherme em chat, 2026-12-03 | extensao | o corpo saiu vazio da ferramenta; sem oportunidade, critério de morte e busca de duplicata a fila não consegue triar | 477ea0d06237 |
| 3 | 2026-12-03 | arquiteto | pedido do Guilherme em chat, 2026-12-03 (leitura da OP-1056) | extensao | A leitura pedida pela OP foi feita; sem registro no corpo, quem triar a fila não saberia que o critério de morte já foi testado e não se cumpriu, nem o que ainda falta (originais de Razborov e Berkowitz). | d9cebb29a175 |
| 4 | 2026-12-09 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/labs/clique-maximo-espacos/literatura-monotono-fatias-2026-12-03.md — revisor-integrador-enc-1209-C (artefato produzido por arquiteto, em chat, 2026-12-03; encerrador distinto). Reconferi o criterio de morte lendo as fontes por conta propria: baixei os PDFs (eccc.weizmann.ac.il/resources/pdf/cobf.pdf e o PDF de Alon-Boppana na pagina de N. Alon) e rodei pdftotext -layout + sed. Alon-Boppana: 'Theorem 3.9. If 3 <= s <= (1/4)(m/log m)^(2/3), then L+(CLIQUE(m,s)) >= ...' e 'exp(Omega((m/log m)^(1/3)))' (ab.txt l. 690-696); resumo atribui a Razborov m^Omega(log m) e n^Omega(1)/(log)^.. para s fixo (l. 9-14). Wegener cap. 6 §13: 'Cm(f) = O(C(f) + n log^2 n) for slice functions' (wegener.txt l. 8063), 'concept of pseudo complements is due to Berkowitz (82)' (l. 8076), Corollary 13.1 Cm(fk) <= O(C(fk)) + Cm(k) (l. 8140-8147); Berkowitz(82) na bibliografia e 'TR Univ. Toronto' (l. 18218), relatorio tecnico nao publicado, o que explica o [NAO LIDO]. Logo (a) e (b) estao nas fontes e o criterio de morte (algum enunciado nao estar nas fontes) nao dispara; a pergunta da OP (as fontes publicadas sustentam os enunciados) fica respondida, e o artefato declara a profundidade de leitura (§2.11) sem afirmar ausencia. Prova 1: ls do artefato ok. Limite que permanece, declarado no §5 do artefato e nao resolvido por este ato: originais de Razborov 1985 e Berkowitz 1982 NAO LIDOS (so via Alon-Boppana e Wegener) e literatura posterior a 1987 nao buscada; nenhuma conclusao da regra de triagem depende deles, mas se alguem quiser fechar o vao deve abrir OP propria (AGENTS.md 2.9/2.11). Encerrar OP nao e promocao ao canonico; a barra 2.5 nao se aplica, o artefato e rascunho R1 sem parecer critico. | 2203bfb64e80 |
