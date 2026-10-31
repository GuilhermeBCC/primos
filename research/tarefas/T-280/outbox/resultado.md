---
id: RES-T-280
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-280
ator: cientifico-T280-s1
bundle_id: bundle:d629737a-05d5-4968-8fc6-c483529d5228
criado_em: 2026-10-31
atualizado_em: 2026-10-31
---

# RES-T-280 — Classificação da espera em `bloqueada` das 40 saídas R05: ator, dono, congelamento

**Estado de execução: `passou`** (nenhum dos três braços de morte disparou; `passou` significa só isso: não prova que a aresta `em_revisao -> devolvida` valha a pena, nem que a espera classificada A seja atacável por ela). **Rigor: R1** (contagem sob regras literais congeladas, um instrumento, sem modelo nulo). A tarefa só mede: nada foi implementado ou recomendado, e `tarefas.js`, `FLUXO.md`, papéis e as outboxes de T-274, T-278 e T-279 não foram tocados. Autor intelectual da pergunta: Guilherme Farias Lima.

**Base citada (E1), toda no bundle:** `RES-T-279` e `RC-T-279`/`RC-T-279-r2` (de onde vêm as 40 saídas e a mediana), `horas_r05.tsv` de T-279, `RES-T-278`, `RES-T-274` §2 e `RC-T-274`. A rejeição de T-274 (X/G = 0.793) não foi reaberta.

## 1. Pré-registro, snapshot e instrumento

- **Pré-registro:** `outbox/tabelas/pre-registro.txt`, sha256 (LF) `3c934162ca4899640727492606fcd91af1be4f67c9cc313919ebdfe244311576`, calculado por `sha256sum` às `2026-10-31T22:40:12Z` (`date -u`), **antes** da primeira execução do classificador (a primeira execução terminou depois das 22:41Z; o `sha256sum` das saídas está em §7 com `date -u` 22:42:50Z). Contém as regras R-N1, R-D2, R-D, R-C, R-A, R-N0, os três limiares e o intervalo descritivo de sensibilidade. O script **lê as regras do próprio arquivo** e recusa rodar se o sha256 divergir.
- **Origem do vocabulário (declarada no pré-registro):** não li o `motivo` das 40 saídas antes de congelar. Para escolher palavras de A li parte dos `motivo` das 93 saídas de `bloqueada` do mesmo snapshot que não são as 40 (36 das 93 linhas, `head -c 9000 calib.txt | wc -l`). Essas 93 não entram em nenhuma medida.
- **Snapshot:** commit `430d39ebf2efe25b53116d08d2652536352f1f04`, extraído por `git archive` para diretório temporário fora do repositório (apagado ao fim); nada lido do disco vivo. O script lê `horas_r05.tsv` do bundle, com sha256 conferido (`fdd86e23…af8d`).
- **Denominador** (`classificar_saidas_t280.js`, motor `node v26.7.0`): 279 diretórios `T-*`, **3792 eventos** lidos, 0 ilegíveis (os mesmos números de `RES-T-279` §2).
- **Gravação:** só com `--gravar`, e `gravar()` aborta com exit 2 fora de `research/tarefas/T-280/outbox/`. `classificar_bloqueios_t278.js` **não** foi executado (OP-961).

```
node research/tarefas/T-280/outbox/codigo/classificar_saidas_t280.js --commit 430d39ebf2efe25b53116d08d2652536352f1f04 --prereg-sha256 3c934162ca4899640727492606fcd91af1be4f67c9cc313919ebdfe244311576 --horas-tsv research/tarefas/T-280/bundle/arquivos/research/tarefas/T-279/outbox/tabelas/horas_r05.tsv --gravar
```

Duração observada: ~50 s de parede (`time`). Windows 11, sem benchmark de tempo.

## 2. Controle positivo (L3): passou

