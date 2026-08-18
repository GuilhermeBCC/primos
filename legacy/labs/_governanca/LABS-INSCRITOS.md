# Labs inscritos no loop autônomo

Os schedulers `lab-mertens-diretor` e `lab-mertens-executor` leem **este
arquivo** para saber quais labs atender. Um lab fora desta tabela não é tocado
pelo loop.

Inscrição é **opt-in**: um lab com fluxo próprio maduro não deve ser forçado ao
modelo de tarefa deste loop. Ver `README.md` desta pasta para o passo a passo.

## Inscritos

| prefixo | lab | script de veredito | orçamento semanal | estado |
|---|---|---|---|---|
| `IPR` | `inevitabilidade_estrutural_primos_ramsey` | `_governanca/ferramentas/veredito.js` (compartilhado) | **sem teto** | 🟡 **ativo, mas sem linha científica** — linha `δ_k` **arquivada em 03/ago** pelo desfecho C pré-registrado da `N-008` (negativo limpo, sem promoção; posse do objeto **extinta** pelo `NUCLEO.md` §5, e `OP-040`/`OP-041` já devolvidas a §1 pelo curador em 05/ago); `N-006`/`N-007` fechadas pelo Artigo 6.4. **Passe de consolidação executado em 05/ago** (`LOG_PESQUISA.md` 863→~580, "O que NÃO fazer" 17→13 itens, `direcoes.md` 977→~200; o que saiu está íntegro em `LOG_HISTORICO.md` e `direcoes-historico.md`). ⚠️ **O passe mediu que o backlog tem ZERO candidatos vivos** — `D-002`/`D-004` morreram com a linha arquivada, o segundo pelo critério que ele mesmo pré-registrou. Próximo ciclo: **formalizar H1/H2/H4 com critério de morte, ou encerrar o lab** — não há terceira opção na fila |
| `STV` | `sato_tate_vertical_cliques` | `_governanca/ferramentas/veredito.js` (compartilhado) | **sem teto** | 🟢 **ativo** — correções de originalidade do `README` **aplicadas em 30/jul** (autorização do dono); ver regra de convivência abaixo |
| `MER` | `mertens_oscilacao_segunda_ordem` | `codigo/pesquisa-veredito.js` (próprio) | **sem teto** | 🟢 **ativo** — `D-005` segue sem evidência, com 1/2 tentativas consumida pelo timeout operacional de `T-008`; consolidação concluída em 03/ago, sem tarefa viva; próximo ciclo: escrever `B-004` e despachar `T-009` como 2ª e última tentativa |
| `SCH` | `curvas_elipticas_schoof` | `_governanca/ferramentas/veredito.js` (compartilhado) | **sem teto** | 🟢 **inscrito 30/jul** — grupo 2 (sólido/publicável). ⛔ `R-09`/`R-10`: **não reabrir M₂ EC** |
| `CTB` | `crivo_tensorial_bridge` | `_governanca/ferramentas/veredito.js` (compartilhado) | **sem teto** | 🟠 **bloqueado pelo Artigo 7.6** — `P-ESC-001` aguarda decisão explícita sobre `C-109`/`C-111`; `T-002` suspensa sem parecer |
| `KUM` | `crivagem_kummer_altas_dimensoes` | `_governanca/ferramentas/veredito.js` (compartilhado) | **sem teto** | 🟢 **inscrito 30/jul** — grupo 3. Só empírico; falta hipótese com critério de morte |
| `GEA` | `generalizacao_espectral_algebrica` | `_governanca/ferramentas/veredito.js` (compartilhado) | **sem teto** | 🟢 **inscrito 30/jul** — grupo 3, **maior alavanca do grupo**: só formulado, sobe de status se rodar e confirmar (liga a `C-072`) |
| `GRC` | `generalizacao_ruido_central` | `_governanca/ferramentas/veredito.js` (compartilhado) | **sem teto** | 🟢 **inscrito 30/jul** — grupo 3, retorno declarado **baixo-médio**. ⛔ `R-04` retratou `C_k = O(k)` forte |
| `PLP` | `p007_lei_parabolica_r3` | `_governanca/ferramentas/veredito.js` (compartilhado) | **sem teto** | 🟢 **inscrito 30/jul** — grupo 3. Ativo é uma **refutação honesta**; §44 se aplica por construção ("lei") |
| `ICG` | `informacao_crivo_gaps` | `_governanca/ferramentas/veredito.js` (compartilhado) | **sem teto** | 🟠 **bloqueado pelo Artigo 7.6** — `P-017` aguarda decisão explícita do usuário; `T-006` não iniciada |

