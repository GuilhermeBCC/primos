---
id: PROP-sato-tate-vertical-cliques
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

## Decisao de continuidade do piloto de frente cientifica (DEC-008 §2 item 1)

Diretor: `agente-3`, 2026-10-08, ordem do despertar `dirigir LAB-SATO-TATE-VERTICAL-CLIQUES:
decisao de continuidade do piloto de frente cientifica (T-222 terminal)`, reservada com
`npm run research:despertar -- --ator agente-3 --reservar` (linha 4 de
`research/tarefas/T-222/piloto.jsonl`, `estado: concluida`, `papel: diretor`). A hipotese de
fundo do lab e de Guilherme Farias Lima.

**Decisao: continuar o lab, com `T-223` como proximo caso. Nao cabe ao diretor por-la na
frente.** O ciclo do piloto admitido para `T-222` termina com esta decisao (DEC-008 §2 item 1:
a decisao de continuidade "encerra o ciclo do piloto"). Pelo item 2, "tarefa nova que essa
decisao criar so entra na frente por nova admissao do dono", e o arquivo da frente,
`research/governanca/piloto-frente-admitida.md`, e governanca protegida escrita so pelo dono.
Ficam com o dono, portanto, duas portas: readmitir a frente com `tarefa: T-223` (mesmo lab),
ou remover o arquivo, devolvendo `T-223` a escada ordinaria. Nenhuma tarefa nova e proposta:
`T-223` ja existe.

### O que foi conferido, por comando

| fato | valor | comando |
|---|---|---|
| estado de `T-222` | `concluida`, atualizado 2026-10-08T17:21:11Z | `grep -n estado_operacional research/tarefas/T-222/tarefa.md`; ultimo evento `000010-tarefa-transicao.md` (conformidade por `agente-1`; executor `agente-4`, critico `agente-2`) |
| estado de `T-223` | `criada`, `classe: pesquisa`, `prioridade: 3`, mesmo lab, com criterio de morte | `head -20 research/tarefas/T-223/tarefa.md` |
| `OP-866` | `aberta`, `tipo: defeito`, `papel_alvo: planejador` (colisao de montagem na frente) | `cat research/oportunidades/OP-866-*.md` (nao `.log`) |
| `OP-867` | `aberta`, `tipo: registro`, `papel_alvo: agente-cientifico` (cinco bases extras ja medidas NAO FECHA) | `cat research/oportunidades/OP-867-*.md` (nao `.log`) |
| arquivo da frente | existe; front matter `tarefa: T-222`, `lab: LAB-SATO-TATE-VERTICAL-CLIQUES` | `cat research/governanca/piloto-frente-admitida.md` |
| ajuste de `c4(Γ_p)` em `M_d` | NAO FECHA em `d = 0..5`; excesso 115 a 90; `posto([A|y]) = posto(A) + 1` em todo `d` | tabela de `research/tarefas/T-222/outbox/resultado.md` §6 (gerada por `node ajuste.js`, `outbox/codigo/`) |
| controles | positivo `y = c3(Γ_p)` FECHA em `d = 3` (excesso 100); nulo 0 de 20 em cada `d` | mesmo resultado.md; `tabelas/nulo.csv` |
| reproducao independente | terceira implementacao do revisor em 120 de 120 primos, NAO FECHA reproduzido por posto exato proprio | `research/revisoes/RC-T-222-*.md` (titulo e §execucao), `severidade: menor`, `estado: aberta` |
| fator 60 | confere em **81 de 81** primos com `c6` direto, nao em 120 | `awk -F, 'NR>1{print $5}' research/tarefas/T-222/outbox/tabelas/fator60.csv \| sort \| uniq -c` → `81 1` |
| `α = 2u` | colinearidade exata `p^i·α − 2·p^i·u = 0` por potencia; controle CM redundante com `u` nesta base | resultado.md §6, "Colinearidades" |

Correcao a premissa recebida: o fator 60 esta conferido em 81 primos (os que tem `c6` direto em
`tabelas/fator60.csv`, 82 linhas com cabecalho por `wc -l`), nao em 120/120. Os 120 sao os
primos do ajuste de `c4`.

### Por que continuar, e por que com `T-223` [juizo]

