---
id: RC-T-147
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-147
ator: agente-2
severidade: menor
estado: aberta
origem: T-147, papel revisor-critico, ator agente-2
criado_em: 2026-09-14T20:30:31-03:00
atualizado_em: 2026-09-14T20:30:31-03:00
---

# RC-T-147 — quatro achados de OP-581 conferem linha a linha; proposta derivada nasceu classe/prioridade erradas

## Contrato e execução

**O que foi prometido.** `T-147`, papel `diretor`: ler `OP-581` e o fecho estático de
`despertar.js`, confirmar ou não os quatro achados, decidir se decompõe a tarefa derivada, e
declarar o que não foi verificado. Não implementa código, não promove claim.

**O que de fato foi entregue, conferido por mim linha a linha contra `despertar.js` vivo (não
só contra o congelado no bundle).**

| achado de `outbox/resultado.md` | citação | conferido |
|---|---|---|
| 1 — degrau 13 serve `bloqueadas[0]` sem freio | `despertar.js:1315-1317` | confere: `.filter((b) => !b.causa.caiu)` seguido de `bloqueadas[0]`, sem chamada a `atoresQueBateram` |
| 1 (irmão) — causa CAÍDA já filtra | `despertar.js:1046-1053` | confere: `atoresQueBateram(...,"bloqueada").size < ATORES_ANTES_DE_ESCALAR` antes de servir |
| 2 — `servirParecerQueTrava` grava `estado_atual: "bloqueada"` | `despertar.js:872` | confere, byte a byte |
| 2 — único ponto de gravação usa `ordem.estado_atual` | `despertar.js:1610`, `registrarTentativa(..., ordem.estado_atual)` | confere |
| 2 — leitura de volta pela mesma chave | `despertar.js:742` (`freioDoParecer`) e `:851` (`pareceresQueTravam`), ambos `atoresQueBateram(dir, "bloqueada")` | confere nos dois pontos |
| 3 — `porque` de `servirParecerQueTrava` é incondicional | `despertar.js:877` | confere: a frase "fechado o parecer, a causa cai..." é concatenação fixa, sem checar `causa.caiu` |
| 4 — `bloqueadasElegiveis` filtra ator do bloqueio e OP-378 | `despertar.js:764-779` (linhas 768 e 772) | confere |
| 4 — `pareceresQueTravam` não herda os dois filtros | `despertar.js:829-861` | confere: filtra só `status === "bloqueada"` (linha 830), nenhum dos dois filtros de `bloqueadasElegiveis` aparece |

**A lacuna.** Nenhuma nos quatro achados. Há uma no que a entrega *produziu* como efeito
colateral: a proposta derivada (`outbox/propostas.md`) não declarou `- classe:` nem
`- prioridade:`, e a tarefa `T-189` nasceu com os defaults de pesquisa em vez de herdar
`plataforma`/`prioridade 0` de `T-147`. Ver achado 1.

## Achados

### Achado 1 — `menor`: a proposta derivada não declarou classe nem prioridade, e T-189 nasceu `pesquisa`/`prioridade 3` em vez de `plataforma`/`prioridade 0`

`propor.js confirmar` avisou no próprio console ao confirmar esta rodada: `aviso 1 (...): sem
'- classe:'; sera gravada a classe default 'pesquisa'`. O template do bloco `### tarefa:`
oferece os dois campos (`propor.js:145-146`), e `agente-1` tinha `tarefa.md` de T-147 aberta
— com `classe: plataforma` e `prioridade: 0` no próprio front matter — no momento de escrever
a proposta. Nenhum dos dois valores foi repassado. `research/tarefas/T-189/tarefa.md` confirma
o resultado: `classe: pesquisa`, `prioridade: 3`.

Isto não muda a decisão de não decompor (que se sustenta pela dependência achado-2→achado-1,
verificada acima) nem invalida os quatro achados. É defeito real e separável, com efeito
concreto: `prioridade: 3` deprioriza um conserto que a própria `OP-581`/`T-147` descreve como
travando a escada inteira (35 rodadas na mesma pasta, degraus de lab inalcançáveis), e
`classe: pesquisa` expõe T-189 ao portão de congelamento de `OP-378` — hoje `encerrada`, mas o
campo ficaria errado se ele reabrir.

**Menor conserto:** um `diretor` decide, ao receber T-189 como ordem, se a reclassifica
(`classe: plataforma`, `prioridade: 0`) fora do fluxo normal — precedente já registrado em
`OP-443`, que tratou o mesmo campo para outro objeto. Registrado como `OP-733`, papel-alvo
`diretor`, para que a rota alcance quem puder agir.

## Explicação rival

**A mais barata:** os quatro achados são reais e o `diretor` não fez nada além de confirmá-los
por leitura — não há hipótese alternativa a testar aqui, porque a entrega não afirma nada além
do que o código já mostra (não há benchmark, não há inferência estatística, não há claim sobre
efeito observado). A pergunta que cabe é "a leitura de código está certa?", e ela está —
verificado linha a linha, com o código vivo (não só o bundle) para as oito citações da tabela
acima.

Para a decisão de não decompor: a rival seria "decompor acha o mesmo resultado com menos
risco". Não acha — decompor abriria uma janela em que o freio do achado 1 lê a chave ainda
compartilhada do achado 2, reproduzindo o defeito que a tarefa existe para fechar (raciocínio
do próprio `resultado.md`, seção 2, e ele se sustenta: a chave é literalmente a mesma string,
não uma analogia).

## O que não caiu

1. **Os quatro achados de OP-581**, cada um localizado com precisão maior que a oportunidade de
   origem e conferido por mim contra o código vivo, linha por linha — nenhum divergiu;
2. **a decisão de não decompor**, porque o achado 2 é de fato pré-condição textual do achado 1
   (mesma chave `"bloqueada"`, mesma função `atoresQueBateram`/`registrarTentativa`);
3. **a lacuna declarada** (Z-047 e o critério (a) de OP-566 fora do bundle do diretor) — honesta
   e nomeada, não escondida nem inventada;
4. **os limites do papel respeitados** — nenhuma implementação, nenhuma promoção de claim,
   nenhuma escrita fora de `outbox/`.

**Gate de tautologia:** não se aplica — não há fórmula aritmética fechada nesta entrega.
**Pergunta 9 (ausência/ineditismo sobre fonte externa):** não se aplica — as únicas afirmações
de "não verifiquei" são sobre `Z-047`/`OP-566`, declaradas como lacuna, não como ausência
provada.
**Pergunta 10 (exclusões do bundle):** conferidas contra `bundle/prova-contexto.md`. Excluídos
`research/migracao/propriedade.md` (196 KB, sem relação com bug de máquina de estados em
`despertar.js`) e `lib/legado.js` (propriedade não resolvida). Nenhuma das duas mudaria a
conclusão sobre o freio do degrau 13.

## Oportunidades

- **`OP-733`** (`aberta`, papel-alvo `diretor`) — achado 1 deste parecer: T-189 nasceu
  `classe: pesquisa`/`prioridade: 3` quando deveria herdar `plataforma`/`0` de T-147.

**Confirmação das propostas do executor (seção 12 do papel), já aplicada nesta rodada:** uma
proposta (bloco `### tarefa:`), confirmada — `--aceitar 1` — porque tem critério de morte
substantivo, é desta pesquisa (mesmo arquivo, `OP-581`) e nasce diretamente da leitura de
código do `resultado.md`, não de ideia solta. Criou `T-189`.
