---
id: bundle:eea2ffaa-eae5-41e6-bea5-fa49c8bcb59e:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:eea2ffaa-eae5-41e6-bea5-fa49c8bcb59e
---

# Instrucoes

Proposta pelo executor de T-075, confirmada por agente-2. Motivo declarado: `verifica.js` bloco 7 mediu A2 e A3 — |O|=6 aparece nas duas familias (orbita 28 em B, orbita 566 em A) e os graus 5, 6, 9 e 10 aparecem nas duas. Os dois unicos rotulos congelados no bundle foram descartados por medicao. A familia B ainda carrega um fator (p-4) que T-053 secao 7.3 nao explica, e tem parte sem u_C identicamente nula (rho = 0), o que a familia A nao tem. CRITERIO DE MORTE: falha se, esgotados os rotulos que a enumeracao de T-053 produz por orbita, nenhum particionar exatamente {28,221,226,550,563} contra as outras 24, porque entao a familia e propriedade da acao e nao do rotulo, e a pergunta muda de objeto. NAO promover claim e nao escrever em obsidian/.

ESCOPO E PERMISSOES.

1. CONTEXTO: use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede. Se faltar fonte, devolva com ponto-alvo — a falta e falha desta montagem, nao sua.
2. EDICAO AUTORIZADA: nenhuma. Esta tarefa nao altera arquivo nenhum do repositorio. Toda saida vai para `outbox/`.
3. SAIDA: `outbox/resultado.md` (obrigatoria) e `outbox/propostas.md` (opcional). Se voce escrever codigo de apoio, a allowlist desta outbox aceita DOIS caminhos alem dos dois anteriores, e voce tem de usar exatamente estes nomes: `codigo/analise.js` e `tabelas/saida_analise.txt`. Isto e conserto local de `OP-249` (aberta), que mediu em T-075 que a allowlist derivada do papel recusa `codigo/*` e `tabelas/*` e deixa a entrega sem fonte executavel. A ampliacao veio do front matter deste manifesto (`outbox_opcional`), lido por `parseAssemblyManifest` e nao de `saidasDoPapel` — ela NAO exige mudanca de ferramenta, ao contrario do que a montagem de T-076 escreveu nas proprias instrucoes. Se ainda assim `validate-outbox` recusar um dos dois, embuta a saida integral no `resultado.md` em bloco literal e registre o defeito.
4. NUNCA: escrever em `obsidian/` ou `legacy/`; promover claim (a barra e a secao 2.5 do AGENTS.md e quem a atravessa e o `revisor-integrador`); alterar `research/governanca/`; integrar a propria entrega; reclassificar `C-074`; reescrever ou reexecutar a enumeracao de T-053.

O QUE ESTA TAREFA MEDE, E O QUE ELA NAO MEDE.

O objeto e a particao 24/5 das 29 orbitas sobreviventes de T-053. As 5 sao `{28, 221, 226, 550, 563}`. A pergunta e se algum ROTULO POR ORBITA produzido pela enumeracao de T-053 induz exatamente essa particao. Dois rotulos ja foram medidos e descartados por T-075 (`outbox/resultado.md` secao 5, anomalias A2 e A3): o tamanho da orbita e o grau. Eles estao nos dados abaixo de novo, e nao para serem remedidos — para que a sua varredura seja sobre o conjunto COMPLETO de rotulos e nao sobre o complemento de dois.

Esta tarefa NAO reenumera orbita, NAO recalcula `T_O` e NAO decide se as formas fechadas de T-075 estao certas. Ela toma os valores congelados como dados.
CONFLITOS QUE ESTA MONTAGEM REGISTRA E NAO RESOLVE.

CONFLITO 1 — a base do objeto esta `em_revisao` e tem parecer aberto contra si. Todo `T_O` deste bundle vem da `outbox/` de T-053, que nao esta concluida: veredito proprio `inconclusivo` e `RC-T-053` ABERTA, severidade `maior`, congelada em `arquivos/research/revisoes/`. Se a enumeracao de T-053 cair, a particao 24/5 cai junto e esta tarefa vai junto. Isto nao bloqueia a montagem — bloquearia a promocao, que nao e sua. Declare a dependencia no resultado.

CONFLITO 2 — colisao de numeral entre dois universos de orbita do MESMO lab. O universo de T-053 tem 14 fatores (`NMASK = 2^14 = 16384`), 572 orbitas sob `G = S4 x C2` de ordem 48, e rotula `orbita_N` com `N` de 0 a 571. O lab legado tem TAMBEM um universo de 512 mascaras sobre 9 fatores em tres variaveis `x, y, z`, com orbitas rotuladas `O03`, `O04`, `rep 219`, `rep 221`, `rep 238`, `rep 252`. Congelei as duas provas desse segundo universo (`STV-PROVA-ORBITAS-4-2-POLINOMIAIS`, `STV-PROVA-ORBITAS-4-2-U`) porque elas classificam orbitas exatamente pelo eixo que esta tarefa investiga — forma fechada POLINOMIAL em `p` (`O03 = 12p - 48`, `O09 = 9p - 27`) contra forma fechada COM TERMO `u` (`O04 = -24 - 12u`, `O08 = -24 - 12u`) — e porque `rep 221` la e um objeto DIFERENTE de `orbita 221` aqui. Nao cruze os dois numerais. O precedente e de METODO (classificar orbita por presenca de `u` na forma fechada) e nao de resultado, e nao promove nada: as duas notas nao estao no REGISTRY nem em `propriedade.md`.

CONFLITO 3 — a divisibilidade que T-075 estranhou nao e fenomeno. A anomalia A1 de T-075 registra como estranho que `|O|` divida `T_O` exatamente. A definicao congelada explica: `T_O` E a soma sobre os membros da orbita, e T-053 mediu `W` constante na orbita com zero violacoes em 114.688 pares. Logo `T_O = |O| * W(p)` por construcao. Isto e `OP-250` (aberta), congelada no bundle, e importa aqui porque significa que o objeto por orbita e `W(p)`, nao `T_O`: `T_O` carrega `|O|` como fator e `W(p)` nao. Se voce for procurar rotulo que separe familias, saiba de qual dos dois esta falando.

CONFLITO 4 — o portao de precedencia deste projeto mede SIMBOLO e nao FORMA. `OP-247` (aberta, congelada) mediu isso em T-075. Corri o portao por termo exato (secao "PORTAO DE PRECEDENCIA" abaixo) e o registro do que encontrei esta em `prova-contexto.md`. Ausencia de precedente nao prova originalidade e voce nao deve trata-la assim.

REMONTAGEM DE 2026-10-05 (agente-4) — A ORDEM DESTA RODADA. ELA SUBSTITUI A LISTA "O QUE A ETAPA 1 DESTA RODADA TEM DE FAZER" DA REMONTAGEM DE 2026-09-07, QUE FICA ABAIXO COMO REGISTRO DATADO.

Esta e a TERCEIRA montagem de T-077. A de 2026-09-07 serviu da 3a a 9a passagem do executor. A 9a passagem (evento `000060`, agente-2, 2026-09-11T22:39:50Z) entregou; `sub-agente-1-ao` abriu o merito e emitiu `RC-T-077-r9` (`maior`); `sub-agente-1-ap` fechou o merito (`000062`); `sub-agente-3-t`, como integrador, NAO atestou e bloqueou por `OP-734` (`000063`); o diretor `agente-2` reabriu para `contexto_pendente` (`000064`) com o escopo abaixo. O bundle de 2026-09-07 foi retirado de `bundle/` e guardado fora do repositorio, no scratchpad da sessao de agente-4; ele nao e fonte desta rodada.

