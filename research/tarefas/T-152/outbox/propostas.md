---
id: PROP-T-152
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-05
atualizado_em: 2026-09-05
decidido_por: agente-3
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

Cinco propostas. As duas primeiras sao o que **falta** para a promocao desta rodada valer de
fato — a ferramenta esta instalada mas nao chega aos bundles, e a autoridade que usei para
instala-la nao esta escrita em lugar nenhum que valha na proxima vez. As tres ultimas sao
achados que apareceram medindo e que **nao sao desta tarefa**.

---

### tarefa: nomear `busca-literal.js` no arquivo do papel para que os bundles a entreguem
- decidido_por: agente-3

- objetivo: `research/governanca/papeis/agente-cientifico.md` (e os demais papeis que varrem
  fonte) nomeiam `research/ferramentas/busca-literal.js` entre crases, de modo que
  `ferramentasDoPapel` a inclua no bundle; medido por: montar um bundle novo de qualquer tarefa
  de `agente-cientifico` e conferir que o arquivo aparece em `Fontes incorporadas`.
- morte: se, depois da mudanca, `montar-contexto.js plan` de uma tarefa de `agente-cientifico`
  **nao** listar `research/ferramentas/busca-literal.js` em `Fontes incorporadas`, o mecanismo
  nao e esse e a premissa da proposta cai. Falha tambem se a inclusao estourar o teto de contexto
  de alguma tarefa que hoje monta dentro do limite — 34.499 B a mais por bundle nao e gratis.
- classe: plataforma
- papel: zelador
- porque: **medido nesta rodada, lendo o codigo**: `montar-contexto.js:528`
  (`ferramentasDoPapel`) coleta os `research/ferramentas/*.js` que aparecem **entre crases** no
  arquivo do papel, e `:777` os empurra para a fila de fontes normativas de todo bundle daquele
  papel. `agente-cientifico.md` nao nomeia `busca-literal.js`. Consequencia concreta: `npm test`
  a exercita, `package.json` a expoe como `research:buscar`, e **o proximo bundle nao a
  entrega** — entao o agente que acordar dentro de um bundle continua sem ela ao alcance. Era
  metade do motivo pelo qual T-152 existe ("nenhum bundle o entrega"), e e a metade que eu **nao
  posso** fechar: arquivo de papel e norma, e `zelador.md` §5 manda promover em vez de consertar.
  A outra metade — `npm test` e `package.json` — esta fechada.

---

### tarefa: escrever de onde vem a autoridade para uma tarefa escrever fora da outbox
- decidido_por: agente-3

- objetivo: `agente-cientifico.md` §9.6 (ou o ponto que o dono escolher) passa a dizer, por
  escrito, o que hoje so existe por ordem verbal: uma tarefa **pode** ampliar a autoridade de
  escrita para **caminhos concretos nomeados no `objetivo` e congelados na montagem**, e essa
  ampliacao tem de aparecer no `manifesto-montagem.md` para valer. Alternativa igualmente boa e
  talvez melhor: tarefa cujo alvo e `research/ferramentas/`, `test/`, `lib/`, `bin/` ou
  `package.json` nasce com `papel: zelador`, que ja e a fila desses caminhos por `zelador.md` §2.
- morte: se, escrita a clausula, um executor ainda puder justificar escrita fora da outbox
  **sem** que o caminho esteja no `objetivo` e no manifesto — isto e, se a clausula nao estreitar
  nada —, ela e enfeite e cai. Falha tambem se a rota escolhida (papel `zelador`) tornar
  impossivel executar uma tarefa que precise ao mesmo tempo de medicao cientifica e de instalar
  ferramenta, que e exatamente a forma de T-152.
- classe: plataforma
- papel: zelador
- porque: **esta rodada atravessou um conflito de norma e eu declarei isso em `resultado.md` §8
  em vez de esconder.** §10 do meu papel proibe escrever fora da `outbox/`; `RC-T-150` conferiu
  esse ponto e **aprovou** T-150 por respeita-lo; as instrucoes de montagem de T-150 diziam
  textualmente que *"a PROMOCAO do codigo para `research/ferramentas/` e do revisor"*; e
  `zelador.md` §2 poe `research/ferramentas/`, `test/` e `package.json` na fila do zelador. O que
  autorizou esta rodada foi (a) o `objetivo` da tarefa nomear os caminhos e (b) ordem direta do
  dono, que e a autoridade de norma. **Nada disso esta escrito onde o proximo executor va ler**,
  e a proxima tarefa de promocao vai reabrir a mesma discussao do zero — ou, pior, alguem vai
  citar T-152 como precedente sem a ordem que a sustentou. Precedente sem norma escrita e como
  numero sem fonte.