### Script de veredito compartilhado

`_governanca/ferramentas/veredito.js` é o motor mecânico do Artigo 2.2, genérico:
lê o bloco ```json criterios``` de uma proposta, avalia contra um JSON de
métricas e emite CONFIRMADO / INCONCLUSIVO / REFUTADO pela margem de 0,25 do
Artigo 2.4. Não depende de nenhum lab.

```bash
node obsidian/labs/_governanca/ferramentas/veredito.js <proposta.md> <metricas.json> <dir-saida>
```

O `<dir-saida>` é **obrigatório** nesta versão (diferente da cópia do `MER`, que
tem default) — para nunca gravar veredito no lab errado. Use
`<lab>/pesquisa/vereditos`.

### ⚠️ `STV` — regra de convivência com o scheduler próprio

`sato_tate_vertical_cliques` tem `SCHEDULER_PESQUISA.md` (453 linhas), anterior e
mais maduro que o loop. A inscrição **não o revoga**. O scheduler manda na
**agenda** (o que pesquisar, em que ordem, o que está bloqueado); o loop manda no
**rito de promoção** (pré-registro → revisão adversarial → confirmação →
veredito). O diretor **não inventa agenda para o STV**: todo briefing/proposta
deve citar um item já priorizado na "Fila atual" do scheduler, e **não pode
desbloquear** `c₆`/`W₃`. Detalhes em `sato_tate_vertical_cliques/pesquisa/estado.md`.

**Ordem de atendimento do diretor — POR PROXIMIDADE DE FECHAMENTO** (revista em
30/jul). O princípio é único e vale como desempate em qualquer caso não previsto:

> **Termine o que está mais perto de virar resultado antes de começar o que está
> mais longe.**

| ordem | situação do lab | quanto falta para um resultado |
|---:|---|---|
| **1** | **confirmação concluída** aguardando veredito | **um passo** — é o veredito |
| **2** | proposta **aceita** na fila, confirmação a despachar | dois |
| **3** | **revisão adversarial concluída** (aceitar ou retirar) | dois |
| **4** | proposta escrita aguardando revisão | três |
| **5** | **pré-parecer respondido** — esboço pronto para virar proposta | três |
| **6** | nota concluída cuja recomendação é **"propor"** | quatro |
| **7** | nota concluída cuja recomendação é "explorar mais" / tarefa `falhou` | cinco |
| **8** | fila de propostas não vazia, nada em curso | — |
| **9** | nenhum trabalho em andamento (briefing novo) | mais longe |

**Empate no degrau 9 (nada em andamento): ordem por GRUPO DE QUALIDADE do dono** — a
classificação que ele deu ao inscrever, em 30/jul. Só depois disso, ordem alfabética.

| grupo | labs | leitura do dono |
|---|---|---|
| **1 — joia** | `STV` (inclui `exploratorio_c6`) | prioridade alta, retorno alto |
| **2 — sólido/publicável** | `SCH`, `CTB`, `IPR` | prioridade média, retorno médio-alto |
| **3 — derivativo/preliminar** | `GEA`, `KUM`, `PLP`, `GRC` | do maior para o menor retorno declarado |
| **2 — sólido/publicável** | `ICG` (02/ago) | classificado na criação: o ativo é um resultado com controle pareado honesto e uma pendência de precedência nunca executada. **Se `E1` achar a fonte, cai para descarte** — a classificação é provisória até lá |
| — | `MER` | fora da classificação (pré-existente); `D-005` é a última carta |

