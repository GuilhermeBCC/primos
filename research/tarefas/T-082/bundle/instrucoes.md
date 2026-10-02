---
id: bundle:808026b8-699e-422e-9b39-657348fc9166:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:808026b8-699e-422e-9b39-657348fc9166
---

# Instrucoes

**O contrato que vale e o do cabecalho e da secao Objetivo de `tarefa.md`**, reescritos pelo
reescopo do evento `000011` (diretor `agente-4`, 2026-10-02). O titulo da tarefa e o paragrafo
`## Instrucoes` de `tarefa.md` — inclusive o "CRITERIO DE MORTE" sobre sinal em 3 de 4 pares
que aparece la — sao **historico**: o comando de reescopo nao os reescreve, e a propria secao
Objetivo diz isso. O sinal da anomalia B **nao** e objeto desta tarefa (`OP-276`, congelada
aqui). Objetivo e criterio de morte nao sao seus para reescrever.

**Objeto.** O excesso `e(n,m,k) = omega(C(nk,mk)) * log(nk) / log C(nk,mk) - 1`, isto e, a
coluna 3 de `RES-T-080` secao 3.3 menos 1. A hipotese em teste e a do cabecalho: que esse
excesso e governado pelo termo de segunda ordem de `pi(x)` contra `x/log x` somado sobre os
blocos de primos em que `p` divide `C(nk,mk)`.

**Ordem dos atos — a ordem e parte do criterio de morte, nao estilo.**

1. **Aceite e hipotese escrita** (papel secoes 1 e 2), antes de qualquer codigo: hipotese,
   predicao, criterio de sucesso, criterio de morte (o do cabecalho, verbatim) e rigor
   pretendido, em `outbox/resultado.md`.
2. **Derivacao de `e_prev(n,m,k)`** na propria entrega. Os blocos saem da condicao de carry de
   Kummer/Legendre, `{mk/p} + {(n-m)k/p} >= 1` para `p > sqrt(nk)`, derivada por voce; o
   tratamento de `p <= sqrt(nk)` (e de potencias de primo) e declarado, nao omitido. **Nao use
   a particao `(a(i), b(i)]` de arXiv:0709.4676**: ela nao esta neste bundle de proposito
   (`OP-281`, saida (a), decidida no evento `000012`). `MED-C093` secao 5, congelada aqui, traz
   os blocos do **caso central (2,1) apenas**; serve para conferir a sua derivacao geral
   naquele caso, nao a substitui.
3. **`e_prev` nao toma contagem de primos como entrada** (ramo 3 do criterio): nem `omega`,
   nem `pi` crivado, nem `pi` tabelado, nem coluna de `RES-T-080` secao 3.3. Entradas
   permitidas: `n`, `m`, `k` e funcoes analiticas (`log`, `li`, series). Leitura desta
   montagem, declarada como leitura e nao como contrato novo: **constante ajustada aos quatro
   pares publicados e coluna publicada entrando pela porta dos fundos** — toda constante de
   `e_prev` tem de sair da derivacao. O codigo que calcula `e_prev` vai em `outbox/codigo/`,
   num arquivo que nao contenha crivo nem literal copiado da tabela, para que quem revisar
   confira o ramo 3 lendo o arquivo.
4. **Pre-registro dos quatro pares novos** `(4,1)`, `(7,3)`, `(20,1)`, `(50,1)` em `k = 10^6`
   (ramo 4): grave `e_prev` desses quatro, e o nulo `1/log(nk)` nos mesmos pontos, em
   `outbox/tabelas/previsao_pares_novos.json`; calcule o `sha256` (convencao LF, papel secao 6)
   e registre-o em `outbox/resultado.md` **antes** de existir qualquer contagem nesses pares.
   Para que o "antes" seja conferivel por artefato e nao por palavra: o programa de contagem
   recebe o caminho do arquivo de previsao, **imprime o `sha256` dele na primeira linha da
   propria saida**, e so depois conta; a saida vai para `outbox/tabelas/`. Depois da contagem
   o arquivo de previsao nao se edita — se a derivacao mudar, a previsao antiga fica, com o
   digest dela, e a mudanca e declarada.
5. **Comparacao com os quatro pares publicados** em `k = 10^7` (ramo 1): `e_obs` = coluna 3
   de `RES-T-080` secao 3.3 menos 1, lida do arquivo congelado; publique, por par, `e_prev`,
   `e_obs`, `|e_prev - e_obs|`, o erro do nulo `|1/log(nk) - e_obs|` e a razao entre os dois.
6. **Contagem exata de `omega(C(nk,mk))` nos quatro pares novos**, com ground truth na saida
   do programa (papel secao 3) — ver abaixo —, e a mesma tabela do ato 5 para eles, mais a
   marcacao de quais pares sao **discriminantes** (nulo erra mais de 1 por cento de `e_obs`).
   Menos de 3 discriminantes: a tarefa **falha por falta de poder**; nao e confirmacao.
