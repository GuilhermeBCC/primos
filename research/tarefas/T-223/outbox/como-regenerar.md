---
id: T-223.como-regenerar
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-223
ator: agente-1
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# Como regenerar T-223

Ambiente da execucao: Windows 11, Node v26.7.0 (`node --version`). Nada de rede, nada instalado,
nada compilado. Todos os comandos a partir de `research/tarefas/T-223/outbox/codigo/`.

## 1. Autoteste do ajustador exato

```bash
node ajuste.js </dev/null
```

`ajuste.js` e copia byte a byte de `T-222/outbox/codigo/ajuste.js` (sha256
`b0883776836507c8cd46c66887d67f6af1446202a9758f75d42275f1fb360177`, igual ao congelado no bundle).
Saida esperada: `FECHA 4 21 14 -1 0 (...)` e `NAO FECHA (esperado NAO FECHA)`.

## 2. Experimento inteiro

```bash
node t223.js --bundle ../../bundle/arquivos/research/tarefas/T-222/outbox --saida ../tabelas </dev/null
```

Le, do bundle congelado, `tabelas/c4cpp_primos.csv`, `tabelas/c4cpp_compostos.csv` e
`tabelas/gate_contagens.csv` de T-222 (so para conferir a recontagem propria e, nos `q` compostos
com `|S_q| > 260`, herdar `c3`, `c4`). Escreve em `../tabelas/`:

| arquivo | conteudo |
|---|---|
| `contagens_t223.csv` | por primo: `p, u, |S|, c3(Gamma), c4(Gamma), T5, M3` (recontagem propria) |
| `gate_m3.csv` | por `q` composto: `|S|, c3, c4, T5, M3`, se `c4` foi recontado, representacoes |
| `p0_posto.csv` | posto de `B_d` e `A_d` (com `M3`) antes do ajuste de `y`, dimensao do nucleo |
| `ajuste_t223.csv` | por `y` (c4, c4 com `p >= 101`, controle `c3`, controle plantado) e `d`: parametros, equacoes, excesso, postos, veredito |
| `nulo_t223.csv` | por `d`: seeds que fecham no nulo 1 (`c4` embaralhado) e no nulo 2 (`M3` embaralhado) |
| `gate_formas_t223.csv` | gate em `q` composto das formas que fecharam |
| `saida-t223.txt` | saida integral do programa |

Seeds dos nulos: `mulberry32(s)`, `s = 1..20` (nulo 1) e `s = 1001..1020` (nulo 2).
O programa aborta antes de qualquer ajuste se a recontagem divergir de T-222 ou se uma
conferencia interna de `a_x`/`M3` falhar.
