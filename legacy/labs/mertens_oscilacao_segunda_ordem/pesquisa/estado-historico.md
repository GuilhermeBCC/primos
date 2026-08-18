# Estado — histórico do loop (MER)

> Snapshot integral de `estado.md` movido no passe de consolidação de
> 2026-08-03. Registro datado: não processar como tarefa viva.

---

# Estado do loop de pesquisa

Atualizado em: 2026-08-01 (diretor despachou `B-003`/`T-008`, abrindo `D-005`)
Fase atual: **EXPLORACAO EM CURSO — `D-005` despachada.** Ver "Tarefa
delegada" no fim deste arquivo. Leia os dois paragrafos abaixo (contexto
historico da despausa por orcamento) antes de decidir qualquer coisa nova
neste lab.

**1. A pausa por ritmo acabou.** O dono **removeu o teto de ciclos por inteiro** em
2026-07-30 (`_governanca/orcamento.md`, historico). O motivo declarado da pausa —
*"orcamento de 10 ciclos/semana ESGOTADO"* — **deixou de existir**. Nenhum lab
pausa mais por ter gasto ciclos.

**2. Isso NAO torna o lab produtivo, e o proximo diretor precisa saber por que.**
As **duas** linhas do lab estao esgotadas sob o Artigo 6.3 (residual absoluto:
P-001/P-002; erro de contagem: P-003/P-004 — a segunda **REFUTADA** por veredito
mecanico). Nao ha tarefa delegada, nao ha proposta na fila e **nao ha hipotese
viva**. Despausar remove o freio; nao fornece direcao.

✅ **O Artigo 7.4 NAO esta iminente — isso mudou em 30/jul.** O dono decidiu que
**refutacao nao e ciclo sem ganho**, e o ciclo mais recente deste lab foi justamente o
veredito REFUTADO de `P-004`. O contador **zerou: 0 de 5**, nao 4 de 5. A definicao
operacional de "ganho" esta em `_governanca/protocolo.md` — **ganho e FECHAMENTO**
(veredito emitido, linha encerrada, nota convertida ou arquivada), **nao** informacao.

**O que continua valendo, e e o que de fato trava o lab:** nao ha hipotese viva. O
proximo briefing **nao pode ser um tiro no escuro** — ele precisa de estatistica com
poder discriminante contra as nulas **por construcao** (`LT-002`), que e exatamente a
licao que o veredito de `P-004` deixou.

## 🔴 DECISAO DE DIRECAO (2026-07-30, delegada pelo dono) — abrir a linha `D-005`

**O lab NAO fica em ciclo ocioso e NAO e arquivado. A direcao e a `D-005`**
(`pesquisa/direcoes.md`, "O null certo para este lab nunca foi usado ⭐ ultima carta
viavel", classe provavel **D3**, custo baixo-medio, registrada em 26/jul por revisao
externa e **nunca executada**).

**Por que e ela e nao outra.** O veredito de `P-004` estabeleceu que *nenhuma estatistica
testada aqui distingue primos de aleatorio* — e a causa esta identificada: os nulls usados
(Cramer, paridade) **casam a densidade** e nada mais. A `LT-002` diz o que fazer com isso e
nomeia este lab por extenso na tabela de frentes candidatas: **o null deve absorver `π(x)`
EXATO, nao so a densidade**, e o residuo passa a medir estrutura multiplicativa pura. E o
mesmo movimento que o `IPR` fez com a sequencia de graus — e la ele **funcionou**.

**Portao obrigatorio antes de qualquer computacao**, e ele e o que separa a `D-005` de
mais um tiro no escuro: o briefing tem de declarar, **antes de rodar**, por que a
estatistica escolhida **nao pode** dar o mesmo valor numa replica nula de mesma estrutura
de 1a ordem (`LT-001`). Se essa frase nao puder ser escrita, a `D-005` nao esta pronta e o
lab volta a ciclo ocioso — **nao** se despacha assim mesmo.

**Restricoes que o proximo diretor herda:** duas linhas ja esgotadas pelo Artigo 6.3
(residual absoluto; erro de contagem) — **a `D-005` e uma linha NOVA**, com 2 tentativas
proprias. Contador do 7.4 em **0/5**. Sem teto de ritmo. **A `D-005` e a ultima carta
declarada do lab:** se ela tambem esgotar as 2 tentativas, a decisao seguinte e arquivar o
lab, e ela sobe ao dono.

**2026-08-01 — `D-005` DESPACHADA como `B-003`/`T-008` (1a tentativa das 2).** O
portao obrigatorio de `direcoes.md` foi cumprido pelo diretor DENTRO do proprio
briefing (secao "Portao obrigatorio"): a frase exigida foi escrita e justificada —
igualar `π(x)` exatamente so nos checkpoints NAO iguala `restante(x)` exatamente,
porque o produto depende da posicao FINA dos primos dentro de cada bloco, nao so
da contagem. Faixa autorizada: `<=10^7`, ja contaminada (nenhuma faixa nova
gasta). Ver `pesquisa/lab/briefings/B-003-null-de-contagem-casada-delta-mertens.md`.
Briefing ativo: `B-003-null-de-contagem-casada-delta-mertens.md`
Proposta ativa: nenhuma. P-004 CONCLUIDA com veredito REFUTADO (arquivada em
definitivo, Artigo 6.3).

## VEREDITO DE P-004 (2026-07-26) — REFUTADO

Emitido por `npm run research:veredito` (Artigo 2.2). **Inapelavel** (Artigo
2.3): nada aqui reinterpreta, atenua ou recorta o resultado.

- veredito: `pesquisa/vereditos/veredito-P-004-2026-07-26T01-12-03-054Z.md`
- metricas: `pesquisa/dados/confirmacao-P004-2026-07-26T01-10-37-041Z.json`
- placar: **10 de 13 regras passaram**; falharam r10, r11 e r8.

| regra | limite | observado |
| --- | ---: | ---: |
| r10 `percentilVantagemContraNulosCramer` | >= 99 | **65.3** |
| r11 `percentilVantagemContraNulosParidade` | >= 99 | **45.9** |
| r8 `maeCandidatoT1` | <= 6.244e-6 | 6.526e-6 |

Falhas de r10/r11 muito acima da margem de 0.25 do Artigo 2.4 => REFUTADO (nao
INCONCLUSIVO).

### Leitura (observacao registrada; SEM forca de anular o veredito)

A vantagem preditiva real do candidato (`vantagemPreditivaReal = 0.381`) e
**tipica do que sequencias pseudo-primas de mesma densidade produzem**:
percentil 65.3 contra as nulas de Cramer e **45.9 contra as de paridade, abaixo
da mediana**, com 1000 replicas por modelo (seed 20260726). O efeito **nao e
especifico dos primos**.

Este e precisamente o **risco #1 que o diretor levantara contra a propria
proposta** (a relacao `O ~ E*` ser quase-identidade analitica) e que o revisor
julgara dissolvido pelo aninhamento. O aninhamento corrigiu o confundimento por
tendencia (D-1) mas **nao dissolveu a identidade**, porque ela opera dentro de
cada replica nula tambem — decorre da algebra de `ln prod(1-1/q) = -sum 1/q -
...` com somacao parcial ligando `sum 1/q` a funcao de contagem, valida para
qualquer sequencia. **A distribuicao nula do Artigo 3.2 capturou o que o diretor
E o revisor deixaram passar.** E o mecanismo constitucional funcionando como
projetado, e o registro deve dizer isso com todas as letras.

r8 (falha marginal de 4.5%) se explica pelo risco (c): `razaoViesRuidoNuloTeste
= 2.011`, isto e, o vies de extrapolacao da tendencia e ~2x o ruido residual na
faixa de teste — o revisor previra que uma falha de MAE com esse diagnostico
alto se le como artefato. Mas isso **nao** explica r10/r11, que o proprio
parecer classificou como (c)-robustas. **A refutacao nao e artefato de
extrapolacao.**

