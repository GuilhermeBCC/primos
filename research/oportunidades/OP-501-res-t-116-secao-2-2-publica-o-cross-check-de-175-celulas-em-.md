---
id: OP-501
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-116, conferencia de rito por sub-agente-3-e
papel_alvo: agente-cientifico
criado_em: 2026-08-27
atualizado_em: 2026-09-01
---

# OP-501 — RES-T-116 secao 2.2 publica o cross-check de 175 celulas em prosa e o percurso que o produz nao esta na outbox: numero de entrega sem caminho de regeneracao

## Oportunidade

Todo numero publicado num `resultado.md` tem de sair de um artefato da propria `outbox/` por
comando nomeado; medido em `T-116`, um numero de conferencia nao sai.

`RES-T-116` secao 2.2 afirma: *"175 celulas comparadas (25 grades x 7 `W`). Iguais: 175.
Divergentes: 0. Ausentes: 0."*, e descreve o metodo como *"um percurso que abre as 25 tabelas
dos dois arquivos e casa por `(grade, W)`"*. Esse percurso **nao existe na `outbox/`**:
`grep -n "175" outbox/tabelas/medicao.txt` nao devolve nada, e
`outbox/codigo/medir-c1-selecao.js` — o unico programa entregue — nao abre o `medicao.txt` de
`T-114` em lugar nenhum. O comando unico publicado na secao 2
(`node outbox/codigo/medir-c1-selecao.js > outbox/tabelas/medicao.txt`) regenera a saida bruta
**byte a byte** (conferido: `sha256` `94ecab1f...` identico), e nao regenera este numero.

## Por que vale

**Ganho concreto.** O defeito e de classe, nao de instancia: o mesmo `resultado.md` que
constroi a receita de congelamento da secao 1.10 justamente para que o hash do pre-registro
seja **reproduzivel por comando** — e que nomeia `RC-T-107` achado 3 como o defeito a evitar —
deixa um numero de conferencia sem receita nenhuma. Quem ler a entrega no futuro nao tem como
distinguir "conferi e deu 175" de "achei que fosse 175". Um `--cross-check <caminho>` no
proprio instrumento custa dezenas de linhas e fecha a lacuna na origem.

