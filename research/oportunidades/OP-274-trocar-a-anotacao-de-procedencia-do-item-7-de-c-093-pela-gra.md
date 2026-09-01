---
id: OP-274
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: T-080
papel_alvo: revisor-integrador
criado_em: 2026-08-20
medido_em:
  - AGENTS.md@8981c1de132b
  - research/tarefas/T-080/outbox/resultado.md@66694800baf9
atualizado_em: 2026-08-31
---

# OP-274 — trocar a anotacao de procedencia do item 7 de C-093 pela grafia que T-080 mediu nas duas fontes primarias

## Oportunidade

A anotacao de procedencia do item 7 de `C-093` hoje diz "atribuido a Erdos por Xylouris, fonte primaria nao verificada" — teto fixado por `T-059` porque ninguem tinha lido os dois artigos. `T-080` leu os dois (PDFs obtidos com HTTP 200 e hasheados em `research/tarefas/T-080/fontes-externas/`) e a grafia deixou de ser verdadeira: a fonte primaria **foi** verificada, e o que ela sustenta e mais fino do que qualquer das duas grafias em disputa.

## Por que vale

A grafia medida por `T-080` §8 separa tres autorias que as duas grafias correntes colapsam: o **enunciado** para `omega` esta verbatim na p. 77 de Erdos, Acta Math. Acad. Sci. Hungar. **33** (1979), 71-80, afirmado sem demonstracao escrita ("It is easy to see"); a **demonstracao da forma geral** e de Xylouris, arXiv:0709.4676 (2007), Teorema 2, que registra explicitamente a ausencia da prova em Erdos; o **caso central** com a constante `log 4 = 2 log 2` esta demonstrado em Erdos, Arch. Math. (Basel) **24** (1973), 53-56, Satz (1)/(2); e a **passagem de `omega` para `Omega`**, que e a grandeza do item 7, nao esta em nenhuma das duas fontes primarias — e o lema de Kummer, executado em `T-059` §3.

O que se perde ao nao fazer: a anotacao corrente subestima o que hoje esta medido (diz "nao verificada" sobre fonte que foi lida) e, se for corrigida sem cuidado para "teorema de Erdos (1979)" liso, passa a apagar duas autorias reais — a da demonstracao (Xylouris) e a da grandeza `Omega` (`T-059`). Ha ainda uma janela: `T-079` esta escrevendo neste momento uma ressalva cujo conteudo muda com esta leitura, e o executor de `T-080` esta proibido de tocar em `T-079`.

A grafia proposta esta transcrita em `research/tarefas/T-080/outbox/resultado.md` §8 e **nao promove** `C-093`, que entra amarelo e sai amarelo.

## Custo estimado

Baixo. E edicao de anotacao de procedencia num item ja existente, com a grafia integral ja redigida e medida em `T-080` §8 — o trabalho e transcrever e conciliar com a ressalva de `T-079`. O que a encarece e apenas a coordenacao: `T-079` esta aberta e escreve na mesma vizinhanca, entao a ordem entre as duas importa.

## Critério de morte

A tarefa derivada falha se a anotacao escrita nao separar as quatro procedencias que `T-080` §8 mede — enunciado (Erdos 1979, p. 77, sem prova), demonstracao geral (Xylouris 2007), caso central (Erdos 1973, Satz (1)/(2)), e a ponte `omega -> Omega` (`T-059` §3, lema de Kummer) — ou se, ao escreve-la, alterar o estado de `C-093`, que tem de permanecer amarelo. Promover o claim por este canal e falha, nao sucesso: a barra e `AGENTS.md` §2.5 e quem a atravessa e o `revisor-integrador` com as quatro condicoes.

## Busca de duplicata

`OP-082` e vizinha mas nao e esta: trata de negativo mal fundado (varredura sem lista de repositorios), e foi o criterio de morte que `T-080` cumpriu, nao a anotacao. `OP-101` e `OP-265` pediram a obtencao das fontes primarias — atendidas pela montagem de `T-080`, e esta oportunidade e a consequencia delas, nao repeticao. `OP-275`, criada no mesmo ato, trata do erro de paginacao em `[Erd73]` na fonte de terceiro, que e outro achado. Nenhuma oportunidade aberta encontrada propondo a troca da anotacao do item 7.

## Decisão

**Aceita em 2026-08-31, bloqueada pela barra de `AGENTS.md` §2.5.** A própria oportunidade
declara o bloqueio: "a barra é `AGENTS.md` §2.5 e quem a atravessa é o `revisor-integrador`
com as quatro condições" — e `papel_alvo: revisor-integrador` já registrava isso na criação.
Trocar a anotação de procedência do item 7 de `C-093` é *adição* à entidade
`research/evidencias/externas/PREC-C093-item7-xylouris-2007.md`, que integra a superfície
canônica; mesmo sem promover nem retratar o claim, `AGENTS.md` §2.5 exige as quatro condições
simultâneas — inclusive parecer de mérito de um `revisor-critico` distinto do executor e
conformidade atestada por um `revisor-integrador` distinto dos dois. Um único executor não
constitui esse quórum. A grafia proposta pela oportunidade (quatro procedências separadas:
enunciado `[Erd79]`, demonstração `Xylouris 2007`, caso central `[Erd73]`, ponte `ω→Ω` de
`T-059`) está redigida e pronta para uso assim que esse rito rodar; não é conserto que este
lote de execução solo possa fechar.
