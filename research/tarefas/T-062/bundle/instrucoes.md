---
id: bundle:1a819cf1-6130-4112-94ad-81e1546e9971:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:1a819cf1-6130-4112-94ad-81e1546e9971
---

# Instrucoes

Execute somente os dois consertos prescritos em `RC-T-062`, sem refazer a medicao central,
sem pesquisa nova e sem promover, rebaixar ou reclassificar claim ou parecer.

A outbox existente foi deliberadamente preservada e e o alvo da rodada. Leia e edite apenas
`outbox/resultado.md` e `outbox/verificacao-kummer.py`; `outbox/propostas.md` permanece
permitida apenas para preservar a entrega anterior e nao deve ser ampliada nesta rodada.

1. Rode `grep -c perf_counter outbox/verificacao-kummer.py`. Se o resultado for maior que
   zero, registre que a medicao do integrador nao se reproduziu e nao refaca o item. Se for
   zero, escolha uma das duas saidas completas do parecer: (a) instrumentar de verdade
   `compara(val_p)` com `time.perf_counter()`, imprimir a etiqueta e republicar o valor medido;
   ou (b) remover a frase de tempo de `resultado.md` e a clausula derivada em
   `research/tarefas/T-064/tarefa.md`. Diga qual escolheu e por que. Nao deixe meia correcao.
2. Em `etapa_digests()`, extraia e normalize o bloco `val_p` do proprio `__file__`, compare
   seu digest com o do script 12 e aborte se diferirem. O valor esperado e
   `c57ae019a81ab0326bf8`. A entrega deve exibir o digest produzido.

Se escolher instrumentar, ha exatamente uma execucao autorizada de
`python outbox/verificacao-kummer.py`, apenas para obter o tempo real e o digest novo. Nenhuma
outra execucao cientifica esta autorizada. Os seis scripts congelados sao dependencias do
artefato existente, nao convite para pesquisa. A raiz autoritativa atual e `legacy/`; portanto
o localizador do artefato deve apontar para `bundle/arquivos/legacy/...` para essa unica
execucao, sem alterar o algoritmo.

Mostre no resultado o antes e depois da frase de tempo em `resultado.md`, o antes e depois da
clausula correspondente de `T-064/tarefa.md`, a escolha e o motivo, e o digest de `val_p`.
Mesmo na opcao de instrumentar, registre que `T-064` foi conferida e permaneceu coerente com
o novo numero. Nao altere a tese, os 60.903 pares, as 0 divergencias, a severidade ou o estado
de `RC-T-062`.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
