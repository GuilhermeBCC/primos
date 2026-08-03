# Estado do loop - Curvas Elipticas / Schoof-SEA (`SCH`)

Atualizado em: 2026-08-02 (ciclo 2 do diretor - `N-001` processada e **arquivada**)
Prefixo de proposta: `SCH` (registrado em `_governanca/LABS-INSCRITOS.md`)
Script de veredito: `_governanca/ferramentas/veredito.js` (motor compartilhado)
Fase atual: **entre linhas** — a exploracao de bootstrap foi executada, entregue e
**encerrada com fechamento**; nenhuma proposta foi gerada e **isso e o desfecho correto**
(ver "Proxima acao").
Briefing ativo: nenhum (`B-001` encerrado em 02/ago)
Proposta ativa: nenhuma. Fila: vazia.

## Proxima acao (para o proximo despertar)

Emitir **um** briefing sobre `D-002` + `D-003` de `pesquisa/direcoes.md` (a formula de zero
parametro do item 2 da `N-001` sobrevive fora da familia em que foi verificada? — ordens
**nao-maximais** `D ∈ {−27,−28}` e **class number `h > 1`**). As duas sao a mesma pergunta e
cabem num ciclo. **O briefing precisa AMPLIAR a faixa `D`** autorizada, hoje restrita aos 7
fundamentais, e carregar o portao de identidade (medir o disc CM empiricamente antes de medir
o observavel). Portao do brain e obrigatorio antes de emitir.

**Nao ha impasse estrutural** (Artigo 6.1 / Passo 3c): existe linha viva, barata e com
criterio de morte escrito. O lab nao esta bloqueado — esta entre linhas.

Governanca: `obsidian/labs/_governanca/` (`constituicao.md` v2.1.0, `protocolo.md`,
`orcamento.md`). **Nao ha copia local dessas regras**; se encontrar uma dentro deste
lab, e copia supersedida.

## O que este lab e

Traducao entre curvas elipticas sobre F_p e a estrutura primorial dos primos, com aritmetica estritamente inteira. Tem preprint pronto (`PREPRINT_CM_RESONANCE.tex`) e motor SEA/CM.

## Ativos do brain que ja tocam este lab

`C-010` (Lei do Ressonador CM), `C-060`/`C-061`/`C-063` (ECDLP hamiltoniano), fronteira `F-02`.

**Isto NAO substitui o portao do brain.** O primeiro briefing e obrigado a consultar
`STATE.md`, `RETRACTIONS.md` e `REGISTRY.md` por **termos tecnicos exatos** (`LT-008`) e
declarar o que achou, citando IDs. A lista acima e ponto de partida, nao conclusao.

## Restricoes herdadas - leia ANTES de desenhar o 1o briefing

**NAO reabrir M2 EC** - `R-09` e `R-10` sao definitivos (a soma nao era sinal GRH; o residual decaia por construcao). Qualquer briefing que toque M2 de curva eliptica esta morto antes de nascer. *Custo real, ja pago:* duas retratacoes no mesmo mes (17/mai).

## Primeiro passo sugerido ao diretor - ESGOTADO em 02/ago

> **NAO reler o texto abaixo como pendencia.** As duas clausulas de `OP-029` estao fechadas:
> a **1** por `C-106` (16/jul, teorema classico), a **2** pela `N-001` (02/ago, bifurcacao A
> em 7/7). O "primeiro passo" herdado da inscricao **acabou** — a partir daqui as linhas do
> lab saem de `pesquisa/direcoes.md`, nao deste bloco, que fica so como registro datado
> (§43: registro se clarifica com nota, nao se reescreve).

### Texto original preservado - PARCIALMENTE SUPERADO em 01/ago

O texto original apontava `OP-029` **inteira** (fatoracao de Hecke `L(E,s)=L(psi,s)` +
"se coincidirem, a Lei do Ressonador vira corolario de Hecke"). O portao do brain do
ciclo 1 achou que a **clausula 1 ja esta entregue**: o `REGISTRY.md`, em `F-02`
"Proximos passos", marca `~~Hecke L-factorization~~ ✅ avancado`, e `C-106` (16/jul)
verifica a assinatura Hecke/Eisenstein para secp256k1 (`p<=3000`, 221/221 inertes,
206/206 split), declarando-a **teorema classico** (Deuring). So o `ROADMAP` ainda a
lista pendente — divergencia resolvida pela leitura conservadora (`protocolo.md`).

