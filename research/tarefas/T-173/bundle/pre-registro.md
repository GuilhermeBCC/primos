---
id: T-173-pre-registro
tipo_documento: operacao.pre_registro
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-173
ator: agente-2
papel: agente-cientifico
criado_em: 2026-09-08
---

# T-173 — pré-registro (etapa 0, dentro de `montando_contexto`)

## Onde o critério estava congelado antes de qualquer medição minha

O critério de morte desta tarefa **não foi escrito por mim**. Ele está no frontmatter de
`research/tarefas/T-173/tarefa.md`, com `criado_em: 2026-09-08T00:34:03.264Z`, e os cinco
gatilhos são o critério pré-registrado. Meu primeiro comando nesta sessão foi às
`2026-09-08 09:36:32` (saída de `date` no mesmo comando da transição
`criada -> contexto_pendente`). O critério antecede a primeira medição em ~9 h e não pode ter
sido ajustado ao resultado.

**Declaração honesta de sequência:** este arquivo foi *escrito* depois de eu já ter rodado a
conferência do sha256, o portão de propriedade e o censo — todos ainda dentro de
`montando_contexto`. O que o rito protege (critério não escolhido depois de ver o resultado)
está protegido pelo parágrafo acima; o que ele não protege neste caso é a ordem de redação
deste arquivo, e eu registro isso em vez de retrodatar.

## Hipótese

Se a citação `auditoria_r_crivo.cpp` em `C-043` virou ponteiro vazio no mesmo commit que
publicou o placar *"citações que viram ponteiro vazio: 1 (um .exe)"*, então o defeito não é
um arquivo azarado, e sim **furo no método de checagem de citações daquele commit** — porque
o método conferia caminhos declarados no manifesto de propriedade, e o `REGISTRY` cita
artefatos por **basename**, fora do manifesto. Nesse caso outras citações de linhas de claim
sustentadas terão quebrado no mesmo commit e não terão sido contadas.

## Predição

Ao censar as citações de arquivo nas linhas de claim sustentadas de
`fontes-legadas/brain/REGISTRY.md` e classificar cada uma em
`{presente, ausente_recuperavel_do_git, ausente_irrecuperavel}`, espera-se:

- P1 — `auditoria_r_crivo.cpp` aparece sob `C-043` como `ausente_recuperavel_do_git`
  (controle positivo; se não aparecer, o instrumento está medindo outra coisa);
- P2 — o número de citações ausentes é **muito maior que 1**;
- P3 — parte relevante das ausentes é recuperável de `329f324e~1`, e não irrecuperável.

## Critério de sucesso

Apoiada se P1 valer e se o número de citações ausentes atribuíveis a `329f324e` for ≥ 2 por
comando reprodutível (basta 2 para desmentir o placar "1").

## Critério de morte

Os **cinco gatilhos** do `criterio_de_morte` de `tarefa.md`, verbatim, sem alteração. Em
resumo operacional: (1) sha256 diferente de `62982adb…`; (2) portão com qualquer erro ou
qualquer aviso; (3) censo sem os três campos por citação ou com veredito fora do vocabulário
fechado; (4) censo que não reencontra o controle positivo; (5) erro ou aviso novo em
`validar.js` além da base medida por mim no início e no fim.

## Rigor pretendido

R2 — medição direta, reprodutível por comando, sobre uma população declarada
(`fontes-legadas/brain/REGISTRY.md` em `HEAD` no dia da execução). Não é R3: o censo depende
de uma **regra de resolução de citação** (ver `censo.md`, seção "o que este número não é"),
e citações por basename admitem colisão em princípio.

## Regra de resolução declarada antes de medir

- `presente` — existe hoje na árvore de trabalho (`find . -type f`, excluindo `./.git/*` e
  `./.claude/*`) um caminho que casa a citação: por sufixo de caminho quando a citação traz
  `/`, por basename quando não traz;
- `ausente_recuperavel_do_git` — não casa na árvore, mas casa um caminho no histórico
  (`git log --all --name-status`), e `git cat-file -e <rev>:<caminho>` confirma que o
  conteúdo é obtenível;
- `ausente_irrecuperavel` — não casa na árvore nem no histórico.

## Limite declarado antes de medir

Esta tarefa **não** rejulga `C-043`, **não** move status de claim nenhum, **não** escreve em
`fontes-legadas/`, `research/migracao/` ou `research/linhagens/`, e **não** contesta o
encerramento de `OP-018`. Ela entrega o pedido e para.
