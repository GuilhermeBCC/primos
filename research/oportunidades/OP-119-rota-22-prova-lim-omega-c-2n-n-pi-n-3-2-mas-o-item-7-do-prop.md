---
id: OP-119
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: sem_desfecho
origem: adendo externo Discovery Harness 2026-08-16 (claim_c093.py) trazido pelo dono; contradicao interna e regeneracao local pelo arquiteto
criado_em: 2026-08-16
medido_em:
  - research/evidencias/externas/MED-C093-omega-central-2ln2.md@410aa05a5bf8
  - research/ferramentas/oportunidades.js@35f60ed1c457
atualizado_em: 2026-09-07
---

# OP-119 — Rota 22 prova lim Omega(C(2n,n))/pi(n) = 3/2 mas o item 7 do proprio C-093 diz 2 ln 2, e a medicao confirma 2 ln 2: a metade assintotica da Rota 22 e falsa

## Oportunidade

> **Reclassificada em 2026-08-16 (`registro` -> `defeito` / `divergencia-nao-comparada`).**
> Nasceu tipada `registro` por analogia a `OP-105`. Errado: `registro` e, no papel do
> planejador (secao 4, classe 5), *"anotar o que se sabe"*. Aqui ha dois valores
> incompativeis para uma quantidade so, em documentos que nunca foram comparados — que e a
> definicao literal de `divergencia-nao-comparada` no vocabulario de `oportunidades.js`.
> A tipagem errada colocava a OP na ultima classe da fila.

A Rota 22 (`obsidian/labs_archive/relacao_primo_quadrado_avancado/22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md`)
enuncia com `Q.E.D.` que `lim Ω(C(2n,n))/π(n) = 3/2`, enquanto o item 7 do claim que ela
sustenta (`C-093`, na `P-012` e na linha 208 do `REGISTRY`) enuncia a **mesma** grandeza como
`2·ln2·π(n) ≈ 1,3863·π(n)`. Medição local exata até `n = 10⁸` decide: **`2·ln2` está certo, `3/2`
está errado**, e o passo defeituoso é único e nomeável — a §3.2 região 2 assume, sem testar,
que `#{p ∈ (√2n, n] : n mod p ≥ p/2}` vale `½·π(n)`; medido, vale `0,392·π(n)`, estável por
quatro décadas, e o valor analítico é `2ln2 − 1 = 0,3863`.

Fonte: `research/evidencias/externas/MED-C093-omega-central-2ln2.md`; regenerável em 2,2 s por
`research/evidencias/omega-central-binomial.c`.

## Por que vale

**A contradição é interna, não importada.** O adendo externo (Discovery Harness, 2026-08-16)
apontou o `3/2`, mas o `2·ln2` já estava escrito no projeto desde a auditoria da `P-012`. Ou
seja: o projeto carrega dois números incompatíveis para uma quantidade só, em superfície
canônica (`REGISTRY` linha 208) e adjacente (Rota 22), sem nota de divergência em nenhum dos
dois. Isso é a mesma assinatura formal de `OP-105` — número que não regenera atravessando
varredura porque ninguém cruzou valor com valor.

**A varredura anterior não podia pegar.** A auditoria de atribuição da `P-012` julgou
**origem** (Kummer 1852 / Legendre / candidato original), não **valor**. Um item pode estar
corretamente atribuído e numericamente falso — foi o caso.

**O que se perde ao não fazer:** o `C-093` está marcado 🟡 e listado no `ROADMAP` (`OP-025`)
como candidato natural à próxima Proposta, a ser promovido de 🟡 para R3 junto com `C-091`.
Promover sem isto carrega para dentro de um preprint um `Q.E.D.` sobre um passo falso, e o
item 7 é justamente um dos três (5–7) que a auditoria marcou como **candidatos a
originalidade real** — os outros quatro já eram teorema conhecido.

**Ganho concreto:** o item 7 **sobrevive** com o valor correto; o que cai é a demonstração da
Rota 22, não o claim. A tarefa é uma correção de rota, não uma retratação de claim.

## Custo estimado

Baixo, e o caro não é a matemática.

- medição: **feita** (2,2 s, dois mecanismos independentes, zero divergências);
- derivação do `2ln2 − 1`: **feita** (soma telescópica sobre `m = ⌊n/p⌋`, `ψ(1) − ψ(½)`);
- caro: (a) varredura de **precedência** — `Ω(C(2n,n))` é grandeza clássica e o `2ln2` pode
  ser literatura, o que muda o item 7 de "candidato a original" para "[Teorema conhecido]", a
  mesma virada que `OP-106` aplicou em `C-081`; (b) decidir o **destino da Rota 22** — é
  documento de `labs_archive`, e o protocolo de registro histórico datado manda anotar, não
  reescrever; (c) checar se as Rotas 16–21 herdam a hipótese de uniformidade de resíduos em
  algum outro passo.

Ordem de grandeza: 1 tarefa.

## Critério de morte

A tarefa derivada **falha** se qualquer uma destas se verificar:

1. a medição não regenerar: `omega-central-binomial.c` compilado e rodado der `Ω/π(n)` fora
   da faixa 1,29–1,32 em `n = 10⁸`, ou os dois caminhos (Legendre × carries de Kummer)
   divergirem;
2. a fração medida `#{p ∈ (√2n, n] : n mod p ≥ p/2}/π(n)` subir na direção de 0,5 ao estender
   a escada — o inverso do que a medição atual mostra (0,392 e caindo);
3. aparecer uma leitura da Rota 22 em que o `1/2` da §3.2 região 2 não seja usado — nesse
   caso o `3/2` teria outra origem e este documento erra o átomo;
4. a busca de precedência mostrar que o item 7 nunca afirmou `2·ln2` — isto é, que a linha 208
   do `REGISTRY` e a `P-012` é que estão erradas, e a Rota 22 é a fonte fiel. (Improvável: a
   medição contradiz `3/2` de qualquer modo, mas mudaria quem retrata o quê.)

## Busca de duplicata

Buscado em `research/oportunidades/`, `research/evidencias/`, `obsidian/brain/` e
`research/governanca/`:

| busca | achado |
|---|---|
| `Rota 22`, `Rotas 16–22` | só os documentos do `labs_archive`; **nenhuma** OP |
| `2·ln2`, `1.3863`, `2 ln 2` | `REGISTRY` linha 208 e `P-012` item 7 — os dois **afirmam** o valor, nenhum registra a divergência com a Rota 22 |
| `C-093` | `OP-012` (fronteira F-08 sem documento), `OP-074` (varredura de precedência deu **0** ocorrências para `C-093`), `ROADMAP`/`OP-025` (promover 🟡 → R3), `AUD-REGISTRY-79-artefatos` — **nenhum** toca o valor do item 7 |
| `Kummer`, `carries`, `valoracao central` | `P-012` arquivada; sem OP aberta |

**Vizinhas, não duplicatas:** `OP-105` e `OP-106` são o mesmo *gênero* de defeito (número
registrado que não regenera / enunciado falso por citação) em `C-081`, outra fronteira e outro
claim. `OP-025` quer promover `C-093`, e é exatamente o que esta OP precisa gatilhar antes.

**Não duplicata do adendo externo:** o adendo trouxe o apontamento; a contradição interna,
a medição até `10⁸`, o cross-check por dois mecanismos e a medição direta do passo defeituoso
são deste repositório.

## Decisão

**Aceita pelo planejador em 2026-08-16.** Encaminhada para `T-054`.
