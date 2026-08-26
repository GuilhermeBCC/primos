---
id: RC-T-040-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-040
ator: agente-2
severidade: menor
estado: aberta
origem: revisao de merito do reescopo textual de T-040 (as tres edicoes do 'Menor conserto' de RC-T-040)
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-040-r2 — as tres edicoes do 'Menor conserto' foram aplicadas fielmente e nenhuma medicao foi refeita, mas a secao 5 reafirma em 2026-08-25 que tres oportunidades estao abertas quando as quatro citadas estao encerradas ou recusadas desde 08-15

## Contrato e execução

O reescopo de 2026-08-19 (evento `000013`) reduziu `T-040` a **tres edicoes de texto na
`outbox/`**, verbatim da secao "Menor conserto" de `RC-T-040`, com um criterio de aceitacao
explicito: mostrar, para cada uma, o texto antes e o texto depois, e declarar que nenhuma
medicao foi refeita. Proibido: remedir, rodar script, reabrir a migracao do lote `s4`, tocar
nos arquivos migrados, alterar severidade ou estado de `RC-T-040`, promover ou retratar
claim, escrever em `obsidian/`.

Conferi as tres contra a fonte, e conferi o perimetro contra o repositorio. **O contrato passa
inteiro.** As tres edicoes estao aplicadas, a secao 7 traz antes e depois de cada uma, a
declaracao de que nada foi remedido esta escrita, e o diff do commit `88c1e76` confina a
escrita a `outbox/resultado.md`, `outbox/auditoria-fidelidade-stv-s4.md` e
`outbox/propostas.md` — mais os eventos e o `estado_operacional` de `tarefa.md`, que sao da
maquina.

A lacuna nao esta nas edicoes. Esta no **estado do mundo que o texto editado afirma**: a
secao 5 foi reescrita em 2026-08-25 e reafirmou, sobre quatro oportunidades, um quadro de fila
que ja nao existia — e a secao 5 da auditoria, que nao foi tocada por nenhuma das tres
edicoes, afirma o mesmo com mais forca. Os tres achados abaixo sao todos `menor`, e digo na
abertura por que nenhum sobe: o nucleo do reescopo e a fidelidade da transcricao das edicoes,
e ela nao cedeu em nenhum ponto.

## Achados

### 1. `menor` — a secao 5 declara tres oportunidades abertas na fila; zero das quatro citadas esta aberta

A edicao 3 trocou o titulo de *"Divergencias — tres, todas ja abertas na fila"* por
*"Divergencias — quatro, tres abertas na fila e uma recusada"*, e manteve a linha seguinte:
*"Nenhuma aberta como nova (nao criei duplicata); todas com `papel_alvo: montador-contexto`"*.

Conferido arquivo a arquivo em `research/oportunidades/`, hoje:

| citada | estado | `papel_alvo` | fechada em |
|---|---|---|---|
| `OP-070` | `encerrada` — *"Consertada em 2026-08-15"* | `montador-contexto` | 2026-08-15 |
| `OP-071` | `encerrada` — *"Aceita e consertada em 2026-08-15"* | `montador-contexto` | 2026-08-15 |
| `OP-075` | `encerrada` — *"Aceita e consertada em 2026-08-15"* | **`diretor`** | 2026-08-15 |
| `OP-094` | `recusada` | `montador-contexto` | 2026-08-24 |

Duas afirmacoes caem. **Zero** das quatro esta aberta, contra as tres que o titulo declara — e
as tres nao so fecharam, foram **consertadas**, no mesmo 2026-08-15 da execucao original e dez
dias antes da edicao que reafirmou o estado. E o `papel_alvo` de `OP-075` e `diretor`, o que
torna falso o "todas" da linha seguinte.

Mede-se pior na auditoria, e la nenhuma edicao passou: `outbox/auditoria-fidelidade-stv-s4.md`
secao 5 titula *"Divergencias medidas — todas ja registradas e abertas"* e abre com *"as tres
reproduzem oportunidades abertas com `papel_alvo: montador-contexto`"*. Esse arquivo declara
`destino_canonico: research/migracao/auditorias/stv-s4-preparada-2026-08-15.md` — e o
`revisor-integrador` que o mover publica o quadro de fila errado na superficie canonica. E a
mesma razao pela qual o evento `000010` devolveu em vez de aceitar.

