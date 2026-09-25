---
id: EVD-A-BRAIN-C-074
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-31
alvo: "[[research/evidencias/brain/C-074/evidencia.md#^A-BRAIN-C-074]]"
tipo_enunciado: reproducao_resultado_conhecido
estado_epistemico: confirmado_no_escopo
rigor: R3
originalidade: conhecida
modo_sustentacao:
  - evidencia_computacional
  - referencia_primaria
legado_id: C-074
legado_status: CONFIRMED
legado_claim_sha256: e15c00b1204dbc8e27c3bd1d5ed3863e5f1ef8d8b033b6bbae81aeeb87414e99
legado_evidencia_sha256: 77ea06a7cef9283f0a84cd89d987f66a8c45fc836512e9dd3d649bdda32d72b0
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-074

> [!afirmacao] A-BRAIN-C-074 — reproducao_resultado_conhecido
> Fórmula fechada c₄(P_p) via Somas de Jacobi: polinomial em (p, u) onde p=a²+b²
> Evidência: [[research/evidencias/brain/C-074/evidencia.md]]
^A-BRAIN-C-074

## Enunciado-alvo

`[[research/evidencias/brain/C-074/evidencia.md#^A-BRAIN-C-074]]` — o bloco de afirmação acima,
transcrito verbatim da célula do `REGISTRY` e **não reescrito por este documento**.

Lido em forma explícita, e esta leitura é deste dossiê e não do legado: para `p ≡ 1 mod 4`,
escrevendo `p = a² + b²`, a contagem de 4-cliques do grafo de Paley normalizada por `p(p−1)`
é um polinômio nas duas variáveis `(p, a)`.

## Escopo

**Domínio onde a afirmação é feita:** primos `p ≡ 1 mod 4`. `P_p` é o grafo de Paley
(vértices `Z/p`, `u ~ v` sse `u − v` é resíduo quadrático).

**Domínio onde ela foi medida nesta camada:** os **39** primos `p ≡ 1 mod 4` com `p ≤ 409`
(`T-095`). A afirmação é sobre todo `p ≡ 1 mod 4`; a medição própria cobre 39 deles. A ponte
entre os dois é o teorema de Evans–Pulham–Sheehan 1981, que é **literatura e não medição deste
projeto** — e é por isso que o `tipo_enunciado` é `reproducao_resultado_conhecido` e a
`originalidade` é `conhecida`.

**Fora do escopo:** `c₅` e `c₆`. `T-095` mediu que o mesmo ansatz **não fecha** para eles, e
isso é objeto de `C-075` e do bloqueio de `c₆`/`W₃`, não deste claim.

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 23/mai

## Evidência registrada no legado

Evans+1981 reproduzido, `c5_frobenius_verify.js`, 147 primos

## Evidências

**Duas, e elas são independentes uma da outra.**

**(1) Referência primária — o que o legado declara.** A célula `Evidência` do `REGISTRY`
registra *"Evans+1981 reproduzido, `c5_frobenius_verify.js`, 147 primos"*. É a fonte que
sustenta a afirmação para todo `p ≡ 1 mod 4`. **Limite declarado:** o script citado não foi
reexecutado por este dossiê, e os 147 primos não foram reconferidos aqui.

**Ressalva sobre o script citado (`T-207`, 2026-09-25).** Na leitura registrada em `OP-675`
(feita em `2026-09-08 12:58:36` UTC e **não reconferida por este dossiê**), o cabeçalho de
`c5_frobenius_verify.js` declara
`c₅: VERIFY T₅ = Σ_{x ∈ F_p\{0,1}} χ(x) × a_x² + (p-3)` — uma verificação de `c₅`, quantidade que
`Escopo` deixa fora deste claim; o trecho lido não menciona `c₄`. A transcrição da célula legada, em `Evidência registrada no
legado`, fica como está: o que esta ressalva registra é que a perna (1) é a declaração do legado
de que EPS1981 foi reproduzido, apontada para um arquivo cujo cabeçalho nomeia outra quantidade.
O que o script efetivamente computa não foi medido aqui; ele não é origem declarada em
`fontes-legadas/` (montagem de `T-207`) e não foi lido nem reexecutado por este dossiê. A
ressalva não muda `rigor`, `estado_epistemico`, `originalidade` nem a fase, e não toca a perna
(2), que é independente da (1).

**(2) Evidência computacional própria — `T-095`, concluída, R2.** Contagem exata de `c₄(P_p)`
por implementação escrita neste repositório, em 39 primos `p ≤ 409`, com o sistema ajustado em
aritmética racional exata:

| grandeza | valor |
|---|--:|
| primos medidos | 39 |
| monômios na base `(p, a)` | 9 |
| equações | 39 |
| excesso (sobredeterminação) | 30 |
| posto | 9 |
| resíduo | **exatamente zero em 39/39** |

Forma recuperada do ajuste, **não copiada de fonte alguma**:

