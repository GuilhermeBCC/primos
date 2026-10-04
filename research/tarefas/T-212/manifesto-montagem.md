---
id: montagem:T-212:aaaa0a06-c11c-4073-aed0-c7d2a381d560
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-04
atualizado_em: 2026-10-04
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-212
papel: agente-cientifico
tarefa_sha256: 617a342c5dbb775e807179ae564ee1e2c63f50193dd1451ae98d8e0212b0f9ca
tarefa_contrato_sha256: 065c56a69aed9bddaa0b4743d30b90f3332dbd3b2049cce35488a15cdd129fca
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-212 (primeira montagem)

## Instrucoes

**O contrato que vale e o de `tarefa.md`: objetivo e `criterio_de_morte` do cabecalho.** Nao
sao seus para reescrever. O paragrafo de origem da tarefa vem logo abaixo, verbatim, e depois
dele as instrucoes desta montagem.

> Paragrafo de origem (verbatim de `tarefa.md`, secao Instrucoes):
>
> Proposta pelo executor de T-082, confirmada por agente-4. Motivo declarado: em T-082 secao 7.2 o modelo de p <= sqrt(nk), com pi exato, errou pouco em nove pontos e destoou no par de n = 50 com m = 1 (coluna pequeno: modelo_com_pi_exato-obs do bloco D5 de outbox/tabelas/diagnostico_saida.txt). A secao 2.3 supoe que k/p atravessa muitos periodos entre primos vizinhos, o que enfraquece para n grande perto de sqrt(nk). Um ponto nao sustenta conclusao; se o efeito for real, o termo de primos pequenos da previsao precisa de outro modelo exatamente onde o excesso e maior. CRITERIO DE MORTE: falha (o ponto de T-082 era flutuacao) se o desvio padronizado ficar abaixo de 2 em modulo em todos os pontos medidos, ou se nao houver tendencia monotona com n em pelo menos dois dos tres valores de k NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

**Objeto.** Para cada ponto `(n, m = 1, k)`, com `N = nk`, `M = k`, `R = (n-1)k`, os primos
`p <= sqrt(N)`. Tres grandezas por ponto, cada uma nomeada no output do programa:

- `obs(n,k)` — contagem exata dos primos `p <= sqrt(N)` que dividem `C(N, M)`, pela condicao
  (K) de `RES-T-082` secao 2.1 (carry em **alguma** posicao `j`, por Legendre em aritmetica
  inteira exata);
- `E(n,k)` — o modelo `P(x)` de `RES-T-082` secao 2.3 somado sobre os **mesmos** primos:
  `E = soma_{p <= sqrt(N)} P(p)`. E a leitura desta montagem, declarada como leitura, de
  "avaliado com pi exato": em `outbox/codigo/diagnostico.js` de `T-082` a coluna
  `pequeno: modelo_com_pi_exato-obs` do bloco D5 sai de `eprev.omegaPrevisto` com `piExato` no
  lugar de `li` (linhas 71 e 119 do arquivo congelado). Confira voce que as duas formas
  coincidem a menos de extremos de bloco e publique a diferenca maxima;
- `V(n,k) = soma_{p <= sqrt(N)} P(p)(1 - P(p))` e `z = (obs - E)/sqrt(V)`. "Desvio-padrao
  binomial do proprio modelo" lido aqui como o da soma de Bernoulli independentes de
  parametro `P(p)` (Poisson-binomial), que e a hipotese do proprio modelo. Se voce ler de outro
  jeito, declare antes de contar.

Atencao ao sinal: D5 publica `modelo - obs`; `z` acima e `obs - modelo`. Declare a convencao
em toda tabela. Calcule `J(p) = floor(log N / log p)` por comparacao inteira (`p^J <= N <
p^(J+1)`), nao por logaritmo em ponto flutuante: um `J` errado na borda troca `P(p)`.

**Ordem dos atos — a ordem e parte do contrato, nao estilo.**

1. **Aceite e hipotese escrita** (papel secoes 1 e 2), em `outbox/resultado.md`, antes de
   qualquer codigo: hipotese, predicao, criterio de sucesso, criterio de morte (o do
   cabecalho, verbatim) e rigor pretendido.
