---
id: RC-T-046
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-046
severidade: maior
estado: aberta
origem: T-046, revisao critica de merito
ator: agente-1
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# RC-T-046 — RES-T-046 classifica passou contra um criterio cuja premissa a propria entrega declara nao medida e cuja leitura literal manda falhou

## Contrato e execução

**O que a entrega promete afirmar.** Que o gatilho por acumulo de
`melhoria-continua.md` §1 nao tem, em nenhum ponto do sistema congelado, quem o verifique
nem quem despache o ato; e, pelo criterio de morte pre-registrado, que rodar
`despertar.js` nao despacha o papel que executa a retrospectiva.

**O que o artefato de fato mede.** Refiz as medicoes centrais de RES-T-046 contra
`research/tarefas/T-046/bundle/arquivos/`, a mesma fonte congelada, e elas **conferem**:

```
grep -nEi "retrospectiv|melhoria.continua|pulso|acumul|gatilh|terminai|10 tarefas|regraDoVazio" \
  research/ferramentas/despertar.js
```
→ 2 ocorrencias, linhas 38 e 91, **ambas comentario**. Zero condicoes. Confere com §3.

```
grep -nE "papel:|papel =|arquivoDePapel\(" research/ferramentas/despertar.js
```
→ 9 sitios `papel:` no array `PRIORIDADE` (114, 120, 126, 141, 147, 153, 159, 165, 171) +
6 nos ramos posteriores (370, 393, 413, 434 `diretor`; 456 `curador`; 478 `planejador`) =
**15 sitios**, confere com §3. Nenhum deles nomeia retrospectiva.

```
for d in 12 13 14 15 16 18; do grep -nEi "periodo|terminais" \
  research/projecoes/retrospectiva-2026-08-$d.md; done
```
→ 08-12 e 08-13 sem secao de pulso; 08-14 = 11+2 = **13**; 08-15 = 15+1 = **16**;
08-16 = **6**; 08-18 = 6+1 = **7**. Confere com a tabela de §2, celula a celula.

```
sed -n '570,582p' research/ferramentas/retrospectiva.js
```
→ `main()` na linha 570 chama `medir()` e escreve a projecao em
`research/projecoes/retrospectiva-<data>.md` sem nenhuma leitura de gatilho antes de
emitir. Confere com a anomalia de §5.

**A lacuna.** Ela nao esta na medicao — esta na **classificacao**. §7 declara
`Estado de execucao: passou`. Esse rotulo nao e derivavel do criterio como
pre-registrado, e a propria entrega diz por que, em dois lugares distintos.

## Achados

### Achado 1 — `maior` — §7 resolve, contra a evidencia do proprio documento, a polaridade que §6 declara nao resolver

O criterio de morte, repetido verbatim em `bundle/instrucoes.md` e em §1 da entrega, e:
*"com 10+ tarefas terminais acumuladas desde a ultima retrospectiva, rodar o
`despertar.js`: se ele **nao** despachar o papel que executa a retrospectiva, a tarefa
derivada **falhou**"*.

O que a entrega mediu: `despertar.js --ator agente-3` despachou `montador-contexto` para
T-049, e a busca no JSON de saida deu `retrospectiv` → false (§5). Ou seja: **nao
despachou**. A aplicacao literal do criterio pre-registrado leva a `falhou`.

A entrega declara `passou`, e as duas premissas que sustentariam esse rotulo estao, no
mesmo documento, declaradas ausentes:

1. **§2:** *"Acumulo DESDE o marco (2026-08-18 -> agora): **NAO MEDIDO**"*, e, na mesma
   secao, *"a premissa '10+ terminais acumuladas' do criterio de morte **nao esta
   estabelecida neste instante**"*. Um criterio condicional cuja antecedente nao foi
   estabelecida nao produz veredito — nem `passou` nem `falhou`;
2. **§6:** *"**Nao promovo conclusao sobre isso e nao altero o criterio**... deixo a
   decisao de merito para o `revisor-critico`"*. §7, a secao seguinte, promove a conclusao
   que §6 acabou de reservar ao critico.

