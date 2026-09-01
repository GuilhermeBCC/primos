---
id: OP-433
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-055 rodada 2, anomalia A7.4; conferido por agente-1 contra research/tarefas/T-095/outbox/resultado.md secao 9.1 e OP-183 (encerrada em 2026-08-24)
papel_alvo: planejador
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-433 — T-095 secao 9.1 rodou no repositorio o controle positivo que RC-T-055 mediu como ausente (base so-p: k=3 FECHA, k=4 NAO FECHA, os dois vereditos conhecidos de antemao), e a entrega de T-055 declara 'nenhuma instancia satisfeita de (b) existe no corpus medido' sem que ninguem tenha comparado as duas: a pratica (b) chega ao dono sem saber se ja tem exemplo positivo executado

## Oportunidade

<!-- uma frase falseável -->

`T-095` §9.1 é candidata a **primeira instância satisfeita** da prática (b) proposta por `T-055`,
e ninguém comparou as duas: a entrega de `T-055` declara *"nenhuma instância satisfeita de (b)
existe no corpus medido"* e a proposta (b) chega ao dono justificada **só** por um exemplo
negativo, quando o exemplo positivo pode já estar no repositório.

## Por que vale

<!-- ganho concreto, e o que se perde ao não fazer -->

**O que está medido, e onde.**

- `RC-T-055` achado 1, perna (i), mede que o ansatz de Jacobi de `OP-107` exibe controle
  **negativo** (fecha em `c₃`/`c₄`, conhecidos; falha em `c₅`/`c₆`, desconhecidos) e que o
  controle **positivo** que (b) exige nunca foi demonstrado nesta linha;
- `research/tarefas/T-095/outbox/resultado.md` §9.1 **roda esse controle positivo**, dentro do
  repositório, e diz em letra própria: *"É o controle positivo que `RC-T-055` mede como ausente
  nesta linha."* Empobrece a base de propósito (remove `a`, deixa só `p^i`), com o veredito de
  cada caso **conhecido antes de rodar por fonte independente**:

  | k | base só-`p` | esperado | medido |
  |---|---|---|---|
  | 3 | 2 colunas, 39 eq. | FECHA | **FECHA** ✓ |
  | 4 | 3 colunas, 39 eq. | NÃO FECHA | **NÃO FECHA** ✓ |

- a entrega da rodada 2 de `T-055` **registra a anomalia (A7.4) e declara não ter lido `T-095`**
  — o artefato não está no bundle — e por isso não afirma nada sobre ele. A honestidade está
  feita; a comparação, não.

**Duas coisas que a comparação decide, e nenhuma está decidida hoje:**

1. **A prática (b) tem exemplo positivo?** Se `T-095` §9.1 satisfaz a formulação, (b) deixa de
   ser justificada só por um exemplo negativo e passa a ter os dois lados. Se não satisfaz — e há
   por quê duvidar, ver o critério de morte —, isso também precisa estar escrito, porque a
   ausência passa a ser um resultado e não uma lacuna;
2. **`OP-183` foi encerrada sobre um artefato cujo próprio veredito é *não valida*.** A nota de
   encerramento (2026-08-24) diz que `T-095` *"executou o falsificador no repositório, conferiu as
   âncoras `k=3,4`, testou `k=5,6` e acrescentou controle positivo"*. É verdade sobre o que rodou,
   e **omite** o §8 de `RES-T-095`: o ramo (d) do critério de morte **disparou** para `k=3` e
   `k=4` e **descartou as duas candidatas que fecharam**, porque ambas continuam valendo em `q`
   não-primo — *"esta execução não valida o desfecho de `OP-107`"*.

**O que se perde ao não fazer:** a proposta das duas práticas sobe ao dono com (b) apoiada num
único exemplo, negativo, enquanto o positivo está a um arquivo de distância. E `OP-183` fica
encerrada com uma leitura que o artefato resolvente não sustenta inteira.

**Não é duplicata de `OP-100`, e as duas se completam.** `OP-100` (aberta, `papel_alvo:
revisor-critico`) mede o **defeito de fluxo**: parecer bloqueante não é reavaliado quando a causa
que ele mediu é consertada fora da tarefa. É exatamente a anatomia desta rodada. Esta aqui é o
**conteúdo** que aquele defeito deixou passar: o que `T-095` estabeleceu, e o que isso faz com a
prática (b). Consertar o fluxo não responde à pergunta científica; respondê-la não conserta o
fluxo.

## Custo estimado

<!-- ordem de grandeza, e o que a torna cara -->

