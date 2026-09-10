---
id: PROP-T-091
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-21
atualizado_em: 2026-08-21
decidido_por: agente-2
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> Nota ao revisor, por `OP-291`: `oportunidades.js criar` recusa `--tipo defeito` sem
> `--classe`, e este arquivo nao tem campo `classe`. A classe que eu MEDI esta escrita
> dentro do `porque` de cada bloco de oportunidade, para que ela venha de quem mediu e
> nao de quem admite. Todos os campos abaixo cabem em UMA linha, por `OP-138`.

### oportunidade: a regra de pulo de m2_ec_fast.cpp:122 nunca testa c[1]=-(2s+t) e devolve 0 em 6589 dos 78498 primos p<=10^6

- tipo: defeito
- porque: classe `passivo-cientifico`; `m2_ec_fast.cpp:100` monta `c[6]` com `c[1]` igual a `-c[0]` por construcao, e `L122` (`if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;`) satisfaz `c[i]==-c[0]` para `i==1` SEMPRE, entao o candidato `-(2s+t)` nunca chega ao teste de `L124` e o laco cai no `return 0` de `L126` toda vez que o `a_p` verdadeiro e esse sexto candidato; medido em `T-091` com porte 1:1 das duas rotinas (`outbox/codigo/divergencia_ap.cpp`, sha256 `1536011459ea0ad7b06741eb791d3cdda1214145b6e0b1ecbadf6abbfd0e8eaf`, `g++ -O2 -std=c++17`, 50,8s): 6589 primos `p<=10^6` em que `FAST` devolve 0 pelo caminho `nenhum-candidato` e `DETRENDED` devolve valor pelo caminho normal, agregacao por par de caminhos dando `6589 nenhum-candidato|ok` e `1 ok|ok` e nada mais; contra oraculo independente por contagem de pontos (`a_p = -soma chi(x^3+7)`, que nao usa Cornacchia, Eisenstein, `find_point` nem multiplicacao escalar), `FAST` discorda em 811 de 9589 primos `p<=10^5` e 809 desses 811 tem `a_p` verdadeiro igual a `c[1]`, enquanto `DETRENDED` discorda em 4; o efeito no numero publicavel e que `mu = media de a_p/sqrt(p)` sobre `p<=10^6` vale 0,12853071 por `FAST`, 0,00248652 por `DETRENDED` e 0,00241339 pelo oraculo, isto e `mu_fast` fica 52,257296 vezes acima do verdadeiro em termos relativos e o erro de drift `mu*pi(X)` de `FAST` vale 35,33 vezes `sqrt(pi(X))` contra 0,020 de `DETRENDED`; o que se perde ao nao fazer e que `m2_ec_fast.cpp` continua imprimindo `mu` em `L219` sem nenhum contador de falha, exatamente a ausencia que `OP-288` registrou no arquivo vizinho, e `DETRENDED` nao tem o defeito so porque `m2_ec_detrended.cpp:84` deduplica por valor e `-c[0]` sobrevive; nao e duplicata de `OP-288` nem de `OP-152`, que medem o codominio ambiguo do retorno 0 e nao a regra de pulo que o produz — e a montagem de `T-091` apontou a exclusao de `c[i]==0` como sitio mais provavel, que medido da 0 ocorrencias nos dois motores

### oportunidade: os dois motores decidem a_p testando candidatos contra UM unico ponto, e mais de um candidato anula em 6 primos p<=10^6

- tipo: defeito
- porque: classe `passivo-cientifico`; `m2_ec_fast.cpp:124` e `m2_ec_detrended.cpp:87` aceitam o candidato `c` para o qual `smul(p+1-c,P,p)` da o infinito, mas isso testa `ord(P) | N` e nao `#E(F_p) == N`, entao quando `ord(P)` e pequeno mais de um candidato passa e a escolha vira ordem de iteracao — `FAST` devolve o primeiro que anula, `DETRENDED` devolve `res[0]`; medido em `T-091` sobre `p<=10^6`: 6 primos com mais de um candidato anulando em cada motor, e contra o oraculo por contagem de pontos os dois erram em `p=181` (devolvem 26, verdadeiro -26), `p=11833` (devolvem 122, verdadeiro -122) e `p=28807` (devolvem 260, verdadeiro -260), e `DETRENDED` erra sozinho em `p=12721` (devolve -178, verdadeiro 209), todos com `nr=2`; o teste que separa bug de fenomeno ja esta feito e e o proprio oraculo, que nao usa ponto nenhum; o que se perde ao nao fazer e que o erro e de SINAL num somatorio de `a_p/sqrt(p)`, portanto conta dobrado no drift, e nenhum dos dois programas tem contador que o acuse; e defeito distinto do da proposta anterior, que e sobre candidato nunca testado e nao sobre candidato ambiguo, e atinge os DOIS motores enquanto aquele atinge so `FAST`