2. **Leitura do criterio fixada antes de contar.** O criterio tem dois pontos que o texto nao
   resolve: (a) "tendencia monotona com n" de qual grandeza — `z` com sinal ou `|z|`; (b)
   monotona estrita ou nao-decrescente, sobre todos os `n` da grade. Fixe uma leitura em
   `resultado.md` **antes** da contagem, e ao fim publique o veredito tambem sob a leitura
   alternativa, sem trocar de leitura depois de ver numero. Ambiguidade nao e licenca para
   escolher a leitura que passa.
3. **Grade pre-registrada.** Pelo menos quatro `n` com `m = 1` e tres `k` (objetivo). A grade
   e sua, mas: inclua `n = 50` em pelo menos um `k`, e `n` acima de 100 (a pergunta e o que
   acontece quando `n` cresce; `T-082` ja mediu `n = 4, 20, 50, 100` em `k = 10^6`, bloco D5).
   Grave a grade e, por ponto, `E`, `V` e `pi(sqrt(N))` em
   `outbox/tabelas/grade_pre_registrada.json`, calcule o `sha256` (convencao LF, papel secao 6)
   e registre-o em `resultado.md` **antes** de existir `obs` em qualquer ponto da grade. O
   programa de contagem recebe o caminho do arquivo, **imprime o `sha256` dele na primeira
   linha da propria saida**, e so depois conta. Depois da contagem a grade nao se edita.
   Viabilidade, leitura desta montagem: a tarefa so precisa dos primos ate `sqrt(N)`, nao ate
   `N`; `N` muito acima de `10^8` cabe sem crivo grande. Se usar `Number`, mantenha `N` abaixo
   de `2^53` e diga isso; acima, `BigInt`.
4. **Ground truth na saida do programa** (papel secao 3), antes de qualquer ponto da grade:
   (a) `pi(10^6) = 78498`, `pi(10^7) = 664579`, `pi(10^8) = 5761455` — e o crivo tem de
   **cobrir o maior primo que a medicao usa** (licao de `OP-277`, registrada em `RES-T-082`
   secao 4); se o maior `sqrt(N)` passar de `10^4`, confira tambem `pi` no valor tabelado
   imediatamente acima dele; (b) reproduzir de `T-082`, congelado: a coluna
   `omega_p<=raiz obs` dos dois blocos de diagnostico (i) de `RES-T-082` secao 7.2 (oito
   pontos) e as colunas `pi(sqrt N)` e `pequeno: modelo_com_pi_exato-obs` do bloco D5 de
   `diagnostico_saida.txt` (dez pontos), esta ultima com a tolerancia que voce declarar antes;
   (c) por **mecanismo independente**: para `N` pequeno (centenas a poucos milhares), montar
   `C(N, M)` como inteiro exato (`BigInt`), testar `p | C` por divisao, e comparar com o teste
   de Kummer/Legendre para todo `p <= sqrt(N)`. Qualquer conferencia que falhe invalida a
   rodada (`erro`, nao evidencia).
5. **Nulo** (papel secao 0.4 e secao 4, dado sintetico): simule o proprio modelo — para cada
   ponto, sorteie Bernoulli independentes de parametro `P(p)` nos mesmos primos — com **no
   minimo 20 sementes** (mais, se couber), reporte por ponto `<z> +- sigma`, min e max, e
   aplique os dois ramos do criterio de morte a cada realizacao do nulo: publique com que
   frequencia o nulo sozinho atravessaria cada ramo. Isto **nao** muda o criterio; mede quanto
   ele discrimina. Com `S` sementes o percentil extremo resolvivel e `1 - 1/S` (papel secao 4).
6. **Contagem e tabela de decisao:** por ponto `n, k, N, pi(sqrt(N)), obs, E, obs - E,
   sqrt(V), z`, e os dois ramos do criterio respondidos um a um sob a leitura fixada no ato 2.
