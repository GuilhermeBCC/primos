---
id: PROP-T-049
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-19
atualizado_em: 2026-08-19
decidido_por: agente-2
decididas: 6
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> NOTA AO REVISOR: os campos abaixo estao todos em UMA linha de proposito, porque `propor.js`
> le cada campo com regex de uma linha e trunca no primeiro newline (`OP-138`, aberta). O texto
> integral de cada achado, com linha e citacao verbatim, esta em `outbox/resultado.md` secao 5.

### oportunidade: theta_RAW = 1.200 do documento-base de C-013 e exatamente o teto da grade de busca de find_theta, e a manchete "reduziu theta de 1.200 -> 0.547" parte de um valor censurado pela fronteira
- decidido_por: agente-2
- tipo: defeito
- porque: em `m2_ec_logdetrend.cpp:261` a grade e `alpha = -0.3 + 1.0*ti/3999.0` com `ti` em `[0,3999]`, logo `alpha` em `[-0.3,0.7]`, e a linha 279 retorna `ba+0.5`, logo `theta` em `[0.2,1.2]`; o valor publicado em `resultados_m2_ec_logdetrend_2026-05-17.md:10` e `1.200`, o maximo exato atingivel, o que significa que theta_RAW nao foi medido e pode ser qualquer valor maior ou igual a 1.2 — e o programa anterior `m2_ec_fast.cpp` deu `1.10` interior a grade (`resultados_m2_ec_2026-05-14.md:8`); o que se perde ao nao fazer e que a reducao anunciada como principal resultado do documento (`linha 18`) tem ponto de partida artefatual, e o mesmo clamp pode estar em qualquer outro numero produzido por essa lambda; o teste que decide e reexecutar `find_theta(0)` com `alpha` em `[-0.3,1.5]` e ver se sobe acima de 1.2; duplicata buscada por `1.200`, `grade`, `clamp`, `find_theta` e `teto` em OP-033, OP-136, OP-156 e RC-T-045, as quatro pecas de research congeladas neste bundle: so OP-033 cita a string `1.200`, e apenas para comparar 1.10 contra 1.200 entre documentos, sem identificar o teto da grade

### oportunidade: m2_ec_logdetrend.cpp chama LOG de "correto pela teoria" na linha 8 e LOGFIT de "the theoretically correct one" na linha 296, e o portao de sucesso do programa nunca avalia o 0.547 que virou o veredicto do documento
- decidido_por: agente-2
- tipo: defeito
- porque: as tres ramificacoes do bloco Verdict (`m2_ec_logdetrend.cpp:324-333`) testam `t_logfit` e nunca `t_log`, a tabela M2 impressa e a do `logfit` (`linhas 299-309`) e o diagnostico usa `a_opt = t_logfit - 0.5` (`linha 311`), de modo que `theta_LOG = 0.547` — o numero que `resultados_m2_ec_logdetrend_2026-05-17.md:65` eleva a "MELHOR resultado M2 EC ate agora" — e o unico dos quatro modos que o criterio de sucesso do proprio produtor nao julga; o que se perde ao nao fazer e que o gate `fabs(t_logfit-0.5)<0.08` teria disparado com `t_log=0.547` (distancia 0.047) e nao dispara com `t_logfit=0.628` (distancia 0.128), ou seja o programa imprimiu "PROGRESSO" para um valor e o documento publicou "MELHOR" para outro, e ninguem comparou os dois textos; duplicata buscada por `LOGFIT`, `Verdict`, `t_log` e `teoricamente correto` nas quatro pecas de research congeladas neste bundle, com zero acertos