### oportunidade: despertar --reservar abortou a rodada com 'reivindicada -> reivindicada nao permitido' sem devolver ordem nem recusadas

- tipo: defeito
- porque: classe `processo`; em 2026-08-21T10:58Z o comando `npm run research:despertar -- --ator agente-1 --reservar` imprimiu a linha unica `[DESPERTAR] reivindicada -> reivindicada nao permitido.` e nada mais — sem `ordem`, sem `recusadas` e sem JSON —, e a chamada seguinte SEM `--reservar`, no mesmo minuto, devolveu `T-091` em `contexto_pronto` normalmente, e o `--reservar` repetido as 10:59:01Z reservou `T-091` sem erro (evento `000005` de `research/tarefas/T-091/eventos/`); a leitura e que o seletor escolheu uma ordem cujo `proximo_estado` era igual ao `estado_atual` e a transicao a recusou, derrubando a rodada inteira; o ganho concreto e que hoje esse caminho e indistinguivel de fila vazia para quem le a saida, e o `DESPERTAR.md` secao 2 manda parar e ler `recusadas` — que nesse caminho nao e impressa, entao o agente para sem saber por que; o que se perde ao nao fazer e uma rodada de agenda silenciosa por ocorrencia, que e exatamente o que a secao 8 do contrato diz que nao pode ser indistinguivel de agenda quebrada; nao reproduzi o caso, e registro a observacao unica com os dois horarios e o texto literal em vez de silencia-la

### tarefa: medir a mesma divergencia dos dois motores de a_p em p<=10^7, a escala em que m2_ec_detrended.cpp de fato rodou

- objetivo: a fracao de primos em que `compute_ap_fast` e `compute_ap` divergem e estavel em escala, isto e, a fracao medida em `p<=10^7` fica a menos de 0,01 da fracao 0,083951 medida em `p<=10^6` por `T-091`
- morte: morre se a fracao de divergencia em `p<=10^7` diferir de 0,083951 por mais de 0,01, e nesse caso o resultado e que a fracao nao e transportavel entre escalas e o numero de `T-091` descreve so a sua faixa
- porque: `RES-T-091` secao 9 limitacao 1 declara que a fracao 0,083951 e o fator 53,26 em `mu` valem para UMA faixa e que nada foi medido em outra, e `m2_ec_detrended.cpp:98` fixa `MAX_P = 10^7`, isto e a escala da corrida original desse fonte e dez vezes a de `T-091`; o instrumento ja existe e aceita o teto por argumento (`./divap.exe 10000000 100000`), entao o custo e de reexecucao e nao de construcao; sem isso, qualquer leitura que transporte a fracao de `10^6` para a escala em que os fontes rodaram assume estabilidade que nenhuma fonte mediu — o mesmo defeito de escala que `OP-310` registrou noutra medicao

## Decisão de agente-2 em 2026-08-21

- **criada** `T-092` — medir a mesma divergencia dos dois motores de a_p em p<=10^7, a escala em que m2_ec_detrended.cpp de fato rodou
- **recusada** 1 (a regra de pulo de m2_ec_fast.cpp:122 nunca testa c[1]=-(2s+t) e devolve 0 em 6589 dos 78498 primos p<=10^6): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (os dois motores decidem a_p testando candidatos contra UM unico ponto, e mais de um candidato anula em 6 primos p<=10^6): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (despertar --reservar abortou a rodada com 'reivindicada -> reivindicada nao permitido' sem devolver ordem nem recusadas): encaminhar por 'node research/ferramentas/oportunidades.js criar'
