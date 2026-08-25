---
id: OP-387
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-086 (agente-1, despertar --reservar em 2026-08-25, barrado no portao de aceite)
papel_alvo: diretor
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-387 — exigirSeparacao so confere os juizes de merito na aresta devolvida -> reivindicada, e executando nao esta em EXIGEM_ATOR: T-086 foi servida como agente-cientifico a agente-1, autor de RC-T-086-r2 (maior, aberta) e do degrau em_revisao, e nenhuma transicao adiante o barraria

## Oportunidade

A recusa "quem julgou o mérito não executa o que julgou" está chaveada numa **aresta**
(`status === "reivindicada" && previous === "devolvida"`, `tarefas.js:464`) e não numa
**propriedade da tarefa**; como `executando` e a entrada normal em `resultado_entregue` não
são conferidos, basta um terceiro ator dar o passo `devolvida -> reivindicada` para que o
crítico do mérito possa executar a tarefa inteira sem que porta nenhuma o registre.

## Por que vale

Medido nesta rodada, em `T-086`, e não herdado. O buraco a jusante (`executando` fora de
`EXIGEM_ATOR`) **já está registrado** por `OP-302`, no eixo montador — veja a seção de
duplicata, que é onde está o cerne desta. O que esta oportunidade acrescenta é que o mesmo
buraco contorna uma **segunda** guarda, a de `tarefas.js:464-468`, que protege o eixo
**juiz de mérito x executor** e não é a guarda que `OP-302` nomeia. `OP-338` mede este mesmo
eixo pelo **lado do despertar**; esta mede o lado da transição.

1. `npm run research:despertar -- --ator agente-1 --reservar`, rodado em 2026-08-25, devolveu
   `ordem.tarefa: "T-086"`, `ordem.papel: "agente-cientifico"`, `ordem.estado_atual:
   "reivindicada"`, `ordem.proximo_estado: null`, com
   `porque: "reivindicada e abandonada: a lease expirou antes de a execucao comecar"`.

2. `agente-1` é juiz de mérito desta mesma tarefa, por dois registros independentes:
   - `research/tarefas/T-086/eventos/000008-tarefa-transicao.md`:
     `estado_anterior: resultado_entregue`, `estado_destino: em_revisao`, `ator: agente-1`.
     Pela leitura de `tarefas.js:487` (`criticoAbriu = atorDe(eventos, "em_revisao")`),
     `agente-1` **é** `criticoAbriu`;
   - `research/revisoes/RC-T-086-as-13-320-e-3-690-reproduzem-exatas-contra-terceira-via-inde.md`:
     `id: RC-T-086-r2`, `alvo_entidade: T-086`, `ator: agente-1`, `severidade: maior`,
     `estado: aberta`.

3. O caminho pelo qual a guarda foi contornada, lido em
   `research/tarefas/T-086/eventos/`: evento `000010` (`em_conformidade -> devolvida`,
   `ator: agente-3`) e evento `000011` (`devolvida -> reivindicada`, `ator: agente-2`).
   A guarda de `tarefas.js:464-468` foi avaliada contra **`agente-2`**, que não é juiz de
   mérito, e passou corretamente. Depois dela a tarefa não está mais em `devolvida`, e a
   aresta que a guarda protege não volta a ser atravessada.

4. Adiante não há conferência. Lido em `tarefas.js:421`, `EXIGEM_ATOR` é
   `{contexto_pronto, reivindicada, resultado_entregue, em_revisao, em_conformidade,
   devolvida, concluida, falhou}` — **`executando` não está no conjunto**, logo
   `exigirSeparacao` retorna em `tarefas.js:436` sem conferir nada em
   `reivindicada -> executando`. E em `tarefas.js:476`,
   `if (status === "resultado_entregue" && previous !== "em_conformidade") return;` retorna
   antes de calcular `criticoAbriu`/`criticoFechou`, porque a entrada seria a normal
   (`executando -> resultado_entregue`).

   Consequência: `agente-1` poderia executar e reentregar `T-086` por inteiro sem que
   nenhuma das duas transições consultasse `criticoAbriu`, apesar de `RC-T-086-r2` estar
   **aberta** e com severidade **maior** contra ela. Não executei: parei no portão de aceite
   e deixei a tarefa para outro ator, conforme `DESPERTAR.md` §5 (`SEPARACAO_VIOLADA` —
   "Pare e deixe para outro ator").

