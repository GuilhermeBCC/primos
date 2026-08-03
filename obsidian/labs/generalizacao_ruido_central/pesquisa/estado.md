# Estado do loop - Generalizacao do Ruido Central (`GRC`)

Atualizado em: 2026-07-30 (INSCRICAO no loop, por decisao do dono)
Prefixo de proposta: `GRC` (registrado em `_governanca/LABS-INSCRITOS.md`)
Script de veredito: `_governanca/ferramentas/veredito.js` (motor compartilhado)
Fase atual: **recem-inscrito - aguardando 1o briefing**
Briefing ativo: nenhum
Proposta ativa: nenhuma

Governanca: `obsidian/labs/_governanca/` (`constituicao.md` v2.1.0, `protocolo.md`,
`orcamento.md`). **Nao ha copia local dessas regras**; se encontrar uma dentro deste
lab, e copia supersedida.

## O que este lab e

Generaliza a fatoracao ruidosa/lisa do binomial central para o multinomial k-central `M_k(n) = (kn)!/(n!)^k`, buscando a constante de ruido `C_k`.

## Ativos do brain que ja tocam este lab

`C-091` (fatoracao bipartida de `C(2n,n)`, constante **exata** `C = 1/2 + eta(1/2) = 1.1048986`, confirmado).

**Isto NAO substitui o portao do brain.** O primeiro briefing e obrigado a consultar
`STATE.md`, `RETRACTIONS.md` e `REGISTRY.md` por **termos tecnicos exatos** (`LT-008`) e
declarar o que achou, citando IDs. A lista acima e ponto de partida, nao conclusao.

## Restricoes herdadas - leia ANTES de desenhar o 1o briefing

**`R-04` RETRATOU `C_k = O(k)` forte** - o correto e `k log k` (red team: beta=1.38). **Claim retratado nao se reutiliza** (`AGENTS.md` §1). Qualquer briefing que assuma a forma linear esta morto antes de nascer. *Custo real:* a retratacao consumiu um ciclo de red team e derrubou um claim ja publicado internamente.

## Primeiro passo sugerido ao diretor

**Declarar o teto ANTES de gastar o slot** (Artigo 5.3): se `C_k` para o multinomial for consequencia direta da telescopagem ja conhecida, isto e **validacao numerica de literatura**, nunca descoberta - e tem de ser dito no briefing, nao descoberto na nota. O dono classificou o retorno deste lab como **baixo-medio**; o briefing deve refletir isso.

**Exigencias que valem desde o primeiro ciclo:** teste nulo **na exploracao**, nao so na
confirmacao (`LT-001`); estatistica com poder discriminante contra as nulas **por
construcao** (`LT-002`); nomes de metrica conferidos no codigo-fonte antes de escrever
proposta (`LT-006`); checkpoint por escala em qualquer varredura (`LT-009`); e a secao
**"Achado nao previsto"** obrigatoria no briefing e na nota.

## Contadores

- ciclos concluidos: 0
- ciclos sem ganho consecutivos: 0   (gatilho do Artigo 7.4 = 5; "ganho" e **fechamento**,
  nao informacao - ver `_governanca/protocolo.md`)
- confirmacoes concluidas: 0
- tentativas gastas por linha (Artigo 6.3, teto 2 por linha): nenhuma linha aberta
- **Nao ha teto de ciclos** (removido pelo dono em 30/jul). O que trava e conclusao
  pendente: Artigos 6.3, 6.4 e 7.

> **Contadores comecam em ZERO.** Todo o historico cientifico deste lab e **anterior a
> inscricao** e foi produzido fora do rito do loop (sem pre-registro legivel por maquina,
> sem revisao adversarial em contexto limpo, sem veredito mecanico). Conta-lo
> retroativamente falsearia os contadores. O historico permanece nos arquivos proprios do
> lab e continua valendo como conhecimento - so nao conta como ciclo do loop.

## Tarefa delegada

- id: (nenhuma)
- tipo:
- referencia:
- status:
- instrucoes:
- resultado:

## Historico de tarefas encerradas

(nenhuma - lab inscrito em 2026-07-30)

## Pendencias de escalada ao usuario

(nenhuma)