```
c_4/(p(p−1)) = 27/512 + (1/384)·a² − (11/768)·p + (1/1536)·p²
             = [p² − 22p + 81 + 4a²] / 1536
```

Isto é o teorema EPS1981 **recuperado termo a termo**. Artefatos regeneráveis em
`research/tarefas/T-095/outbox/`: `codigo-contagem.cpp`, `codigo-ajuste.js`,
`dados-contagens.csv`, `saida-bruta.txt` e `como-regenerar.md`.

## Controles e ground truth

**Ground truth de instrumento.** `c₃` tem forma fechada clássica `p(p−1)(p−5)/48`. `T-095`
conferiu a própria contagem contra ela e bateu em **39/39**. Uma contagem que erra `c₃` não
teria como acertar `c₄`; o portão passou antes de qualquer ajuste.

**Controle de robustez.** Toda janela contígua de 10 primos (o menor sistema sobredeterminado
possível para `k=4`, excesso 1) fecha: **30/30**. O resultado não depende de um primo atípico.

**Controle positivo negativo, no mesmo instrumento.** Medido em `T-095` §9.1 (L383–L389),
com o instrumento que resolve sistemas lineares em racionais exatos — não o harness de
descoberta abaixo. Empobrecendo a base de propósito, só com potências de `p` e sem a
coordenada `a`, `c₄` **não fecha** — e a resposta era conhecida de antemão por fonte
independente. O instrumento produz `FECHA` e `NÃO FECHA` em dois casos de veredito sabido, e
acerta os dois. Era o controle que `RC-T-055` mede como ausente nesta linha. **É aqui, e não
no harness abaixo, que `a` é medida como aritmeticamente necessária** (`RC-T-126`, achado 2).

**Harness de descoberta, rodado em 2026-08-31 para este dossiê.** Motor
`research/ferramentas/harness/motor.py`, versão `v001-9d1da09bef44`. Corpus = estado da arte
(EPS1981 + a contagem própria + a disponibilidade de `a` como invariante); destino e critério =
**este claim**.

| corrida | corpus e métodos | status | término | passos | `toca_conjectural` | obstáculos |
|---|---|---|---|--:|---|--:|
| caso | com `a`, 3 métodos (inclui o terminal que declara o critério) | **`plan_found`** | `first_verified_solution` | 3 | **não** | 0 |
| controle | sem `a` **e** sem o método terminal | **`no_verified_path`** | `frontier_exhausted` (exaustiva) | — | não | 0 |

**Como ler isto, e os dois limites que `research/schemas/execucao.schema.md` obriga a declarar:**

- `plan_found` **sozinho engana** — a regra do motor é evidência *não-vazia*, não evidência
  boa. Aqui `toca_conjectural` é **falso**: nenhum dos 3 passos é conjectural, e cada um cita
  linha de `T-095/outbox/resultado.md`. Isso diz que a rota declarada de `T-095` até este
  claim é uma cadeia bem formada de 3 passos não-conjecturais, e nada além disso: o motor
  compara as strings que o autor da entrada escreveu e não avalia a fórmula;
- o controle terminou com `blocking_frontier` **vazio**, e isso **não** significa "achei o que
  falta". O proponente é determinístico e nunca gera obstáculo. Significa: nenhuma rota
  declarada fechou o destino quando se removem, na mesma manipulação, a asserção `P2` do
  corpus **e** o método terminal que declara o critério.

**O que este controle NÃO mede, e é preciso dizer:** `RC-T-126` (achado 2) separou as duas
remoções — CTRL-A (só `P2` fora do corpus, os 3 métodos mantidos) e CTRL-B (`P2` mantido, só
o método terminal removido) — e as duas, isoladas, já bastam para `no_verified_path` /
`frontier_exhausted`. O controle acima, que remove as duas coisas juntas, não discrimina
*"`a` é aritmeticamente necessária"* de *"cortei um elo da cadeia declarada"*. Ele mede que a
cadeia como um todo (corpus + métodos declarados) é necessária ao veredito do harness, e isso
é propriedade da entrada que o autor escreveu, não de `c₄(P_p)`: nem o caso nem o controle
são controle de mérito sobre este claim (ver `Limitações`). Tampouco isolam `a`. A
necessidade aritmética de `a` está medida em `T-095` §9.1, acima, não aqui.

## Resultado esperado e obtido

**Esperado**, declarado pela fonte primária antes de qualquer medição deste projeto: existe
forma fechada polinomial em `(p, a)` para `c₄(P_p)` normalizado (EPS1981).

**Obtido:** a forma foi **recuperada por ajuste exato** sobre contagem própria, com resíduo
zero em 39/39 primos, e coincide termo a termo com a esperada. A corrida do harness de
2026-08-31 não entra aqui como obtenção: ela está registrada em `Controles e ground truth`, e o
veredito dela não depende da fórmula (ver `Limitações`).

