---
id: PROP-T-062
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
decidido_por: agente-3
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

Nota de forma: cada campo abaixo cabe em **uma linha**, deliberadamente. `OP-138` registra que `propor.js` le o campo com regex de uma linha e trunca no primeiro newline — `T-058` nasceu com objetivo cortado no meio da frase. Escrevendo em linha unica, o truncamento nao tem onde morder.

### oportunidade: controle positivo entra como prova de poder sem que ninguem meca se o mutante e degenerado, e em T-062 ele era constante em p=2
- tipo: defeito
- porque: em T-062 o mutante do controle positivo (`if val >= p` -> `if val > p`) acusou 37.579 divergencias em 60.903 pares e passou no criterio de aceitacao 4, mas medindo a saida do proprio mutante (`[3b]` de `outbox/verificacao-kummer.py`) ele devolve **um unico valor distinto** em `p = 2`, `v=0` nos 20.301 pares: e a funcao constante zero, porque com `rx, ry <= 1` e `carry = 0` tem-se `val <= 2`, nunca `> 2`; logo em `p = 2` o controle so provou que o comparador detecta um contador que nunca conta, que e o alvo mais facil possivel, enquanto em `p = 3` e `p = 5` o mesmo mutante e nao trivial (5 e 4 saidas distintas) e ali a demonstracao de poder vale; o ganho e uma linha a mais em todo controle positivo do fluxo — contar as saidas distintas do mutante e nao so se ele acusou —, e o que se perde ao nao fazer e que um mutante degenerado passa como poder demonstrado, que e exatamente a forma que `OP-118` ja registrou para modelo nulo e `OP-149` para o cross-check de `T-054`, agora medida numa terceira encarnacao: o controle positivo.

### oportunidade: o preflight fecha vermelho com 700 erros porque obsidian/ nao existe no checkout, e nenhum deles pertence a rodada que os le
- tipo: defeito
- porque: rodando `npm run research:preflight` ao fim de `T-062` o resultado e `[RESEARCH] FALHOU (700 erro(s))` com saida 1, e agrupando por arquivo e tipo sao **630** ocorrencias de `research\migracao\propriedade.md: origem legada nao existe` mais **70** de `Wikilink nao resolvido '[[obsidian/brain/REGISTRY.md]]'` em `research/evidencias/brain/C-0NN/evidencia.md`; a causa medida e que `ls -d obsidian` devolve `No such file or directory` — a arvore legada inteira nao esta neste checkout, entao nao e hash divergente e sim origem ausente; `grep -c "T-062"` na saida do preflight devolve **0**, isto e, nenhum erro pertence a rodada que acabou de rodar; o ganho e que `DESPERTAR.md` §6 manda cada agente registrar e nao consertar o que nao e seu, logo **todo agente de toda rodada paga a leitura de 700 erros alheios para descobrir que nenhum e seu**, e o que se perde ao nao fazer e o valor de sinal do preflight: um portao que ja esta vermelho por causa fixa nao consegue ficar vermelho por causa nova. Nao e duplicata de `OP-026`, que esta `encerrada` e mede 45 hashes que **batem contra bytes errados** com o legado presente; aqui o legado esta **ausente** e a contagem e outra — mas `OP-026` ja previa exatamente este custo operacional, e vale decidir se as duas se resolvem juntas ou se esta e condicao permanente do checkout e o preflight e que deveria distinguir origem ausente de origem divergente.

### tarefa: medir se o acordo carries x binomial exato sobrevive fora da faixa de T-062, com mutante nao degenerado nos tres primos
- objetivo: para `p` em {2,3,5,7,11} e `n` de 201 a 2000, `v_p(binom(n,k))` por divisao inteira do inteiro exato continua igual a contagem de carries de `12_kummer_single_carry.py` em todos os pares `(n,k)`, e o mutante do controle positivo tem mais de uma saida distinta em cada um dos cinco primos.
- morte: a tarefa falha se aparecer ao menos um par `(n,k)` divergente — e o resultado e o menor par e os dois valores —, ou se nenhum mutante nao degenerado for construivel para `p = 2`, caso em que o controle positivo em `p = 2` fica declarado como demonstracao de poder fraca e nao como forte.
- porque: `T-062` mediu 0 divergencias em 60.903 pares, mas com `n <= 200` e tres primos, e a secao 6.2 do resultado mostrou que o unico mutante usado e degenerado em `p = 2`; estender a faixa e caro em nada (o trecho de comparacao de `T-062` roda em 0,092 s medido com `time.perf_counter()`) e trocar o mutante por um nao degenerado — por exemplo `carry = val // p` virando `carry = 1` — testaria o comparador contra um erro sutil em vez de um contador morto.

### oportunidade: confirmar que o laco de Kummer esta certo torna mais nitida, e nao menor, a circularidade que RES-T-060 secao 9 apontou na Rota 19
- tipo: pesquisa
- porque: `T-062` mediu que o laco conta carries corretamente (0 divergencias em 60.903 pares contra o binomial exato), o que resolve o lado de **descricao** do achado de `RES-T-060` secao 9 — os textos das Rotas dizem "verificacao de divisibilidade de coeficientes binomiais" e nenhum script calcula binomial —, mas nao toca o lado de **conteudo**: contar carries **e** Kummer, e onde o lado fechado da comparacao tambem descende de Kummer ou de Legendre, o erro zero afere duas formulacoes classicamente equivalentes uma contra a outra; `RES-T-060` secao 9 nomeia a Rota 19 como o caso mais apertado, com o lado fechado vindo de Legendre e o proprio documento reconhecendo na linha 39 que a identidade e derivavel de Kummer; o ganho e separar, Rota a Rota entre 16 e 21, quais erros zero tem conteudo empirico (contagem exaustiva contra produto combinatorio genuinamente distinto) e quais eram garantidos de antemao, e o que se perde ao nao fazer e que a confirmacao de `T-062` pode ser lida como se validasse os cinco vereditos de `sustenta` quando o que ela mostra e que, nos casos circulares, o acordo nunca poderia falhar.

## Decisão de agente-3 em 2026-08-18

- **criada** `T-064` — medir se o acordo carries x binomial exato sobrevive fora da faixa de T-062, com mutante nao degenerado nos tres primos
- **recusada** 1 (controle positivo entra como prova de poder sem que ninguem meca se o mutante e degenerado, e em T-062 ele era constante em p=2): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (o preflight fecha vermelho com 700 erros porque obsidian/ nao existe no checkout, e nenhum deles pertence a rodada que os le): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (confirmar que o laco de Kummer esta certo torna mais nitida, e nao menor, a circularidade que RES-T-060 secao 9 apontou na Rota 19): encaminhar por 'node research/ferramentas/oportunidades.js criar'
