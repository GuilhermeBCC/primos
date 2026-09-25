---
id: RES-T-200
tipo_documento: operacao.entrega
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-200
ator: codex-ator-b
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# RES-T-200 — identidade nas saídas laterais e quórum no terminal de mérito

## Pré-registro anterior ao ensaio da cópia corrigida

**Hipótese:** se a guarda exigir identidade para `bloqueada` e `cancelada` antes da exclusão de separação, e incluir `falhou` na guarda de quórum, então transições sem ator e o fechamento pelo juiz de mérito serão recusados, enquanto o bloqueio por ator impedido continuará disponível.

**Predição:** a cópia original aceita as duas saídas sem ator e o `falhou` pelo mesmo juiz; a cópia corrigida devolve `ATOR_OBRIGATORIO` para as saídas, `QUORUM_INSUFICIENTE` para o juiz e mantém o bloqueio com ator.

**Sucesso:** essas quatro sondas, em cópias de tarefa de raiz temporária, produzem os códigos previstos; nenhuma aresta de `NEXT` muda. **Morte:** qualquer condição do `criterio_de_morte` da tarefa, incluindo regressão dos controles OP-081 e OP-714 ou falha nova em `npm test` frente ao controle. **Rigor pretendido:** R2 para o comportamento da guarda em fixture isolada; não é prova da instalação futura, que exige quórum de nível 3.

**Fontes e exclusões:** o bundle `bundle:284ec6db-81b3-45f9-9a55-8fd648a04cd2` congelou `tarefas.js`, `operacao.test.js`, catraca e OP-721/OP-639. A prova de contexto registra as dependências de runtime omitidas por teto. A execução dos comandos npm usará essas dependências no repositório como ambiente de teste, sem interpretá-las como nova fonte documental.

## Execução e resultado

Pendente de medição.