Nao refutado e tambem NAO promovido: na faixa limpa e fora da amostra,
`r2CandidatoT1/T2 = 0.965/0.967` contra `r2LacunaT1/T2 = 0.00044/0.00015`. A
separacao empirica entre erro de contagem e lacunas reproduziu-se fora da
amostra. Mas o pre-registro e uma CONJUNCAO: recortar as regras que passaram
para declarar vitoria parcial seria reinterpretar o veredito (Artigo 2.3
proibe). Fica como insumo de direcao, nada mais.

Artigo 4 cumprido com folga (`maxErroRelFloat = 2.77e-14`,
`sinalMinimoPromovivel = 9.66e-13`, `rmsOscilacaoTeste = 1.85e-5`): a refutacao
nao tem relacao com ruido numerico.

### Decisoes tomadas a partir do veredito

1. Ideia "o erro de contagem carrega a oscilacao" **ARQUIVADA EM DEFINITIVO**
   (Artigo 6.3: P-003 devolvida = 1a tentativa; P-004 refutada = 2a). Sem 3a
   versao.
2. **H4 permanece ABERTA** em `hipoteses.md` — o que foi refutado e P-004, nao
   H4; e H4 tampouco foi sustentada. Registrei o aprendizado util: qualquer
   retomada precisa de uma estatistica que **discrimine primos de sequencias
   aleatorias de mesma densidade**, que foi exatamente o que faltou.
3. **`avancos.md` NAO foi alterado** — nada foi confirmado, logo nada a
   promover.
4. Nenhuma tentativa de anular o veredito (Artigo 2.3 / 7.3).

## Aprovacao de P-004 (T-006) — primeira da historia do lab

Sem defeito bloqueante. O revisor exerceu severidade **endurecendo** em vez de
devolver, que e o comportamento correto sob o Artigo 1.2/1.3:

- cravou r4-r7 como R^2 **detrended dentro da sub-faixa** (era ambiguo entre
  cru e detrended) e **elevou o piso do candidato de 0.5 para 0.75**;
- cravou a convencao `li = Ei(ln x)` **sem offset**, identica para reais e
  nulas, para tornar r13 reproduzivel;
- acrescentou **r13** (`bCandidatoCalibrado < 0`) como falsificador de sinal.

**Sobre o risco (c) que o diretor levantara** (candidato e nulo aninhados
herdam o mesmo vies de extrapolacao): julgado **contingencia empirica legitima,
nao defeito de desenho**, por quatro razoes — (1) e falha CONSERVADORA, produz
REFUTADO/INCONCLUSIVO e nunca falsa confirmacao; (2) nao e estrutural, existe
regime de conteudo genuino (vies << flutuacao), o que P-003 nao tinha; (3)
criterios nao consertam e nao precisam: o Artigo 3.1 MANDA r1 e o motor de
veredito nao tem logica condicional — limitacao do rigor mecanico da
constituicao, que erra para o lado conservador; (4) o nucleo cientifico e
(c)-imune, porque r4-r7 sao R^2 dentro de janela (sem extrapolacao) e r10/r11
cancelam o vies entre real e replicas. Leitura registrada para o humano, **sem
forca de anular veredito** (Artigo 2.3): um REFUTADO vindo de r1 junto com
`razaoViesRuidoNuloTeste` alto e leitura de artefato, nao refutacao de H4.

**Sobre o ensaio de extrapolacao**: mantido como diagnostico, deixado FORA do
motor mecanico, por argumento que corrige o diretor — o ensaio extrapola
delta-ln ~0.70 contra ~2.30 da confirmacao real (**~1/3 da distancia**), logo um
ensaio saudavel e compativel com uma confirmacao real dominada por
extrapolacao; transforma-lo em portao daria FALSA garantia. A afirmacao da
proposta de que ele seria "proxy honesto do poder do desenho" era otimista para
esse risco especifico. Instrucao pratica adotada em T-007: rodar o ensaio
ANTES de tocar a faixa limpa, como sanidade.

**Defeito menor T-1, corrigido por criterio e nao devolvido:** a proposta e
N-002 afirmavam que o offset de `li` e absorvido por `a0` — **falso para `E*`**,
porque um offset `c0` em `E` vira `c0*ln/sqrt(p)` em `E*`, que nao pertence a
`span{1,1/ln,1/ln^2}`. Efeito numerico <1% (em 10^6, ~0.014 contra `E* ~ -1.8`),
inofensivo para os pisos de R^2, mas a convencao foi cravada. **Anotar como
correcao pendente em N-002 caso a nota seja citada no futuro.**

## Devolucao de P-003 (T-005) e a correcao aplicada em P-004

O revisor (Opus, contexto limpo) devolveu P-003 por **um unico defeito
critico, D-1**: o contraste candidato/nulo nao era ANINHADO. O nulo tinha a
base de tendencia `{1, 1/ln, 1/ln^2}` e o candidato so `{1, E*}`; como
`E* = (pi-li)*ln/sqrt(p)` e `O(1)` sem tendencia em `p` (o revisor verificou:
`E*(10^6) ~ -1.8`, `E*(10^7) ~ -1.7`), o candidato nao podia representar a
tendencia lisa que domina `O`, e o nulo podia. A regra do Artigo 3.1 (MAE
preditivo <= 0.8x) entao **ou reprovava por artefato de tendencia, ou aprovava
por identidade** — sem regime de conteudo genuino. O revisor tambem observou,
com razao, que o diretor aplicara a lente correta (telescopagem/tendencia) ao
excluir `Asum` mas nao a aplicara ao proprio par candidato/nulo.

**Creditados como BEM resolvidos** (nao mexer, para a correcao ser cirurgica):
(b) exclusao de `Asum` = higiene, nao rival conveniente; (c) reconstrucao
propria da nula FECHA o defeito B2 que matou P-002 — e r10/r11 nem dependem da
correcao, porque o vies cancela entre real e replicas; (d) metricas suficientes
e nomes conferidos no codigo; (e) enquadramento do Artigo 5 correto.

O bloco de 12 criterios (r1-r12) foi escrito e PRESERVADO em P-003 como
pre-registro condicional, com r4-r7 (baseadas em R^2, invariantes a
deslocamento) robustas mesmo ao defeito; o revisor declarou que, corrigido
D-1, o bloco entra em vigor **sem mudar nome de metrica**.

**P-004 aplica tres mudancas, e so estas:** (1) aninhamento — candidato e
rival de lacuna recebem a mesma base de tendencia do nulo, de modo que o
Artigo 3.1 passa a medir o VALOR INCREMENTAL do preditor; (2) janela de
calibracao vizinha (`10^5..10^6` em vez de `100..10^6`), excluindo o regime
pre-assintotico; (3) **ensaio de extrapolacao**, adicao do diretor contra um
risco residual que o parecer nao precificou — com candidato e nulo aninhados,
ambos herdam o MESMO erro de extrapolacao da tendencia, e se ele dominar a
flutuacao a razao r1 tende a 1 e reprova por artefato de novo. O ensaio repete
o protocolo inteiro dentro da faixa ja contaminada (calibra `10^5..5*10^5`,
avalia `5*10^5..10^6`) e emite as metricas com sufixo `Ensaio` mais o
diagnostico `razaoViesRuidoNulo*`. Se o desenho nao tiver poder, isso aparece
de graca, em dado contaminado, ANTES de gastar a unica faixa limpa do lab.

## Resultado de B-002/N-002 (exploracao, faixa contaminada <=10^6)

Medicao do executor, no MESMO conjunto de 78473 pontos, do que carrega a
oscilacao `O(p) = restante(p)*ln(p) - e^-gamma`:

- **erro de contagem** `E* = (pi(p)-li(p))*ln(p)/sqrt(p)`: R^2 de
  **0.982-0.987** sobre a flutuacao, em TODAS as janelas disjuntas acima de
  10^5, com patamar plano ao longo da decada;
- **lacuna local** `gap` e `gap/ln`: R^2 **0.000-0.012** — reproduz, com
  medicao propria, o "~0" que `avancos.md` ja registrava;
- **desequilibrio agregado de lacunas** (desenho de D-003): fraco e instavel
  (0.04-0.35); a variante `Asum` da R^2 alto mas por artefato de telescopagem
  (`sum(gap-ln) = (p-p0) - sum ln`, funcao lisa de p), descartada;
- guarda numerica: sinal ~10^9-10^10x acima do piso do Artigo 4;
- faixa `10^6..10^7` **NAO tocada** — a estimativa de alavanca futura foi
  feita por extrapolacao, como o briefing exigia.

Leitura do diretor: isso corrobora empiricamente L-004 (o mecanismo e a
corrida de Chebyshev, nao geometria de lacunas) e aponta para H4 REFUTADA COM
MECANISMO — mas em faixa contaminada, portanto ainda **sem valor de promocao**.
`hipoteses.md` e `avancos.md` NAO foram alterados: o status de H4 so muda apos
confirmacao na faixa limpa (Artigo 3). E o que P-003 pre-registra.

## Decisao do usuario (2026-07-25) — resolucao do impasse do Artigo 6.1

O dono do projeto respondeu a escalada registrada em "Pendencias/notas ao
usuario": *"Poderia resolver os impasses temos que seguir a pesquisa nao
podemos ficar parado"*.

Leitura adotada pelo diretor (explicitada aqui para poder ser corrigida):

- **Item 1 (cadencia do Artigo 6.1): AUTORIZADO destravar.** O usuario
  rejeitou explicitamente a opcao "permanecer so em ciclos ociosos", que era
  uma das duas saidas apresentadas. A outra saida era liberar exploracao para
  a linha cientificamente viva (D-003/H4). Tratado como **excecao pontual e
  unica** concedida pelo dono: UM slot de exploracao, consumido por B-002.
  NAO e mudanca de regra — `constituicao.md` NAO foi editada (proibido aos
  agentes; so o usuario pode altera-la). Apos B-002, o teto volta a valer:
  nenhuma nova exploracao ate 2 confirmacoes concluidas.
