---
id: OP-109
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-043 (agente-1, montador-contexto)
papel_alvo: revisor-critico
criado_em: 2026-08-16
medido_em:
  - research/evidencias/externas/MED-C108-razao-ate-1e6.md@354f2cfda811
  - research/evidencias/externas/ZETA23-anthropic-dois-tercos-linha-critica.md@ca03003e1cab
  - research/tarefas/T-033/outbox/resultado.md@bd8c7c80886d
  - research/tarefas/T-043/bundle/arquivos/obsidian/brain/REGISTRY.md@c995471b7f6a
  - research/tarefas/T-043/bundle/arquivos/obsidian/labs/curvas_elipticas_schoof/codigo/verify_r09_wall_shuffle.js@d98832fde6b5
  - research/tarefas/T-043/bundle/arquivos/research/evidencias/externas/MED-C108-razao-ate-1e6.md@354f2cfda811
atualizado_em: 2026-08-30
---

# OP-109 — MED-C108 troca a celula de Evidencia de um claim confirmado com 9 escalas medidas em 794 s, e o programa que as produziu nao esta no repositorio: a verificacao tem de reimplementar o metodo a partir de prosa

## Oportunidade

Um documento de medição em `research/evidencias/externas/` pode trocar a célula de Evidência
de um claim **confirmado** no `REGISTRY` sem carregar o programa que produziu os números, e
nenhuma porta compara as duas coisas: a verificação adversarial que vem depois tem de
reimplementar o método a partir da descrição em prosa, e passa a medir a reimplementação do
verificador, não o que o autor rodou.

## Por que vale

**O medido, montando `T-043` (2026-08-16).**

`research/evidencias/externas/MED-C108-razao-ate-1e6.md` publica 9 escalas de
`E(X) = Σ_{p≤X} a_p²/p` até `X = 10⁶` (78.495 primos, **794 segundos** declarados), e com
elas o autor trocou a célula de Evidência de `C-108` no `REGISTRY.md` — claim marcado
confirmado na linha 21 do próprio arquivo. O método está descrito em prosa, em duas frases:

> contagem de pontos por símbolo de Legendre sobre `y² = x³ + 7` (secp256k1, CM `d = −3`),
> idêntico ao de `verify_r09_wall_shuffle.js`, com **uma** troca: o símbolo sai de tabela de
> resíduos quadráticos montada em `O(p)` por primo, em vez de exponenciação modular

Varredura por `MED-C108` e `razao-ate-1e6` em todo o repositório: **3 arquivos** — o próprio
documento, seu `.log.md` e `OP-031`. Nenhum é programa, e nenhum aponta para um.

A pasta inteira segue o padrão. Blocos de código em cada `.md` não-log de
`research/evidencias/externas/`:

| documento | linhas | blocos de código |
|---|--:|--:|
| `MED-C108-razao-ate-1e6.md` | 98 | **0** |
| `MED-C081-omega-exato-ate-1493.md` | 199 | **0** |
| `AUD-ZETA23-impacto-nos-claims.md` | 256 | 0 |
| `AUD-REGISTRY-79-artefatos.md` | 196 | 0 |
| `ZETA23-anthropic-dois-tercos-linha-critica.md` | 171 | 1 (uma fórmula, não código) |

**E o campo que poderia ancorar uma regra não alcança o caso.** `MED-C081` declara
`tipo_enunciado: medicao` e `modo_sustentacao: evidencia_computacional`; `MED-C108` **não
declara nenhum dos dois** — as entradas 2 e 3 do seu `.log.md` registram que o preflight os
acrescentou, e a entrada 4 trocou o tipo para `avaliacao.auditoria`, sob o qual eles não são
exigidos. Hoje o arquivo não os tem. Uma regra escrita sobre `modo_sustentacao` passaria ao
largo justamente do documento que motivou este registro.

