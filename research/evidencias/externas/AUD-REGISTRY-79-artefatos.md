---
id: AUD-REGISTRY-79
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: obsidian/brain/REGISTRY.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# AUD-REGISTRY-79 — a coluna Evidência dos 79 claims aponta para artefato?

Varredura feita em 2026-08-12 a pedido do dono, fora do fluxo de tarefas. Origem: a entrega de
`T-032` mediu que `C-020`, `C-043` e `C-097` não têm artefato regenerável e propôs medir os 79
em vez de descobrir três por vez.

## 1. Critério — e ele é da norma, não meu

`AGENTS.md` §2.5, condição 1: artefato regenerável é **script + comando + saída**, prova formal
completa, **ou fonte publicada**.

A coluna Evidência do `REGISTRY.md` é uma célula de tabela e não comporta as três partes. O que
ela pode carregar, e é o que esta varredura mede, é o **localizador**: um nome de arquivo, um
caminho, ou uma fonte publicada. Sem localizador, a condição 1 não tem de onde partir.

Medido: `lib/registry-parser.js` sobre `obsidian/brain/REGISTRY.md`, com índice de todos os
arquivos do repositório para conferir existência em disco.

## 2. O resultado

| classe da coluna Evidência | claims | % |
|---|--:|--:|
| nomeia **script** (`.cpp`, `.py`, `.js`, `.cu`, `.exe`…) | 48 | 61% |
| nomeia **documento** (`.md`) | 4 | 5% |
| cita **fonte publicada** | **0** | **0%** |
| **prosa, sem localizador algum** | **27** | **34%** |

**Um em cada três claims não aponta para lugar nenhum.**

Os quatro que nomeiam documento: `C-001`, `C-108`, `C-083`, `C-084`.

**Zero fontes publicadas na coluna de evidência** — apesar de `C-017` citar LMFDB e `C-095`/
`C-098` citarem OEIS A000088 no **enunciado**. A fonte publicada aparece no que o claim
*afirma*, nunca no que o sustenta.

### 2.1 Distribuição por fronteira

| fronteira | sem localizador | total |
|---|--:|--:|
| F-03 | 2 | 2 |
| F-06 | 2 | 2 |
| F-01 | 3 | 4 |
| F-02 | 8 | 13 |
| F-05 | 3 | 7 |
| F-04 | 3 | 8 |
| F-07 | 3 | 8 |
| O-01 | 1 | 4 |
| F-08 | 1 | 10 |
| F-09 | 1 | 21 |

`F-03` e `F-06` estão **inteiras** sem localizador. `F-02` — curvas elípticas, a fronteira
declarada "MADURA" com preprint pronto — tem 8 de 13.

## 3. Artefato nomeado que NÃO existe em disco

Oito nomes citados, conferidos contra o índice do repositório inteiro e depois por busca de
radical sob qualquer extensão.

**Sete radicais não existem em lugar nenhum**, afetando **6 claims**:

| claim | arquivo citado que não existe |
|---|---|
| `C-095` | `proof_phase1_n8.py`, `proof_phase1_exhaustive.py` |
| `C-096` | `test_srg.py` |
| `C-097` | `algebraic_hierarchy.py` |
| `C-098` | `find_cubic_threshold.py`, `verify_fast.py` |
| `C-099` | `verify_fast.py` |
| `C-031` | `moeda.exe` |

**Dois resolvem sob outra extensão, e são defeito de citação, não ausência de artefato:**

- `C-030` cita `test_simpson.exe`; existe `obsidian/brain/codigo/pesquisas/ponte_mat_cs/codigo/test_simpson.cpp`;
- `C-065` cita `v58_kangaroo_glv.c`; existe `.cu` em três caminhos.

> **§3 e §3.1 estão corrigidos pela §7. Leia a errata antes de usar estes números.**

### 3.1 O achado mais concentrado

**`C-095`, `C-096`, `C-097`, `C-098` e `C-099` são cinco claims consecutivos de `F-09`, todos
`CONFIRMED`, e os cinco nomeiam scripts Python que não existem no repositório.**

`F-09` é a fronteira com melhor higiene aparente na §2.1 — 1 de 21 sem localizador. A varredura
por nome mostra que a aparência vinha de nomear arquivo, não de o arquivo existir. **Nomear é
mais fácil de auditar do que existir, e por isso engana melhor.**

`C-097` é uma das três entidades com parecer bloqueante aberto. `T-032` concluiu, sem olhar o
disco, que o registro não bastava; a varredura acrescenta que o arquivo citado **também não
está lá**.

## 4. Nove claims sem dossiê em `propriedade.md`

`C-012`, `C-013`, `C-020`, `C-043`, `C-044`, `C-083`, `C-092`, `C-093`, `C-094`.

Isto **não** é defeito por si: ausência do manifesto significa entidade legada, e `OP-025`
decidiu que isso é resolução, não falha. Vale registrado porque `C-012` e `C-013` são os dois
que o `REGISTRY` declara retratados na prosa e confirmados na tabela — a contradição de
`AUD-ZETA23` — e nenhum dos dois tem dossiê onde a retratação pudesse ser anotada.

## 5. Limite do que esta varredura afirma

**Mede o registro, não a pesquisa.** Um claim sem localizador pode ter sido produzido por
trabalho impecável cujo script está no disco com outro nome. O que esta auditoria estabelece é
que **o registro não permite chegar até ele** — e a condição 1 da barra é sobre poder chegar.

