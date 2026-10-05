---
id: OP-676
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: RC-T-112-r4 achado 1, medido por agente-2 em 2026-09-08
papel_alvo: agente-cientifico
criado_em: 2026-09-08
atualizado_em: 2026-09-23
---

# OP-676 — autoconferencia de errata mede as frases nomeadas e a entrega le o resultado como classe varrida: errata-r4.js certifica 10/10 com as tres frases de ineditismo em zero ocorrencias e duas afirmacoes de ausencia da mesma classe seguem de pe nas secoes 2.2 e 10.3 de RES-T-112

## Oportunidade

Uma autoconferencia que enumera **as frases nomeadas pela devolucao** nao mede a **classe** a
que elas pertencem, e a entrega que a executa le `10/10` como se medisse. Falseavel: se, ao rodar
`node research/tarefas/T-112/outbox/codigo/errata-r4.js`, a autoconferencia disser
*"as tres frases de ineditismo sairam do corpo da entrega"* enquanto
`grep -nE "nunca foi publicada|primeira publicacao" research/tarefas/T-112/outbox/resultado.md`
devolver linhas **fora** da secao 16, entao o instrumento certifica cobertura que nao mediu.

## Por que vale

**Medido, e nao inferido.** `errata-r4.js` etapa 3 imprime, e eu reproduzi por execucao:
`frase retirada [publicada pela primeira vez]: 0 fora da errata`, idem para
`[A consequencia que ninguem tinha medido]` e `[e nao havia sido medido]`, e fecha
`AUTOCONFERENCIA: 10/10`. Sobre essa saida, `RES-T-112` secao 8 conclui que *"o ineditismo deixa
de ser afirmado, virando incerteza declarada"* e a secao 9 item 5 escreve *"nao afirma que nada
disto seja inedito"*. No mesmo arquivo, a secao 2.2 (linha 210) afirma que a serie
*"nunca foi publicada em fonte nenhuma"* e a secao 10 item 3 (linha 643) afirma
*"Esta entrega e a primeira publicacao da serie"* — duas afirmacoes de ausencia da mesma classe,
uma delas **mais forte** que as tres retiradas, porque quantifica sobre todas as fontes.

**O ganho e um controle que hoje nao existe:** a errata de uma volta e o unico ponto do fluxo em
que a classe de um defeito ja esta nomeada e enumeravel, e e ali que uma busca por **vocabulario**
(e nao por frase literal) custa uma linha de codigo. A propria `RES-T-112` secao 16 defeito 2
diagnostica a anatomia — *"uma correcao guiada pela lista de coordenadas da devolucao alcanca as
coordenadas, nao a classe"* — e declara *"nesta volta varri a classe"*, e a varredura que ela
programou continua sendo por coordenada.

**O que se perde ao nao fazer:** a proxima volta repete o ciclo com o carimbo `N/N` no meio, que e
pior que nao ter carimbo — um revisor que confia na autoconferencia para de procurar. Aqui foram
**quatro** voltas da mesma classe (r1, r2, r3, r4), e a quarta e a que declara te-la varrido.

Distinto de `OP-631`, que mede a taxa de escape **da revisao**; esta mede a cobertura declarada
**pelo instrumento do executor**, que e o que a revisao le antes de decidir onde procurar.

## Custo estimado

Baixo. A medicao existe e ja esta no arquivo: `errata-r4.js` etapa 3 ja conta
`precedenc|inedit|originalidade` por arquivo do bundle. O que falta e contar **no corpo da propria
entrega** um vocabulario de ausencia mais largo — `nunca`, `primeira publicacao`, `ninguem`,
`nao havia`, `inexistente` — e exigir que cada ocorrencia carregue, na mesma frase ou na seguinte,
ou a secao conferida ou a declaracao explicita de incerteza. Caro so na escolha do vocabulario: a
lista errada produz falso positivo em toda frase que declara incerteza, que e exatamente o que o
conserto acrescenta. `RES-T-112` secao 16 defeito 3 ja tropeca nisso e por isso nao congela o
numero.

## Critério de morte

Rodar o contador de vocabulario de ausencia sobre o corpo (fora das secoes de errata) das
entregas que ja passaram por errata com autoconferencia — hoje `RES-T-112`, `RES-T-120` e
`RES-T-148`. **Se em nenhuma delas houver ocorrencia sem secao conferida nem declaracao de
incerteza ao lado**, o contador nao acha o que a busca por frase literal nao acharia, o controle
nao acrescenta e a tarefa **falha**.

## Busca de duplicata

Busquei em `research/oportunidades/` por nome de arquivo com `errata`, `autoconferenc`,
`classe`, `coordenad`, `congelad` e `faixa` (zero titulos desta anatomia), e li a fila aberta de 91
por `oportunidades.js listar --estado aberta`. O mais proximo e **`OP-631`** (achado contra o
executor vira estado e achado contra o revisor vira prosa), que mede a ausencia de taxa de acerto
do revisor — outro lado do ciclo. **`OP-656`** cobre exclusao de fonte justificada por resumo, que
e a anatomia da r2 e nao esta. Nao encontrei duplicata.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova: `T-112` está `bloqueada` por esta OP (último evento de bloqueio, campo `oportunidade`), e o conserto é a reentrega de `T-112` depois do reescopo pelo `diretor` (`FLUXO.md` §3-ter), ou a decisão dele de cancelar ou decompor. Uma tarefa separada duplicaria `T-112`. `aceita` não trava o portão `BLOQUEIO_AINDA_ABERTO`, que só barra `aberta` (comentário de `despertar.js` perto da linha 658). **Não criar tarefa derivada enquanto `T-112` estiver viva.** Quem concluir a reentrega encerra esta OP.

Seis perguntas: (1) vivo pela leitura: a OP nomeia o `grep -nE` que falsifica; não reexecutei; (2) morte observável sobre três entregas nomeadas; (3) `errata-r4.js` existe na outbox de `T-112`; (4) sem duplicata: `OP-677` e `OP-656` são outros achados de `T-112`; (5) conserto nomeado (vocabulário de ausência mais largo no corpo da entrega); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
