---
id: T-173-censo-citacoes-registry
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-173
ator: agente-2
papel: agente-cientifico
criado_em: 2026-09-08
atualizado_em: 2026-09-08
---

# Censo das citações de arquivo em linhas de claim sustentadas do `REGISTRY`

Fonte: `fontes-legadas/brain/REGISTRY.md`, na árvore e no histórico do repositório em
`2026-09-08T12:40Z` — **antes** de esta `outbox` existir. Essa é a população, e nomeá-la
importa: o instrumento inclui na varredura os caminhos sob `research/tarefas/*/outbox/`, então
uma reexecução feita depois da entrega mede uma população contaminada pela própria entrega
(`../gerador/COMO-RODAR.md` §3.1).

Todos os números vieram de comando meu, com hora, em `2026-09-08`. A tabela linha a linha
está em `censo.csv`, ao lado (uma linha por par claim × caminho citado).

**O instrumento está publicado em `../gerador/`** — `censo.js`, `atrib.js`, `derivados.js`,
`derivados2.js`, `gerar.js` e `portao.js`, byte a byte como rodaram, mais `dumps.sh` (os três
dumps de entrada), `censo.json` (o intermediário) e `COMO-RODAR.md` (o runbook, a reexecução
conferida e os defeitos conhecidos do próprio instrumento). Todo `node censo.js` /
`node derivados.js` / `node atrib.js` citado abaixo se refere a esses arquivos.

## 1. Universo, medido

Saída de `node censo.js`, `2026-09-08 09:41:52`:

```
linhas_de_claim_em_tabela_com_status: 80
linhas_de_claim_em_tabela_sem_status_excluidas: 13
ids_excluidos_sem_status: R-01 … R-13
sustentadas: 72
citacoes_ocorrencias: 69
citacoes_distintas: 61
```

As 13 excluídas são `R-01`…`R-13`: vivem na tabela de retratações, cujo cabeçalho é
`id | claim original | data | motivo | evidência` e **não tem coluna Status**. Não são claims
sustentados; ficam fora do universo por construção, não por filtro de conveniência.

`80` linhas de claim com coluna Status e `72` sustentadas batem com a contagem do planejador
de `2026-09-07 21:30:13`, obtida por outro caminho.

Dos 72 sustentados, 50 citam ao menos um arquivo e 22 não citam arquivo nenhum
(`node derivados.js`, `2026-09-08 09:50:07`).

### 1.1 Dois defeitos de parser que eu tive de consertar, e o que eles mudam

Três linhas de claim têm mais células que o cabeçalho, porque trazem `|` de notação
matemática **sem escapar** (`|Cand_k|`, `|π-li|`). Lidas pelo índice fixo da coluna Status,
elas devolvem lixo. A correção usada: quando o número de células diverge do cabeçalho, o
status é localizado pelo **glifo** (`✅`/`❌`/`⚠`/`🟡`), não pelo índice. Saída de
`2026-09-08 09:41:52`:

```
linhas_desalinhadas_corrigidas_por_glifo:
  C-020  linha 116  status ✅
  C-082  linha 131  status ✅
  C-046  linha 169  status ❌ R-03
```

Sem esse conserto, `C-082` cai fora do universo (e com ele a citação
`src/e2e_excess_multiscale.js`) e o total de sustentados fica em 71, não 72.

## 2. Regra de resolução — declarada antes de medir

Está em `pre-registro.md`, seção "Regra de resolução declarada antes de medir". Em resumo:

- **`presente`** — existe hoje, na árvore de trabalho, um caminho que casa a citação.
  Árvore = `find . -type f`, excluindo `./.git/*` e `./.claude/*`. Saída literal de
  `2026-09-08 09:40:48`, reconferida em `09:51:35`:

  ```
  $ find . -type f -not -path "./.git/*" -not -path "./.claude/*" | wc -l
  13714
  $ find . -type f -path "./.claude/*" | wc -l
  11019
  ```

  O casamento é por **sufixo de caminho** quando a citação traz `/`, e por **basename**
  quando não traz;
- **`ausente_recuperavel_do_git`** — não casa na árvore, mas casa um caminho no histórico
  (`git log --all --name-status`), **e** `git cat-file -e <rev>:<caminho>` confirma que o
  conteúdo sai. Cada recuperável desta entrega passou por essa confirmação, uma a uma — não é
  inferência do log. Tamanho do histórico varrido, com a deriva por sessões paralelas visível:

  ```
  $ git rev-list --all --count      # 2026-09-08 09:40:42, quando o dump foi tirado
  1054
  $ git rev-list --all --count      # 2026-09-08 09:51:35
  1056
  ```

