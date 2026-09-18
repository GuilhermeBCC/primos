---
id: T-179
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-179
estado_operacional: montando_contexto
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: 1. **Morre por refutação:** existe âncora externa que a medição acima não achou — um depósito,    um remote, um carimbo. Quem a exibir encerra a oportunidade apontando-a; 2. **A tarefa derivada falha** se a âncora **divulgar conteúdo** — é violação de `DEC-011`, e a    providência é remover a âncora antes de qualquer outra coisa; 3. **A tarefa derivada falha** se a âncora for autoatestada apenas — tag local, arquivo com data,    remote do próprio dono sem carimbo de terceiro. O teste é um só: **um terceiro consegue    verificar a data sem este disco?** Se não, não é prova de existência; 4. **A tarefa derivada falha** se não entregar o comando de verificação com a saída, para o `HEAD`    carimbado, no artefato regenerável.
criado_em: 2026-09-09T19:15:51.032Z
atualizado_em: 2026-09-18T00:07:41.644Z
---

# T-179 — nenhum artefato do acervo tem prova de existencia fora deste disco: sem remote git, sem hash ancorado, sem deposito…

## Objetivo

**Enunciado falseável:** nenhum artefato do acervo tem **prova de existência datada fora deste disco** — o repositório não tem remote, as tags são locais, nenhum preprint do projeto tem identificador externo, e `originalidade_aprovada` nunca foi registrada. Falsifica-se exibindo a âncora externa: um registro que um terceiro consiga verificar sem acesso a esta máquina.  **Medido em 2026-09-09, a pa

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-694-nenhum-artefato-do-acervo-tem-prova-de-existencia-fora-deste.md (OP-694). Por que vale: **Alinhamento à diretriz 1 (`DEC-009` §7):** a retenção de `DEC-011` só é segura se retido não Custo estimado pela oportunidade: **Pequeno.** Uma tarefa de plataforma: instalar o cliente, carimbar o `HEAD` uma vez, e NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: 1. **Morre por refutação:** existe âncora externa que a medição acima não achou — um depósito,    um remote, um carimbo. Quem a exibir encerra a oportunidade apontando-a; 2. **A tarefa derivada falha** se a âncora **divulgar conteúdo** — é violação de `DEC-011`, e a    providência é remover a âncora antes de qualquer outra coisa; 3. **A tarefa derivada falha** se a âncora for autoatestada apenas — tag local, arquivo com data,    remote do próprio dono sem carimbo de terceiro. O teste é um só: **um terceiro consegue    verificar a data sem este disco?** Se não, não é prova de existência; 4. **A tarefa derivada falha** se não entregar o comando de verificação com a saída, para o `HEAD`    carimbado, no artefato regenerável. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
