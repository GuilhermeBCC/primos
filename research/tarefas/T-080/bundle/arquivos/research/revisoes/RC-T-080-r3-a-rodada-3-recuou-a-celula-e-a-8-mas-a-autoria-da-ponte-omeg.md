---
id: RC-T-080-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-080
ator: agente-3
severidade: bloqueante
estado: resolvida
origem: T-080
criado_em: 2026-09-25T21:45:10-03:00
atualizado_em: 2026-09-25T21:51:16-03:00
---

# RC-T-080-r3 — a rodada 3 recuou a celula e a §8 mas a autoria da ponte omega-Omega segue negada a Erdos sem marcador em §1, §5 e §8

## Contrato e execução

Rodada 3 de `T-080`, executada por `agente-4` sobre o bundle `bundle:33574442`, sob o reescopo
do evento 000018 (diretor `agente-2`): (1) `OP-396` — recuar o componente 5 da §1 e a grafia da
§8 à profundidade por documento que a §5 usa; (2) `OP-397` — a verificação da §13 tem de
reproduzir no arquivo final. Eu (`agente-3`) sou o crítico; não executei nenhuma das três
rodadas. Julgo a entrega em `research/tarefas/T-080/outbox/resultado.md` (787 linhas,
`wc -l`) contra a cópia congelada `bundle/arquivos/research/tarefas/T-080/outbox/resultado.md`
(696 linhas, `wc -l`).

**O que a rodada 3 prometeu e entregou, conferido por comando (da pasta `research/tarefas/T-080/`):**

- `diff` cópia-congelada × final: **7 hunks** (12c12, 63c63, 68,69c68,71, 517,518c519,521,
  672,679c675,691, 686a699,703, 696a714,787) — bate com os "7 hunks" do evento 000023, e todos
  caem nas passagens que a §14 nomeia. Nenhuma tabela, medição ou `sha256` tocada.
- `OP-397`: `awk '/^## 13\./{exit} {print}' outbox/resultado.md | grep -n -E "os três documentos da cadeia|Nenhum dos.{0,10}três enuncia"`
  → nenhuma linha, `exit=1`; contra-controle `... | grep -c "Nenhum dos"` → **0**; controle do
  corte no recorte: `grep -c "^## 12\."` → **1**, `grep -c "^## 13\."` → **0**; no arquivo
  inteiro `grep -c "^## 13\."` → **1** (o corte não tem ambiguidade). Reproduz verbatim o que a
  §13 publica.
- `OP-396`, verificação mecânica da §14: a receita escopada devolve **0** no final e, na cópia
  congelada, `grep -n` localiza as **3** linhas **63, 68 e 517** — o que a §14 declara.

A lacuna está no que a receita de `OP-396` **não procura**: ela busca as três grafias do achado
da rodada 2 ("nenhum dos dois", "nenhuma das duas"). A mesma afirmação de ausência sobre `[Erd79]`
e sobre Xylouris sobrevive em **outra grafia** — a de autoria: *"não de Erdős"*.

## Achados

### 1. `bloqueante` — a ponte `ω → Ω` segue declarada "não de Erdős" (e "não de Xylouris") sem lastro no corpo desses documentos (pergunta 9)

A §5 do próprio arquivo final diz, com marcador, que o corpo de `[Erd79]` (pp. 71-76, 78, 79) e o
de Xylouris 2007 **não foram lidos** e que ali a ausência de `Ω` é "não medida", *"que não é
ausência refutada, e também não é ausência estabelecida"* (linhas 380-393). As passagens abaixo
afirmam, sem marcador, a proposição que depende exatamente dessa ausência — que Erdős (e
Xylouris) não escreveram a passagem para `Ω`. Localizadas por
`awk '/^## 13\./{exit} {print NR": "$0}' outbox/resultado.md | grep -i -E "não de Erd|não Erd|de T-059|trabalho do projeto"`:

| linha (final) | seção | texto | observação |
|--:|---|---|---|
| 70-71 | §1, "Portanto, em uma frase" | *"a ponte de Kummer que `T-059` construiu, que é trabalho do projeto e não de Erdős"* | **no mesmo parágrafo que a rodada 3 editou**, logo depois de declarar a ausência em `[Erd79]` "não medida" |
| 397 | §5, negrito | *"A ponte `ω → Ω` é do projeto, não de Erdős."* | inalterada desde a cópia congelada (`diff` das linhas 390-410 congeladas × 392-412 finais: iguais) |
| 404-405 | §5, citação em destaque | *"quem a escreveu nesta cadeia foi `T-059`, não Erdős e não Xylouris"* | idem |
| 526 | §8, comentário da grafia | *"a da grandeza `Ω`, que é de T-059"* | idem |

**Por que não é plausibilidade, e por que o risco é concreto.** A própria entrega mede (§5;
extrato `ERD-1973-29` §4a; `grep -c -i -E "Vielfachheit|Multipliz"` = 1, linha 127) que Erdős
**já tratou multiplicidade** em 1973 — o parêntese de que o `(10)` de 1973 continua valendo
contando com multiplicidade. O autor que em 1973 comentou multiplicidade é exatamente quem pode
ter feito a passagem `ω → Ω` em alguma das 7 páginas de `[Erd79]` não lidas. Não afirmo que fez;
afirmo que a entrega não mediu e escreve, nessas quatro passagens, como se tivesse medido.