- **Item 2 (reabrir o residual absoluto elevando o teto acima de 10^7): NAO
  autorizado, e nao solicitado.** `orcamento.md` NAO foi editado e o teto
  segue 10^7. O proprio diretor havia recomendado nao reabrir essa linha, e
  L-004 reforcou (teto de recompensa baixo: seria "validacao numerica da
  literatura", Artigo 5.3, nunca descoberta). A ideia permanece arquivada.

Se a intencao do usuario era outra — por exemplo autorizar tambem o teto
>10^7, ou alterar a regra 6.1 em carater permanente — basta dizer; a segunda
exigiria o usuario editar `constituicao.md` diretamente.

Proposta ativa: nenhuma. P-002
(`pesquisa/propostas/P-002-expoente-residuo-absoluto-revisada.md`) foi
RETIRADA em 2026-07-20 (motivo em `propostas/fila.md`); P-001
(`pesquisa/propostas/P-001-expoente-residuo-absoluto.md`) segue RETIRADA.
Ultima decisao: diretor processou T-003 (revisao adversarial de P-002,
"concluida"). O revisor (Opus, contexto limpo, Artigo 1.2) NAO aprovou P-002
— veredito "devolucao". Dois defeitos CRITICOS de rigor no nucleo: **B1** — o
fechamento de D1 no texto nao convenceu: o problema de poder discriminante
apenas MIGROU da escada (defeito de P-001) para r2, sem que P-002 demonstre
que r2 discrimina expoente 3 de 2 na faixa 10^6..10^7 (ln varia so ~13.8->16.1,
fator 1.17; `erroPreditivoCandidato/erroPreditivoRival` estimado em ~0.7-1.0,
no limiar ou acima do corte 0.8 de r2 — tende a INCONCLUSIVO/REFUTADO por falta
de alavanca, nao por a hipotese ser falsa). **B2** — a estatistica das nulas
contradiz o script: `pesquisa-gerar-nulos.js` mede um coeficiente de EXPOENTE 2
auto-calibrado em janelas de toda a sequencia, NAO a vantagem preditiva do
candidato c3/ln^3 no split de confirmacao, logo r3/r4 nao discriminam expoente
3 vs 2. Mais 3 menores (B3 metrica de escada mal-especificada; B4 nome
`erroFloatMaximo`->`maxErroRelFloat`; B5 custo das 1000 replicas pode tocar
`orcamento.md`). Como o Artigo 1.3 so permite aceitar ou retirar (devolucao nao
pode virar aprovacao), o diretor RETIROU P-002; motivo completo em
`propostas/fila.md`, status atualizado no proprio arquivo da proposta (criterios
e parecer preservados). Sob o Artigo 6.3, esta era a 2a e ULTIMA tentativa da
ideia central do residual absoluto (P-001 foi a 1a): a ideia esta ARQUIVADA EM
DEFINITIVO, sem 3a tentativa. D-004 em `direcoes.md` marcado "encerrado";
status de H3 anotado em `hipoteses.md`. Nenhuma exploracao nova consumida
(revisar/retirar proposta nao e exploracao, Artigo 6.1); nenhuma tentativa de
anular veredito.
Proxima acao: **NENHUMA ate o usuario renovar o orcamento.** Ver "PAUSA POR
ORCAMENTO" e "Decisoes pendentes do usuario" abaixo.

(historico da acao ja executada) Aguardar T-007 (confirmacao). Quando o JSON de
metricas for entregue, o diretor roda
`npm run research:veredito -- pesquisa/propostas/P-004-erro-de-contagem-aninhado.md <metricas.json>`
e decide conforme o veredito, que e **INAPELAVEL** (Artigo 2.2/2.3):

- **CONFIRMADO** -> gate numerico (Artigo 4) -> arbitro bibliografico (Artigo 5,
  ja preparado por L-004: classificacao esperada CONHECIDO, registro como
  "validacao numerica da literatura", NAO descoberta) -> atualizar `hipoteses.md`
  (H4) e `avancos.md`. Como a proposta NAO pede promocao a "descoberta", o
  Artigo 7.1 nao deve ser acionado; se ainda assim houver duvida sobre
  promocao final, escalar ao usuario antes de tocar `avancos.md`;
- **REFUTADO** -> 2a de 2 tentativas esgotada (Artigo 6.3): arquivar a ideia com
  nota. Registrar tambem `razaoViesRuidoNuloTeste`, porque o revisor deixou
  consignado que um REFUTADO por r1 com esse diagnostico alto e leitura de
  artefato de extrapolacao — observacao para o humano, **sem forca de anular o
  veredito**;
- **INCONCLUSIVO** -> conta como ciclo sem ganho; decidir entre arquivar ou
  escalar.

**ATENCAO DE ORCAMENTO:** este e o 9o ciclo nao-ocioso da semana (teto 10).
Resta **1**. O ciclo do veredito deve ser o 10o e ultimo da semana; depois
disso o loop pausa por orcamento (Artigo 6.2) ate o usuario renovar, e os
despertares seguintes devem ser apenas ciclos ociosos.

Racional cientifico de B-002 (por que esta exploracao e a que vale o slot):
L-004 mostrou que o mecanismo documentado na literatura para a oscilacao de
`restante(p)*ln(p) - e^-gamma` e a flutuacao do erro de contagem de primos
(corrida de Chebyshev), nao geometria de lacunas. B-002 poe tres preditores
para competir no mesmo conjunto de pontos — erro de contagem `pi(p) - li(p)`,
lacuna bruta (o baseline ~0 de `avancos.md`) e o desequilibrio agregado de
lacunas (o desenho de D-003, cuja premissa bibliografica caiu). Qualquer
desfecho e informativo: se o erro de contagem vencer, H4 fica refutada COM
mecanismo identificado (bem mais que "correlacao ~0 sem explicacao"); se as
lacunas agregadas vencerem, L-004 estava errado e isso e um achado. Alem
disso, B-002 exige da nota uma estimativa de alavanca futura em 10^6..10^7
feita SEM tocar nessa faixa — atacando de frente o defeito que matou P-001 e
P-002 (falta de poder discriminante descoberta tarde demais).

(historico: ciclo anterior de 2026-07-20 escreveu P-002 e delegou T-003; antes
disso outro ciclo processou a devolucao de T-002/P-001. Ver `diario.md`.)

### Nota de incidente (erro operacional do diretor, sem impacto na decisao)

Neste ciclo, ao tentar consultar `--help` de `research:nulos` e
`research:oraculo` para conferir nomes de metricas, os scripts NAO suportam
essa flag e executaram com parametros padrao (limite 100000), gerando
`pesquisa/dados/nulos-100000-2026-07-19T23-59-44-186Z.json`,
`pesquisa/dados/oraculo-100000-2026-07-19T23-59-44-866Z.json` e os
relatorios correspondentes. O diretor NAO deveria executar experimentos
(protocolo, papel "Diretor"). Os arquivos ficam registrados aqui por
transparencia; nao foram lidos (dado bruto) nem usados para embasar P-001;
estao na faixa ja contaminada (<=10^6) e a proposta explicitamente instrui
a NAO reaproveitar essas execucoes como evidencia. Nenhuma acao de limpeza
foi tomada (evitar delecao nao solicitada); o usuario pode decidir remove-las
se preferir.

## ~~PAUSA POR ORCAMENTO (Artigo 6.2)~~ — ENCERRADA EM 2026-07-30, e decisoes pendentes do usuario

> **✅ RESOLVIDO em 2026-07-30.** O item 1 abaixo ("renovar ou ajustar o
> orcamento") foi respondido pelo dono da forma mais forte possivel: **o teto de
> ciclos foi REMOVIDO por inteiro**, nem global nem por lab
> (`_governanca/orcamento.md`). Esta secao fica como registro datado (§43 — log se
> clarifica com nota, nao se reescreve).
>
> **O item 2 continua PENDENTE e ficou mais urgente**, nao menos: com o freio de
> ritmo fora, o unico limite proximo deste lab e o Artigo 7.4, e ele depende
> exatamente da convencao que o item 2 pergunta. **O item 3 (direcao) e agora o
> que de fato trava o lab** — nao havia direcao viva nem quando havia orcamento.

**Motivo historico da pausa:** orcamento de 10 ciclos nao-ociosos por semana
ESGOTADO. Este ciclo (veredito de P-004) foi o **10o**. Pelo Artigo 6.2 e pelas
condicoes de parada do protocolo, o loop pausava, registrava o motivo aqui e
aguardava o usuario. Ciclos ociosos nao consumiam orcamento e podiam continuar.

**Nenhuma condicao DURA do Artigo 7 disparou**: nao houve promocao a descoberta
(7.1), nao ha contradicao com `avancos.md` (7.2 — ele nao foi alterado e o
veredito nao o contradiz), nao houve tentativa de anular veredito (7.3), e o
contador de ciclos sem ganho esta em 4, nao 5 (7.4).

### Decisoes que so o usuario pode tomar

1. **Renovar ou ajustar o orcamento** (`orcamento.md` — arquivo que os agentes
   nao podem editar). Sem isso o loop so faz ciclos ociosos.
2. **Convencao de contagem de "ciclo sem ganho" (Artigo 7.4).** Adotei a
   leitura CONSERVADORA: um veredito REFUTADO conta como ciclo sem ganho,
   deixando o contador em **4 de 5**. Ha uma leitura defensavel oposta — uma
   refutacao pre-registrada e um resultado cientifico legitimo, e nessa leitura
   o contador zeraria. Escolhi a conservadora deliberadamente, porque ela leva
   o loop MAIS CEDO a sua supervisao, e nao mais tarde; a alternativa seria
   auto-servil. Se voce discorda, diga e eu ajusto.
3. **Direcao apos o arquivamento.** Duas linhas ja estao esgotadas sob o Artigo
   6.3 (residual absoluto: P-001/P-002; erro de contagem: P-003/P-004). O
   aprendizado central do veredito e reutilizavel e vale mais que qualquer das
   duas: **as estatisticas testadas ate agora nao distinguem primos de
   sequencias aleatorias de mesma densidade.** Uma linha futura so vale o
   esforco se a estatistica escolhida tiver poder discriminante CONTRA AS NULAS
   por construcao — criterio que o lab agora sabe aplicar cedo, em vez de
   descobrir na confirmacao. Candidatos para esse desenho podem ser rascunhados
   em `direcoes.md` durante os ciclos ociosos, sem consumir orcamento.

## Contadores

- **2026-08-01: `B-003`/`T-008` despachada (exploracao da linha `D-005`,
  1a de 2 tentativas). Sem teto de ritmo, informativo apenas.**
- ciclos concluidos: 0
- ciclos concluidos: **1** (P-004 — a primeira confirmacao concluida da
  historia do laboratorio; veredito REFUTADO)
- confirmacoes concluidas: **1**
- ciclos sem ganho consecutivos: **0** — RECONTADO em 2026-07-30 por **decisao do
  dono**: *"refutacao nao e ciclo sem ganho"*. O ciclo mais recente deste lab foi o
  **veredito REFUTADO de P-004**, que agora conta como **ganho** (fechou uma linha por
  veredito mecanico e gerou a `LT-001`, que hoje governa os tres labs). Como o
  contador e de ciclos **consecutivos**, ele **zera**. Gatilho do Artigo 7.4 = 5 —
  **estamos a 5, nao a 1**.
  Definicao operacional de "ganho" em `_governanca/protocolo.md` ("Ciclo sem ganho"):
  ganho e **FECHAMENTO**, nao informacao.
  *(valor anterior: **4**, pela leitura conservadora que contava a refutacao como sem
  ganho — superado pela decisao do dono, nao apagado; §43)*
- exploracoes desde a ultima confirmacao: **0** (o contador zera com a
  confirmacao concluida). Pelo Artigo 6.1 seria preciso ainda 1 confirmacao
  para liberar a proxima exploracao (1 exploracao a cada 2 confirmacoes) —
  mas isso e academico enquanto o orcamento estiver esgotado
- tentativas da ideia "erro de contagem carrega a oscilacao": **2 de 2 —
  ESGOTADAS**. P-003 devolvida, P-004 REFUTADA. Ideia ARQUIVADA EM DEFINITIVO
- (historico) ciclos sem ganho consecutivos: 2 (P-001 e P-002 ambas devolvidas na revisao
  adversarial, sem confirmacao; contando devolucao como "sem ganho". Longe do
  gatilho do Artigo 7.4 = 5 ciclos consecutivos so-inconclusivos. Escolha de
  contagem feita nesta execucao autonoma: cada devolucao conta como sem-ganho;
  o ciclo anterior mantinha em 0, revisto aqui para o lado conservador)
- exploracoes desde a ultima confirmacao: 2   (SEM teto de proporcao — Artigo 6.1 reescrito em 26/jul; vale o slot de bootstrap, que devolucao NAO consome)
  partida; + T-004/B-002, consumindo a excecao pontual concedida pelo dono do
  projeto em 2026-07-25). Teto do Artigo 6.1 novamente ATIVO e agora
  estritamente vinculante: NENHUMA nova exploracao ate 2 confirmacoes
  concluidas. A excecao foi de um slot, nao uma mudanca de regra
- confirmacoes concluidas: 0
- tentativas da ideia "erro de contagem carrega a oscilacao": **1 de 2
  consumida** (P-003 retirada apos devolucao em T-005). P-004 e a 2a e ultima:
  se devolvida ou REFUTADA, arquivar em definitivo (Artigo 6.3)
- tentativas da ideia "expoente do residual absoluto": 2 de 2 — ESGOTADAS.
  P-001 e P-002 ambas retiradas por devolucao do revisor. A ideia esta
  ARQUIVADA EM DEFINITIVO (Artigo 6.3), sem 3a tentativa. Reabri-la exigiria
  decisao do usuario (ver notas abaixo)

## Tarefa delegada

- id: T-008
- tipo: exploracao
- referencia: B-003 (`pesquisa/lab/briefings/B-003-null-de-contagem-casada-delta-mertens.md`)
- instrucoes: executar o briefing B-003 exatamente como escrito — construir o
  null de "contagem casada" (π(x) casado exatamente so nos checkpoints, >=2
  esquemas de sorteio dentro dos blocos), medir `deltaMertens` na faixa
  contaminada `<=10^7`, aplicar os 3 controles do AGENTS.md §27 (shuffle,
  jitter σ=0.1, sensibilidade a binning) e >=20 seeds por esquema (§28).
  PROIBIDO tocar faixa acima de `10^7`. Scripts descartaveis somente em
  `pesquisa/lab/scratch/`; nenhum script permanente em `codigo/` (fase de
  exploracao). Gravar nota em
  `pesquisa/lab/notas/N-003-null-de-contagem-casada-delta-mertens.md`
  (`TEMPLATE-nota.md`). Responder a secao "Achado nao previsto". Nao promover
  nada; recomendacao explicita conforme o criterio de morte de `D-005`.
- status: falhou (timeout — em execucao desde 2026-08-01T22:35:57Z, >6h ate a varredura do executor em 2026-08-02T16:53:38Z; o diretor decide depois)
- resultado: (nenhum — timeout sem entrega)

---

## Historico de tarefas — NAO PROCESSAR

> ⚠️ **Tudo abaixo desta linha ja foi processado e encerrado.** Diretor e
> executor leem a secao "## Tarefa delegada" ACIMA; nada aqui e tarefa viva.
>
> Esta separacao foi criada em 2026-07-26 ao encontrar um bug real: o historico
> vivia sob o mesmo cabecalho `## Tarefa delegada`, separado so por `---`. Um
> agente lendo "a secao Tarefa delegada" encontrava primeiro o
> `- status: concluida (veredito pendente do diretor)` da T-007 historica e
> concluiria que havia tarefa concluida NAO processada — reprocessando o
> veredito ja emitido. O campo vazio acima e a resposta correta a leitura.

- id: T-007 (historico — PROCESSADA: veredito REFUTADO emitido)
- tipo: confirmacao
- referencia: P-004 (`pesquisa/propostas/P-004-erro-de-contagem-aninhado.md`)
- instrucoes: executar EXATAMENTE o especificado em P-004 (secao "Desenho do
  experimento"), honrando o bloco `criterios` APROVADO (13 regras, r1-r13) como
  pre-registro inaltera vel. **Voce NAO pode redefinir o experimento** (Artigo
  1 / papel do executor de confirmacao): se algo em P-004 for ambiguo ou
  impossivel, PARE, registre o impedimento no proprio JSON e em
  `estado.md` marcando a tarefa "falhou (motivo)", e nao improvise um
  substituto.
  1. Criar o script PERMANENTE `scripts/pesquisa-confirmar-preditor.js`
     (nao reaproveitar nem promover `lab/scratch/B002-preditores.js`) e
     registra-lo em `package.json` como `research:confirmar`.
  2. Calibrar em `10^5 < p <= 10^6` os quatro modelos ANINHADOS de P-004
     (nulo `{1,1/ln,1/ln^2}`; candidato = nulo + `b*E*`; rival de lacuna =
     nulo + `b*(gap/ln)`; rival agregado = nulo + `b*Acount`). Nenhum
     parametro pode ser reajustado depois de tocar a faixa de teste.
  3. Avaliar em `10^6 < p <= 10^7`, sub-faixas T1 `10^6..3.16*10^6` e T2
     `3.16*10^6..10^7`. **Rodar o ENSAIO ANTES de tocar a faixa limpa**
     (calibra `10^5..5*10^5`, avalia `5*10^5..10^6`): o revisor observou que o
     ensaio so tem utilidade se rodado antes, como sanidade — ele NAO e portao
     de veredito e NAO deve influenciar nenhum parametro.
  4. Convencao de `li` CRAVADA pelo revisor: `li = Ei(ln x)` sem offset,
     identica para primos reais e replicas nulas. R^2 de r4-r7 e **detrended
     dentro da sub-faixa**, conforme as descricoes das regras — leia as
     descricoes no bloco `criterios`, elas contem as definicoes operativas.
  5. Nulas: >= 1000 replicas por modelo, seed registrada, usando os geradores
     `gerarSequenciaCramer` e `gerarSequenciaParidade` de
     `scripts/pesquisa-gerar-nulos.js`, **recalculando a estatistica desta
     proposta** (`1 - MAE_cand/MAE_nulo`) em cada replica. PROIBIDO reaproveitar
     a saida de `npm run research:nulos`.
  6. Rodar `npm run research:oraculo -- 10000000` na propria faixa de teste e
     copiar `maxErroRelFloat` e `sinalMinimoPromovivel` para o JSON.
  7. Emitir UM JSON consolidado com TODAS as metricas nomeadas na tabela de
     P-004 (o leitor de veredito aceita `payload.metricas || payload`), em
     `pesquisa/dados/confirmacao-P004-<carimbo>.json`.
  **NAO rodar `npm run research:veredito`** — o veredito e emitido pelo diretor
  no proximo ciclo (Artigo 2.2). Nao interpretar resultado, nao promover nada,
  nao editar a proposta.
- status: concluida (JSON de metricas entregue; veredito pendente do diretor)
- resultado: `pesquisa/dados/confirmacao-P004-2026-07-26T01-10-37-041Z.json`
  (JSON consolidado com as 35 metricas nomeadas em P-004; script permanente
  `scripts/pesquisa-confirmar-preditor.js` registrado como `research:confirmar`.
  Oraculo do Artigo 4 rodado em 10^7 —
  `pesquisa/dados/oraculo-10000000-2026-07-26T00-45-09-496Z.json`
  (maxErroRelFloat, sinalMinimoPromovivel copiados). Nulas: 1000 replicas
  validas por modelo (Cramer e Paridade), seed 20260726, estatistica
  `1 - MAE_cand/MAE_nulo` recalculada por replica pelo mesmo pipeline. Ensaio de
  sanidade rodado ANTES de tocar a faixa limpa. Faixa 10^6..10^7 tocada uma
  unica vez, sem re-calibracao. Executor NAO rodou o veredito nem interpretou
  resultados, conforme Artigo 2.2.)

---

- id: T-006 (historico — PROCESSADA neste ciclo: P-004 APROVADA e aceita)
- tipo: revisao-adversarial
- referencia: P-004 (`pesquisa/propostas/P-004-erro-de-contagem-aninhado.md`)
- instrucoes: revisar P-004 em CONTEXTO LIMPO (Opus), mandato de maxima
  severidade dentro da constituicao (Artigo 1.2). Escrever o bloco
  ```json criterios``` e o parecer nas secoes reservadas DENTRO de P-004.
  Voce e o unico que pode escrever criterios; o diretor so podera aceitar ou
  retirar (Artigo 1.3) — portanto NAO devolva por algo que voce mesmo possa
  endurecer nos criterios; devolva apenas por defeito de desenho que criterios
  nao consertam.
  **Contexto de processo que voce precisa saber:** P-004 e a **2a e ULTIMA
  tentativa** desta ideia sob o Artigo 6.3 (a antecessora P-003 foi devolvida e
  retirada). Isso NAO e argumento para afrouxar o julgamento — se o desenho for
  invalido, devolver e o resultado correto e a ideia sera arquivada. E apenas
  informacao para voce calibrar o que e defeito de desenho (devolucao) versus o
  que voce mesmo pode endurecer nos criterios (aprovacao com regras severas).
  Ler: P-004; o parecer e o bloco r1-r12 preservados em
  `propostas/P-003-erro-de-contagem-carrega-a-oscilacao.md` (o revisor anterior
  declarou que, corrigido D-1, aquele bloco entra em vigor sem mudar nome de
  metrica — voce e livre para reaproveitar, endurecer ou substituir); a nota
  `lab/notas/N-002-oscilacao-e-erro-de-contagem.md`; a constituicao.
  Pontos que o diretor pede atencao explicita:
  (a) o aninhamento (candidato = nulo + `b*E*`; rival de lacuna = nulo +
  `b*gap/ln`) realmente fecha D-1, ou sobra alguma via pela qual a regra do
  Artigo 3.1 volte a ser confundida por tendencia?
  (b) o **ensaio de extrapolacao** (protocolo repetido inteiro dentro da faixa
  contaminada, calibra `10^5..5*10^5` e avalia `5*10^5..10^6`) e um diagnostico
  legitimo de poder de desenho, ou abre brecha para ajuste posterior? Se voce
  julgar util, pode transforma-lo em portao mecanico nos criterios — as
  metricas `razaoCandidatoNuloEnsaio`, `razaoCandidatoLacunaEnsaio` e
  `razaoViesRuidoNuloEnsaio` existem para isso. O diretor pede que o ensaio NAO
  seja tratado como evidencia de confirmacao (e faixa contaminada), so como
  diagnostico;
  (c) o risco residual que o diretor levantou contra a propria proposta:
  candidato e nulo aninhados herdam o MESMO erro de extrapolacao da tendencia;
  se ele dominar a flutuacao, `razaoCandidatoNuloTeste` tende a 1 e reprova por
  artefato. O diagnostico `razaoViesRuidoNuloTeste` existe para tornar isso
  visivel. Julgue se a mitigacao basta ou se o desenho ainda pode produzir
  veredito adverso por artefato;
  (d) a janela de calibracao vizinha (`10^5..10^6`) e escolha honesta ou
  garimpo de janela favoravel?
  (e) a predicao de sinal `bCandidatoCalibrado < 0` e falsificador barato
  legitimo, e as metricas novas sao computaveis e suficientes para as regras
  que voce escrever?
  NAO propor nem executar (Artigo 1.2).
- status: concluida
- resultado: `pesquisa/propostas/P-004-erro-de-contagem-aninhado.md` (blocos
  `criterios` e "Parecer do revisor adversarial" preenchidos; veredito do
  revisor: APROVACAO. O defeito D-1 de P-003 (contraste candidato/nulo nao
  aninhado) foi considerado estruturalmente fechado pelo aninhamento; nenhum
  defeito de desenho novo exige respecificacao. Risco residual (c) julgado
  falha conservadora (nunca produz confirmacao falsa), nucleo cientifico
  imune via r4-r7/r10-r11; ensaio de extrapolacao (b) deixado FORA do bloco
  mecanico (sub-estressa a extrapolacao real, ~1/3 do alcance, e roda em
  faixa contaminada) — vira so diagnostico humano; janela de calibracao (d)
  considerada honesta. Bloco de 13 criterios (r1-r13, endurecido sobre P-003:
  r6/r7 piso de R^2 elevado 0.5->0.75, r10/r11 exigem percentil >=99 em 2
  nulos, r13 novo — falsificador de sinal `bCandidatoCalibrado<0`) e OPERATIVO
  (Artigo 2.1), validado contra o extrator de `pesquisa-veredito.js`. Achado
  tecnico menor (T-1, efeito <1%): offset de `li` nao e absorvido por a0 em
  `E*` como a proposta/N-002 afirmavam; resolvido cravando a convencao
  `li=Ei(ln x)` sem offset nos criterios, sem devolver a proposta.)

---

- id: T-005 (historico — PROCESSADA neste ciclo: P-003 retirada, P-004 escrita)
- tipo: revisao-adversarial
- referencia: P-003 (`pesquisa/propostas/P-003-erro-de-contagem-carrega-a-oscilacao.md`)
- instrucoes: revisar P-003 em CONTEXTO LIMPO (Opus), com mandato de maxima
  severidade dentro da constituicao (Artigo 1.2). Escrever o bloco
  ```json criterios``` na secao propria da proposta e o parecer. O revisor e o
  UNICO que pode escrever criterios; o diretor so podera aceitar ou retirar
  (Artigo 1.3), entao NAO devolva por algo que voce mesmo possa endurecer nos
  criterios — devolva apenas por defeito de desenho que criterios nao consertam.
  Ler: a proposta P-003 e, se precisar, a nota de origem
  `pesquisa/lab/notas/N-002-oscilacao-e-erro-de-contagem.md` e a constituicao.
  Pontos que o diretor pede atencao explicita (levantados por ele proprio
  contra a propria proposta, nao escondidos):
  (a) o caminho analitico que torna a relacao testada quase uma IDENTIDADE
  (`ln restante` -> soma de `1/q` -> transformada integral de `(pi-li)/t^2`) —
  o desenho mede conteudo empirico genuino (o quao bem a versao PONTUAL `E*`
  acompanha a integral) ou apenas reencena a identidade? Este e o risco #1 da
  proposta;
  (b) se a exclusao deliberada de `Asum` dos rivais e justificada
  (telescopagem) ou e escolha de rival conveniente;
  (c) se a construcao propria da distribuicao nula (recalculando a estatistica
  desta proposta sobre os geradores Cramer/paridade de
  `scripts/pesquisa-gerar-nulos.js`, sem reaproveitar a saida de
  `research:nulos`) realmente fecha o defeito B2 que devolveu P-002;
  (d) se as metricas listadas em "Desenho do experimento" sao suficientes e
  computaveis pelos criterios que voce escrever (o defeito D4/B4 de
  P-001/P-002 foi criterio pedir metrica que nenhum script emite; os nomes
  `maxErroRelFloat` e `sinalMinimoPromovivel` ja foram conferidos no codigo de
  `scripts/pesquisa-oraculo-exato.js`);
  (e) se o enquadramento do Artigo 5 esta correto — a proposta ja se declara
  presumida REDESCOBERTA e pede registro como "validacao numerica da
  literatura", sem pedir promocao a descoberta.
  NAO propor nem executar (Artigo 1.2). Gravar o bloco de criterios e o parecer
  DENTRO do arquivo da proposta, nas secoes ja reservadas.
- status: concluida
- resultado: `pesquisa/propostas/P-003-erro-de-contagem-carrega-a-oscilacao.md`
  (blocos `criterios` e "Parecer do revisor adversarial" preenchidos; veredito
  do revisor: DEVOLUCAO — defeito D-1 nao consertavel por criterios: a
  comparacao candidato/nulo nao e aninhada (nulo tem base de tendencia
  `{1,1/ln,1/ln^2}`, candidato so `{1,E*}`, e `E*` nao carrega tendencia em p),
  entao a MAE exigida pelo Artigo 3.1 ou reprova por artefato de tendencia ou
  aprova por reencenacao da identidade, sem regime em que meca conteudo
  genuino; remedio e respecificar o modelo (aninhar a base de tendencia),
  tarefa do diretor, nao do revisor. Pontos (b),(c),(d),(e) levantados pelo
  diretor foram checados e considerados corretamente resolvidos pela propria
  proposta. Bloco de criterios (r1-r12) escrito como pre-registro condicional
  inoperante, pronto para valer apos correcao de D-1.)

---

- id: T-004 (historico — PROCESSADA neste ciclo: virou P-003)
- tipo: exploracao
- referencia: B-002 (`pesquisa/lab/briefings/B-002-oscilacao-e-erro-de-contagem.md`)
- instrucoes: executar o briefing B-002 exatamente como escrito. Comparar, no
  MESMO conjunto de pontos e somente ate `10^6`, tres familias de preditores
  da oscilacao `O(p) = restante(p)*ln(p) - e^-gamma`: (1) erro de contagem
  `E(p) = pi(p) - li(p)` e a versao normalizada `E(p)*ln(p)/sqrt(p)`;
  (2) lacuna bruta `gap(p)` e `gap(p)/ln(p)` ponto a ponto (baseline de
  `avancos.md`); (3) desequilibrio agregado `d(p) = gap(p) - ln(p)`, excesso
  de curtas menos excesso de longas ate cada corte. `pi(p)` e o indice do
  primo na propria sequencia (contagem exata, de graca); implementar `li`
  no scratch e declarar a convencao usada.
  **PROIBIDO tocar em `10^6..10^7`** — unica faixa limpa restante, reservada
  para a confirmacao futura; se precisar dela, nao use e registre na nota.
  Scripts descartaveis somente em `pesquisa/lab/scratch/`; nada em
  `scripts/`. `research:nulos` liberado em modo exploratorio;
  `research:oraculo` ate `10^6` opcional (util para o Artigo 4 depois).
  A nota DEVE trazer: tamanhos de efeito lado a lado dos tres preditores;
  estimativa de alavanca em `10^6..10^7` extrapolada do ajuste em `<=10^6`
  sem tocar na faixa limpa (dizendo com todas as letras se a separacao
  prevista for pequena); e recomendacao explicita (descartar / explorar mais
  / propor, e qual pergunta a proposta pre-registraria).
  Gravar em: `pesquisa/lab/notas/N-002-oscilacao-e-erro-de-contagem.md`
  (seguir `TEMPLATE-nota.md`). Nao promover nada; promocao nao e papel do
  executor.
- status: concluida
- resultado: `pesquisa/lab/notas/N-002-oscilacao-e-erro-de-contagem.md` (tres
  preditores comparados ate 10^6, sem tocar 10^6..10^7; erro de contagem
  E*=E*ln/sqrt(p) domina com R^2~0.98-0.99, gap bruto e nulo, D-003 fraco/
  instavel; recomendacao do executor: propor, com pergunta mecanica unica
  pre-registrada. Scratch: `pesquisa/lab/scratch/B002-preditores.js`.)

---

- id: T-003 (historico — PROCESSADA neste ciclo)
- tipo: revisao-adversarial
- referencia: P-002 (`pesquisa/propostas/P-002-expoente-residuo-absoluto-revisada.md`)
- status: concluida
- resultado: `pesquisa/propostas/P-002-expoente-residuo-absoluto-revisada.md`
  (blocos `criterios` e "Parecer do revisor adversarial" preenchidos; veredito
  do revisor: devolucao — B1: D1 nao fechado, alavanca fraca de ln(p) apenas
  relocada da escada para r2 sem poder discriminante demonstrado entre expoente
  3 e 2 na faixa 10^6..10^7; B2: contradicao entre o que `research:nulos` mede
  e o que a proposta afirma reaproveitar; B3/B4/B5 menores). Processado: diretor
  retirou P-002 (Artigo 1.3), ideia arquivada em definitivo (2/2, Artigo 6.3).

---

- id: T-002 (historico)
- tipo: revisao-adversarial
- referencia: P-001
- status: concluida
- resultado: `pesquisa/propostas/P-001-expoente-residuo-absoluto.md` (blocos
  `criterios` e "Parecer do revisor adversarial" preenchidos; veredito do
  revisor: devolucao — escada sem poder discriminante entre expoente 3 e 2
  na faixa escolhida). Processado pelo ciclo anterior do diretor: P-001
  retirada, motivo em `propostas/fila.md`, candidato de revisao (D-004)
  registrado em `direcoes.md`. D-004 agora incorporado a P-002 (este
  ciclo).

## Pendencias de escalada ao usuario

- Nenhuma condicao DURA do Artigo 7 disparou nesta decisao (nao houve promocao
  final, nem contradicao com `avancos.md`, nem tentativa de anular veredito, nem
  5 ciclos consecutivos sem ganho — estamos em 2). O loop NAO esta pausado por
  Artigo 7; segue em ciclos ociosos. Orcamento de 10 ciclos/semana confirmado
  pelo usuario em 2026-07-19 (este e o 5o ciclo nao-ocioso da semana, dentro do
  teto).

### Pendencias/notas ao usuario (RESOLVIDAS em 2026-07-25 — historico abaixo)

> **STATUS: item 1 RESOLVIDO** pelo usuario em 2026-07-25 (excecao de um slot
> de exploracao; ver "Decisao do usuario" no topo deste arquivo). **Item 2
> permanece nao autorizado e a ideia segue arquivada** — nao foi solicitado
> nem concedido. Texto original preservado abaixo para historico.

Surgiu um impasse ESTRATEGICO que so o usuario (dono do projeto) pode resolver,
porque as saidas mexem em `orcamento.md` ou na cadencia do Artigo 6.1 —
arquivos/regras que os agentes do loop nao podem alterar:

1. **Impasse estrutural de cadencia (Artigo 6.1).** O teto de "1 exploracao a
   cada 2 confirmacoes" ja consumiu a unica exploracao permitida (T-001/B-001) e
   ha 0 confirmacoes. Toda proposta nascida dessa exploracao (P-001, P-002) foi
   RETIRADA na revisao adversarial antes de qualquer execucao — ou seja, o lab
   nao consegue gerar uma confirmacao para destravar uma 2a exploracao. Sem
   intervencao, o loop so pode fazer ciclos ociosos (backlog/bibliografia).
   Decisao possivel do usuario: relaxar/ajustar a regra 6.1 (ex.: permitir uma
   exploracao adicional para abrir a linha D-003/H4, que e cientificamente viva
   e NAO reusa a ideia arquivada), ou confirmar que o lab deve permanecer so em
   ciclos ociosos por ora.

2. **Reabertura (opcional) da ideia do residual absoluto exigiria teto >10^7.**
   A ideia esta arquivada em definitivo sob o Artigo 6.3 e NAO sera reaberta
   pelos agentes. Registro apenas para decisao do usuario: o revisor apontou que
   a UNICA forma de dar poder discriminante real entre expoente 3 e 2 e elevar o
   teto de `orcamento.md` acima de 10^7 (mais alavanca de `ln(p)`). Mesmo assim,
   pela literatura (Rosser-Schoenfeld/Dusart, L-001), o expoente 3+ ja e
   CONHECIDO — um resultado positivo seria "validacao numerica da literatura"
   (Artigo 5), nunca descoberta. Ou seja: reabrir tem custo (aprovacao de
   orcamento) e teto de recompensa baixo (validacao, nao descoberta). O caminho
   de maior valor cientifico e provavelmente redirecionar o lab para D-003/H4
   (item 1), nao reabrir o residual absoluto.

Nenhuma tarefa nova foi delegada. Aguardando o usuario para os itens 1 e 2; o
loop segue vivo em ciclos ociosos.

## Ciclo ocioso de 2026-07-21

Sem decisao pendente (nenhuma tarefa delegada; fila de propostas vazia;
`lab/notas/` e `lab/scratch/` sem arquivos novos desde o ultimo despertar —
impasse estrutural do Artigo 6.1 inalterado, ainda aguardando o usuario).
Contribuicao ociosa escolhida: levantamento bibliografico (registrado como
L-003 em `direcoes.md`). Verificando a citacao de L-002 sobre o mecanismo de
"excesso de lacunas curtas e longas" (relevante para H4/D-003), encontrei que
L-002 atribuiu esse mecanismo ao arXiv:1005.4708 (Carella) por engano — o
abstract desse artigo, relido diretamente, nao fala em lacunas entre primos.
A fonte correta e Diamond & Pintz, "Oscillation of Mertens' product formula"
(jtnb.centre-mersenne.org/articles/10.5802/jtnb.687/), confirmada via busca
web. Tambem localizei arXiv:1410.3777 ("A bias in Mertens' product formula")
como leitura de apoio sobre o vies de sinal do termo de erro. Nenhuma
proposta ou briefing foi alterado (nao ha nenhum em curso); correcao
registrada para uso futuro quando D-003/H4 for destravado. Nao alterei
`hipoteses.md`, `avancos.md` nem a fila — so `direcoes.md` (L-003) e este
registro. Orcamento da semana: este e um ciclo ocioso, nao conta como
ciclo nao-ocioso.

## Ciclo ocioso de 2026-07-23

Verificacao do estado: nenhuma tarefa delegada pendente/em execucao, fila de
propostas vazia (`propostas/fila.md` sem pendentes), `lab/notas/` e
`lab/scratch/` sem arquivos novos desde 2026-07-19 (confirmado por data de
modificacao) — o impasse estrutural do Artigo 6.1 (ver "Pendencias/notas ao
usuario" acima) segue inalterado, ainda aguardando decisao do usuario.
Nenhuma condicao dura do Artigo 7 disparou. Ciclo ocioso, conforme protocolo.

Contribuicao ociosa escolhida: backlog de direcoes (refinamento de D-003 em
`direcoes.md`), nao levantamento bibliografico novo — o levantamento do ciclo
anterior (L-003) ja tinha localizado a pista relevante (mecanismo de
desequilibrio de lacunas, Diamond & Pintz) mas D-003 ainda descrevia so o
teste antigo de correlacao bruta gap/oscilacao (o mesmo que `avancos.md` ja
registra como proximo de zero). Refinei D-003 para propor uma estatistica
agregada (excesso de lacunas curtas menos excesso de longas, via `d(p) =
gap(p) - ln(p)`) em vez de reciclar um teste que arriscaria redescobrir "~0"
e desperdicar o unico slot de exploracao quando for liberado. Classe mantida
R3; pre-requisito registrado (ler o PDF completo de Diamond & Pintz antes de
formalizar briefing). Nenhuma mudanca em `hipoteses.md`, `avancos.md` ou na
fila de propostas; nenhuma tarefa delegada; nenhuma exploracao consumida
(refinamento de backlog nao conta no teto do Artigo 6.1). Orcamento da
semana: ciclo ocioso, nao conta como um dos 10 ciclos nao-ociosos.

Proxima acao: identica aos ciclos anteriores — nenhuma tarefa a delegar;
aguardando decisao do usuario sobre o impasse do Artigo 6.1 (itens 1 e 2 em
"Pendencias/notas ao usuario"); proximos despertares seguem em ciclos
ociosos ate resposta do usuario.

## Ciclo ocioso de 2026-07-25

Verificacao do estado: nenhuma tarefa delegada pendente/em execucao (secao
vazia), fila de propostas sem pendentes, `lab/notas/` e `lab/scratch/` sem
arquivos novos desde 2026-07-19 (datas de modificacao conferidas: apenas
`N-001-residuo-segunda-ordem.md`, `TEMPLATE-nota.md`, `B001-explora.js`,
`B001-floaterror.js`, `README.md`). Impasse estrutural do Artigo 6.1
inalterado, aguardando decisao do usuario. Nenhuma condicao dura do Artigo 7
disparou. Ciclo ocioso, conforme protocolo.

Contribuicao ociosa escolhida: levantamento bibliografico (Artigo 5),
registrado como L-004 em `direcoes.md` — cumprindo o pre-requisito que D-003
tinha registrado ("ler Diamond & Pintz antes de formalizar briefing de H4").
O resultado foi uma RETRATACAO, nao uma confirmacao, e e o achado mais
relevante deste ciclo:

1. **O mecanismo de "excesso de lacunas curtas e longas" (base de L-002, de
   L-003 e do refinamento de D-003 feito em 2026-07-23) NAO tem fonte
   primaria.** O abstract e as palavras-chave de Diamond & Pintz (a fonte que
   L-003 havia declarado "correta") nao mencionam lacunas entre primos: o
   artigo prova a troca de sinal de `prod(1-1/p)^-1 - e^gamma log x`, por
   analogia declarada com Littlewood sobre `pi(x) - li(x)`. Carella
   (1005.4708) tambem nao trata de lacunas, como L-003 ja havia visto. A frase
   so aparece em resumos automaticos de busca. Status rebaixado de "candidato
   a verificar" para NAO ATESTADO.
2. **O mecanismo real e uma corrida de Chebyshev governada pelos zeros da
   zeta.** Lamzouri (arXiv:1410.3777; IJNT 2016), abstract conferido
   verbatim: sob RH+LI ha vies forte na corrida entre `prod(1-1/p)^-1` e
   `e^gamma log x`, com densidade logaritmica `delta = 0.99999973...` de
   positividade e mesma distribuicao limite da corrida `li(x)` vs `pi(x)`
   (Rubinstein-Sarnak). Isso explica por que a correlacao gap/oscilacao deu
   ~0 em `avancos.md`: lacuna local e proxy ruidoso de uma flutuacao que a
   formula explicita atribui aos zeros.
3. **Consequencia de Artigo 5 para `avancos.md` (confirmacao, NAO
   contradicao — Artigo 7.2 nao disparou).** O "sinal promissor" de que
   `1 - e^-gamma/ln(p)` fica sempre ABAIXO do observado ate 10^6 e
   algebricamente a mesma observacao de Rosser-Schoenfeld (1962) para
   `x <= 10^8`, explicada por Lamzouri e com troca de sinal garantida so em
   escalas inalcancaveis. Fica fixado para qualquer promocao futura: esse
   sinal constante e CONHECIDO (validacao numerica da literatura, Artigo
   5.3), nunca descoberta. `avancos.md` NAO foi alterado.
4. **Consequencia para D-003 (backlog apenas).** O desenho `d(p) = gap(p) -
   ln(p)` agregado em excesso de curtas menos longas foi construido sobre a
   afirmacao nao atestada; marquei um ALERTA em D-003 para nao vira briefing
   como esta. Reenquadramento sugerido em L-004 (nao formalizado — ciclo
   ocioso nao rascunha briefing): testar a oscilacao contra o erro de
   contagem local (`pi(x) - li(x)`), que refutaria H4 com mecanismo
   identificado em vez de so com correlacao ~0. Classe provavel R3, custo
   dentro do teto de 10^7.

Nenhuma mudanca em `hipoteses.md` (H4 segue "aberta"), `avancos.md` ou na
fila de propostas; nenhum briefing ou proposta criado/alterado/rascunhado;
nenhuma tarefa delegada; nenhuma exploracao consumida (levantamento
bibliografico nao conta no teto do Artigo 6.1). Alterados apenas
`direcoes.md` (L-004 + alertas em L-003 e D-003), `estado.md` e `diario.md`.
Orcamento da semana: ciclo ocioso, nao conta como um dos 10 ciclos
nao-ociosos (a semana segue com 5 nao-ociosos).

Proxima acao: inalterada — nenhuma tarefa a delegar; aguardando decisao do
usuario sobre o impasse do Artigo 6.1 (itens 1 e 2 em "Pendencias/notas ao
usuario"). Nota util para essa decisao: L-004 fortalece a leitura de que
reabrir o residual absoluto tem teto de recompensa baixo, e que a linha H4,
se destravada, deve ir pelo reenquadramento de L-004 (erro de contagem), nao
pelo desenho de lacunas de 2026-07-23.


