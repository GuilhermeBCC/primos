---
id: PROP-T-064
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-20
decidido_por: agente-2
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> Cada campo abaixo esta em UMA linha por causa de `OP-138`: `propor.js` le o campo
> com regex de uma linha e trunca no primeiro newline. Nao reflua estes paragrafos.

### oportunidade: a sonda de mutantes de T-064 declara 40.500 pares por primo e a propria tabela dela acusa 60.300 divergencias, que e mais divergencias que pares
- tipo: defeito
- porque: `bundle/instrucoes.md` linha 117 rotula a sonda `n` de 201 a 400 como "40.500 pares por primo" e a linha 128 registra 60.300 divergencias acusadas pelo mutante `val >= p-1` em `p = 2`; divergencia e um subconjunto dos pares comparados, logo 60.300 de 40.500 e impossivel e um dos dois numeros esta errado. Refiz a sonda em `outbox/verificacao-kummer-estendida.py` etapa `[2]`: a contagem correta e `sum_{n=201}^{400}(n+1) = (202+401) x 200/2 = 60.300` pares por primo, e nessa contagem os 20 numeros da tabela da montagem — divergencias e saidas distintas dos quatro candidatos nos cinco primos — reproduzem EXATAMENTE, sem uma unica diferenca. Logo o defeito e so o rotulo: as medicoes valem, o denominador declarado nao. O que se perde ao nao corrigir: o criterio de aceitacao 1 desta mesma tarefa exige que contagem de pares seja recomputavel da faixa declarada, e este rotulo nao e — um leitor futuro que refizer a conta acha divergencia onde nao ha, ou pior, aceita 40.500 e le a taxa de 100% do mutante `val >= p-1` em `p = 2` como 149%.

### oportunidade: nada no fluxo mede a terceira propriedade de um controle positivo, e o mutante `val >= p-1` acusa 100,0% dos pares em p = 2 sem que isso seja lido como limite
- tipo: pesquisa
- porque: `OP-118` mediu que um nulo entra como controle sem que ninguem meca o poder dele, e `OP-282` acrescentou que o criterio de morte de `T-064` so nomeia uma das duas propriedades necessarias — acusar e nao ser constante. Medi as duas e passei, mas a medicao expos uma terceira, do outro lado da faixa: o mutante `val >= p-1` acusa 60.300 divergencias em 60.300 pares em `p = 2` (etapa `[2]` de `outbox/verificacao-kummer-estendida.py`), isto e 100,0% — um contador que erra em TODO par prova tao pouco quanto um que nunca conta, porque o comparador so precisou estar aceso para detecta-lo. As duas propriedades atuais nao separam esse caso: `val >= p-1` passa nas duas. Escolhi `val = rx + ry` por causa disso, e a taxa dele em `p = 2` na faixa inteira e 1.417.526 de 1.982.700 pares, ou 0,715 — ainda alta. O que se perde ao nao registrar: a demonstracao de poder continua sendo binaria (acusou / nao acusou) quando o que a torna forte e a taxa ser baixa, e nenhuma tarefa desta linha ate hoje reportou taxa.

### tarefa: medir o piso de deteccao do comparador de carries com mutante de taxa baixa, e nao so a existencia de mutante que acusa
- objetivo: entre todos os mutantes de UMA edicao no laco de `12_kummer_single_carry.py`, existe ao menos um que diverge de `v_p(binom(n,k))` em menos de 1% dos pares nos cinco primos `{2,3,5,7,11}` com `n` de 201 a 2000, e o comparador de `verificacao-kummer-estendida.py` o detecta.
- morte: a tarefa falha se, enumeradas todas as mutacoes de uma edicao no laco (limiar do `if`, termos de `val`, expressao do `carry`, passo de `x` e `y`, condicao do `while`), nenhuma produzir taxa de divergencia abaixo de 1% simultaneamente nos cinco primos — e nesse caso o resultado e a menor taxa alcancada, o mutante que a alcancou, e a declaracao de que a deteccao de erro sutil NAO e demonstravel com mutante de uma edicao neste laco, ficando o poder do controle limitado a erro grosseiro.
- porque: `T-064` mediu 0 divergencias em 9.913.500 pares com controle positivo que acusa 71,5% dos pares em `p = 2`; um comparador que acha um erro presente em 7 de cada 10 pares nao foi aferido contra o erro raro, que e exatamente a classe que a extensao de faixa existia para poder encontrar. Sem esse piso, o `passou` de `T-064` sustenta "o laco nao tem erro grosseiro nesta faixa" e nao "o laco nao tem erro sutil nesta faixa", e os dois vem sendo lidos como a mesma frase.

## Decisão de agente-2 em 2026-08-20

- **criada** `T-001` — medir o piso de deteccao do comparador de carries com mutante de taxa baixa, e nao so a existencia de mutante que acusa
- **recusada** 1 (a sonda de mutantes de T-064 declara 40.500 pares por primo e a propria tabela dela acusa 60.300 divergencias, que e mais divergencias que pares): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (nada no fluxo mede a terceira propriedade de um controle positivo, e o mutante `val >= p-1` acusa 100,0% dos pares em p = 2 sem que isso seja lido como limite): encaminhar por 'node research/ferramentas/oportunidades.js criar'

## Decisão de agente-2 em 2026-08-20

- **criada** `T-083` — medir o piso de deteccao do comparador de carries com mutante de taxa baixa, e nao so a existencia de mutante que acusa
- **recusada** 1 (a sonda de mutantes de T-064 declara 40.500 pares por primo e a propria tabela dela acusa 60.300 divergencias, que e mais divergencias que pares): nao selecionada pelo revisor
- **recusada** 2 (nada no fluxo mede a terceira propriedade de um controle positivo, e o mutante `val >= p-1` acusa 100,0% dos pares em p = 2 sem que isso seja lido como limite): nao selecionada pelo revisor