Isto **não** dá passe livre ao grupo 1: ele só decide entre labs que estão **todos** no
degrau 9. Um lab do grupo 3 com confirmação esperando veredito (degrau 1) passa na frente
de um lab do grupo 1 sem nada em andamento — **fechamento vence qualidade**, porque um
resultado a um passo do fim é mais valioso que um começo promissor.

Empate final: ordem alfabética do prefixo.

**Por que esta ordem e não a anterior.** A anterior priorizava "tarefa concluída
não processada" sem distinguir *o que* tinha concluído — logo uma nota de
exploração que pede mais exploração competia de igual para igual com uma
confirmação esperando veredito. Isso alimenta a **esteira de confundidores**
(`protocolo.md`): o loop começa coisas mais rápido do que termina. A ordem por
fechamento inverte o viés, e o degrau 6 acima do 7 é deliberado — **nota que pede
proposta passa na frente de nota que pede mais exploração.**

**Não há mais teto de ciclos** (30/jul): o diretor não consulta orçamento para
decidir se pode delegar. O que trava um lab é conclusão pendente (Artigo 6.4),
não relógio.

**Quantos labs por despertar (revisto em 30/jul):** **um**, com uma exceção — se
depois de atender o primeiro houver **outro** lab com tarefa `concluida` ou
`falhou` **não processada**, atenda esse segundo também, e pare aí (**máximo 2**).
O motivo é de custo medido: o despertar é dominado por **ler a governança**
(`AGENTS.md`, constituição, protocolo, lições, LOG do lab), que já está carregada
quando o segundo lab chega — o segundo custa uma fração do primeiro, e resultado
esperando é a coisa mais cara de deixar parada. O risco original continua coberto:
são labs **diferentes** e a segunda ação exige **resultado entregue**, não fila.
**Não vale** para emitir dois briefings no mesmo lab, nem para atender um segundo
lab que só tenha fila ou ociosidade.

## Não inscritos (elegíveis)

> ## ⚠️ REVOGADO EM 2026-07-30 — o dono inscreveu 6 destes labs
>
> A decisão de 26/jul abaixo foi **revertida pelo próprio dono** em 30/jul, que inscreveu
> `SCH`, `CTB`, `KUM`, `GEA`, `GRC` e `PLP` (ver tabela "Inscritos"). Os `LOG_PESQUISA.md`
> e o esqueleto `pesquisa/` foram criados **nessa inscrição**, e a "dívida silenciosa"
> que o texto original registrava foi paga para esses seis.
>
> **Continuam NÃO inscritos e intocados:** `langlands_geometric_bridge`,
> `survey_3_faces_crt` e `unificacao_fine_structure_alpha`. Para eles, a regra abaixo
> **continua valendo integralmente** — nenhum agente os inscreve, cria estrutura neles ou
> os arquiva por conta própria.
>
> Texto original preservado (§43 — registro datado se clarifica com nota, não se reescreve):
>
> > **Adiado por decisão do dono (26/jul): os labs ociosos ficam como estão por
> > ora.** Não é esquecimento nem pendência a cobrar — nenhum agente deve
> > "resolver" isso por conta própria, criar `LOG_PESQUISA.md` neles, inscrevê-los
> > ou arquivá-los. Eles simplesmente não participam do loop.
>
> Consequência prática: o freio do curador conta **apenas os labs que ele
> próprio criar** e ainda não inscritos — o acervo herdado não o trava.
>
> **Custo de manter assim, para constar:** sem `LOG_PESQUISA.md`, cada um deles
> perde a memória entre sessões e fica exposto a repetir técnica já marcada como
> falha (`AGENTS.md` §1). É dívida silenciosa, não urgência.

Estes labs existem e **não** são tocados pelo loop. Listados para que a decisão
de inscrever seja consciente, não por esquecimento.

