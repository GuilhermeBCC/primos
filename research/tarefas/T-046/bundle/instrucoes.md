---
id: bundle:0bb79c9e-7a06-487e-bc73-9cb212409d30:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:0bb79c9e-7a06-487e-bc73-9cb212409d30
---

# Instrucoes

Origem do reescopo: decisao do arquiteto de 2026-08-19 (evento 000013), no mesmo dia em que
a causa do bloqueio foi consertada na maquina. T-046 e a ultima tarefa parada pela serie
OP-083/OP-111/OP-155/OP-169/OP-211.

ESCOPO. Duas edicoes de texto em `outbox/resultado.md`, e nada mais. A ciencia de T-046 esta
feita e o merito julgado: RC-T-046 e `maior` e diz por escrito que nenhuma das 8 medicoes da
secao 8 precisa mudar e que a hipotese continua apoiada. Esta rodada nao mede, nao roda
comando nenhum e nao rejulga nada.

AS DUAS EDICOES, na forma em que a `tarefa.md` as fixou:

1. `outbox/resultado.md` secao 7 (hoje a linha 226, `Estado de execucao: passou`) — trocar
   por: criterio de morte inaplicavel nesta rodada — antecedente nao estabelecida (secao 2),
   polaridade do consequente contestada (secao 6);
2. `outbox/resultado.md` secao 3 (hoje a linha 117, `6 papeis distintos`, com 7 nomes na
   propria frase) — `6 papeis` vira `7 papeis`.

O parecer marca a segunda como opcional; a ordem manda fazer as duas, porque o evento de
devolucao 000010 pediu as duas e a contagem esta errada por leitura direta da propria frase.

CONFLITO REGISTRADO NA MONTAGEM, ponto 1 — a frase da edicao 1 aparece em TRES redacoes
diferentes nas fontes congeladas, e elas nao sao byte-identicas:

- `arquivos/research/revisoes/RC-T-046-...md`, Achado 1, "Menor conserto": *"criterio de
  morte inaplicavel nesta rodada: a antecedente '10+ terminais desde o marco' nao foi
  estabelecida (§2) e a polaridade do consequente esta contestada (§6); o veredito de
  execucao fica com o revisor"*;
- o mesmo arquivo, secao final "## Menor conserto": *"criterio de morte inaplicavel nesta
  rodada — antecedente nao estabelecida (§2), polaridade do consequente contestada (§6)"*;
- `arquivos/research/tarefas/T-046/eventos/000010-tarefa-transicao.md`, campo `motivo`:
  *"criterio de morte inaplicavel nesta rodada: antecedente 10+ terminais desde o marco nao
  estabelecida (secao 2), polaridade do consequente contestada (secao 6)"*.

As tres dizem a mesma coisa e diferem so em verbosidade e pontuacao. A ordem ja arbitrou: a
`tarefa.md` fixou a segunda (a da secao final do parecer), com `secao` por extenso no lugar
de `§`. USE A STRING DA `tarefa.md`, verbatim. Nao escolha outra e nao componha uma quarta.
Este conflito esta declarado aqui de proposito: ele nao bloqueia a montagem porque a ordem o
resolve, mas nao pode ser descoberto pelo executor como se fosse ambiguidade viva.

CONFLITO REGISTRADO NA MONTAGEM, ponto 2 — a ordem nao cobre o resto do marcador da linha
226. Hoje ele e, integralmente (linhas 226-227 do alvo vivo):

    - **Estado de execucao: `passou`.** Significa apenas que a execucao satisfez o criterio
      pre-registrado de §1 — nao e hipotese provada nem claim confirmado.

A oracao "Significa apenas que a execucao satisfez o criterio pre-registrado de §1" existe
para glosar a palavra `passou`. Trocada a cabeca do marcador, ela passa a glosar uma
afirmacao que o texto nao faz mais. O parecer diz "Uma linha. Nada mais no documento muda", e
a ordem repete a troca de uma linha; nenhum dos dois enuncia o que fazer com a oracao
seguinte. Isso e lacuna da ordem, nao decisao sua para tomar em silencio: aplique a troca que
a ordem prescreve e DECLARE a pendencia na entrega (ou registre-a em `outbox/propostas.md`).
Nao reescreva o paragrafo por conta propria e nao use a lacuna como porta para remedir
qualquer coisa.

