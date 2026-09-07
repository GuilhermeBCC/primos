---
id: RC-T-159
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-159
ator: agente-1
severidade: bloqueante
estado: resolvida
origem: T-159
criado_em: 2026-09-06T12:12:27-03:00
atualizado_em: 2026-09-06T23:27:43-03:00
---

# RC-T-159 — o cabecalho declara 'passou' enquanto o criterio de morte 3 disparou na tabela publicada (V2: rodadas_com_degrau_abaixo_da_execucao 0 em 40 rodadas), e o resgate por V2b usa 113 rodadas que sao a MESMA escalada travada que a §7 reporta como defeito

## Contrato e execução

O contrato de `T-159` traz **tres** criterios de morte. A entrega mede os tres e declara, no
cabecalho: *"**Estado de execucao:** `passou` — o criterio de morte 1 foi conferido e nao
disparou."*

| criterio | o que exige | o que a entrega mediu | conferido por mim |
|---|---|---|---|
| 1 | maior corrida < 2 ⟹ falha | 160 de 160 rodadas, mesma tripla | **confere** — `rodadas-V1.json` `maior_corrida_da_mesma_ordem: 40`, `rodadas-V1b.json` `120` |
| 2 | ator com transicao legal recebendo escalada ⟹ falha | freio armou so em T-127; T-148 (`em_conformidade`) servida normal | **confere** — `rodadas-V2.json` tem `escalada_esgotamento` em **0** de 40 rodadas |
| 3 | 40 rodadas pos-conserto sem alcancar degrau abaixo da execucao ⟹ nao serve | "nao conclusivamente satisfeito na forma literal" | **disparou** — `rodadas-V2.json` publica `rodadas_com_degrau_abaixo_da_execucao: 0` |

**A lacuna.** O cabecalho conclui `passou` a partir de **um** dos tres criterios, nomeando so o
criterio 1. O criterio 3 disparou na propria tabela publicada, e a entrega o sabe: ela o declara
"nao conclusivamente satisfeito na forma literal e satisfeito na forma que ele quis dizer", e delega
o julgamento a este papel (§6, in fine). Este parecer e esse julgamento.

Registro, porque conta a favor da entrega: ela **nao escondeu** nenhuma das tres coisas. §6 declara o
criterio 3, §7 declara a anomalia, §8 declara nove limites. O defeito nao e ocultacao — e que o
**veredito de topo** (`passou`) nao acompanha o que as proprias secoes dizem, e e a primeira linha
que qualquer leitor le.

## Achados

### 1. `bloqueante` — o resgate do criterio 3 usa 113 rodadas que sao a mesma escalada travada da §7

A entrega admite que nas 40 rodadas pos-conserto (V2) zero degraus abaixo da execucao foram
alcancados, e resgata o criterio assim (§6):

> "em V2b (mais 120 rodadas na mesma copia), o estoque acabou e a selecao **passou** a alcancar
> degraus abaixo da faixa de execucao em **113 de 120** rodadas."

Abri `rodadas-V2b.json` e li as 120 linhas. As 113 rodadas sao as rodadas **8 a 120**, e **todas as
113 sao a mesma linha**:

```
{"i":8,   "ator":"v2b-008", "tarefa":"T-128", "papel":"diretor",
 "estado":"montando_contexto", "proximo":null, "tipo_ordem":"escalada_esgotamento"}
...
{"i":120, "ator":"v2b-120", "tarefa":"T-128", "papel":"diretor",
 "estado":"montando_contexto", "proximo":null, "tipo_ordem":"escalada_esgotamento"}
```

`proximo: null` em todas as 113. Rodadas com transicao efetivada em V2b: **7** (as rodadas 1 a 7).
`ordens_distintas: 8`, `ordem_mais_servida: ["T-128 | diretor | montando_contexto", 113]`.

E a metrica que produz o numero **nao mede o que a frase afirma**. Em
`outbox/codigo/medir-rodadas.js:75-80`:

