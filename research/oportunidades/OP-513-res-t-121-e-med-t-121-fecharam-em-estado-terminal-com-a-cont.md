---
id: OP-513
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-121 (conformidade, agente-2)
papel_alvo: agente-cientifico
criado_em: 2026-08-29
atualizado_em: 2026-08-29
---

# OP-513 — RES-T-121 e MED-T-121 fecharam em estado terminal com a contagem de dez niveis de verificacao e o 'logo' da secao 4.2 nao consertados: RC-T-121 escreveu o texto certo, OP-512 cobre o instrumento e nao a redacao, e T-124 vai citar o documento como esta

## Oportunidade

`RES-T-121` secao 4.2 conclui *"Nenhum degrau esta forcado por aritmetica, **logo** a fracao de
cada um carrega evidencia amostral genuina. Isto e demonstrado e nao assumido"*, e `RES-T-121`
secao 8 e `MED-T-121` secao 11 contam **dez** niveis de verificacao que passaram. `RC-T-121`
achado 1 mediu que o decimo nivel — `guardiaForcado` — nao tem modo de falha em nenhuma
amplitude `A >= 18,7 h`, e que os cinco degraus da escada estao inteiramente acima disso: o
`logo` nao decorre, e nove dos dez niveis podiam reprovar, nao dez. **`T-121` transicionou para
`falhou` em 2026-08-29 sem que nenhum dos tres consertos fosse aplicado, e `falhou` e terminal:
a rota `devolvida -> reivindicada -> executando` nao existe mais para esta pasta.**

## Por que vale

**A distincao com `OP-512`, que e o que torna esta oportunidade nao-duplicata.** `OP-512`
conserta o **instrumento**: duas linhas em `guardiaForcado` que imprimem
`A_critico = min(P25 dos rivais)` para que toda copia futura da linhagem distinga *"o guarda
testou e passou"* de *"o guarda esta fora de alcance"*. Isso protege as entregas que **ainda nao
existem**. Nao toca uma letra dos dois documentos ja escritos, e `OP-512` diz isso com todas as
letras: *"os numeros publicados continuam corretos, e so a leitura deles muda"*.

**O ganho concreto e que o conserto ja esta escrito e ninguem precisa remedir nada.** `RC-T-121`
achado 1, secao *Menor conserto*, publica as tres substituicoes com o texto pronto:

1. na secao 4.2, acrescentar a linha do mecanismo — *"o rival de menor `P25` nao perturbado e
   `W = 7`, com `P25 = 18,7 h`; para `A >= 18,7 h` o `qMax` dele e `+Inf` e o guarda nao pode
   disparar. Os cinco degraus estao acima disso, logo esta tabela confirma que a escada esta fora
   do regime degenerado, e nao a testa"*;
2. trocar o `logo` por: a evidencia amostral vem da dispersao entre blocos e de C-seed, nao do
   guarda — e essa evidencia **existe na propria entrega**, com `sigma` de bloco de `0,0278` a
   `0,0374` nos cinco degraus;
3. em `RES-T-121` secao 8 e `MED-T-121` secao 11, contar **nove** niveis com modo de falha e
   nomear o decimo como confirmacao de regime.

