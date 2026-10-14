---
id: RC-T-251
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-251
ator: critico-T251-s1
severidade: maior
estado: resolvida
origem: T-251
criado_em: 2026-10-13T22:36:34-03:00
atualizado_em: 2026-10-13T22:41:06-03:00
---


# RC-T-251 — classificacao de T-213 inconsistente com a familia mu_fast e contagem 14 sem fonte; resto sobrevive

## Contrato e execução

Prometido (tarefa.md): classificar cada consumidor do mu 0,12652340 (OP-926, RC-T-245) como nota ou relacao, sem reescrever registro datado, com busca com controle positivo. Medido: busca literal por `busca-literal.js` (rg 14.1.1, 22930 arquivos, 103 ilegiveis, 603 hits em 151 arquivos), CSV por regra de caminho, uma nota ja aplicada (T-248), texto de relacao para OP-926. Lacunas: A1 e A2 abaixo. Criterio de morte (nenhum consumidor admite nota nem relacao) foi aplicado como escrito: ha 1 nota (PSQ, sha256 atual 3c43a1611d7c = digest da entrada 3 do log, conferido com `sha256sum`) e consumidores de relacao.

## Achados

**A1 (maior) — T-213 recebe "nada" e a familia mu_fast recebe "relacao" pelo mesmo motivo.** OP-926 lista T-213 entre os que publicam mu_fast do original (10^6..10^8). `grep -n "0.12853071\|0.12569862" research/tarefas/T-213/outbox/tabelas/*.txt` (reproduzido com `busca-literal.js` sobre os quatro valores da familia, 22945 arquivos, controle positivo reencontrado): saida_10e6_congelado_controle.txt l.57 e saida_10e6_escala_controle.txt l.59 publicam mu_fast = 0.12853071 e saida_10e7_oraculo.txt l.59 publica mu_fast = 0.12569862 — os mesmos valores de T-091/T-092/T-094 que o resultado poe em "relacao". T-213 usa `divap_escala.exe` (produtor original) e `resultado.md` l.135 publica "mu_fast - mu_oraculo = +0.12644050". A razao dada, "oraculo; nada", nao esta no CSV nem em regra do script (T-213 nao tem hit do numero literal); e afirmacao de leitura. Menor conserto: incluir T-213 na tabela de relacao de `relacao-op-926.md` (classe relacao, com a ressalva de que ha contraste com oraculo), ou mostrar por que a contraparte oraculo muda a classe.

**A2 (menor) — "14 entidades admitem so relacao" nao bate com nenhuma contagem regeneravel.** Entidades de relacao com hit literal no CSV: medidas.json, OP-318, OP-913, RC-T-087/089/090/096, T-087/089/090/093/096/104 = 13; com a familia T-091/092/094/097 sao 17 (e a tabela de relacao-op-926.md lista 17). Nenhum comando produz 14 (AGENTS.md 2.4). Menor conserto: trocar por 13 (literal) + 4 (familia) e nomear a fonte.

**A3 (menor) — controle por raiz.** Zero em artigos/, public/ e objetivos/ e inferido do CSV, nao atestado pela ferramenta. `controle_positivo: null` no JSON NAO e defeito: `busca-literal.js` l.540-575 so executa o controle quando total_hits = 0; com 603 hits o instrumento esta provadamente ligado. Mas isso atesta o corpus conjunto, nao o zero por raiz. Reproduzi por raiz: `busca-literal.js buscar --termo 0.1265 --termo 0,1265 --termo mu_linear --termo mu_fast --termo 0.12653 ... --em artigos --em public --em research/objetivos --controle ... --permitir-ilegiveis` = 98 arquivos, 17 ilegiveis (PDF), zero hits, controle passou. O zero e confirmado, e inclusive para `0.1265` solto e `mu_fast`. Menor conserto: citar essa varredura (98 arquivos, 17 PDF nao lidos) em vez do CSV.

**A4 (menor) — consumidor indireto em artigos/ nao examinado.** `artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_CM_RESONANCE.tex` (l.165-169, 195) e PREPRINT_SCHOOF_M2.md publicam theta_eff = 1.012 por detrending linear mu*pi(X) a 10^7. Nao carrega o numero do mu, entao a ausencia literal e verdadeira, mas a pergunta que o OP-926 delimita (mu x theta) fica sem registro de que o artigo foi visto e por que nao e consumidor (produtor possivelmente outro: Schoof C++). Nao ha afirmacao falsa; e lacuna de escopo declarado so em §6. Menor conserto: uma linha em §1 dizendo que o preprint foi lido, carrega theta e nao mu.

## Explicação rival

A explicacao mais barata para "nenhuma nota nova": a unica superficie com mecanismo de nota ja foi coberta por T-248. Confirmada independentemente: os valores mu_fast da familia (0.12853071, 0.12569862, 0.12655748, 0.12659857) aparecem apenas em research/tarefas, revisoes, oportunidades e medidas.json, nenhum em linhagens/, evidencias/, artigos/, public/ (varredura acima; lista filtrada de /bundle). A classificacao por amostra da familia, portanto, nao esconde consumidor que admita nota. Excluida.

## O que não caiu

- A ausencia de consumidores do numero em artigos/public/objetivos: motor, denominador e controle reproduzidos.
- Familia mu_fast sem superficie de nota (inclui leitura de T-091 l.194, T-092 l.426, T-094 resultado §0, T-213 saidas): so tarefas, pareceres e OPs datados; relacao e a classe certa.
- Lugar da relacao: FONTES-E-ESCRITA §8.8 admite relacao "registrada na oportunidade ou no documento que a motivou"; OP-926 e a oportunidade que motivou. Aplicacao e do integrador, com historico (comando-modelo plausivel; conferir `historico.js registrar` na hora).
- Criterio de morte da tarefa aplicado como escrito. Nota: o criterio de OP-926 ("re-busca devolver arquivo vivo fora da lista") e distinto e so se aplica a errata de T-248; ver A1 para o unico arquivo vivo fora da lista (T-213).
- Nota do PSQ: digest bate com o log.

## Oportunidades

Nenhuma nova alem das propostas (A4 poderia virar tarefa se o dono quiser mapear theta em artigos/; ja e o §6 do executor).