**Nao e desatencao do executor, e isso importa para o conserto.**
`bundle/prova-contexto.md` do reescopo congelou 36 fontes e inclui `OP-094` e `OP-102`;
**nenhuma** de `OP-070`/`OP-071`/`OP-075` esta no bundle. A tabela `## Exclusoes` do mesmo
arquivo esta **vazia**, entao nada declarou que ficaram de fora. O papel `agente-cientifico`
proibe buscar fonte fora do bundle: o executor so podia revalidar o que estava congelado, e
foi exatamente o que fez — mediu a recusa de `OP-094`, reportou o estado em vez de omiti-lo, e
escreveu a leitura em `outbox/propostas.md`. As outras tres nao tinham como ser vistas.

**Por que `menor` e nao `maior`.** E o mesmo eixo do achado 3 de `RC-T-040` — a contagem e o
estado do registro de divergencias —, que graduei `menor` la, e o objeto nao mudou: nenhuma
das quatro toca a fidelidade 65/65, o veredito do criterio de morte, ou qualquer documento
preparado. Grada-lo `maior` agora seria reinterpretar o proprio criterio depois de ver o
resultado.

**Menor conserto:** o titulo da secao 5 de `resultado.md` passar a *"quatro, tres encerradas e
uma recusada"*, a linha seguinte deixar de generalizar `papel_alvo` (ou nomear `OP-075` como
`diretor`), e o titulo e a abertura da secao 5 da auditoria trocarem `abertas` por
`registradas`. Tres linhas, e nenhuma toca medicao.

### 2. `menor` — a secao 6 cita `bundle/prova-contexto.md:133`, e o bundle que veio com esta execucao tem 66 linhas e declara outro numero

A edicao 2 escreveu, na secao 6: *"707.357 B, 71% do teto ... gravou em
`bundle/prova-contexto.md:133` (`Total de bytes de origem: 707357. Limite: 1000000.`)"*.

Medido: `research/tarefas/T-040/bundle/prova-contexto.md` tem **66 linhas**, nao contem
`707357` nem `512049`, e fecha com *"Total de bytes de origem: 400080"*. O bundle foi
**remontado** em 2026-08-25 (evento `000018`: 36 fontes, 400.080 bytes) e a `prova-contexto.md`
de 133 linhas e a da montagem original de 2026-08-15, que nao esta mais na pasta.

**O numero sobrevive; o ponteiro nao.** Conferi `eventos/000004-tarefa-transicao.md`, que e
hash-encadeado e esta na propria pasta: *"707357 bytes totais (71% do teto ...)"*. A secao 6
cita esse evento tambem, e por isso a afirmacao tem lastro verificavel. O que nao resolve e a
segunda referencia, e ela foi transcrita verbatim do "Menor conserto" de `RC-T-040`, que a
escreveu quando o bundle antigo estava de pe. Registro contra a entrega e nao contra o
executor: a instrucao mandava transcrever, e ele transcreveu.

**Menor conserto:** trocar `bundle/prova-contexto.md:133` por *"a `prova-contexto.md` da
montagem de 2026-08-15 (substituida na remontagem de 08-25, que declara 400.080 B para 36
fontes)"*, mantendo a citacao do evento `000004`. Uma linha.

### 3. `menor` — a auditoria secao 4 afirma que o discriminante nao foi aplicado ao quadratico, e a frase anterior dela diz o contrario

A edicao 1 reescreveu o fechamento da secao 4 da auditoria. O paragrafo novo diz:

> ... entrou como `sim` por **salvaguarda explicita** contra `W_3`/`3F2`/orbitas `X_k`, cujo
> motivo declarado afirma pertencimento a `familia relacionada ao resultado retratado`, nao
> ausencia da assinatura. O discriminante existe e foi aplicado a irmaos da mesma familia —
> `bloco_sextico_total_c4_gamma_v1` ... —, mas nao ao quadratico.

As duas metades nao cabem juntas. Se o motivo declarado do quadratico reconhece pertencimento
a familia retratada **e** invoca salvaguarda, entao o discriminante **foi** exercido sobre ele
e foi sobreposto pela salvaguarda — nao deixou de ser aplicado. `RC-T-040` achado 1, que e a
fonte que a edicao devia transcrever, diz precisamente isso: *"O teste foi aplicado ao sextico
e ao quartico; o quadratico fechou em polinomio puro e ficou dentro assim mesmo"* — aplicado e
sobreposto, nao ausente. A entrega enfraqueceu o classificador um grau alem da fonte.

`resultado.md` secao 3 nao tem o problema: la a mesma edicao escreveu *"retido por salvaguarda
declarada ... e nao por ausencia da assinatura"*, que e fiel. O desvio esta so na auditoria — o
arquivo que vai para a superficie canonica.

