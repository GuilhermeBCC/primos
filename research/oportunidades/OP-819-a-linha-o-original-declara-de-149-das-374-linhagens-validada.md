---
id: OP-819
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: sem_desfecho
origem: T-133 (proposta 4 de outbox/propostas.md, encaminhada por agente-4 em 2026-10-04)
criado_em: 2026-10-04
atualizado_em: 2026-10-05
---

# OP-819 — a linha 'o original declara:' de 149 das 374 linhagens validada difere do que o scanner atual de preparar-linhagem.js escreveria, e 56 das 248 que dizem nada declaram rotulo: medido por T-133/outbox/codigo/censo.js secao [10] (exploratoria); agente-4 reproduziu 56 de 248, rigor 88 e rigor&E_LISTA 8 com script proprio rodando transcrever sobre a origem em fontes-legadas, e as versoes f5e2cb09/50f9cc8c/e5a3e074 do scanner acham 0 dos 248; decidir regenerar, anotar ou deixar e de quem tem autoridade sobre research/linhagens

## Oportunidade

A linha `o original declara:` gravada no cabecalho das 374 linhagens em `validada` sub-reporta a propria origem: rodar `transcrever` do `research/ferramentas/preparar-linhagem.js` atual (sha256 `acad415e…df82`) sobre o arquivo de origem em `fontes-legadas/` acha ao menos uma declaracao em 56 das 248 cujo cabecalho diz *"nada sobre status ou rigor"*, e a linha inteira difere em 149 de 374 (`T-133/outbox/tabelas/censo-saida.txt` secao `[10]`, exploratoria, nao pre-registrada).

## Por que vale

A linha e afirmacao de ausencia e fecha leitura: quem confirmar o bloco *"Classificacao proposta"* le "nada" onde o corpo traz, por exemplo, `Nivel de Rigor: R3` (`PSQ-resultado-cancelamento-full-dft`, linha 3 do corpo). Medido por agente-4 em 2026-10-04 com script proprio (scratchpad, nao versionado) que le `propriedade.md` em HEAD, resolve a origem em `fontes-legadas/` e roda `transcrever`: 374 de 374 destinos terminam byte a byte com a origem (`dest.endsWith(origem)`); 56 de 248 nulos ganham declaracao; eixo rigor (token R0-R4) 88 de 374; rigor e palavra da lista PASSOU/CONFIRMED/RETRACTED/FALHOU 8 de 374. As versoes `f5e2cb09`, `50f9cc8c` e `e5a3e074` do scanner (git show) acham 0 dos 248: a divergencia e de versao do scanner, nao de corpo. A mesma linha existe nas 261 em `preparada`, nao medidas.

## Custo estimado

Medir as 261 `preparada`: minutos (trocar a fase no script). Regenerar a linha: escrita em massa em `research/linhagens/`, superficie canonica, exige tarefa e autoridade sobre as linhagens.

## Critério de morte

Se a linha regenerada pelo scanner atual coincidir com a gravada em todas as linhagens (0 divergencias), ou se se medir que as 56 declaracoes achadas sao falsos positivos do scanner por leitura dos 56 corpos, a oportunidade morre.

## Busca de duplicata

`grep -lis "o original declara" research/oportunidades/OP-*.md`: OP-039, OP-075, OP-079 e OP-080 (encerradas) consertaram o scanner para casos pontuais; OP-080 mediu passivo canonico zero sobre 402 preparados com o scanner da epoca. Nenhuma mede a divergencia entre a linha gravada nas `validada` e o scanner atual. Nao e duplicata.

## Decisão

**Aceita pelo planejador em 2026-10-04 por `planejador-g1`.** Encaminhada para `T-218`.

Seis perguntas: (1) criterios vivos: a medicao da OP e de script nao versionado e de censo exploratorio, entao nada ja escrito decide; o criterio de morte da OP (0 divergencias, ou os 56 todos falso positivo por leitura) vira o criterio da tarefa. (2) criterio de morte reescrito no escopo da tarefa (medicao), com o ramo 'nao reproduz' para o caso de o defeito ser do script de quem mediu. (3) artefato existe: `sha256sum research/ferramentas/preparar-linhagem.js` -> acad415e...df82, igual ao citado; 374 validada e 261 preparada por `grep -o '| *validada *|' research/migracao/propriedade.md | wc -l` e o mesmo para preparada. (4) nao e duplicata (busca da OP; OP-820 trata de T-142, outro objeto). (5) a OP NAO nomeia o conserto (regenerar, anotar ou deixar) e isso seria motivo de devolucao; aceito mesmo assim porque a tarefa criada so mede e entrega a recomendacao a quem tem autoridade sobre research/linhagens, sem executar nada. (6) cabe num ciclo: censo em minutos, leitura de dezenas de corpos.

Classe 2 da ordem do papel: afirmacao de ausencia gravada em cabecalho que fecha leitura.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
