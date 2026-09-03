---
id: Z-046
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/migrar.js
origem: manual
ator_fechamento: agente-2
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# Z-046 — promoteEntity devolve comparacao: null quando o portao 2 nao se aplica (toda entidade fora de ^C-[0-9]+$: STV-, IPR-, CCL-, MER-, ICG-) e engole falha de appendHistory em catch vazio, sem campo no retorno nem aviso em stderr

## O que esta errado

Dois silencios no retorno de `promoteEntity`, ambos de `RC-T-128` (achados 4 e 5, `menor`,
reverificados por `agente-1` em 2026-09-03):

1. `migrar.js:292` fecha o portao 2 atras de `if (/^C-[0-9]+$/.test(entityId))` e o retorno
   traz `comparacao: null` sem dizer que o portao nao se aplicou. `propriedade.md` tem 70
   linhas `C-`, 13 `R-` e dezenas fora dos dois (`STV-`, `IPR-`, `CCL-`, `MER-`, `ICG-`):
   todas passam sem comparacao, e `null` nao distingue "comparou e nao havia issue" de
   "nem chegou a comparar";
2. `migrar.js:333-336` fecha o `appendHistory` com `catch { }` vazio. **Nao** desfazer a
   promocao por historico ausente esta declarado e e defensavel; ser silencioso sobre isso
   nao e — `ok: true` volta identico, sem campo no retorno nem aviso em `stderr`.

## O menor conserto

1. devolver `comparacao: { aplicavel: false, motivo: "portao 2 vale so para C-NNN" }` no lugar
   de `null`;
2. `catch (e) { resultado.historico = { gravado: false, erro: e.message }; console.warn(...) }`.

Se os dois nao couberem num ato so, promova — mas eles tocam a mesma funcao e o mesmo retorno.
