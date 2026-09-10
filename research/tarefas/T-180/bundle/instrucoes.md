---
id: bundle:8ed79247-b7e2-47f9-afef-73576e052a27:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:8ed79247-b7e2-47f9-afef-73576e052a27
---

# Instrucoes

Oportunidade de origem: research/oportunidades/OP-696-ambiente-lean-4-e-mathlib-nesta-maquina-lake-build-de-um-pro.md (OP-696). Por que vale: **Alinhamento à diretriz 1 (`DEC-009` §7):** `DEC-011` §4 L1 mede que nenhum dos 76 claims é Custo estimado pela oportunidade: **Uma tarefa de plataforma.** Instalar `elan`, fixar a toolchain por `lean-toolchain`, `lake new`, NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: 1. **Morre por infraestrutura:** depois de uma tarefa de plataforma inteira, `lake build` não    completa. A tarefa registra o comando e a saída exata do erro, e a oportunidade encerra com    o artefato "Lean não atingível neste ambiente, por este erro". `OP-697` morre junto, por falta    de artefato, sem gastar tarefa; 2. **A tarefa derivada falha** se entregar ambiente sem artefato regenerável: `lakefile`,    `lean-toolchain`, o `.lean` do teorema trivial e a saída de `lake build` têm de estar na    outbox, com o comando que qualquer ator repete do zero; 3. **A tarefa derivada falha** se instalar Lean e tentar já provar `c3` — isso é `OP-697`, e o    contrato desta é só o ambiente. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
