---
id: montagem:T-092:95fa9404-7d8d-4e37-88a7-40c2f5a1de23
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-26
atualizado_em: 2026-08-26
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-092
papel: agente-cientifico
tarefa_sha256: 0d6a8f6ad384f43da1d2c99db8e4daf92917fcd7efadd5faef8c62568f70c5bf
tarefa_contrato_sha256: 986668988867e8c03408259cb086029377c04fc8ec6228ed8df9dd50de41f046
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-092

## Instrucoes

Proposta pelo executor de T-091, confirmada por agente-2. Motivo declarado: `RES-T-091` secao 9 limitacao 1 declara que a fracao 0,083951 e o fator 53,26 em `mu` valem para UMA faixa e que nada foi medido em outra, e `m2_ec_detrended.cpp:98` fixa `MAX_P = 10^7`, isto e a escala da corrida original desse fonte e dez vezes a de `T-091`; o instrumento ja existe e aceita o teto por argumento (`./divap.exe 10000000 100000`), entao o custo e de reexecucao e nao de construcao; sem isso, qualquer leitura que transporte a fracao de `10^6` para a escala em que os fontes rodaram assume estabilidade que nenhuma fonte mediu — o mesmo defeito de escala que `OP-310` registrou noutra medicao CRITERIO DE MORTE: morre se a fracao de divergencia em `p<=10^7` diferir de 0,083951 por mais de 0,01, e nesse caso o resultado e que a fracao nao e transportavel entre escalas e o numero de `T-091` descreve so a sua faixa NAO promover claim e nao escrever em obsidian/.


---

### Nota de montagem (agente-cientifico etapa 0, agente-2, 2026-08-26)

Escrita por quem montou, que e quem vai executar. Nao altera o objetivo nem o criterio de
morte acima — os dois vieram da proposta do executor de `T-091`, confirmada por `agente-2`.

#### 1. O objetivo e o criterio de morte NAO estao truncados aqui

`OP-138` mede que `propor.js` corta campo de proposta na primeira quebra de linha. **Conferi
este caso e ele nao ocorreu.** Comparei `objetivo`, `morte` e `porque` de `tarefa.md` contra
`research/tarefas/T-091/outbox/propostas.md:39`, `:40` e `:41` (bloco
`### tarefa: medir a mesma divergencia ... p<=10^7`): os tres campos sao de UMA linha na
proposta e chegaram inteiros.

#### 2. Portao de precedencia — o que existe, e a cerca que ele impoe

Varri `legacy/brain/REGISTRY.md`, `legacy/brain/.research/RETRACTIONS.md` (21 linhas) e
`legacy/brain/.research/STATE.md` por **constante e termo exato**, com `grep -F` (lista
literal, sem regex de tema): `0.083951`, `0,083951`, `6590`, `6.590`, `10^7`, `10000000`,
`compute_ap_fast`, `compute_ap`, `divergencia_ap`, `divap`, `m2_ec_detrended`, `MAX_P`,
`78498`, `664579`, `cornacchia`, `eisenstein`, `0.11828358`, `6478`. **Zero em todos os
dezoito.** Varri depois os vizinhos: `0.894`, `0,894`, `0.96`, `C-013`, `theta_EC`, `θ_EC`.

Registro o limite da propria varredura, porque `OP-093`, `OP-247`, `OP-253` e `OP-377` medem
que lista de grafias sem canone produz negativo que e artefato da lista: **este negativo vale
para as 24 grafias acima e nao mais que isso.**

O que aparece:

```
REGISTRY.md:101 | C-013 | θ_EC(Σa_p/√p, detrend linear) = 0.894 | ⚠️ | Drift residual é logarítmico | 14/mai |
REGISTRY.md:22  - **Claims retratados**: C-012, C-013 (R-09, R-10) ...
RETRACTIONS.md:14 R-09 | ... "Σa_p/√p é soma correta para M₂ EC" | ... | C-012, m2_generic_run.cpp
RETRACTIONS.md:15 R-10 | ... "θ_S1=0.363 confirma GRH via soma convergente" | ...
```

