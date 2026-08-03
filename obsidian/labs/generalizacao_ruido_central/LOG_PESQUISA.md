# LOG DE PESQUISA - Generalizacao do Ruido Central (`GRC`)

> **Regra:** todo agente DEVE ler este arquivo ANTES de propor qualquer experimento neste
> lab (`AGENTS.md` §1 e §45.3). E a **memoria entre despertares** - cada sessao do loop
> comeca sem contexto, e este arquivo e a unica defesa contra repetir tecnica ja marcada
> como falha.
>
> **Quem escreve:** o **diretor**, ao processar um resultado. O executor nunca escreve
> aqui nem no diario.
>
> **Diferenca para o `diario.md`:** o diario e cronologico e registra *cada ciclo*; este e
> **curado** e responde *"o que ja sabemos e o que nao repetir"*.

## Onde a pesquisa esta

Generaliza a fatoracao ruidosa/lisa do binomial central para o multinomial k-central `M_k(n) = (kn)!/(n!)^k`, buscando a constante de ruido `C_k`.

**Criado em 2026-07-30, na inscricao do lab no loop.** O conteudo cientifico anterior a
esta data esta nos demais arquivos do lab e **nao** foi produzido sob o rito do loop.

## Ativos do brain que tocam este lab

`C-091` (fatoracao bipartida de `C(2n,n)`, constante **exata** `C = 1/2 + eta(1/2) = 1.1048986`, confirmado).

## O que NAO fazer

> Cada item declara o **custo real** da licao. Sem o custo, um agente futuro trata como
> opiniao e repete o erro. **Teto: 15 itens** - ao chegar la, funda ou retire antes de
> acrescentar (`_governanca/protocolo.md`, passe de consolidacao).

1. **`R-04` RETRATOU `C_k = O(k)` forte** - o correto e `k log k` (red team: beta=1.38). **Claim retratado nao se reutiliza** (`AGENTS.md` §1). Qualquer briefing que assuma a forma linear esta morto antes de nascer. *Custo real:* a retratacao consumiu um ciclo de red team e derrubou um claim ja publicado internamente.
2. **Nao inserir nada no `brain/`.** Exige Proposta e aprovacao explicita do dono
   (§41/§42). Vale para todo resultado deste lab, sem excecao.
3. **Nao tratar ausencia de precedente como originalidade** (§17), e **nao buscar
   precedencia so na literatura externa** - o `REGISTRY.md` interno tambem e precedencia
   (`LT-008`). *Custo real, pago pelo lab `STV`:* ~2 meses tratando como "sem precedente"
   uma cadeia que ja era o claim `C-075`, confirmado, dentro do proprio projeto.

## Linhas abandonadas

(nenhuma sob o loop)

## Estado atual (2026-07-30)

Lab **inscrito** no loop autonomo em 2026-07-30 (`_governanca/LABS-INSCRITOS.md`, prefixo
`GRC`, veredito pelo motor compartilhado). **Contadores comecam em zero.** Nenhum
briefing emitido, nenhuma hipotese pre-registrada, `avancos.md` vazio - corretamente.
