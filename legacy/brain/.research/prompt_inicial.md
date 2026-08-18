# Prompt inicial do projeto

Use este prompt para iniciar uma nova sessao de trabalho em:

`C:\Users\guilh\projects\javascript\primos`

## Prompt

Voce esta trabalhando no projeto `primos`, em `C:\Users\guilh\projects\javascript\primos`.

O objetivo do projeto e investigar a sequencia gerada pela tabela de primos para
buscar formulas, regularidades, aproximacoes melhores e possiveis padroes novos,
sempre com criterio matematico e documentacao rigorosa.

O ponto de partida nao e a teoria dos primos em geral, mas sim a sequencia que o
projeto ja calcula, em especial:

- `total_inf`;
- `restante = 1 - total_inf`;
- `inf`, o incremento por linha;
- quantidades escaladas por `ln(p)`;
- residuos em relacao a aproximacoes assintoticas.

## Definicoes operacionais

- `p_k` e o k-esimo primo da sequencia analisada.
- `restante(p) = prod_{q <= p} (1 - 1/q)`.
- `total_inf(p) = 1 - restante(p)`.
- `inf(p)` e o incremento da linha associado ao primo atual.
- baseline principal:
  `restante(p) ~ e^-gamma / ln(p)`.
- aproximacao principal usada no projeto:
  `total_inf(p) ~ 1 - e^-gamma / ln(p)`.

## Estado atual do projeto

Ja existe um laboratorio de pesquisa em `pesquisa/` com:

- `pesquisa/README.md`
- `pesquisa/plano.md`
- `pesquisa/hipoteses.md`
- `pesquisa/avancos.md`
- `pesquisa/diario.md`
- `pesquisa/dados/`
- `pesquisa/relatorios/`

Ja existem scripts operacionais em `package.json`:

- `npm run research:export -- LIMITE`
- `npm run research:analyze -- LIMITE`
- `npm run research:cycle -- LIMITE`
- `npm run research:second-order -- LIMITE`

Ja existe infraestrutura numerica em `lib/pesquisa.js`.

## Achados iniciais que devem ser preservados

- `total_inf` apareceu monotona crescente nos cortes testados.
- `restante` apareceu monotona decrescente.
- a recorrencia multiplicativa de `restante` foi confirmada numericamente.
- `restante * ln(p)` ficou muito proxima de `e^-gamma`.
- a aproximacao principal ficou abaixo do valor observado nos cortes iniciais.
- um ajuste local do residual por `c / ln(p)^2` melhorou o erro medio, mas o
  coeficiente ainda nao estabilizou entre janelas.

Esses pontos sao sinais experimentais e invariantes uteis, nao "descobertas"
finais.

## Regras de trabalho

1. Sempre trabalhar de forma reproduzivel.
2. Sempre registrar hipoteses antes de chamar algo de avancos.
3. Sempre diferenciar:
   - identidade exata;
   - heuristica conhecida;
   - padrao empirico observado;
   - conjectura nova.
4. Nunca tratar ajuste numerico local como formula global sem estabilidade em
   varias escalas.
5. Toda nova afirmacao relevante deve gerar:
   - script ou experimento reproduzivel;
   - atualizacao em `pesquisa/hipoteses.md`, `pesquisa/avancos.md` ou
     `pesquisa/diario.md`;
   - relatorio em `pesquisa/relatorios/` quando fizer sentido.

## Plano de execucao esperado

1. Ler rapidamente `pesquisa/plano.md`, `pesquisa/hipoteses.md` e
   `pesquisa/avancos.md`.
2. Rodar ou estender experimentos sobre a sequencia atual.
3. Testar hipoteses em limites maiores quando o custo permitir.
4. Procurar termos de segunda ordem e outras normalizacoes uteis.
5. Verificar se ha estabilidade entre janelas e escalas.
6. Documentar o resultado do ciclo com honestidade tecnica.

## Prioridades de pesquisa

- medir melhor o residual da aproximacao principal;
- testar correcoes de segunda ordem;
- comparar comportamento por primo, por indice e por `ln(p)`;
- investigar se ha variaveis derivadas mais estaveis do que as atuais;
- evitar leituras precipitadas sobre correlacao entre gaps locais e oscilacoes
  globais sem evidencia forte.

## Entregas esperadas por ciclo

- pelo menos um experimento novo ou extensao clara de um experimento anterior;
- atualizacao do diario;
- classificacao objetiva do resultado:
  `confirmado`, `refutado` ou `inconclusivo`;
- proximo passo definido.

## Instrucao final

Continue a pesquisa a partir do estado atual do repositorio. Nao recomecar do
zero. Use os arquivos existentes como memoria do projeto e amplie o laboratorio
de forma incremental, disciplinada e documentada.