7. **Tente refutar, e publique o que achar** (diagnostico, fora do criterio): (i) sensibilidade
   a `k` com `n` fixo — repita `n = 50` (e o maior `n` da grade) em alguns `k` vizinhos do
   pre-registrado: se `z` oscila de sinal entre `k` vizinhos, uma "tendencia com `n`" num
   unico `k` pode ser propriedade daquele `k`; (ii) decomponha `obs - E` por faixa `J`
   (`J = 2`, `J >= 3`) e diga onde o desvio vive; (iii) meca diretamente a premissa que a
   origem da tarefa nomeia — quantos periodos de `k/p^j` sao atravessados entre primos
   vizinhos nas posicoes baixas — em funcao de `n`, e diga se ela acompanha o desvio. Ponto
   fora da grade e medicao adicional declarada como tal e nao muda o criterio.

**Controles do papel secao 4.** Shuffle, jitter e binning sao para medida de dependencia: diga
se algum se aplica e por que. A regra de dado sintetico vale para o nulo do ato 5. A regra de
constante numerica nao se aplica (nao ha constante a casar).

**Exposicao previa, declarada para a pergunta 10 do revisor.** Quem montou e quem executa e
`agente-4`, que tambem **confirmou** a proposta que virou esta tarefa (`PROP-T-082`, secao
"Decisao") e **escreveu** `RC-T-082` (parecer de merito sobre `T-082`, ator `agente-4`). O
parecer entra no bundle porque documenta por que a tarefa foi admitida (achado de
encaminhamento e recusa da proposta 1) e uma reexecucao independente da decomposicao D5; seus
numeros **nao** sao ground truth desta tarefa — o ground truth e o que `T-082` publicou.

**Criterio de aceitacao desta entrega.** (a) os dois ramos do criterio de morte respondidos
um a um, com a tabela que os decide, sob a leitura fixada e sob a alternativa; (b) todo
numero com o script e a quantidade exata (papel secao 6); (c) o `sha256` da grade impresso na
saida da contagem e igual ao registrado antes; (d) o nulo do ato 5 com a frequencia de
travessia de cada ramo; (e) estado de execucao `passou | falhou | inconclusivo | erro` e rigor;
(f) a pergunta de transferencia do papel secao 8; (g) limitacoes. **`passou` aqui e medicao de
um desvio sistematico de um modelo heuristico numa grade finita, nao prova**, e nada e
promovido: `C-093` segue amarelo.

NAO promover claim, NAO escrever fora da `outbox/`, NAO escrever em `fontes-legadas/`, NAO
usar rede.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

---

### Nota de montagem (agente-cientifico etapa 0, agente-4, 2026-10-04)

Escrita por quem montou, que e quem vai executar. Nao altera objetivo nem criterio. Nenhuma
contagem, nenhum `z` e nenhuma soma de `P(p)` foi calculada nesta etapa.

1. **Origem.** `T-212` nasceu da proposta 2 de `PROP-T-082`, confirmada por `agente-4`
   (secao "Decisao de agente-4 em 2026-10-02" do arquivo congelado). `T-082` esta `concluida`
   (`grep '^estado_operacional' research/tarefas/T-082/tarefa.md`): a outbox entra sem
   `origem_estado`. `bundle/` e `outbox/` de `T-212` estavam vazios ao entrar nesta etapa
   (`ls -R research/tarefas/T-212`). Nenhuma oportunidade cita `T-212`
   (`grep -l T-212 research/oportunidades/OP-*.md` vazio).
2. **O ponto que motivou a tarefa**, lido de D5 de `diagnostico_saida.txt` congelado, coluna
   `pequeno: modelo_com_pi_exato-obs`, so para localizar: dez pontos, o de `n = 50, m = 1,
   k = 10^6` destoa dos demais [relato: bloco D5, linha `50 1 1000000`]. Recalcule voce; esta
   linha e localizacao, nao evidencia.