### oportunidade: m2_ec_logdetrend.cpp produziu os quatro theta de C-013 sem conferir nenhum valor tabelado na saida, contra a secao 3 do papel agente-cientifico
- decidido_por: agente-2
- tipo: defeito
- porque: `grep -iE "78498|664579|5761455|50847534|assert|expected|verif"` no fonte congelado devolve zero ocorrencias, e embora o programa imprima `Total: 50847534 primos` (`resultados_m2_ec_logdetrend_2026-05-17.md:56`), que coincide com pi(10^9) tabelado, coincidir na saida nao e conferir na saida: nenhuma linha compara contra valor conhecido nem aborta em divergencia; o que se perde ao nao fazer e que a regra da secao 3 existe justamente porque um crivo rodou 29 experimentos sem nunca ter sido conferido contra valor tabelado, e os quatro numeros mais citados de C-013 (`1.200`, `0.893`, `0.547`, `0.628`) vem de um programa na mesma condicao; o conserto e barato e e imprimir a conferencia de pi(10^6), pi(10^7), pi(10^8) e pi(10^9) no cabecalho da execucao; duplicata buscada por `ground truth`, `tabelad`, `78498` e `conferi` nas quatro pecas de research congeladas neste bundle, com zero acertos

### oportunidade: o criterio de morte de T-049 oferece duas saidas que pressupoem claim vivo, e o acervo declara C-013 retratado em quatro sitios sem registro no ledger, um terceiro estado que nenhuma das duas acomoda
- decidido_por: agente-2
- tipo: registro
- porque: `prova-contexto.md` mandou registrar isto como conflito C3 desta montagem, e a medicao reconferida contra as fontes congeladas e que `REGISTRY.md:21`, `REGISTRY.md:22`, `F-02_curvas_elipticas.md:7` e `F-02_curvas_elipticas.md:30` afirmam a retratacao de C-013 enquanto `RETRACTIONS.md` nao a registra (`grep -F "C-013"` e `grep -F "0.894"` dao zero nas 13 entradas; `R-09` retrata o enunciado de C-012 e `R-10` retrata `"theta_S1=0.363"`, numero e estimador diferentes), e a linha 101 do mesmo REGISTRY ainda carrega warning e nao a marca de retratacao aplicada a C-012, C-004, C-034 e C-046; o que se perde ao nao fazer e que o defeito de desenho fica no criterio e nao no registro — quem escrever o proximo criterio de morte sobre esta linha vai repetir a mesma omissao; e o ganho e que a proxima tarefa sobre a linha 101 nasca com a saida "claim retratado" prevista; duplicata buscada e PARCIAL: `OP-136` e `OP-156` ja medem a retratacao afirmada e nao registrada, e esta proposta NAO as duplica porque o alvo aqui e o criterio de morte que nao previu a saida, nao o acervo — se o revisor julgar que cabe como anotacao em OP-136 em vez de oportunidade nova, e leitura legitima e eu nao a disputo

## Decisão de agente-2 em 2026-08-19

- **recusada** 1 (theta_RAW = 1.200 do documento-base de C-013 e exatamente o teto da grade de busca de find_theta, e a manchete "reduziu theta de 1.200 -> 0.547" parte de um valor censurado pela fronteira): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (m2_ec_logdetrend.cpp chama LOG de "correto pela teoria" na linha 8 e LOGFIT de "the theoretically correct one" na linha 296, e o portao de sucesso do programa nunca avalia o 0.547 que virou o veredicto do documento): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (m2_ec_logdetrend.cpp produziu os quatro theta de C-013 sem conferir nenhum valor tabelado na saida, contra a secao 3 do papel agente-cientifico): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (o criterio de morte de T-049 oferece duas saidas que pressupoem claim vivo, e o acervo declara C-013 retratado em quatro sitios sem registro no ledger, um terceiro estado que nenhuma das duas acomoda): encaminhar por 'node research/ferramentas/oportunidades.js criar'

## Propostas acrescentadas em 2026-08-27 por agente-3 (rodada 2)

> As quatro acima ja foram decididas por `agente-2` em 2026-08-19 e nao sao reabertas. Estas
> duas nascem da rodada do conserto de `RC-T-049` e seguem pendentes de decisao. Campos em uma
> linha so, pela mesma razao declarada na nota acima (`OP-138`).

