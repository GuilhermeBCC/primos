# B-002. O que realmente prediz a oscilacao: lacunas ou erro de contagem?

Emitido em: 2026-07-25
Executor: Sonnet
Entregavel: nota `N-002-oscilacao-e-erro-de-contagem.md` em `pesquisa/lab/notas/`

Autorizacao: este briefing consome o slot de exploracao liberado pelo dono do
projeto em 2026-07-25 (excecao pontual ao Artigo 6.1 — ver `estado.md`). E a
primeira exploracao da linha H4 e a unica autorizada ate haver 2 confirmacoes
concluidas.

## Pergunta aberta

Defina a oscilacao normalizada

```
O(p) = restante(p) * ln(p) - e^-gamma          (restante(p) = 1 - total_inf(p))
```

`avancos.md` registra que a correlacao simples entre lacunas locais e essa
oscilacao ficou "muito proxima de zero". O levantamento L-004 (`direcoes.md`)
concluiu que o mecanismo que a literatura documenta para essa oscilacao NAO e
geometria local de lacunas, e sim a mesma flutuacao do erro de contagem de
primos (corrida de Chebyshev, Diamond & Pintz / Lamzouri / Rubinstein-Sarnak).

Explore, sem hipotese fixa, qual preditor local de fato carrega `O(p)`.
Compare em pe de igualdade, no MESMO conjunto de pontos, ao menos tres
familias de preditores candidatos:

1. **Erro de contagem** (candidato de L-004):
   `E(p) = pi(p) - li(p)`, onde `pi(p)` e o indice do primo (a contagem exata,
   disponivel de graca na propria sequencia) e `li` e a integral logaritmica.
   Registre explicitamente qual convencao usou (`li(x)` com valor principal de
   Cauchy, ou `Li(x) = li(x) - li(2)`) e uma verificacao de sanidade da sua
   implementacao. Teste tambem a versao normalizada a la Chebyshev,
   `E*(p) = E(p) * ln(p) / sqrt(p)`.
2. **Lacunas, desenho antigo** (o que `avancos.md` ja mediu como ~0): a lacuna
   bruta `gap(p)` e `gap(p)/ln(p)`, correlacionadas ponto a ponto com `O(p)`.
   Reproduza para ter o baseline no mesmo conjunto de pontos, nao so a memoria
   de um relatorio antigo.
3. **Lacunas, desenho agregado** (o refinamento de D-003, cuja premissa
   bibliografica caiu em L-004 mas que continua barato de testar): o desvio
   local `d(p) = gap(p) - ln(p)`, agregado ate cada corte como excesso de
   curtas (`d < 0`) menos excesso de longas (`d > 0`). Este briefing existe em
   parte para decidir empiricamente se L-004 esta certo ao rebaixar esse
   desenho — se as lacunas agregadas explicarem `O(p)` melhor que o erro de
   contagem, isso e um achado, nao um erro.

Perguntas de forma, mais informativas que um unico coeficiente:

- a relacao entre `O(p)` e o melhor preditor e aproximadamente linear? Qual
  fracao da variacao de `O(p)` ela explica, por janela?
- o preditor vencedor continua vencendo quando as janelas crescem, ou o
  ganho e transiente?
- sobra estrutura no residuo depois de remover o melhor preditor? Ela e
  monotona, oscilante, ou parece ruido?

## Faixas de dados autorizadas

**Somente ate `10^6`** (sugestao de cortes: `10^5`, `2*10^5`, `5*10^5`,
`10^6`). Essa faixa ja esta contaminada por B-001, entao explorar nela nao
custa nada de novo.

**PROIBIDO tocar em `10^6..10^7` nesta exploracao.** Essa e a unica faixa
limpa que o laboratorio ainda tem, e a escassez de faixa limpa foi a causa
tecnica direta da morte de P-001 e P-002. Ela fica reservada para a
confirmacao que sair daqui. Se voce sentir que precisa dela para responder
alguma coisa, NAO use: registre na nota que precisou e por que.

## Orcamento da exploracao

- 1 sessao de executor;
- scripts descartaveis apenas em `pesquisa/lab/scratch/`; nenhum script
  permanente em `scripts/` (isso e fase de confirmacao, nao de exploracao);
- `research:nulos` pode ser usado em modo exploratorio (nulos sao
  regeneraveis com outra seed na confirmacao, nao contaminam);
- opcional: `research:oraculo` ate `10^6` para registrar o erro de ponto
  flutuante da faixa. Util porque o Artigo 4 vai exigir sinal >= 1000x esse
  erro se algo daqui for promovido.

## Formato da nota esperada

Siga `TEMPLATE-nota.md`. Alem do padrao, esta nota precisa de tres coisas
especificas, porque as duas propostas anteriores do lab morreram por falta
delas:

1. **Tamanhos de efeito comparaveis, lado a lado**, para os tres preditores
   no mesmo conjunto de pontos — nao apenas "o candidato funcionou".
2. **Estimativa de alavanca futura, sem tocar na faixa limpa**: com base
   apenas no ajuste em `<= 10^6`, extrapole e declare quanto o preditor
   vencedor deveria separar-se dos rivais em `10^6..10^7`. Se essa separacao
   prevista for pequena, diga isso com todas as letras — e exatamente o
   defeito que o revisor adversarial matou duas vezes (P-001, P-002), e e
   muito melhor descobrir agora do que depois de uma confirmacao cara.
3. **Recomendacao explicita**: descartar / explorar mais / propor — e, se
   "propor", qual pergunta exata a proposta deveria pre-registrar.

Separe com clareza o que parece estrutura do que parece transiente. Declare
todas as faixas tocadas. Nao promova nada: promocao nao e papel do executor.