- **`ausente_irrecuperavel`** — não casa na árvore nem no histórico.

A revisão de recuperação é `<commit-que-apagou>~1` quando há um `D` para o caminho, e o
próprio commit quando o caminho existe no histórico sem `D`.

## 3. Resultado

Saída de `2026-09-08 09:41:52` e `09:50:07`:

| veredito | ocorrências (claim × caminho) | caminhos distintos |
|---|---|---|
| `presente` | 12 | 12 |
| `ausente_recuperavel_do_git` | 48 | 41 |
| `ausente_irrecuperavel` | 9 | 8 |
| **ausentes, somadas** | **57** | **49** |
| **total** | **69** | **61** |

Por claim: dos 50 claims sustentados que citam arquivo, **45** têm ao menos uma citação
ausente e **42** têm **todas** as citações ausentes (`2026-09-08 09:50:07`).

### 3.1 Controle positivo — passou

O caso que originou a tarefa reaparece, sob o claim certo e com o veredito certo
(`2026-09-08 09:41:52`):

```
{
 "claim": "C-043",
 "linha": 166,
 "citado": "auditoria_r_crivo.cpp",
 "veredito": "ausente_recuperavel_do_git",
 "commit_recuperacao": "329f324e6dfcb5764717776b7333c632aafa5da6",
 "rev_recuperacao": "329f324e6dfcb5764717776b7333c632aafa5da6~1",
 "caminho_recuperacao": "legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp",
 "comando": "git show 329f324e…~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp"
}
```

Gatilho 4 satisfeito: o instrumento alcança o caso já conhecido.

## 4. O tamanho do furo — o número que justifica a segunda metade da tarefa

A mensagem de `329f324e` publica o placar (lida em `2026-09-08 09:42:45`):

```
  citacoes que viram ponteiro vazio        1       (um .exe)
  caminhos legados ja quebrados antes    182
```

Atribuição das minhas recuperáveis por commit de exclusão (`node atrib.js`,
`2026-09-08 09:43:54`):

```
ocorrencias recuperaveis: 48
commits distintos de recuperacao: 1
   48 329f324e

ocorrencias cujo caminho foi APAGADO por 329f324e: 48
distintas: 41
```

**Todas** as 48 ocorrências recuperáveis (41 caminhos distintos) foram apagadas pelo **mesmo**
commit `329f324e`. Não são "caminhos já quebrados antes": eles **existiam** em `329f324e~1` e
deixaram de existir em `329f324e`. O placar daquele commit contou `1`; o censo encontra `41`
caminhos distintos — razão medida `41` (`node derivados.js`, `2026-09-08 09:50:07`).

Isto sustenta a hipótese pré-registrada no que ela tem de **medido**: o defeito não é um
arquivo azarado, é **furo de alcance no método de checagem de citações daquele commit**. Essa
parte está medida — 41 caminhos distintos existiam em `329f324e~1`, sumiram em `329f324e`, e o
placar do próprio commit diz `1`.

**O sub-mecanismo, porém, é hipótese, não medição** (achado 1 de `RC-T-173`, e o crítico está
certo). Nenhum artefato desta entrega mostra o método de checagem de `329f324e`, e a mensagem
daquele commit **não nomeia corpus** para a linha `citacoes que viram ponteiro vazio 1` — ela
nomeia corpus para as outras cinco linhas do placar, não para essa. Ficam duas leituras, e
elas nomeiam consertos diferentes:

- **hipótese A — a checagem conferiu as origens declaradas no manifesto de propriedade, e o
  `REGISTRY` cita evidência por basename, fora do manifesto.** O que a apoia, medido: nenhum
  dos 41 caminhos distintos está declarado no manifesto; `grep -rn auditoria_r_crivo
  research/migracao/` vazio (medido pelo planejador) é a instância; `RC-T-173` reconferiu que
  os 635 registros do manifesto têm `origem_legada` `.md` em 100% dos casos e que os 3 dos 41
  que são `.md` dão zero ocorrência em `research/migracao/propriedade.md`. Conserto que ela
  nomeia: **resolver basename fora do manifesto**;
- **hipótese B, rival não excluída — a checagem de citações nunca leu
  `fontes-legadas/brain/REGISTRY.md`.** Sob ela o placar `1` também sai certo do ponto de
  vista do instrumento, e os 41 também escapam. Conserto que ela nomeia: **incluir o `REGISTRY`
  no corpus varrido**.

Não tenho como distinguir A de B com o que está publicado, e não escolho. O que sobrevive às
duas, e é o que esta entrega afirma, está em `resultado.md` §7: *a checagem conferiu a
população que conhecia e publicou o placar como se fosse a população inteira*.