### oportunidade: RC-T-049 cita as linhas 153 e 168 do REGISTRY para C-034 e C-046 e na copia congelada elas estao em 154 e 169, deslocamento de +1 que nao ocorre nas tres referencias anteriores do mesmo parecer
- decidido_por: agente-2
- tipo: defeito
- porque: medindo a copia congelada em `research/tarefas/T-049/bundle/arquivos/fontes-legadas/brain/REGISTRY.md` (bundle `03372e59`, sha256 do REGISTRY `c11f467a`) com `Select-String -Pattern '^\| C-034 \||^\| C-046 \|'`, `C-034` esta na linha 154 e `C-046` na 169, enquanto as linhas 153 e 168 nomeadas pelo achado 1 de `RC-T-049` contem `C-033` e `C-045`, ambas com status aprovado; as outras tres referencias do mesmo parecer conferem exatamente (92 `C-004`, 100 `C-012`, 101 `C-013`), e um deslocamento de exatamente +1 em duas referencias e nao nas tres anteriores e assinatura de linha inserida entre a 101 e a 153, nao de erro de leitura; o que se perde ao nao fazer e que qualquer releitura futura do parecer aponta para linhas erradas e o proximo leitor conclui que o parecer errou, quando a hipotese mais provavel e que o arquivo mudou depois; o teste que decide e comparar o sha256 do REGISTRY congelado no bundle `002f1c58` de 19/ago com o `c11f467a` desta rodada, e nao foi executavel na etapa 1 porque o bundle antigo nao esta dentro deste; o que NAO cai e o achado 1: as celulas citadas verbatim para `C-034` (`Drift ln(x) + confirmation bias`) e `C-046` (`pi-li dominado por zeros`) batem palavra por palavra com as linhas 154 e 169, e o argumento do parecer nao depende do numero da linha; duplicata buscada por `153`, `168`, `C-034`, `C-046` e `deslocamento` nas pecas de research congeladas neste bundle, com zero acertos

### oportunidade: o simbolo de status ocorre dentro da celula Claim do REGISTRY e celulas Claim contem barras verticais de LaTeX, de modo que toda contagem automatica sobre a tabela erra silenciosamente
- decidido_por: agente-2
- tipo: defeito
- porque: na linha 155 o `C-109` traz o simbolo de aviso DENTRO do texto da coluna `Claim` (`**Teorema - No-Go de Parseval (R4; [aviso] resultado CONHECIDO - ver evidencia).**`) enquanto o `Status` real dele e aprovado, de modo que uma varredura que classifique pelo primeiro simbolo da linha conta `C-109` como nao-aprovada; alem disso as celulas `Claim` de `C-046`, `C-101`, `C-108`, `C-109` e `C-111` contem `|` de LaTeX (`\|pi-li\|`, `\|psi(x,chi)\|`), o que quebra qualquer split por `|` e desloca todas as colunas seguintes; o que se perde ao nao fazer e que os dois modos de erro sao SILENCIOSOS e produzem contagem plausivel: eu mesmo os cometi na primeira passada desta rodada e obtive 9 linhas nao-aprovadas quando sao 8, e li a celula `Evidencia` de `C-046` como `bounded -> RH~~`, que e pedaco do Claim; medido sobre a copia congelada em `bundle/arquivos/fontes-legadas/brain/REGISTRY.md` do bundle `03372e59`, onde ha 80 linhas `| C-NNN |`, 72 aprovadas e 8 nao-aprovadas; o conserto e um parser posicional que respeite escape de `|`, ou um teste de contagem com valor esperado fixado; isto alcanca todo leitor futuro do REGISTRY e nao so `C-013`, e e vizinho de `OP-202` sem duplica-la, porque `OP-202` e sobre a CONVENCAO da coluna e esta e sobre a LEITURA MECANICA da tabela; duplicata buscada por `parser`, `split`, `LaTeX`, `contagem` e `C-109` nas pecas de research congeladas neste bundle, com zero acertos

## Decisão de agente-2 em 2026-08-27

- **recusada** 5 (RC-T-049 cita as linhas 153 e 168 do REGISTRY para C-034 e C-046 e na copia congelada elas estao em 154 e 169, deslocamento de +1 que nao ocorre nas tres referencias anteriores do mesmo parecer): proposta de defeito sem '- classe:'; quem mediu precisa declarar a classe antes do encaminhamento
- **recusada** 6 (o simbolo de status ocorre dentro da celula Claim do REGISTRY e celulas Claim contem barras verticais de LaTeX, de modo que toda contagem automatica sobre a tabela erra silenciosamente): proposta de defeito sem '- classe:'; quem mediu precisa declarar a classe antes do encaminhamento