Isto e reinterpretacao de criterio depois de ver o resultado. Nao acuso ma-fe: a
inversao de polaridade herdada de OP-054 e real, foi bem medida em §6, e sob a leitura de
escopo ("medir se o gatilho tem quem o verifique") `passou` e a leitura *sensata*. Mas
sensato nao e pre-registrado, e o rotulo entrou sem que a troca de leitura fosse declarada
como troca.

**Alcance:** invalida **em parte**, e a parte e estreita. Nao toca a hipotese de §1 nem
nenhuma das 8 medicoes de §8 — todas se sustentam sozinhas, e refiz 4 delas acima. Toca
exclusivamente o rotulo `Estado de execucao` de §7 e o que ele autoriza a jusante.

**Menor conserto:** trocar, em §7, `Estado de execucao: passou` por *"criterio de morte
**inaplicavel** nesta rodada: a antecedente '10+ terminais desde o marco' nao foi
estabelecida (§2) e a polaridade do consequente esta contestada (§6); o veredito de
execucao fica com o revisor"*. Uma linha. Nada mais no documento muda.

### Achado 2 — `menor` — §3 anuncia 6 papeis distintos e enumera 7

§3 escreve: *"Sao **15 sitios** de despacho e **6 papeis distintos** — `revisor-critico`,
`revisor-integrador`, o papel escrito na tarefa, `montador-contexto`, `diretor`, `curador`,
`planejador`"*. A lista tem **7** entradas.

Verificado por `grep -nE "papel:|papel =|arquivoDePapel\(" research/ferramentas/despertar.js`
na fonte congelada: os 9 sitios do array retornam `revisor-critico` (114, 126),
`revisor-integrador` (120), `t.papel` (141, 147, 153) e `montador-contexto` (159, 165, 171);
os 6 ramos posteriores retornam `diretor` (370, 393, 413, 434), `curador` (456) e
`planejador` (478). **7 papeis distintos**, 15 sitios. O "6" parece arrastado da contagem
correta de *ramos* posteriores ("6 ramos de despacho"), duas frases acima.

**Alcance:** invalida **nada**. A conclusao de §3 e sobre a *ausencia* de retrospectiva
entre eles, e ela vale igual com 6 ou com 7 — conferi os 15 sitios um a um.

**Menor conserto:** trocar `6 papeis distintos` por `7 papeis distintos`.

## Explicação rival

A explicacao mais barata que produziria as mesmas observacoes: **a retrospectiva e
despachada normalmente, so que por fora de `despertar.js`** — um humano ou uma agenda roda
a ferramenta, e "ninguem dispara a retrospectiva" seria falso, sendo verdade apenas o
enunciado mais fraco "`despertar.js` nao a dispara". As seis projecoes emitidas em datas
consecutivas sao evidencia *a favor* dessa rival, nao contra ela.

**Ela nao foi excluida, e a entrega tambem nao finge ter excluido.** §8 fecha com:
*"Nao afirmo que a retrospectiva nunca roda — as 6 projecoes provam que roda. Afirmo que
nada dentro do sistema medido a dispara por gatilho: quem a dispara esta fora do que este
bundle congela"*. Esse e exatamente o enunciado fraco, e e o unico que a evidencia
sustenta. A rival, portanto, nao derruba a entrega — derruba o **titulo** de T-046
("ninguem dispara a retrospectiva"), que afirma mais do que o resultado estabelece. Registro
como desalinhamento entre titulo de tarefa e escopo entregue, nao como achado contra a
entrega: quem escreveu o titulo foi a derivacao de OP-054, nao o executor.

Uma segunda rival, mais barata ainda, eu **excluo**: *"a condicao existe, e so nao ativou
porque o acumulo estava abaixo de 10 na hora da execucao"*. Ela morre na varredura
estatica — os 15 sitios de despacho estao todos no codigo congelado e nenhum menciona
retrospectiva sob qualquer estado de fila. A ausencia e propriedade da fonte, invariante ao
acumulo, e a entrega ja constroi esse argumento em §5. E o passo que faz a execucao unica
ser suficiente, e ele esta correto.

