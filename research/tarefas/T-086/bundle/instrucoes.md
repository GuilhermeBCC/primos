---
id: bundle:38e605d5-b0dc-4289-a063-ed5e0a7dcbfc:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:38e605d5-b0dc-4289-a063-ed5e0a7dcbfc
---

# Instrucoes

Proposta pelo executor de T-083, confirmada por agente-3. Motivo declarado: T-064 secao 7.2 declarou que o poder do comparador estava demonstrado contra erro grosseiro (taxa 0,715 em p=2) e nao contra erro raro, e propos T-083 para medir o piso. T-083 mediu: nenhum mutante de uma edicao fica abaixo de 0,01 nos CINCO primos, e o piso simultaneo e 0,696592. Mas a mesma enumeracao mediu, nos 31 subconjuntos de primos, que o maior subconjunto que admite mutante de uma edicao com 0 < taxa < 0,01 e {7, 11}, realizado por `carry = val // (p - 1)`, e que NENHUM subconjunto contendo p=2 admite algum (0 de 16). Ou seja: a metade inalcancavel do criterio de T-083 e 'nos cinco primos', nao 'uma edicao' — e o poder contra erro raro E demonstravel, so que em p=7 e p=11. Esta tarefa converte essa medicao em controle positivo real dentro do comparador, que e onde ela vale. O que se perde ao nao fazer: T-064 continua sustentando 'o laco nao tem erro grosseiro nesta faixa' quando ha um controle de taxa baixa disponivel e medido, e a limitacao registrada em 7.2 fica maior do que o necessario. CRITERIO DE MORTE: a tarefa falha se, rodado o comparador de `verificacao-kummer-estendida.py` com `carry = val // (p - 1)` no lugar do mutante atual, a taxa medida em p=7 ou p=11 nao ficar no intervalo aberto (0, 0,01), ou se o comparador nao acusar divergencia alguma em algum dos dois primos, ou se as contagens absolutas diferirem das 13.320 e 3.690 divergencias em 1.982.700 pares que T-083 mediu; nesse caso o resultado e a taxa obtida, a contagem, e a declaracao de que o controle de taxa baixa nao reproduz fora do programa de T-083. NAO promover claim e nao escrever em obsidian/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Leitura conservadora das fontes

- `T-064` esta concluida. Seu comparador e o instrumento a modificar e seu resultado delimita
  o baseline: 9.913.500 pares e zero divergencias no laco original.
- `T-083` esta bloqueada e `RC-T-083` permanece aberto com severidade maior. Nao use
  `T-083/outbox/resultado.md` como autoridade: ele afirma "demonstrado" e "demonstravel"
  sobre o mesmo objeto. As unicas medicoes herdadas aqui sao as que o parecer reproduziu
  executando `enumeracao-mutantes.py`: 13.320 / 1.982.700 em `p=7` e 3.690 / 1.982.700 em
  `p=11` para `carry = val // (p - 1)`.
- O objetivo desta tarefa e fechar essa lacuna no comparador real. Nao reinterpretar o
  resultado bloqueado de `T-083`, nao remedir o catalogo dos 66 mutantes e nao promover claim.

### Execucao minima

1. Copiar o comparador congelado de `T-064` para
   `outbox/codigo/verificacao-kummer-estendida.py`, preservando o baseline.
2. Acrescentar o controle `carry = val // (p - 1)` somente para `p=7` e `p=11`, na faixa
   `n=201..2000` e todos os `k`, sem alterar a implementacao original conferida.
3. Rodar o comparador modificado e salvar stdout integral em
   `outbox/tabelas/saida-verificacao.txt`.
4. Em `outbox/resultado.md`, separar contagem absoluta, denominador e taxa por primo; nomear
   o script e o comando que produziram cada numero; aplicar o criterio de morte literalmente.
5. Registrar limitacoes e propostas em `outbox/propostas.md`; proposta vazia e valida, mas a
   decisao posterior precisa conseguir distinguir vazio de omissao.

### Criterios de aceitacao

- o laco original continua com zero divergencias no dominio executado;
- o controle acusa exatamente 13.320 de 1.982.700 pares em `p=7` e 3.690 de 1.982.700 em
  `p=11`, ou a tarefa declara falha pelo criterio de morte com os valores realmente medidos;
- as duas taxas ficam estritamente entre zero e 0,01, ou a falha e registrada;
- codigo, comando e stdout ficam dentro da allowlist; nenhuma escrita ocorre em `legacy/`;
- a conclusao se limita ao poder medido do comparador nesses dois primos e nessa faixa.

### Portao de precedencia

Executado da raiz: `rg -n -i "carry = val // \\(p - 1\\)|controle positivo|erro raro|verificacao-kummer-estendida" legacy/brain/REGISTRY.md legacy/brain/.research/RETRACTIONS.md`.
Resultado: zero ocorrencias. Ausencia nesses dois ledgers nao prova originalidade; apenas nao
foi encontrado claim ou retratacao com essas grafias exatas.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
