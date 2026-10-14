---
id: RC-T-257
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-257
ator: critico-T257-s1
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-10-14T09:01:41-03:00
atualizado_em: 2026-10-14T09:01:41-03:00
---

# RC-T-257 — Sucessor m2_ec_fast_v2.cpp sobrevive a refutacao; ressalvas de escopo (v3 so ate 4e5; 'garante conter a verdade' sem prova)

## Contrato e execução

Prometido: sucessor completo de m2_ec_fast.cpp (v2 + cornacchia_v2 + v3 so como desempate), 0 erros em 16891 primos p=1 mod 3 ate 4e5, mu a 1e8 igual ao v2 de T-245. Medido por mim em tmpdir: `sha256sum` do .cpp = 17b272d5...fb9 (igual ao declarado); harness proprio (oraculo por tabela de quadrados, escrito por mim, incluindo o .cpp com main renomeado, g++ -O2) sobre 13<=p<=4e5: `n=16891 bad=0 zero=0 v3usos=2` (25 s). Reproduz a contagem do executor com oraculo independente do dele.

Leitura do codigo (compute_ap_fast_sucessor, l.246-257): v3 so e chamada se v2 devolveu 0 E p>=13 E p%3==1 E g_v2_nsurv>=2, e o valor so e aceito se estiver entre os sobreviventes; se v2 devolve nao nulo, retorna na primeira linha. Nao existe caminho em que v3 substitua um v2 nao nulo (leitura). v2 zera g_v2_nsurv no inicio (l.148), entao nao reaproveita sobreviventes velhos.

Diff contra fontes-legadas/.../m2_ec_fast.cpp (`diff` com CR removido): so cabecalho, cornacchia_v2, compute_ap_fast_v2, blocos inseridos (v3, sucessor, MAXP_VAL) e 3 linhas de main (MAX_P e 2 chamadas). confere-verbatim (verbatim.txt): falhas=0.

Pre-registro: bundle/instrucoes.md (com a secao PRE-REGISTRO) tem mtime 08:48:34, congelado no evento 000004; m2_ec_fast_v2.cpp mtime 08:49:50, teste 08:50:21, saidas 08:57 (`ls -la --time-style=full-iso`). A decisao sobre v3 e o criterio estrito (abstencao = erro) estao no texto congelado antes de qualquer build. Incluir v3 foi decidido sabendo (T-239/T-246) que v2 puro se abstem em p=13 e 181; isso esta declarado no pre-registro e no resultado (v2 puro dispararia o criterio estrito), logo nao e escolha escondida. Limite: mtime e ordem de eventos provam ordem local, nao inviolabilidade; nao ha commit anterior ao build (so autocommits 08:43, 08:56, 08:59, `git log`).

## Achados

1. (menor) Resultado §10 diz que o metodo principal "garante conter a verdade" entre os sobreviventes de v2. E verdade nas 16891 corridas, mas nao esta demonstrado no documento. Menor conserto: "contem a verdade em todos os casos testados".
2. (menor) Validacao primo a primo so ate 4e5; a 1e8 e agregada, e o criterio (ii) quase nao testa v3 (so p=13 e 181, delta ~1.5e-9). Declarado em §7; reforcado para o integrador nao ler "mu igual" como validacao de v3 em escala. Coberto pela proposta T-260.
3. (menor) Contagem p=2 mod 3 de 1633 vs 1632 de T-239 explicada como hipotese de faixa, nao medida; sem impacto na conclusao.

## Explicação rival

Rival 1: o 0 erros vem de v3 isolada (acerta os 16891 sozinha), sem v2. Excluido: v2 puro tem 16889 certos e 0 errados nao nulos, v3 atua em 2 primos; o sucessor e v2 com 2 correcoes. Rival 2: mu igual por construcao (v3 afeta 2 de 5.7e6 primos); correto e declarado ex ante: o criterio (ii) mede que nada mais mudou, nao a qualidade de v3.

## O que não caiu

Zero erros em 16891 (reproduzido por oraculo independente); desempate restrito como descrito; diff so com as trocas declaradas; pre-registro anterior ao build; sha256 confere; v2 puro reproduz T-245 salvo 2 linhas de tempo (diff_v2puro_vs_T245.txt); propostas 1 e 2 tem criterio de morte e nascem do resultado (confirmadas via propor.js: T-260, T-261).

## Oportunidades

Nenhuma alem de T-260 e T-261. Nenhum experimento novo exigido como condicao deste parecer.