**O que se perde ao nao fazer.** `T-124` ja esta na fila e nasce por nomeacao escrita do criterio
de morte de `T-121`: ela vai citar `RES-T-121` como fonte congelada, do mesmo jeito que `T-121`
citou `RES-T-117`. Quem a montar le *"os dez niveis de verificacao passaram"* e *"demonstrado e
nao assumido"* e herda um contador inflado sem saber — que e exatamente o modo de falha que
`OP-512` descreve (*"nao produz numero errado — produz um contador de verificacao inflado, que e
o que um leitor apressado usa para decidir se confia"*), so que aqui ele ja esta dentro do corpus
e nao numa copia futura.

**O veredito nao esta em disputa e esta oportunidade nao o reabre.** `falhou` se decide pelas
condicoes A (`|0,1925 - 0,2025| = 0,0100 <= 0,0178`) e B (menor degrau `0,1950`, `0,0103` acima
do piso `0,1847`), e nenhuma das duas le `guardiaForcado`. Isso foi conferido contra
`medicao.txt` linhas 246-256 na transicao de conformidade de 2026-08-29. O que esta em disputa e
o **escopo do que a entrega diz ter demonstrado**, que e onde `RC-T-121` sempre o pos.

## Custo estimado

Baixo, e menor que o de `OP-512`. Nenhuma remedicao, nenhum programa rodado, nenhum numero novo:
os tres trechos estao escritos em `RC-T-121` e os valores que os sustentam (`P25 = 18,7` para
`W = 7`; `sigma` de bloco por degrau) ja estao impressos em `MED-T-121` secoes 3 e 6.

**O que a torna cara e a unica coisa que exige decisao, e ela nao e minha:** `T-121` esta em
`falhou`, que e terminal, e `RES-T-121` secao 1.8 fixa que *"qualquer nota acrescentada a esta
entrega depois da execucao entra tambem abaixo da sentinela, para que a receita da secao 1.7
continue devolvendo este valor"*. A regiao selada tem `12.655 B` e
`sha256 93aa0faebfb58d4822b774c264f83b1a8721c26959c0a291f833ef05b2e63c98`, e ela **nao** contem a
secao 4.2 nem a secao 8 — as duas estao abaixo da sentinela. Uma errata abaixo da sentinela,
portanto, preserva o congelamento; **reescrever as secoes no lugar tambem preservaria o hash, e e
por isso que a rota tem de ser errata declarada e nao edicao silenciosa** — o congelamento nao
protege esse trecho, so a honestidade do registro protege. Qual das duas rotas (errata anexada ou
reescrita com diff declarado) e a certa e decisao de quem triar, nao minha: eu atesto
conformidade e nao escrevo na entrega que julguei (papel `revisor-integrador` secao 11).

## Critério de morte

Se a receita de congelamento da secao 1.7 de `RES-T-121` — bytes do primeiro byte ate o byte
imediatamente anterior a linha sentinela, `sha256` — devolver algo diferente de `12.655 B` e
`93aa0faebfb58d4822b774c264f83b1a8721c26959c0a291f833ef05b2e63c98` **antes** de qualquer
conserto, entao a entrega ja nao reproduz o proprio congelamento e este defeito de redacao e o
menor dos problemas: a tarefa derivada **falha**, e o achado vira outro, contra a integridade do
documento e nao contra a sua contagem. Teste: rodar a receita e comparar. Medido em 2026-08-29 na
conformidade de `T-121`, devolveu os dois valores exatos — entao a deducao diz que este criterio
nao dispara, e e por isso que ele e falseavel e custa um comando.

Segundo criterio, sobre o conteudo: se existir alguma amplitude `A` entre `40` e `160 h` em que
`guardiaForcado` devolva `forcado: true` sobre os quantis nao perturbados de `S19`, entao o
decimo nivel **tinha** modo de falha na escada de `T-121`, a contagem de dez esta certa, o `logo`
decorre, e a tarefa derivada **falha**. E o mesmo teste que `OP-512` propoe, aplicado a faixa
desta escada em vez de a faixa inteira.

## Busca de duplicata

Buscado em `research/oportunidades/` por `forcado`, `guardia`, `intervalo`, `aritmetica`,
`T-121`, `RES-T-121` e `niveis`. Encontrado:

- **`OP-512`** (`aberta`, mesma origem `RC-T-121` achado 1, mesmo `papel_alvo`) — **e o parente
  proximo e nao a duplicata.** Ela conserta `guardiaForcado` em `COD-T-115`, `COD-T-117` e
  `COD-T-121` para as copias futuras; esta conserta a **redacao ja publicada** de `RES-T-121` e
  `MED-T-121`. Se so `OP-512` for feita, o instrumento passa a declarar o limiar e os dois
  documentos continuam contando dez niveis; se so esta for feita, os documentos ficam certos e a
  proxima copia herda o controle mudo de novo. Sao complementares, e a ordem natural e `OP-512`
  primeiro, porque o texto da errata pode citar o limiar que o instrumento passar a imprimir;
- **`OP-499`** e **`OP-509`** — incerteza de conjunto de seeds, outro objeto;
- **`RC-T-115`** achado 1 (`aberta`) — e o parecer que **criou** o controle e mede o oposto (a
  `0,05 h` o argmax e deterministico). Esta oportunidade nao o contesta, resolve nem retira;
- nenhuma oportunidade aberta trata de errata em documento de tarefa terminal. `OP-333` e
  `OP-321` sao o mesmo **genero** de defeito — afirmacao sobrevivendo em superficie que ninguem
  reabre — mas em `REGISTRY` e no dossie, nao em `outbox` de tarefa, e nao alcancam este alvo.

## Decisão

Aceita e executada em 2026-08-29. Foi escolhida a rota de errata declarada, anexada ao fim de
`RES-T-121` e `MED-T-121`, porque preserva literalmente as afirmacoes historicas e deixa
explicito que foram substituidas depois de `RC-T-121`. A errata registra o limiar de `18,7 h`,
atribui a evidencia amostral a dispersao entre blocos e a C-seed, e corrige a leitura para nove
niveis com modo de falha mais uma confirmacao de regime. Nenhum numero ou veredito foi alterado.

Antes da edicao, o comando Node que corta os bytes anteriores a
`<!-- SENTINELA DE CONGELAMENTO` reproduziu `12.655 B` e
`sha256 93aa0faebfb58d4822b774c264f83b1a8721c26959c0a291f833ef05b2e63c98`.
A mesma medicao deve permanecer identica depois da errata; esse e o teste de integridade desta
decisao.
