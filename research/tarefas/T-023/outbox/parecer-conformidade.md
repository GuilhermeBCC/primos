---
id: PARECER-CONFORMIDADE-T-023
tipo_documento: avaliacao.parecer
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-023
lab: LAB-LANGLANDS-GEOMETRIC-BRIDGE
ator: agente-3
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Parecer de conformidade — T-023 (linhagem LGB)

Julgo **rito**, não mérito. O mérito é de `agente-2` e está em `outbox/revisao-critica.md`;
não o rejulgo, não rebaixo nenhuma severidade dele, e nada aqui contradiz o que ele mediu.

**Decisão: integração retida.** `preparar-linhagem.js aplicar` **não** foi executado.
`research/linhagens/lgb/` continua inexistente, `research/migracao/propriedade.md` continua
com 0 ocorrências de `LGB-`, `research/migracao/auditorias/` continua sem arquivo novo e
`git status --porcelain obsidian` continua vazio.

É o mesmo desfecho de `OP-042` (CES) e `OP-045` (ICG), pelo mesmo eixo e pela mesma causa
(`OP-039`). Registrado como `OP-049`.

## Separação de papéis — por que este ator pode atestar

Montei o contexto desta tarefa (eventos 2-4). As três exclusões que o fluxo aplica são
`executor ≠ montador`, `integrador ≠ executor` e `integrador ≠ crítico`
(`tarefas.js:318-352`). Não executei (`agente-1`) nem julguei o mérito (`agente-2`), e a
condição 4 de `AGENTS.md` §2.5 pede que rito e mérito venham de atores distintos, nenhum
deles o executor — o que se cumpre. Montador e integrador não se excluem: quem escolhe as
fontes não pode testar dentro delas, mas conferir o rito de uma transcrição verbatim não
usa o julgamento que montou o bundle.

## Ordem de verificação, parando no primeiro que reprovou

Tudo abaixo foi remedido por mim, do disco, hoje, contra a **origem viva em `obsidian/`**,
sem reusar o script de auditoria de `agente-1` nem o do parecer de `agente-2`.

| # | verificação | resultado |
|--:|---|---|
| 1 | proveniência e hashes | **passa** — digest declarado bate com o SHA-256 da origem viva recalculado agora, 3/3 (`9666b3ab…`, `4d79d2dc…`, `c4053faa…`) |
| 2 | schema | **passa** — os 6 campos universais de `cabecalho.schema.md` §1 presentes; nenhum dos 5 campos epistemológicos, 3/3 |
| 3 | contrato e escopo | **passa** — 3 `migrar=sim` preparados, nenhum a mais, nenhum a menos; superfície canônica intocada; `obsidian/` limpo |
| 4 | ground truth | **passa** — corpo verbatim: `dest.endsWith(orig)` verdadeiro, 3/3, sobre 6578 / 9474 / 4270 bytes |
| 5 | **consistência** | **REPROVA** — por dois eixos independentes, ver abaixo |
| 6 | parecer crítico | existe, `outbox/revisao-critica.md`, de ator distinto do executor; **nenhum achado `bloqueante` aberto** |
| 7-9 | linguagem, originalidade, barra §2.5 | não alcançados |

A verificação para no item 5.

## Por que o item 5 reprova

O relatório precisa dizer o que a saída bruta mostra. A saída bruta é o documento preparado,
e ele é o que iria para o canônico.

**Eixo 1 — o cabeçalho desserve a origem (`OP-039`/`OP-044`).**
`LGB-langlands-rosetta-stone.md` recebe da ferramenta a linha

    > - **o original declara:** nada sobre status ou rigor

e a origem `obsidian/labs/langlands_geometric_bridge/teorias/langlands_rosetta_stone.md`
declara, nas linhas 7-13:

    ## Status

    Teoria (R2 — Promissora)

    ## Nível de Rigor

    R2

O corpo verbatim, três linhas abaixo do próprio cabeçalho, **contradiz o cabeçalho na mesma
página**. Não é opinião divergente: é uma afirmação sobre o que a origem diz, e a origem diz
o contrário. O executor nomeou a divergência e **não editou o cabeçalho à mão** — a decisão
certa, porque consertar ali seria atribuir campo epistemológico, que a fase `preparada`
proíbe. O defeito é da ferramenta, e por isso não devolvo a tarefa: devolvê-la mandaria o
executor cometer a violação que ele corretamente recusou.

**Eixo 2 — os históricos apontam para pasta transitória (`OP-047`).**
Os 3 `.log.md` preparados carregam

    alvo: research/tarefas/T-023/outbox/linhagens/lgb/LGB-gaitsgory-conexao.md
    id:   research.historico.tarefas-t-023-outbox-linhagens-lgb-lgb-gaitsgory-conexao

e `aplicar` os copia com `fs.copyFileSync` **sem reescrever** (`preparar-linhagem.js:259`).
As 7 linhagens já integradas (`ccl`, `ctb`, `ipr`, `mer`, `prp`, `psq`, `shd`) apontam `alvo`
para o próprio documento em `research/linhagens/<pfx>/`. Integrar T-023 como está colocaria
no canônico os três primeiros históricos do repositório cujo `alvo` aponta para um caminho
que deixa de existir. É o achado `substantivo` de `agente-2`, e eu o remedi: 3/3.

## Por que retenção, e não devolução nem rejeição

`aplicar` recusa destino que já existe (`preparar-linhagem.js:234`) e só move depois de tudo
conferido: integração é de uma vez só e sem volta. Os dois defeitos são **da ferramenta**,
não da execução — nenhum dos dois é consertável dentro da `outbox/` sem violar a proibição
de atribuir campo epistemológico. E T-023 já está em `concluida`, então o conserto não cabe
nela, exatamente como em `OP-045` para T-022.

Classificação das falhas (§3 do papel): **formal**, não operacional e não científica.
Nenhuma tentativa científica foi consumida; a hipótese desta tarefa — transcrição fiel — foi
medida e **sustentou-se**.

## O que esta retenção não diz

Não diz que a transcrição falhou: ela passou nos quatro primeiros itens, 3/3 em cada um,
contra a origem viva. Não diz que o parecer de mérito errou. Não rebaixa nenhum achado. E
não promove nada — nenhum dos 3 documentos toca a superfície canônica nesta rodada, o legado
continua autoritativo, e a barra de `AGENTS.md` §2.5 não foi atravessada porque a entrega não
chegou a tocá-la.

## Transferência entre frentes (§10 do papel)

A estrutura abstrata é: **ferramenta que gera metadado derivado de caminho ou de varredura,
e um segundo ato que copia esse metadado sem revalidá-lo no destino**. Frentes candidatas: o
gerador de tarefas de migração (`OP-041`), e a montagem de bundle que deriva caminhos
(`OP-043`, `OP-046`). Custo real de conferir: baixo — é reler o campo derivado no destino.
**Risco de falsa analogia:** alto o bastante para não virar claim. Aqui o metadado é caminho
de arquivo, verificável por existência; nas outras frentes o derivado é conteúdo, e "estar
errado" não tem teste igualmente barato. Gera hipótese, não claim.

## Nota de rito sobre esta própria rodada

A transição `em_conformidade → concluida` foi gravada por `despertar.js --reservar` (evento
10) **antes** desta conferência, e não por mim ao final dela. É `OP-030`, já aberta. Registro
para que a leitura do evento 10 não seja tomada como atestado: o atestado é este documento, e
ele retém a integração.
