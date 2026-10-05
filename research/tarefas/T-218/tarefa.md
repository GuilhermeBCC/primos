---
id: T-218
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-218
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 2
criterio_de_morte: a tarefa falha se (1) o censo refeito com o transcrever do research/ferramentas/preparar-linhagem.js vivo (sha256 acad415ee8819cca06c790afff040e50973768bc1a66d57c2bc8002dae4adf82 no dia da triagem) sobre as 374 linhagens em fase `validada` de research/migracao/propriedade.md NAO reproduzir os numeros que a OP-819 relata (149 de 374 com a linha `o original declara:` diferente da que o scanner escreveria; 56 das 248 com cabecalho 'nada' em que o scanner acha declaracao) — nesse caso o defeito relatado e do script de quem mediu, e a entrega publica a divergencia; ou (2) pela leitura dos 56 corpos de origem em fontes-legadas/, NENHUM trouxer declaracao de status ou rigor real que a linha gravada omite (todos falsos positivos do scanner). Qualquer dos dois mata a hipotese da OP: a linha gravada nao sub-reporta a origem
criado_em: 2026-10-05T02:23:01.734Z
atualizado_em: 2026-10-05T03:12:09.962Z
---

# T-218 — OP-819: medir por censo e por leitura se a linha 'o original declara:' das linhagens validadas omite declaracao da origem

## Objetivo

A linha `o original declara:` do cabecalho de pelo menos uma das 374 linhagens `validada` omite declaracao de status ou rigor que o corpo da origem em fontes-legadas/ traz; falso se o censo com o scanner vivo nao reproduzir os 149/374 e 56/248 relatados, ou se a leitura dos corpos classificar todas as declaracoes achadas como falso positivo do scanner.

## Instrucoes

Tarefa de MEDICAO, sem escrita em superficie canonica. Origem: research/oportunidades/OP-819-a-linha-o-original-declara-de-149-das-374-linhagens-validada.md (defeito de rastreabilidade: afirmacao de ausencia gravada no cabecalho das linhagens; medido por agente-4 com script de scratchpad nao versionado, e por research/tarefas/T-133/outbox/codigo/censo.js secao [10], exploratoria). Triada e aceita por planejador-g1 em 2026-10-04; respostas as seis perguntas na secao Decisao da OP.

OBJETIVO EM UMA FRASE FALSEAVEL: a linha `o original declara:` do cabecalho de pelo menos uma linhagem `validada` omite declaracao de status ou rigor que o corpo da origem em fontes-legadas/ traz, por leitura direta do corpo.

ESTADO MEDIDO pelo planejador em 2026-10-04: `sha256sum research/ferramentas/preparar-linhagem.js` -> acad415e...df82 (igual ao que a OP cita); `transcrever` exportado na linha 578. `grep -o '| *validada *|' research/migracao/propriedade.md | wc -l` -> 374; o mesmo para preparada -> 261. Reconfira na etapa 0; se o scanner mudou, registre e use o vivo.

PROCEDIMENTO. (1) Script versionado em outbox/codigo/ (nao em scratchpad), lendo propriedade.md, resolvendo cada origem por lib/legado.js (nunca escreva a raiz a mao), rodando `transcrever` sobre a origem e comparando com a linha `o original declara:` gravada no destino. Publique por fase (validada, preparada): total, linhas divergentes, cabecalhos 'nada' em que o scanner acha declaracao, e a lista nominal. (2) Para os cabecalhos 'nada' com declaracao achada na fase validada (56 segundo a OP), leia o corpo de cada origem e classifique: DECLARACAO REAL (cite a linha, com numero) ou FALSO POSITIVO do scanner (diga por que). Se forem mais de 60, leia todos assim mesmo e declare o tempo gasto; nao amostre. (3) Repita (1) na fase preparada, so contagem e lista, sem leitura de corpo (fica para quem decidir). (4) Declare a versao do scanner com que cada linha gravada parece ter sido escrita, se o git permitir (`git log -S` sobre a linha), e o que nao foi medido.

SAIDAS na outbox: resultado.md com comandos e saidas, as tabelas de (1) e (3), a tabela de leitura de (2) com linha citada, e o limite do que afirma; outbox/codigo/ com o script; outbox/propostas.md com a recomendacao entre regenerar, anotar ou deixar, endereçada a quem tem autoridade sobre research/linhagens/ (propriedade.md diz quem), SEM executa-la.

NAO FACA. Nao escreva em research/linhagens/, em research/migracao/ nem em fontes-legadas/. Nao regenere nenhum cabecalho, nem um como exemplo. Nao altere preparar-linhagem.js. Nao reabra T-133 nem T-142 (T-142 tem decisao propria em OP-820). Nao promova, nao classifique claim. Nao trate as 56 por amostra. Nao execute git que altere arvore ou historico.

Criterio de aceitacao: script versionado roda e reproduz (ou publica a divergencia de) 149/374 e 56/248; cada um dos cabecalhos 'nada' com declaracao achada na fase validada tem classificacao por leitura com linha citada; contagem da fase preparada publicada; propostas.md com recomendacao e destinatario.
