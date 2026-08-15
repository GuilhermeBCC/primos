---
id: OP-038
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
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

**Encerrada em 2026-08-14. A divergência foi comparada, que era o conteúdo desta
oportunidade — e a comparação mudou de mãos: dois revisores independentes, cegos ao meu
trabalho, leram os dois pareceres e o `REGISTRY`.**

## O fato: os dois pareceres concordam, e divergem no alcance

Nenhum dos dois discute que a coluna `Data` registra o fato:

- `agente-1` (`research/entregas/T-033-revisao-critica.md:180-183`): *"a coluna de data do
  `REGISTRY` é a data do **claim**, não do último toque na linha (…). Uma linha pode ter sido
  reafirmada depois sem mudar a data"*;
- `agente-2` (`research/tarefas/T-033/outbox/revisao-critica.md:59-60`): *"ela registra a data
  do **fato**, não a da escrita da linha"*.

A divergência é **até onde cada um rastreou a consequência**. `agente-1` a aplicou à
frase-tópico de §3.6 e ao reforço 1. `agente-2` a rastreou a quatro lugares, incluindo a
proposta `P2` — *"que existe só por causa de §3.6-2"* (`revisao-critica.md:72-79`).

## A severidade que a evidência sustenta: `bloqueante`

Pela régua do próprio projeto (`research/governanca/papeis/revisor-critico.md`):
`bloqueante` = *"a conclusão não se sustenta como escrita"*.

E foi o que aconteceu **no acervo, não em tese**: `P2` virou `OP-033`, e `OP-033` foi
encerrada em 14/ago com a decisão de que a acusação **não se sustenta como escrita**, pelo
mesmo motivo que `agente-2` deu. `menor` (*"defeito real que não altera a conclusão"*) não
descreve um achado que derrubou a proposta inteira.

## A contradição interna de `agente-1`, que nem ele nem `agente-2` apontaram

No **mesmo documento**, `agente-1` desqualifica o argumento de gap de datas em §2.7 e o usa
para aceitar `P2` na linha 262: *"conferi: C-013 datada 14/mai, base de 17/mai"*. As duas
passagens nunca se citam, e não há exceção declarada nem `P2` re-derivada sem o argumento de
datas. `agente-2` sinalizou a divergência **entre** os pareceres (foi o que gerou esta
oportunidade), mas não a contradição **dentro** de um deles.

## Duas correções à evidência desta própria oportunidade

1. **`C-015` está trocado.** Esta oportunidade cita `C-015` = `15→16/mai` como intervalo. É
   `13/mai`, data única. O intervalo é do **`C-034`**. Medido: das 79 linhas de claim, 67 têm
   dia/mês, **2** têm intervalo (`C-014` e `C-034`) e **10** têm só o mês — este último número
   confere exatamente com o que a oportunidade afirma.
2. **`R-13` não é prova no lugar.** Ele vive na tabela `§3 Retratações`, cujo cabeçalho é
   `ID | Claim Original | Data | Motivo | Evidência` — diferente do de `§2 Registro de
   Claims`, `ID | Claim | Status | Evidência | Data`, onde `C-012`/`C-013` moram. O gap de 44
   dias de `R-13` é **analogia entre tabelas**. Quem prova na tabela certa é `C-014`
   (`13→21/mai`), e é nele que a decisão de `OP-033` se apoiou.

   *Eu mesmo afirmei ao dono que "`R-13` sozinho já decide" antes desta revisão. Não decide.*

## O que fica em aberto, e não é desta oportunidade

**§3.6-2 tem dois argumentos, não um**, e só o primeiro caiu. Depois do gap de datas, o
original acrescenta (`research/tarefas/T-033/outbox/resultado.md:352-358`, marcado *"Pior:"*)
que a linha 101 guarda `0.894` — obtido por *detrend linear* — enquanto cita como evidência
*"Drift residual é logarítmico"*, que é o achado que substitui esse valor. **Isso é coerência
de conteúdo e não depende da coluna `Data`.**

A decisão que encerrou `OP-033` derrubou a metade das datas e **não separou nem resolveu essa
metade**. Nenhum dos três documentos — parecer de `agente-1`, parecer de `agente-2`, decisão
de `OP-033` — faz essa separação explicitamente. Registrado para o dono.
