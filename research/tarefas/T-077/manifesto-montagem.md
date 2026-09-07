---
id: montagem:T-077:4ea52bef-cccb-436b-973a-3874a4a86133
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-20
atualizado_em: 2026-09-07
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-077
papel: agente-cientifico
tarefa_sha256: e46c8d2cdd527ad23eacbd7bec6eb5e3aa76aa7b936b59ae20eb95aab8e050bd
outbox: [resultado.md]
outbox_opcional: [propostas.md, codigo/analise.js, tabelas/saida_analise.txt]
---

# Plano de contexto — T-077

## Instrucoes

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

O QUE A ETAPA 1 DESTA RODADA TEM DE FAZER, E A ORDEM IMPORTA.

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

R-13 — POR QUE ELE ESTA NO BUNDLE. `legacy/brain/.research/RETRACTIONS.md` linha 21 e `legacy/brain/REGISTRY.md` linha 232 carregam a unica retratacao deste projeto que fala de orbita: `R-13` foi retratada por ERRO SEMANTICO — uma relacao que era identidade formal em `Z[p]`, sem conteudo aritmetico, e que sobreviveu a CINCO predicoes cegas out-of-sample com erro zero. O eixo que voce vai investigar (a familia A tem parte polinomial em `p`; a familia B nao) e o mesmo eixo em que `R-13` errou. Leia a linha antes de concluir qualquer coisa sobre "parte polinomial".
PORTAO DE PRECEDENCIA — o que a montagem olhou, com o comando.

Rodado por termo e constante exatos, nao por tema, com `node -e` lendo os tres registros congelados (`legacy/brain/REGISTRY.md`, `legacy/brain/.research/STATE.md`, `legacy/brain/.research/RETRACTIONS.md`). Termos buscados: `T_O`, `T_{O}`, `24/5`, `familia A`, `familia B`, `S4 x C2`, `S_4`, `rotulo por orbita`, `16128`, `16213`, `2879`, `2837`, `70224`, `1008`, `orbita`, `orbita` acentuado, `orbit`, `\mathcal{O}`, `|O|`, `representante`. Resultado: nenhuma das constantes aparece nos tres. `orbita`/`orbit` aparece em 3 linhas do REGISTRY (65, 136, 232) e 1 da RETRACTIONS (21). Delas, `C-087` (linha 136) e orbita de Havel-Hakimi, objeto diferente; a linha 65 e nome de pasta arquivada; `R-13` (REGISTRY 232 e RETRACTIONS 21) e a retratacao descrita acima. Nenhum claim CONFIRMADO do REGISTRY toca a particao 24/5 nem os rotulos por orbita deste universo. Ausencia registrada, nao interpretada como originalidade.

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

