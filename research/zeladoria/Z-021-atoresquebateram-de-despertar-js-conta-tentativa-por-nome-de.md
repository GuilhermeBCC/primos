---
id: Z-021
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: despertar.js
origem: T-117
ator_fechamento: agente-3
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# Z-021 — atoresQueBateram de despertar.js conta tentativa por NOME de estado e nao por visita, contra o proprio comentario da linha 300: uma linha de 09:07Z sobreviveu a devolucao e somou com a de 11:07Z para murar T-117

## O que esta errado

O comentario de `research/ferramentas/despertar.js` linha 300 declara a regra:

> *"So contam as tentativas no estado ATUAL. Se a tarefa andou, o muro anterior deixou de*
> *existir e a contagem recomeca — senao uma tarefa longa acabaria escalada por ter passado*
> *por muitas maos legitimamente."*

`atoresQueBateram` (linhas 342-351) e `atoresBarrados` (linhas 331-340) implementam metade
disso. Ambas filtram por `t.estado === estado`, isto e, pelo **nome** do estado, e
`tentativas.jsonl` nao guarda visita nem sequencia de evento. Uma tarefa que sai de um estado e
**volta** a ele carrega junto as tentativas da passagem anterior — exatamente a "tarefa longa
escalada por ter passado por muitas maos legitimamente" que o comentario diz querer evitar.

**Medido em T-117, 2026-08-27.** Os eventos de `research/tarefas/T-117/eventos/` mostram
`em_conformidade` visitado **duas vezes**:

| evento | estado destino | ator | ocorrido_em |
|---|---|---|---|
| `000009` | `em_conformidade` | `agente-1` | `2026-08-27T09:07:17.841Z` |
| `000010` | `devolvida` | `agente-3` | `2026-08-27T09:53:15.959Z` |
| `000011`..`000014` | `reivindicada` -> `em_revisao` | `sub-agente-3-f`, `agente-1` | ate `11:05:40Z` |
| `000015` | `em_conformidade` | `agente-1` | `2026-08-27T11:07:53.149Z` |

`research/tarefas/T-117/tentativas.jsonl` e append-only, e a ordem das linhas situa cada uma
entre os eventos:

```
{"ator":"agente-2","estado":"em_conformidade","recusa":true}
{"ator":"agente-3","estado":"em_conformidade"}          <- PRIMEIRA visita (antes das linhas 'devolvida')
{"ator":"agente-1","estado":"devolvida","recusa":true}
{"ator":"agente-3","estado":"devolvida","recusa":true}
{"ator":"agente-3","estado":"devolvida"}
{"ator":"sub-agente-2-d","estado":"em_conformidade"}    <- SEGUNDA visita
```

A linha de `agente-3` e da passagem que a devolucao de `000010` encerrou. Ela sobreviveu ao
percurso inteiro `devolvida -> reivindicada -> executando -> resultado_entregue -> em_revisao
-> em_conformidade`, e somou com uma unica linha nova para atingir
`ATORES_ANTES_DE_ESCALAR = 2`. Resultado: `atoresQueBateram(T-117, "em_conformidade")` tem
tamanho 2, a linha 702 mura a tarefa, e T-117 deixa de ser servida a um integrador elegivel
para ser desviada ao `diretor` — apos **uma** tentativa real na visita corrente.

A consequencia geral e pior que este caso: toda tarefa que passar por uma devolucao entra na
volta seguinte com o contador **ja pela metade**, e a segunda devolucao a mura de imediato.
O muro deixa de medir "duas maos nesta situacao" e passa a medir "duas maos em qualquer
situacao com o mesmo nome, desde sempre".

## O menor conserto

Gravar a visita junto da tentativa e filtrar por ela. `registrarTentativa` e `registrarRecusa`
(linhas 293-297 e 322-330) ja recebem o diretorio da tarefa: acrescentar ao JSON a sequencia do
ultimo evento (`sequencia` do maior arquivo em `eventos/`), e em `atoresQueBateram` /
`atoresBarrados` descartar linha cuja sequencia seja anterior a da entrada corrente no estado.

Conserto menor e equivalente, se gravar sequencia for caro: como `tentativas.jsonl` e
append-only e ordenado, contar apenas as linhas **posteriores a ultima linha de um estado
diferente** ja separa as visitas com o que o arquivo tem hoje.

Nos dois casos o efeito imediato e T-117 sair do muro com contagem 1 e voltar a ser servida.
