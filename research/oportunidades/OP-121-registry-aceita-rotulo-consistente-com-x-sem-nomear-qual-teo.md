---
id: OP-121
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: secao 3 do relatorio externo Discovery Harness 2026-08-15/16 trazido pelo dono; assinatura confirmada em C-081 (OP-105/106) e C-093 (OP-119)
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# OP-121 — REGISTRY aceita rotulo 'consistente com X' sem nomear qual teorema consumiria o dado, e reducao a lema unico sem registrar o falsificador mais proximo

## Oportunidade

Duas lacunas de **forma de registro**, não de conteúdo, que o `REGISTRY` hoje não fecha:

1. **Rótulo sem consumidor.** Uma linha pode dizer *"consistente com `X`"* sem nomear qual
   teorema ou passo usaria o dado empírico. Um dado que nada consome é decoração com
   aparência de evidência.
2. **Redução a lema único sem falsificador.** Anotar *"falta só um passo"* quantifica a
   **forma** da ignorância, não a **direção**: o passo que falta pode ser impossível. Nenhuma
   estatística distingue um lema plausível-mas-não-provado de um enunciado falso.

Proposta: exigir, na entrada, (a) o consumidor nomeado do dado, e (b) em toda redução a lema
único, o **falsificador executado mais próximo**.

## Por que vale

**A assinatura (1) já produziu dano medido, duas vezes.**

- `C-081` registrava *"≈1,17 … consistente com ω = O(log p)"*. Nenhum passo do projeto
  consumia o 1,17. O rótulo sobreviveu a varreduras porque parecia sustentado — e o enunciado
  era **falso por citação** (Graham–Ringrose). `OP-105`/`OP-106`, `MED-C081-omega-exato-ate-1493`.
- `C-093` item 7 / Rota 22: um `Q.E.D.` sobre `lim = 3/2` que a §4 declarava *"confirmado
  empiricamente"* sobre dados valendo 1,27–1,32. Ninguém cruzou o valor declarado com o
  medido. `OP-119`, `MED-C093-omega-central-2ln2`.

Em ambos, o número **regenerava alguma coisa** — só não a coisa que a linha dizia. É esse o
vão que (a) fecha: o consumidor nomeado torna o cruzamento obrigatório.

**A assinatura (2) tem alvo vivo agora.** `OP-107` registra `c₆` "reduzida a um único lema
nomeado" a partir de relatório externo. O lab já retrata uma falsa fórmula "exata" da mesma
linha (`R-13`), e o bloqueio de `W₃` foi sobreajuste com 34 features. Sem (b), a próxima
redução a lema único entra com a mesma cara da anterior — que era falsa.

**O que se perde ao não fazer:** as duas correções acima foram achadas por auditoria externa e
por cruzamento manual, não pelo gate. A barra de evidência (`AGENTS.md` §2.5) protege contra
*ator que assina duas vezes*, não contra *dado inerte que atravessa por parecer relevante*.
`§2.4` já exige que todo número cite a fonte que o **gera**; não exige que cite quem o
**consome**.

## Custo estimado

Baixo para a regra, médio para a dívida acumulada.

- redigir a prática: mudança pontual em `research/governanca/` + campo/seção no contrato de
  entrada do `REGISTRY`. **Requer o dono** — é norma, e `AGENTS.md` §2.5 reserva mudança de
  regra a ele;
- varrer o passivo: 79 claims; a triagem é textual (procurar *"consistente com"*, *"compatível
  com"*, *"sugere"*, *"falta apenas"*) e só os que casarem precisam de consumidor nomeado;
- risco de virar burocracia: se a regra exigir consumidor para **todo** número, ela trava
  registro de medição exploratória. O escopo precisa ser **rótulo de suporte a enunciado**,
  não todo número.

Ordem de grandeza: 1 tarefa para a regra, 1 para a varredura do passivo.

## Critério de morte

A tarefa derivada **falha** se:

1. a varredura textual dos 79 claims achar **zero** entradas com rótulo de suporte sem
   consumidor nomeado além de `C-081` e `C-093` — dois casos não sustentam prática nova, e a
   correção pontual das duas linhas basta;
2. a regra, aplicada retroativamente a um claim **sadio** conhecido (ex.: `C-109`, teorema
   R4), o reprovar — sinal de que o critério mede outra coisa;
3. não existir formulação de (b) que separe *falsificador executado* de *falsificador
   imaginável*: se qualquer redução puder alegar "o falsificador é não achar contraexemplo", a
   exigência é vazia.

## Busca de duplicata

Buscado em `research/governanca/`, `research/oportunidades/`, `obsidian/brain/`:

| busca | achado |
|---|---|
| `efeito inerte`, `nomear o consumidor`, `consumidor do dado` | **nada** |
| `proveniencia` | `OP-039`, `OP-040`, `OP-042`, `OP-045`, `OP-049`, `FLUXO.md` — todas sobre proveniência de **linhagem/arquivo**, nenhuma sobre proveniência de **texto de claim** |
| `AGENTS.md` §2.4 "Todo número cita sua fonte" | cobre quem **gera** o número; **não** cobre quem o consome |
| `AGENTS.md` §2.2 / §2.3 | proíbem trocar hipótese por descoberta e vocabulário que esconde ausência de prova; **não** alcançam rótulo de consistência tecnicamente correto porém inerte |
| `AGENTS.md` §2.5 (barra de evidência) | quatro condições, todas sobre **atores e artefato**; nenhuma sobre **relevância** do artefato ao enunciado |

**Não duplicata:** `OP-105`, `OP-106` e `OP-119` corrigem **instâncias**; esta propõe a
**regra** que as teria pego. Se a regra for recusada, as três continuam válidas isoladamente.

**Terceira prática do relatório externo (proveniência verbatim de claim), deliberadamente
fora desta OP:** ela nasceu como limitação do *harness* externo, que mediu uma paráfrase de
`C-093` e publicou atribuições que não sobreviveram ao texto original. Aqui o texto canônico é
lido direto do repositório, então a limitação não se transfere. Se virar OP, é outra.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