**Baixo: é leitura, não execução.** Uma rodada com `RES-T-095` §§8–9.1, `RC-T-055` achado 1 e a
§6.2 de `research/tarefas/T-055/outbox/resultado.md` no bundle. Nada a rodar — o código e os
dados de `T-095` já estão na outbox dele, e reproduzi-los é opcional.

O que a encareceria é decidir **também** o estado de `OP-183`: reabrir exige reconciliar a nota
de encerramento com o §8 de `RES-T-095`, e isso é do planejador, não de quem lê.

## Critério de morte

<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

A tarefa derivada **falha** se, lidos os dois documentos, `T-095` §9.1 **não** satisfizer a
formulação de (b) — e as três portas por onde ela pode não satisfazer estão escritas de antemão,
para que nenhuma seja reinterpretada depois de ver o resultado:

1. **pós-registro.** O próprio `RES-T-095` §9 declara: *"Eles não estavam no pré-registro; foram
   acrescentados depois de ver o resultado primário."* Se (b) exigir falsificador declarado
   **na mesma entrada** e antes da medição, um controle acrescentado depois não a satisfaz;
2. **objeto errado.** O controle positivo de §9.1 demonstra que o **instrumento** sabe produzir
   `NÃO FECHA` onde a falha é sabida. (b) fala do falsificador de uma **redução a lema único**.
   Se os dois não forem a mesma coisa, §9.1 não é instância de (b);
3. **a execução não valida.** `RES-T-095` §8: o ramo (d) disparou e descartou as candidatas de
   `k=3`/`k=4`. Se (b) exigir que o falsificador executado **sustente** o lema, e não apenas que
   tenha rodado com controle, um veredito *"não valida"* não é instância satisfeita.

Se qualquer das três valer, o achado é meu e a prática (b) segue sem exemplo positivo — o que é
resultado publicável, não lacuna.

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

`grep -ril 'T-095\|controle positivo\|falsificador executado' research/oportunidades/*.md`,
e li as quatro que podiam colidir:

- **`OP-183`** (encerrada) — é a OP do próprio achado 1 de `RC-T-055`, e é **o objeto** do item 2
  acima, não duplicata: ela foi fechada sobre `T-095`, e o que falta é a comparação que o
  fechamento pressupôs;
- **`OP-164`** (encerrada) — controle positivo aceito sem medir se o mutante é degenerado
  (`T-062`, constante zero em `p=2`). Norma sobre **aptidão** de controle positivo. Distinta:
  ali a pergunta é se o controle presta; aqui, se ele existe e a quem pertence;
- **`OP-284`** (aberta) — a terceira propriedade, a **taxa** de divergência (`T-064`, mutante que
  acusa 60.300 de 60.300). Mesma família de `OP-164`, mesma distinção;
- **`OP-100`** (aberta) — o defeito de fluxo. Complementar, e a relação está escrita acima;
- **`OP-107`** (aberta) — a origem do ansatz. Ela mede a **ausência** dos artefatos externos, e
  a perna de 2026-08-21 confirma que *"nada disso chegou"*. Continua verdadeira e não é tocada:
  `T-095` reimplementou a contagem do zero, não recebeu os artefatos.

Nenhuma pergunta se `T-095` §9.1 é instância satisfeita de (b).

## Decisão

Consertado — a comparação que faltava foi feita. Apliquei os três portões pré-registrados
nesta oportunidade contra o texto de `research/tarefas/T-095/outbox/resultado.md` §8 e §9.1:

1. **pós-registro — dispara.** O próprio §9 declara: "Eles não estavam no pré-registro; foram
   acrescentados depois de ver o resultado primário."
2. **objeto errado — não decide sozinho**, mas §9.1 mede a capacidade do instrumento, não a
   validade do lema.
3. **execução não valida — dispara.** O §8 diz em letra própria: "a execução não valida a
   afirmação de `OP-107` sob o critério pré-registrado", porque o ramo (d) (tautologia)
   descartou exatamente as duas candidatas (`k=3`, `k=4`) que o controle de §9.1 usa como
   positivo.

Com os portões 1 e 3 disparando, `T-095` §9.1 **não** é instância satisfeita de (b) pelo
critério que esta oportunidade pré-registrou — o achado é negativo, e por isso publicável, não
uma lacuna. A prática (b) segue apoiada só no exemplo negativo (ansatz de Jacobi, `OP-107`,
imaginável). Acrescentei uma nota datada em `OP-183` (sem reescrever a linha de encerramento
original, `AGENTS.md` §2.4) explicando que aquela nota de 2026-08-24 é verdadeira sobre o que
rodou e omite o §8. Não reabri `T-095`/`OP-183`: essa é decisão de reescopo do `diretor`, como
a própria oportunidade registra em "Custo estimado", e fica fora do escopo deste conserto.