Fonte: `medida_t280.json`, campo `controle_positivo`. O script reencontrou as 42 entradas R05 (`codificacao_causas.json`, sha256 `3056319a…188d`) e 40 saídas: **0** faltam e **0** sobram em relação a `horas_r05.tsv`; diferença máxima por saída **0 h**; mediana do script **114,64592 h**, igual à do tsv (diferença 0) e a 114,646 h com diferença **0,00008 h** (tolerância 0,001 h). Entradas sem saída no snapshot: 2 (fora das 40, como em T-279).

## 3. Resultado pré-registrado

Quantidade: horas de relógio UTC da entrada em `bloqueada` até a saída (coluna 9 de `horas_r05.tsv`), somadas por classe. Fonte: `medida_t280.json` (`contagem`, `horas_h`).

| classe | saídas (contagem) | horas somadas (h) |
|---|--:|--:|
| A (ator) | 23 | 9170,767 |
| D (dono) | 17 | 1417,647 |
| C (congelamento) | 0 | 0 |
| N (ambígua) | 0 | 0 |
| A+D+C | 40 | 10588,414 |

- **Parcela de A: 9170,767 / 10588,414 = 0,8661 (86,6 % das horas de A+D+C).** Como N = 0, o intervalo de sensibilidade pré-registrado degenera: piso = teto = 0,8661.
- **L1** (menos de 20 em A, D ou C): 40 não é menor que 20, não disparou. **L2** (H_A < 25 % de A+D+C): 86,6 % não é menor que 25 %, não disparou. **L3** (controle): passou. **Braços disparados: nenhum** (`criterio_de_morte.disparou = []`).
- Estrutura das horas (`awk` sobre `classificacao_t280.tsv`): de A, 14 das 23 saídas têm 168 h ou mais e somam 8516,5 h; de D, 3 das 17 têm 168 h ou mais e somam 1277,1 h, e 12 das 17 saem em 24 h ou menos e somam 65,7 h. A parcela de A é dominada por poucas esperas longas.

## 4. Leitura crítica do próprio resultado (fora do pré-registro, depois de ver a saída)

O pré-registro vale como está. Mas **N = 0 e C = 0 não indicam que a classificação seja nítida**; auditei as saídas depois de ver o resultado (scripts `aud.js`, `aud2.js`, `aud3.js` no scratchpad, não versionados; os motivos estão em `classificacao_t280.tsv`, coluna 9):

1. **C = 0.** A regex de C (`pausa*` ou `congelamento`) não casa em nenhuma das 40. Uma busca mais larga por `congel*` (`aud2.js`) casa em 9 `motivo`, e **as 9 são outras coisas** (bundle congelado, faixa congelada, "cancelar congela outbox/resultado.md", versão congelada de um candidato); nenhuma é congelamento de pesquisa. Contagens de `aud.js`: `pausa` 0, `op-378` 0, sobre as 40. Leitura: não há saída por congelamento de pesquisa nestas 40, e a regex não perdeu nenhuma.
2. **D tem 2 casos duvidosos em 17** (leitura dos trechos de `aud.js`). `T-080#000026`: "dono" aparece em "a mesma parede **sem dono**" (ausência de dono, não decisão do dono); `T-133#000011`: a menção é a de outra OP ("OP-541 segue aceita esperando a decisão do dono sobre a seção 9.6"), não a causa da saída (reabertura por agente-2). Se ambos fossem A, a parcela subiria para (9170,767 + 311,019 + 746,833) / 10588,414 = **0,966**. Os outros 15 D citam ordem, pedido, autorização ou escolha do dono como motivo da saída (`T-049`, `T-052#13`, `T-066`, `T-076`, `T-080#10`, `T-085`: "destravada por ordem do dono"; `T-134`, `T-159`, `T-227`, `T-230`, `T-238`: ordem direta; `T-040`, `T-055`, `T-067#10`, `T-067#18`: decisão, pedido ou autorização).
3. **A é positivo, mas fraco como "espera por ator".** Todas as 23 saídas A casam com um verbo forte de ato do fluxo (`reescop*`, `reabr*`, `destrav*`, `desbloque*`, `cancelad*`; `aud3.js`: 23 com verbo forte, 0 só com palavra fraca). Mas A mede **quem encerrou a espera sem citar o dono**; não mede que **havia um ator ocioso** durante a espera. Indício no próprio texto: `T-105#000017` diz que manter bloqueada "espera um carregador que não existe" (espera estrutural encerrada por ato do diretor, não por indisponibilidade de ator), e `T-080#000018` diz "o bloqueio era circular". Parte das 9170,8 h de A pode ser espera de roteamento, não de ator disponível que uma aresta lateral encurtaria; não medi quanto.
4. **D mede o ato que encerrou, não a causa que prendeu.** "Destravada por ordem do dono" encerra uma espera, mas não diz que o dono era o que faltava.

