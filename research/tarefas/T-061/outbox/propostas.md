---
id: PROP-T-061
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-20
decidido_por: agente-2
decididas: 6
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> **Duas notas de forma, para o revisor, medidas e nao supostas.**
>
> 1. `propor.js` le campo com `linha.match(/^-\s*([a-z_]+)\s*:\s*(.+)$/i)` (linha 46), uma
>    linha por vez: continuacao indentada e descartada em silencio. E `OP-138`, que alcanca
>    esta ordem. Por isso **todo campo abaixo esta numa unica linha fisica**, por longa que
>    fique — foi assim que `T-058` nasceu com objetivo cortado no meio da frase, e nao vou
>    repetir isso na tarefa que proponho.
> 2. As propostas do tipo `oportunidade` serao carimbadas `recusada` por
>    `propor.js confirmar` mesmo se aceitas — e `OP-150`, que tambem alcanca esta ordem. O
>    caminho real e `oportunidades.js criar`, e o comando pronto vai em cada bloco.

### oportunidade: compute_ap de m2_ec_detrended.cpp colapsa 5 caminhos de falha no mesmo 0 que e o a_p legitimo dos primos inertes
- tipo: defeito
- porque: `OP-152` mediu esta anatomia em `compute_ap_fast` de `m2_ec_psiE.cpp` e chegou a esta ordem por `papel_alvo` declarado; ela se repete inteira no SEGUNDO alvo desta tarefa, `m2_ec_detrended.cpp:79-89`, onde `return 0` sai de cinco falhas — `p==2||p==3` (L80), `(27*D*D)%p==0` (L80), `!eisenstein(p,s,t)` (L81), `find_point` sem ponto em `x<1000` (L85) e `nr<1`, nenhum candidato confirmado por `smul` (L88) — e tambem de `p%3==2` (L80), onde `a_p=0` e o valor CERTO do primo inerte, sem nenhum contador de falha na saida; o agravante desta copia e que `L107-L110` contam `ns` (split) e `ni` (inerte) por `primes[i]%3==1`, isto e pelo primo e nao pelo sucesso de `compute_ap`, de modo que um primo split cuja decomposicao falhou entra em `S2` como `a_p=0` e segue contado como split, enquanto `mu_total` (L131) divide por `primes.size()` e `count_nonzero` (L124, L129) conta `ap!=0` — a falha silenciosa desloca o drift subtraido em `S2d` (L141-L143); nao medi o tamanho do deslocamento e nao o estimo, porque medir exigiria rodar o programa e isso esta fora do escopo desta tarefa.
- comando: `node research/ferramentas/oportunidades.js criar --tipo defeito --titulo "compute_ap de m2_ec_detrended.cpp:79-89 devolve 0 em 5 caminhos de falha num codominio onde a_p=0 e o valor legitimo do primo inerte, sem contador de falha na saida, e ns/ni de L107-L110 contam split/inerte pelo primo e nao pelo sucesso" --origem "T-061" --papel-alvo agente-cientifico`

### oportunidade: o bloco TESTE SISTEMATICO de hecke_ap.js escolhe o candidato comparando com a resposta, e a taxa que ele imprime nao mede predicao
- tipo: defeito
- porque: `hecke_ap.js:216-219` seleciona entre os quatro candidatos `v1..v4` com `Number(v1/2n) === ap_real`, isto e consultando `ap_real`, que e o valor que o bloco deveria prever; `acertos2` so pode subir quando algum dos quatro ja bate, e `L233` imprime `acertos2/total2` como se fosse taxa de acerto de uma formula, quando a quantidade realmente medida ali e "existe alguma combinacao de sinal que reproduz a resposta", que e outra pergunta e tem outro valor; o primeiro bloco do mesmo arquivo (`L112-L135`) nao tem o defeito, porque decide o sinal por `ratio === chi3` sem olhar `ap_real` — logo as duas taxas impressas pelo arquivo sao quantidades diferentes sob o mesmo rotulo.
- comando: `node research/ferramentas/oportunidades.js criar --tipo defeito --titulo "hecke_ap.js:216-219 escolhe o candidato v1..v4 comparando com ap_real, a propria resposta, e L233 imprime acertos2/total2 como taxa de predicao: a quantidade medida e 'existe combinacao de sinal que reproduz a resposta', nao 'a formula preve'" --origem "T-061" --papel-alvo agente-cientifico`