**O que este número não afirma.** Ele não afirma que 41 claims perderam o mérito, nem que
`329f324e` foi errado. Afirma que a conferência de citações daquele commit tinha alcance menor
que o anunciado, e que o resíduo é 41 ponteiros vazios recuperáveis em linhas de claim `✅`,
todos de um commit só.

## 5. O que este censo NÃO é

- **não é medida de mérito.** Citação ausente não rebaixa claim. Nenhum status foi movido por
  esta tarefa;
- **basename admite colisão em princípio.** Das 61 citações distintas, `47` são basename nu
  (sem `/`) e `14` trazem caminho (`node derivados2.js`, `2026-09-08 09:51:35`). Nas primeiras
  o veredito `presente` foi decidido por igualdade de basename, e a entrega publica o caminho
  encontrado em `censo.csv`, coluna `encontrado_em`, para que o leitor confira. A coluna
  `match_por_basename_apenas` marca exatamente quais linhas dependem dessa suposição;
- **`presente` inclui dois casos que só existem como cópia congelada de bundle**
  (`presentes_so_em_copia_congelada: 2`, `2026-09-08 09:41:52`): `c5_frobenius_verify.js`
  (`C-074`) e `c5_final_verify.js` (`C-075`) só aparecem sob
  `research/tarefas/T-0xx/bundle/arquivos/legacy/…`. São arquivos na árvore, e por isso
  `presente` pela regra declarada, mas **não** são artefato vivo: quem for reexecutar `C-074`
  ou `C-075` está reexecutando uma fotografia congelada de bundle, não o código do lab;
- **`.claude/` não muda nada.** `citacoes_que_virariam_presente_se_claude_contasse: 0`
  (`2026-09-08 09:41:52`): nenhuma das ausentes apareceria se as worktrees de `.claude/`
  contassem como árvore. A exclusão de `.claude/` não é o que produz o resultado;
- **uma citação é caminho elidido no próprio `REGISTRY`**: `artigos/10_.../literatura_17.md`,
  em `C-109`, contém literalmente `...`. Resolvida por basename para
  `artigos/10_rh_primorial_obstructions/literatura_17.md`, e marcada na coluna `observacao`
  do CSV;
- **a extensão define a citação.** O extrator casa tokens com extensão em
  `cpp|cc|cxx|c|hpp|h|js|mjs|cjs|py|sh|ps1|exe|md|csv|tsv|json|txt|ipynb|png|pdf|log|out|dat|bin|yml|yaml|html`.
  Evidência descrita em prosa sem nome de arquivo (`C-002`: "Programas CRT decorrelação";
  `C-045`: "Compilação de testes") **não** entra no censo, e por isso o censo **não** mede
  "quantos claims têm evidência regenerável" — mede citações de arquivo.

## 6. Comparação com a sondagem grosseira do planejador

A sondagem de `2026-09-07 21:30:25` (`grep` + `find` por basename) dizia: das 51 citações
distintas de arquivo **de código**, 47 não casaram nada e 4 casaram.

Meu censo: 61 citações distintas, 12 presentes, 49 ausentes. As diferenças, e a razão de cada
uma:

| eixo | sondagem | censo | por quê |
|---|---|---|---|
| denominador | 51 | 61 | a sondagem contou "arquivo de código"; o censo conta **toda** citação de arquivo, o que acrescenta `.md` (`TEOREMA_COMPLETUDE.md`, `prova_quarto_momento_2026-05-14.md`, os `docs/*.md`) e `.exe` |
| universo | 71 ou 72 sustentadas | 72 | a linha `C-082` só entra depois do conserto do parser da seção 1.1 |
| presentes | 4 | 12 | a sondagem casou por basename simples; o censo casa também por **sufixo de caminho**, o que recupera citações como `labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` e `research/entregas/T-009-c-020.md`, que existem na árvore com prefixo diferente |
| ausentes | 47 (indistintos) | 41 recuperáveis + 8 irrecuperáveis | a sondagem não separou; a separação é o resultado que muda o conserto |

A sondagem não errou de direção: ela dizia "a varredura não é vazia", e não é. O que ela não
podia dizer — e o censo diz — é que **quase tudo é recuperável de um commit só**, e que o
irrecuperável é pequeno e de tipo específico.

### 6.1 O irrecuperável, nomeado

