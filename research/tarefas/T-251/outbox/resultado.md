---
id: RES-T-251
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-13
atualizado_em: 2026-10-13
tarefa_id: T-251
gerado_por: agente-cientifico
---

# RES-T-251 — consumidores do mu 0,12652340: uma superfície admite nota (já aplicada por T-248); 14 entidades admitem só relação; 9 pertencem à cadeia da errata

## 0. Estado e rigor

Estado de execução: `passou` (critério de morte não disparou: há consumidores que admitem nota e relação). Rigor R1: classificação documental, não medição científica. Nenhuma nota nova é proposta; o porquê está em §3. Linguagem: "consome a_p com erro", "efeito de v2"; sem "retratado" nem "provado". Nenhum claim é promovido ou enfraquecido.

## 1. Busca (AGENTS.md §2.10)

Comando: `node codigo/classifica-consumidores-mu.js tabelas/consumidores.csv tabelas/busca-mu.json` (cwd = outbox), que chama `research/ferramentas/busca-literal.js buscar --termo 0.1265234 --termo 0,1265234 --termo 0.12652 --termo 0,12652 --em research --em fontes-legadas --em artigos --em public --controle 0.12652::<fonte l.53> --permitir-ilegiveis`.
- Motor: ripgrep 14.1.1 do harness (rota frágil, `busca-literal.js motor`); linhas divergentes 0.
- Denominador: 22930 arquivos varridos (a execução final inclui os arquivos do próprio T-251), 103 ilegíveis, todos binários (PDF, PNG, .exe, .pyc, .olean); lista em `tabelas/busca-mu.json`. 603 ocorrências em 151 arquivos.
- Controle positivo: a fonte `resultados_m2_ec_logdetrend_2026-05-17.md` l.53 foi reencontrada (`controle_reencontrado: true` na saída do script). O campo `controle_positivo` do JSON da ferramenta saiu `null` com este `--controle`; o controle é atestado pelo reencontro do hit, não pelo campo.
- Zero hits em `artigos/`, `public/` e `research/objetivos/`: as superfícies de FONTES-E-ESCRITA §7 e §9 não têm consumidor deste número.
- Limite: a busca é do número literal. Execuções de conferência desta tarefa (denominadores 22717 e 22722) mostraram que `0.1265` solto também casa o `mu_fast` do original em outras escalas (T-094, T-096, T-097, T-104 a 10⁸ e 2·10⁶) e dois falsos positivos de outra grandeza (T-117 `medicao.txt`, T-219 `curva-poder.txt`). A busca `mu_linear|mu_fast` achou 131 arquivos vivos; T-091, T-092, T-094, T-097 e T-213 foram classificados por tarefa a partir de OP-926 e de amostras (T-091 resultado l.194 `mu_fast = 0.12853071`; T-094 `saida_baseline_1e8.txt` l.20 `0.12655748`; T-097 `saida_ambas_2e6.txt` l.31), **não lidos linha a linha**.

## 2. Diferenças em relação à lista do crítico (RC-T-245, OP-926)

- Os 17 itens do crítico foram todos reencontrados (fonte legada, PSQ, OP-318, OP-913, RC-T-087/089/090/096/239, T-087/089/090/093/096/104/239, medidas.json). Denominador do crítico 22573 [relato: OP-926, não recontado], o meu 22930.
- Na busca e fora da lista do crítico, todos da cadeia da errata: OP-926 e OP-927 (com logs), RC-T-245, T-245, T-248, T-250, T-251, e `eventos/` e `manifesto-montagem.md` de T-087, T-090, T-093, T-104, T-245, T-248. Nenhum é consumidor novo.
- Fora do número exato, na família: T-091, T-092, T-094, T-097 (relação); T-213 (oráculo; nada). OP-913 já nomeia T-094 e T-097.

## 3. Classificação (fonte: `tabelas/consumidores.csv`, por arquivo; regras em `codigo/classifica-consumidores-mu.js`)

Regra da norma: nota só em superfície viva com mecanismo (linhagem PSQ preparada/validada e dossiê de evidência pela allowlist de `sobrepor-nota.js`; `artigos/` pelo §7; objetivos pelo §9). Legado e registro histórico: sem reescrita, só relação (§2 tabela, §8.8).

| consumidor | classe | razão |
|---|---|---|
| `fontes-legadas/.../resultados_m2_ec_logdetrend_2026-05-17.md` | legado, sem reescrita | coberto pela nota na linhagem |
| `research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-2026-05-17.md` | **nota (já aplicada por T-248)** | log entrada 3, `digest_depois` 3c43a1611d7c = sha256 atual (12 hex, `sha256sum`); texto em `T-248/outbox/tabelas/nota-m2-ec-logdetrend-2026-05-17.txt` |
| medidas.json | relação | `evidencia.saida_bruta`, fora da allowlist |
| OP-318, OP-913 | relação | OPs (recusada, encerrada) |
| RC-T-087, -089, -090, -096 | relação | pareceres datados |
| T-087, T-089, T-090, T-093, T-096, T-104 (+ T-091, T-092, T-094, T-097) | relação | tarefas e saídas datadas |
| RC-T-239, RC-T-245, T-239, T-245, T-248, T-250, T-251, OP-926, OP-927 | nada | citam o número para corrigi-lo |
| cópias em `*/bundle/*` | congelado | 86 arquivos (`grep -c ";congelado;"` em consumidores.csv) |

Por que nenhuma nota nova: a única superfície com mecanismo de nota que carrega o número já a tem, e o texto dela já declara 10⁹ não medido. Quando T-250 (OP-927) entregar e passar a barra, cabe uma **segunda nota datada** na mesma linhagem (a primeira não se edita); o texto depende do número de T-250 e não é redigível agora sem inventá-lo.

## 4. Relação proposta e comandos

Texto pronto: `tabelas/relacao-op-926.md`, a acrescentar ao fim de OP-926 pelo revisor-integrador, depois da barra de AGENTS.md §2.5, com histórico (comando-modelo, não executado por este ator):

`node research/ferramentas/historico.js registrar research/oportunidades/OP-926-consumidores-do-mu-0-12652340-a-10-9-para-a-errata-t-248-lis.md --motivo "relacao dos consumidores do mu 0,12652340 (T-251): sem reescrever registro datado" --tipo extensao --papel revisor-integrador --origem T-251`

Nenhum `sobrepor-nota.js` é necessário agora. Para a segunda nota futura: `node research/ferramentas/sobrepor-nota.js --alvo research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-2026-05-17.md --local cabecalho --texto-arquivo <nota.txt> --motivo "<causa>" --papel revisor-integrador --origem T-250`.

## 5. Critério de morte e limites

Critério (tarefa.md): falha se nenhum consumidor admitir nota nem relação. Medido: 1 admite nota (já aplicada), 14 entidades admitem relação. Não disparou.
Limites: classificação por regra de caminho com amostra lida, não leitura dos 603 hits; família mu_fast por tarefa; nota do PSQ conferida por log e digest, não relida palavra a palavra contra o texto de T-248.

## 6. A estrutura abstrata se aplica a outra frente?

Sim. Estrutura: valor publicado herda o defeito de um produtor, e a errata precisa de lista de consumidores com denominador e classe por superfície. Frente candidata: os consumidores `afetado` de T-239 para θ = 0.894 (m2_ec_fast). Custo: uma busca literal e um CSV. Risco de falsa analogia: θ não discrimina original de v2 (T-245), então a classe pode ser outra.
