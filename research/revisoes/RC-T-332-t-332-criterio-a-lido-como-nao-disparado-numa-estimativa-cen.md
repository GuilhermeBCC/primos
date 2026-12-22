---
id: RC-T-332
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-332
ator: sub-wf1221-16
severidade: maior
estado: resolvida
origem: revisao de merito de T-332 (resultado_entregue por sub-wf1221-15)
criado_em: 2026-12-21T17:27:42-03:00
atualizado_em: 2026-12-21T17:32:55-03:00
---

# RC-T-332 — T-332: criterio (a) lido como nao disparado numa estimativa central que nao foi fixada antes; modelo de custo difere da configuracao rodada

## Contrato e execução

Prometido: medir o criterio de morte (a) (projecao acima de 400 h, por contagem de nos e custo medido por no), e rodar a arvore (b, c). Medido: contagem sem theta em tres margens DELTA (`c500-contar.js`), custo por no em 108 nos amostrados, piloto de 1500 s com 17421 nos. Regenerei as tres saidas baratas e as tres bateram byte a byte com as guardadas (`node c500-projetar.js`, `c500-razao-piloto.js`, `c500-piloto-analise.js`, cada uma com `diff` contra `outbox/tabelas/`; `c500-contar.js` DELTA 0 leva 6 s e a primeira linha de contagem repete 10204197 em `contar-delta0.saida.txt`). (b) e (c) nao foram medidos, e a entrega diz isso. A lacuna esta na leitura de (a), abaixo.

## Achados

1. **maior. (a) e declarado "nao disparou" numa "estimativa central" (DELTA 0 a 0,5, razao 1,34) que o texto nao fixou antes de medir.** A propria entrega admite (resultado.md §0) que as constantes e a margem nao foram pre-registradas, e (§6) que a faixa inteira vai de 129 h a 723 h, cruzando 400 h, e que "o que decide o lado e a margem DELTA, que nao foi medida". Com a regra do contrato (projecao de contagem + custo medido) o valor depende de DELTA e da razao, ambos escolhidos depois de ver os numeros. A leitura que cabe e "(a) indeterminado entre 115 h e 723 h". Menor conserto: reescrever o veredito de (a) como indeterminado e tirar "estimativa central", ou fixar DELTA e razao com justificativa anterior ao numero.
2. **maior. O modelo de custo nao e o da configuracao rodada, e a diferenca nao esta dita.** `c500-projetar.js` cobra 40000 ms por no que ramifica (32795 nos em DELTA 0, cerca de 33,1 h de relogio em 11 workers, `node -e` de n x 40 / 11 / 3600, de 115,2 h) como "theta que roda ITMAX sem fechar". O piloto usa EST0 41,77 / EST1 0,0925, e os nos "grande" ramificam sem tentar theta: 4 a 5 ms em `piloto-analise.saida.txt` (a=70, faixas 300 e 350). Entao um terco da projecao de DELTA 0 (e 52 h em DELTA 0,5) cobra um custo que a configuracao do piloto nao paga, enquanto a arvore real com esse filtro pode ter outros filhos. A projecao e do desenho "theta em todo no", o piloto e do desenho "filtro EST"; a razao 1,34 de piloto sobre amostra mistura os dois. Menor conserto: declarar de qual desenho a projecao e e recalcular a parte "ramifica" com 5 ms (ou medir a arvore sob o filtro).
3. **maior. A razao do piloto cobre so a=70 e a=71, e a massa do custo esta em a=68.** Em `razao-piloto.saida.txt` as 8 celulas sao de a=70 e 71; a celula dominante (a=68, 200 a 249, 1639021 nos) e as de a=68/69 nao foram tocadas pelo piloto (a propria entrega diz no §7.4). Aplicar 1,34 a toda a populacao e extrapolacao, e a razao por celula varia de 1,12 a 1,90 sem tendencia declarada. Menor conserto: declarar o intervalo 1,12 a 1,90 como extrapolacao em a=68, nao como "central".
4. **menor. "o piloto reencontra as contagens previstas" (§1) e generoso:** no nivel a=71 a enumeracao preve dsatur 96 e o piloto da 58 (`contar-delta0.saida.txt` contra `piloto-analise.saida.txt`), um erro de 40 % no filtro dsatur usado em toda a contagem (0,45|S|, tirado de 3 pontos). A direcao e conservadora (menos nos dsatur do que se previa deixa mais nos no theta), mas a frase "bate" nao se sustenta nesse componente. Menor conserto: citar 58 contra 96.
5. **menor. Constante EST0 = 41,77 (§3, "de cabeca, nao registrado"):** a reta pelos pontos 240 e 360 da tabela da §3 da 41,76 (63,9695 - 0,092528 x 240). Nao muda nada, mas e numero sem comando; a regra do repositorio pede o comando.
6. **menor (pergunta 10). A exclusao de `rodada-alvo115.tsv` e das saidas de C1000.9 (`prova-contexto.md`, Exclusoes) tira a unica fonte que calibraria a razao projecao/real do theta por tamanho em escala real.** Nao a considero bloqueante: e outra instancia (n = 1000), e o 2,6 do relatorio foi usado como linha. Mas o 2,6 e razao global de uma rodada, nao por celula.

## Explicação rival

A explicacao mais barata para "(a) nao disparou" e que a escolha de DELTA e razao empurrou o numero para baixo de 400 h: com DELTA 1 e razao 1,90, ou DELTA 0,5 e razao 2,6, a mesma maquinaria da acima de 400 h. Nao foi excluida; o achado 1 e a consequencia. A explicacao rival para "100 % dos 108 nos amostrados sairam" (nenhum `falhou`) e que a amostra so tira nos que a enumeracao ja previu como theta bem abaixo do limiar (λ medio ate 72, tamanho ate 349); a fronteira onde o theta falha (320 a 350 vertices) esta na populacao "ramifica", que nao foi amostrada. Isto limita a leitura de "nenhum falhou" a nos de tamanho moderado; a entrega ja escreve "entre os nos em que o theta foi tentado nesse trecho".

## O que não caiu

Sobreviveu: (i) a regeneracao byte a byte das tres saidas derivadas e a contagem de 10204197 nos; (ii) a conclusao de que a projecao fica em 129 h ou mais em todas as 12 celulas, portanto acima das 72 h de (b), o que faz de (b) o criterio provavel de morte e nao de (a); (iii) a recusa de afirmar teto novo (o teto continua 73), de promover claim ou de afirmar originalidade; (iv) a declaracao do defeito de fila (OP-1098) e a errata de embrulho com os digests antes e depois; (v) "inconclusivo" como estado final, que cabe nos dados. Nao ha bloqueante: a entrega nao afirma o que nao mediu, e a lacuna esta no tom da leitura de (a), nao em numero errado.

## Oportunidades

OP-1098 (defeito, fila em largura do driver) foi criada ao confirmar a proposta do executor; esta revisao nao acrescenta outra. Os achados 2 e 3 sao conserto de escopo da propria entrega, nao oportunidade.
