---
id: bundle:ae4f7719-aaf8-4627-8382-e76cd6f34335:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:ae4f7719-aaf8-4627-8382-e76cd6f34335
---

# Instrucoes

Oportunidade de origem: `research/oportunidades/OP-031-c-108-sustenta-se-em-razao-constante-em-4-escalas-que-nao-se.md`
(`OP-031`), aceita pelo planejador em 2026-08-15. Papel do executor: `agente-cientifico`.

**Leia primeiro o adendo do arquiteto em `OP-031`, e depois o cabecalho de `MED-C108`.** A
tarefa que voce recebeu **nao** e mais a que o titulo descreve. O criterio de morte de `OP-031`
- estender a medicao a `X = 10^6` - **ja foi executado**, fora deste fluxo, pelo dono, em
2026-08-15. Ele declarou o passo por cima do fluxo no proprio `OP-031` e escreveu, no documento
de medicao: *"Sua tarefa e verificar, nao repetir"*.

### 1. Objetivo unico e verificavel

Revisar adversarialmente `research/evidencias/externas/MED-C108-razao-ate-1e6.md` - a medicao
de `E(X) = Sum_{p<=X} a_p^2/p` em 9 escalas ate `X = 10^6` - em tres frentes, todas conferiveis
contra as fontes congeladas:

1. **fidelidade declarada.** `MED-C108` afirma que a reimplementacao *"reproduz primeiro os
   quatro valores publicados em `verify_r09_wall_resultado.md`, e depois as tres escalas que o
   parecer de `T-033` acrescentou"*. As tres fontes estao congeladas no bundle. Confira linha a
   linha o que reproduz, o que nao, e o que a tabela de fidelidade **nao compara**;
2. **o metodo.** A troca declarada e uma so: o simbolo de Legendre sai de exponenciacao modular
   (`verify_r09_wall_shuffle.js`, congelado) para tabela de residuos quadraticos em `O(p)` por
   primo. Julgue se a troca preserva o objeto medido, e o que ela pode quebrar na escala nova
   (`p` ate `10^6`) que nao quebrava em `p <= 2*10^4`;
3. **a redacao da celula.** A celula de Evidencia de `C-108` na linha 110 do `REGISTRY.md`
   (congelado) foi reescrita por essa medicao. Julgue se o que ela agora afirma e o que a
   medicao sustenta - nem mais, nem menos.

### 2. Escopo - o que esta autorizado

- ler as fontes congeladas em `bundle/arquivos/` e citar delas verbatim, com caminho e linha;
- **reexecutar computacao**, se voce julgar necessario para uma das tres frentes. O apendice de
  `research/tarefas/T-033/outbox/resultado.md` (congelado) traz um programa completo, ja em
  tabela de residuos, que roda ate `XMAX = 20000`; ele e ponto de partida legitimo. Se
  reexecutar, **arquive o programa na entrega**, no formato que aquele apendice usa;
- escrever `outbox/resultado.md` e, se houver o que decidir, `outbox/propostas.md`.

### 3. O que NAO esta autorizado

- **escrever em `obsidian/`** - o legado e intocavel por todos os papeis do fluxo, e o
  `REGISTRY.md` e o `RETRACTIONS.md` estao la. Se a sua revisao concluir que a celula de `C-108`
  precisa mudar de novo, isso e proposta ao dono (`propor.js`), nao edicao sua;
- **promover, retratar ou classificar claim.** A barra e `AGENTS.md` secao 2.5 e quem a
  atravessa e o `revisor-integrador`. `C-108` esta marcado confirmado; voce revisa a evidencia
  que o sustenta, nao o status dele;
- **refazer a medicao do zero como entrega principal.** O proprio alvo diz que isso custa ~13
  minutos e *"confirma aritmetica, nao mecanismo"*. Computacao aqui e instrumento de uma das
  tres frentes, nao substituto delas;
- ler o repositorio fora do bundle, ou escrever fora da `outbox/`.

### 4. Entradas - o que esta no bundle e para que serve