`RETRACTIONS.md` vai ate `R-13` e **nenhuma linha dela cita `C-013`**: `R-09` nomeia `C-012` e
`R-10` retrata `θ_S1=0.363`, que e outra estatistica. O resumo do `REGISTRY` em `:22` diz o
contrario da tabela em `:101`. Essa contradicao ja e achado registrado — `OP-053` — e **nao e
sua para arbitrar**.

**A cerca, entao, e a mesma que a montagem de `T-091` impos e voce a herda inteira:** `C-013`
esta em `⚠️`, nem confirmado nem retratado, e a leitura conservadora e a que nao promove.
Esta tarefa mede o **instrumento** — a fracao de primos em que os dois motores devolvem
inteiros diferentes —, nao o valor de `θ_EC`. Voce **nao** conclui nada sobre `0.894`, nao o
confirma, nao o retrata e nao o compara com `0.96`.

#### 3. O custo em `10^7` NAO e dez vezes o de `10^6` — leia isto antes de compilar

A proposta afirma que o custo *"e de reexecucao e nao de construcao"*. A primeira metade e
verdadeira e a segunda esconde um fator que medi na leitura do fonte congelado, e que e o
principal achado desta montagem.

`ref_ap`, o oraculo de `divergencia_ap.cpp:248-258`, e **O(p) em tempo e O(p) em memoria**:
faz `qrbuf.assign(p, 0)`, preenche os residuos quadraticos com um laco `i <= (p-1)/2`, e
depois varre `x` de `0` a `p-1`.

Na **Fase 1** ele e barrado por `REF_MAX` — a linha `:299` diz `if (p > REF_MAX) break;` —,
que e o segundo argumento, e por isso a linha de comando da proposta passa `100000`.

Na **Fase 2** ele **nao e barrado por nada**. A linha `:372` diz
`if (af != ad || na > 1 || nr > 1) { ar = ref_ap(p); ... }`, dentro do laco que percorre
`primes` inteiro ate `MAXP`. Em `p <= 10^6` isso deu 6.595 chamadas
(`tabelas/saida_divergencia.txt`, Fase 4) e o run inteiro levou 50,8 s.

Em `p <= 10^7`, com a fracao de divergencia perto de `0,084` sobre `pi(10^7) = 664.579`, a
contagem esperada de chamadas fica na casa de `5,5 x 10^4`, cada uma sobre um `p` dez vezes
maior. O produto (numero de chamadas) x (custo por chamada) cresce por volta de **10 x 10 =
100 vezes**, e as chamadas dominam. **A extrapolacao ingenua de 50,8 s x 10 = 8 min esta
errada por cerca de uma ordem de magnitude: a leitura do fonte aponta horas, nao minutos.**
Nao executei nada para medir isso — a secao 0.6 do papel proibe executar durante a montagem —,
entao o numero acima e **aritmetica sobre a complexidade lida**, e nao medicao. Trate-o como
estimativa e meca o tempo real na sua rodada.

#### 4. O criterio de morte nao precisa do oraculo — decida isso conscientemente

Isto e consequencia direta de 3 e voce tem de decidir com ela na mao, nao depois.

O criterio de morte pre-registrado fala de **uma** grandeza: a fracao de divergencia em
`p<=10^7`, contra `0,083951`, com tolerancia `0,01`. Essa fracao sai da **Fase 2** —
`DIVERGEM / primos processados` —, que so chama os dois motores e **nao chama o oraculo**.
As Fases 1 e 4 foram extras que `T-091` acrescentou por conta propria; `RC-T-091` registra
que o oraculo *"nao foi pedido pela tarefa"* e que e ele que da valor aquela entrega.

Voce tem duas rotas legitimas, e **as duas exigem que voce declare qual tomou e por que**:

- **rodar o instrumento como esta**, pagando o custo de 3 e entregando as quatro fases em
  `10^7`, comparaveis linha a linha com `10^6`;
- **rodar sem o oraculo da Fase 2** (por exemplo passando `REF_MAX` tambem como teto da
  chamada de `:372`, ou desligando-a), entregando a fracao que o criterio de morte pede e
  declarando explicitamente que `mu_oraculo`, os baldes contra ground truth e a Fase 4 **nao
  foram medidos em `10^7`**.

O que **nao** e legitimo e entregar so a fracao e deixar o leitor supor que as demais colunas
de `saida_divergencia.txt` tambem valem em `10^7`. `OP-310` esta congelada aqui exatamente
por esse defeito de escala, e a proposta que criou esta tarefa o cita pelo nome.

