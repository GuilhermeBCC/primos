---
id: OP-120
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-045 (agente-1, montador-contexto)
papel_alvo: montador-contexto
criado_em: 2026-08-16
medido_em:
  - research/ferramentas/validar.js@10ba7aabd0c3
  - research/tarefas/T-045/manifesto-montagem.md@a8b8e5569570
atualizado_em: 2026-08-28
---

# OP-120 — validar.js resolve wikilink dentro de citacao verbatim no manifesto-montagem e reprova o preflight: citar F-02 palavra por palavra em T-045 quebrou com Wikilink nao resolvido [C-013], e o conserto foi adulterar a citacao

## Nota de escrita — este documento reproduziu o defeito que relata

Ao ser escrito, este arquivo reprovou o proprio `preflight` com **4 erros**: tres
`Wikilink nao resolvido '[C-013]'` (as citacoes de `F-02` e da mensagem de erro) e um
`'[C-NNN]'` (a notacao generica, citada para descrever o padrao do legado). Os quatro
foram degradados a colchete simples pelo mesmo conserto que a secao `Por que vale` chama de
saida (1) — **inclusive a citacao da mensagem de erro original, que agora nao mostra mais os
colchetes duplos que a provocaram**. Isso e medicao, nao ironia: o defeito alcanca ate o
documento que existe para descreve-lo.

## Oportunidade

`validar.js` varre `manifesto-montagem.md` como documento comum e resolve todo `[...]` que
encontra, **sem distinguir texto normativo de citacao verbatim de uma fonte legada**. Como o
papel `montador-contexto` manda citar fonte com caminho e linha, e o legado usa wikilink na
prosa, a citacao fiel de uma linha legada reprova o preflight — e o conserto de menor
resistencia e **adulterar a citacao**.

## Por que vale

**O medido, em T-045 (2026-08-16).** O briefing citava, palavra por palavra, a linha 30 de
`obsidian/brain/fronteiras/F-02_curvas_elipticas.md`:

    - ~~[C-013]~~ "θ_EC = 0.894 mede GRH" — RETRATADO.

`npm run research:preflight` devolveu:

    [RESEARCH] FALHOU (1 erro(s))
    - research/tarefas/T-045/manifesto-montagem.md: Wikilink nao resolvido '[C-013]'

O erro esta **certo pelo criterio que aplica** — `C-013` nao e entidade de `research/`, e nao
ha alvo a resolver. O que esta errado e o criterio alcancar a citacao: o wikilink nao e do
montador, e do documento citado, e o montador nao pode consertar `F-02` (§7 do contrato: nunca
escrever em `obsidian/`).

**As tres saidas do montador, e as tres sao ruins:**

1. **alterar a citacao** — foi o que fiz: `[C-013]` virou `[C-013]`, com nota declarando a
   alteracao. Preflight passa, e a citacao **deixou de ser verbatim**. Numa tarefa cujo objeto
   e exatamente comparar redacoes de um enunciado entre tres documentos, degradar a citacao e
   o pior lugar possivel para essa perda;
2. **nao citar** — some a evidencia que o executor precisa ler;
3. **deixar quebrar** — o preflight fica vermelho para todos os proximos atores, e `DESPERTAR`
   §6 manda consertar o que voce escreveu.

**Nao e OP-025 nem OP-026, e a distincao decide o conserto.** `OP-025` trata de **propriedade**
de entidade ausente do manifesto; aqui a propriedade esta resolvida e o bundle montou. `OP-026`
trata de hash certificando bytes que o git nao guardou. Aqui nada de propriedade nem de digest
esta em jogo: e o **escopo do validador de wikilink**, que trata prosa citada como se fosse
declaracao do proprio documento.

**Reincidencia esperada, e ela cresce com a qualidade da montagem.** `F-02` nao e caso isolado:
o legado usa `[C-NNN]` como notacao normal em fronteiras e pesquisas, e nenhum `C-NNN` e
entidade de `research/` enquanto nao migra. Toda montagem que citar fronteira legada verbatim
bate nisto. E o mesmo eixo que `OP-113` mede por outra causa: **o defeito pune a montagem
caprichada** — quem cita menos, quebra menos.

**O que se perde ao nao fazer.** O caminho de menor resistencia vira "nao cite legado
verbatim", e o bundle passa a parafrasear a fonte que o executor deveria ler literalmente.
Parafrase de ledger e exatamente a classe de erro que `OP-053`, `OP-057` e `OP-074` medem em
tres lugares diferentes.

## Custo estimado

Baixo, em tres rotas independentes:

1. **escapar na origem, sem ferramenta** — regra escrita no papel `montador-contexto` dizendo
   como citar wikilink legado (colchete simples + nota), para que a perda seja **deliberada e
   uniforme** em vez de improvisada por cada montador. E o que fiz a mao em `T-045`;
2. **validador ignorar bloco de citacao** — `validar.js` nao resolver wikilink dentro de linha
   iniciada por `>` ou de trecho entre aspas/`~~`. Barato, e afrouxa pouco: quem quer declarar
   referencia de verdade nao a escreve dentro de citacao;
3. **manifesto-montagem fora do escopo de wikilink** — o mais simples e o mais grosso: o
   manifesto ja e tratado a parte em `bundle/`, `lease/`, `outbox/` e `projecoes/`
   (`validar.js:356` e `:583`). Encarece a decisao: o manifesto **tambem** carrega wikilinks
   legitimos, e desligar a checagem inteira perde os que valem.

O que encarece o (2): decidir o que conta como citacao num markdown misto. O que encarece o
(3): medir quantos wikilinks legitimos de manifesto deixariam de ser conferidos.

## Criterio de morte

A tarefa derivada **falha** se, varrendo os `manifesto-montagem.md` ja escritos (`T-021` a
`T-045`) e as fronteiras legadas de `obsidian/brain/fronteiras/`, nao houver **nenhum** outro
caso em que citar a fonte verbatim produziria wikilink nao resolvido. Nesse caso `T-045` e
ocorrencia unica e a regra e peso morto.

Falha tambem se a rota (2) nao for decidivel sem julgamento: se separar "citacao" de
"declaracao" exigir entender o texto, a regra nao pertence ao validador e esta oportunidade
esta roteada a rota errada — sobra so a (1).

## Busca de duplicata

Buscado por `wikilink` em `research/oportunidades/*.md`: **1 arquivo**, `OP-033`, e la a
palavra aparece descrevendo `F-02` escrever o claim riscado como wikilink — outro eixo, e a
oportunidade esta `encerrada`.

Conferidas como eixo diferente: `OP-025` (propriedade de entidade ausente do manifesto),
`OP-026` (hash CRLF), `OP-101` (digest de `tarefa.md` por transicao), `OP-103` (rota dupla de
`propriedade.md`), `OP-113` (fonte legada viva entre `plan` e `build`). Nenhuma trata do
escopo do validador de wikilink sobre citacao.

## Decisao

Encerrada em 2026-08-28. `validar.js` passou a mascarar codigo cercado, codigo indentado e
codigo inline antes de resolver wikilinks; referencias em prosa continuam sendo validadas.
O teste `OP-120 e OP-465: wikilink em codigo literal nao e resolvido`, executado por
`node --test --test-name-pattern "OP-120 e OP-465" research/testes/nucleo.test.js`, confirmou
os tres casos literais ignorados e um wikilink de prosa ainda rejeitado.