| arquivo congelado | serve para |
|---|---|
| `research/evidencias/externas/MED-C108-razao-ate-1e6.md` | **o alvo.** As 9 escalas, a tabela de fidelidade, o metodo em prosa e o veredito contra o criterio de morte |
| `research/evidencias/externas/MED-C108-razao-ate-1e6.log.md` | historico do alvo: 4 entradas, todas do mesmo ator no mesmo dia, tres delas por preflight |
| `research/oportunidades/OP-031-...md` | **a ordem de servico real.** O adendo do arquiteto e o que define o que `T-043` deve fazer agora |
| `obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md` | **a fonte avaliada.** As 4 escalas publicadas, o argumento analitico de `C-108` e o numero `2259 primos` |
| `obsidian/labs/curvas_elipticas_schoof/codigo/verify_r09_wall_shuffle.js` | **o programa original**, base declarada da comparacao de metodo (`legendre()` por exponenciacao, `XMAX = 20000`) |
| `research/entregas/T-033-revisao-critica.md` (`REV-T-033`) | o parecer que acrescentou `5*10^4`, `10^5` e `2*10^5` (secao 2.3) e mediu a nao-constancia |
| `research/tarefas/T-033/outbox/resultado.md` | a medicao de origem: secao 3.3 (reproducao), **secao 3.4 (a anomalia do corte)** e o apendice com o programa |
| `obsidian/brain/REGISTRY.md` | **linha 110**, a celula de Evidencia reescrita; e a linha 21, que marca `C-108` confirmado |
| `obsidian/brain/.research/RETRACTIONS.md` | o ledger usado no portao da secao 7 |
| `obsidian/brain/.research/STATE.md` | estado corrente do projeto |

`REV-T-033` e o `resultado.md` de `T-033` entram a mao, por licao de `OP-027`: o cruzamento
automatico deste bundle alcanca `MED-C108` e `OP-031` (ambos declaram `alvo_entidade: C-108` ou
citam `C-108` no titulo), e **nao** alcanca nenhum dos dois - sao entrega e parecer de outra
tarefa, sem esse campo.

### 5. Saidas

- **`outbox/resultado.md`** (obrigatoria) - o registro da revisao;
- **`outbox/propostas.md`** (opcional) - se houver decisao a pedir ao dono, use o canal proprio
  (`propor.js`), nao paragrafo dentro do resultado. Em `T-033` tres propostas foram escritas
  dentro do `resultado.md`, a porta `PROPOSTAS_PENDENTES` nunca disparou, e ninguem ficou
  obrigado a decidi-las.

### 6. O que esta montagem mediu, e voce deve conferir - nao repetir

Tudo abaixo foi medido por mim, montando, **sobre os arquivos que estao no bundle**. Esta secao
existe para poupar seu tempo, nao para prender sua conclusao: **se algo aqui estiver errado,
contradiga e diga onde.** Nenhum criterio de aceitacao desta tarefa obriga voce a repetir
afirmacao minha - foi criterio que obrigava repeticao de negativo mal fundado que fez nascer
`OP-082`.

**(a) A aritmetica interna das 9 linhas fecha; `E(X)` nao foi conferido.** Recalculei as duas
colunas de razao de cada linha a partir do `E`, do `pi(X)` e de `X/lnX` impressos na mesma
linha. **8 das 9 fecham exatamente** nas quatro casas publicadas. A excecao e `X = 2000`:
`285.3 / (2000/ln 2000) = 1.0843` e `285.3 / 303 = 0.9416`, contra `1.0842` e `0.9415`
publicados - a linha fecha se `E` tiver mais precisao do que a impressa (`E ~ 285.28`). Isso e
consistente com arredondamento de exibicao e **nao** e, por si, defeito. O que isto **nao**
toca: o valor de `E(X)`, que so o programa produz.

**(b) A tabela de fidelidade nao compara a linha em que as fontes divergem.** Em `X = 20000`:

| fonte | `E(20000)` | primos | `E/(X/lnX)` | `E/pi(X)` |
|---|---:|---:|:--:|:--:|
| `verify_r09_wall_resultado.md` (publicado) | 2201.3 | - | 1.090 | - |
| `T-033` secao 3.3 (medido) | **2200.687** | **2259** | 1.090 | - |
| `REV-T-033` secao 2.3 | - | - | **1.0897** | **0.9729** |
| `MED-C108` | 2201.3 | - | 1.0900 | **0.9732** |

A secao 3.4 de `T-033` mediu a causa da diferenca e a fechou: o valor publicado `2201.3` inclui
`p = 20011`, **um primo alem do corte** (`a_p = -112`, contribuicao `112^2/20011 = 0.6269`), e o
proprio documento legado declara `2259 primos` no paragrafo do shuffle - o numero que exige 2260
e a linha da tabela. A tabela de fidelidade de `MED-C108` compara sua linha de `20000` com o
valor **publicado** (`1.090`), nao com o valor **medido por `T-033`**, e reporta `E = 2201.3`.
Conferir se a reimplementacao herdou o off-by-one da fronteira, ou se chegou a `2201.3` por
outro caminho, e a frente 1 desta tarefa. **Eu nao sei qual dos dois e** - nao tenho o programa.

