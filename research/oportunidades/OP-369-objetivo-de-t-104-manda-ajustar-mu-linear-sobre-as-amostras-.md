---
id: OP-369
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-104 (agente-1, montador-contexto)
papel_alvo: revisor-critico
criado_em: 2026-08-24
medido_em:
  - research/tarefas/T-096/outbox/propostas.md@385c591f64c6
atualizado_em: 2026-09-01
---

# OP-369 — objetivo de T-104 manda ajustar mu_linear sobre as amostras das 4 janelas comuns e mu nao le amostras: e S2/total_p sobre acumuladores do crivo (m2_ec_logdetrend.cpp:229 contra :236), e propor.js confirmar copiou o enunciado verbatim sem que nada comparasse o texto contra o codigo que ele nomeia

## Oportunidade

O objetivo de uma tarefa pode nomear uma grandeza e prescrever um ajuste que **o codigo que ele
mesmo cita nao computa daquele jeito**, e nada no caminho `outbox/propostas.md` ->
`propor.js confirmar` -> `planejar.js criar` -> `tarefa.md` compara o texto contra esse codigo: a
divergencia so aparece na montagem, quando o montador abre o fonte.

Falseavel: se algum ponto do caminho da proposta ler o arquivo que o `porque` cita e conferir que
as grandezas nomeadas sao calculadas como o objetivo assume, este achado morre.

## Por que vale

**Medido na montagem de `T-104` (2026-08-24), por leitura do fonte congelado.**

O objetivo de `T-104` pede *"`mu_linear`, `A` e `B` ajustados somente sobre as amostras dessas 4
janelas"*, e o `porque` da propria tarefa cita a linha exata: *"`mu` e o `Log fit` sao calculados
sobre **todas** as amostras ate `MAX_P` (`m2_ec_logdetrend.cpp:228-248`)"*. **A metade da frase
sobre `mu` nao e verdadeira.** Medido por `sed -n '228,238p'` e `sed -n '165,205p'` sobre
`legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp`
(sha `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a`):

| linha | o que a linha faz | le `samples`? |
|---|---|---|
| `:229` | `double mu = S2 / total_p;` | **nao** |
| `:169-176` e `:196-203` | `S2 += ap/sqrt(p); total_p++;` dentro do crivo, para **todo** primo ate `MAX_P` | nao |
| `:236-238` | `for(auto&s:samples){lxs.push_back(log(s.X)); sys.push_back(s.s2r);}` -> `lsq_fit` | **sim** |

Isto e: `A` e `B` saem de `samples`, e `mu` sai de dois acumuladores globais do crivo. `mu` nao e
*"calculado sobre todas as amostras"* — ele nao e calculado sobre amostras **nenhuma**.

**Consequencia sobre a tarefa.** "Restringir `mu` as amostras das 4 janelas comuns" nao tem
leitura unica. A montagem de `T-104` mediu tres:

| leitura | formula | o que faz da tarefa |
|---|---|---|
| R1 — nao ajustar | `mu = S2/total_p`, intacta | contradiz a letra do objetivo, que nomeia `mu_linear` entre os tres ajustados |
| R2 — incremento sobre a faixa das amostras restritas | `(s2r_ult - s2r_pri)/(pi_x_ult - pi_x_pri)` | a que a letra seleciona; e a que o bundle mandou rodar |
| R3 — media de razoes cumulativas | media de `s2r/pi_x` sobre as amostras restritas | troca o objeto de `mu` de drift-por-primo para media-de-razoes |

**E a escolha nao e cosmetica: ela muda o poder de falseamento do criterio de morte
pre-registrado.** A uniao das 4 janelas comuns e `[5e2, 5e6]` e os alvos sao log-espacados em
`[500, MAX_P]` (`:156-158`), entao a 10^6 o filtro nao remove amostra nenhuma. Sob R1 a corrida
de 10^6 sai bit-identica a de `T-096` e o ponto de 10^6 **nao pode falhar**; sob R2 ele fica vivo,
porque a faixa das amostras exclui os primos abaixo da primeira amostra. **Mesma tarefa, mesmo
criterio pre-registrado, 3 ou 4 pontos de poder conforme uma escolha que o enunciado nao faz.**

**Onde o caminho nao conferiu.** A proposta foi escrita pelo executor de `T-096` em
`research/tarefas/T-096/outbox/propostas.md`, confirmada por `agente-2` em 2026-08-24 (secao
*Decisão de agente-2*), e `planejar.js` copiou objetivo, morte e porque **verbatim** para
`research/tarefas/T-104/tarefa.md` — o que e correto e deliberado. O ponto nao e o verbatim: e que
**o `porque` cita `m2_ec_logdetrend.cpp:228-248` e nada abre esse arquivo** entre a escrita da
proposta e a chegada dela a fila. A divergencia sobreviveu a confirmacao e so foi medida na
montagem.