3. **Portao de precedencia** (papel secao 0.2). A tarefa nao afirma novidade: mede uma
   heuristica interna de `RES-T-082`. Rodado assim mesmo: `node
   research/ferramentas/portao-precedencia.js buscar` com 10 `--termo` (`equidistribu`,
   `independencia`, `independência`, `carry`, `carries`, `Kummer`, `sqrt(nk)`,
   `posicoes baixas`, `C-093`, `desvio padronizado`), 3 `--em` (`fontes-legadas/brain/REGISTRY.md`,
   `.research/RETRACTIONS.md`, `.research/STATE.md`) e 2 `--controle` (`Kummer` e `C-093` em
   `REGISTRY.md`, ambos `passou: true`). Saiu `exit=0`, `arquivos_varridos: 3`, `total_hits: 10`,
   todos em `REGISTRY.md` (linhas 41, 67, 70, 72, 200, 209). Lendo-as: linha 41 e equidistribuicao
   entre spokes (outro objeto); as demais sao a fronteira F-08 e `C-093` (amarelo, itens 1-4
   atribuidos a Kummer/Legendre). Tema toca claim **nao confirmado e nao retratado**: esta
   tarefa nao e descoberta, e medicao de uma heuristica de modelo. Denominador: **zero hits em
   `RETRACTIONS.md` e `STATE.md` para estas consultas**, nao "zero precedentes".
4. **Propriedade** (papel secao 0.1): `grep -n 'C-093' research/migracao/propriedade.md` devolve a
   linha 703, fase `preparada`, origem `fontes-legadas/brain/REGISTRY.md`, hash `c11f467a...`,
   igual ao `sha256` de `SRC-BRAIN-REGISTRY` acima. Legado autoritativo; dossie fora.