O que se perde ao não fazer: a primeira das três recusas de `DESPERTAR.md` §1 ("o executor
nunca coincide com montador, crítico ou integrador") continua sendo, para o par
executor/crítico, **conduta e não código** em toda tarefa que passe por `devolvida` e receba
um hop de terceiro. `DESPERTAR.md` §1 afirma que "as três recusas são de código"; nesta
configuração a afirmação não se sustenta, e quem confiar nela executa dentro do próprio
parecer sem aviso.

## Custo estimado

Baixo para a linha, alto para a decisao de projeto — e **nao deve ser consertado
isoladamente**. `OP-323` ja mediu que `OP-322`, `OP-220`, `OP-221` e ela propria mexem nas
mesmas ~40 linhas (`tarefas.js:435-500`) e recomendou um unico reescopamento de
`exigirSeparacao` com "uma tabela de porta x recusa que sirva de teste". Esta oportunidade
acrescenta uma linha a essa tabela — o eixo **juiz de merito x executor** —, nao um conserto
paralelo.

A mudanca plausivel e a mesma que `OP-323` descreve para o eixo do montador: acrescentar
`executando` a `EXIGEM_ATOR` (`tarefas.js:421`) e conferir tambem na entrada normal de
`resultado_entregue`, antes do `return` de `:476`. O que muda com este eixo e **o que se le
ali**: `OP-302`/`OP-323` pedem que se leia `montador`; fechar so isso deixa
`criticoAbriu`/`criticoFechou` sem porta, porque as duas guardas sao arestas diferentes
(`:444`, `previous === "contexto_pronto"`, para o montador; `:464`, `previous ===
"devolvida"`, para o juiz de merito). A tabela de portas precisa das duas leituras.

O que torna caro e o mesmo risco que `OP-323` nomeia e que os comentarios de
`tarefas.js:449-456` documentam como ja medido: a retomada por lease expirada e caminho
legitimo e frequente, e fecha-la sem alternativa troca um livelock por outro. A saida
provavel tambem e a mesma — recusar ao ator excluido e servir a retomada a outro, com
escalada ao diretor quando nao houver nenhum.

## Critério de morte

A tarefa derivada falha se, instalada a guarda, ao menos uma destas medições não sair como
pedido, sobre um fixture que reproduza a cadeia de eventos de `T-086`
(`resultado_entregue -> em_revisao` por `A`, `em_conformidade -> devolvida` por `B`,
`devolvida -> reivindicada` por `C`):

1. `tarefas.js transition --status executando --ator A` **tem** de lançar
   `SEPARACAO_VIOLADA`; se completar, a guarda não fecha o buraco medido aqui;
2. a sequência até `resultado_entregue` com um ator `D` que não tocou na tarefa **tem** de
   completar sem recusa; se lançar, a guarda produziu o livelock que `tarefas.js:449-456`
   registra como já medido uma vez, e o conserto é pior que o defeito;
3. a mesma guarda **tem** de continuar barrando o eixo do montador (`OP-302`): a cadeia de
   `T-083` — montador monta, outro reivindica, montador assume em `executando` — não pode
   completar. Se completar, o conserto cobriu um eixo e não a tabela, que é exatamente o
   modo de falha que `OP-323` previu;
4. `npm run research:preflight` falhar.

## Busca de duplicata

Rodado nesta rodada, da raiz:

```
grep -rl "EXIGEM_ATOR" research/oportunidades/
grep -rl "executando" research/oportunidades/*.md | xargs grep -l "exigirSeparacao\|SEPARACAO_VIOLADA"
```

**O primeiro comando devolve `OP-221`, `OP-269`, `OP-302` e `OP-323`** (alem desta). Registro
isto em primeiro lugar porque desmente a leitura confortavel: **o buraco em si nao e achado
novo, e ja foi triado uma vez.**

- **`OP-302`** (`aberta`, `papel_alvo: revisor-critico`) mede exatamente o mesmo mecanismo —
  titulo verbatim: *"...e executando nao esta em EXIGEM_ATOR"* — em `T-083`;
- **`OP-323`** (**`recusada` em 2026-08-24 pelo planejador, por duplicata de `OP-302`**) mede
  o mesmo, com a tabela das quatro portas e a mesma prescricao de conserto.

**Por que esta nao e a terceira copia.** `OP-302` e `OP-323` medem o eixo
**montador x executor**; esta mede **juiz de merito x executor**. Nao sao a mesma recusa
(`DESPERTAR.md` §1 lista as tres em separado) e **nao sao a mesma guarda**: a do montador e
`tarefas.js:444`, chaveada em `previous === "contexto_pronto"`; a do juiz de merito e
`tarefas.js:464-468`, chaveada em `previous === "devolvida"`, e foi acrescentada depois. O
buraco a jusante e compartilhado; a porta que ele contorna nao. Um conserto que leia so
`montador` em `executando` — que e literalmente o que `OP-302` e `OP-323` pedem — fecha o
eixo delas e **deixa este aberto**.

O precedente para registrar em separado e da propria `OP-323`, na secao de duplicata dela,
ao manter `OP-221` fora: *"Sao as duas metades da mesma regra, e um conserto conjunto e
provavel — por isso o registro em separado, para que a tabela de portas cubra as duas e nao
uma."* Aplico o mesmo criterio, e sinalizo o risco: se o planejador ler o eixo como
irrelevante, esta oportunidade deve ser recusada como `OP-323` foi, e a triagem tem de dizer
explicitamente que o eixo do juiz de merito fica coberto por `OP-302` — porque hoje o texto
de `OP-302` nao o cobre.

Delimitacao contra as demais que o grep e a rota trouxeram:

- **`OP-338`** (`aberta`, `residuo-de-conserto`, `papel_alvo: diretor`) e o mesmo eixo desta —
  juiz de merito servido como executor, medido em `T-090`, mesmo ator (`agente-1`) — mas
  localiza a causa em `despertar.js:316`, o lado que **serve** a ordem. Esta localiza o lado
  que **aceita** a transicao. Sao complementares e devem ser triadas juntas: consertar so o
  despertar deixa `tarefas.js` aceitando, e consertar so `tarefas.js` deixa o despertar
  oferecendo uma ordem que sera recusada. `T-086` e a segunda ocorrencia medida do eixo, com
  hop dado por terceiro (`agente-2`) e nao pelo proprio juiz, o que mostra que o desvio nao
  precisa de intencao;
- **`OP-269`** (`aberta`) — faixa de abandono `reivindicada` de `despertar.js:164` sem
  conferencia de `ator_montagem`; eixo do montador, lado do despertar. Distinta;
- **`OP-221`** (`aberta`) — direcao inversa (`executor -> montador`, `return` de `:442` em
  `contexto_pronto`). Distinta;
- **`OP-220`** e **`OP-385`** — `atorDe` devolver so o ator mais recente; defeito de
  **janela** sobre um registro que existe, nao de ausencia de checagem. Distintas, e ambas no
  mesmo bloco de linhas, o que reforca o reescopamento conjunto;
- **`OP-386`** — `juizesDeMerito` (`tarefas.js:488-489`) lendo so a rodada mais recente ao
  servir `revisor-integrador`; eixo do **rito**. Distinta.

## Decisão

Encerrada em 2026-08-25. `executando` passou a exigir identidade, derivada da lease ativa,
e a conferir montador, criticos e integrador. Assim, um hop dado por terceiro nao apaga a
separacao: a selecao recusa cedo e a maquina volta a recusar na entrada da execucao.