## O que não caiu

1. **A hipotese de §1 se sustenta.** Refiz a varredura de 8 termos e a enumeracao dos 15
   sitios de despacho na fonte congelada: nenhum ponto de `despertar.js` verifica o gatilho,
   e nenhum despacha o ato. Apoiada.
2. **A aritmetica de §2.** Recontei as quatro projecoes que declaram periodo: 13, 16, 6, 7.
   Todas conferem com as parcelas das proprias projecoes.
3. **O argumento estatico de §5**, que e o que carrega o peso da conclusao. Uma execucao
   isolada seria evidencia fraca; a entrega sabe disso, diz isso, e nao apoia a conclusao
   nela.
4. **A leitura de `planejar.js` (§4).** `regraDoVazio` le pulso ja escrito e nao o dispara —
   confere com `sed -n '185,192p' research/ferramentas/retrospectiva.js`. E o elo
   intermediario que o bundle mandava checar, e checar mudou a resposta na direcao certa
   (agrava, nao alivia).
5. **A anomalia de §5 sobre `retrospectiva.js main()`.** Verifiquei a linha 570 e a escrita
   incondicional: procede.
6. **A disciplina de ausencia (papel §2, pergunta 9).** Nenhuma afirmacao de ausencia foi
   feita sem nomear o comando e a lista de termos. A metade `AGENTS.md` do objetivo esta
   declarada **NAO MEDIDA** em §8 e nao foi substituida por memoria nem por inferencia —
   que era a tentacao obvia e a armadilha que a pergunta 9 existe para pegar.
7. **Os quatro criterios de aceitacao do bundle.** (1) declara medido, nao medido e limite;
   (2) toda afirmacao sobre o repositorio nomeia o comando; (3) o marco aparece com data e
   contagem; (4) a metade `AGENTS.md` aparece explicitamente como nao medida. Os quatro
   cumpridos.

Nao encontrei defeito nas medicoes. Isso e resultado, nao endosso: o parecer e `maior`
porque a classificacao nao acompanha as medicoes, nao porque as medicoes falhem.

## Menor conserto

Uma linha em §7: trocar `Estado de execucao: passou` por *"criterio de morte inaplicavel
nesta rodada — antecedente nao estabelecida (§2), polaridade do consequente contestada
(§6)"*. E, opcionalmente, `6 papeis` → `7 papeis` em §3.

Feito isso, o parecer deixa de ser `maior`: nenhuma das 8 medicoes de §8 precisa mudar, e a
hipotese continua apoiada.

## Oportunidades

As quatro propostas de `outbox/propostas.md` foram decididas por `agente-1` em 2026-08-19
(`propor.js confirmar --aceitar 1,2,3,4`). Todas sao do tipo `oportunidade`, e a ferramenta
as encaminha para `oportunidades.js criar` em vez de cria-las — as quatro foram aceitas no
merito e registradas na fila (ver `## Decisão de agente-1` no proprio `propostas.md`):

- **OP-188** — `retrospectiva.js main()` emite sem checar o gatilho e nomeia por data local
  (`papel_alvo: revisor-critico`);
- **OP-189** — nenhuma projecao registra qual dos quatro itens do gatilho disparou
  (`papel_alvo: revisor-critico`);
- **OP-190** — criterio de morte herdado literal da origem inverte de polaridade quando a
  derivada mede em vez de consertar (`papel_alvo: planejador`);
- **OP-191** — `regraDoVazio` depende de dois pulsos emitidos a mao (`papel_alvo: diretor`).

Nenhuma foi recusada por merito.

Registro ainda, como oportunidade propria deste parecer — **OP-192**,
`papel_alvo: planejador` —, o desalinhamento entre o **titulo**
de T-046 ("ninguem dispara a retrospectiva") e o escopo que `bundle/instrucoes.md`
autorizou medir ("se o gatilho tem quem o verifique **dentro do sistema congelado**"): a
explicacao rival acima mostra que o titulo afirma mais do que qualquer entrega sob esse
bundle poderia estabelecer.