**Que a prática oposta existe, e no mesmo assunto.** `research/tarefas/T-033/outbox/resultado.md`
fecha com *"Apêndice — programa da §3.3 e §3.4, para regeneração"* e reproduz o script
inteiro, justificando: *"Executado (...) a partir do diretório de scratchpad da sessão (fora
do repositório, por isso reproduzido aqui na íntegra)"*. `MED-C108` estende exatamente essa
medição e não repetiu o gesto.

**O que se perde ao não fazer.** `T-043` existe para verificar `MED-C108`, e a própria
`OP-031` manda *"atacar o método (a troca do símbolo de Legendre por tabela de resíduos)"*.
Sem o programa, o executor tem duas saídas e as duas são piores que ler o código: reimplementar
(e então medir a própria reimplementação — se der outro número, não se sabe qual dos dois
programas errou) ou conferir só a aritmética das tabelas publicadas (que não toca o método).
O eixo é o mesmo que já custou caro ao projeto pelo lado do claim — `OP-008`, `OP-010` e
`OP-105` são todas "o script citado não produz o número" —, e aqui aparece pelo lado da
**correção**: o documento que conserta o claim herda o defeito que ele veio consertar.

## Custo estimado

Baixo, e cai em dois pedaços independentes:

1. **pontual:** anexar a `MED-C108` o programa que gerou as 9 escalas, como apêndice verbatim
   ou como arquivo em `research/`, no formato que `T-033` já usa. Ordem de minutos para quem
   tem o script; se ele não existir mais, o custo vira reexecutar (794 s declarados);
2. **de padrão:** exigir, de documento com `modo_sustentacao: evidencia_computacional`, ou o
   programa embutido ou um caminho versionado que o contenha — e conferir isso no preflight,
   que é onde `MED-C108` já passou quatro vezes por outros campos obrigatórios (entradas 2, 3
   e 4 do seu `.log.md`).

O que a encarece: decidir o que conta como "o programa" quando a medição usa dado intermediário
grande, e se caminho para `obsidian/` satisfaz a regra — o legado é intocável, mas é onde vive
boa parte do código citado.

## Critério de morte

Varrer os documentos de `research/evidencias/` cujo corpo publica **tabela numérica
produzida por computação** — critério de corpo, e não de campo, porque `MED-C108` não declara
`modo_sustentacao` — e medir quantos **não** trazem programa embutido nem caminho para um
arquivo executável existente no repositório. **Se só `MED-C108` faltar**, o caso é ocorrência
única, a regra de padrão é peso morto, e sobra o conserto pontual do item 1 — esta
oportunidade morre como defeito de padrão.

Falha também se o programa de `MED-C108` for encontrado em algum lugar do repositório que a
varredura por `MED-C108` e `razao-ate-1e6` não alcançou: nesse caso o que falta é o ponteiro,
não o artefato, e a medição aqui está errada sobre o que mediu.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `programa`, `reprodu`, `script`, `MED-C108` e
`evidencia_computacional`, e lidos os títulos das 109 oportunidades da fila.

- **`OP-008`, `OP-010`, `OP-105`** — as três mais próximas, e o eixo é o **espelho** deste:
  lá o **claim** cita script que não alcança a escala (`OP-008`), que refuta o próprio claim
  (`OP-010`), ou que não computa o valor (`OP-105`). Todas tratam de script **citado e
  errado**; esta trata de script **ausente**, no documento que corrige o claim. Consertar
  qualquer uma das três não faz aparecer o programa de `MED-C108`;
- **`OP-031`** — é a origem de `T-043` e o adendo do arquiteto nela declara o passo por cima
  do fluxo (executou, mediu e escreveu sozinho). Declara o **ator**; não declara nem conserta
  a ausência do **artefato**;
- **`OP-026`** — hashes do legado que certificam bytes que o git nunca armazenou. Vizinha em
  classe (`divergencia-nao-comparada`), objeto distinto: lá o arquivo existe e o hash não
  confere; aqui não há arquivo;
- **`OP-104`** — critério de morte de bundle contra o teto: mecânica de ferramenta, sem
  relação.

Nenhuma oportunidade aberta cobre "documento de medição sem o programa que a produziu". Nova.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