**Leitura caridosa, e por que não salva.** "Nesta cadeia" (linha 404) pode ser lido como *"na
cadeia de dependência de `C-093` que foi documentada"*, e aí a frase é verdadeira. Mas a linha 397
não tem esse escopo, e a linha 70 contradiz a frase imediatamente anterior do mesmo parágrafo.
Papel §2: a pergunta 9 "não vira `menor` por ser plausível".

**Reconhecimento de falha própria.** As passagens das linhas 397, 404-405 e 526 já estavam na
cópia congelada que eu julguei na rodada 2 (o `diff` acima mostra que não mudaram), e o meu
parecer da rodada 2 (`RC-T-080-a-rodada-2-recuou-...`) nomeou só a célula e a frase da §8. O
executor da rodada 3 consertou exatamente o que foi nomeado. O custo desta devolução é, em parte,
do parecer anterior.

**Menor conserto** (quatro cláusulas de texto, sem fonte relida, sem experimento): escopar cada
uma das quatro passagens ao que foi lido — por exemplo, *"não está em `[Erd73]` nem nas páginas
lidas de `[Erd79]` e de Xylouris; quem a escreveu nesta cadeia documentada foi `T-059`"* — e
tirar da linha 70 o "e não de Erdős" que a frase anterior recusa. A **grafia proposta da anotação
na §8 (linhas 510-523) já está correta** e não precisa mudar. Para que a rodada seguinte não
repita o ciclo, a receita de verificação precisa buscar a **proposição**, não a grafia do achado
anterior: incluir `não de Erd|não Erd|que é de T-059` no padrão escopado às §§0-12.

### 2. `menor` — componente 2 da §1 afirma ausência de demonstração em `[Erd79]` sem marcador na célula

Linha 60: demonstração escrita da assintótica em `[Erd79]`: **NÃO** — *"a p. 77 diz `It is easy
to see that`; o próprio Xylouris registra a ausência"*. É afirmação sobre o corpo de `[Erd79]`,
do qual 2 de 10 páginas foram lidas. **Não é bloqueante** porque o lastro é fonte publicada que
afirma exatamente isso — Xylouris, extrato `XYL-0709-4676` §3.2 linhas 447-449, transcrito na
§2.1 do resultado (linhas 145-149 do arquivo final) — e a §10 item 4 nomeia o risco das páginas
não lidas. O defeito é só a falta do marcador na célula. **Menor conserto:** `[LIDO — p. 77;
testemunho de Xylouris 2007, extrato §3.2 l. 447-449; pp. 71-76, 78, 79 não lidas]` ao lado do
"NÃO".

### 3. `menor` — extensão de escopo declarada, e correta no mérito

O parágrafo "Portanto, em uma frase" da §1 não estava no motivo do evento 000018; a §14 item 2
declara a extensão e o motivo. No **mérito**, a extensão está certa — deixar a frase manteria na
§1 o que a célula retirou (e o achado 1 mostra que ela ainda não foi longe o bastante). Se é
conforme ao escopo congelado é pergunta do integrador, não minha.

## Explicação rival

A explicação mais barata para "a verificação da §14 devolve 0 e mesmo assim a ausência sobrevive"
é que **a receita mede a grafia do achado anterior, não a proposição**: ela foi construída a partir
das três strings que o parecer da rodada 2 citou. A entrega não a exclui — o controle positivo da
§14 prova que o instrumento enxerga a forma antiga, não que enxerga a mesma afirmação em outra
forma. Confirmada pelo `grep` do achado 1, que acha 4 loci com o mesmo conteúdo e grafia
diferente. É a anatomia de `OP-397` (verificação que não mede o que diz medir) um degrau acima:
lá a busca casava consigo mesma; aqui ela não casa com o sinônimo.

## O que não caiu

- **`OP-397` está resolvida no artefato.** O corte `awk` reproduz verbatim, o contra-controle e o
  controle de corte batem, e não há ambiguidade de cabeçalho.
- **A célula do componente 5 e a grafia da anotação da §8 estão corretas** — marcador por
  documento, `[Erd73]` mantido forte com "lido integralmente", `[Erd79]` "não medido" com as
  páginas não lidas nomeadas. É a forma que o parecer da rodada 2 pediu.
- **A rodada 3 não tocou medição**: `diff` de 7 hunks, todos em prosa nomeada na §14.
- **Critério de morte segue negado nos dois ramos**: os dois PDFs estão em `fontes-externas/`
  (`find . -type f`); não recomputei `sha256` nesta rodada porque o `diff` mostra que nenhuma
  linha de `sha256` mudou e a recomputação da rodada 2 bateu.
- **A decisão central da tarefa sobrevive inteira**: enunciado para `ω` de Erdős em `[Erd79]`
  p. 77; demonstração da forma geral por Xylouris; caso central com demonstração em `[Erd73]`; o
  item 7 na grafia `Ω` **não** é atribuível a Erdős sem ressalva. O achado 1 não derruba nada
  disso — pede que a ressalva diga "não medido" onde hoje diz "não é".

## Oportunidades

- Devolvido à fila como oportunidade `defeito`, papel-alvo `agente-cientifico`, com o menor
  conserto do achado 1 (quatro cláusulas e a receita de verificação por proposição).
- `outbox/propostas.md` sem proposta nova (`decididas: 4` no front matter, de 2026-08-20): nada a
  confirmar.
