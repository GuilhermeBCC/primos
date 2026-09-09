---
id: research.protocolo.escalada-ao-dono.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-09-09
---

# Protocolo de escalada ao dono

`DEC-004` decidiu: o dono é **fonte** e **veto**, não gate. Mas a decisão não dizia, caso
a caso, o que continua sendo dele — e na dúvida os agentes escalavam. Escalar por dúvida
recria a dependência que `DEC-004` revogou: no dia em que este protocolo foi escrito, a
fila exibia 18 oportunidades rotuladas *"aguardando decisão do dono"* e ~15 tarefas de
migração exigiam "decisão do dono" sem nenhuma norma que sustentasse a exigência.

## 1. O que é do dono, e a lista é fechada

1. **Mudar norma** — `AGENTS.md`, `README.md`, as decisões `DEC-*`, os papéis
   (`research/governanca/papeis/`), os protocolos (`research/governanca/protocolos/`) e os
   demais documentos de `research/governanca/`. É o que `PAPEIS.md` §7 chama de
   *governança protegida*, e o escopo era o de `DEC-004` §5 — *mudar norma continua
   exclusivo*, sem qualificação. Nenhum papel do fluxo edita norma, nem a que descreve o
   próprio papel;

   > **ESTE ITEM CAIU EM 2026-09-08 (`DEC-009` §4), e o parágrafo acima fica literal de
   > propósito: é o que ele dizia, e apagá-lo apagaria o que foi derrubado — a catraca de
   > `T-176` ancora esse texto pela mesma razão.** Leia o parágrafo acima como registro, não
   > como regra. O que vale hoje: aquela superfície é **editável pelo fluxo, pelo papel
   > competente, com o mesmo rito de qualquer entrega** — tarefa com critério de morte,
   > parecer de mérito do `revisor-critico`, conformidade do `revisor-integrador`, registro no
   > `.log.md` do arquivo que mudou. A frase *"nenhum papel do fluxo edita norma"* **não vale
   > mais**. `DEC-004` §5 não perdeu uma linha; a derrubada é inferência registrada e é
   > **reversível pelo dono a qualquer momento e sem justificar**.
   >
   > **O número 1 fica ocupado, e os itens 2 a 5 não são renumerados**: `DEC-009` §10 mede a
   > falha grave pelos rótulos *"itens 3, 4 ou 5 da lista fechada"*, e renumerar apagaria a
   > medida sem remover nada. Os itens 2 a 5 abaixo **sobrevivem** (`DEC-009` §6).
   >
   > **Editável não é livre, e a diferença tem cobrança.** `DEC-010` decidiu que o quórum
   > escala com o nível da norma, e `T-176` entregou o esquema: este arquivo é **nível 3**,
   > que pede três linhagens independentes e a catraca de `research/ferramentas/catraca-normativa.js`,
   > cobrada por `validar.js` — *acrescentar* passa, *remover ou enfraquecer* reprova. Medido
   > às `12:21:58Z` de 2026-09-09 UTC: `T-176` está `resultado_entregue`, **não `concluida`**,
   > e `OP-681` está `em_tarefa` — o mecanismo existe em código e já reprova, mas ainda não
   > passou por parecer de mérito e conformidade. Até passar, trate o esquema como entrega em
   > revisão e a catraca como o piso.
   >
   > **Nada disto autoriza afrouxar a barra.** Enfraquecer qualquer das quatro condições de
   > `AGENTS.md` §2.5, remover os itens 3, 4 ou 5 desta lista, ou apagar a `DEC-009` §5 é a
   > falha que `DEC-009` §10 manda **reverter como primeira providência**;
2. **Escrever em `legacy/`** — o santuário com hashes registrados e entidades
   certificadas (`DEC-004` §4);
3. **Originalidade final e publicação** — só decisão humana autorizada registra
   `originalidade_aprovada`;
4. **Intenção irreconstruível** — a decisão depende de saber o que o autor quis, e nenhum
   artefato registra isso. Precedente: `DEC-002`, os dez arquivos de
   `propostas_arquivadas` sem nota de rejeição;
5. **Veto e reversão** — por iniciativa dele, a qualquer momento, sem justificar. Nunca
   são esperados.

## 2. Todo o resto se decide, e se registra

Fora da lista do §1, quem decide é o **papel competente**, com critério declarado e motivo
no histórico ou na oportunidade — o registro é o que permite ao dono reverter depois, e é
por isso que decidir sem registrar é a única forma errada de decidir.

| decisão | quem decide |
|---|---|
| destino de oportunidade (`aceita`/`recusada`) | `planejador` |
| classificação de documento migrando para `research/` | revisor da tarefa, pela taxonomia |
| severidade e mérito de entrega | `revisor-critico` |
| conformidade e integração | `revisor-integrador` |
| prioridade e criação de tarefa | `planejador` |

*"Aguardando o dono" não é estado.* Nada espera por ele (`DEC-004`). Na dúvida entre
decidir e escalar: **decida, registre o critério** — o veto existe exatamente para cobrir
o erro que essa autonomia pode cometer.

## 3. O texto herdado das tarefas de migração

Tarefas antigas carregam o texto padrão *"não avançar para `migrada`: exige classificação
canônica por revisor e decisão do dono"*. Leia-o por este protocolo: a decisão só é do
dono se cair na lista do §1 — na prática, quando o avanço toca `legacy/` ou depende de
intenção irreconstruível. Fora disso, decide o papel competente, com registro. Tarefa é
projeção do fluxo de eventos e não se reescreve; esta reinterpretação vale sem editar as
tarefas.

## 4. A escalada que sobrar vira oportunidade

Canal de "pergunta ao dono" não existe. O que antes seria escalada vira `falhou` com
motivo escrito, mais oportunidade registrada pelo protocolo
[[research/governanca/protocolos/oportunidades.md]] — é por esse canal, e no tempo dele,
que o dono revê, reverte ou veta.