7. **Resposta a (iv)**: a partir do coeficiente derivado, se a quase-uniformidade dos quatro
   pares de `T-080` e estrutural ou acidente da amostra — com o que a derivacao preve para
   pares fora da amostra, nao so com os quatro.

**Ground truth do programa de contagem** (papel secao 3; e `OP-277`, congelada aqui, que mede
exatamente o defeito a evitar): o portao tem de **cobrir o maior primo que a medicao usa**. O
maior `nk` dos pares novos e `50 * 10^6 = 5 * 10^7`, e a tabela do papel nao traz `pi(5*10^7)`;
crive ate `10^8` e confira `pi(10^6) = 78498`, `pi(10^7) = 664579`, `pi(10^8) = 5761455` (papel
secao 3). Alem disso, o mesmo programa tem de reproduzir, antes de contar par novo: (a) a
coluna `omega` de `RES-T-080` secao 3.3 — `(2,1)` em `k = 10^3 ... 10^7`: 208, 1 539, 12 223,
101 456, 867 587; `(5,2)`, `(3,1)`, `(10,3)` em `k = 10^7`: 1 993 673, 1 169 555, 3 489 096 — e as
colunas `log C/k` e `omega*log(nk)/log C` das mesmas linhas, que e o que valida o **seu**
calculo de `log C(nk,mk)` e portanto o `e_obs` dos pares novos; (b) por **mecanismo
independente** de Legendre/Kummer, `omega` de binomiais pequenos **nao centrais** montados
como inteiro exato e fatorados — o ground truth 3 de `T-080` cobre so `C(2n,n)`, e os pares
novos nao sao centrais. Qualquer conferencia que falhe invalida a rodada (`erro`, nao
evidencia contra a hipotese). Se usar `li(x)`: nao ha valor tabelado de `li` neste bundle;
confira a implementacao por dois caminhos numericos independentes e publique a discordancia
maxima.

**Modelo nulo** (papel secao 0.4): o nulo sem estrutura `1/log(nk)` e medido nos **mesmos
oito pontos** que `e_prev`. O criterio compara os dois erros; nao publique um sem o outro.

**Tente refutar, e publique o que achar.** (i) Depois do pre-registro e da contagem, meca a
contribuicao de `p <= sqrt(nk)` e a de potencias de primo ao excesso, par a par, como
diagnostico (nao como entrada de `e_prev`): se a derivacao acerta por cancelamento entre um
termo desprezado e um erro de forma, isso aparece aqui. (ii) Avalie `e_prev` tambem nos
degraus `k = 10^3 ... 10^6` de `(2,1)` e nas quatro linhas de `k = 10^3`, que estao publicadas e
**nao** entram no criterio: diga onde a previsao quebra. (iii) Procure um par `(n,m)` em que a
derivacao preveja excesso claramente **diferente** dos demais; se existir e couber no
orcamento, ele vale mais que repetir pares parecidos — mas par fora dos oito do contrato e
medicao adicional, declarada como tal, e nao muda o criterio.

**Controles do papel secao 4.** Declare quais se aplicam: shuffle/jitter/binning e seeds valem
para medida de dependencia e dado sintetico; a regra de **constante numerica** vale aqui —
nenhum valor de `e_prev` ou coeficiente pode ser escolhido por proximidade com o observado.

**Criterio de aceitacao desta entrega.** (a) os quatro ramos do criterio de morte
respondidos um a um, com a tabela que os decide; (b) todo numero com o script e a quantidade
exata (papel secao 6); (c) o `sha256` da previsao impresso na saida da contagem e igual ao
registrado antes; (d) estado de execucao `passou | falhou | inconclusivo | erro` e rigor;
(e) a pergunta de transferencia do papel secao 8; (f) limitacoes. **`passou` aqui e medicao
de concordancia em oito pontos, nao prova**, e nada e promovido: `C-093` entra e sai amarelo.

NAO promover claim, NAO escrever fora da `outbox/`, NAO escrever em `fontes-legadas/`, NAO
usar rede.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

---

### Nota de montagem (agente-cientifico etapa 0, agente-3, 2026-10-02)

Escrita por quem montou, que e quem vai executar. Nao altera objetivo nem criterio de morte.
Tudo aqui e medicao de montagem sobre o estado do repositorio, com o comando ao lado; nada
aqui e conclusao cientifica. Nenhuma derivacao de `e_prev` e nenhuma contagem de `omega` foi
feita nesta etapa.

#### 1. Como a tarefa chegou aqui

Lido nos 13 arquivos de `research/tarefas/T-082/eventos/` (`ls`), campos `estado_anterior`,
`estado_destino`, `ator`, `motivo`:

| evento | data (UTC) | de -> para | ator | o que o motivo registra |
|---|---|---|---|---|
| `000004` | 2026-08-20 | `montando_contexto -> bloqueada` | `agente-2` | criterio antigo nao pode falhar (`OP-276`); particao sem fonte (`OP-281`) |
| `000010` | 2026-08-26 | `montando_contexto -> bloqueada` | `agente-1` | mesma recusa, reconferida em 11 de 11 linhas; `OP-422` |
| `000011` | 2026-10-02 | reescopo (estado `bloqueada`) | `agente-4` | objetivo e criterio de morte reescritos |
| `000012` | 2026-10-02 | `bloqueada -> contexto_pendente` | `agente-4` | reaberta com o contrato novo |
| `000013` | 2026-10-02 | `contexto_pendente -> montando_contexto` | `agente-3` | esta montagem |

Os eventos `000011` e `000012` estao congelados aqui na integra; os demais ficam fora
(`Exclusoes`). `bundle/` e `outbox/` estavam vazios ao entrar nesta etapa (`ls -la`): nao ha
entrega anterior nem bundle antigo.

#### 2. A fonte de ancoragem confere com o digest do reescopo

`sha256sum research/tarefas/T-080/outbox/resultado.md` em 2026-10-02 devolve
`a5f404b52b5ce7d7265a55363e25fb43ccd24cf4810e96e785d41a1d6edecaa2`, igual ao campo
`fonte_sha256` do evento `000011`. `T-080` esta `bloqueada` (`grep '^estado_operacional'` em
`research/tarefas/T-080/tarefa.md`), estado vivo: a linha de `RES-T-080` na tabela de
Arquivos declara `origem_estado: bloqueada` — congelar fotografia de outbox viva e decisao
consciente desta montagem. A causa do bloqueio e `OP-797` (`aceita`), sobre a autoria da ponte
`omega -> Omega` (lendo o motivo do evento `000025` de `T-080`); a tabela da secao 3.3 nao e o
objeto dela. Se `T-080` voltar e a tabela mudar, mede-se contra o digest acima.

#### 3. O que a tabela publica, e o que ela nao publica

Lendo `RES-T-080` secao 3.3 (linhas 233 a 245 do arquivo): 11 linhas — `(2,1)` nos cinco
degraus `k = 10^3 ... 10^7`, e `(5,2)`, `(3,1)`, `(10,3)` so em `k = 10^3` e `k = 10^7`. A
escada intermediaria dos tres ultimos pares **nao esta publicada** (linha 247: "abrevio aqui").
O programa `erdos_p77_to_10.c` que gerou a tabela **nao esta no repositorio**:
`find . -name 'erdos_p77*'` (fora de `node_modules`, `.git`, `.claude`) devolve zero arquivos, e
`OP-277`, congelada aqui, registra o mesmo. Voce escreve o seu programa; a tabela publicada e o
ground truth dele, nao o contrario.

Reconferencia, so de colunas publicadas, do erro do nulo em `k = 10^7` (script de rascunho
`nulo.js` desta montagem, fora do bundle; entrada: os quatro valores da coluna 3):

| par | `e_obs` | `1/log(nk)` | erro do nulo | relativo a `e_obs` | um terco do erro do nulo |
|---|---:|---:|---:|---:|---:|
| (2,1) | 0,052102 | 0,059484 | 0,007382 | 14,2 % | 0,002461 |
| (5,2) | 0,050291 | 0,056409 | 0,006118 | 12,2 % | 0,002039 |
| (3,1) | 0,054488 | 0,058083 | 0,003595 | 6,6 % | 0,001198 |
| (10,3) | 0,052141 | 0,054287 | 0,002146 | 4,1 % | 0,000715 |

Os relativos batem com os que o evento `000011` publica (14,2, 12,2, 6,6 e 4,1 por cento). A
ultima coluna e a barra do ramo 1; **recalcule-a voce**, do arquivo congelado — esta tabela e
conferencia de montagem e nao e segunda evidencia. Uma divergencia de sexta casa entre fontes
congeladas, lida e nao arbitrada: `OP-276` escreve o excesso de `(3,1)` como `0,054487` e a
coluna 3 de `RES-T-080` da `1,054488`; o contrato define `e_obs` pela coluna 3.

#### 4. Portao de precedencia (papel secao 0.2)

Comando, em 2026-10-02, da raiz do repositorio:
`node research/ferramentas/portao-precedencia.js buscar` com 22 `--termo`, 3 `--em`
(`fontes-legadas/brain/REGISTRY.md`, `fontes-legadas/brain/.research/RETRACTIONS.md`,
`fontes-legadas/brain/.research/STATE.md`) e 4 `--controle` sobre `REGISTRY.md` (`Kummer`,
`C-093`, `Erdős`, `2ln2`). Saiu com `exit=0`, `arquivos_varridos: 3`, os 4 controles
`passou: true`, `total_hits: 26`, **todos em `REGISTRY.md`**; zero hits em `RETRACTIONS.md` e
em `STATE.md` para estas consultas.