**A separação entre prosa que mede e prosa vazia não é decidível por máquina.** Tentei: um
recorte automático por presença de dígito ou referência classifica 21 dos 27 como "mede algo".
O recorte é ruim e não o uso como resultado — `C-020` cai em "mede" porque *"3 frentes
unificadas"* contém um `3`, e `C-050` porque *"Artigo 799 linhas"* conta linhas do artigo, não
observações. Fica o número bruto: **27 sem localizador**, sem subdivisão que eu consiga
defender.

**Não reexecutei nada.** Existência em disco foi conferida por nome e radical; não abri os 48
scripts nem verifiquei se produzem o que o claim afirma. Um arquivo existir não é o artefato
regenerar.

## 6. O que isto não muda

**Nenhum claim é reclassificado por esta auditoria.** Ela mede uma propriedade do registro, e
promover ou retratar passa pela barra de `AGENTS.md` §2.5 com as quatro condições. O que ela
produz é o tamanho do passivo: **27 sem localizador, 6 com artefato citado e ausente**, contra
79 claims dos quais 72 estão marcados `CONFIRMED`.

---

## 7. Errata — 2026-08-12, após busca no git a pedido do dono

### Errata 1 — os cinco de `F-09` NÃO estão sem artefato; classifiquei por primeira ocorrência

Minha varredura registrava a classe de cada claim pelo **primeiro** localizador que casava, e
depois reportava o script ausente como se o claim não tivesse artefato. Errado: **os cinco
citam um segundo localizador, e ele existe.**

| claim | script citado | segundo localizador | existe? |
|---|---|---|---|
| `C-095` | `proof_phase1_n8.py`, `proof_phase1_exhaustive.py` | `TEOREMA_COMPLETUDE.md` §3 | **sim** |
| `C-096` | `test_srg.py` | `TEOREMA_COMPLETUDE.md` §8 | **sim** |
| `C-097` | `algebraic_hierarchy.py` | `TEOREMA_COMPLETUDE.md` §6, §8 | **sim** |
| `C-098` | `find_cubic_threshold.py`, `verify_fast.py` | `TEOREMA_COMPLETUDE.md` §7 | **sim** |
| `C-099` | `verify_fast.py`, e **`geng`** (ferramenta publicada, nauty) | `TEOREMA_COMPLETUDE.md` §7 | **sim** |

`obsidian/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` tem 418 linhas, com
definições, quatro lemas, teorema principal com seção `### Prova`, contraexemplo para $n=9$ e
corolários. Não é nota solta.

**O que sobrevive, e é mais preciso que o que eu tinha escrito:** falta a perna
**computacional**, não o artefato inteiro. E a distinção decide caso a caso:

- `C-095`, `C-098` e `C-099` afirmam **contagens exaustivas** — 12.346 grafos e 76.208.835
  pares; 12.005.168 grafos; 1.018.997.864 grafos em 84 min. Um teorema em `.md` **não
  regenera uma contagem**. Para esses três, o documento não substitui o script, e a condição 1
  continua sem de onde partir;
- `C-096` e `C-097` afirmam **fatos estruturais** — FWL distingue Rook de Shrikhande;
  equivalência algébrica mais barreira espectral. Isso é o tipo de coisa que uma prova
  estabelece, e o documento citado pode carregá-la. Conferir exige ler §6 e §8, e é revisão de
  mérito, não desta auditoria.

### Errata 2 — `C-031` tem artefato; a citação é que está mangled

`moeda.exe` não existe, mas `obsidian/brain/codigo/pesquisas/ponte_mat_cs/codigo/dois_lados_moeda.cpp`
existe, com 12 KB e data de 15/mai — a mesma data do claim. É o terceiro caso de defeito de
citação com artefato presente, junto de `C-030` (`test_simpson.exe` → `.cpp`) e `C-065`
(`v58_kangaroo_glv.c` → `.cu`).

**Contagem corrigida: 3 defeitos de citação, e não 2.**

### Errata 3 — "não existe em lugar nenhum" era forte demais

Busquei os sete radicais em todo o histórico do git (`--all --diff-filter=ADR`): seis não
aparecem em commit algum. Mas **o repositório tem 54 commits e o primeiro é de 2026-07-14**,
*"Commit inicial: baseline versionado"* — e os claims de `F-09` são de 30/mai.

Então a leitura correta é **"ausente do repositório desde que ele passou a ser versionado"**, e
não *"nunca existiu"*. Os scripts podem ter existido em maio e se perdido antes de 14/jul. O
git não distingue os dois casos, e eu não devia ter escrito a versão forte.

### O que a errata não muda

Os números da §2 ficam de pé: **27 de 79 sem localizador algum** e **0 citando fonte
publicada** na coluna de evidência. Nenhum desses 27 tem segundo localizador escondido, porque
a classe `PROSA` é definida por ausência de qualquer casamento — o defeito de primeira
ocorrência só afetava quem já tinha um.

E o achado de forma continua valendo, agora melhor fundamentado: `F-09` parecia a fronteira
mais bem documentada (1 de 21 sem localizador) e é a que tem cinco scripts ausentes. **Nomear
é mais fácil de auditar do que existir** — e, como esta errata mostra, contar localizadores é
mais fácil do que conferir cada um deles.