**Menor conserto:** `mas nao ao quadratico` vira `e sobre o quadratico foi sobreposto pela
salvaguarda declarada`. Meia linha.

## Explicação rival

**Para o achado 1**, a explicacao mais barata e que o executor reescreveu apenas o **titulo** da
secao 5 e acrescentou o item 4, sem reler a linha de intro herdada de 2026-08-15, e que nao
tinha no bundle as tres oportunidades para conferir. **Ela nao foi excluida — e a medicao a
confirma nos dois ramos:** o `git show 88c1e76` mostra que a linha *"todas com `papel_alvo:
montador-contexto`"* nao esta no diff (herdada, nao reescrita), e `prova-contexto.md` mostra as
tres ausentes do bundle com `## Exclusoes` vazia. Isso desloca o defeito da entrega para a
montagem, e e por isso que o achado e `menor` e a oportunidade (`OP-428`) e contra o fluxo.

A rival que **eu** tentei e nao passou: que o executor tivesse conferido os estados e escolhido
omitir os inconvenientes. Ela e refutada pelo caso `OP-094`, o unico que estava no bundle — ali
ele conferiu, achou `recusada` contra o `aberta` que o reescopo e o parecer afirmavam, e
publicou a divergencia em vez de aplicar a edicao em silencio. Quem omite por conveniencia nao
escreve o paragrafo "Anomalia registrada, e ela nao estava no reescopo".

**Para o achado 2**, a rival e banal e correta: a referencia veio verbatim do "Menor conserto",
escrito contra o bundle de 08-15, e a remontagem de 08-25 trocou o arquivo sob os pes da
instrucao. Nao ha leitura mais cara que explique melhor.

**Para o achado 3**, a rival e que *"aplicado a irmaos, mas nao ao quadratico"* seja resumo
apertado de "aplicado e sobreposto", nao afirmacao nova. **Nao a excluo**, e e provavelmente o
que aconteceu — por isso o achado e `menor` e o conserto e meia linha. O que a mantem como
achado e o destino: em `research/migracao/auditorias/` a frase e lida sem `RC-T-040` ao lado.

## O que não caiu

Ataquei a entrega pelo criterio de aceitacao do reescopo e pelo perimetro, sem reusar numeros
dela:

- **as tres edicoes estao aplicadas, e cada uma no lugar certo.** Edicao 1 em `resultado.md`
  secao 3 e `auditoria` secao 4; edicao 2 em `resultado.md` secao 6; edicao 3 em `resultado.md`
  secao 5, titulo e item 4 novo. Conferido no texto vivo e no diff;