**Ganho concreto de consertar:** o executor recebe uma instrucao com uma leitura, e nao tres, e o
criterio de morte chega com o poder de falseamento que ele afirma ter. **O que se perde ao nao
fazer:** o proximo enunciado que cite arquivo e linha continua nao sendo conferido contra o
arquivo, e o custo cai onde caiu aqui — na montagem, que e o unico papel autorizado a percorrer o
projeto e por isso o unico que tropeça nisso. Quando a montagem nao tropeça, cai no executor, que
**nao pode ler o repositorio** e teria de devolver a tarefa.

## Custo estimado

Baixo para a deteccao, alto para a garantia. Uma checagem barata cobre o caso medido: quando o
`porque` de uma proposta cita `<arquivo>:<linhas>`, `propor.js confirmar` le o trecho e o anexa a
`tarefa.md` — sem julgar, so trazendo o texto para junto do enunciado, de modo que quem confirma
veja os dois lado a lado. Isso e da ordem de uma funcao e um teste. **Conferir semanticamente que
as grandezas nomeadas sao computadas como o texto assume nao e automatizavel** e continua sendo
trabalho de quem confirma — por isso a proposta e trazer o trecho, e nao validar a afirmacao.

## Critério de morte

Morre se, ao percorrer as propostas ja confirmadas cujo `porque` cita `<arquivo>:<linhas>`, o
trecho citado sustentar a afirmacao do texto em **todas** elas menos esta — porque entao `T-104` e
caso isolado e nao ha padrao a conter. Morre tambem se a checagem proposta for implementada e, num
corpus de pelo menos 5 propostas anteriores, nao trouxer a tona nenhuma divergencia alem desta.

## Busca de duplicata

Comandos rodados nesta montagem:

- `grep -ril "propor.js confirmar\|planejar.js" research/oportunidades/*.md` -> 12 arquivos,
  todos triados por titulo. Os quatro mais proximos, e por que nenhum cobre:
  - **`OP-138`** — `propor.js` le campo de proposta com regex de uma linha e **trunca** no
    primeiro newline. E perda de texto no transporte; aqui o texto chegou **integro** e e o
    conteudo dele que diverge do codigo;
  - **`OP-067`** — campo `tipo` de uma proposta sobrescreve o tipo do bloco. Outro campo, outro
    efeito;
  - **`OP-091`** e **`OP-114`** — ordenacao e carimbo de classe em `planejar.js`. Nao tocam o
    conteudo do enunciado;
- **`OP-361`** (`residuo-de-conserto`, aberta) — tarefa viva com o residuo consumido por commit
  fora do fluxo, e nada compara o texto da tarefa contra o repositorio antes da montagem. **E o
  parente mais proximo e nao e o mesmo caso:** la o texto estava certo quando foi escrito e o
  repositorio mudou embaixo; aqui o repositorio nao mudou — o texto **nasceu** divergente do
  arquivo que ele proprio cita;
- **`OP-342`** (a letra de um criterio de morte de `T-094`) e **`OP-364`** (o ponto de 10^6 de
  `T-096` que nao pode falhar) — as duas medem enunciado defeituoso **nesta mesma linhagem**, e as
  duas medem o defeito **dentro** do enunciado (uma glosa errada, um ponto sem poder). Nenhuma
  mede a divergencia entre o enunciado e o **codigo que ele cita**, nem aponta o caminho da
  proposta como o lugar onde a conferencia nao acontece. **`OP-364` e parente direto pelo efeito**
  — os dois terminam em poder de falseamento reduzido —, e a causa e outra.

Nao encontrei duplicata.

## Decisão

**Consertado**, pela via que a própria oportunidade nomeia como barata e automatizável (o
`Custo estimado`): editado `research/ferramentas/propor.js`. Quando o `porque` de uma proposta
confirmada cita `` `<arquivo>:<linhas>` `` entre crases, `confirmar` agora localiza o arquivo
entre as raízes canônicas vivas (`research/ferramentas`, `research/labs`, `research/tarefas`
fora de `bundle/`, `fontes-legadas`; nunca cópia congelada em bundle), extrai o trecho exato e
o anexa às instruções da tarefa derivada, lado a lado com a afirmação — sem julgar se o trecho
sustenta a afirmação, exatamente como a oportunidade pediu. Ambiguidade (0 ou mais de 1
candidato) sai calada: é enriquecimento best-effort, nunca bloqueia a confirmação.

Testado com `node -c`, chamada direta de `citacoesDeArquivo`/`trechosCitadosEm` (citação
resolvida, ausente e verificação de que a exclusão de `bundle/` evita falso-ambíguo) e um teste
de integração ponta a ponta por `confirmar()` num diretório temporário, confirmando uma
proposta com citação e conferindo que `tarefa.md` da tarefa derivada chega com o trecho
anexado.

**Não implementado** (fora do custo estimado, que a própria oportunidade declara
não-automatizável): conferir *semanticamente* se o trecho sustenta a afirmação — isso continua
sendo trabalho de quem confirma, agora com o trecho à vista em vez de precisar abrir o arquivo
por conta própria.