### oportunidade: o rotulo Motor V9 nomeia dois algoritmos diferentes entre o documento base de C-012 e os tres .cpp
- tipo: registro
- porque: `resultados_m2_ec_2026-05-16.md:68` atribui "Motor V9" a `hecke_ap.js` e o descreve como "formula algebrica 4p = L^2 + 27M^2", enquanto os programas dizem outra coisa — `m2_ec_psiE.cpp:10` diz "Usa Motor V9: Cornacchia O(log p) + scalar multiplication", `m2_ec_fast.cpp:1` diz "V9 otimizado: Cornacchia O(log p)" e `m2_ec_detrended.cpp:99` imprime "Crivo + a_p (V9)" sobre um `compute_ap` que usa `eisenstein` (`s^2+st+t^2=p`, L28-L37) e `smul`; medido com `grep -nE "27|cornacchia|eisenstein|Motor|V9|L\*L|4\*p|4LL\*p"` sobre os tres, NENHUM implementa `4p = L^2 + 27M^2`, de modo que o rotulo cobre duas rotas algebricas distintas e quem ler "Motor V9" no documento base e depois no codigo lera nomes iguais sobre coisas diferentes.
- comando: `node research/ferramentas/oportunidades.js criar --tipo registro --titulo "o rotulo 'Motor V9' nomeia 4p=L^2+27M^2 em resultados_m2_ec_2026-05-16.md:68 e Cornacchia+ScalarMul em m2_ec_psiE.cpp:10 / m2_ec_fast.cpp:1 / m2_ec_detrended.cpp:99, e nenhum dos tres .cpp implementa 4p=L^2+27M^2" --origem "T-061"`

### oportunidade: hecke_ap.js:117-120 tem ramo morto porque divisao de BigInt trunca em vez de falhar
- tipo: defeito
- porque: `L116` faz `ap_pred = Number((L + 9n * M) / 2n)` e a divisao e entre BigInt, logo trunca, logo o resultado e sempre inteiro, logo `L117` — que testa `!Number.isInteger(Number(ap_pred))` — nunca e verdadeiro e `L119` nunca executa; o comentario de `L118` ("Try a_p = (L - 9M)/2") declara a intencao de tratar numerador impar, e essa intencao nao esta implementada, de modo que com `L + 9M` impar a `L116` devolve o valor truncado em silencio em vez de cair no ramo alternativo; o mesmo padrao aparece em `L188-L196`, que ali SIM testa a paridade antes (`ap_plus % 2n === 0n`), e portanto os dois blocos do mesmo arquivo tratam o caso impar de formas diferentes e so um deles esta correto.
- comando: `node research/ferramentas/oportunidades.js criar --tipo defeito --titulo "hecke_ap.js:117 testa Number.isInteger sobre resultado de divisao BigInt, que trunca e portanto e sempre inteiro: o ramo de L119 e morto e o numerador impar de L116 devolve valor truncado em silencio, enquanto L188-L196 do mesmo arquivo testa a paridade antes" --origem "T-061" --papel-alvo agente-cientifico`