Se voce alterar o instrumento, ele e **codigo novo seu** e cai sob a secao 3 do papel: a
verificacao contra tabela conhecida (`pi(10^4)=1229`, `pi(10^5)=9592`, `pi(10^6)=78498`,
`pi(10^7)=664579`) tem de aparecer no **output**. A Fase 0 do fonte congelado ja imprime as
tres primeiras; `10^7` acrescenta uma quarta e ela precisa estar la.

#### 5. A premissa do titulo — "a escala em que m2_ec_detrended.cpp de fato rodou" — nao esta medida

Conferi o fonte congelado: `m2_ec_detrended.cpp:1` traz `escala 10M` no comentario de
cabecalho e `:98` traz `const int MAX_P = 10000000;  // 10M`. Isso e **o teto compilado do
programa**, e e o unico lastro do titulo desta tarefa.

`OP-310` (congelada aqui, `estado: aberta`) mede que o corpus legado da **duas escalas
incompativeis** para esse mesmo fonte: `LOG_PESQUISA.md:34` diz `10M primos` e
`resultados_m2_ec_2026-05-14.md:54` diz `26s, 664K primos`, fator ~15. A propria `OP-310`
registra que as duas sao *"compativel, nao medido"* — `10M` sendo o teto e `664K` sendo
`pi(10^6)` de um run anterior —, e que **nenhum dos dois binarios foi executado** para
decidir.

**Consequencia para a sua entrega:** `MAX_P = 10^7` autoriza dizer *"a escala que o fonte
compila"*. Nao autoriza dizer *"a escala em que ele de fato rodou"*, que e o que o titulo da
tarefa diz. Escreva a frase que a evidencia sustenta e registre a diferenca. Voce **nao**
arbitra `OP-310`: decidir qual das duas fontes legadas descreve o run e outra tarefa, e
tentar fecha-la aqui seria alargar escopo.

#### 6. O que voce herda de `RES-T-091`, e os dois defeitos que ainda estao la

`RES-T-091` e `RC-T-091` estao os dois congelados. **`RC-T-091` esta `aberta` e nenhum dos
dois consertos menores dela foi aplicado** — conferi no texto congelado de `RES-T-091`:

- o titulo (`:13`) ainda diz *"fica 53 vezes acima do verdadeiro"*, quando `:237` do proprio
  corpo distingue `52,26 acima` de `vale 53,26`. **Nao repita a grafia do titulo.** Se citar a
  razao, cite `mu_fast/mu_oraculo = 53,257`; se citar o excesso, `52,257`;
- `:298` ainda diz que `cornacchia`, *"medido, ele nao e"* a origem da divergencia.
  `RC-T-091` achado 2 mede que essa frase e mais forte que a medicao que a sustenta:
  `cornacchia` nao **cria** a divergencia, mas **seleciona `c[0]`** e portanto qual candidato
  o pulo de `m2_ec_fast.cpp:122` torna inalcancavel. Rodando a logica de `FAST` inalterada com
  o representante de `eisenstein`, `RC-T-091` mediu `nenhum-candidato` caindo de `6.589` para
  `6.478` e `mu` de `0,12853071` para `0,11828358`, com `1.809` primos em que o `a_p` muda.

Isso importa para o **seu** numero: `RC-T-091` conclui que `0,083951` **nao e transportavel
nem entre faixas nem entre implementacoes de decomposicao**. Sua tarefa testa a primeira
metade. Se a fracao em `10^7` bater com a de `10^6`, isso **nao** promove `0,083951` a
constante — a dependencia de representante continua de pe, medida e nao testada por voce.

`RC-T-091` tambem confere e reproduz 18 grandezas de `RES-T-091` com instrumento independente,
e confirma o `sha256 1536011459ea...0e8eaf` de `divergencia_ap.cpp`, que e o mesmo congelado
neste bundle. O instrumento que voce vai rodar ja passou por crivo externo.

#### 7. Os defeitos dos dois motores, congelados e nao seus para consertar

