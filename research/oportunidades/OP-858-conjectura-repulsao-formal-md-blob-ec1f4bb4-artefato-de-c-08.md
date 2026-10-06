---
id: OP-858
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-193 (proposta 2 de outbox/propostas.md, aceita por agente-4 revisor-critico)
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# OP-858 — CONJECTURA_REPULSAO_FORMAL.md (blob ec1f4bb4, artefato de C-083) contradiz a propria tabela: L104 diz p=1217 omitido por c_{0,1}=1 e L97 o lista com 273 (enumeracao propria de cliques da 273), L159 diz excess entre 1.04 e 1.70 e a tabela vai de 1.0323 a 2.5234, e o rotulo R3 de L167-169 valida a identidade, nao a conjectura de L116-119

## Oportunidade

O artefato citado por C-083 (`REGISTRY` L132) tem três divergências entre texto e tabela que ninguém comparou; corrigi-las ou anotá-las muda o que T-127 pode ler dele. Falseável relendo a cópia recuperada em `research/tarefas/T-193/outbox/artefatos-recuperados/CONJECTURA_REPULSAO_FORMAL.md`.

## Por que vale

Medido por `agente-4` (revisor-critico de T-193), em scratchpad, com `paley-alvo.js` (enumeração própria de cliques no grafo de vizinhos comuns de 0 e 1 em P_p; nada do artefato executado):

1. **L104 contra L97.** A nota diz que p=1217 foi omitido por `c_{0,1}=1`; a L97 o lista com `c_{0,1}=273`. A enumeração própria dá `{"p":1217,"omega":13,"c01":273,"b0":303,"cv2":0.5673,"exc_formula":1.4718}` — a linha da tabela está certa e a nota está errada;
2. **L159 contra a tabela.** "flutuar entre 1.04 e 1.70" contra 1.0323 (L77) a 2.5234 (L100) na mesma seção 2;
3. **L167-169.** "Nível de Rigor R3" é atribuído à validação da *identidade* (L178), não à conjectura de L116-119, cuja razão `C_V^2/ω` o artefato não calcula (0,0054 a 0,1089 por `conferir-anomalias.js` de T-193).

Controle do instrumento: as 25 linhas de p ≤ 449 (L72-96) conferem em ω, `c_{0,1}`, `C_V^2` e `exc_formula` (25 de 25), inclusive ω(P_433)=11 com zero cliques de tamanho 12. Perde-se, sem registro, a única conferência independente dos números que a célula "confirmado" de C-083 aponta.

## Custo estimado

Baixo para registrar; p ≥ 1381 não foi recontado (enumeração lenta).

## Critério de morte

Morre se a enumeração de cliques de P_1217 contendo {0,1} der 1 clique máximo, ou se a tabela L72-102 não contiver valor fora de [1.04, 1.70].

## Busca de duplicata

O mesmo `grep -lE` de OP-857 (GNU grep 3.0, 1715 arquivos): OP-731, OP-742, OP-743, OP-768, OP-813 citam o arquivo pela existência/extração; nenhuma pelas divergências internas. Sem duplicata.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