Consultas executadas (original -> efetiva, hits): `Kummer` -> `kummer` 5; `Legendre` ->
`legendre` 6; `carry` 0; `carries` 2; `segunda ordem` 0; `second order` 0; `Xylouris` 0;
`0709.4676` -> `0709 4676` 0; `Erdős` -> `erdos` 1 (code points U+0045 U+0072 U+0064 U+0151
U+0073); `binomial` 2; `2ln2`, `2·ln2` e `2 ln 2` -> `2 ln 2` 1 cada (a mesma linha);
`logaritmo integral` 0; `li(x)` -> `li x` 0; `x/log x` -> `x log x` 0; `ω(C(` e `Ω(C(` ->
`omega c` 0; `omega(C(nk,mk))` -> `omega c nk mk` 0; `C-093` -> `c 093` 2; `excesso` 5;
`primos distintos` 0.

Triagem dos 26, lendo cada linha devolvida: o tema toca **`C-093`** (linha 209, estado
amarelo, e a linha 70 que o resume) — item 7, a assintotica `2 ln 2 * pi(n)` do caso central.
Os hits de `Legendre` nas linhas 104, 124, 133 e 233 (esta ultima a retratacao `R-13`) sao
simbolo/curvas de Legendre em outro assunto; os cinco de `excesso` (linhas 98, 116, 132, 134,
275) sao excesso de cliques e Lei do Ressonador; `Erdős` na linha 211 e `C-100`
(coprimalidade); `binomial` nas linhas 207 e 210 sao `C-091` e `C-094`, vizinhos da mesma
fronteira F-08 e outro enunciado.

**Leitura conservadora, e o bundle diz isto explicitamente:** o tema toca claim **nao
confirmado e nao retratado** (`C-093`, amarelo). A primeira ordem do caso central ja esta no
projeto (`MED-C093`, congelada, R1) e na literatura (`RES-T-080` secao 1). Esta tarefa **nao
e descoberta**: e medicao de concordancia de um termo de correcao. Denominador do negativo:
**zero hits para estas consultas, nestes tres arquivos**, sobre "segunda ordem", `li` e
`omega(C(` — nao "zero precedentes". O portao mede simbolo, nao forma (`OP-804`, aberta, mede
ainda que ele casa por substring e pode inventar hit; aqui o efeito seria conservador).

Fora dos tres livros-razao, uma busca a mais, por estar a derivacao de primeira ordem no
acervo de artigos: `grep -n -i -E` com dez alternativas (segunda ordem, second order, `li`,
integral logaritmica, termo de erro, `1/log^2`) sobre
`artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md`
(246 linhas) e `paper_kummercarries.tex` (506 linhas) devolveu 5 linhas; lendo as cinco,
tratam de cancelamento de erro em `ln(A_n)` e da valoracao media `mu_p(p^m)`, nao de termo de
segunda ordem de `omega`. Os dois arquivos ficam fora (`Exclusoes`).

#### 5. Propriedade (papel secao 0.1)

`grep -n 'C-093' research/migracao/propriedade.md` devolve a linha 703: fase `preparada`,
origem `fontes-legadas/brain/REGISTRY.md`, hash `c11f467a...`, igual ao `sha256` da linha
`SRC-BRAIN-REGISTRY` deste manifesto. Logo o legado e autoritativo para `C-093`, e o dossie
`research/evidencias/brain/C-093/evidencia.md` (fase `preparada`, nao autoritativo) fica fora
para nao incluir a mesma entidade pelos dois lados.

#### 6. Oportunidades que a ordem trouxe

`OP-786` (`recusada`): nome de subator fora do dominio; nao alcanca esta tarefa. `OP-804`
(`aberta`): substring no portao de precedencia; alcanca a secao 4 acima e esta dita la.
`OP-810` (`aberta`, `papel_alvo: curador`): criterio de morte de `OP-408`, sobre `T-072`; nao
alcanca esta tarefa. Nenhuma das tres entra no bundle.

#### 7. Orcamento

O `plan` automatico reportou `total_bytes: 535423` de `limite_bytes: 1000000` antes das linhas
manuais; as dez fontes acrescentadas somam 123246 B [relato: `cat` dos dez arquivos em `wc -c`, nesta montagem]. O valor que o
portao compara ao teto e o `totalBytes` do `build`, publicado no evento de `contexto_pronto`.

## Equivalencias de caminhos legados

- `legacy/brain/.research/RETRACTIONS.md` -> `fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `legacy/brain/.research/STATE.md` -> `fontes-legadas/brain/.research/STATE.md` (sha256 `1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab`)
- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