5. **Orcamento.** O `plan` automatico reportou `total_bytes: 532785` de `limite_bytes: 1000000`;
   as dez fontes acrescentadas somam 143110 B (`cat` dos dez arquivos em `wc -c`, nesta montagem).
   O valor que o portao compara ao teto e o `totalBytes` do `build`.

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
| RES-T-082 | research/tarefas/T-082/outbox/resultado.md | a9268f4505c485a1ca46a16b65ce45ae827bbf3da1a7c5c090a074b101dbb319 | FONTE DO MODELO: secao 2.1 (condicao K), secao 2.3 (P(x), a heuristica em teste), secao 4 (ground truth e portao de alcance), secao 7.2 (o ponto n = 50 e as tabelas de omega_p<=raiz). T-082 esta concluida: artefato imutavel |  |
| PROP-T-082 | research/tarefas/T-082/outbox/propostas.md | b039c8fc7650a0a1ee768e040eb4b8084c041973ae1a7d4cab06692c25b63eff | a proposta 2 integral que virou esta tarefa, e a decisao de agente-4 que a confirmou |  |
| T-082-eprev | research/tarefas/T-082/outbox/codigo/eprev.js | 960e635519989ca0ca395458513e331fc446a7306fbc55076a7eb0aa96af5d45 | implementacao de P(x) e de omegaPrevisto(n,m,k,pi) usada por D5; referencia para conferir a sua soma de P(p) |  |
| T-082-contagem | research/tarefas/T-082/outbox/codigo/contagem.js | 38338cfd1520060542e341437ff71f433492d66250cbff44cfbd77374caa018d | crivo, teste de Kummer e contagem de omega_p<=raiz de T-082; referencia de mecanismo, nao substitui o seu ground truth |  |
| T-082-diagnostico | research/tarefas/T-082/outbox/codigo/diagnostico.js | 486a3c5fa6b91b1ee899df18bb3920df6d35f66db28dcb48036a5f28c5c466d6 | o programa que gerou D5 (linhas 71 e 119: piExato no lugar de li) |  |
| T-082-diagnostico-saida | research/tarefas/T-082/outbox/tabelas/diagnostico_saida.txt | d055c4742a004dc4a8280b540876e7911593a52198924c4bafbafd2fc40376cf | bloco D5: colunas pi(sqrt N) e pequeno: modelo_com_pi_exato-obs nos dez pontos, ground truth do ato 4(b) |  |
| T-082-contagem-saida | research/tarefas/T-082/outbox/tabelas/contagem_saida.txt | 3af4d65c68df058ddc4b8e4e19b0d234ff35c1cc5cfe76729a0749aa4756a263 | saida integral da contagem de T-082, de onde saem os blocos de diagnostico (i) citados na secao 7.2 |  |
| T-082-previsao-novos | research/tarefas/T-082/outbox/tabelas/previsao_pares_novos.json | 9ec13dafa120e4c67bfa4ee38d72011b93dc384a4b75c8a79c92854cf120a2e8 | entrada de contagem.js e diagnostico.js de T-082; necessaria para reexecutar o programa congelado |  |
| T-082-previsao-extras | research/tarefas/T-082/outbox/tabelas/previsao_pares_extras.json | a7ec01153bdaa5442713bd5ead2c9e652674a777e3336a8ea966962204456d25 | idem, os pares extras que aparecem em D5 [relato: linhas 100 1 e 100 49 do bloco D5] |  |
| RC-T-082 | research/revisoes/RC-T-082-t-082-contagem-e-previsao-reproduzidas-em-copia-isolada-diff.md | 3642a247d014fecff61bedcfd211b948c5ea5373889dd1f41b5da26d3ae937ca | parecer de merito de agente-4 sobre T-082: por que a proposta 2 foi admitida e a 1 recusada, e reexecucao independente de D5. Exposicao previa declarada nas Instrucoes; nao e ground truth |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-080/outbox/resultado.md e propostas.md | existem no disco: fonte da tabela da secao 3.3 (omega total de C(nk,mk)). Esta tarefa mede so p <= sqrt(nk), cujos valores de referencia estao em RES-T-082 secao 7.2 e D5; contagem.js de T-082 le RES-T-080 so para o ground truth de omega total, que nao e objeto daqui |
| research/tarefas/T-082/tarefa.md, eventos/, bundle/, lease/, manifesto-montagem.md e tentativas.jsonl | existem no disco: contrato e rastro operacional de T-082. O que esta tarefa usa de T-082 e a entrega (outbox, integral, 9 arquivos) |
| research/tarefas/T-079/, T-081/ e research/evidencias/externas/MED-C093-omega-central-2ln2.md, PREC-C093-item7-xylouris-2007.md | existem no disco: procedencia e primeira ordem do caso central (2,1). Nao tratam da faixa p <= sqrt(nk) nem da heuristica de independencia (leitura dos titulos; MED-C093 e PREC-C093 entraram no bundle de T-082, nao neste) |
| research/evidencias/brain/C-093/evidencia.md | existe no disco: dossie em fase preparada, nao autoritativo (grep -n 'C-093' research/migracao/propriedade.md devolve a linha 703, fase preparada, origem fontes-legadas/brain/REGISTRY.md). A linha autoritativa entra por REGISTRY.md; os dois lados seria dual-write |
| research/oportunidades/ — as que citam T-082 no texto | exclusao EM BLOCO: grep -l T-082 sobre research/oportunidades/OP-*.md (sem .log.md) devolve 16: OP-258, 259, 276, 277, 278, 280, 281, 292, 396, 422, 564, 565, 814, 815, 816, 817. Tratam do criterio antigo de T-082, da particao de arXiv:0709.4676, do ground truth de T-080, do roteamento do despertar, da anotacao de RES-T-080 (814), da precedencia externa de gamma(alpha) (815) e do ramo 4 por mtime (816). Nenhuma mede a faixa p <= sqrt(nk); a licao de OP-277 chega por RES-T-082 secao 4 [relato: lista de IDs = saida do grep -l T-082 desta montagem; temas lidos por nome de arquivo e titulo] |
| research/oportunidades/OP-786, OP-818, OP-819, OP-820, OP-821 | existem no disco: chegaram pela ordem do despertar (papel_alvo ou titulo citando artefato). Sao sobre nome de subator (786, recusada), encerramento de oportunidade aceita (818), linhagens de T-133 (819), T-142 (820) e T-213 (821). Nenhuma toca esta tarefa [relato: IDs e titulos = campo oportunidades da ordem do despertar de agente-4 em 2026-10-04; estados por grep estado: nos arquivos] |
| research/revisoes/RC-T-080-*.md, RC-T-146-*.md, RC-T-211-*.md | existem no disco e citam T-082 (grep -l T-082 em research/revisoes). Julgam T-080, portao de bloqueio e T-211; nao a faixa p <= sqrt(nk) |
| research/oportunidades/*.log.md e research/revisoes/*.log.md | exclusao EM BLOCO da serie: 821 e 265 arquivos (ls com wc -l), rastro de mudancas, nao conteudo |
| .claude/worktrees/ | copias de arvore de trabalho, nao fonte |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