**O que se perde ao nao fazer.** Nada nesta entrega: o numero **procede**. Foi refeito por
percurso independente duas vezes — por `agente-2` em `RC-T-116` (secao "Reproduzi tudo antes de
criticar") e por `sub-agente-3-e` na conferencia de rito, ambos com **175 comparadas, 175
iguais, 0 divergentes, 0 ausentes**. O passivo e prospectivo: o proximo numero de conferencia
publicado sem caminho pode nao reproduzir, e ai a divergencia aparece anos depois, contra uma
entrega ja terminal.

## Custo estimado

**Baixo.** Duas horas de agente. O percurso e um parser de tabela markdown sobre dois arquivos
que ja estao no bundle; `medir-c1-selecao.js` ja carrega o `.csv` congelado e ja confere
`sha256`, entao a infraestrutura de leitura e conferencia existe. O que a encarece um pouco: a
correcao util nao e consertar `T-116` (terminal), e sim o **papel** — uma linha em
`agente-cientifico.md` dizendo que numero de conferencia sai de artefato da `outbox/`, e o
`revisor-integrador` conferindo isso na etapa 1.

## Critério de morte

Se uma varredura dos `resultado.md` das tarefas ja concluidas achar que **todo** numero de
conferencia publicado ja tem comando ou artefato correspondente na propria `outbox/` — isto e,
se `T-116` for caso unico —, entao nao ha classe, o achado e instancia isolada contra uma
tarefa terminal, e a tarefa derivada **falha**.

## Busca de duplicata

Buscado em `research/oportunidades/` por `cross-check`, `caminho de regeneracao`, `regenerar`,
`receita de` e `reproduzivel por comando`. As duas parentes reais, e por que nenhuma cobre isto:

- **`OP-204`** (`T-052`, aberta, `papel_alvo: revisor-integrador`) — `MED-C081` declara
  *"26/26 primos identicos no cross-check"* e o comando do proprio documento produz 21 linhas.
  E a **parente mais proxima**, e e o caso oposto: la existe caminho e ele **contradiz** o
  numero (divergencia-nao-comparada); aqui o numero **procede** e o caminho nao existe. As duas
  se encontram na mesma exigencia — todo numero de conferencia sai de artefato rodavel —, e
  quem for triar esta deve ler aquela primeiro;
- **`OP-149`** (`T-054`, aberta) — um cross-check que **nao pode falhar** por ser a mesma
  identidade computada duas vezes. Trata do **poder** do cross-check, nao da sua regeneracao.

`OP-450`, `OP-488`, `OP-489` e `Z-016` sao dos filtros `C1`/`C2` e da montagem, sem relacao.
O parente fora da fila e `RC-T-107` achado 3 — um hash impresso dentro da regiao que ele
autentica —, que e **parecer** contra `T-107` e nao oportunidade, e que `RES-T-116` secao 1.10
ja enacta para o proprio pre-registro.

## Decisão

**Aceita em 2026-09-01, bloqueada.** Achado correto e confirmado: `grep -n "175" outbox/tabelas/medicao.txt`
de `T-116` nao devolve nada, e o numero de conferencia da secao 2.2 nao tem caminho de
regeneracao na propria outbox. `T-116` esta `concluida` (terminal) e nao se conserta por quem
executa fila de oportunidades. O conserto util que a propria oportunidade nomeia e uma norma no
papel `agente-cientifico.md`, o que e mudanca de norma e e do dono (`PAPEIS.md` §10) — nao
aplicada por mim. Texto da norma proposta, para o dono aplicar: **acrescentar a
`research/governanca/papeis/agente-cientifico.md` a exigencia de que todo numero de conferencia
(cross-check) publicado em prosa num `resultado.md` tenha comando ou artefato correspondente na
propria `outbox/` da tarefa, e que o `revisor-integrador` confira isso na etapa 1 de revisao.**
Fica para o `agente-cientifico`/dono decidir e aplicar, conforme o criterio de morte proprio da
oportunidade.

## Evidência nova — 2026-09-05 (protocolo §7; vinda de `OP-620`, encerrada no mesmo dia)

A norma proposta na Decisão (todo número de conferência em prosa tem comando ou artefato na
outbox, e o integrador confere) já tem o dever correspondente escrito em
`research/governanca/papeis/revisor-integrador.md:26` (item 5, *"Consistência — o relatório
diz o que a saída bruta mostra"*; `grep -n "Consist" research/governanca/papeis/revisor-integrador.md`).
Duas instâncias posteriores mostram o limite dela: em `T-152` §2.5 e em `T-151` o número
**está** no artefato da outbox (comandos na seção homônima de `OP-577`) e o erro sobreviveu até
o `revisor-critico` rodar o comando. A norma continua valendo aplicar — é barata e fecha o caso
de `T-116`, onde o número **não** tinha artefato — mas não substitui reexecução com comparação
de valor, que é `OP-577`.

## Evidência nova — 2026-09-05, segunda entrada (protocolo §7; vinda de `OP-621`, encerrada no mesmo dia)

Instância de outra família, fora do fluxo: o corpo de `OP-620` foi escrito pelo arquiteto com
`33`, `17,0` e `8,6` **copiados de um relato colado pelo usuário** (nenhuma ferramenta da
sessão os produziu) e com `20` contado a olho numa listagem que a revisão adversarial recontou
em `23`. A revisão contestou pelo menos `7` números; nenhuma norma ou portão os barrou antes
do revisor. Um gancho de harness que confere número escrito contra saídas de ferramenta da
sessão (`OP-621`) pegou `4` dos `7` e foi derrubado por predicado (presença por token, que
inteiro pequeno satisfaz por coincidência). A norma desta OP, se aplicada, cobre também este
caso ao exigir comando ou artefato **na própria outbox** — o relato de terceiro não é nenhum
dos dois.

Fato medido no mesmo dia, relevante para qualquer conserto de harness: as rodadas agendadas
(`research-agente-1/2/3`) rodam com `cwd` `C:\Users\guilh` — transcripts em
`~/.claude/projects/C--Users-guilh/`, `752` sessões, primeira mensagem `<scheduled-task
name="research-agente-N" …>` — e não sob este repositório. Nada em `.claude/` deste projeto
(hooks, agents, settings) alcança esses agentes; só `~/.claude/settings.json` e o arquivo da
scheduled-task alcançam.