`OP-288` (aberta) enumera os cinco caminhos em que `compute_ap` de `m2_ec_detrended.cpp:79-89`
devolve `0` num codominio onde `a_p = 0` e a resposta certa do primo inerte. `OP-152` (aberta)
mede a mesma anatomia do lado `compute_ap_fast`, em `m2_ec_psiE.cpp`. `OP-329` (aberta,
observacao de `RC-T-091`) mede que `m2_ec_fast.cpp:159` declara `corn_ok` e `corn_fail` e
**nunca os incrementa nem os imprime** — o contador de falha foi comecado e abandonado.

Os tres estao congelados como **contexto**, nao como trabalho: instrumentar para contar nao e
instrumentar para corrigir, e consertar qualquer um deles mudaria o objeto que a comparacao
com `10^6` exige que fique identico.

#### 8. Modelo nulo — a decisao da secao 0.4 do papel, declarada e nao esquecida

A secao 0.4 exige modelo nulo quando a tarefa propoe **estatistica candidata**. Esta nao
propoe: o objeto e uma **contagem de discordancia entre duas implementacoes deterministicas**
sobre um conjunto fixo de primos. Nao ha semente, nao ha realizacao, nao ha R2 a inflar, e nao
existe replica de mesma densidade que reproduza o efeito — trocar os primos por outros numeros
muda o objeto, nao o controla.

O controle honesto ja esta pre-registrado no proprio criterio de morte: **a fracao sair da
banda `0,083951 +/- 0,01` mata a hipotese de estabilidade em escala, e ISSO E O RESULTADO** —
a fracao descreve so a faixa de `T-091`. Registro a decisao para que a ausencia nao se leia
como esquecimento.

#### 10. Uma exclusao que a primeira montagem desta rodada errou, e o conserto

Registro porque o registro e o controle que a etapa 0 tem. A primeira passagem do `build`
declarou `research/migracao/propriedade.md` nas DUAS tabelas — Arquivos, onde a ferramenta a
pos sozinha por Wikilink normativo de `agente-cientifico.md`, e Exclusoes, onde eu a pus.
Conferi o bundle produzido: `prova-contexto.md:42` a lista em Fontes incorporadas com
193.463 B, isto e, **a linha de Arquivos venceu e a exclusao era falsa** — o bundle teria
afirmado que excluiu o que congelou. E exatamente o defeito que `OP-175` mede noutro
manifesto, e ele chegou a esta ordem por `papel_alvo` declarado.

Consertei removendo a linha da tabela de Arquivos e reconstruindo o bundle. O digest que
congela este bundle e o da SEGUNDA construcao; a primeira nao foi assinada e nao existe como
contexto. `OP-175` continua aberta: nao a fechei, so nao a repeti aqui.

#### 9. Fronteira desta tarefa

Voce mede **uma** coisa: a fracao de primos `p <= 10^7` em que os dois motores de `a_p`
devolvem inteiros diferentes, e se ela fica a menos de `0,01` de `0,083951`.

Voce **nao** arbitra `C-013`, **nao** compara `0.894` com `0.96`, **nao** arbitra `OP-310`,
**nao** conserta `OP-288`, `OP-152` nem `OP-329`, **nao** aplica os consertos menores de
`RC-T-091` em `RES-T-091` (o alvo esta fora da sua outbox e a revisao e de outro ator), e
**nao** promove `0,083951` a constante caso ela se confirme.

Os dois `.cpp` de `legacy/labs/curvas_elipticas_schoof/codigo/` sao byte a byte identicos aos
congelados (mesmos `sha256 4a367ad3...` e `f2c17abe...`, medidos com `sha256sum` sobre os
quatro arquivos) e por isso ficam nas Exclusoes: congelar as duas copias seria dual-copy sem
ganho, e a escolha nao muda resposta nenhuma. Nenhum dos dois aparece em
`research/migracao/propriedade.md`, logo permanecem **legados**, e o caminho pedido esta em
`legacy/`, que e onde a ausencia resolve (secao 0.1 do papel, `OP-025`).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | 4dabc19036e25dd9a1642ea0e80d9a88577c61b8850e1729c4777e4a551b8d33 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 1e693143e54f4406940adb97cbd0dc991266825e3807b943475f5ae1c4d4fd52 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 1880b834c16dd5e5a304c9cbaae614aade0cf47beed9b0eed39a833f7873c739 | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 3e7aa07685b9de1f791253e7af6d38dde40dc666c552691bf5dbb7d77562a403 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 3882ea46f057ad0370f36aa1504140a7c7ea8f79ca666d9f374c5bc33e117f22 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | e6b7c219f8fe63518706e3c2a08d814f11d41e3f36edf808346758da50e260c0 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | f5085811192b5bda4d2e40514c531c13740c44cb913ebb417f9e08527f4205ce | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 61e461af0d8269320e974579fa79b14c6ea0f4f4fd70541bf321f98abf5d111e | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | ca9aac3ac3e2ec06afa5bf17e96f9ca579c27dcbdc3ea029a7579d41ef6a6c52 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | b558037fe0f217a127ddd88168cafdfe7465f99c4d35347f34429936028d5aac | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |


| SRC-M2-EC-FAST-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | objeto da tarefa: motor 1, compute_ap_fast em L96-127, MAX_P=10^9 em L131 |
| SRC-M2-EC-DETRENDED-CPP | legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_detrended.cpp | f2c17abe7cdf0489186c98458b391ccde1f970adceb74e0b0ea7d6e8d376f210 | objeto da tarefa: motor 2, compute_ap em L79-89; MAX_P=10000000 em L98 e escala 10M em L1, o unico lastro do titulo desta tarefa |
| SRC-DIVERGENCIA-AP-CPP | research/tarefas/T-091/outbox/codigo/divergencia_ap.cpp | 1536011459ea0ad7b06741eb791d3cdda1214145b6e0b1ecbadf6abbfd0e8eaf | o instrumento que esta tarefa reexecuta em 10^7; aceita teto e REF_MAX por argv em L262-263; oraculo ref_ap O(p) em L248-258, chamado sem teto em L372 |
| TAB-T-091-SAIDA | research/tarefas/T-091/outbox/tabelas/saida_divergencia.txt | cfa51617149d2209a83ce2a1b2e16f7ab87fc1143df62d91df49d97a75f8f13f | a saida integral de 10^6, linha a linha: e contra ela que a corrida de 10^7 se compara, e dela sai a fracao 0,083951 do criterio de morte |
| RES-T-091 | research/tarefas/T-091/outbox/resultado.md | 10ef69e6947bed363c931b931ffce5e974c8ef332956a5b2698f2905bdc02a62 | a medicao de 10^6 que originou esta tarefa; a limitacao 1 da secao 9 e o que a tarefa testa. DOIS CONSERTOS MENORES DE RC-T-091 AINDA NAO APLICADOS (titulo :13 e :298) |
| RC-T-091 | research/revisoes/RC-T-091-reproduzi-os-12-numeros-de-res-t-091-com-instrumento-indepen.md | b9ff88ff832b1a270ad1cf4fa4a667fd55459865af605c812d012938aaa1d84a | parecer de merito de RES-T-091, estado aberta: reproduz 18 grandezas com instrumento independente e mede que 0,083951 tambem nao e transportavel entre implementacoes de decomposicao |
| PROP-T-091 | research/tarefas/T-091/outbox/propostas.md | 30b1b124224432418a68ed7cd627c617ce76b4106c5c0b8297603bd1eecfb88e | a proposta integral que virou esta tarefa (bloco de :37 a :41) e a decisao que a criou; e contra ela que a nota de montagem 1 confere truncamento |
| OP-310 | research/oportunidades/OP-310-o-corpus-legado-da-duas-escalas-incompativeis-para-m2-ec-det.md | f051494d4c36fd3826bf5bc0f2d2037efc572a383b94c91186909be653a1e073 | o defeito de escala que a propria proposta cita pelo nome, e a medicao de que o corpus legado nao decide em que escala m2_ec_detrended.cpp de fato rodou (aberta) |
| OP-309 | research/oportunidades/OP-309-resultados-m2-ec-2026-05-16-md-atribui-o-detrend-linear-a-do.md | 5edf7adb3254f04c47308324b7d1b592d23a3ef006f8694cc97e3352106d3972 | a atribuicao dupla do detrend linear aos dois fontes, que e o vizinho documental de OP-310 (aberta) |
| OP-288 | research/oportunidades/OP-288-compute-ap-de-m2-ec-detrended-cpp-79-89-devolve-0-em-5-camin.md | 6bdd598a87ee5cfb5762397f782b475ac2df8988a44f7a843779b1f934cef65e | os cinco caminhos de retorno 0 de compute_ap que a anatomia por baldes do instrumento separa (aberta) |
| OP-152 | research/oportunidades/OP-152-compute-ap-fast-de-m2-ec-psie-cpp-usa-0-como-sentinela-de-3-.md | fda49a21cdd3ae08c512d921118c9ebf8cd9e7853f4b42b61b1ab6e8f9bbad79 | a mesma anatomia de sentinela 0 medida do lado compute_ap_fast, em arquivo vizinho (aberta) |
| OP-329 | research/oportunidades/OP-329-m2-ec-fast-cpp-159-declara-corn-ok-e-corn-fail-e-nunca-os-in.md | d617a359f9d55cc7ad03f43582bf6a79d2cc45c92401e7a4578a774ec5de0ca5 | corn_ok e corn_fail declarados em m2_ec_fast.cpp:159 e nunca incrementados nem impressos; observacao de RC-T-091 (aberta) |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-091/outbox/tabelas/divergencias.csv | excluido deliberadamente por quem montou: 372.821 B, 6.590 linhas de dado por primo de 10^6. A tarefa compara AGREGADOS entre duas escalas, e todos os agregados de 10^6 estao em saida_divergencia.txt, congelada. O sha256 d28c145fee3aa158c90f5e0409eeb5825f456578312798d81d55f1f794d88762 fica pinado aqui, entao a tabela continua auditavel sem os bytes. Se a sua execucao precisar comparar primo a primo entre as duas escalas, isso e lacuna desta montagem e voce devolve pela secao 9 do papel |
| research/migracao/propriedade.md | excluido deliberadamente por quem montou: 193.463 B de ledger de migracao que esta tarefa nao consulta. Chegou por Wikilink de research/governanca/papeis/agente-cientifico.md, nao por escolha. O sha256 cb3b4fc9c5a5dd1465aa53712e209b99f72bc20efa561ee3eb6ef45dbe49f27d segue pinado aqui, entao a resolucao de propriedade continua auditavel sem os bytes. A linha correspondente foi REMOVIDA da tabela de Arquivos para que esta exclusao seja verdadeira: OP-175 mede que declarar o mesmo caminho nas duas tabelas faz a de Arquivos vencer em silencio, e o bundle passa a afirmar que excluiu o que congelou |
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_fast.cpp | segunda copia viva, byte a byte identica a congelada (mesmo sha256 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e, medido com sha256sum); congelar as duas seria dual-copy sem ganho |
| legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_detrended.cpp | segunda copia viva, byte a byte identica a congelada (mesmo sha256 f2c17abe7cdf0489186c98458b391ccde1f970adceb74e0b0ea7d6e8d376f210, medido com sha256sum); congelar as duas seria dual-copy sem ganho |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp | fora do escopo: e o detrend LOGARITMICO (F-02). Esta tarefa nao toca detrend nenhum, so os dois motores de a_p |
| legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | OP-152 mede a anatomia de sentinela 0 neste arquivo, mas ele nao e objeto desta tarefa; congelei a OPORTUNIDADE, que traz a medicao, e nao o fonte |
| legacy/brain/pesquisas/primos_curva_eliptica/LOG_PESQUISA.md | as duas linhas que OP-310 confronta (LOG_PESQUISA.md:34 e resultados_m2_ec_2026-05-14.md:54) estao citadas com numero dentro da propria OP-310, congelada. Congelar os documentos convidaria a arbitrar OP-310, que a nota de montagem 5 declara fora do escopo desta tarefa |
| legacy/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | mesmo motivo da linha acima: e a outra metade da divergencia de escala de OP-310, e arbitra-la nao e desta tarefa |
| research/tarefas/T-088/outbox/resultado.md | origem de segunda ordem (nomeou T-091, nao T-092); o que dela importa aqui ja atravessou para RES-T-091, congelada |
| research/tarefas/T-091/bundle/ | o bundle inteiro da tarefa anterior. As fontes dele que esta tarefa precisa (os dois .cpp) estao congeladas aqui a partir da ORIGEM legada, nao da copia de T-091, para que a proveniencia seja de primeira mao |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