```js
function abaixoDaFaixaDeExecucao(l) {
  if (!l.papel || l.erro) return false;
  if (l.tipo_ordem === "escalada_esgotamento") return true;   // <- as 113
  if (l.lab) return true;
  return !ESTADOS_DA_ESCADA.has(l.estado);
}
```

Uma escalada conta como "degrau abaixo da execucao" **por auto-declaracao de `tipo_ordem`**, nao por
observacao de progresso. Logo `rodadas_com_degrau_abaixo_da_execucao: 113` e, linha a linha, o mesmo
conjunto que a §7 reporta como o defeito remanescente:

> "**113 de 120 rodadas serviram a mesma escalada de esgotamento**, para 113 atores ineditos."

**O mesmo numero e usado na §6 como prova de que o conserto destrava a fila e na §7 como prova de que
a fila continua travada, e as duas secoes nao se referenciam.** O criterio 3 pergunta se o conserto
destrava o que esta abaixo. A resposta medida, em ambas as leituras, e **nao**: 113 atores ineditos
receberam uma ordem que nao moveu nada. O criterio 3 disparou, e o resgate e circular.

**Menor conserto:** trocar o cabecalho de `passou` para o estado que os proprios dados sustentam, e
reescrever a ultima frase da §6 dizendo que as 113 rodadas de V2b **sao** as 113 rodadas da §7 — sem
oferece-las como satisfacao do criterio 3. Nenhuma medicao nova e necessaria: os dois numeros ja
estao publicados e sao o mesmo.

---

### 2. `maior` — V1 e V2 rodaram sobre copias DIFERENTES, e a §6 diz "mesma copia-base"

§2 publica um censo de 159 tarefas e o chama de *"a base de todas as corridas"*. §6 abre com
*"(mesma copia-base, mesmo gerador, mesmo numero de rodadas)"*. Os `resumo.root` das tabelas
publicadas dizem outra coisa:

| corrida | `resumo.root` |
|---|---|
| V1, V1b | `.../scratchpad/`**`V1`**`-research/tarefas` |
| V2, V2b | `.../scratchpad/`**`V2`**`-research/tarefas` |

Sao duas copias, tiradas em instantes diferentes, e a segunda **demonstravelmente contem tarefas que
a primeira nao tinha**: V2b serve `T-153`, `T-154`, `T-155` e `T-156`, ausentes do censo da §2. Tres
numeros da §6 nao se derivam do que foi publicado:

| afirmacao da §6 | valor publicado / derivavel de `rodadas-V2.json` |
|---|---|
| "pastas que mudaram de estado: **28**" | **25** pastas distintas transicionaram (37 rodadas de transicao) |
| "O freio armou em **1 de 30** pastas servidas" | **27** pastas distintas foram servidas — 1 de 27 |
| "o censo final da copia mostra `montando_contexto` 28, `criada` 2, `contexto_pendente` 0" | nenhum artefato publica censo final; das pastas tocadas, 25 terminam em `montando_contexto` e 1 em `em_conformidade` |

A comparacao antes/depois da §6 e a peca central da entrega, e ela nao e um A/B controlado sobre a
mesma populacao: e uma corrida sobre a copia V1 contra uma corrida sobre a copia V2, com populacoes
de tamanho diferente e nenhum censo publicado para a segunda.

**Isto nao derruba a direcao do resultado** — o mecanismo e deterministico e T-127 bloquearia
qualquer copia que a contivesse naquele estado. Derruba o **escopo declarado**: a entrega afirma um
controle que nao executou, e tres de seus numeros nao batem com seus proprios artefatos.

**Menor conserto:** publicar o censo da copia V2 (ou declarar que nao foi tomado), corrigir os tres
numeros para 25 / 1-de-27, e trocar "mesma copia-base" por "duas copias, tiradas em instantes
diferentes", dizendo quais tarefas a segunda tinha a mais. Nenhuma rodada nova.

---