ENTRADAS, congeladas em `arquivos/` e conferidas por sha256 em `prova-contexto.md`:

- `research/revisoes/RC-T-046-...md` — o parecer, fonte verbatim das duas edicoes;
- `research/tarefas/T-046/outbox/resultado.md` — ESTADO CONGELADO do alvo no instante da
  montagem, sha256 6e21c913e29b5b9bf045eb7eb8807b4f7de3d6e49f807371cf33c259b86104f6. E
  referencia de leitura, para voce citar o "antes" sem depender de memoria. O ALVO DA EDICAO
  e o arquivo VIVO em `outbox/resultado.md`, fora do bundle. Se os dois divergirem, alguem
  mexeu no alvo depois da montagem: pare e registre, nao concilie;
- `research/tarefas/T-046/eventos/000010-tarefa-transicao.md` — a devolucao por defeito
  formal que prescreveu as duas edicoes, e a unica fonte que justifica fazer tambem a
  segunda, que o parecer marca como opcional.

O contexto normativo padrao (MANIFESTO, taxonomias, schemas, protocolos, papeis, propriedade)
entra pela rota automatica e esta na tabela de Arquivos.

SAIDAS. `outbox/resultado.md` (obrigatoria, editada in loco) e `outbox/propostas.md`
(opcional). Nada fora da outbox.

PERMISSOES. Leitura livre dentro de `bundle/arquivos/`. Edicao de texto no alvo vivo
`outbox/resultado.md`. NENHUM comando de medicao, de execucao, de transicao, de promocao ou
de geracao de projecao esta autorizado nesta rodada — o escopo e textual e nao ha criterio
que dependa de rodar coisa alguma.

O QUE NAO FAZER: nao remedir as 8 medicoes da secao 8; nao rodar nada; nao mexer na hipotese
nem no veredito; nao alterar severidade ou estado de RC-T-046; nao reabrir as quatro
propostas ja decididas por agente-1 (OP-188 a OP-191); nao promover claim; nao escrever em
`obsidian/` nem em `legacy/`.

CRITERIO DE MORTE, pre-registrado e repetido aqui na forma em que sera cobrado: reler
`outbox/resultado.md` contra RC-T-046 ANTES de editar. Se a linha 226 ja nao disser
`Estado de execucao: passou`, ou se a frase da linha 117 nao listar 7 nomes, aquele item nao
se faz e a tarefa REGISTRA A DIVERGENCIA em vez de editar. Verificado na montagem: as duas
condicoes estao satisfeitas neste instante (linha 226 = "- **Estado de execucao: `passou`.**
Significa apenas que a execucao satisfez o criterio"; linhas 117-119 listam `revisor-critico`,
`revisor-integrador`, o papel escrito na tarefa, `montador-contexto`, `diretor`, `curador`,
`planejador` = 7 nomes). Confira voce mesmo assim mesmo: o alvo e vivo.

Sem modelo nulo nesta rodada, e a ausencia e deliberada: nao ha estatistica candidata, nao ha
hipotese nova e nao ha medicao. O §4 do papel montador-contexto so exige nulo quando a tarefa
propoe estatistica; esta nao propoe.

PORTAO DE PRECEDENCIA. Nao se aplica por ausencia de novidade: a tarefa nao afirma resultado
novo, nao introduz constante nem termo tecnico novo, e nao toca enunciado de claim. Fica
registrado que a montagem olhou e concluiu isso, e nao que deixou de olhar.

CRITERIO DE ACEITACAO: a entrega mostra as duas linhas ANTES e DEPOIS, verbatim, e declara
explicitamente que nenhuma medicao foi refeita e que nenhum comando foi executado. A pendencia
do ponto 2 acima aparece declarada, resolvida ou nao.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
