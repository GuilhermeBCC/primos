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

Fonte: `fontes-legadas/brain/REGISTRY.md`, na árvore de `2026-09-08`.
Todos os números vieram de comando meu, com hora, em `2026-09-08`. A tabela linha a linha
está em `censo.csv`, ao lado (uma linha por par claim × caminho citado).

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

As **13** excluídas são `R-01`…`R-13`: vivem na tabela de retratações, cujo cabeçalho é
`id | claim original | data | motivo | evidência` e **não tem coluna Status**. Não são claims
sustentados; ficam fora do universo por construção, não por filtro de conveniência.

`80` linhas de claim com coluna Status e `72` sustentadas batem com a contagem do planejador
de `2026-09-07 21:30:13`, obtida por outro caminho.

Dos `72` sustentados, `50` citam ao menos um arquivo e `22` não citam arquivo nenhum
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
  Árvore = `find . -type f`, excluindo `./.git/*` e `./.claude/*` (`2026-09-08 09:40:48`:
  **13.714** arquivos na árvore, **11.019** sob `.claude/`). O casamento é por **sufixo de
  caminho** quando a citação traz `/`, e por **basename** quando não traz;
- **`ausente_recuperavel_do_git`** — não casa na árvore, mas casa um caminho no histórico
  (`git log --all --name-status`, **1.054** commits, `2026-09-08 09:40:42`), **e**
  `git cat-file -e <rev>:<caminho>` confirma que o conteúdo sai. Cada recuperável desta
  entrega passou por essa confirmação, uma a uma — não é inferência do log;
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

Por claim: dos `50` claims sustentados que citam arquivo, **45** têm ao menos uma citação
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
deixaram de existir em `329f324e`. O placar daquele commit contou **1**; o censo encontra
**41** caminhos distintos, uma razão de **41** (`2026-09-08 09:50:07`).

Isto sustenta a hipótese pré-registrada: o defeito não é um arquivo azarado, é **furo no
método de checagem de citações daquele commit**. O método conferiu as origens **declaradas no
manifesto de propriedade** — e o `REGISTRY` cita evidência por **basename**, fora do
manifesto. `grep -rn auditoria_r_crivo research/migracao/` vazio (medido pelo planejador) é a
instância; as outras 40 são a mesma classe.

**O que este número não afirma.** Ele não afirma que 41 claims perderam o mérito, nem que
`329f324e` foi errado. Afirma que a conferência de citações daquele commit tinha alcance menor
que o anunciado, e que o resíduo é **41 ponteiros vazios recuperáveis** em linhas de claim
`✅`, todos de um commit só.

## 5. O que este censo NÃO é

- **não é medida de mérito.** Citação ausente não rebaixa claim. Nenhum status foi movido por
  esta tarefa;
- **basename admite colisão em princípio.** `31` das `61` citações distintas são basename nu
  (sem `/`); nesses casos o veredito `presente` foi decidido por igualdade de basename e a
  entrega publica o caminho encontrado, em `censo.csv`, coluna `encontrado_em`, para que o
  leitor confira. Em nenhum caso `presente` a busca por basename devolveu caminhos em pastas
  contraditórias — mas a checagem é do leitor, não uma garantia minha;
- **`presente` inclui dois casos que só existem como cópia congelada de bundle**
  (`presentes_so_em_copia_congelada: 2`, `2026-09-08 09:41:52`): `c5_frobenius_verify.js`
  (`C-074`) e `c5_final_verify.js` (`C-075`) só aparecem sob
  `research/tarefas/T-0xx/bundle/arquivos/legacy/…`. São arquivos na árvore, e por isso
  `presente` pela regra declarada, mas **não** são artefato vivo: quem for reexecutar `C-074`
  ou `C-075` está reexecutando uma fotografia congelada de bundle, não o código do lab;
- **`.claude/` não muda nada.** `citacoes_que_virariam_presente_se_claude_contasse: 0`
  (`2026-09-08 09:41:52`): nenhuma das 49 ausentes apareceria se as worktrees de `.claude/`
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

A sondagem de `2026-09-07 21:30:25` (`grep` + `find` por basename) dizia: das **51** citações
distintas de arquivo **de código**, **47** não casaram nada e **4** casaram.

Meu censo: **61** citações distintas, **12** presentes, **49** ausentes. As diferenças, e a
razão de cada uma:

| eixo | sondagem | censo | por quê |
|---|---|---|---|
| denominador | 51 | 61 | a sondagem contou "arquivo de código"; o censo conta **toda** citação de arquivo, o que acrescenta `.md` (`TEOREMA_COMPLETUDE.md`, `prova_quarto_momento_2026-05-14.md`, os `docs/*.md`) e `.exe` |
| universo | 71 ou 72 sustentadas | 72 | a linha `C-082` só entra depois do conserto do parser da seção 1.1 |
| presentes | 4 | 12 | a sondagem casou por basename simples; o censo casa também por **sufixo de caminho**, o que recupera citações como `labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` e `research/entregas/T-009-c-020.md`, que existem com prefixo diferente |
| ausentes | 47 (indistintos) | 41 recuperáveis + 8 irrecuperáveis | a sondagem não separou; a separação é o resultado que muda o conserto |

A sondagem não errou de direção: ela dizia "a varredura não é vazia", e não é. O que ela não
podia dizer — e o censo diz — é que **quase tudo é recuperável de um commit só**, e que o
irrecuperável é pequeno e de tipo específico.

### 6.1 O irrecuperável, nomeado

`9` ocorrências, `8` caminhos distintos, todos com **zero** caminhos casando no histórico
(`2026-09-08 09:42:19`): sete `.py` de `C-095`…`C-099` e dois `.exe` (`test_simpson.exe` em
`C-030`, `moeda.exe` em `C-031`). Os `.exe` são binário compilado, exatamente a classe que a
mensagem de `329f324e` declara como perda permanente. Os `.py` nunca estiveram sob controle de
versão neste repositório sob esses nomes. Esses **não** se consertam por arqueologia.

## 7. Relação com `OP-545` — declarada, não decidida

O contrato manda registrar se o censo mostrar que `OP-545` e `OP-669` medem o mesmo conjunto.
**Não mostrei isso**, e não afirmo o contrário: eu **não** abri `OP-545` nesta execução, e
portanto não tenho medida da interseção. O que posso declarar do meu lado: o conjunto que
medi é `claim vivo → citação de arquivo`, e nenhuma das 61 citações foi resolvida a partir de
parecer fechado. Absorver ou não é ato do diretor.

## 8. Tabelas

Cada linha traz os três campos exigidos — `{claim, caminho citado, veredito}` — e, em cada
`ausente_recuperavel_do_git`, o **commit** e o **caminho de recuperação**.
