---
id: montagem:T-082:facdd5c7-cc2f-4be6-b5eb-f3adf8935e91
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-02
atualizado_em: 2026-10-02
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-082
papel: agente-cientifico
tarefa_sha256: e8470602c89df884c777aa9fbd29c7c2ae102f6bcc8df91fd08b4b16e486cd15
tarefa_contrato_sha256: d2437829e63fff9dd5c6ece09d6c67c7f66afc795c5a0fad9dbc70ead68f2ae8
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-082 (primeira montagem depois do reescopo do evento 000011)

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 5d9c215a03ffd5fb18944d9743c24905dcd76799ada11ccef698906bd5cf9da1 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| RES-T-080 | research/tarefas/T-080/outbox/resultado.md | a5f404b52b5ce7d7265a55363e25fb43ccd24cf4810e96e785d41a1d6edecaa2 | FONTE DE ANCORAGEM DO REESCOPO: a tabela da secao 3.3 (coluna 3 = e_obs + 1, e as colunas omega e log C/k que servem de ground truth) e a anomalia B da secao 7. Mesmo sha256 do campo fonte_sha256 do evento 000011. T-080 esta bloqueada: fotografia de outbox viva, congelada conscientemente | bloqueada |
| PROP-T-080 | research/tarefas/T-080/outbox/propostas.md | 7e8b85f5bd0cb5a776b483fd65d802732fd3d53be9ee734dc05caa21afdc51fb | a proposta integral (a quarta) que virou esta tarefa; contra ela se confere o que o reescopo manteve e o que retirou | bloqueada |
| OP-276 | research/oportunidades/OP-276-o-criterio-de-morte-de-t-082-e-satisfazivel-sem-medir-o-que-.md | 204577f19f1b78132e3b9490bd6c1a442a3c5bfd02b1eddb915f8cdc31f348c5 | por que o criterio antigo saiu, a identidade que decide o sinal por algebra, e o criterio de morte que o ramo 3 atende. Pedida pelo evento 000012 |  |
| OP-281 | research/oportunidades/OP-281-a-particao-a-i-b-i-que-t-082-manda-usar-nao-esta-definida-em.md | 3f686da4c0f47b91f4ddd6def5d81e0d6fd961f11198464cb59b0ee66daa9362 | por que a particao de arXiv:0709.4676 nao esta no bundle e qual das tres saidas o reescopo escolheu (a) |  |
| OP-277 | research/oportunidades/OP-277-o-portao-de-ground-truth-de-t-080-para-em-pi-10-7-e-a-medica.md | ac9f54ff12c0b451d28513f5f54ba9fd89d8d3a9895916f6a007c56d1aec60eb | o defeito de alcance do ground truth de T-080 (para em pi(10^7), mede ate 10^8) e a ausencia do .c dela; o programa desta tarefa nao pode repeti-lo |  |
| RES-T-059 | research/tarefas/T-059/outbox/resultado.md | b20b6d51b86fa80deddd4e2a010fa1a9e6aff5b16bf1bac77d39d3b038a4c994 | ground truth adicional do caso central: omega e Omega de C(2n,n) de n = 10^3 a 10^8 (secao 3.3), o tamanho de Omega - omega e a decomposicao do residuo em primos pequenos e grandes (secao 6.2). T-059 esta concluida, artefato imutavel |  |
| MED-C093-omega-central-2ln2 | research/evidencias/externas/MED-C093-omega-central-2ln2.md | 410aa05a5bf83503032eaa080e4abf0ae4b959fcbabad54df0ea2704f81e5013 | PRECEDENTE INTERNO: os blocos do caso central (2,1) por m = floor(n/p) e a frase que nomeia o residuo como correcao logaritmica de pi(n/c). R1, do arquiteto. Serve para conferir a derivacao geral no caso (2,1), nao a substitui |  |
| research.evidencias.omega-central-binomial | research/evidencias/omega-central-binomial.c | e42398207225fd7bccc5e53dc2396dbf11ce19e6a6a4212bb77766e09e83938f | o programa regeneravel de MED-C093 (Omega de C(2n,n) por Legendre com cross-check por carries): referencia de mecanismo para o ground truth, so do caso central e so de Omega |  |
| 5380972c-b4b9-49e9-a966-83f76b7933fc | research/tarefas/T-082/eventos/000011-tarefa-reescopo.md | cfe7677ed629d27bdabe555adf15cd0a630fddfc39517e8861e93208104be9cd | o reescopo na integra: motivo do diretor, as medicoes dele sobre o nulo e o que fazer se a tarefa falhar |  |
| a99438a2-c195-4f1c-b970-acf5706e8298 | research/tarefas/T-082/eventos/000012-tarefa-transicao.md | bfef91117f03a85d954436d7cea1d3f9ba0029e66307680d7ec06ba700580b9f | a decisao do diretor que reabriu a tarefa e diz o que o bundle precisa e o que nao deve conter |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md | existe no disco (7462 B, ls -la): o extrato de arXiv:0709.4676. Fica fora por decisao do diretor no evento 000012 (o bundle nao deve conter o corpo do artigo) e porque o objetivo proibe usar a particao (a(i), b(i)] como entrada; os trechos que T-080 cita verbatim chegam por RES-T-080 secao 2.3 |
| research/tarefas/T-080/fontes-externas/ | existem no disco (ls -la): os dois extratos de Erdos (17992 B e 12294 B), os dois PDFs (353186 B e 1486185 B) e os dois .log.md. Decidem procedencia e autoria do enunciado de primeira ordem, que e o objeto de T-080 e nao desta tarefa |
| research/evidencias/externas/PREC-C093-item7-xylouris-2007.md | existe no disco (22674 B, wc -c): entidade de procedencia do item 7. Os titulos de secao (grep -n '^#') tratam de enunciado-alvo, fonte, ponte omega -> Omega, atribuicao e classificacao; o mesmo grep com 'a(i)', 'segunda ordem' e 'second' nao devolveu linha alem dos titulos. Nao mede o excesso |
| research/evidencias/brain/C-093/evidencia.md | existe no disco (1701 B): dossie em fase preparada, nao autoritativo (nota de montagem 5). A linha autoritativa de C-093 entra por REGISTRY.md; incluir os dois lados seria dual-write |
| artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md e paper_kummercarries.tex | existem no disco (21863 B e 36910 B): o preprint da Rota 24 e o .tex, com a derivacao interna de PRIMEIRA ordem do caso central por particao de intervalos. Fora de fontes-legadas/ e de research/, sem entidade declarada. A busca da nota de montagem 4 devolveu 5 linhas, nenhuma sobre termo de segunda ordem de omega; os blocos do caso central chegam por MED-C093 |
| research/evidencias/omega-paley-exato.c | existe no disco (3132 B): o outro .c de research/evidencias/ (ls devolve dois). Mede omega de grafo de Paley, outro objeto com o mesmo simbolo |
| research/revisoes/RC-T-080-*.md e RC-T-059-*.md | existem no disco: tres pareceres contra T-080 (21597 B, 17131 B e 9291 B, os tres resolvida) e um contra T-059. Julgam a afirmacao de ausencia de Omega e a procedencia. O achado 2 do primeiro parecer de T-080, que e o que toca esta tarefa, esta integral em OP-276; o achado 3 esta em OP-277 |
| research/oportunidades/ — as demais oportunidades cujo texto cita T-082 | exclusao EM BLOCO: grep -l T-082 sobre research/oportunidades/OP-*.md (sem os .log.md) devolve 12 arquivos; 3 entram (OP-276, OP-277, OP-281). Os outros 9 — OP-258, OP-259, OP-278, OP-280, OP-292, OP-396, OP-422, OP-564, OP-565 — tem titulo sobre criterio de outra tarefa, texto de T-080, roteamento do despertar ou portao de bloqueio, em que T-082 e caso ou vizinho. Lidos por titulo, nao por corpo |
| research/oportunidades/OP-786, OP-804 e OP-810 | existem no disco: as tres que a ordem do despertar trouxe. Lidas (nota de montagem 6); nenhuma mede o objeto desta tarefa |
| research/oportunidades/OP-797-t-080-rodada-3-autoria-da-ponte-omega-omega-segue-negada-a-e.md | existe no disco, aceita: a causa do bloqueio vigente de T-080. Trata da autoria da ponte omega -> Omega, nao da tabela da secao 3.3 |
| research/revisoes/RC-T-146-bloqueio-caiu-le-so-o-ultimo-bloqueio-enquanto-o-portao-que-.md | existe no disco: cita T-082 como caso de portao de bloqueio (grep -l T-082 em research/revisoes). Defeito de ferramenta do fluxo |
| research/tarefas/T-080/bundle/, research/tarefas/T-059/bundle/ e research/tarefas/T-059/outbox/propostas.md | existem no disco: os bundles das duas tarefas-fonte e as propostas de T-059 (8028 B). As fontes de que esta tarefa precisa estao congeladas aqui a partir da origem |
| research/tarefas/T-081/ | existe no disco: a tarefa irma nascida da mesma PROP-T-080 (faixa do Satz de 1973 pela imagem do scan). Outra pergunta |
| research/tarefas/T-082/eventos/ (os outros 11), lease/ e tentativas.jsonl | existem no disco: rastro operacional desta tarefa. O que importa esta na tabela da nota de montagem 1; os eventos 000011 e 000012 entram na integra |
| research/oportunidades/*.log.md e research/revisoes/*.log.md | exclusao EM BLOCO da serie inteira: 812 e 262 arquivos (ls com wc -l), um por entidade, com o rastro de mudancas e nao o conteudo |
| .claude/worktrees/ | existe no disco: copias de arvore de trabalho (find devolveu ali uma segunda copia de MED-C093 e do .tex). Nao sao fonte |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
