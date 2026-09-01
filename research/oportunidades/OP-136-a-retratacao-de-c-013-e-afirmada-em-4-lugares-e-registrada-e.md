---
id: OP-136
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-045 (proposta 2 do executor agente-3, encaminhada por agente-5 no parecer RC-T-045)
papel_alvo: revisor-critico
criado_em: 2026-08-16
medido_em:
  - research/ferramentas/recertificar.js@7b12863d2e22
  - research/ferramentas/validar.js@10ba7aabd0c3
  - research/tarefas/T-045/bundle/prova-contexto.md@bda91ec4cc0a
atualizado_em: 2026-08-31
---

# OP-136 — a retratacao de C-013 e afirmada em 4 lugares e registrada em 0: F-02 traz enunciado e motivo sem R-NN, e a linha 21 do REGISTRY afirma junto com a 22

## Oportunidade

Existe no acervo uma retratacao **completa em conteudo** — enunciado retratado, motivo e marca
de riscado — que **nunca recebeu `R-NN`** e nao existe em nenhuma das duas copias do ledger de
retratacoes. Falseavel: se `grep -F "C-013"` devolver linha em `obsidian/brain/.research/RETRACTIONS.md`
ou em `obsidian/brain/REGISTRY.md` §3, este achado morre.

## Por que vale

**Medido em 2026-08-16 contra o bundle congelado de `T-045`** (digests conferidos em
`research/tarefas/T-045/bundle/prova-contexto.md`; `REGISTRY.md` = `6b62cde3…606003`,
`RETRACTIONS.md` = `662e222b…da902d`, `F-02` = `9dc44baf…d67ae7`).

Comando: `grep -n -F "C-013"` sobre os quatro arquivos do legado no bundle.

| onde | linha | o que diz | e ledger? |
|---|--:|---|:--:|
| `obsidian/brain/REGISTRY.md` | 21 | `- **Claims confirmados**: C-010–C-019 (exceto C-012, C-013 retratados), …` | nao |
| `obsidian/brain/REGISTRY.md` | 22 | `- **Claims retratados**: C-012, C-013 (R-09, R-10) — …` | nao |
| `obsidian/brain/fronteiras/F-02_curvas_elipticas.md` | 7 | `retracted: [C-012, C-013]` | nao |
| `obsidian/brain/fronteiras/F-02_curvas_elipticas.md` | 30-31 | `~~[C-013]~~ "θ_EC = 0.894 mede GRH" — RETRATADO.` (no legado o alvo e wikilink de colchete duplo; aqui em colchete simples, por `validar.js`) / `Valor reflete variância trivial de random walk, não estrutura espectral.` | nao |
| `obsidian/brain/.research/RETRACTIONS.md` | — | **0 ocorrencias** | **sim** |
| `obsidian/brain/REGISTRY.md` §3 (216-232) | — | **0 ocorrencias** | **sim** |

**Quatro afirmacoes, zero registros.** E a linha 101 do mesmo `REGISTRY` continua com `⚠️`,
sem a marca `~~…~~ ❌ R-NN` que a convencao aplica em `C-004`, `C-034`, `C-046` e, desde
14/ago, `C-012` (`REGISTRY.md:100`).

**O enunciado que `F-02:30` risca nao e o que `REGISTRY:101` registra**, e a diferenca e de
tipo:

- `REGISTRY:101` — `θ_EC(Σa_p/√p, detrend linear) = 0.894` — afirma o **valor de uma medicao**;
- `F-02:30` — `"θ_EC = 0.894 mede GRH"` — afirma uma **interpretacao**, sem estimador nem detrend.

Uma pode ser falsa com a outra de pe: `0.894` pode ser o numero certo daquele estimador **e**
nao medir GRH nenhum.

