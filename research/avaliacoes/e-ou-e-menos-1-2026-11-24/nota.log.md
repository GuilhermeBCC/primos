---
id: research.historico.avaliacoes-e-ou-e-menos-1-2026-11-24-nota
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/avaliacoes/e-ou-e-menos-1-2026-11-24/nota.md
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# Histórico — nota.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-24 | arquiteto | pedido do Guilherme em chat, 2026-11-24: criar pasta para a questao | criacao | a pergunta do Guilherme sobre usar e ou e-1 e a identidade da soma de zeta(s)-1 viviam so no chat; sem registro com numeros regeneraveis, a hipotese e o teste em aberto se perderiam | de32e953ac36 |
| 2 | 2026-11-24 | arquiteto | parecer de subagente revisor, 2026-11-24 | correcao | o revisor adversarial (Sonnet) achou: posicao do agente atribuida ao Guilherme, 'quinto digito' ambiguo, divergencia afirmada sem prova, origem da pergunta sem marcador e ausencia de prova escrita como fato sem busca; os cinco foram corrigidos | 9d0454f601f8 |
| 3 | 2026-11-24 | arquiteto | pedido do Guilherme em chat, 2026-11-24: seguir com o que ficou aberto | extensao | as duas perguntas abertas do par. 7 foram executadas a pedido do Guilherme: contagem de simbolos em 25 formulas (e ganha no agregado, e-1 so nas de incremento) e busca de literatura, que deu nome ao padrao (Goldbach-Euler, especie E+ de conjuntos nao vazios, expm1) | 7d50ab105d95 |
| 4 | 2026-11-24 | arquiteto | parecer de subagente revisor, 2026-11-24 | correcao | o revisor mostrou: 'todas as formulas com exp(x)-1' era falso (Bell empata), 'toda formula com exp(-x)' era falso (sigmoide empata), Mertens B estava longa, o nome Goldbach-Euler para a forma zeta nao esta na fonte, ballots nao estao no verbete, a busca nao tinha motor, denominador e controle positivo, e o par. 10 generalizava alem da amostra; os pontos foram corrigidos | 28c675217d4b |
| 5 | 2026-11-24 | arquiteto | pedido do Guilherme em chat, 2026-11-24: explorar o ln com e-1 | extensao | o Guilherme pediu para explorar o ln com c=e-1; o par. 11 separa os dois candidatos (log na base c, que so reescala o ln, e log1p, que e o inverso de E) e mostra que log1p soma as potencias nao vazias de cada primo na zeta | 9276012c2fe5 |
| 6 | 2026-11-24 | arquiteto | parecer de subagente revisor, 2026-11-24 | correcao | o revisor apontou: a igualdade de log1p com ln nos primos valia so em x=10^7 e foi generalizada sem dar a razao; o limite 1/ln c vinha do TNP e nao dos tres pontos; a tabela da zeta era controle e nao prova. Os tres pontos foram reescritos | 3e64b4f7b05d |
| 7 | 2026-11-24 | arquiteto | pedido do Guilherme em chat, 2026-11-24: resolver o que ficou em aberto | extensao | o Guilherme pediu para resolver a pergunta aberta do par. 11d; o par. 12 mostra que 1/(p^s-1) e 1/(m-1) sao o mesmo atomo em duas fatoracoes (primos com produto, nao potencias perfeitas com potencia) e que a segunda linha e o mecanismo da prova de Zeilberger, lida por inteiro | be877c8e8017 |
| 8 | 2026-11-24 | arquiteto | parecer de subagente revisor, 2026-11-24 | correcao | o revisor apontou: a coluna zeta truncava em 5e6 e nao em 2e6, sem declarar; o produto sobre primos foi chamado de soma; a falta 1/R nao dizia de onde vinha; a prova de Zeilberger soma em outra ordem e nao passa por zeta(s)-1; e o passo 'pelo par. 4' nao dizia que la ha prova propria. Os cinco pontos foram corrigidos | 1e47b9a06f1a |
| 9 | 2026-11-25 | arquiteto | pedido do Guilherme em chat, 2026-11-25: responder a pergunta do par. 12d | extensao | o Guilherme pediu a resposta da pergunta do par. 12d; o par. 13 mostra que log1p e a troca de peso 1 para 1/k no atomo, que os dois jeitos viram a mesma dilatacao no expoente com pesos e bases diferentes, e que as inversas de Mobius ja sao conhecidas (Froberg 1968; OEIS A335590 para s=2) | 9b0045df5337 |
| 10 | 2026-11-25 | arquiteto | parecer de subagente revisor, 2026-11-25 | correcao | o revisor achou: erro de sinal na relacao de R(2) com OEIS A335590 (era subtrair, nao somar; conferido com script); 'nao existe log1p' era falso no agregado e so vale termo a termo; a explicacao do s=2 ignorava a cauda de P e a tabela omitia ln zeta(2); 'k ate 60' era k*s<=70; identidades estavam rotuladas como juizo; a formula de Mobius e creditada tambem a Glaisher 1891 | 59bc594369da |
| 11 | 2026-11-25 | arquiteto | gancho numeros-sem-fonte, 2026-11-25 | correcao | os valores das caudas em s=2 vinham so da conta do revisor; foram refeitos por script proprio (observada 1.0930e-7 em P(2), nao 1.094) e a origem do 1891 ganhou marcador de relato | 5ff950517a6f |
| 12 | 2026-11-25 | arquiteto | gancho numeros-sem-fonte, 2026-11-25 | correcao | o marcador de relato do 1891 estava em outra linha e o gancho de numeros nao o via; foi posto na mesma linha | 729d957e4ed7 |