**O que continua vivo e a clausula 2** (a atribuicao: o excesso e corolario da
decomposicao CM?), e e o objeto do `B-001`.

## Portao do brain - uma linha por ciclo (teto: 1 tabela)

| ciclo | termos buscados | IDs achados | ausencias |
|---|---|---|---|
| 1 (01/ago) | `Hecke`, `ressonador`, `resonan`, `L(E`, `L(psi`, `CM`, `LMFDB`, `Schoof`, `eliptic` | `C-010`, `C-106`, `C-108`, `C-014`, `C-017`, `C-019`, `C-062`; retratados `C-012`, `C-013` (`R-09`/`R-10`); `OP-029` | nenhuma retratacao toca a Lei do Ressonador nem a densidade de `q\|N_p`; `REGISTRY` nao tem claim de nulo/controle para `C-010` |
| 2 (02/ago) | **portao nao era exigivel** — o ciclo processou nota e nao emitiu briefing nem proposta. Consultado so o `ROADMAP` para registrar oportunidades (Passo 7) | `OP-029` atualizada (clausula 2 fechada); criadas `OP-048`, `OP-047` | nenhuma OP pre-existente cobria o defeito de rotulo de `cmCurvas` nem o limiar fixo do classificador |

**Exigencias que valem desde o primeiro ciclo:** teste nulo **na exploracao**, nao so na
confirmacao (`LT-001`); estatistica com poder discriminante contra as nulas **por
construcao** (`LT-002`); nomes de metrica conferidos no codigo-fonte antes de escrever
proposta (`LT-006`); checkpoint por escala em qualquer varredura (`LT-009`); e a secao
**"Achado nao previsto"** obrigatoria no briefing e na nota.

## Contadores

- ciclos concluidos: 2
- ciclos sem ganho consecutivos: **0** (reset no ciclo 2). **Justificativa do reset, para nao
  ser inflacionada depois:** o ciclo 2 produziu **duas** formas de ganho da lista do
  `protocolo.md` — nota que **encerra uma linha** (a atribuicao da Lei do Ressonador) e nota
  **arquivada com motivo** (Artigo 6.4). Nao e "informacao": a linha `D-001` esta morta como
  descoberta e a clausula 2 de `OP-029` fechou.
- confirmacoes concluidas: 0
- exploracoes executadas: 1 (`B-001`/`T-001`, o slot de bootstrap do Artigo 6.1)
- notas abertas (Artigo 6.4): **0** — a `N-001` foi fechada no mesmo ciclo em que chegou
- tentativas gastas por linha (Artigo 6.3, teto 2 por linha): **nenhuma**. A `D-001` nao
  gastou tentativa: ela **concluiu**, com o criterio de morte pre-registrado disparando. Nao
  confundir linha encerrada por resultado com linha que falhou.
- **Nao ha teto de ciclos** (removido pelo dono em 30/jul). O que trava e conclusao
  pendente: Artigos 6.3, 6.4 e 7.

> **Contadores comecam em ZERO.** Todo o historico cientifico deste lab e **anterior a
> inscricao** e foi produzido fora do rito do loop (sem pre-registro legivel por maquina,
> sem revisao adversarial em contexto limpo, sem veredito mecanico). Conta-lo
> retroativamente falsearia os contadores. O historico permanece nos arquivos proprios do
> lab e continua valendo como conhecimento - so nao conta como ciclo do loop.

## Tarefa delegada

- id: (nenhuma)
- tipo: (nenhuma)
- status:
- observacao: `T-001` foi concluida, processada e **arquivada** no ciclo 2 (02/ago). O proximo
  despertar emite briefing novo — ver "Proxima acao" no topo. Nada esta em execucao.

## Historico de tarefas encerradas

### `T-001` — exploracao de bootstrap, ENCERRADA em 02/ago

Briefing `B-001` (atribuicao da Lei do Ressonador). Entregue como
`pesquisa/lab/notas/N-001-ressonador-contra-o-nulo-que-absorve-a-decomposicao-CM.md`,
executada dentro do teto de parede, sem tocar a faixa reservada. Desfecho: **bifurcacao (A)**,
nota **arquivada** (Artigo 6.4) — a linha morre como descoberta e vale como validacao numerica
da literatura (Artigo 5.3). Numeros e ressalvas ficam na nota; o enunciado do briefing fica no
proprio `B-001`. Nao reprocessar.

## Pendencias de escalada ao usuario

(nenhuma)