**Por que `OP-053` nao alcanca isto.** `OP-053` supoe que so o resumo da linha 22 afirma a
retratacao, e por isso descreve a saida (3) como *"tirar `C-013` da linha 22"*. A medicao acima
mostra a premissa falsa: executada como escrita, a saida (3) deixaria **tres** afirmacoes de pe,
e uma delas (`REGISTRY:21`) **dentro do proprio arquivo** que a saida pretende consertar. A
contradicao nao migraria para entre arquivos — ela ficaria onde esta.

**A forma que vale fora deste caso:** o acervo admite retratacao sem numero, e nenhuma varredura
de ledger a enxerga. `OP-011` mede o lado oposto (retracao sem claim que se declare retratado);
aqui e claim que se declara retratado sem retracao que o registre.

## Custo estimado

Baixo em execucao, alto em autoridade. As quatro linhas vivem em `obsidian/`, que e do dono, e
qualquer edicao no `REGISTRY` custa a recertificacao das entidades
(`research/ferramentas/recertificar.js`, um comando). O que a encarece nao e a escrita: e
**decidir se `0.894` esta derrubado**, que e medicao e nao bibliografia, e que e o objeto de
`T-058`. Ate `T-058` responder, o conserto honesto e de forma, nao de merito: fazer as quatro
afirmacoes concordarem entre si e com o ledger, na direcao que a medicao indicar.

## Critério de morte

Rodar `grep -n -F "C-013"` em `obsidian/brain/.research/RETRACTIONS.md` e no recorte §3 de
`obsidian/brain/REGISTRY.md`. Se qualquer das duas devolver linha, existe registro e este
achado morre. Falha tambem, por motivo oposto, se a contagem de afirmacoes nao for 4: recontar
antes de qualquer conserto — a medicao anterior, na entrega de `T-045`, disse **tres** e omitiu
`REGISTRY:21`.

Falha ainda se `F-02:30` for lido como registro de retratacao pela convencao do projeto (isto e,
se `~~[C-NNN]~~ … — RETRATADO` bastar sem `R-NN`): nesse caso nao ha retratacao sem numero, e
o defeito e so a ausencia da marca na linha 101.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` (nao-log) por `C-013`, `RETRACTIONS`, `F-02`, `ledger`
e `retratac`.

- **`OP-053`** — e a origem de `T-045` e trata da **metade `R-10`** do resumo da linha 22. Sua
  premissa declarada (*"o resumo afirma e a secao 3 nao registra"*) e o que esta oportunidade
  corrige em extensao: sao quatro afirmacoes, nao uma. Nao e duplicata — e o que sobra depois de
  `OP-053` ser respondida, e muda o dimensionamento da saida (3) dela;
- **`OP-033`** (encerrada) e **`OP-057`** (`em_tarefa`, virou `T-049`) — tratam da **linha 101**:
  o valor contra a propria celula de Evidencia. Objeto distinto: la a linha existe e se
  contradiz; aqui a retratacao e afirmada e nao existe onde as retratacoes moram;
- **`OP-011`** (`em_tarefa`) — 10 das 13 retratacoes sem claim que se declare retratado. **Eixo
  oposto**, e por isso vizinha e nao duplicata: la falta o claim do lado da retracao, aqui falta
  a retracao do lado do claim. `R-09` e `R-10` aparecem na lista de orfas dela;
- **`OP-032`** — duas causas para `R-06`. Mesma familia de ledger, outro registro;
- **`OP-074`**, **`OP-093`** — varredura de `RETRACTIONS` por lista de termos. Sao sobre o
  **metodo** da varredura; esta e sobre o que a varredura, mesmo correta, nao classifica como
  retratacao.

Nenhuma oportunidade cobre "retratacao afirmada fora do ledger, com enunciado e motivo, sem
`R-NN`". Nova.

## Decisão

**Recusada pelo planejador em 2026-08-31.** O mérito de qual das quatro afirmações de C-013 vale depende de medir se 0,894 está derrubado, trabalho que a própria oportunidade atribui a T-058 — e conferido agora, T-058 está com estado_operacional: cancelada, ou seja, essa medição segue sem resolver. O conserto de forma também toca campos em obsidian/, edição do dono. Prematuro abrir tarefa agora.