9 ocorrências, 8 caminhos distintos, todos com **zero** caminhos casando no histórico
(`2026-09-08 09:42:19`). Por extensão (`node derivados2.js`, `2026-09-08 09:51:35`):
ocorrências `{".py": 7, ".exe": 2}`, distintas `{".py": 6, ".exe": 2}` — os `.py` de
`C-095`…`C-099` e os dois `.exe` (`test_simpson.exe` em `C-030`, `moeda.exe` em `C-031`).
Os `.exe` são binário compilado, exatamente a classe que a mensagem de `329f324e` declara como
perda permanente. Os `.py` nunca estiveram sob controle de versão neste repositório sob esses
nomes. Esses **não** se consertam por arqueologia.

## 7. Relação com `OP-545` — declarada, não decidida

O contrato manda registrar se o censo mostrar que `OP-545` e `OP-669` medem o mesmo conjunto.
**Não mostrei isso**, e não afirmo o contrário: eu **não** abri `OP-545` nesta execução, e
portanto não tenho medida da interseção. O que posso declarar do meu lado: o conjunto que medi
é `claim vivo → citação de arquivo`, e nenhuma das 61 citações foi resolvida a partir de
parecer fechado. Absorver ou não é ato do diretor.

## 8. Tabelas

Cada linha traz os três campos exigidos — `{claim, caminho citado, veredito}` — e, em cada
`ausente_recuperavel_do_git`, o **commit** e o **caminho de recuperação**.
### presentes (12)

| claim | linha | caminho citado | veredito | encontrado em (arvore) |
|---|---|---|---|---|
| C-001 | 89 | `prova_quarto_momento_2026-05-14.md` | presente | `fontes-legadas/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/prova_quarto_momento_2026-05-14.md` |
| C-108 | 110 | `labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` | presente | `fontes-legadas/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` (+4) |
| C-020 | 116 | `brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md` | presente | `fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md` |
| C-020 | 116 | `research/entregas/T-009-c-020.md` | presente | `research/entregas/T-009-c-020.md` (+1) |
| C-074 | 123 | `c5_frobenius_verify.js` | presente | `research/tarefas/T-075/bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/src/c5_frobenius_verify.js` (+1) **so copia congelada de bundle** |
| C-075 | 124 | `c5_final_verify.js` | presente | `research/tarefas/T-095/bundle/arquivos/legacy/labs_archive/ramsey_paley_clique/src/c5_final_verify.js` **so copia congelada de bundle** |
| C-081 | 130 | `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md` | presente | `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md` |
| C-081 | 130 | `research/evidencias/omega-paley-exato.c` | presente | `research/evidencias/omega-paley-exato.c` |
| C-112 | 142 | `research/entregas/T-011-c-097.md` | presente | `research/entregas/T-011-c-097.md` (+1) |
| C-109 | 155 | `artigos/10_rh_primorial_obstructions/theorem1_proof.md` | presente | `artigos/10_rh_primorial_obstructions/theorem1_proof.md` (+1) |
| C-109 | 155 | `exp04_parseval_identity.js` | presente | `artigos/10_rh_primorial_obstructions/experiments/exp04_parseval_identity.js` |
| C-109 | 155 | `artigos/10_.../literatura_17.md` | presente | `artigos/10_rh_primorial_obstructions/literatura_17.md` (+1) |

### ausente_recuperavel_do_git (48)