POR QUE OS DADOS VEM VERBATIM E NAO COMO ARQUIVO CONGELADO.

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

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | a29dadf6408b456db895fa289c860dbb88066f60ae88150a8cc4929e96d024dd | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| T-053 | research/tarefas/T-053/tarefa.md | cdb2eea8b135054bf83f67eaa376036cd1854bf74706494719e8cb4c2b14b7f6 | a tarefa-mae: a enumeracao das 572 orbitas, o gate de 7 primos e o criterio de morte de S1-311. Estado em_revisao |
| T-053-resultado | research/tarefas/T-053/outbox/resultado.md | a61de9f2d563497aacbedd099202c3df9e170efda5ff594c2b4bc10da7f7174e | a medicao que produziu TODOS os rotulos por orbita deste bundle. Secoes 7.2 (particao 220/36), 7.3 (mecanismo p-5, que nao explica p-4), 7.4 (as 29 com modelo em p e u ao quadrado), 7.5 (o limite de R-13), 9 (o que nao foi medido) |
| T-075 | research/tarefas/T-075/tarefa.md | 38c2f7869b67e25b994f92d85e1e8778c17491506554fc63da1058aa20560c95 | a tarefa irma, cujo executor propos esta |
| T-075:outbox:resultado | research/tarefas/T-075/outbox/resultado.md | d2aa9f6543b2467ae48d1e75898e63972592f16b6b2fc507d43ece33afd32344 | a ORIGEM DIRETA de T-077. Secao 4 (as duas familias), secao 5 (A2 e A3: nem tamanho nem grau separam; A4 e A5: rho zero e o fator p-4), secao 6 (o invariante rho), secao 8 (limitacoes) |
| PROP-T-075 | research/tarefas/T-075/outbox/propostas.md | 84f3413bc13b352d14777b6889de736ce44b242efbc616b2f4a7728d4f57feeb | a proposta confirmada que criou T-077, com o objetivo e o criterio de morte no texto original |
| RC-T-053 | research/revisoes/RC-T-053-o-veredito-inconclusivo-repousa-numa-ambiguidade-que-a-propr.md | 1f314c362082b69586522e498f036a1667ee26876746edbc2ca0f727ce8111e1 | parecer ABERTO, severidade maior, contra a tarefa-mae. E o CONFLITO 1: a base de todo T_O deste bundle esta sob parecer nao resolvido |
| OP-239 | research/oportunidades/OP-239-a-tarefa-md-de-t-075-declara-que-as-29-orbitas-sobreviventes.md | 6ae846c95625b8dbcd442cdf769db2fb8f6281c3ce118039a09235aa03fbf1b5 | mediu que a forma fechada declarada para as 29 vale para 24, e nomeia as 5 pela primeira vez. E a origem do numero 24/5 |
| OP-250 | research/oportunidades/OP-250-a-segunda-metade-do-criterio-de-morte-de-t-076-e-insatisfazi.md | 57e1e13840f9f753f2cfe45dbd73aee8189cb86010458e6e87588739778e134f | o CONFLITO 3: T_O e soma sobre os membros da orbita, logo T_O e o tamanho da orbita vezes W(p) por construcao, e o objeto por orbita e W e nao T_O |
| OP-247 | research/oportunidades/OP-247-o-portao-de-precedencia-da-montagem-mede-simbolo-e-a-colisao.md | 31264ba869e503f9a3579089c52613b3f888c5f1d7a0e79b8ecd759e15717a08 | o portao de precedencia mede simbolo e nao forma. E o CONFLITO 4, e a razao de o portao desta montagem ter sido corrido por constante exata |
| OP-236 | research/oportunidades/OP-236-as-duas-leituras-do-controle-anti-r-13-discordam-em-36-candi.md | 1ecdba6d9a2bab4ff895697e190a0331361d2bfcb950ca76714e4716fb972eee | as duas leituras do controle anti-R-13 discordam em 36 candidatos e nenhuma fonte arbitra. Importa porque o bloco (F) deste bundle e a saida desse controle |
| OP-235 | research/oportunidades/OP-235-o-segundo-ramo-do-criterio-de-morte-de-t-053-e-insatisfazive.md | cc30d90841f0748b856b30005058447e2e7ff217e92287a11475e641807c9d73 | a classe ramo de criterio de morte insatisfazivel por construcao, medida em T-053. O executor deve conferir o criterio DESTA tarefa contra ela antes de comecar |
| OP-249 | research/oportunidades/OP-249-a-allowlist-da-outbox-nega-os-artefatos-que-o-pacote-minimo-.md | c1daba1d5979e7e7d8d1ace5d69bcf48e2d676ad49a5a2f283962c98f7026f47 | a allowlist da outbox nega codigo e tabelas. Congelada porque esta montagem a contorna pelo front matter e o executor precisa saber por que os dois nomes de arquivo sao fixos |
| STV-ESTADO | fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/estado.md | 640903a2b55f3e82f26833d36961e88c60563b832bcca1890ddebc773ab93227 | o estado do lab que produziu o universo de orbitas, com o portao de precedencia que ele proprio correu em 01/ago. Fase preparada em propriedade.md, logo o lado legado e o autoritativo |
| STV-AUDITORIA-QUADRATICA-C4-GAMMA | fontes-legadas/labs/sato_tate_vertical_cliques/validacoes/auditoria_classificacao_quadratica_c4_gamma.py | ac77d54170642b8eceb82171d1ff28f33837cce27d3305b81e838996e64dc602 | a fonte primaria dos 14 fatores e do grupo: gate_orbitas_s1_311.js copiou dele all_factors, transform_factor e classify_pair VERBATIM. Da a semantica que a copia em JS nao da — A(i,0) e x_i, A(i,1) e x_i menos 1, E(i,j) e x_i menos x_j, sobre quadruplas de valores distintos fora de zero e um. Congelada por causa de OP-117, que mediu a ausencia dela nos bundles anteriores. Entidade ausente de propriedade.md, logo o legado e autoritativo com certeza |
| STV-PROVA-ORBITAS-4-2-POLINOMIAIS | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_orbitas_4_2_polinomiais_restantes_v1.md | d2aff43b111405261d453a540321757e5a96045ba5d87fe3cd904b4ef6a23a48 | precedente de METODO, e o CONFLITO 2: o lab ja classificou orbitas de OUTRO universo (512 mascaras, 9 fatores em x, y, z) pelo eixo polinomial em p. rep 219 e rep 252 la nao sao orbita 219 nem 252 aqui |
| STV-PROVA-ORBITAS-4-2-U | fontes-legadas/labs/sato_tate_vertical_cliques/teorias/prova_orbitas_4_2_u_restantes_v1.md | 87ec4b7b1955c07daa89b423fa2d403439fc67147e7aba5694425503a8c102d4 | o outro lado do mesmo precedente: orbitas do universo de 512 mascaras com termo u na forma fechada. rep 221 la e objeto DIFERENTE de orbita 221 aqui, e a colisao de numeral tem de ser lida antes de cruzar as duas |
| RC-T-077 | research/revisoes/RC-T-077-a-anomalia-a2-le-como-dois-eixos-independentes-o-que-e-um-so.md | 7ce23cbf4441f87cf806ce11bc220ab5551f7612d382d3da1d2c8914df94d705 | o parecer de merito ABERTO contra a entrega anterior desta mesma tarefa, severidade maior, por agente-3. Entra porque a devolucao formal do evento 000010 vincula quatro consertos nomeados nele e o conserto e do executor: sem o parecer congelado, a etapa 1 estaria consertando de memoria. Traz tambem a reproducao independente que o revisor correu (script proprio, sem reusar analise.js) |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/propriedade.md | excluida deliberadamente: 188 KB de ledger de MIGRACAO de entidade cientifica. T-077 nao migra, prepara nem certifica entidade nenhuma — testa rotulos por orbita contra uma particao. Entrou no plano automatico por Wikilink de MAPEAMENTO-LEGADO.md e foi RETIRADA da tabela de Arquivos, e nao declarada nas duas ao mesmo tempo (OP-175). A resolucao de propriedade que ela sustenta esta feita e registrada em prova-contexto.md |
| AGENTS.md | fora das tres portas do resolvedor, que so aceita fonte sob research/ ou raiz legada (OP-176, aberta). A regra de afirmacao da secao 2.10 e anexada a instrucoes.md pela propria ferramenta |
| research/governanca/papeis/montador-contexto.md | papel desta montagem, nao do executor. Registrado porque OP-217 mediu que ele nunca chega por varredura de wikilink |
| research/evidencias/brain/R-13/retratacao.md | R-13 esta em fase preparada em propriedade.md, logo o legado e autoritativo. O texto da retratacao chega por legacy/brain/.research/RETRACTIONS.md linha 21 e legacy/brain/REGISTRY.md linha 232, ambos ja congelados. Congelar os dois lados seria dual-write |
| research/linhagens/stv/STV-estado.md | mesmo motivo: STV-ESTADO esta em fase preparada, e o lado legado e o congelado |
| research/tarefas/T-053/outbox/tabelas/hist_sinais_p*.csv | 20 histogramas somando cerca de 5 MB, acima do teto de 1.000.000 B sozinhos. T-077 nao reenumera padrao de sinal: parte de rotulos por orbita ja medidos. Excluidos por decisao, e nao por lacuna |
| research/tarefas/T-053/bundle/ | o bundle da tarefa-mae. As saidas dela que importam estao congeladas por caminho proprio ou vao verbatim; congelar o bundle inteiro duplicaria fontes e traria as normas duas vezes |
| research/tarefas/T-075/outbox/codigo/verifica.js e research/tarefas/T-075/outbox/tabelas/saida_verificacao.txt | as duas fontes executaveis de T-075. Nao sao congelaveis pelo resolvedor (OP-141, OP-174) e T-077 nao reexecuta a algebra de T-075: o que ela precisa daquele resultado sao as duas familias, que vao verbatim no bloco (N) |
| fontes-legadas/labs/sato_tate_vertical_cliques/teorias/ (146 dos 148 arquivos presentes hoje) | varridos por constante exata nesta remontagem com portao-precedencia.js (16128, 16213, 2879, 2837, 271, rep0x, orbita_28, orbita_221, orbita_226, orbita_550, orbita_563), controle nomeado R-13::fontes-legadas/brain/.research/RETRACTIONS.md PASSOU, 149 arquivos varridos, 1 hit e ele e a propria linha de R-13 ja congelada: ZERO hits nas 148 teorias. O denominador MUDOU desde 20/ago, e a mudanca fica declarada: a montagem antiga varreu 243 arquivos em legacy/, e fontes-legadas/ guarda somente as origens declaradas em propriedade.md, hoje 148. Ausencia medida sobre 148 nao e ausencia medida sobre 243, e nao afirmo a segunda. Os dois congelados entraram por precedente de METODO e nao por hit de constante |
| research/revisoes/RC-T-053-r2-a-reentrega-desobedeceu-a-letra-da-devolucao-000016-e-estava.md | segundo parecer contra a tarefa-mae, criado depois da montagem de 20/ago: severidade menor, estado aberta, e T-053 esta concluida. Nao entra porque nao toca o objeto de T-077 (mede obediencia da reentrega de T-053 a letra da devolucao 000016, nao os rotulos por orbita), e declara-lo aqui e o registro de que a montagem o viu e decidiu |
| research/tarefas/T-077/outbox/ (resultado.md, propostas.md, codigo/analise.js, tabelas/saida_analise.txt) | a entrega anterior desta MESMA tarefa. Nao entra no bundle porque nao e fonte: e a area de escrita do executor, viva e editavel na etapa 1. Congela-la dentro do bundle criaria dual-write do mesmo artefato (bundle congelado contra outbox viva) e a etapa 1 nao saberia qual manda |
| research/tarefas/T-053/outbox/tabelas/hist_sinais_p*.csv (20 arquivos), saida_anomalia_36.txt e demais saida_*.txt fora do bloco (M) | os 20 histogramas somam cerca de 5 MB, acima do teto de 1.000.000 B sozinhos, e T-077 nao reenumera padrao de sinal. As saidas .txt restantes da outbox de T-053 ficam fora pelo mesmo motivo do bloco (M): so as linhas que a tarefa cita entram verbatim. Excluidos por decisao, e nao por lacuna |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv | montar-contexto.js so resolve fonte sob research/ que seja Markdown com id no front matter. CSV nao tem front matter: OP-141 e OP-174, abertas. As 29 linhas vao verbatim em instrucoes.md, bloco (A) — inclusive a coluna representante, que e o rotulo por orbita ainda nao medido |
| research/tarefas/T-053/outbox/tabelas/modelo_p_u2.csv | mesmo motivo. As 29 linhas com base_usada, depende_de_u e coeficientes vao no bloco (B) |
| research/tarefas/T-053/outbox/tabelas/anomalia_36_sobreviventes.csv | mesmo motivo. Vai INTEGRAL no bloco (C), as 36 e nao so as 29, para que as 7 que sobram sirvam de grupo de comparacao |
| research/tarefas/T-053/outbox/tabelas/polinomialidade_orbitas.csv | mesmo motivo. As 29 linhas vao no bloco (D) |
| research/tarefas/T-053/outbox/tabelas/mecanismo_divisibilidade.csv | mesmo motivo. As 29 linhas vao no bloco (E) |
| research/tarefas/T-053/outbox/tabelas/anti_r13_orbitas.csv | mesmo motivo. As 29 linhas vao no bloco (F) |
| research/tarefas/T-053/outbox/tabelas/dependencia_all_positive.csv | mesmo motivo. As 29 linhas vao no bloco (G) |
| research/tarefas/T-053/outbox/tabelas/gate_agrupamentos_orbitas_s1_311.csv | mesmo motivo. Vai INTEGRAL no bloco (H): sao os 5 agrupamentos pre-registrados sobre o rotulo de orbita |
| research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js | codigo .js de outbox, fora das portas do resolvedor (OP-141, OP-174). E a DEFINICAO do universo de orbitas e sem ela a rodada 2 de derivacao de rotulo seria impossivel dentro do bundle: linhas 21-24 e 28-91 vao verbatim no bloco (I), e 256-259 e 232-241 no bloco (L). Nota medida nesta montagem: OP-250 afirma que este arquivo esta em UTF-16LE e ele nao esta — decodifica inteiro como UTF-8 valido; o que confunde o grep sao 2 bytes NUL em 25.232 |
| research/tarefas/T-053/outbox/tabelas/saida_gate_orbitas_s1_311.txt | mesmo motivo (.txt sem front matter). As linhas 22-24 e 26-29 vao verbatim no bloco (M) |