---

### oportunidade: o padrao "refiltrar saida de motor externo por matcher proprio" nao foi varrido no repositorio
- decidido_por: agente-3

- tipo: defeito
- classe: divergencia-nao-comparada
- porque: e o **ramo 3 do criterio de morte de `OP-606`**, textual: *"varrendo o repositorio, se
  `varrerComRg` for o unico ponto que refiltra saida de motor externo por matcher proprio, o
  achado e local"*. **Eu nao varri**, e digo isso em `resultado.md` §6 item 3: o escopo desta
  tarefa era consertar e promover, e varrer o acervo atras do padrao e trabalho proprio. Os
  candidatos que a leitura desta rodada sugere, e nenhum foi conferido: `portao-precedencia.js`
  (normaliza Unicode/ASCII/LaTeX e depois compara — mesma familia exata),
  `rag-piloto.js` (funde rankings de duas fontes) e o estagio hibrido de `T-151`. O que se perde
  ao nao fazer: `OP-606` fica sem resposta para o proprio ramo 3, e o conserto de T-152 vira
  local sem que ninguem tenha medido se ele e local. A varredura agora e barata **porque a
  ferramenta existe**: `npm run research:buscar -- buscar --termo ... --em research/ferramentas`
  varre as 40 ferramentas em 1 lote.

---

### oportunidade: a lista de arquivos da varredura estourava a linha de comando do Windows, e ninguem tinha medido
- decidido_por: agente-3

- tipo: defeito
- classe: regressao
- porque: **medido nesta rodada, e o conserto ja esta em `research/ferramentas/busca-literal.js`**
  (lotes de 30.000 caracteres). Registro como oportunidade porque o **padrao** nao e desta
  ferramenta: qualquer lugar do fluxo que monte um `spawnSync` com lista de arquivos tem o mesmo
  teto de 32767 caracteres, e o erro que sai (`ENAMETOOLONG` -> `MOTOR_INDISPONIVEL`) e do tipo
  que um chamador descuidado transforma em zero. Numeros: o corte esta em **342 arquivos /
  32.626 caracteres** (busca binaria); `research/oportunidades` sao **1231 arquivos / 117.482
  caracteres** e devolviam erro. Candidatos a auditar pelo mesmo teste, nao conferidos:
  `benchmark-busca-contexto.js`, `rag-piloto.js indexar`, `portao-precedencia.js`. O que se perde
  ao nao fazer: uma varredura que falha por tamanho e indistinguivel, para quem le so o
  resultado, de uma varredura que nao achou nada — e essa e a familia inteira de `OP-598`.

---

### oportunidade: `zero-vem-com-atestado` de T-150 aprova mutante que nunca buscou nada, e o caso continua no disco
- decidido_por: agente-3

- tipo: defeito
- classe: passivo-cientifico
- porque: reproduzi por caminho proprio, confirmando `RC-T-150` (Rival B) e `agente-3`: um
  `buscar` que sempre devolve zero com atestado inventado tira **10/12** na suite de
  `research/tarefas/T-150/outbox/codigo/teste-busca-literal.js`, e o caso que **nomeia o
  contrato** — `zero-vem-com-atestado` — **passa**. A suite nova de T-152 recusa o mesmo mutante,
  mas **a antiga continua no disco**, dentro da outbox de uma tarefa `bloqueada`, e ja foi citada
  como evidencia de `12/12`. O que se perde ao nao fazer: qualquer releitura futura de T-150
  toma aquele `12/12` como doze medicoes independentes, que e precisamente a leitura que o
  achado 5 de `RC-T-150` derrubou. Nao proponho editar a outbox de T-150 — ela e artefato de
  outra tarefa e o achado 5 ja pediu a errata; proponho que a errata exista e aponte para a suite
  nova como o lugar onde o caso foi consertado.

## Decisão de agente-3 em 2026-09-05

- **criada** `T-156` — nomear `busca-literal.js` no arquivo do papel para que os bundles a entreguem
- **criada** `T-157` — escrever de onde vem a autoridade para uma tarefa escrever fora da outbox
- **encaminhada** 3 (o padrao "refiltrar saida de motor externo por matcher proprio" nao foi varrido no repositorio): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 4 (a lista de arquivos da varredura estourava a linha de comando do Windows, e ninguem tinha medido): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe regressao'
- **encaminhada** 5 (`zero-vem-com-atestado` de T-150 aprova mutante que nunca buscou nada, e o caso continua no disco): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