## 5. Saída a saída (classe, horas e regra; ordem de `horas_r05.tsv`)

| tarefa#evento de saída | destino | ator da saída | horas (h) | classe | regra |
|---|---|---|--:|---|---|
| T-040#000025 | cancelada | agente-1 | 0.945 | D | R-D |
| T-049#000010 | contexto_pendente | arquiteto | 38.998 | D | R-D |
| T-052#000013 | contexto_pendente | arquiteto | 35.889 | D | R-D |
| T-052#000021 | contexto_pendente | codex-root | 87.021 | A | R-A |
| T-055#000010 | contexto_pendente | arquiteto | 13.018 | D | R-D |
| T-066#000010 | contexto_pendente | arquiteto | 2.359 | D | R-D |
| T-067#000010 | contexto_pendente | arquiteto | 8.468 | D | R-D |
| T-067#000018 | contexto_pendente | diretor-g | 0.509 | D | R-D |
| T-072#000010 | contexto_pendente | codex-root | 3.639 | A | R-A |
| T-076#000010 | contexto_pendente | arquiteto | 17.080 | D | R-D |
| T-077#000064 | contexto_pendente | agente-2 | 492.665 | A | R-A |
| T-080#000010 | contexto_pendente | arquiteto | 11.368 | D | R-D |
| T-080#000018 | contexto_pendente | agente-2 | 755.346 | A | R-A |
| T-080#000026 | contexto_pendente | agente-5 | 311.019 | D | R-D |
| T-085#000010 | contexto_pendente | arquiteto | 2.085 | D | R-D |
| T-094#000010 | contexto_pendente | codex-root | 78.768 | A | R-A |
| T-100#000016 | contexto_pendente | agente-3 | 253.368 | A | R-A |
| T-101#000010 | contexto_pendente | codex-root | 9.902 | A | R-A |
| T-103#000010 | contexto_pendente | diretor-h | 1.067 | A | R-A |
| T-105#000017 | contexto_pendente | agente-3 | 684.077 | A | R-A |
| T-106#000011 | contexto_pendente | agente-1 | 910.007 | A | R-A |
| T-112#000031 | contexto_pendente | agente-1 | 644.350 | A | R-A |
| T-119#000010 | contexto_pendente | agente-1 | 850.365 | A | R-A |
| T-124#000013 | contexto_pendente | agente-3 | 670.652 | A | R-A |
| T-126#000010 | cancelada | agente-2 | 120.141 | A | R-A |
| T-127#000010 | contexto_pendente | agente-3 | 692.237 | A | R-A |
| T-128#000010 | contexto_pendente | agente-1 | 123.628 | A | R-A |
| T-133#000011 | contexto_pendente | agente-2 | 746.833 | D | R-D |
| T-134#000010 | cancelada | agente-2 | 219.194 | D | R-D |
| T-135#000010 | contexto_pendente | agente-1 | 120.968 | A | R-A |
| T-138#000010 | contexto_pendente | agente-2 | 109.151 | A | R-A |
| T-139#000010 | contexto_pendente | agente-1 | 813.211 | A | R-A |
| T-150#000010 | cancelada | agente-2 | 452.970 | A | R-A |
| T-155#000010 | contexto_pendente | agente-1 | 490.238 | A | R-A |
| T-157#000011 | contexto_pendente | agente-2 | 485.637 | A | R-A |
| T-159#000011 | contexto_pendente | diretor | 9.850 | D | R-D |
| T-203#000012 | contexto_pendente | agente-5 | 321.360 | A | R-A |
| T-227#000010 | contexto_pendente | diretor-T227-s1 | 0.012 | D | R-D |
| T-230#000010 | contexto_pendente | diretor-T230-s1 | 0.010 | D | R-D |
| T-238#000010 | contexto_pendente | diretor-T238-s1 | 0.010 | D | R-D |

