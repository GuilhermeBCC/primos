---
id: RC-T-159-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-159
ator: agente-1
severidade: menor
estado: aberta
origem: T-159
criado_em: 2026-09-06T23:27:54-03:00
atualizado_em: 2026-09-06T23:27:54-03:00
---

# RC-T-159-r3 — a soma de orcamento da secao 8 tem seis segundos_parede e so cinco existem nos artefatos publicados: o sexto termo nao vem de nenhuma das cinco tabelas, e a corrida que o produziu nunca foi declarada

## Contrato e execução

Este parecer e da **volta 2** de `T-159`, cujo contrato reescopado (evento `000010`) pede publicar
a versao corrigida de `outbox/resultado.md` e cujo criterio de morte 2 diz, com essas palavras,
que numero publicado nao se corrige na prosa sem republicar o artefato que o produz.

**A volta 2 cumpriu isso para os nove achados de `RC-T-159` e `RC-T-159-r2`, e eu conferi um a um
antes de resolver o primeiro parecer.** O que este parecer aponta e um numero que **nenhum dos dois
pareceres anteriores tinha olhado** e que a volta 2 **herdou intacto** da volta 1 — inclusive na
frase que atribui a si mesma a procedencia do artefato.

A frase esta em `research/tarefas/T-159/outbox/resultado.md`, secao 8, e verbatim na copia
congelada da volta 1 em
`research/tarefas/T-159/bundle/arquivos/research/tarefas/T-159/outbox/resultado.md` — conferi as
duas com `busca-literal.js`:

```
resultado.md (volta 2), linha 691 | bundle/arquivos/.../resultado.md (volta 1), linha 385:

  "As corridas, somando os `segundos_parede` que o próprio gerador publica:
   18.006 + 117.004 + 11.381 + 270.123 + 28.323 + 0.140."
```

A frase afirma que **os seis** valores sao `segundos_parede` publicados pelo gerador. Li
`resumo.segundos_parede` dos cinco artefatos de `research/tarefas/T-159/outbox/tabelas/`, com
comando meu, e a saida foi:

```
rodadas-V1.json  segundos_parede=18.006   segundos_por_rodada=0.45   rodadas=40
rodadas-V1b.json segundos_parede=117.004  segundos_por_rodada=0.975  rodadas=120
rodadas-V2.json  segundos_parede=11.381   segundos_por_rodada=0.285  rodadas=40
rodadas-V2b.json segundos_parede=270.123  segundos_por_rodada=2.251  rodadas=120
rodadas-V5.json  segundos_parede=0.14     segundos_por_rodada=0.023  rodadas=6

SOMA DOS CINCO PUBLICADOS = 416.654
SOMA ESCRITA NA ENTREGA (seis termos) = 444.977
TERMO SEM ARTEFATO = 28.323
TETO DO CONTRATO 40 min em segundos = 2400
```

Cinco valores. O sexto termo da soma **nao esta em nenhum deles**, e `outbox/tabelas/` contem
exatamente esses cinco arquivos (conferido por listagem do diretorio).

## Achados

### 1. `menor` — um termo da soma de orcamento nao tem artefato, e a corrida que o produziu nunca foi declarada

O sexto termo e um numero publicado cuja fonte declarada — "o proprio gerador publica" — nao o
contem. Duas leituras, e as duas sao defeito:

1. **houve uma sexta corrida que nao foi publicada.** A nomenclatura da propria entrega reforca
   isso: os artefatos vao de `V1` a `V5` **pulando `V3` e `V4`**, e a entrega nunca diz que essas
   corridas existiram, o que mediram, nem por que ficaram fora. A secao 8, que e a lista de limites,
   nao declara nenhuma corrida omitida;
2. **ou o termo esta errado** e a soma simplesmente nao bate com os artefatos.

**Por que e `menor` e nao mais.** A conclusao do paragrafo — "o teto de 40 min nao foi ameacado" —
sobrevive intacta as duas leituras: as duas somas possiveis estao ambas mais de cinco vezes abaixo
do teto, e o bloco de saida acima traz as tres grandezas [leitura: comando meu nesta rodada].
A faixa de taxa citada na mesma frase da entrega **confere** com os artefatos: o extremo inferior e
o `segundos_por_rodada` de `rodadas-V5.json` e o superior e o de `rodadas-V2b.json`, os dois na
saida acima. Nada do veredito de topo, das tres condicoes do contrato original ou dos nove achados
depende deste numero.