**O que isto NÃO é.** Não é descoberta e não é novidade: `k=4` é resultado conhecido desde
1981, e `T-095` declara textualmente que para `k=4` a corrida é *"validação numérica de
`C-074`, e não descoberta"*. Não é prova: é reprodução numérica exata em domínio finito mais
referência à demonstração publicada. O `R3` do front matter não foi reconferido por este
dossiê. As duas pernas aqui reunidas são uma referência não reexecutada — a célula legada, que
declara EPS1981 reproduzido por `c5_frobenius_verify.js` em 147 primos, sem que o script tenha
sido reexecutado aqui nem o artigo de 1981 esteja entre as fontes deste dossiê — e uma medição
própria R2 (`T-095`, 39 primos).

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

**Acrescentadas ao completar o dossiê em 2026-08-31:**

- **a medição própria cobre 39 primos, e a afirmação é sobre infinitos.** A universalidade vem
  de EPS1981, não daqui. Quem citar este dossiê como se os 39 primos estabelecessem o caso geral
  cita errado;
- **o script `c5_frobenius_verify.js` e os 147 primos da célula legada não foram reexecutados**
  neste dossiê. A perna (1) das Evidências é referência, não reprodução;
- **o harness cita, não confere.** O motor exige evidência não-vazia e carrega a citação pelo
  caminho; ele não abre o arquivo para verificar que as linhas citadas dizem o que o método
  afirma. Quem auditar tem de abrir `T-095/outbox/resultado.md` nas linhas citadas;
- **o corpus do harness foi declarado por quem rodou.** `frontier_exhausted` no controle é
  relativo a esse corpus, e a mesma dependência vale para o `plan_found` do caso;
- **executor == montador nesta tarefa** (`T-126`), contra `DESPERTAR.md` §1. Registrado no
  evento de montagem. O parecer de mérito continua sendo de terceiro.

**Acrescentada em 2026-09-11 (`T-137`, conserto de `RC-T-126` achado 1):**

- **o veredito do harness é invariante à verdade do efeito declarado.** O critério de
  sucesso é uma string que o autor da entrada também escreve como efeito do último método, e
  o motor fecha o destino ao reencontrá-la. Medido em `RC-T-126` (achado 1) no motor
  `v001-9d1da09bef44`, o desta corrida: trocando a forma fechada por uma falsa
  (`[p^2 - 999p + 7 + 13a^2]/1000`) no efeito e no critério, a saída foi idêntica à do caso.
  Em 2026-09-04 o motor da época já recusava essa troca pela conferência de números contra a
  citação, e ainda devolvia `plan_found` idêntico para a troca de um dígito (`4a^2` por
  `5a^2`) (`RC-T-126`, histórico, entrada 3). O motor saiu do repositório em 2026-09-10
  (`T-181`). Quem ler `plan_found` neste dossiê lê a boa formação da entrada, não a fórmula.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

**Como regenerar a evidência computacional (perna 2).** Tudo em
`research/tarefas/T-095/outbox/`: `como-regenerar.md` traz o passo a passo; `codigo-contagem.cpp`
conta `c₃..c₆` por bitset, `codigo-ajuste.js` monta e resolve o sistema em racionais exatos, e
`dados-contagens.csv` mais `saida-bruta.txt` são a saída bruta contra a qual conferir.

**A corrida do harness: o que foi feito, e por que não se regenera mais.** A corrida aconteceu
em 2026-08-31, para este dossiê (`T-126`), no motor `research/ferramentas/harness/motor.py`,
versão `v001-9d1da09bef44`, com o comando
`python research/ferramentas/harness/motor.py <caso>.json --saida <pasta>`, uma vez para o caso e
uma para o controle (`T-126`, `outbox/resultado.md` §2.1 e §4); os vereditos estão na tabela de
`Controles e ground truth`. Ela **não é mais regenerável**, por duas razões independentes. (1) O
motor, a versão `v001-9d1da09bef44` e `PROVENIENCIA.md` saíram do repositório em 2026-09-10 com
todo `research/ferramentas/harness/` (`T-181`, `outbox/resultado.md` §3, que registra a remoção
arquivo a arquivo; commit `535525b4`), junto com a regra do `.gitignore` sobre
`research/execucoes/**/relatorio.json`. (2) Antes disso a entrada já não estava completa no
repositório: o `caso.json` transcrito em `T-126` (`outbox/resultado.md` §2.1) tem os `pre`
elididos e não tem o campo `rotulo` que o motor exigia, e não rodou como está (`RC-T-126`,
achado 3; histórico do parecer, entrada 3, em 2026-09-04); o `controle.json` só é descrito em
prosa, e a `outbox/` de `T-126` não guarda nenhum dos dois como arquivo. O que resta da corrida é
este registro — data, versão, comando e os vereditos transcritos —, não uma reprodução.

**O que o shadow read confere.** `node research/ferramentas/migrar.js compare-claim --claim C-074`
compara os três digests legados deste front matter contra a linha viva do `REGISTRY`. Nenhum dos
três foi alterado ao completar o dossiê: completar acrescentou seções, não reescreveu
transcrição.