O QUE ESTA RODADA E. Uma reentrega de CONSERTO DE RITO, sem remedicao. O objeto cientifico, o conjunto `L`, o modelo nulo, o veredito (`inconclusivo`, R2) e o CRITERIO DE MORTE ficam como estao — verbatim em `tarefa.md`, nao reescrito. Nenhum numero novo e produzido sobre as orbitas.

O DEFEITO QUE A REABRIU, MEDIDO NESTA MONTAGEM (comandos rodados por agente-4 em 2026-10-05, na raiz do repositorio):

- `sha256sum research/tarefas/T-077/outbox/resultado.md` -> `4616be6acd1795e0429b07824110fc3e7b529997ace709b70baa20274e2d31ae`. O evento `000060` declarou `790c23dbaa93b57b0d40851d5201cec4821499063b3c28e268980e3270acff8d` como o "depois" desta passagem. E `OP-734`.
- `git show 6c6e575e:research/tarefas/T-077/outbox/propostas.md | sha256sum` -> `2a2e8f0d21686f58a0f6c8a804232c2c480bf1bfd38c7f4a77eba7674f815e5a`. O mesmo evento `000060` declarou `d22f80c0f95e53d44b4592a0ff7c8c53804c243bbb1874d77c6bbc9ca1df3a4c` como o "depois" de `propostas.md`. O commit `6c6e575e` e o que contem os eventos `000058`-`000060` e as mudancas de `resultado.md` e `propostas.md` desta passagem (`git show --stat 6c6e575e`). O "antes" declarado (`e71765e6...`) confere com `git show 9c8c86e6:... | sha256sum`. Variantes testadas sobre o blob `2a2e8f0d`: CRLF -> `1cc9aa53...`, sem o `\n` final -> `79fe4cb9...`; nenhuma e `d22f80c0`. CONFLITO 5 desta montagem: `OP-734` atribui a divergencia de `propostas.md` somente a reescrita posterior por `propor.js confirmar` (commit `75cc35be`, que leva o arquivo a `62b32da5...`). A medicao acima mostra que o digest declarado ja divergia do blob da propria passagem ANTES da reescrita: o defeito alcanca os DOIS digests "depois" do evento `000060`, nao so o de `resultado.md`. Isto nao e resolvido aqui; vai como fato para a errata e como proposta de oportunidade.
- Estado atual da outbox, `sha256sum` sobre os quatro arquivos: `resultado.md` `4616be6a...`, `propostas.md` `62b32da5d3e93bb67b9f15010f55d6feed4bff04308eced3c25f92adf8009d51`, `codigo/analise.js` `8264a0f791d861365a8e5b6f25d6274e3046a67ad3c20598991e7c393ba33b22`, `tabelas/saida_analise.txt` `67acced16292a54c70f5d22b85ae33c1c7e94ed55dc88c106589d2834664f9af`.

O QUE A ETAPA 1 DESTA RODADA TEM DE FAZER, NESTA ORDEM.

1. RECONFERIR ANTES DE ESCREVER. Recalcule os quatro `sha256` acima e rode `node outbox/codigo/analise.js` comparando com `outbox/tabelas/saida_analise.txt` (`diff` vazio, `grep -c FALHA` = 0). Isso nao e remedicao: e a conferencia de que os artefatos pinados seguem intactos. Divergencia aqui e o achado da rodada e vem antes de qualquer texto.
2. ERRATA DE DIGEST (`OP-734` e CONFLITO 5). Acrescente a `outbox/resultado.md` uma secao datada desta passagem com: o digest declarado em `000060` e o real da 9a passagem para `resultado.md` (`790c23db...` declarado; `4616be6a...` real) e para `propostas.md` (`d22f80c0...` declarado; `2a2e8f0d...` no blob da passagem; `62b32da5...` depois de `propor.js confirmar`). O evento `000060` e final e nao se reescreve; a errata e a nota viva que o aponta.
3. RESPONDER POR ESCRITO AOS SEIS PARECERES `maior` ABERTOS, congelados em `arquivos/research/revisoes/`: `RC-T-077-r2`, `-r3`, `-r5`, `-r7`, `-r8`, `-r9`. Para CADA achado de cada parecer (inclusive os `menor`), diga onde o texto corrente da entrega ja o trata — com linha e comando que localiza — ou que ele segue nao tratado, e por que. O conserto de texto que couber sem remedicao pode ser feito, com errata datada; o que exigir medicao nova fica declarado como nao feito. Voce NAO resolve nem retira parecer: isso e ato de `revisor-critico` distinto do executor. Leia `OP-727` antes: `RC-T-077-r8` narra ter resolvido `r2` e `r5`, e os dois seguem `estado: aberta` no disco; nao conte pelo corpo de `r8`.
4. `OP-662`: a coordenada de `R-13` e `REGISTRY.md` linha 233, nao 232 (232 e `R-12`), e o prefixo e `fontes-legadas/`, nao `legacy/`. Medido nesta montagem: `grep -n "R-13\|R-12 " fontes-legadas/brain/REGISTRY.md` devolve `232:| R-12 |` e `233:| R-13 |`. Corrija a entrega (secao 7 e onde mais a coordenada aparecer) com errata datada. Esta montagem corrige as instrucoes abaixo por nota e nao reescreve o texto de 20/ago.
5. `OP-653` e `OP-708`: confira que a entrega publica ao lado do agregado `3,867e-2` a fracao restrita por especificidade e diz qual das duas cada conclusao usa (`OP-653`); e faca a varredura de completude pelo DOCUMENTO e nao pela familia de defeito da ultima devolucao — titulo de cada secao contra a medicao da propria secao (`OP-708`). Publique o comando e o controle positivo da varredura. Use `research/ferramentas/busca-literal.js` ou alternancia explicita, nunca classe de caractere acentuada (`OP-730`, medida pela propria 9a passagem).
6. NAO REMEDIR, NAO MUDAR CRITERIO. Nenhuma rodada nova de rotulo, nenhum nulo novo, nenhum censo novo. Se um parecer pede numero que a entrega nunca computou (por exemplo, o censo sobre as 36 de `RC-T-077-r9` achado 1), cite o numero como DO PARECER, com a fonte, e declare que esta passagem nao o reproduziu.
7. DIGEST NO MOTIVO, POR ULTIMO. Depois da ULTIMA edicao de qualquer arquivo da outbox, rode `sha256sum` sobre cada um e copie os valores literais para o motivo da transicao `resultado_entregue`. Nenhuma edicao depois desse comando.

AS FONTES NOVAS DESTA MONTAGEM: `OP-734`, `OP-727`, `OP-708`, `OP-653`, `OP-662` (todas `aceita`) e os seis pareceres acima, todos na tabela de Arquivos. `RC-T-077` (o primeiro parecer) continua congelado e hoje esta `resolvida`; `RC-T-077-r4` e `-r6` estao `resolvida` e ficam nas Exclusoes, com motivo.

REMONTAGEM DE 2026-09-07 — O QUE MUDOU DESDE O BUNDLE DE 20/AGO, MEDIDO ANTES DE CONGELAR.

Esta e a SEGUNDA montagem de T-077. A primeira congelou em 2026-08-20T08:41:53Z, a tarefa foi
executada, entregue, teve merito julgado (`RC-T-077`, severidade `maior`, NAO bloqueante) e foi
devolvida por defeito formal no evento `000010` com quatro consertos nomeados. Depois foi
`bloqueada` por separacao (evento `000012`, `OP-383`) e destravada para `contexto_pendente` no
evento `000013`. A entrega anterior segue na `outbox/` e NAO foi apagada.

