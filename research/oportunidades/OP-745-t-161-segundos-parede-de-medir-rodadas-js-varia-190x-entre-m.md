---
id: OP-745
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: revisao-critica de T-161 (RC-T-161), rodadas-antes.json e rodadas-depois.json
papel_alvo: agente-cientifico
criado_em: 2026-09-15
atualizado_em: 2026-09-23
---

# OP-745 — T-161: segundos_parede de medir-rodadas.js varia ~190x entre motor vivo (0.099s/40) e motor freio (18.885s/40) sem o caveat de ruido de maquina (OP-440) que a propria entrega aplicou ao tempo da suite

## Oportunidade

`outbox/tabelas/rodadas-antes.json` (motor vivo) reporta `segundos_parede: 0.099` para 40
rodadas; `outbox/tabelas/rodadas-depois.json` (motor freio, mesmo `--n 40`, mesma máquina,
mesma sessão) reporta `18.885` — quase 190x mais lento. `outbox/resultado.md` reconhece e
descarta ruído de máquina para a diferença de tempo da SUÍTE (61,3s vs 130,3s, ~2,1x,
`OP-440`), mas não menciona nem aplica o mesmo caveat a essa diferença, ~90x maior em razão
proporcional, na tabela de 40 rodadas. Reproduzi de forma independente nesta revisão
(`node medir-rodadas.js --root <cópia> --n 10 --motor vivo`, numa cópia recém-extraída da
própria fila real) e medi `8,36s` para 10 rodadas — ordem de grandeza muito diferente tanto do
`0,099s/40` quanto do `18,885s/40` originais, na mesma ferramenta e mesmo tipo de fila,
confirmando que `segundos_parede` deste script é altamente volátil neste sistema de arquivos e
não deveria ser citado sem o mesmo caveat que a própria entrega já aplicou alhures.

## Por que vale

Não muda a conclusão de T-161 (o critério de morte não depende de tempo de parede), mas o
padrão "todo número cita sua fonte" (`AGENTS.md`) fica incompleto quando o mesmo tipo de
número aparece com caveat de ruído numa tabela e sem caveat noutra, na mesma entrega. Deixar
isso destampado convida quem ler `rodadas-depois.json` no futuro a interpretar 18,885s como
custo real do freio (uma regressão de performance de ~190x), quando a medição própria não
sustenta essa leitura.

## Custo estimado

Baixo — é revisão de prosa, não measurição nova: quem fechar isto acrescenta uma frase em
`outbox/resultado.md` de T-161 (ou nota equivalente) aplicando o mesmo caveat de `OP-440` à
tabela da seção "Corrida de 40 rodadas", ou demonstra com >=3 repetições que a diferença é
estável e não é ruído.

## Critério de morte

A tarefa derivada FALHA se, depois de resolvida, `segundos_parede` de `medir-rodadas.js`
continuar sendo citado em algum resultado.md futuro como evidência de custo/performance sem
declarar explicitamente que a métrica é ruidosa neste ambiente (variação já medida: `0,099s`,
`8,36s` e `18,885s` para N entre 10 e 40, mesma ferramenta, mesma fila, mesma classe de
máquina).

## Busca de duplicata

Busquei por `OP-440` (a oportunidade que já nomeia ruído de máquina compartilhada nesta
sessão) e por outras oportunidades citando `segundos_parede` ou `medir-rodadas.js`; não achei
nenhuma que já cubra especificamente a tabela de 40 rodadas do freio (a única existente,
`OP-440`, cobre o tempo da suíte de T-161, que a própria entrega já tratou).

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: a precaução já é norma, e o caso é de tarefa concluída.** `planejador.md` §5 já manda declarar máquina quiescente e desconfiar de tempo de parede entre sessões (`OP-440`, fator `4,4916x` medido). A variação de `segundos_parede` que esta OP mede é mais uma instância. `T-161` está `concluida`. A morte desta OP vigia citações futuras, e isso não é trabalho de tarefa: é leitura de revisor, que já tem a norma para cobrar.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
