---
id: bundle:96501c02-de6b-4f03-bb74-4d48d0f0b74a:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:96501c02-de6b-4f03-bb74-4d48d0f0b74a
---

# Instrucoes

Proposta pelo executor de T-053, confirmada por agente-3. Motivo declarado: T-053 mediu que 220 dos 256 fechamentos sao identidade formal no sentido exato de R-13 e que 29 dos 36 restantes tem forma fechada em (p,u^2) predizendo 4 de 4 primos cegos, sobrando 7 para os quais nao ha forma fechada nenhuma; sao o unico residuo da familia pre-registrada, e a base com u de expoente impar e a extensao natural seguinte, que esta tarefa nao podia inventar depois de ver residuo. CRITERIO DE MORTE: falha se toda uma das 7 couber exatamente numa base com potencia impar de u, ajustada em 16 primos e predizendo 4 primos cegos enumerados depois do ajuste, porque entao sao forma fechada em Z[p,u] como as outras 29 e o residuo desta linha e zero; falha tambem se, estendida a base ate grau total 6 em (p,u), nenhuma das 7 for predita corretamente em nenhum primo cego, porque ai o que falhou foi o metodo de ajuste e nao ha achado sobre as orbitas. NAO promover claim e nao escrever em obsidian/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Escopo

Um objetivo unico: decidir, contra o criterio de morte pre-registrado acima, se as 7 orbitas
`102, 103, 224, 479, 491, 517, 547` admitem forma fechada exata numa base de monomios
`p^i u^j` que inclua `j` IMPAR, onde `u` e o membro impar de `p = u^2 + v^2` normalizado por
`u = 1 mod 4`. Nada fora disso.

### Entradas

- `arquivos/research/evidencias/dados/TO-7-orbitas-residuais.md` — a tabela 7 x 20 de `T_O`.
  E o unico dado de entrada. Os 16 primos de ajuste e os 4 cegos estao nomeados la, e os
  cegos foram enumerados ANTES desta montagem e DEPOIS da hipotese de T-053: nao os
  reescolha, nao os reordene, nao ajuste com eles;
- `arquivos/research/tarefas/T-075/outbox/` — resultado, codigo e saida congelados de T-075
  (concluida). Traz a parametrizacao `u_C = 2u_T^2 - p`, as formas fechadas das 29 orbitas
  irmas e o invariante `rho`. E precedente e ferramenta, nao gabarito;
- `arquivos/research/oportunidades/OP-419...md` e `OP-372...md` — achados ABERTOS contra o
  dado desta tarefa. Leia os dois antes de ajustar qualquer coisa. OP-419 mede uma identidade
  exata na propria tabela de entrada; se ela se sustentar sob a sua verificacao, ela muda
  quantos casos de teste independentes a tarefa realmente tem, e isso tem de aparecer no seu
  resultado. Nao a assuma verdadeira: recompute-a.

### Saidas

Obrigatoria: `outbox/resultado.md`. Opcionais tipadas: `outbox/codigo/*.js`, `*.py`, `*.cpp`,
`*.sh`; `outbox/tabelas/*.txt`, `*.csv`, `*.tsv`, `*.json`; `outbox/propostas.md`.

### Criterios de aceitacao

1. **Ground truth antes de resultado** (§3 do papel). O programa confere, no proprio output,
   as 7 colunas `T_61..T_113` da tabela de entrada contra os valores que `verifica.js` de
   T-075 carrega embutidos, e as formas fechadas das 29 orbitas de T-075 contra os valores
   congelados em `saida_verificacao.txt`. Falhou qualquer conferencia, nenhum numero daquele
   programa vale;
2. **Contagem de graus de liberdade, explicita e antes do ajuste.** Declare, para cada base
   tentada, quantos termos ela tem contra os 16 pontos de ajuste. Base com numero de termos
   maior ou igual a 16 ajusta 16 pontos exatamente por construcao e o ajuste nao mede nada;
   se voce usar uma base assim, diga isso na mesma linha em que reporta o ajuste. A base ate
   grau total 6 em (p,u) que o criterio de morte nomeia tem 28 monomios: conte antes;
3. **Modelo nulo obrigatorio** (§0.4 e §4 do papel). O ajuste tem parametros livres, entao
   `predisse os 4 cegos` so significa alguma coisa contra um nulo. Meça o MESMO procedimento,
   com a MESMA base e os MESMOS 16 pontos de ajuste, em pelo menos um nulo — por exemplo
   permutar os valores de `T_O` entre os 20 primos, ou substituir a coluna por inteiros de
   mesma ordem de grandeza — e reporte quantos dos 4 cegos o nulo acerta. Nulo que tambem
   acerta 4 de 4 invalida a leitura do ajuste, e isso e resultado, nao falha;
4. **Aritmetica exata.** Todo veredito de `cabe na base` e igualdade exata em inteiros, nao
   residuo pequeno. Se usar ponto flutuante em qualquer etapa, prove a igualdade em inteiros
   depois. Reporte qualquer valor que saia de `Number.isSafeInteger`;
5. **Todo numero cita a fonte** (§6 do papel): script que o gera e a quantidade exata que
   representa;
6. Nao promover claim, nao escrever em `legacy/` nem em `obsidian/`, nao editar nada fora da
   `outbox/`.

### Portao de precedencia — o que a montagem olhou (§0.2)

Busca por termo e constante exatos, nao por tema:

- `C-074` — claim **CONFIRMADO** no REGISTRY: formula fechada `c4(P_p)` polinomial em
  `(p, u)` por Somas de Jacobi. Toca a mesma parametrizacao, e por isso entra no bundle pela
  entidade-nucleo. **Nao cobre esta tarefa**: T-075 ja mediu que as orbitas irmas nao reduzem
  a `c4(P_p)`, e o objeto aqui e `T_O` das 7 residuais;
- `R-13` — retratacao **CONFIRMADA**: a relacao exata anterior era identidade formal em
  `Z[p]`, sem conteudo aritmetico. O objetivo desta tarefa invoca esse mesmo sentido de
  identidade formal como discriminador, nao como enunciado a ressuscitar. A linha nao esta
  morta por R-13, mas **R-13 e o modo de falha mais provavel deste resultado**: se a base
  ajustada reproduzir `T_O` por identidade em `Z[p]` sem depender de `u` de fato, o achado e
  vazio. Teste isso explicitamente;
- as 7 orbitas `102, 103, 224, 479, 491, 517, 547` e a pergunta da base com `u` impar **nao
  aparecem** em nenhum claim, tarefa concluida ou linhagem. Ausencia de precedente nao prova
  originalidade, e isto fica registrado como o que e: eu olhei.

### O que ficou de fora, e por que nao bloqueia

A tabela de Exclusoes deste manifesto e integral. O ponto que mais pesa: o
`outbox/resultado.md` de **T-053**, que e a origem do enunciado desta tarefa, nao pode ser
congelado porque T-053 esta em `em_conformidade` e o portao `artefatoOutboxConcluida` de
`montar-contexto.js` so aceita outbox de tarefa `concluida` (mesmo defeito ja registrado em
OP-448). Ele nao e critico: o enunciado, a base de monomios e os 20 primos estao em
`tarefa.md` e no dado de entrada, e as formas fechadas das 29 estao no resultado de T-075,
que esta no bundle. Se, executando, voce concluir que faltou justamente ali, **devolva ou
bloqueie** (§9 do papel) em vez de reabrir o repositorio.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