**(c) Uma divergencia de quarta casa em `X = 10^5`, entre parecer e medicao.** `REV-T-033`
secao 2.3 imprime `E/pi = 0.9991`; `MED-C108` imprime `0.9992` (e `9584.3 / 9592 = 0.99920`,
coerente com os proprios numeros dele). Pequena, e registrada porque a frente 1 e exatamente
sobre fidelidade declarada.

**(d) O programa da medicao nao esta no repositorio.** Varri por `MED-C108` e `razao-ate-1e6`:
3 arquivos, nenhum programa, nenhum ponteiro para um. Registrei como **`OP-109`** - nao a
registre de novo. O que voce **tem** e o apendice de `T-033`, que ja usa tabela de residuos
quadraticos (`qr[(a*a) % p] = 1`), ate `XMAX = 20000`. Um numero seu que divirja de `MED-C108`
identifica divergencia entre **duas implementacoes**, e nao ha terceiro arbitro no bundle: diga
isso ao declarar o limite do que afirma.

### 7. Portao de precedencia - o que o montador mediu, e como

**Tema toca claim CONFIRMADO.** `obsidian/brain/REGISTRY.md`, linha 21, lista `C-108` entre os
claims confirmados. Logo **esta tarefa nao e descoberta**: e revisao da evidencia de um claim
que ja existe. Nada aqui autoriza enunciar claim novo, e o enunciado `E(X) -> pi(X)` - que a
propria celula agora carrega - e do dono, nao seu.

**Tema toca claim RETRATADO, e isso importa mais do que o normal aqui.** `R-09` retrata,
verbatim, *"Σa_p/√p é soma correta para M₂ EC"* com o motivo *"Variância trivial O(X/ln X), não
sinal GRH"*, contra `C-012`. `C-108` e o claim que **explica** essa retratacao (linha 22 do
`REGISTRY`: *"mecanismo agora explicado por C-108"*). Registro a colisao **para voce nao
cruzar**: a linha de `R-09` enuncia a escala como `O(X/ln X)`, que e exatamente a forma que
`MED-C108` diz ser *"uma passagem"* e nao um limite. `RETRACTIONS.md` e append-only e vive em
`obsidian/` - **nao e sua para consertar**. Se voce concluir que ha divergencia real entre a
linha de `R-09` e a celula nova de `C-108`, isso e oportunidade ou proposta ao dono.

**Varredura de `RETRACTIONS.md`.** O arquivo tem 2.593 B e foi lido **inteiro** - o resultado
abaixo e sobre o arquivo todo, nao sobre uma janela. Por licao de `OP-074` (o simbolo da
conclusao ficou fora da lista) e de `OP-093` (o simbolo estava na lista em 2 das 3 grafias do
corpus), os termos incluem os simbolos da conclusao deste documento em unicode, ASCII e LaTeX:

    C-108, C-076, C-012, C-013, R-09, R-10, a_p, $a_p$, a_p^2, a_p², a_p/√p, a_p/sqrt,
    Σa_p, E(X), π(X), pi(X), X/ln X, X/lnX, X/\ln X, Sato, secp256k1, x^3+7, x³+7,
    Legendre, residuo, resíduo, M₂, M_2, M2, GRH, θ, theta, variancia, variância,
    diagonal, shuffle, embaralh, 1.09, 1.08, 10⁶, 1e6, Weil, segundo momento, 2º momento

Ocorrencias nao nulas, e onde caem:

| termo | ocorrencias | linha |
|---|--:|---|
| `R-09`, `a_p`, `a_p/√p`, `Σa_p`, `X/ln X`, `M₂`, `C-012` | 1 cada | a linha de `R-09` |
| `R-10`, `θ` | 1 cada | a linha de `R-10` |
| `GRH` | 2 | `R-09` e `R-10` |
| `Weil` | 1 | `R-11` (Selberg Duplication - objeto alheio) |

Zero para todos os demais, inclusive `C-108`, `C-076`, `C-013`, `Sato`, `Legendre`, `residuo`,
`1.09` e `10^6`. **Nenhuma retratacao alcanca `C-108`**, e a leitura conservadora e a que ja
esta acima: `R-09`/`R-10` sao o objeto que `C-108` explica, nao um precedente que o derrube.

**O que o portao NAO cobre, e e limite conhecido:** a varredura e sobre `RETRACTIONS.md`. Um
enunciado pode estar superado por documento que nunca passou pelo ledger. Se voce achar isso, e
oportunidade, nao conserto seu.

### 8. Modelo nulo

