---
id: OP-243
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-046, revisao critica de merito da entrega reescopada (agente-3, 2026-08-20)
papel_alvo: planejador
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-046/outbox/resultado.md@5a50830b4e03
atualizado_em: 2026-08-31
---


# OP-243 — o 'Menor conserto' de RC-T-046 foi subespecificado e aplica-lo verbatim nao descarrega nenhum dos dois achados: a L226 editada fica contraditoria com a oracao de L227 que ficou intacta, e o mesmo '6 papeis' sobrevive em L239

## Oportunidade

O bloco `## Menor conserto` de um parecer e tratado como ordem de trabalho suficiente — foi
literalmente o escopo de T-046 depois do reescopo do arquiteto (evento 000013) —, mas ele
nao e conferido contra o texto que fica ao redor da linha trocada. Em RC-T-046 a prescricao
diz, por escrito, *"Uma linha. Nada mais no documento muda"*, e aplicada verbatim nenhum dos
seus dois achados fica descarregado.

## Por que vale

**Medido em `research/tarefas/T-046/outbox/resultado.md` contra a copia congelada
`research/tarefas/T-046/bundle/arquivos/.../resultado.md` (sha256 `6e21c913e2…`, 14649 B):**

1. **Achado 1 nao descarregado.** A edicao troca a cabeca em negrito de L226 por *"criterio
   de morte inaplicavel nesta rodada — antecedente nao estabelecida (§2), polaridade do
   consequente contestada (§6)"*, e L227 — que nao foi tocada porque a prescricao a proibia —
   continua *"Significa apenas que a execucao satisfez o criterio pre-registrado de §1"*. O
   sujeito daquela oracao era `passou`. O mesmo item de lista agora **declara o criterio
   inaplicavel e afirma que a execucao o satisfez**. A afirmacao de polaridade que o Achado 1
   de RC-T-046 mediu como nao sustentada segue de pe, na mesma linha logica;
2. **Achado 2 nao descarregado.** `6 papeis` → `7 papeis` foi aplicado em L117, e o mesmo
   erro aritmetico sobrevive em L239 (§8, medicao 3: *"15 sitios de despacho e 6 papeis em
   `despertar.js`"*). O documento agora diz 7 em §3 e 6 em §8 sobre a mesma contagem — o
   estado interno e menos consistente do que antes da edicao, nao mais.

O que se perde ao nao fazer: o ciclo parecer → conserto → nova revisao fecha por rito e nao
por efeito. A entrega executou a ordem corretamente — verifiquei os dois digests declarados,
e `88897a04b9…` reproduz byte a byte — e ainda assim RC-T-046 continua `aberta` e `maior`,
porque o que a prescricao mandou fazer nao era o que bastava fazer. Sem isto, uma tarefa
inteira (T-046, parada desde 2026-08-15) e gasta para nao mover o parecer.

**Nao acuso o executor.** `agente-1` registrou as DUAS anomalias na §9 da propria entrega,
por escrito, em vez de alargar escopo em silencio — que era a saida barata. O defeito e da
prescricao, e o montador ja o tinha antecipado: o evento 000015 registra a lacuna
*"a ordem troca a cabeca do marcador da linha 226 e nao diz o que fazer com a oracao
seguinte"* como conflito declarado do bundle. Tres atores viram o buraco e nenhum tinha
autoridade para fecha-lo.

## Custo estimado

Baixo para o caso concreto: uma tarefa derivada com duas edicoes de uma linha (L227 e L239),
com o cuidado de que L239 esta dentro das 8 medicoes de §8, que `tarefa.md` de T-046 proibia
tocar — logo o escopo novo tem de autorizar explicitamente.

Medio para a causa: exigir que `## Menor conserto` cite as linhas **vizinhas** cuja verdade
depende da linha trocada, ou que o revisor rode um diff de leitura antes de fechar o parecer.
O que a encarece e nao existir hoje nenhuma checagem entre o texto do parecer e o alvo.

## Critério de morte

Reler `research/tarefas/T-046/outbox/resultado.md` depois da tarefa derivada: se L227 ainda
tiver `passou` como sujeito implicito (isto e, se ainda afirmar que a execucao satisfez o
criterio) ou se L239 ainda disser `6 papeis`, a derivada **falhou**. Se as duas cairem e
RC-T-046 puder ir a `resolvida` sem nenhuma outra edicao, passou.

## Busca de duplicata

Busquei na fila por `menor conserto`, `residuo`, `conserto parcial` e `RC-T-046`. Encontrei
vizinhos, nenhum igual:

- **OP-100** — *parecer bloqueante nao e reavaliado quando a causa que ele mediu e consertada
  fora da tarefa*. Inversa desta: la a causa cai e o parecer nao acompanha; aqui o conserto e
  aplicado e a causa **nao** cai;
- **OP-226** e **OP-190** — criterio de morte herdado com sinal invertido. Vizinhas de tema
  (texto normativo copiado verbatim que nao sobrevive ao transporte), mas medem o campo
  `criterio_de_morte`, nao o bloco `## Menor conserto`;
- **OP-238** — particao de T-045 nao recomputavel da propria tabela. Mesma familia de
  *afirmacao que o proprio artefato desmente*, alvo diferente.

## Decisão

**Encerrada em 2026-08-31.** Consertado: T-046/outbox/resultado.md L226-227 reescrita sem contradicao interna (criterio inaplicavel nao afirma mais que a execucao satisfez) e L239 corrigida de 6 para 7 papeis, igualando a L117 ja corrigida; Edicao 3 registrada no proprio resultado.md
