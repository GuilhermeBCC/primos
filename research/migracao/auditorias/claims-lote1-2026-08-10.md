---
id: AUD-MIG-2026-08-10-005
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Auditoria — primeiro lote de claims da espinha

Primeira migração de claims do registro canônico. **23 de 24 preparados**; um bloqueado.
Diferente das linhagens, esta migração exige **atribuição** de classificação, não
transcrição — `prepare-claim` recusa-se a inventar `tipo_enunciado`, `rigor`,
`originalidade` e `modo_sustentacao`.

## 1. Papéis, e por que eles foram separados

O dono autorizou o arquiteto a atuar como revisor classificador. A classificação foi então
submetida a um **revisor-crítico independente**, com instrução de refutar, não de concordar.
Quem classifica não valida a própria classificação — é a segregação que
[[research/governanca/FLUXO.md]] §1 (antes `PAPEIS.md`, commit 348f3182) exige, aplicada a esta tarefa.

## 2. A régua de rigor, e por que não herdou o Artigo 42

O §42 reserva o registro a R3+, então seria possível preencher `rigor: R3` em tudo que está
`CONFIRMED`. **Isso foi recusado.** A norma foi violada ao menos uma vez — o `C-035` entrou
como R2, e foi essa violação que originou o §42. Herdar rigor de uma norma que sabidamente
falhou é fabricar procedência.

Régua aplicada: **R4** prova formal completa · **R3** 2+ escalas, 3+ configurações, método
independente ou 5+ pontos, com controles · **R2** sinal substancial em configuração única ou
N fino · **R1** exploratório · **R0** não se sustenta em escopo algum.

`originalidade_aprovada` **nunca** foi atribuída: exige decisão humana após busca de
precedência.

## 3. Resultado da revisão adversarial

| veredito | n |
|---|--:|
| mantidos | 20 |
| corrigidos | 3 |
| bloqueados | 1 |

**Correções aceitas, todas contra o classificador:**

- **`C-010`** rigor R3 → **R2**. O revisor mostrou que a justificativa (*"R3 pela massa de
  dados, ainda que numa única configuração"*) **contradizia a régua que o próprio
  classificador declarou**. 664K primos numa configuração é N grande, não reprodução;
- **`C-016`** rigor R3 → **R2**, e tipo `resultado_computacional` → `metodo`. Mesma
  estrutura de `C-010`, e o revisor apontou incoerência: estruturalmente idêntico ao
  `C-107`, que recebera `metodo`;
- **`C-078`** tipo `observacao` → `resultado_computacional`. O revisor argumentou que
  `resultado_computacional` **embute a limitação de escopo por definição** (*"conclusão
  limitada ao cálculo e domínio executados"*), que é exatamente o corretivo para um
  enunciado que diz "universais" com 5 primos.

## 4. O bloqueio: `C-020`

O achado mais grave, e foi contra o classificador.

`C-020` — *"Transição NP×CM: Lei Ressonador governa SAT→UNSAT"* — tem como evidência
declarada, na íntegra: **"3 frentes unificadas"**. Sem script, escala, contagem ou controle.

O classificador atribuiu `interpretacao`, R1. O revisor mostrou que o tipo está errado — é
hipótese mecanística falseável, logo `hipotese_experimental` — e que a combinação correta
**quebra o validador**:

```
hipotese_experimental + confirmado_no_escopo + R1
→ "hipotese confirmada no escopo exige R3 ou R4"
```

Regra conferida em `research/ferramentas/validar.js:126-130`, e o mapeamento
`CONFIRMED → confirmado_no_escopo` em `migrar.js:20`.

**O ponto que fez o bloqueio ser aceito:** escolher `interpretacao` tinha o efeito prático
de **contornar essa guarda**. O classificador não fez isso deliberadamente, mas o resultado
seria o mesmo — um claim sem evidência mensurável entrando na camada nova por uma porta que
existia para barrá-lo.

`C-020` fica **fora** desta migração. Registrado como `OP-007`. As saídas possíveis são do
dono: produzir evidência que sustente R3, rebaixar o estado epistêmico no registro legado,
ou justificar outro tipo — nenhuma delas é ato de migração.

## 5. Um erro do classificador, achado fora da revisão

Todos os artefatos produzidos nesta sessão foram datados **2026-08-05**. A data real é
**2026-08-10**: o classificador ancorou na última atividade do loop legado em vez do
relógio. O `prepare-claim`, que usa a data do sistema, expôs a divergência ao gravar
`2026-08-11` (UTC) enquanto tudo à volta dizia `05`.

Corrigido: 177 arquivos de front matter, 5 de prosa factual e 40 linhas de
`propriedade.md`. As 93 mudanças que produziram deriva receberam entrada de histórico com o
motivo real — o conserto que o protocolo manda, em vez de ajustar digest para silenciar o
alarme.

**Não corrigidos, e por quê:** os `id` das auditorias anteriores (`AUD-MIG-2026-08-05-001`
a `004`) e seus nomes de arquivo. `id` é imutável por schema; renomeá-los trocaria identidade
para consertar um rótulo. Ficam com a data errada no nome e a correta no corpo.

É o mesmo defeito que este trabalho vinha apontando no corpus alheio — `OP-002` e `OP-006`
são referências mortas por deriva de caminho; esta foi deriva de data. Registrar isso aqui é
o mínimo.

## 6. Estado

23 claims em `research/evidencias/brain/C-NNN/evidencia.md`, fase `preparada`, cada um com
`legado_claim_sha256`, `legado_evidencia_sha256` e `legado_registry_sha256` gravados.
`SRC-BRAIN-REGISTRY` continua em `legado` e **autoritativo**.

Faltam 49 dos 72 elegíveis. Os 7 bloqueados por `pendencias.md` continuam fora, mais o
`C-020`.

## 7. O que esta auditoria NÃO faz

Não promove claim, não altera o `REGISTRY`, não transfere autoridade e não reavalia mérito
científico. A classificação atribuída é **proposta em fase `preparada`**, sujeita à revisão
do dono antes de qualquer `validada`.