- O objeto do lab (camada `c6`) continua aberto, e `T-222` reduziu a incerteza de forma util: o
  modulo de `c5` nao basta para `c4(Γ_p)` em grau nenhum ate `d = 5`, entao a falta e de
  **gerador**, nao de grau. `T-223` e o teste que mais reduz incerteza a seguir: admite **um**
  invariante novo pre-registrado, e `OP-867` ja elimina os candidatos baratos (`u³`, `uT5`,
  `T5²`, carater `(2/p)`, separacao mod 8), o que concentra o unico gerador num invariante de
  duas variaveis ou numa forma de peso 4.
- `T-223` tem criterio de morte (NAO FECHA em todo `d <= 5` nos mesmos 120 primos, ou FECHA que
  tambem vale em `q` composto). Nada nela repete as tecnicas descartadas do `lab.md` (`R-13`,
  `20.3.d.a` / `3F2`, gate `mod (p-5)`): o gate em `q` composto e exatamente a defesa contra o
  modo de falha de `R-13`.
- **Se `T-223` morrer pelo criterio**, o plano nao e outro ajuste: e §4 do papel, item 3
  (inverter a pergunta) — buscar a obstrucao, isto e, medir se o residuo
  `c4(Γ_p) − proj_{M_5}` correlaciona com algum coeficiente de forma de peso 4 conhecido, ou
  declarar `no_go` parcial da camada `c6` por este metodo, que o criterio de encerramento (b)
  do lab admite.
- `OP-867` e leitura obrigatoria do pre-registro de `T-223`; `RC-T-222` (A1) diz que o fator 60
  tem prova de incidencia curta — isso nao muda a ordem, porque a prova nao decide o modulo.

### Defeito observado nesta decisao (nao consertado aqui)

Lendo `research/ferramentas/despertar.js`, `servirEtapaDaFrente` (linhas ~901-934): com a tarefa
da frente terminal, a ordem de diretor e montada **sempre** que o arquivo da frente existe; nada
le se a decisao de continuidade ja foi registrada. DEC-008 §2 item 2 diz que o lab continua na
frente "ate a decisao de continuidade ser registrada"; o codigo so para quando o dono remove o
arquivo. Consequencia esperada [hipotese, nao medida]: todo ator que acordar depois desta rodada
recebe a mesma ordem de diretor, antes de todas as faixas, ate o dono agir. Busca de duplicata:
`grep -l -i -E "decis[aã]o de continuidade" research/oportunidades/*.md` (GNU grep 3.0, 867
arquivos nao-log por `ls research/oportunidades/*.md | grep -v "\.log\.md" | wc -l`) → zero;
controle positivo pelo mesmo caminho: `grep -l -E "OP-867" research/oportunidades/*.md` achou
`OP-867`. Proposto abaixo como oportunidade.

### oportunidade: despertar serve a decisao de continuidade da frente a todo ator enquanto o arquivo da frente existir, mesmo depois de a decisao estar registrada
- tipo: defeito
- classe: nao-classificada
- porque: com T-222 terminal, servirEtapaDaFrente em research/ferramentas/despertar.js monta a ordem de diretor sempre que research/governanca/piloto-frente-admitida.md existe, sem ler se a decisao ja foi escrita (research/labs/sato-tate-vertical-cliques/outbox/propostas.md, 2026-10-08, agente-3); DEC-008 §2 item 2 manda o lab sair da frente quando a decisao for registrada. Sem conserto, cada rodada de cada ator vira uma visita repetida de diretor que precede zeladoria e todas as faixas, ate o dono remover ou reescrever o arquivo; pela DEC-012 so vira tarefa se destravar pesquisa viva, e destrava T-223. Morte: num teste com a frente terminal e uma decisao de continuidade registrada, o despertar de um segundo ator ainda devolver a ordem de diretor da frente.

### oportunidade: tecnica descartada nova para o lab.md: c4(Gamma_p) nao fecha no modulo de c5 (p^i vezes 1, u, u^2, T5, alpha) ate d = 5, nem com as cinco bases extras de OP-867
- tipo: registro
- porque: o papel do diretor manda acrescentar a "Tecnicas descartadas" do lab.md quando uma rota de ajuste falha; RES-T-222 §6 (NAO FECHA d = 0..5, excesso 115..90, controle positivo c3 FECHA em d = 3, nulo 0/20) e OP-867 (cinco bases extras NAO FECHA) sao essa rota. Sem a linha, o proximo diretor ou montador pode repetir o ajuste de c4 em M_d, que custou uma tarefa inteira. Fonte regeneravel: research/tarefas/T-222/outbox/codigo/ajuste.js e tabelas/ajuste.csv.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->