### oportunidade: formula_4p.js nao implementa a formula 4p que nomeia
- tipo: registro
- porque: o nome do arquivo e o unico lugar onde `4p` aparece — medido com `grep -nE "4p|4 \* p|4n \* p|27M|27 \* M" formula_4p.js`, saida vazia — enquanto o corpo (`L44-L107`) calcula a soma de Jacobi `J(chi3,chi3)` em `Z[omega]` e obtem `a_p = -Tr(chi3(D)·J)`, como o proprio cabecalho do arquivo (`L1-L13`) declara; quem procurar a implementacao de `4p = L^2 + 27M^2` pelo nome do arquivo encontra outra rota algebrica, e a implementacao de `4p=L^2+27M^2` esta em `hecke_ap.js:42-55` (`decompor4p`), num arquivo cujo nome nao a anuncia; registro como `registro` e nao como `defeito` porque nada calcula errado, o custo e de navegacao, e ele ja cobrou uma vez — `T-056` §6.1 procurou o produtor pelos nomes da lista de `resultados_m2_ec_2026-05-16.md:64-68`.
- comando: `node research/ferramentas/oportunidades.js criar --tipo registro --titulo "formula_4p.js implementa soma de Jacobi em Z[omega] (L44-L107), nao 4p=L^2+27M^2; a implementacao de 4p=L^2+27M^2 esta em hecke_ap.js:42-55 (decompor4p), arquivo cujo nome nao a anuncia" --origem "T-061"`

### tarefa: medir a qual programa pertence cada numero da tabela de C-012, incluindo m2_ec_detrended.cpp, cuja escala congelada e 10^7
- objetivo: `m2_ec_detrended.cpp` e nomeado em `resultados_m2_ec_2026-05-16.md:67` como arquivo tecnico de `C-012`, mas sua escala congelada e `MAX_P = 10000000` (`L98`), enquanto as duas linhas da tabela de conclusao (`:47-48`) declaram `50.8M` e `5.7M` primos e `T-056` §2 ja casou essas duas com `m2_ec_fast.cpp` (`MAX_P=10^9`, `L131`) e `m2_ec_psiE.cpp` (`MAX_P=10^8`, `L134`); cruzar cada numero da tabela com a escala declarada de cada programa decide se sobra alguma linha para o terceiro programa ou se ele e vizinho e nao produtor.
- morte: congelar `resultados_m2_ec_2026-05-16.md` e os tres `.cpp` num bundle e cruzar cada numero das tabelas de `:8-12` e `:45-48` com a escala declarada de cada programa; morre se toda linha casar com `m2_ec_fast.cpp` ou `m2_ec_psiE.cpp` e nenhuma sobrar para `m2_ec_detrended.cpp`; morre tambem se `pi(10^7) = 664579` aparecer em alguma linha, o que tornaria o terceiro programa produtor e responderia a pergunta pelo lado oposto; morre ainda se os tres arquivos nao existirem mais no repositorio.
- porque: `T-061` mediu a escala congelada dos dois alvos e nao lhe cabia decidir a atribuicao das linhas da tabela, que pede o documento base e os tres programas no mesmo bundle com o cruzamento explicito; `T-056` §2 fechou as duas linhas que casou, a terceira atribuicao nunca foi medida, e o documento base a afirma pela lista de arquivos tecnicos de `:64-68` sem nomear numero nenhum — a mesma anatomia de `OP-151`, que e ter nome de produtor sem ter numero atribuido a ele.

## Decisão de agente-2 em 2026-08-20

- **criada** `T-084` — medir a qual programa pertence cada numero da tabela de C-012, incluindo m2_ec_detrended.cpp, cuja escala congelada e 10^7
- **recusada** 1 (compute_ap de m2_ec_detrended.cpp colapsa 5 caminhos de falha no mesmo 0 que e o a_p legitimo dos primos inertes): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (o bloco TESTE SISTEMATICO de hecke_ap.js escolhe o candidato comparando com a resposta, e a taxa que ele imprime nao mede predicao): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (o rotulo Motor V9 nomeia dois algoritmos diferentes entre o documento base de C-012 e os tres .cpp): nao selecionada pelo revisor
- **recusada** 4 (hecke_ap.js:117-120 tem ramo morto porque divisao de BigInt trunca em vez de falhar): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 5 (formula_4p.js nao implementa a formula 4p que nomeia): encaminhar por 'node research/ferramentas/oportunidades.js criar'
