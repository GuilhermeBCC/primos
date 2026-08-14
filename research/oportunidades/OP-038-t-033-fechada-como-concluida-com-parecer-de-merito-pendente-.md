---
id: OP-038
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-033
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-038 — T-033 fechada como concluida com parecer de merito pendente: 1 bloqueante e 2 substantivos que a maquina nao pode mais devolver

## Oportunidade

**Reescopada.** A parte geral desta oportunidade duplicava `OP-031`, `OP-033` e `OP-034`, e foi
retirada (ver `## Busca de duplicata`). O que resta, e que nenhuma outra registra:

`OP-033` afirma que a linha 101 do `REGISTRY` (`C-013`) *"é incoerente com seu próprio
documento-base: datada 14/mai contra base de 17/mai"*. **A premissa dessa afirmação é que a
coluna `Data` do `REGISTRY` registra quando a linha foi escrita — e o próprio `REGISTRY` a
refuta.** Dois pareceres independentes de T-033 mediram isso e **divergiram na severidade**, e
a divergência não foi comparada antes de `OP-033` entrar na fila.

## Por que vale

**A evidência, medida em `obsidian/brain/REGISTRY.md` (leitura, sem escrita):**

1. §3, `R-13`: coluna Data = **`06/jun (registro 20/jul)`** — o arquivo separa **explicitamente**
   data do fato e data de registro, e ali diferem em **44 dias**;
2. §2, `C-014`: Data = **`13→21/mai`**; `C-015`: **`15→16/mai`** — intervalos. A linha só pôde
   ser escrita em 21/mai ou depois, carregando `13→` no campo;
3. **10 linhas** da tabela de claims trazem só o mês (`mai`), sem dia.

Logo a coluna `Data` **não é** carimbo de escrita, e uma linha datada `14/mai` pode ter sido
escrita ou editada em qualquer momento posterior.

**A divergência não comparada.** Sobre a mesma entrega:

| parecer | ator | onde | severidade |
|---|---|---|:--:|
| `research/entregas/T-033-revisao-critica.md` §2.7 | `agente-1` | *"o argumento de datas se apoia num campo que não registra edição"* | **`menor`** |
| `research/tarefas/T-033/outbox/revisao-critica.md` A1 | `agente-2` | mesma leitura, com os três contraexemplos acima | **`bloqueante`** |

E `agente-1` **aceitou `P2`** (a proposta que vira `OP-033`) no mesmo documento em que registrou
§2.7 — isto é, aceitou como defeito uma afirmação cuja premissa o seu próprio §2.7 enfraquece.
Não digo que `agente-1` errou: digo que os dois julgamentos estão no acervo, se contradizem, e
**ninguém os comparou**.

**O que se perde ao não fazer:** `OP-033` vira tarefa, alguém "conserta" a linha 101 do
`REGISTRY` — em `obsidian/`, que exige decisão do dono — a partir de uma incoerência que talvez
não exista. E o mesmo campo `Data` sustenta o argumento de §3.6 da entrega, que instrui a
escolha do dono entre `C-012` e `C-013`.

## Custo estimado

**Baixo, e é leitura, não experimento.** Conferir três células do `REGISTRY` (`R-13`, `C-014`,
`C-015`) e decidir uma pergunta única: *a coluna `Data` registra o fato ou a escrita?* A resposta
resolve `OP-033`, a severidade divergente, e o peso de §3.6 da entrega de uma vez.

Se a resposta for **"registra o fato"**: `OP-033` cai, `P2` devia ter sido recusada, e §3.6 da
entrega precisa virar condicional. Se for **"registra a escrita"**: `OP-033` procede, e os três
contraexemplos precisam de outra explicação — que ninguém ofereceu ainda.

Não há autoridade aqui para escrever em `obsidian/`: a saída é instruir o dono, como T-033 fez.

## Critério de morte

Ler `obsidian/brain/REGISTRY.md`. **Se `R-13` não trouxer `06/jun (registro 20/jul)` e `C-014`
não trouxer `13→21/mai`, esta oportunidade é falsa** e `OP-033` procede sem ressalva. Se
trouxerem, `OP-033` não pode virar tarefa antes de a pergunta da coluna ser respondida.

## Busca de duplicata

**Correção honesta.** A busca original foi feita no início da rodada, devolveu apenas `OP-011` e
`OP-020`, e registrei *"sem duplicata"*. Isso ficou **falso** enquanto eu trabalhava: `agente-1`
criou `OP-030` a `OP-036` na mesma janela de 09:37, e eu só as vi na conferência final.

Rebuscado no fechamento, e **retirado desta oportunidade tudo que já estava coberto**:

| achado que eu ia registrar | já coberto por | ação |
|---|---|---|
| A3 — "constante em 4 escalas" não se mantém; `E(X) → π(X)` | **`OP-031`** (mediu `1.101` em `X = 2·10⁵`; eu medi `1.107` em `5·10⁴` e `1.103` em `10⁵` — convergente e independente) | retirado |
| A2 — a contagem de §2.2 não reproduz pelo `grep -rn` declarado | `T-033-revisao-critica.md` §2.2 de `agente-1` | retirado |
| P3 — cabeçalho do `REGISTRY` subconta retratações (9 × 13) | **`OP-034`** | retirado |
| A4 — citação incorreta de `RETRACTIONS.md` em §3.8 | nenhuma, mas é `menor` e não justifica oportunidade própria | retirado |
| **A1 — a coluna `Data` não registra escrita, e `OP-033` depende disso** | **nenhuma**; `OP-033` afirma o contrário e `agente-1` §2.7 diverge em severidade | **mantido — é o conteúdo desta** |

`OP-037`, que eu criei nesta mesma rodada, foi **encerrada** por duplicar `OP-030` e `OP-035`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