| lab | por que ainda não | prefixo sugerido |
|---|---|---|
| `crivagem_kummer_altas_dimensoes` | candidato natural — tem hipóteses mensuráveis | `KUM` |
| `crivo_tensorial_bridge` | candidato natural — R3 condicional já existe, extrapolação em aberto | `CTB` |
| `curvas_elipticas_schoof` | candidato; preprint pronto, Schoof genérico incompleto | `SCH` |
| `generalizacao_espectral_algebrica` | rascunho; validação empírica pendente — bom caso para o loop | `GEA` |
| `generalizacao_ruido_central` | candidato natural — constante $C_k$ é quantidade mensurável | `GRC` |
| `langlands_geometric_bridge` | teórico-conceitual; pouco do ciclo se aplica | `LGB` |
| `p007_lei_parabolica_r3` | candidato — "lei" sugere fórmula fechada, sujeita ao gate de tautologia (Art. 3.4) | `PLP` |
| `survey_3_faces_crt` | referência, não pesquisa ativa | — |
| `unificacao_fine_structure_alpha` | hipótese especulativa; o loop exigiria pré-registro que a frente ainda não suporta | `UFA` |

## Fora do escopo do loop — frentes de engenharia

Movidas para `obsidian/engenharia/` em 2026-07-26: `bitcoin_puzzle` e
`index_calculus_gpu`. São frentes de motor/performance (CUDA, ECDLP), não de
hipótese estatística. O loop assume o ciclo hipótese → pré-registro →
confirmação → veredito, que não descreve o trabalho delas. **Não são candidatas
a inscrição** — a exclusão é de desenho, não pendência.

## Prefixos reservados

`P-NNN` **sem prefixo** pertence ao `brain` (`AGENTS.md` §41). Nenhum lab pode
usá-lo. Colisão já ocorrida e documentada: `brain/propostas_arquivadas/P-003…`
e `P-004…` versus as propostas homônimas do lab `MER` — por isso a regra.

## Histórico de inscrições

- 2026-07-26 — `MER` inscrito na criação desta camada de governança. Era o único
  lab operando em loop; as regras nasceram dentro dele e foram promovidas a
  globais nesta data.
- 2026-08-02 — **`ICG` (`informacao_crivo_gaps`) criado e inscrito** por instrução
  explícita do dono no chat ("criar um lab para resolver as pendências e registrar
  para o diretor e o executor pegarem"). **Registro da exceção:** o freio do
  `labs/README.md` diz que o curador cria mas **nunca inscreve** — inscrever
  compromete orçamento e é decisão do dono. Aqui o dono decidiu na mesma
  instrução, então criação e inscrição vieram juntas; não é precedente para
  agente inscrever por conta própria.
  **Contadores começam em zero.** O histórico da pesquisa de origem
  (`brain/concluidas/coordenadas_primoriais/`, 58 resultados, C10–C61) foi
  produzido fora do protocolo do loop; contá-lo retroativamente falsearia
  orçamento e teto de exploração. Ele permanece resumido no `LOG_PESQUISA.md` do
  lab, seção "Evidência numérica herdada", **transcrito e ainda não regenerado**
  (§43).
- 2026-07-26 — **`IPR` e `STV` inscritos** por decisão do dono: são os labs
  principais de pesquisa no momento. Criado o esqueleto `pesquisa/` em ambos
  (estado, fila, briefings, notas, scratch, vereditos) e promovido
  `_governanca/ferramentas/veredito.js` a motor compartilhado — nenhum dos dois
  tinha script de veredito, e pelo Artigo 8.2 a ausência da ferramenta é trava,
  não dispensa.
  **Contadores começam em zero nos dois.** O histórico anterior (Exp01–Exp09 do
  `IPR`; 178 validações, 7 red teams e 1 claim do `STV`) foi feito fora do
  protocolo do loop; contá-lo retroativamente falsearia orçamento e teto de
  exploração. Ele permanece nos respectivos `LOG_PESQUISA.md`.