| claim | linha | caminho citado | veredito | commit | caminho de recuperacao |
|---|---|---|---|---|---|
| C-011 | 99 | `np_cm_transition.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` |
| C-015 | 103 | `deep_generic.js` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/primos_curva_eliptica/deep_generic.js` |
| C-017 | 105 | `zeros_LE_v11.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/zeros_LE_v11.cpp` |
| C-019 | 107 | `schoof_bigint.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs/curvas_elipticas_schoof/codigo/schoof_bigint.py` |
| C-020 | 116 | `brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` |
| C-020 | 116 | `np_cm_transition.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` |
| C-077 | 126 | `bbmc_decaimento.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/bbmc_decaimento.cpp` |
| C-078 | 127 | `pattern_search.js` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/pattern_search.js` |
| C-079 | 128 | `dimensional_law.js` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/dimensional_law.js` |
| C-080 | 129 | `clique_poly_update.js` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/clique_poly_update.js` |
| C-081 | 130 | `complexity_analysis.js` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/complexity_analysis.js` |
| C-081 | 130 | `pattern_search.js` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/pattern_search.js` |
| C-082 | 131 | `src/e2e_excess_multiscale.js` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/e2e_excess_multiscale.js` |
| C-083 | 132 | `docs/CONJECTURA_REPULSAO_FORMAL.md` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md` |
| C-084 | 133 | `docs/ANALISE_TEORICA_SOMA_M1.md` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/docs/ANALISE_TEORICA_SOMA_M1.md` |
| C-085 | 134 | `src/e2d_excess_huge_primes.js` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/e2d_excess_huge_primes.js` |
| C-086 | 135 | `src/r3_10_sat_fwl.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_paley_clique/src/r3_10_sat_fwl.py` |
| C-087 | 136 | `generate_constructive.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-011_isomorfismo_fractal_wl_hash_perfeito/generate_constructive.py` |
| C-088 | 137 | `perfect_hash.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-011_isomorfismo_fractal_wl_hash_perfeito/perfect_hash.py` |
| C-088 | 137 | `perfect_hash_m8.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_isomorfismo_5v/src/perfect_hash_m8.py` |
| C-089 | 138 | `fractal_wl_m8.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-011_isomorfismo_fractal_wl_hash_perfeito/fractal_wl_m8.py` |
| C-095 | 139 | `TEOREMA_COMPLETUDE.md` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` |
| C-096 | 140 | `TEOREMA_COMPLETUDE.md` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` |
| C-097 | 141 | `TEOREMA_COMPLETUDE.md` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` |
| C-112 | 142 | `TEOREMA_COMPLETUDE.md` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` |
| C-098 | 143 | `TEOREMA_COMPLETUDE.md` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` |
| C-099 | 144 | `TEOREMA_COMPLETUDE.md` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md` |
| C-032 | 152 | `dispersao_v2.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/dispersao_v2.cpp` |
| C-033 | 153 | `conexao_teorica.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/conexao_teorica.cpp` |
| C-040 | 163 | `termometro_m2.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/termometro_m2.cpp` |
| C-041 | 164 | `frente_a_nicolas.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/frente_a_nicolas.cpp` |
| C-042 | 165 | `formula_650_zeros.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/formula_650_zeros.cpp` |
| C-043 | 166 | `auditoria_r_crivo.cpp` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp` |
| C-060 | 182 | `n1_ck_vs_bits.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n1_ck_vs_bits.py` |
| C-060 | 182 | `n5_padic.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n5_padic.py` |
| C-061 | 183 | `n3_jacobian.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n3_jacobian.py` |
| C-062 | 184 | `schoof_256.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/schoof_256.py` |
| C-064 | 186 | `n6_prime_structure.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n6_prime_structure.py` |
| C-064 | 186 | `n9_spectral.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/n9_spectral.py` |
| C-068 | 195 | `validar_atkin_crt_claims_qpair64_r3_v1.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_claims_qpair64_r3_v1.py` |
| C-070 | 197 | `validar_atkin_crt_qpair64_rank_kernel_v1.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_qpair64_rank_kernel_v1.py` |
| C-071 | 198 | `validar_atkin_crt_qpair64_base65_observada_v1.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_qpair64_base65_observada_v1.py` |
| C-072 | 204 | `23_espectral_gauss.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-006_generalizacao_espectral_gauss/experiments/23_espectral_gauss.py` |
| C-073 | 205 | `25_densidade_nula_3d.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/experiments/25_densidade_nula_3d.py` |
| C-090 | 206 | `generate_plots.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/generate_plots.py` |
| C-091 | 207 | `06_central_binomial_factorization.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/06_central_binomial_factorization.py` |
| C-100 | 211 | `20_coprime_eigenvector_weights.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-005_estruturacao_espectral_coprimalidade/20_coprime_eigenvector_weights.py` |
| C-101 | 212 | `22_coprime_spectral_structuring.py` | ausente_recuperavel_do_git | `329f324e` | `329f324e~1:legacy/brain/propostas_arquivadas/P-005_estruturacao_espectral_coprimalidade/22_coprime_spectral_structuring.py` |

### ausente_irrecuperavel (9)

| claim | linha | caminho citado | veredito | caminhos no historico |
|---|---|---|---|---|
| C-095 | 139 | `proof_phase1_n8.py` | ausente_irrecuperavel | 0 |
| C-095 | 139 | `proof_phase1_exhaustive.py` | ausente_irrecuperavel | 0 |
| C-096 | 140 | `test_srg.py` | ausente_irrecuperavel | 0 |
| C-097 | 141 | `algebraic_hierarchy.py` | ausente_irrecuperavel | 0 |
| C-098 | 143 | `find_cubic_threshold.py` | ausente_irrecuperavel | 0 |
| C-098 | 143 | `verify_fast.py` | ausente_irrecuperavel | 0 |
| C-099 | 144 | `verify_fast.py` | ausente_irrecuperavel | 0 |
| C-030 | 150 | `test_simpson.exe` | ausente_irrecuperavel | 0 |
| C-031 | 151 | `moeda.exe` | ausente_irrecuperavel | 0 |