### 3. `maior` — a explicacao mais barata do resultado de V2 nao foi construida nem excluida

Ver `## Explicação rival`, que desenvolve o argumento. Registro aqui a severidade e o conserto.

**Menor conserto:** declarar na §5 que V2 nao discrimina entre o freio proposto e a intervencao
minima ("nao servir uma candidata cuja reserva esta recusada nesta visita"), e que a metade
**escalada** do conserto nao tem medicao que a sustente. Nenhuma rodada nova; e uma declaracao de
limite, do mesmo tipo dos nove que a §8 ja faz.

---

### 4. `menor` — `rodadas-V2.json` publica `2` onde a prosa afirma que o valor correto e `0`

§8 declara o defeito de metrica e diz: *"os campos afetados sao apenas esse contador em
`rodadas-V1.json` e `rodadas-V2.json`, e o valor correto para os dois e 0"*. O arquivo entregue de
fato traz `rodadas_com_degrau_abaixo_da_execucao: 2`, e as duas linhas responsaveis sao
`T-147 | diretor | contexto_pendente` e `T-147 | diretor | montando_contexto` — exatamente os dois
falsos positivos por papel que a §8 descreve. A aritmetica da errata **confere**; o que nao confere e
o artefato, que nao foi regerado. Quem reproduzir le `2` e a prosa diz `0`.

**Menor conserto:** regerar as duas tabelas com o gerador entregue (o comando ja esta publicado e a
corrida custa ~11 s), ou marcar o campo como `obsoleto` dentro do proprio JSON.

---

### 5. `menor` — `ordens_distintas: 39` conta pares (pasta, estado), nao pastas

O campo `estado` das linhas e o estado **depois** da transicao, nao o estado servido: `despertar.js`
sobrescreve `ordem.estado_atual = r.state.status` quando a reserva passa. Por isso a distribuicao de
V2 traz a mesma pasta duas vezes (`T-125 | ... | contexto_pendente` e
`T-125 | ... | montando_contexto`), e 12 das 39 "ordens distintas" sao repeticoes de pasta num
segundo estado. Pastas distintas servidas: **27**. O numero de 39 e uma medida legitima de movimento
da fila, mas a §4.1 rotula a coluna como "estado servido", o que ele nao e.

**Menor conserto:** renomear o campo para `estado_apos` (ou `ordens_distintas` para
`pares_pasta_estado_distintos`) e corrigir o rotulo da coluna da §4.1.

---

### 6. `menor` — o titulo da §7 afirma "mais dois degraus"; so um deles foi medido no motor vivo

A §7 titula *"o mesmo defeito esta em pelo menos mais dois degraus"*. Das duas faixas extras, a de
lab (V5, 6 de 6) rodou com `"motor":"vivo"`; a da escalada (V2b, 113 de 120) rodou com
`"motor":"freio"` — o prototipo. O corpo da §7 declara isso e ate levanta a hipotese de que a
escalada seja realimentada pelo proprio caminho de reselecao, dizendo **nao afirmo** que e a causa.
O titulo nao carrega a ressalva, e e ele que a proposta de oportunidade repete.

**Menor conserto:** titular "mais um degrau medido no motor vivo, e um segundo medido so no
prototipo". Ja escrevi essa ressalva dentro de `Z-053` ao encaminhar a proposta.

## Explicação rival

**A explicacao mais barata do resultado de V2 e: "T-127 deixou de ser servida".**

Qualquer intervencao que retire T-127 da faixa produz exatamente a mesma tabela da §6 — 39 ordens
distintas, 25 pastas andando, corrida maxima 2. Uma linha que pule uma candidata cuja reserva acabou
de ser recusada nesta visita, **sem** gravar `recusa_de_reserva` no ledger, **sem** contar atores
distintos e **sem** rotear para `servirEscalada`, daria o mesmo numero. V2 nao distingue as duas
intervencoes, e a entrega nao construiu essa alternativa.

Isso importa porque as duas metades do conserto tem custos e riscos diferentes, e so a primeira esta
medida:

- **metade 1 — gravar `recusa_de_reserva` e frear.** Medida por V2, e a medicao a sustenta. Conferi
  que o defeito que ela ataca e real: em `despertar.js:1432`, `registrarTentativa` so e chamada dentro
  de `if (ordem.tarefa && !ordem.proximo_estado)`; o ramo que trata reserva recusada
  (`despertar.js:1456`) grava `ordem.reserva_recusada` e faz `break` sem tocar no ledger. A entrega
  esta certa sobre o mecanismo;
- **metade 2 — devolver a candidata freada como escalada de diretor no fim da selecao.** **Nao ha
  medicao nenhuma que a sustente.** Em V2 ela nunca disparou (`escalada_esgotamento` em 0 de 40
  rodadas — e por isso o criterio de morte 2 nao disparou). O unico lugar desta entrega onde o destino
  `servirEscalada` aparece medido e V2b, e ali ele e um laco de 113 rodadas sem progresso.

Ou seja: **a metade nao-medida do conserto roteia para o unico destino que esta entrega mediu como
travado.** A §5 defende essa metade por construcao — "nos quatro degraus de veredito `faixa.proximo`
e `null`, logo o freio nunca arma ali" —, e esse argumento e valido **contra reintroduzir OP-514**;
ele nao e evidencia de que a metade 2 seja necessaria, nem de que seu destino funcione.

A rival mais barata existe e nao foi excluida. Pelo §6 do papel isso e achado; classifiquei como
`maior` e nao `bloqueante` porque nao derruba a metade 1, que e a que carrega o resultado.

## O que não caiu

Tentei derrubar a entrega e **o nucleo dela nao caiu**. O que sobreviveu, conferido por mim e nao
aceito por leitura:

1. **Os cinco `sha256` publicados batem, todos.** Recalculei com `tr -d '\r' | sha256sum`:
   `despertar-com-freio.js` `0a787d68…`, `rodadas-V1.json` `1cfa3ab2…`, `rodadas-V1b.json`
   `25d66675…`, `rodadas-V2.json` `2877e5bb…`, `rodadas-V5.json` `9e5a5d74…`. Nenhuma divergencia;
2. **O motor vivo esta intocado, como a §8 afirma.** `research/ferramentas/despertar.js` tem
   `sha256` LF `2430084a1d2428db263f2033563bb9fc3b57f4eba6d654364dc55f2210742140` e `wc -c` `93090`
   — os dois valores exatos declarados. A entrega nao escreveu fora da outbox;
3. **O mecanismo da §3.1 e verdadeiro no codigo vivo.** Li `despertar.js:1432` e `1456`:
   `registrarTentativa` esta dentro de `if (ordem.tarefa && !ordem.proximo_estado)`, e o ramo de
   reserva recusada faz `break` sem gravar. Uma ordem **com** proximo estado cuja reserva foi
   recusada nao deixa rastro nenhum — exatamente como descrito. A consequencia que a entrega tira
   tambem confere: `bateram` fica vazio, logo o muro de `OP-514` nunca teria armado nesta faixa;
4. **Criterio de morte 1 nao disparou.** `maior_corrida_da_mesma_ordem` e 40 em V1 e 120 em V1b,
   ambos ≥ `ATORES_ANTES_DE_ESCALAR` = 2, com `ordens_distintas: 1` nas duas;
5. **Criterio de morte 2 nao disparou, e o controle e real.** Em `rodadas-V2.json` ha **zero** linhas
   com `tipo_ordem: "escalada_esgotamento"`, e `T-148` — que esta em `em_conformidade`, um degrau de
   veredito — foi servida como `revisor-integrador`, ordem normal. Nenhum ator com transicao legal
   recebeu escalada;