- **a afirmacao refutada por `OP-102` saiu dos dois arquivos.** `grep` por `concentrad` em
  `outbox/`: as unicas ocorrencias vivas sao a negacao (*"o padrao, porem, nao esta concentrado
  neles"*), a nao-sustentacao na auditoria, e as citacoes do texto **antes** dentro da secao 7 —
  que existem porque o criterio de aceitacao exige o antes e o depois;
- **os numeros da edicao 2 conferem contra fonte independente da entrega.** 707.357 B / 71% bate
  com `eventos/000004`, hash-encadeado; 512.049 B como soma das copias congeladas e 563.576 B
  (56%) para a montagem reexecutada batem com `RC-T-040` achado 2. O veredito *nao disparou* nao
  mudou, e continua garantido por construcao;
- **a secao 7 cumpre o criterio de aceitacao literalmente:** antes e depois das tres, e a
  declaracao explicita de que nenhuma medicao foi refeita;
- **nenhuma medicao foi refeita, e o perimetro fecha.** `git show --stat 88c1e76`: dentro de
  `T-040`, so `outbox/{resultado,auditoria-fidelidade-stv-s4,propostas}.md`, os eventos
  `000019`-`000021` e `tarefa.md`. Nada em `outbox/linhagens/`, nada em
  `research/migracao/propriedade.md`, nada em `research/linhagens/`, nada em `obsidian/`,
  nenhum script de medicao rodado;
- **`RC-T-040` esta intacta** — `severidade: maior`, `estado: aberta`, `atualizado_em:
  2026-08-15`. A entrega nao tocou o parecer, como o reescopo proibia;
- **nenhum claim foi promovido ou retratado**, e a entrega repete que a fase `preparada` nao
  valida nem classifica;
- **o gate de tautologia nao se aplica e a entrega nao o burla:** nada aqui sobe formula fechada
  a R2+. O polinomio puro em `p` do `bloco_quadratico_total` aparece como **motivo de risco**
  contra a classificacao do lote, que e o uso certo do gate, e nao como resultado;
- **pergunta 9 (afirmacao de ausencia sobre fonte externa):** nao ha nenhuma. As negativas da
  entrega — zero ocorrencias dos dez termos de `R-13`, nenhum arquivo com zero declaracoes — sao
  sobre arquivos do proprio repositorio, todos lidos, e vem de `RC-T-040`, que as reexecutou;
- **pergunta 10 (selecao de fontes):** exercida, e e o que produziu o achado 1. A tabela
  `## Exclusoes` do bundle esta vazia e as unicas fontes cuja ausencia muda alguma coisa sao
  `OP-070`/`OP-071`/`OP-075` — que mudam a redacao da secao 5, nao a conclusao. Nenhuma exclusao
  mediria a fidelidade por outro caminho, e nenhuma e precedente que tornasse o resultado
  nao-inedito: por isso a pergunta nao produz `bloqueante` aqui.

E registro o que a entrega fez bem, porque e o oposto do defeito que o achado 1 descreve: ela
conferiu o digest dos dois alvos vivos contra `bundle/instrucoes.md` antes de tocar em texto,
foi conferir o estado da unica oportunidade que tinha congelada, achou a divergencia, publicou
em vez de silenciar, e mandou a leitura para o canal certo em vez de decidir sozinha.

## Oportunidades

Nenhuma e condicao deste parecer. As duas primeiras absorvem as duas propostas do executor,
que `propor.js confirmar` recusou por forma e nao por merito — o canal fechou sem que o achado
morresse:

- **`OP-428`** → `revisor-critico` — entrega cita oportunidade pelo estado e nada revalida o
  estado na hora de escrever; quatro casos medidos e a causa localizada no bundle
  (`## Exclusoes` vazia). Absorve a **proposta 1** de `outbox/propostas.md`, que media o mesmo
  com um caso;
- **`OP-430`** → `planejador` — a recusa de `OP-094` exerceu o criterio de morte so sobre o modo
  de colisao, e a perda de caracteres segue viva em 2 de 65 IDs de `sato-s4`. E a **proposta 2**
  do executor, reconfirmada por medicao independente. Nao peco reversao da recusa: ela esta
  certa sobre o que testou;
- **`OP-429`** → `revisor-critico` — o conserto de `OP-291` esta so no gerador: `propostas.md`
  criado 23 minutos antes do commit `431db61` conserva o template sem `- classe:`, `iniciar` nao
  regenera arquivo existente, e `confirmar` recusou as duas propostas acima por isso. Medido
  hoje, e e o motivo pelo qual as duas primeiras precisaram ser reescritas sob minha assinatura.

**Nao abri contra `OP-102`**: ela segue `aberta` com `papel_alvo: revisor-integrador` e e citada
corretamente pelas duas edicoes. **Nao abri contra `OP-094`**: oportunidade recusada nao reabre,
e `OP-430` registra a parte nao testada com criterio de morte proprio.

## Menor conserto

O parecer e `menor`: nada aqui impede a integracao, nenhum documento preparado precisa ser
refeito, e as tres edicoes que o reescopo contratou estao entregues. Os tres consertos somam
menos de cinco linhas e todos sao de texto:

1. `resultado.md` secao 5 — titulo para *"quatro, tres encerradas e uma recusada"*, e a linha de
   intro deixa de generalizar `papel_alvo` (ou nomeia `OP-075` como `diretor`);
2. `auditoria-fidelidade-stv-s4.md` secao 5 — titulo e abertura trocam `abertas` por
   `registradas`; e secao 4, `mas nao ao quadratico` vira `e sobre o quadratico foi sobreposto
   pela salvaguarda declarada`;
3. `resultado.md` secao 6 — a citacao `bundle/prova-contexto.md:133` passa a nomear que aquela
   `prova-contexto.md` e a da montagem de 2026-08-15, substituida na remontagem de 08-25; a
   citacao do evento `000004`, que resolve, fica.

**Registro explicitamente, para quem decidir a rota:** estes tres consertos sao da mesma especie
dos tres que ja custaram a `T-040` cinco rodadas e o bloqueio de `OP-111`. Nao os transformo em
condicao. Se o `revisor-integrador` julgar que a auditoria nao pode subir a
`research/migracao/auditorias/` com o quadro de fila errado, a decisao e dele e este parecer da
o texto pronto; se julgar que sobe, `OP-428` ja carrega a medicao para fora da pasta e nada se
perde.
