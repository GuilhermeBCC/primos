---
id: OP-661
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: sem_desfecho
origem: T-124
papel_alvo: revisor-integrador
criado_em: 2026-09-07
atualizado_em: 2026-09-11
---

# OP-661 — research:preflight esta vermelho por C-020 (hipotese confirmada no escopo exige R3 ou R4) desde antes desta rodada, e toda entrega que passar por ele entrega com o portao ja falhando

## Oportunidade

`npm run research:preflight` falha em toda rodada, de todo papel, por causa alheia a rodada:
`research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4`,
mais dois avisos de digest fora do protocolo (`research/migracao/propriedade.md` e
`research/revisoes/RC-T-159-r3-a-soma-de-orcamento-da-secao-8-tem-seis-segundos-parede-e-so.md`).

## Por que vale

Reproduzido nesta revisao, em 2026-09-07: `npm run research:preflight` devolveu `[RESEARCH]
FALHOU (1 erro(s))` com exatamente essa linha, mais os dois avisos. Nenhum dos tres pertence a
`T-124`, que escreveu somente em `research/tarefas/T-124/outbox/`; o arquivo de `C-020` esta sem
modificacao na arvore, com ultimo commit em 2026-09-06 (`cbb821fd`), anterior a rodada.

O ganho concreto: o portao e o ultimo controle antes do encerramento de **toda** rodada. Vermelho
por causa alheia, ele para de distinguir *"a minha entrega quebrou algo"* de *"ja estava
quebrado"*, e o custo e pago por cada agente que encerrar daqui em diante, nao uma vez.

O que se perde ao nao fazer: o proximo executor tem duas saidas ruins — encerrar por cima de um
portao vermelho (e normalizar isso) ou gastar a rodada consertando artefato de outra frente, que
e o que `DESPERTAR.md` secao 6 proibe. E `C-020` afirmada em escopo que exige `R3`/`R4` e, alem do
ruido no portao, um passivo de merito parado no acervo.

## Custo estimado

O rebaixamento de rigor de `C-020` e pequeno em edicao e nao e ato deste papel. O que e caro e a
parte que evita a repeticao: separar, na saida do preflight, o que a rodada corrente tocou do que
ja estava vermelho na arvore — o que exige comparar contra o estado de base, nao so validar.

## Critério de morte

Se, ao rodar o preflight sobre a arvore limpa de cinco rodadas passadas escolhidas antes de
olhar o resultado, o conjunto de erros pre-existentes for **vazio** em todas as cinco, entao
`C-020` e incidente isolado e nao passivo cronico, a separacao entre erro herdado e erro da
rodada nao se paga, e a tarefa derivada **falha**.

## Busca de duplicata

Buscado por `grep -ril "C-020" research/oportunidades/`. **Ha sobreposicao declarada, e ela e
parcial:** `OP-007` (*C-020 confirmado no registro sem evidencia que sustente qualquer
classificacao valida*, estado `em_tarefa` desde 2026-08-11) e `OP-018` (*3 entidades com parecer
bloqueante aberto: C-020, C-043, C-097*, `em_tarefa`) ja cobrem o **merito** de `C-020` — e o fato
de continuarem `em_tarefa` com o portao ainda vermelho e parte do que este registro mede. O que
nenhuma das duas cobre e o **efeito no portao**: que o preflight vermelho por causa herdada deixa
de distinguir regressao da rodada de passivo antigo. Se a triagem julgar que esse recorte nao se
sustenta sozinho, encerrar como duplicata de `OP-007` e a saida correta.

## Decisão

**Aceita pelo planejador em 2026-09-08 por `arquiteto`.** Encaminhada para `T-175`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