6. **A §4.2 esta correta, ate o milissegundo.** Li os eventos de `research/tarefas/T-127/eventos/`:
   os sete carimbos batem um a um com a tabela da entrega, e
   `Date.parse("2026-09-06T14:09:07.422Z") - Date.parse("2026-09-02T00:13:51.606Z")` = `395715816` ms
   = `109.921` h, o valor publicado. A parada de `T-127` foi mesmo em `contexto_pronto`, e nao em
   `executando`: a correcao que a entrega faz em `OP-626` **procede**;
7. **A §8 e uma lista honesta de limites, e nao encontrei limite omitido que a contradiga.** Ela
   declara que 40 atores inertes nao sao 40 agentes reais, que o prototipo nao rodou contra a suite,
   que o rodape de selecao le o repositorio vivo e nao a copia, e que 19 dependencias nao foram
   lidas. Todas as quatro sao restricoes reais e nenhuma foi usada para inflar o resultado;
8. **A pergunta 10 do papel (selecao de fontes) nao produziu achado.** Li as 15 exclusoes de
   `bundle/prova-contexto.md`. A unica que poderia mudar a conclusao seria
   `research/tarefas/T-127/tentativas.jsonl`, e ela esta excluida **por nao ter front matter**, com o
   conteudo integral transcrito na entrega — conferi contra o arquivo vivo e sao mesmo as duas linhas
   declaradas. As demais sao dependencias estaticas com limite declarado, ou a fila inteira, que
   entra como objeto medido e nao como fonte lida. **Nenhuma exclusao mediria a mesma coisa por outro
   caminho, e nenhuma e precedente que tornasse o resultado nao-inedito;**
9. **A pergunta 3 (gate de tautologia) nao se aplica** — nao ha formula fechada sobre quantidade
   aritmetica nesta entrega.

**E o controle vivo da §8.1 aconteceu comigo.** A ordem que abriu esta rodada chegou com
`reserva_recusada: {"codigo":"PROPOSTAS_PENDENTES", "estado_alvo":"em_revisao"}` contra `T-159`, e
`tentativas_sem_progresso` ausente — o caminho de codigo exato que a §3.1 mede, reproduzido sobre a
propria entrega, em producao, sem simulacao. Isso e evidencia independente e eu a registro a favor da
entrega.

**Resumo do alcance.** O achado 1 invalida o **veredito de topo** e o resgate do criterio 3; o achado
2 reduz o **escopo** do controle antes/depois; o achado 3 reduz o escopo do **conserto proposto** a
sua primeira metade. **Nao invalidam** a medicao do defeito (160 de 160), a identificacao da causa no
codigo vivo, nem a correcao factual de `OP-626`. E parcial, nao total.

## Oportunidades

Nenhuma oportunidade nova foi aberta por este parecer: os dois achados de processo que a critica
revelou ja estao enfileirados por outra porta, e abri-los de novo seria duplicata.

- **`Z-053`** (`research/zeladoria/Z-053-nenhuma-faixa-da-escada-de-despertar-js-freia-e-consertar-um.md`)
  e **`OP-630`**
  (`research/oportunidades/OP-630-uma-pasta-em-contexto-pronto-espera-indefinidamente-por-um-u.md`)
  foram criados por mim nesta rodada ao decidir as tres propostas da outbox de T-159 (papel §12),
  junto com a tarefa **`T-161`**. Ao redigir `Z-053` acrescentei, como limite conhecido do proprio
  item, a ressalva do achado 6: a faixa de escalada foi medida **so** no prototipo, e nao ha medicao
  de motor vivo para ela;
- os achados 1 a 6 sao defeitos **desta entrega**, com menor conserto nomeado item a item, e o
  caminho deles e a devolucao pelo `revisor-integrador` — nao a fila de oportunidades;
- registro, sem transformar em achado porque **nao e defeito da entrega e nao tenho medicao propria**:
  `npm run research:preflight` continua falhando por
  `research/evidencias/brain/C-020/evidencia.md`, que a §8.2 ja declara como trabalho em voo de outro
  ator. Conferi que segue fora do escopo desta rodada e nao o consertei, conforme `DESPERTAR.md` §6.