Conferi a deriva antes de refrescar hash nenhum (papel secao 0.1: "Nunca atualize o hash sem
examinar a mudanca que ele passa a autenticar"). Das 48 linhas da tabela de Arquivos, 24
conferem byte a byte com 20/ago e 24 derivaram; ZERO ausentes. O que a deriva significa, por
grupo:

1. O OBJETO CIENTIFICO NAO MUDOU, e esta e a medicao que decide se a entrega anterior ainda
   vale. Os oito blocos de dados verbatim desta montagem — (A) `gate_orbitas_s1_311.csv`,
   (B) `modelo_p_u2.csv`, (C) `anomalia_36_sobreviventes.csv`, (D) `polinomialidade_orbitas.csv`,
   (E) `mecanismo_divisibilidade.csv`, (F) `anti_r13_orbitas.csv`,
   (G) `dependencia_all_positive.csv`, (H) `gate_agrupamentos_orbitas_s1_311.csv` — foram
   reconferidos linha a linha contra os CSV vivos da outbox de T-053: ZERO linhas do bloco
   ausentes da fonte viva, nos oito. (C) e (H) sao integrais e continuam integrais (37 e 28
   linhas, cabecalho incluso); os outros seis sao os subconjuntos das 29 sobreviventes dentro de
   tabelas de 572, 572, 572, 572, 261 e 261 linhas. Os blocos (I), (L) e (M) — 65, 14 e 7 linhas
   de codigo e saida — tambem reproduzem: zero linhas ausentes das fontes vivas. Nenhum rotulo
   por orbita mudou de valor.

2. `T-053` SAIU DE `em_revisao` PARA `concluida`, E `RC-T-053` ESTA `resolvida`. Isto derruba o
   CONFLITO 1 desta montagem tal como ele foi escrito em 20/ago ("a base do objeto esta
   em_revisao e tem parecer aberto contra si"). O que sobra do conflito, e continua de pe: existe
   um SEGUNDO parecer, `RC-T-053-r2`, severidade `menor`, estado `aberta`, declarado nas
   Exclusoes. E o veredito de T-053 mudou de `inconclusivo` para `passou` na volta de conserto de
   26/ago — mudanca de LEITURA do criterio pre-registrado, nao de medicao: o diff contra a copia
   congelada de 20/ago nao toca numero nenhum das tabelas de orbita, e o item 1 acima mede isso
   independentemente. `T-075` tambem esta `concluida` e o `sha256` do resultado dela e
   IDENTICO ao de 20/ago.

3. A DERIVA DO REGISTRY LEGADO NAO TOCA ESTE OBJETO. `fontes-legadas/brain/REGISTRY.md` mudou em
   3 linhas desde 20/ago (`C-020`, `C-097` dividido em `C-097` + `C-112` novo, `C-043`). Nenhuma
   delas menciona orbita deste universo, `T_O`, a particao 24/5 nem as cinco excepcionais.
   `C-087` (linha 136, orbita de Havel-Hakimi, objeto diferente) e `R-13` (linha 233) estao
   inalterados, e `RETRACTIONS.md` e `STATE.md` conferem byte a byte com 20/ago.

4. AS SEIS OPORTUNIDADES CONGELADAS MUDARAM DE ESTADO, E NENHUMA MUDOU DE CONTEUDO MEDIDO.
   `OP-239`, `OP-247` e `OP-249` estao `encerrada`; `OP-235`, `OP-236` e `OP-250` estao `aceita`.
   Todas estavam `aberta` em 20/ago. O diff de cada uma e front matter mais nota de decisao
   datada; a medicao original de cada uma esta intacta. Consequencia para a etapa 1: onde o texto
   desta montagem diz "OP-NNN (aberta)", leia o estado de hoje na copia congelada em
   `arquivos/research/oportunidades/`. Os CONFLITOS 3 e 4 continuam valendo como fato medido —
   encerrar a oportunidade nao desfaz a medicao dela.

5. A DERIVA NORMATIVA E ESPERADA E NAO E DO OBJETO. Papeis, taxonomia, schemas, protocolos e
   `MANIFESTO.md` mudaram porque o projeto mudou. O papel `agente-cientifico` congelado aqui e o
   de HOJE, e e ele que vincula a etapa 1 — inclusive as secoes que nao existiam em 20/ago.

PORTAO DE PRECEDENCIA — RECORRIDO NESTA REMONTAGEM, COM FERRAMENTA E CONTROLE NOMEADO.

A montagem de 20/ago correu o portao por `node -e` com lista a mao. Esta correu por
`research/ferramentas/portao-precedencia.js buscar`, que publica consulta efetiva e code points,
falha se arquivo nao for UTF-8 e falha se um controle nomeado desaparecer. Comando:

```
node research/ferramentas/portao-precedencia.js buscar \
  --termo 16128 --termo 16213 --termo 2879 --termo 2837 --termo 271 --termo rep0x \
  --termo orbita_28 --termo orbita_221 --termo orbita_226 --termo orbita_550 --termo orbita_563 \
  --em fontes-legadas/labs/sato_tate_vertical_cliques/teorias \
  --em fontes-legadas/brain/.research/RETRACTIONS.md \
  --controle "R-13::fontes-legadas/brain/.research/RETRACTIONS.md"
```

Resultado: `arquivos_varridos: 149`, controle `R-13` PASSOU, `total_hits: 1`, e o unico hit e
a propria linha 21 de `RETRACTIONS.md` — `R-13`, ja congelada no bundle e ja lida como CONFLITO.
ZERO hits nos 148 arquivos de `teorias/`.

O denominador mudou e a mudanca nao pode ficar silenciosa. Em 20/ago a varredura cobriu 243
arquivos sob `legacy/`; `legacy/` nao existe mais e `fontes-legadas/` guarda somente as origens
DECLARADAS em `propriedade.md` — 148 arquivos em `teorias/` hoje. Portanto o negativo desta
remontagem e "zero hits para estas 11 consultas nos 148 arquivos presentes em
`fontes-legadas/.../teorias/` em 2026-09-07", e NAO "zero hits nos 243 de agosto" nem "zero
precedentes". A afirmacao de 20/ago sobre 243 continua registrada no bundle antigo, com a data
dela. Ausencia de precedente NAO prova originalidade, e o executor nao deve trata-la assim.

O QUE A ETAPA 1 DESTA RODADA TEM DE FAZER, E A ORDEM IMPORTA. [Nota de 2026-10-05, agente-4: lista da remontagem de 2026-09-07, SUPERADA pela ordem da remontagem de 2026-10-05 acima. Fica como registro datado.]

A entrega anterior nao foi anulada: teve merito julgado `maior`/nao bloqueante e foi devolvida
por defeito FORMAL. A devolucao vincula o defeito demonstrado, nao uma redacao sugerida (papel
secao 9.1). Entao:

1. RECONFERIR ANTES DE REESCREVER. `outbox/codigo/analise.js` embute todo o dado verbatim e nao
   abre arquivo nenhum. Rode-o e compare com `outbox/tabelas/saida_analise.txt`. Se a saida for
   identica, a medicao anterior esta reproduzida e os numeros dela seguem validos sobre dados que
   o item 1 acima ja provou inalterados. Se divergir, isso e o achado da rodada e vem antes de
   qualquer conserto de texto;
2. APLICAR OS QUATRO CONSERTOS do evento `000010`, conferindo cada um contra `RC-T-077`
   congelado em `arquivos/research/revisoes/`: (i) secao 6/A2 e secao 8.3 devem dizer que
   `|Stab| = 48/|O|` e o mesmo eixo reescrito, com novidade apenas na refinacao por ordens;
   (ii) secao 4 deve usar 46 no censo de 118.755 ou restringir 68 aos 2.000 nulos;
   (iii) secao 5.3 deve declarar que reduzir `L` foi decisao POS-medicao e que o `L` literal nao
   dispara a condicao 4; (iv) secao 8.1 deve trocar "medicao independente" por "reconferencia
   sobre a mesma implementacao congelada". Se algum conserto contrariar o que voce mediu, NAO
   publique o erro: corrija o defeito que a evidencia sustenta e declare a divergencia com o
   comando e o resultado (papel secao 9.1);
3. REGISTRAR A ERRATA DE BASE. A entrega anterior declara dependencia de uma base `em_revisao`
   com parecer aberto. Hoje `T-053` esta `concluida` e `RC-T-053` esta `resolvida`. Isso muda o
   texto da dependencia, nao o resultado. Escreva como errata DATADA, sem reescrever a faixa
   pre-registrada nem recalcular hash de faixa autenticada (papel secao 9.1);
4. NAO REABRIR O ESCOPO. Nao ha rodada 3 de derivacao de rotulo. As duas rodadas
   pre-registradas foram esgotadas e o veredito `inconclusivo` da entrega anterior nao esta em
   disputa nesta rodada: o que esta em disputa e a redacao que o parecer demonstrou defeituosa.


MODELO NULO — OBRIGATORIO, PRE-REGISTRADO, E A PARTE MAIS IMPORTANTE DESTAS INSTRUCOES.

Esta tarefa e uma varredura: voce vai testar MUITOS rotulos contra UM alvo fixo. Isso e multiplicidade, e sem controle um acerto nao vale nada — ha `C(29,5) = 118.755` subconjuntos de tamanho 5, e um conjunto grande de rotulos derivaveis acha algum que bate por acaso. O bundle EXIGE, e nao sugere:

1. Fixe o conjunto `L` de rotulos ANTES de olhar qual deles separa. Escreva `L` no resultado, com a regra de derivacao de cada um, antes da secao que reporta acertos.
2. Meca `n_real` = quantos rotulos de `L` induzem exatamente a particao `{28,221,226,550,563}` contra as outras 24.
3. Meca o MESMO `L` contra `M >= 200` alvos nulos: subconjuntos de tamanho 5 sorteados uniformemente das 29, com semente FIXA e DECLARADA no resultado. Para cada alvo nulo, conte quantos rotulos de `L` o separam exatamente. Reporte a distribuicao (media, maximo, e a fracao de alvos nulos com contagem `>= n_real`).
4. Se a fracao de alvos nulos com contagem `>= n_real` nao for pequena, o rotulo achado NAO e estrutura, e o resultado tem de dizer isso com essa palavra. Um rotulo que separa o alvo verdadeiro e tambem separa metade dos alvos sorteados nao explicou nada.

Sem os quatro passos a entrega e incompleta, mesmo que ache o rotulo.

TENTATIVAS ANTES DE PIVOTAR — pre-registrado: DUAS rodadas de derivacao de rotulo. Rodada 1 e o que os dados congelados ja trazem por coluna. Rodada 2 e o que voce derivar da definicao do universo de orbitas (bloco I) — perfil de fatores do representante, grafo induzido pelos fatores `E`, estabilizador, e o que mais a acao produzir. Esgotadas as duas, pare e aplique o criterio de morte. Nao invente rodada 3.

CRITERIO DE MORTE, verbatim da `tarefa.md`, nao reescrito: "falha se, esgotados os rotulos que a enumeracao de T-053 produz por orbita, nenhum particionar exatamente {28,221,226,550,563} contra as outras 24, porque entao a familia e propriedade da acao e nao do rotulo, e a pergunta muda de objeto."

Leitura que a montagem registra: "esgotados os rotulos" e uma condicao que VOCE tem de tornar verificavel — liste `L` e diga por que ele e o conjunto completo dos rotulos que a enumeracao produz por orbita, ou diga explicitamente que nao e completo e qual classe ficou fora. `falhou` por criterio de morte e RESULTADO, nao fracasso.

R-13 — POR QUE ELE ESTA NO BUNDLE. `legacy/brain/.research/RETRACTIONS.md` linha 21 e `legacy/brain/REGISTRY.md` linha 232 [nota de 2026-10-05: a linha de `R-13` e a 233 de `fontes-legadas/brain/REGISTRY.md`; a 232 e `R-12` — `OP-662`] carregam a unica retratacao deste projeto que fala de orbita: `R-13` foi retratada por ERRO SEMANTICO — uma relacao que era identidade formal em `Z[p]`, sem conteudo aritmetico, e que sobreviveu a CINCO predicoes cegas out-of-sample com erro zero. O eixo que voce vai investigar (a familia A tem parte polinomial em `p`; a familia B nao) e o mesmo eixo em que `R-13` errou. Leia a linha antes de concluir qualquer coisa sobre "parte polinomial".
PORTAO DE PRECEDENCIA — o que a montagem olhou, com o comando.

Rodado por termo e constante exatos, nao por tema, com `node -e` lendo os tres registros congelados (`legacy/brain/REGISTRY.md`, `legacy/brain/.research/STATE.md`, `legacy/brain/.research/RETRACTIONS.md`). Termos buscados: `T_O`, `T_{O}`, `24/5`, `familia A`, `familia B`, `S4 x C2`, `S_4`, `rotulo por orbita`, `16128`, `16213`, `2879`, `2837`, `70224`, `1008`, `orbita`, `orbita` acentuado, `orbit`, `\mathcal{O}`, `|O|`, `representante`. Resultado: nenhuma das constantes aparece nos tres. `orbita`/`orbit` aparece em 3 linhas do REGISTRY (65, 136, 232 [nota de 2026-10-05: 233, `OP-662`]) e 1 da RETRACTIONS (21). Delas, `C-087` (linha 136) e orbita de Havel-Hakimi, objeto diferente; a linha 65 e nome de pasta arquivada; `R-13` (REGISTRY 232 [nota de 2026-10-05: 233, `OP-662`] e RETRACTIONS 21) e a retratacao descrita acima. Nenhum claim CONFIRMADO do REGISTRY toca a particao 24/5 nem os rotulos por orbita deste universo. Ausencia registrada, nao interpretada como originalidade.

Busca adicional, fora dos tres registros, sobre os 243 arquivos de `legacy/labs/sato_tate_vertical_cliques/teorias/`: procurei as constantes `16128`, `16213`, `2879`, `2837`, `271`, `rep0x`, `orbita_28`, `orbita_221`, `orbita_226`, `orbita_550`, `orbita_563`. ZERO arquivos com qualquer hit — o universo de 14 fatores nao aparece nas teorias legadas por nenhuma dessas constantes. O que aparece la e o universo de 512 mascaras do CONFLITO 2, e as duas provas que o representam estao congeladas.

AS FONTES CONGELADAS QUE IMPORTAM, E PARA QUE SERVEM.

- `arquivos/research/tarefas/T-053/tarefa.md` e `arquivos/research/tarefas/T-053/outbox/resultado.md` — a enumeracao que produziu as 29 e todos os rotulos. Secao 7.2 (a particao 220/36), 7.3 (o mecanismo `(p-5)`, que NAO explica `(p-4)`), 7.4 (as 29 com modelo em `(p, u^2)`), 7.5 (o limite de `R-13`), 9 (o que nao foi medido);
- `arquivos/research/tarefas/T-075/outbox/resultado.md` — a origem direta desta tarefa. Secao 4 (as duas familias e suas formas fechadas), secao 5 (A2, A3, A4, A5), secao 6 (o invariante `rho`), secao 8 (limitacoes);
- `arquivos/research/tarefas/T-075/outbox/propostas.md` — a proposta confirmada que criou T-077, com o texto original;
- `arquivos/research/revisoes/RC-T-053-...md` — o parecer ABERTO contra a tarefa-mae;
- `arquivos/research/oportunidades/OP-239.md` — mediu que a forma `T_O = c(p-5)(p-2-2u^2)` vale para 24 e nao para as 29, e nomeia as 5;
- `arquivos/research/oportunidades/OP-250.md` — o CONFLITO 3 acima, com a linha 258 e a medicao de constancia;
- `arquivos/research/oportunidades/OP-247.md` e `OP-236.md` e `OP-235.md` — portao por simbolo contra forma; as duas leituras discordantes do controle anti-`R-13`; e a classe "ramo de criterio de morte insatisfazivel", que voce deve conferir contra o criterio DESTA tarefa antes de comecar;
- `arquivos/legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_classificacao_quadratica_c4_gamma.py` — o modulo de onde `gate_orbitas_s1_311.js` copiou VERBATIM `all_factors()`, `transform_factor()` e `classify_pair()`. E a fonte primaria da semantica dos 14 fatores: `A(i,0) = x_i`, `A(i,1) = x_i - 1`, `E(i,j) = x_i - x_j`, sobre quadruplas `(x_1,x_2,x_3,x_4)` de valores DISTINTOS em `F_p` fora de `{0,1}`. Congelado por causa de `OP-117`, que mediu a ausencia dele nos bundles anteriores;
- `arquivos/legacy/labs/sato_tate_vertical_cliques/pesquisa/estado.md` — o estado do lab, com o portao de precedencia que ele proprio correu em 01/ago;
- as duas provas do universo de 512 mascaras, do CONFLITO 2.

O papel integral que voce executa esta em `arquivos/research/governanca/papeis/agente-cientifico.md`. O `bundle/papel.md` e um ponteiro curto e nao e o papel (`OP-143`, aberta).

POR QUE OS DADOS VEM VERBATIM E NAO COMO ARQUIVO CONGELADO. [Nota de 2026-10-05, agente-4: com T-053 `concluida`, os dez artefatos da outbox dela que os blocos (A)-(M) copiam passaram a ser congelaveis e estao agora tambem em `arquivos/research/tarefas/T-053/outbox/`. Os blocos verbatim abaixo ficam como estavam; se um bloco e a copia congelada divergirem, a copia congelada manda e a divergencia e achado.]

`montar-contexto.js` so congela fonte sob `research/` que seja Markdown com `id` no front matter, ou caminho sob `legacy/`. As tabelas `.csv`, as saidas `.txt` e o codigo `.js` da `outbox/` de T-053 nao satisfazem nenhuma das duas portas — `OP-141`, `OP-172` e `OP-174`, todas abertas. Por isso os blocos abaixo sao COPIA VERBATIM, e cada um nomeia o arquivo de origem. Corri a extracao com `node -e` filtrando as 29 orbitas por igualdade de chave; nenhuma linha foi editada.

Uma correcao de leitura, medida nesta montagem: `OP-250` afirma que `gate_orbitas_s1_311.js` esta em UTF-16LE. Ele nao esta — `new TextDecoder("utf-8", {fatal:true}).decode(buffer)` decodifica o arquivo inteiro sem erro. O que faz o `grep` chama-lo de binario sao DOIS bytes NUL no meio de 25.232 bytes. A consequencia pratica e a mesma (`grep` nao mostra a linha; `node -e` mostra), mas a causa registrada esta errada e isso vai para a fila.

DADOS VERBATIM.
(A) `research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv` — as 29 orbitas sobreviventes, cabecalho verbatim seguido das 29 linhas. Esta e a tabela que carrega o rotulo `representante`, que e a mascara de 14 bits do representante da orbita e que NENHUMA medicao anterior usou. Carrega tambem `grau`, `tamanho_orbita`, `primos_presentes`, `status_incompleto`, `residues_gate`, `status_gate`, os sete `T_O` do gate e as duas colunas de zero inteiro:

```csv
orbita,grau,tamanho_orbita,representante,primos_presentes,status_incompleto,residues_gate,status_gate,T_61,T_73,T_89,T_97,T_101,T_109,T_113,zero_inteiro_no_gate,zero_inteiro_em_7_primos
28,5,6,271,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-421344,-3096720,-3341520,6673680,-11062656,-11924640,-2118960,false,false
37,5,48,283,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
38,6,24,287,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
41,5,24,307,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
45,7,12,319,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
88,5,48,781,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
98,6,48,797,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
100,7,48,799,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
217,5,24,2821,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
220,7,12,2831,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
221,6,8,2837,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-561792,-4128960,-4455360,8898240,-14750208,-15899520,-2825280,false,false
222,6,24,2838,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
223,7,24,2839,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
225,8,24,2847,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
226,9,4,2879,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-280896,-2064480,-2227680,4449120,-7375104,-7949760,-1412640,false,false
231,6,24,2885,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
253,9,12,3023,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
306,6,48,3349,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,48384,345984,298368,-591744,893952,888576,134784,false,false
346,9,24,3439,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
380,6,24,3860,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
411,8,24,3925,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
431,10,24,3965,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
499,6,24,7952,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
503,8,24,7957,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
512,9,24,7989,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,24192,172992,149184,-295872,446976,444288,67392,false,false
550,6,1,16128,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-70224,-516120,-556920,1112280,-1843776,-1987440,-353160,false,false
553,8,12,16133,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,12096,86496,74592,-147936,223488,222144,33696,false,false
563,10,2,16213,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-140448,-1032240,-1113840,2224560,-3687552,-3974880,-706320,false,false
566,10,6,16218,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,6048,43248,37296,-73968,111744,111072,16848,false,false
```

(B) `research/tarefas/T-053/outbox/tabelas/modelo_p_u2.csv` — as mesmas 29, com `base_usada`, `rank`, `livres`, `modelo_p_u2_prediz`, `modelo_exato`, `prediz_os_4_enumerados_depois`, `depende_de_u` e os coeficientes da forma fechada. Base de 6 termos: `[1, p, u^2, p^2, p*u^2, u^2^2]`. Base de 10 termos: `[1, p, u^2, p^2, p*u^2, u^2^2, p^3, p^2*u^2, p*u^2^2, u^2^3]`:

```csv
orbita,grau,tamanho,fecha_no_gate,polinomio_so_em_p,base_usada,rank,livres,modelo_p_u2_prediz,modelo_exato,prediz_os_4_enumerados_depois,depende_de_u,coeficientes
"28","5","6","FECHA","false","10","10","0","4/4","true","4/4","true","0 -240 480 108 -216 0 -12 24 0 0"
"37","5","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"38","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"41","5","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"45","7","12","FECHA","false","6","6","0","4/4","true","4/4","true","240 -168 240 24 -48 0"
"88","5","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"98","6","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"100","7","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"217","5","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"220","7","12","FECHA","false","6","6","0","4/4","true","4/4","true","240 -168 240 24 -48 0"
"221","6","8","FECHA","false","10","10","0","4/4","true","4/4","true","0 -320 640 144 -288 0 -16 32 0 0"
"222","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"223","7","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"225","8","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"226","9","4","FECHA","false","10","10","0","4/4","true","4/4","true","0 -160 320 72 -144 0 -8 16 0 0"
"231","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"253","9","12","FECHA","false","6","6","0","4/4","true","4/4","true","240 -168 240 24 -48 0"
"306","6","48","FECHA","false","6","6","0","4/4","true","4/4","true","960 -672 960 96 -192 0"
"346","9","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"380","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"411","8","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"431","10","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"499","6","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"503","8","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"512","9","24","FECHA","false","6","6","0","4/4","true","4/4","true","480 -336 480 48 -96 0"
"550","6","1","FECHA","false","10","10","0","4/4","true","4/4","true","0 -40 80 18 -36 0 -2 4 0 0"
"553","8","12","FECHA","false","6","6","0","4/4","true","4/4","true","240 -168 240 24 -48 0"
"563","10","2","FECHA","false","10","10","0","4/4","true","4/4","true","0 -80 160 36 -72 0 -4 8 0 0"
"566","10","6","FECHA","false","6","6","0","4/4","true","4/4","true","120 -84 120 12 -24 0"
```

(C) `research/tarefas/T-053/outbox/tabelas/anomalia_36_sobreviventes.csv` — INTEGRAL, as 36 linhas e nao so as 29. Vai completa de proposito: as 7 que estao nas 36 e nao nas 29 (`102, 103, 224, 479, 491, 517, 547`) sao o unico grupo de comparacao imediato dentro do bundle, e omiti-las esconderia se um rotulo candidato separa 5 de 24 ou apenas 5 de 31. Colunas: `fecha_em`, `primos`, `classe1`, `classe5`, `quasi_polinomio`:

```csv
orbita,grau,tam,fecha_em,primos,classe1,classe5,quasi_polinomio
28,5,6,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
37,5,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
38,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
41,5,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
45,7,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
88,5,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
98,6,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
100,7,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
102,7,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
103,8,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
217,5,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
220,7,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
221,6,8,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
222,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
223,7,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
224,7,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
225,8,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
226,9,4,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
231,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
253,9,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
306,6,48,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
346,9,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
380,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
411,8,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
431,10,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
479,8,6,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
491,12,3,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
499,6,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
503,8,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
512,9,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
517,8,24,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
547,11,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
550,6,1,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
553,8,12,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
563,10,2,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
566,10,6,16,13;17;29;37;41;53;61;73;89;97;101;109;113;137;149;157,0/2,0/4,false
```

(D) `research/tarefas/T-053/outbox/tabelas/polinomialidade_orbitas.csv` — as 29, com `eh_polinomio_em_p`, `grau_do_polinomio`, `predicoes_exatas`, `P_em_5`, `vale_em_composto`, `vale_em_negativo`, `vale_em_zero`. Celulas vazias sao vazias na origem e nao foram preenchidas por esta montagem:

```csv
orbita,grau_orbita,tamanho_orbita,fecha_no_gate,eh_polinomio_em_p,grau_do_polinomio,predicoes_exatas,P_em_5,vale_em_composto,vale_em_negativo,vale_em_zero
28,5,6,FECHA,false,,0/11,,,,
37,5,48,FECHA,false,,0/11,,,,
38,6,24,FECHA,false,,0/11,,,,
41,5,24,FECHA,false,,0/11,,,,
45,7,12,FECHA,false,,0/11,,,,
88,5,48,FECHA,false,,0/11,,,,
98,6,48,FECHA,false,,0/11,,,,
100,7,48,FECHA,false,,0/11,,,,
217,5,24,FECHA,false,,0/11,,,,
220,7,12,FECHA,false,,0/11,,,,
221,6,8,FECHA,false,,0/11,,,,
222,6,24,FECHA,false,,0/11,,,,
223,7,24,FECHA,false,,0/11,,,,
225,8,24,FECHA,false,,0/11,,,,
226,9,4,FECHA,false,,0/11,,,,
231,6,24,FECHA,false,,0/11,,,,
253,9,12,FECHA,false,,0/11,,,,
306,6,48,FECHA,false,,0/11,,,,
346,9,24,FECHA,false,,0/11,,,,
380,6,24,FECHA,false,,0/11,,,,
411,8,24,FECHA,false,,0/11,,,,
431,10,24,FECHA,false,,0/11,,,,
499,6,24,FECHA,false,,0/11,,,,
503,8,24,FECHA,false,,0/11,,,,
512,9,24,FECHA,false,,0/11,,,,
550,6,1,FECHA,false,,0/11,,,,
553,8,12,FECHA,false,,0/11,,,,
563,10,2,FECHA,false,,0/11,,,,
566,10,6,FECHA,false,,0/11,,,,
```

(E) `research/tarefas/T-053/outbox/tabelas/mecanismo_divisibilidade.csv` — as 29, com `tem_modelo`, `anula_em_p5_u2_1`, `divisivel_por_p_menos_5`. E o mecanismo `(p-5)` da secao 7.3 de T-053, o unico dos dois fatores que T-053 explica:

```csv
orbita,grau,fecha,tem_modelo,anula_em_p5_u2_1,divisivel_por_p_menos_5
28,5,FECHA,true,true,true
37,5,FECHA,true,true,true
38,6,FECHA,true,true,true
41,5,FECHA,true,true,true
45,7,FECHA,true,true,true
88,5,FECHA,true,true,true
98,6,FECHA,true,true,true
100,7,FECHA,true,true,true
217,5,FECHA,true,true,true
220,7,FECHA,true,true,true
221,6,FECHA,true,true,true
222,6,FECHA,true,true,true
223,7,FECHA,true,true,true
225,8,FECHA,true,true,true
226,9,FECHA,true,true,true
231,6,FECHA,true,true,true
253,9,FECHA,true,true,true
306,6,FECHA,true,true,true
346,9,FECHA,true,true,true
380,6,FECHA,true,true,true
411,8,FECHA,true,true,true
431,10,FECHA,true,true,true
499,6,FECHA,true,true,true
503,8,FECHA,true,true,true
512,9,FECHA,true,true,true
550,6,FECHA,true,true,true
553,8,FECHA,true,true,true
563,10,FECHA,true,true,true
566,10,FECHA,true,true,true
```

(F) `research/tarefas/T-053/outbox/tabelas/anti_r13_orbitas.csv` — as 29, com `residuos_fora_do_gate`, os tres `T_O` fora do gate e o `veredito` do controle anti-`R-13`. Leia junto com `OP-236`, que mediu que as duas leituras deste controle discordam em 36 candidatos:

```csv
candidato,residuos_fora_do_gate,T_101,T_109,T_113,veredito
orbita_28(grau=5,|O|=6),101:0;109:0;113:0,-11062656,-11924640,-2118960,PERSISTE_FORA_DO_GATE
orbita_37(grau=5,|O|=48),101:0;109:0;113:0,893952,888576,134784,PERSISTE_FORA_DO_GATE
orbita_38(grau=6,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_41(grau=5,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_45(grau=7,|O|=12),101:0;109:0;113:0,223488,222144,33696,PERSISTE_FORA_DO_GATE
orbita_88(grau=5,|O|=48),101:0;109:0;113:0,893952,888576,134784,PERSISTE_FORA_DO_GATE
orbita_98(grau=6,|O|=48),101:0;109:0;113:0,893952,888576,134784,PERSISTE_FORA_DO_GATE
orbita_100(grau=7,|O|=48),101:0;109:0;113:0,893952,888576,134784,PERSISTE_FORA_DO_GATE
orbita_217(grau=5,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_220(grau=7,|O|=12),101:0;109:0;113:0,223488,222144,33696,PERSISTE_FORA_DO_GATE
orbita_221(grau=6,|O|=8),101:0;109:0;113:0,-14750208,-15899520,-2825280,PERSISTE_FORA_DO_GATE
orbita_222(grau=6,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_223(grau=7,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_225(grau=8,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_226(grau=9,|O|=4),101:0;109:0;113:0,-7375104,-7949760,-1412640,PERSISTE_FORA_DO_GATE
orbita_231(grau=6,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_253(grau=9,|O|=12),101:0;109:0;113:0,223488,222144,33696,PERSISTE_FORA_DO_GATE
orbita_306(grau=6,|O|=48),101:0;109:0;113:0,893952,888576,134784,PERSISTE_FORA_DO_GATE
orbita_346(grau=9,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_380(grau=6,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_411(grau=8,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_431(grau=10,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_499(grau=6,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_503(grau=8,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_512(grau=9,|O|=24),101:0;109:0;113:0,446976,444288,67392,PERSISTE_FORA_DO_GATE
orbita_550(grau=6,|O|=1),101:0;109:0;113:0,-1843776,-1987440,-353160,PERSISTE_FORA_DO_GATE
orbita_553(grau=8,|O|=12),101:0;109:0;113:0,223488,222144,33696,PERSISTE_FORA_DO_GATE
orbita_563(grau=10,|O|=2),101:0;109:0;113:0,-3687552,-3974880,-706320,PERSISTE_FORA_DO_GATE
orbita_566(grau=10,|O|=6),101:0;109:0;113:0,111744,111072,16848,PERSISTE_FORA_DO_GATE
```

(G) `research/tarefas/T-053/outbox/tabelas/dependencia_all_positive.csv` — as 29, com `depende_de_massa_all_positive`:

```csv
candidato,depende_de_massa_all_positive
orbita_28(grau=5,|O|=6),true
orbita_37(grau=5,|O|=48),true
orbita_38(grau=6,|O|=24),true
orbita_41(grau=5,|O|=24),true
orbita_45(grau=7,|O|=12),true
orbita_88(grau=5,|O|=48),true
orbita_98(grau=6,|O|=48),true
orbita_100(grau=7,|O|=48),true
orbita_217(grau=5,|O|=24),true
orbita_220(grau=7,|O|=12),true
orbita_221(grau=6,|O|=8),true
orbita_222(grau=6,|O|=24),true
orbita_223(grau=7,|O|=24),true
orbita_225(grau=8,|O|=24),true
orbita_226(grau=9,|O|=4),true
orbita_231(grau=6,|O|=24),true
orbita_253(grau=9,|O|=12),true
orbita_306(grau=6,|O|=48),true
orbita_346(grau=9,|O|=24),true
orbita_380(grau=6,|O|=24),true
orbita_411(grau=8,|O|=24),true
orbita_431(grau=10,|O|=24),true
orbita_499(grau=6,|O|=24),true
orbita_503(grau=8,|O|=24),true
orbita_512(grau=9,|O|=24),true
orbita_550(grau=6,|O|=1),true
orbita_553(grau=8,|O|=12),true
orbita_563(grau=10,|O|=2),true
orbita_566(grau=10,|O|=6),true
```

(H) `research/tarefas/T-053/outbox/tabelas/gate_agrupamentos_orbitas_s1_311.csv` — INTEGRAL. Sao os 5 agrupamentos PRE-REGISTRADOS sobre o rotulo de orbita (`individual`, `paridade`, `metade`, `complemento`, `faixa_central`), aplicados ao grau. Nao sao rotulos por orbita, e sim funcoes do grau; entram porque delimitam o que T-053 ja tinha tratado como rotulo e o que nao:

```csv
grouping,group,orbitas_no_grupo,primos_presentes,status_incompleto,residues_gate,status_gate,T_61,T_73,T_89,T_97,T_101,T_109,T_113,zero_inteiro_no_gate
individual,n=1,2,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-1442784,-2571216,-4826640,-6331440,-7188864,-9129120,-10218096,false
individual,n=10,40,4,COMPLETO,61:0;73:28;89:12;97:32,FALHA,439152,-374040,-1365240,-445800,-422208,-5137200,-3011400,false
individual,n=11,18,4,COMPLETO,61:32;73:64;89:24;97:28,FALHA,-180288,596832,-394272,-555744,-205056,2887488,-1279584,false
individual,n=12,7,4,COMPLETO,61:8;73:16;89:48;97:76,FALHA,-45072,149208,-98568,-138936,-51264,721872,-319896,false
individual,n=13,2,4,COMPLETO,61:0;73:4;89:0;97:32,FALHA,32928,-91728,315504,-201264,120960,512736,571536,false
individual,n=14,1,4,COMPLETO,61:0;73:44;89:24;97:68,FALHA,2352,-6552,22536,-14376,8640,36624,40824,false
individual,n=2,7,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-9378096,-16712904,-31373160,-41154360,-46727616,-59339280,-66417624,false
individual,n=3,18,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-888384,-1969824,-4352544,-6030048,-7006464,-9257664,-10541664,false
individual,n=4,40,4,COMPLETO,61:0;73:0;89:0;97:0,FECHA,-2443056,-5417016,-11969496,-16582632,-19267776,-25458576,-28989576,false
individual,n=5,68,4,COMPLETO,61:24;73:8;89:24;97:76,FALHA,1511520,617040,1836432,10261296,-2765952,-2573280,5646960,false
individual,n=6,96,4,COMPLETO,61:8;73:12;89:36;97:68,FALHA,2267280,925560,2754648,15391944,-4148928,-3859920,8470440,false
individual,n=7,108,4,COMPLETO,61:40;73:44;89:60;97:68,FALHA,-894336,1217856,-661440,-1166400,-984576,13088640,5131968,false
individual,n=8,96,4,COMPLETO,61:0;73:64;89:0;97:48,FALHA,-782544,1065624,-578760,-1020600,-861504,11452560,4490472,false
individual,n=9,68,4,COMPLETO,61:0;73:56;89:24;97:64,FALHA,878304,-748080,-2730480,-891600,-844416,-10274400,-6022800,false
paridade,negs_impar,284,4,COMPLETO,61:40;73:40;89:48;97:84,FALHA,-983040,-2949120,-10813440,-4915200,-18874368,-14745600,-16711680,false
paridade,negs_par,287,4,COMPLETO,61:16;73:28;89:36;97:16,FALHA,-9939984,-20370120,-42608040,-43964760,-71470656,-81583920,-85736760,false
metade,n<=7,339,4,COMPLETO,61:16;73:64;89:36;97:28,FALHA,-11267856,-23910504,-48592200,-45611640,-88090176,-96529200,-96917592,false
metade,n>=8,232,4,COMPLETO,61:40;73:4;89:48;97:72,FALHA,344832,591264,-4829280,-3268320,-2254848,199680,-5530848,false
complemento,pair=1,3,4,COMPLETO,61:0;73:44;89:24;97:68,FALHA,-1440432,-2577768,-4804104,-6345816,-7180224,-9092496,-10177272,false
complemento,pair=2,9,4,COMPLETO,61:0;73:4;89:0;97:32,FALHA,-9345168,-16804632,-31057656,-41355624,-46606656,-58826544,-65846088,false
complemento,pair=3,25,4,COMPLETO,61:8;73:16;89:48;97:76,FALHA,-933456,-1820616,-4451112,-6168984,-7057728,-8535792,-10861560,false
complemento,pair=4,58,4,COMPLETO,61:32;73:64;89:24;97:28,FALHA,-2623344,-4820184,-12363768,-17138376,-19472832,-22571088,-30269160,false
complemento,pair=5,108,4,COMPLETO,61:24;73:36;89:36;97:16,FALHA,1950672,243000,471192,9815496,-3188160,-7710480,2635560,false
complemento,pair=6,164,4,COMPLETO,61:8;73:0;89:60;97:40,FALHA,3145584,177480,24168,14500344,-4993344,-14134320,2447640,false
complemento,pair=7,204,4,COMPLETO,61:40;73:40;89:60;97:24,FALHA,-1676880,2283480,-1240200,-2187000,-1846080,24541200,9622440,false
faixa_central,borda,203,4,COMPLETO,61:8;73:28;89:48;97:36,FALHA,-12391728,-25780200,-52205448,-61193304,-83505600,-106736400,-114518520,false
faixa_central,central_6_9,368,4,COMPLETO,61:48;73:40;89:36;97:64,FALHA,1468704,2460960,-1216032,12313344,-6839424,10406880,12070080,false
```

(I) `research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js`, linhas 21-24 e 28-91, VERBATIM. Esta e a DEFINICAO do universo de orbitas, e e o que torna a rodada 2 possivel sem sair do bundle: com `FACTORS`, `transformFactor`, `G` e `orbitasDeMascaras` voce reconstroi as 572 orbitas e qualquer rotulo estrutural delas por combinatoria pura, sem histograma e sem primo nenhum. Lido com `node -e` (o `grep` chama o arquivo de binario por causa de dois bytes NUL):

```js
const GATE_PRIMES = [61, 73, 89, 97];
const FORA_DO_GATE = [101, 109, 113];
const TODOS = [...GATE_PRIMES, ...FORA_DO_GATE];
const N = 14, NMASK = 1 << N;

// ---------------------------------------------------------------- os 14 fatores e o grupo
// all_factors() verbatim de auditoria_classificacao_quadratica_c4_gamma.py
const FACTORS = [];
for (let i = 0; i < 4; i++) { FACTORS.push(["A", i, 0]); FACTORS.push(["A", i, 1]); }
for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) FACTORS.push(["E", i, j]);
const KEY = (f) => f.join("|");
const INDEX = new Map(FACTORS.map((f, i) => [KEY(f), i]));

// transform_factor(f, perm, swap_anchor) verbatim do mesmo modulo
function transformFactor(f, perm, swap) {
  const [kind, a, b] = f;
  if (kind === "A") { let side = b; if (swap) side = 1 - side; return ["A", perm[a], side]; }
  const i = perm[a], j = perm[b];
  return ["E", Math.min(i, j), Math.max(i, j)];
}
function permutacoes(arr) {
  if (arr.length <= 1) return [arr];
  const r = [];
  for (let i = 0; i < arr.length; i++) {
    const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
    for (const q of permutacoes(rest)) r.push([arr[i], ...q]);
  }
  return r;
}
// G = S4 x C2, ordem 48, como permutacoes dos 14 indices de fator
const G = [];
for (const perm of permutacoes([0, 1, 2, 3])) for (const swap of [false, true]) {
  const img = FACTORS.map((f) => INDEX.get(KEY(transformFactor(f, perm, swap))));
  if (img.some((v) => v === undefined)) throw new Error("acao do grupo saiu do conjunto de fatores");
  G.push(img);
}

// ------------------------------------------------------- (c) conferencia do grupo congelado
function classifyPair(a, b) {                       // classify_pair verbatim
  if (a[0] === "A" && b[0] === "A") {
    if (a[1] === b[1]) return "Q1_anchor_same_vertex";
    return a[2] === b[2] ? "Q2_anchor_distinct_same_side" : "Q3_anchor_distinct_cross";
  }
  if (a[0] === "E" && b[0] === "E") {
    const va = new Set([a[1], a[2]]), vb = new Set([b[1], b[2]]);
    return [...va].some((v) => vb.has(v)) ? "Q6_edge_edge_adjacent" : "Q7_edge_edge_disjoint";
  }
  const anchor = a[0] === "A" ? a : b, edge = a[0] === "A" ? b : a;
  return (anchor[1] === edge[1] || anchor[1] === edge[2]) ? "Q4_anchor_edge_incident" : "Q5_anchor_edge_disjoint";
}
const TAM_ESPERADO = { Q1_anchor_same_vertex: 4, Q2_anchor_distinct_same_side: 12,
  Q3_anchor_distinct_cross: 12, Q4_anchor_edge_incident: 24, Q5_anchor_edge_disjoint: 24,
  Q6_edge_edge_adjacent: 12, Q7_edge_edge_disjoint: 3 };

// orbitas de mascaras sob G
function orbitasDeMascaras() {
  const orbId = new Int32Array(NMASK).fill(-1);
  const orbs = [];
  const permMask = (g, m) => { let r = 0; for (let i = 0; i < N; i++) if (m & (1 << i)) r |= (1 << g[i]); return r; };
  for (let m = 0; m < NMASK; m++) {
    if (orbId[m] !== -1) continue;
    const id = orbs.length, membros = new Set();
    for (const g of G) membros.add(permMask(g, m));
    for (const s of membros) orbId[s] = id;
    orbs.push({ id, rep: m, grau: popcount(m), membros: [...membros].sort((a, b) => a - b) });
  }
  return { orbId, orbs };
}
function popcount(x) { let c = 0; while (x) { x &= x - 1; c++; } return c; }
```

(L) `research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js`, linhas 256-259 e 232-241, VERBATIM — a definicao de `T_O` como soma sobre os membros da orbita, e a predicao 2 que mede `W` constante na orbita. E a fonte do CONFLITO 3:

```js
// ============================================================================== O GATE
// candidato nivel 1 (familia pre-registrada, item 3): uma orbita = um candidato.
// T_O(p) = soma sobre D4 de soma_{S em O} prod_{f em S} chi(f) = soma_{S em O} W_S(p)
function TO(o, p) { let s = 0; const w = W[p]; for (const m of o.membros) s += w[m]; return s; }

// ================================================================ PREDICAO 2 pre-registrada
say("[PREDICAO_2_W_CONSTANTE_NA_ORBITA]");
const { orbId, orbs } = orbitasDeMascaras();
{
  let viola = 0, checados = 0, maxDesvio = 0;
  for (const o of orbs) { for (const p of TODOS) { const v0 = W[p][o.membros[0]];
    for (const s of o.membros) { checados++; const d = Math.abs(W[p][s] - v0); if (d > 0) { viola++; maxDesvio = Math.max(maxDesvio, d); } } } }
  say(`orbitas=${orbs.length} pares_(orbita,primo)_checados=${checados} violacoes=${viola} desvio_max=${maxDesvio}`);
  say(`predicao_2_confirmada=${viola === 0}`);
}
```

(M) `research/tarefas/T-053/outbox/tabelas/saida_gate_orbitas_s1_311.txt`, linhas 22-24 e 26-29, VERBATIM — a medicao de constancia e a contagem do universo:

```txt
[PREDICAO_2_W_CONSTANTE_NA_ORBITA]
orbitas=572 pares_(orbita,primo)_checados=114688 violacoes=0 desvio_max=0
predicao_2_confirmada=true

[MULTIPLICIDADE]
subconjuntos_possiveis=2^14=16384
orbitas_totais_incluindo_grau_0=572
orbitas_ao_gate_graus_1_a_14=571
```

(N) As duas familias que T-075 mediu, verbatim de `research/tarefas/T-075/outbox/resultado.md` secao 4, para que voce leia a particao alvo sem sair do bundle. `u_C = a^2 - b^2` com `p = a^2 + b^2`, `a` impar; `u_T` e o membro impar do par, e `u_C = 2*u_T^2 - p`:

```txt
familia A — 24 orbitas — T_O = -2*|O|*(p-5)*(u_C + 2)        = 2*|O|*(p-5)*(p - 2 - 2*u_T^2)
familia B —  5 orbitas — T_O =  2*|O|*(p-4)*(p-5)*u_C        = 2*|O|*(p-4)*(p-5)*(2*u_T^2 - p)
familia B = {28, 221, 226, 550, 563}
rho(c4(P_p)) = (p^2 - 20p + 81)/2     rho(familia A) = 2     rho(familia B) = 0
```

## Equivalencias de caminhos legados

- `legacy/brain/.research/RETRACTIONS.md` -> `fontes-legadas/brain/.research/RETRACTIONS.md` (sha256 `662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d`)
- `legacy/brain/.research/STATE.md` -> `fontes-legadas/brain/.research/STATE.md` (sha256 `1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab`)
- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)
- `legacy/labs/sato_tate_vertical_cliques/pesquisa/estado.md` -> `fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/estado.md` (sha256 `640903a2b55f3e82f26833d36961e88c60563b832bcca1890ddebc773ab93227`)
- `legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_classificacao_quadratica_c4_gamma.py` -> `fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/auditoria_classificacao_quadratica_c4_gamma.py` (sha256 `ac77d54170642b8eceb82171d1ff28f33837cce27d3305b81e838996e64dc602`)
- `obsidian/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
