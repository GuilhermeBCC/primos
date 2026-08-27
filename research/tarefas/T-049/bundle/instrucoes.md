---
id: bundle:03372e59-3dea-4876-b135-890c979d3efe:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:03372e59-3dea-4876-b135-890c979d3efe
---

# Instrucoes

Oportunidade de origem: research/oportunidades/OP-057-linha-101-do-registry-cita-como-evidencia-o-achado-que-inval.md (OP-057). Por que vale: **É a metade de `OP-033` que sobreviveu**, e ninguém a separou até agora. Custo estimado pela oportunidade: **Baixo em execução; a decisão é científica.** Três saídas, e a escolha entre elas não é de NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Ler a base de `C-013` e responder: o achado *"Drift residual é logarítmico"* **substitui** `0.894` ou **convive** com ele?  Se a base tratar `0.894` (detrend linear) e `θ_LOG = 0.547` como duas medições legítimas de objetos diferentes, esta oportunidade morre — a célula de Evidência estaria apenas incompleta, não contraditória, e isso é `menor`.  Se a base classificar o detrend linear como **insuficiente** e apresentar `θ_LOG` como a correção, então a linha 101 declara um valor que a sua própria evidência aposenta, e o defeito é real. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Reescopo vigente

Esta rodada nao repete as nove medicoes da entrega e nao decide a convencao da coluna
`Evidencia`. O evento 000010 reescopou a tarefa para o menor conserto de `RC-T-049`:

1. partir da copia congelada de `RES-T-049`;
2. no penultimo paragrafo da secao 4, separar medicao de interpretacao;
3. declarar as duas leituras possiveis da coluna `Evidencia`;
4. exibir que as quatro linhas nao-aprovadas `C-004`, `C-012`, `C-034` e `C-046` praticam a
   leitura em que a coluna justifica o status, nao necessariamente o valor;
5. registrar que decidir qual convencao vale e medicao ainda nao feita;
6. preservar o veredito "substitui" e as nove medicoes verbatim, que o parecer declara terem
   sobrevivido.

Os achados menores de `RC-T-049` podem ser corrigidos no mesmo arquivo: distinguir `0.893`
medido de `0.894` publicado e retirar ou justificar o rigor `R2` sem lastro no front matter.
Nenhuma edicao em `legacy/`, nenhuma reexecucao e nenhuma promocao de claim.

### Saida e aceite

- obrigatorio: `outbox/resultado.md`, alterado apenas nos pontos nomeados;
- opcional: `outbox/propostas.md`;
- a entrega cita o diff textual e declara explicitamente que nenhum numero foi remedido;
- o executor nao resolve o parecer: apos a reentrega, outro ator confere o conserto e roda
  `revisao-critica.js resolver` se o achado tiver de fato caido.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