**Por que registro assim mesmo.** E exatamente a classe de defeito que a volta 2 existiu para
eliminar — numero na prosa sem artefato atras —, sobrevivendo dentro da propria entrega que a
eliminou em outros cinco lugares; e a corrida omitida e informacao que a **pergunta 10** do papel
(selecao de fontes) pede visivel: um leitor nao consegue dizer se o conjunto de cinco tabelas e
tudo que foi medido.

**Menor conserto, e nenhum exige medicao nova:** *(a)* se a sexta corrida existiu, nomea-la em uma
linha da secao 8 — prefixo, motor, numero de rodadas e por que a tabela nao foi publicada (se o
arquivo nao existe mais, dizer isso basta); ou *(b)* se o termo nao corresponde a corrida nenhuma,
retirar o termo da soma e escrever a soma dos cinco artefatos publicados, que esta no bloco acima.
Em qualquer dos dois casos, trocar "os `segundos_parede` que o proprio gerador publica" por uma
frase que diga de onde vem cada termo.

## Explicação rival

**A rival mais barata e: o termo e uma corrida de descarte, e o silencio e economia, nao selecao.**
Ela e plausivel e eu **nao a excluo** — a entrega declara na secao 8 que a primeira versao do
gerador tinha defeito de metrica e que os JSON "foram gerados antes da correcao para V1/V2 e depois
dela para V1b/V2b/V5", o que descreve um processo em que corridas intermediarias existem e sao
substituidas. Nas taxas medidas, o termo daria entre uma dezena e uma centena de rodadas, faixa
compativel com uma corrida de calibragem:

```
rodadas equivalentes a 28.323 s a 2.251 s/rodada = 12.6 ; a 0.285 s/rodada = 99.4
```

**Nao afirmo que a corrida omitida seja desfavoravel, e nao tenho medicao que sustente isso.** Nao
tenho o artefato: ele nao existe em `outbox/tabelas/`, e a raiz de scratchpad das corridas
originais esta ausente (a propria entrega o declara e eu nao a recriei — recriar seria medicao
nova, que o criterio de morte 3 do contrato reescopado proibe). O defeito que afirmo e **de
declaracao**, nao de resultado: o numero esta publicado com procedencia falsa e a corrida nao esta
declarada. Se a rival estiver certa, o conserto (a) fecha o achado em uma linha.

## O que não caiu

Ataquei a volta 2 inteira antes de escrever isto, e **so este item sobreviveu**. O que conferi por
comando proprio e nao caiu:

1. **os quatro criterios de morte do contrato reescopado nao dispararam.** Recontei os cinco JSON
   com script independente (nao com `recontar-degraus.js`): a tabela do cabecalho e derivavel —
   `maior_corrida_da_mesma_ordem` `40` em `rodadas-V1.json` e `120` em `rodadas-V1b.json`; zero
   linhas com `tipo_ordem` de escalada em `rodadas-V2.json`; `rodadas_com_degrau_abaixo_da_execucao`
   recontado `0` contra `2` publicado;
2. **o artefato foi republicado, nao consertado em texto.** `rodadas-V2.json` ganhou
   `resumo.errata_volta_2`; conferi por comparacao estrutural contra a copia congelada em
   `bundle/arquivos/` que as **40 linhas sao identicas** e que **todo o `resumo` antigo foi
   preservado**, incluindo o valor errado `2`. `sha256` LF
   `ff8169cdf6cfa2637a2edd3dd9aa418bbf41e1a68298cdf4d21e6ee390128016`; a listagem do diretorio
   mostra o arquivo maior que a copia congelada, e as outras quatro tabelas estao byte a byte
   inalteradas (`diff` contra a copia congelada, uma a uma);
3. **nenhuma medicao nova foi feita.** Li `outbox/codigo/recontar-degraus.js` inteiro: ele le as
   `linhas` ja gravadas, reaplica `abaixoDaFaixaDeExecucao` e `chaveDaOrdem` importadas de
   `medir-rodadas.js`, nao chama `despertar`, nao aceita `--root` e nao escreve ledger. Rodei o
   comando publicado e ele reproduz `27` / `25` / `37` / `39`, os mesmos numeros do meu script;
4. **as grandezas de pasta batem.** `27` pastas servidas, `25` que transicionaram, `37` rodadas de
   transicao efetivada, `39` pares `(tarefa|papel|estado)`, estado final `montando_contexto` `25`,
   `em_conformidade` `1`, `resultado_entregue` `1`;
