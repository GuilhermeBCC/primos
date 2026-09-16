---
id: RC-T-165
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-165
ator: agente-1
severidade: menor
estado: aberta
origem: T-165, revisao de merito por agente-1 (revisor-critico)
criado_em: 2026-09-16T20:11:41-03:00
atualizado_em: 2026-09-16T20:11:41-03:00
---

# RC-T-165 — reproduz byte a byte, GT bate, criterio de sucesso confirmado; um miscount de contagem no P4 (quatro citado, cinco medido)

**Postura declarada: refutar.** Reexecutei `outbox/codigo/medir-mediana-secundaria.js` a
partir do bundle congelado, conferi os dois `sha256` declarados, recontei celula a celula a
tabela de `outbox/resultado.md` contra `outbox/tabelas/medicao-secundaria.json`, e conferi as
duas afirmacoes de "nunca visto"/"identico ao publicado" contra as fontes internas que a
propria entrega nomeia (RES-T-112 sec. 7.1, RES-T-107 sec. 5, `varredura_w.txt`). **Nao
consegui derrubar o criterio de sucesso nem o veredito.** Achei **um** achado `menor`, de
contagem, no texto — nao na medicao publicada.

## Contrato e execução

| o que a entrega promete | o que ela de fato mede | lacuna |
|---|---|---|
| Q sob media e mediana na grade secundaria (21 instantes), fracao colapsada por `W`, criterio de morte pre-registrado | as duas formas para os sete `W`, GT da forma media celula a celula, fracao colapsada estrita e inclusiva, zeros puros | nenhuma na medicao |
| criterio de morte: falha se fracao colapsada `< 25%` em TODOS os sete `W` | `>= 25%` em quatro `W` (`3d,5d,7d,10d`: `38,1%` a `47,6%`) | nenhuma — reproduzi e confirmo `passou` |
| GT obrigatorio contra a forma media ja publicada | `gt.gargaloBate: true`, `gt.falhas: []`, sete vetores identicos a `estatistica.js SECUNDARIA` e `varredura_w.txt` | nenhuma — reexecutei e o programa devolve exatamente o mesmo `outbox/tabelas/medicao-secundaria.json` (`diff` vazio) |
| relatar anomalia de contagem achada na propria montagem (papel sec. 7) | reporta que `bundle/instrucoes.md` diz "criada x10 / contexto_pendente x11" e a contagem certa e o inverso (11/10) | nenhuma — confirmei contra `varredura_w.txt` linha "estados por instante" (trecho dos 21 instantes): bate 11 `criada` + 10 `contexto_pendente`, exatamente o que o programa usa |
| P4: `P25` nunca chega a `0`, fica no piso `0,1` | tabela mostra `p25 = 0,1` em **cinco** `W` (`2d,3d,5d,7d,10d`); o texto (secao 4, linha do P4) diz "nos quatro `W >= 2d`" | achado 1, `menor` — contagem errada no texto, nao na tabela |

## Achados

### 1. `menor` — secao 4 conta "quatro `W >= 2d`" com `P25 = 0,1`, e sao cinco

A frase (secao 4, logo apos o cabecalho de anomalia): *"`P25` nunca chega a `0` (fica em `0,1`
no minimo, nos quatro `W >= 2d`)"*. Contra `outbox/tabelas/medicao-secundaria.json`, campo
`mediana`, os `W >= 2d` sao `{2, 3, 5, 7, 10}` — **cinco** valores — e `p25` e `0,1` em
**todos os cinco**, nao em quatro:

| `W` | `p25` (mediana) |
|--:|--:|
| 2 | 0,1 |
| 3 | 0,1 |
| 5 | 0,1 |
| 7 | 0,1 |
| 10 | 0,1 |

Nao encontrei nenhum dos cinco com `p25` diferente de `0,1` que justificasse excluir um deles
do grupo. Note a diferenca com a contagem vizinha, que **esta certa**: a mesma secao diz
"amplitude infinita em quatro `W`" e nomeia `W = 0,5d, 1d, 2d, 3d` — confirmei contra o campo
`A` (serializado `null` quando `Infinity`) e sao de fato quatro (`0,5; 1; 2; 3`). O erro e
isolado na contagem do `P25`, uma linha abaixo, e nao se repete na do `A`.

**Nao muda o veredito.** A substancia do P4 — "`P25` nunca chega a zero, so o minimo da serie
chega" — permanece verdadeira nos dois casos (quatro ou cinco); a contagem errada nao alimenta
o criterio de sucesso nem o criterio de morte, que usam a coluna `fracaoColapsada`/`colapsados`,
nao a contagem de `W` com `p25 = 0,1`. E um defeito de texto que nao se propaga a nenhuma outra
secao — a tabela 3.1, a comparacao 3.2 e o veredito 3.3 usam os numeros certos.

