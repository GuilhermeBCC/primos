---
id: T-224.como-regenerar
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-224
ator: agente-5
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# Como regenerar T-224

Ambiente: Windows 11, Node (o mesmo de T-223). Nada de rede, nada instalado, nada compilado.
Todos os comandos a partir de `research/tarefas/T-224/outbox/codigo/`.

## 1. Autoteste do ajustador exato

```bash
node ajuste.js </dev/null
```

`ajuste.js` e `t223.js` são cópias byte a byte dos congelados em
`bundle/arquivos/research/tarefas/T-223/outbox/codigo/` (sha256 `b0883776...` e `6b650408...`).
Saída esperada: `FECHA 4 21 14 -1 0 (esperado FECHA 4 21 14 -1 0)` e
`NAO FECHA (esperado NAO FECHA)`.

## 2. Experimento inteiro

```bash
node t224.js --t223 ../../bundle/arquivos/research/tarefas/T-223/outbox \
             --t222 ../../bundle/arquivos/research/tarefas/T-222/outbox \
             --saida ../tabelas </dev/null
```

Lê do bundle congelado: `contagens_t223.csv` e `gate_m3.csv` (T-223); `c4cpp_primos.csv`,
`c4cpp_compostos.csv` e `gate_contagens.csv` (T-222), só para conferir. Aborta antes de qualquer
ajuste se o ground truth (G1–G4, I1) ou a conferência de algum gerador (I2–I4) falhar.

| arquivo em `../tabelas/` | conteúdo |
|---|---|
| `geradores_t224.csv` | por primo: `p, u, T5, c3G, c4G, B2, b2, b3` |
| `gate_geradores_t224.csv` | por `q` composto: `c3G, c4G, T5, B2, b2, b3`, representações |
| `p0_posto_t224.csv` | por módulo e `d`: posto de `B_d` e `A_d`, acréscimo, colunas novas, dimensão do núcleo |
| `ajuste_t224.csv` | por `y` (`c4`, `c4_p>=101`, `controle_c3`, `controle_plantado`), módulo e `d`: parâmetros, equações, excesso, postos, veredito |
| `nulo_t224.csv` | por módulo e `d`: seeds que fecham no nulo 1 e no nulo 2 |
| `gate_formas_t224.csv` | gate das formas que fecharam |
| `saida-t224.txt` | saída integral |

Seeds: `mulberry32(s)`, nulo 1 `s = 1..20`; nulo 2 `s' = base + s` com base 1000 (G1), 2000 (G2),
3000 (G3), 4000 (conjunto, coluna `j` com seed `10·s' + j`).

Determinismo: a segunda execução, em diretório separado, produziu os seis CSV byte a byte iguais e
`saida-t224.txt` igual exceto a linha `[fim]` (tempo de parede).

## 3. Conferências por `awk` citadas em `resultado.md` §5

```bash
awk -F, 'NR>1 {t++; if ($7 == -4 - $3) k++} END {print k+0, t}' ../tabelas/geradores_t224.csv        # 120 120
awk -F, 'NR>1 {t++; if ($6 == -4 - $4) k++} END {print k+0, t}' ../tabelas/gate_geradores_t224.csv   # 0 170
```