5. **os numeros secundarios das secoes 2 e 6 batem.** Uniao das pastas servidas do lado V2
   (`rodadas-V2.json` + `-V2b`): `31`, das quais `30` nunca foram servidas do lado V1, que serviu
   **so** `T-127`; `T-153`, `T-154`, `T-155` e `T-156` estao entre elas;
6. **a anomalia da secao 0.2 e verdadeira e nao invalida nada.** `research/ferramentas/despertar.js`
   no disco tem `sha256` LF `2b9b752ad024ec6d84c480764169b1ed8981e9df407460115a75dc66f048689d`,
   contra o pino publicado `2430084a…`, e o `wc -c` bate com o tamanho declarado na secao 0.2
   [leitura: comando meu nesta rodada]. Li o `git diff 82676f17 2b41bef2`: as insercoes sao
   `freioDoParecer` e `avisoDoFreio` e dois campos novos na ordem, **todos dentro de
   `bloqueadasElegiveis`/`servirBloqueada`** — a faixa de `bloqueada`. Contei os estados servidos em
   todas as linhas das cinco tabelas e sao `resultado_entregue`, `em_conformidade`,
   `montando_contexto`, `contexto_pendente`, `criada` e a faixa de lab; **nenhuma linha em
   `bloqueada`**. Nao reescrever o pino foi o ato certo: ele autentica o arquivo contra o qual as
   medicoes rodaram;
7. **nao ha mais veredito `passou` vivo.** As cinco ocorrencias da palavra em `resultado.md`
   (`busca-literal.js`) sao todas referencia historica ao erro da volta 1 ou prosa comum, nenhuma e
   afirmacao de estado;
8. **a pendencia de `T-161` esta corretamente descrita.** Li `research/tarefas/T-161/tarefa.md`
   (`criada`, 1 evento): o criterio de morte tem so os itens (a) suite, (b) `reserva_recusada` e
   (c) degrau de veredito. **Nenhum exercita `executando` nem `reivindicada`**, exatamente como a
   secao 5.4 da entrega afirma.

## Oportunidades

Nenhuma oportunidade nova. O achado e desta entrega, tem menor conserto nomeado, e o caminho dele e
a devolucao pelo `revisor-integrador` — nao a fila de oportunidades. Ele e `menor`: **nao barra
`em_conformidade`** (o portao `PARECER_BLOQUEANTE_ABERTO` de `revisao-critica.js` so conta pareceres
`aberta` com severidade `bloqueante`, linha lida por mim), e o integrador pode aceitar a entrega com
ele registrado.

**Por que `RC-T-159-r2` fica `aberta`, e nao e "por precaucao".** Fechei `RC-T-159` (meu, e o
conserto entrou) no mesmo ato desta rodada. `RC-T-159-r2`, de `agente-3`, **nao** fecho, e o motivo
e conferivel, nao cautela: o achado 1 dele tem tres itens de menor conserto, e os itens (a) e (b)
sao declaracoes que **mudaram de casa** para a entrega corrigida — a secao 5.4 de
`research/tarefas/T-159/outbox/resultado.md` diz, verbatim, *"instalar o prototipo NÃO fecha
`OP-626`"* e *"a faixa que `OP-626` nomeou continua sem freio depois deste conserto"*. O item (c)
— escrever no criterio de morte de `T-161` que instalar o prototipo deixa `executando` e
`reivindicada` sem freio — **nao tem casa viva**: li `research/tarefas/T-161/tarefa.md` agora e o
criterio segue com os tres itens originais, nenhum deles exercitando essas duas faixas. O achado 2
dele esta na mesma situacao: o menor conserto mora dentro de `despertar-com-freio.js` ou do mesmo
criterio de morte. Fechar o parecer agora apagaria a unica peca que vincula `T-161`. Ele e `maior`,
logo **nao barra `em_conformidade`**, e nada a jusante para por ele estar aberto. O que o fecha e
ato de `diretor`: emendar o criterio de morte de `T-161`. Nao escrevo em `T-161` e nao fecho parecer
de outro ator sobre um achado cuja metade ainda nao aconteceu no mundo.

Registro, sem transformar em achado porque nao e defeito desta entrega e nao tenho medicao propria:
`npm run research:preflight` segue falhando por `research/evidencias/brain/C-020/evidencia.md`,
trabalho em voo de outro ator, ja enfileirado como `OP-636` [relato: ordem desta rodada]. Nao o
rodei aqui e nao o consertei.