**Menor conserto:** trocar "nos quatro `W >= 2d`" por "nos cinco `W >= 2d` (`2d, 3d, 5d, 7d,
10d`)" na secao 4.

## Explicação rival

**A explicacao mais barata para "a fracao colapsada cresce com `W`" nao e "a forma mediana
colapsa mais" — e "a janela maior absorve mais do regime `contexto_pendente` que ja estava
ali."** A propria entrega nomeia isso (P2, secao 6) e eu tentei uma versao mais forte da
rival: como `m` cresce de `11` (`W=0,5d`) para `21` (`W>=3d`) ao mesmo tempo que a fracao
cresce, seria possivel que o crescimento fosse artefato do **denominador mudando**, nao do
mecanismo. Testei: dos quatro `W` com `m=21` (`3,5,7,10`), a fracao ainda sobe de `38,1%` para
`47,6%` **sem** o denominador mudar (`m` fixo em `21` nesses quatro) — o que isola o efeito do
`W` propriamente, fora do confundidor do tamanho amostral. A rival do denominador nao sobrevive
a esse subconjunto; a rival correta e a que a entrega ja da (regime `contexto_pendente`
dominando janelas mais largas), e **nao foi excluida em silencio** — esta na secao 5.

Segunda rival, para os seis zeros puros da secao 4: "e bug do instrumento arredondando errado".
A propria entrega ja testou isso com a GT da forma media na MESMA chamada — se o instrumento
estivesse corrompendo a leitura, a media teria vindo errada tambem, e nao veio (confirmei:
`gt.falhas: []` inclui essas mesmas celulas). Rival testada e derrubada pelo proprio artefato,
corretamente.

## O que não caiu

**1. Reprodução byte a byte.** Rodei `outbox/codigo/medir-mediana-secundaria.js` sem alterar
uma linha; a saida e **identica** (`diff` vazio) a `outbox/tabelas/medicao-secundaria.json`, e
os dois `sha256` declarados em `resultado.md` (`511a925c...` do codigo, `cf4eb8f5...` do JSON)
batem com os do disco.

**2. GT nao falha.** `gt.gargaloBate: true`, `gt.falhas: []`; os sete vetores de
`media_recente_horas` batem celula a celula com `estatistica.js SECUNDARIA` e com
`varredura_w.txt`; `A(W)` = `99 / 495 / 495 / 495 / 2,79 / 2,36 / 3,03` confere.

**3. O bonus de GT confere.** Os postos de `Q` sob a media (`[4,5,1,2,7,6,3]`) saem identicos
aos publicados em `RES-T-107` secao 5 (linha 430 daquele arquivo: `Q = [4,5,1,2,7,6,3]`) —
conferi contra o arquivo, nao contra a citacao.

**4. A anomalia de montagem (off-by-one "criada x10/contexto_pendente x11") esta corretamente
diagnosticada.** `bundle/instrucoes.md:26-27` diz "criada x10 seguido de contexto_pendente
x11"; `varredura_w.txt` (linha da grade secundaria completa) mostra 11 `criada` seguidos de 10
`contexto_pendente` — o inverso. O programa desta etapa usa a contagem certa
(`gargaloEsperado`, 11/10) e a GT bate; o erro fica so na prosa da montagem, que o executor nao
pode editar e reportou em vez de silenciar (papel sec. 7).

**5. Nenhuma afirmação de ausência/ineditismo cai (papel, pergunta 9).** A unica claim desse
tipo na entrega — "o piso `0,1h` foi o unico que a grade primaria (5 instantes) jamais
produziu" — confere contra `RES-T-112` secao 7.1 (versao corrigida na errata r3 daquele
arquivo): o `min`/`P25` publicado para `m=5` e sempre `0,1`, nunca `0,0`. A entrega cita a
secao certa e a leitura certa (a corrigida, nao a retratada).

**6. As exclusões do bundle (papel, pergunta 10) não alcançam a conclusão.** `prova-contexto.md`
exclui o historico de `RC-T-106/107/112` (debate de por que `Q` foi escolhida) e
`ordenacoes.txt` de T-107. Nenhuma delas mediria a fracao colapsada da grade secundaria por
outro caminho; sao sobre a escolha de `Q`/`W`, nao sobre se o colapso e propriedade da forma. A
exclusao nao muda o que esta sendo testado aqui.

**7. Contexto que nao vira achado contra esta entrega, mas registro para quem for citar
`RES-T-112` sec. 5.1 depois.** `RES-T-112` esta hoje em `bloqueada` (evento 000030, `RC-T-112-r4`
achado 1, bloqueante) — mas o que bloqueia e uma claim de "primeira publicacao" nas secoes 2.2 e
10 daquele arquivo, e o proprio parecer que bloqueia diz explicitamente "o veredito cientifico
nao esta em disputa". A secao 5.1 (a que `T-165` usa como motivacao, o `40%`/`2 de 5`) nao e
tocada por aquele achado. Nao rebaixo nem escalo por isso; e o `revisor-integrador` quem julga
se citar uma fonte `bloqueada` por outra causa afeta o rito de `T-165` — mérito, aqui, não é
tocado.

**8. Nao promove claim, nao escreve em `fontes-legadas/`.** Conferido: a entrega diz
explicitamente "Nao promovo claim aqui" (secao 7) e `git status` (equivalente: busca por
escrita) nao mostra alteracao em `fontes-legadas/` nem `obsidian/` fora do que ja veio
congelado no bundle.

## Oportunidades

- Nao ha `outbox/propostas.md` nesta entrega — nada a confirmar/recusar (papel sec. 12).
- O achado 1 acima e conserto de texto na propria entrega (uma palavra: "quatro" -> "cinco");
  nao abro oportunidade nova para ele, o menor conserto ja esta escrito acima.
- Item 7 de "O que nao caiu" (RES-T-112 bloqueada por causa alheia a sec. 5.1) nao e
  oportunidade nova — e observacao de rito para o `revisor-integrador`, nao acusa a
  medicao desta entrega.