**Nao se aplica, e a ausencia e deliberada.** A secao 4 do papel `montador-contexto` exige
modelo nulo quando a tarefa propoe **estatistica candidata**. Esta nao propoe: nao ha R^2 a
reproduzir por replica de mesma densidade, e a quantidade em jogo (`E(X)`) e uma soma
deterministica sobre primos, sem semente. O controle que faz as vezes disso ja existe e esta
congelado - o shuffle da secao 27 (`verify_r09_wall_shuffle.js`) e a soma em ordem direta e
invertida de `T-033` secao 3.3 (`2200.686507` nos dois sentidos, diferenca `0.000e+0`).

Se durante a execucao a tarefa virar estatistica candidata, ela saiu do escopo montado -
registre e pare.

### 9. Criterio de morte - pre-registrado, nao negociavel depois de ver o resultado

O criterio de morte de `OP-031` **ja foi consumido** e a oportunidade sobreviveu a ele: a segunda
condicao falhou (`E/(X/lnX) = 1.0818` em `10^6`, 0.75% abaixo de 1.09, fora da faixa de 0.5%).
Ele nao serve mais para esta tarefa, e repeti-lo seria criterio ja resolvido.

**O criterio desta rodada, pre-registrado agora:** a tarefa **falha** se as tres frentes da
secao 1 forem percorridas e **nenhuma** delas produzir divergencia verificavel entre o que
`MED-C108` afirma e o que as fontes congeladas mostram - isto e, se a fidelidade declarada
conferir linha a linha (inclusive o `E(20000)` do item (b)), se o metodo trocado nao tiver ponto
de quebra identificavel na escala nova, e se a celula da linha 110 nao afirmar nada alem da
medicao. Nesse caso a revisao adversarial que faltava foi feita, deu limpo, e o registro disso
**e o resultado** - nao e fracasso.

Falhar pelo criterio de morte e **resultado**, nao erro: use `--por-criterio-de-morte` na
transicao.

**Tentativas antes de pivotar: uma.** As tres frentes sao leitura contra fontes congeladas mais,
no maximo, uma reexecucao. Se a primeira passagem nao decidir uma frente, isso e a propria
resposta - registre a indecisao e o porque, e nao a troque por uma quarta frente inventada.

### 10. Criterios de aceitacao

1. a entrega percorre as **tres frentes** da secao 1, ou declara qual nao percorreu e por que;
2. a entrega cita **verbatim**, com caminho e linha, cada trecho que ela contesta ou confirma -
   de `MED-C108`, do `REGISTRY.md` linha 110, e das fontes de `T-033`;
3. a entrega **mede** o item (b) da secao 6 em vez de repeti-lo: qual valor de `E(20000)` a
   tabela de fidelidade de `MED-C108` esta comparando, e se o off-by-one de `p = 20011` que
   `T-033` secao 3.4 identificou esta dentro ou fora dele. Se voce nao conseguir decidir sem o
   programa, **declare isso** - a nao-decisao medida vale mais que a repeticao da minha frase;
4. se houver reexecucao, o programa vai **inteiro** na entrega, no formato do apendice de
   `T-033`, com o ground truth primeiro (`pi(10^6) = 78498`);
5. a entrega declara **o que mediu, o que nao mediu, e o limite do que afirma** - inclusive que
   nao promove, nao retrata e nao classifica nada, e que uma divergencia numerica sua contra
   `MED-C108` e divergencia entre duas implementacoes, sem terceiro arbitro no bundle;
6. nenhuma escrita fora de `outbox/`.

### 11. Exclusoes desta montagem, e por que

- **`research/evidencias/brain/C-108/evidencia.md` fica de fora de proposito.** `C-108` esta na
  fase `preparada` em `research/migracao/propriedade.md`, e nessa fase o lado autoritativo e
  `obsidian/`. Incluir os dois lados seria dual-write. O enunciado autoritativo entra pela linha
  110 do `REGISTRY.md`, que **esta** no bundle;
- **o programa que produziu as 9 escalas de `MED-C108` nao esta no bundle porque nao existe no
  repositorio** - medido, e registrado em `OP-109`. Isto nao e omissao da montagem: e a lacuna
  que a montagem encontrou e nomeou;
- o restante de `obsidian/labs/curvas_elipticas_schoof/` (dados, resultados, artigo e demais
  scripts) ficou fora: a tarefa e revisao de um documento contra tres fontes nomeadas, e o lab
  inteiro nao cabe no teto. Se voce concluir que precisa de um arquivo especifico de la, isso e
  lacuna de montagem - registre, **nao** procure.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto,
registre a lacuna sem pesquisar por conta propria.