## 6. O que não foi medido, e o limite do que se afirma

- **Custo evitável pela aresta `em_revisao -> devolvida`:** não medido. A parcela de A (86,6 %, até 96,6 % pela leitura crítica do §4) diz de quanto das horas a saída não cita dono nem congelamento; não diz que a aresta as encurtaria. A aresta atua sobre a transição a partir de `em_revisao`; as horas aqui são em `bloqueada`, depois que o bloqueio já ocorreu. O custo de implementar a aresta é de T-274 e não foi reaberto.
- **Causa da espera:** não classificada. A regra lê o `motivo` do evento de **saída**; o `motivo` da entrada em `bloqueada` e os pareceres não foram lidos para esta classificação.
- **Instrumento:** regex sobre texto livre, escrita sem ler as 40 saídas; o recall de C é nulo por construção (só `pausa*` e `congelamento`), conferido por busca mais larga no §4-1. Os 2 D duvidosos (§4-2) ficam como estão na medida pré-registrada; o 0,966 é leitura posterior ao resultado, não medida.
- **Amostra:** as 40 saídas são as R05 de T-278 com saída observada no snapshot; não representam todas as saídas de `bloqueada` (133 no snapshot, 93 fora das 40; `calib.js`, não versionado). 36 das 40 são de T < 200 (`RES-T-279` §4).
- **Regime:** as datas de entrada e saida (`horas_r05.tsv`, colunas 4 e 6) cobrem de 2026-08-18 a 2026-10-12; nao separei diferencas de regime de fluxo entre periodos.

**Pergunta de transferência.** A estrutura abstrata (decompor o tempo de espera de um estado por quem o encerra, com regras congeladas sobre o motivo do evento de saída) se aplica a outra frente? **Sim**: às demais causas de `bloqueada` de T-278 (R01 a R04 e as 93 saídas fora das 40) e às esperas em `contexto_pendente` e `devolvida`. Custo de testar: reutilizar o script com outra lista de entradas (< 1 h; o grosso é a extração do snapshot, ~50 s). Risco de falsa analogia: "quem encerrou" não é "quem se esperava" (§4-3 e §4-4).

## 7. Reprodução e digests

sha256 em LF (convenção de `.gitattributes`; `sha256sum` sobre os arquivos da outbox, `date -u` 2026-10-31T22:42:50Z).

| artefato | sha256 (LF) |
|---|---|
| `outbox/codigo/classificar_saidas_t280.js` | `6bae219f0ad9aec2c7cdeacbdf565f915fb7581bdc0ee10d63b8dfd4a201fa54` |
| `outbox/tabelas/pre-registro.txt` | `3c934162ca4899640727492606fcd91af1be4f67c9cc313919ebdfe244311576` |
| `outbox/tabelas/medida_t280.json` | `04853266e8127a94e8611b62f9e1282b50432d03366f23b58d8c340a40a7a0b7` |
| `outbox/tabelas/classificacao_t280.tsv` | `8fc7fe0e19af854d27be01e72bc73031b73775e64e4ca06aae0192f6b1bd7882` |
| `horas_r05.tsv` de T-279 (entrada) | `fdd86e23fe6d875d51044c99ec64fd2eee55645f94806b2374dcc020cfabaf8d` |
