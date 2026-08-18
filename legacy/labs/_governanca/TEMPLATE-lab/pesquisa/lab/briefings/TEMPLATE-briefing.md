# B-NNN. <Título do briefing>

Lab: <NOME DO LAB> (`<PREFIXO>`)
Emitido em: <AAAA-MM-DDTHH:MM:SS-03:00>
Executor: <papel/modelo autorizado>
Entregável: nota N-NNN em `pesquisa/lab/notas/`
Linhagem: L-NNN
Tentativa: não consome | 1/2 | 2/2

## Portão de precedência e retratações

- `obsidian/brain/.research/STATE.md` consultado em:
- `obsidian/brain/.research/RETRACTIONS.md` consultado em:
- `obsidian/brain/REGISTRY.md` consultado em:
- termos exatos buscados:
- claims confirmados relacionados: nenhum | C-NNN — não re-pesquisar
- claims retratados/contestados relacionados: nenhum | R-NN/C-NNN — não reutilizar
- ausências relevantes: <não encontrar precedente não prova originalidade>

Se esta declaração estiver incompleta, o executor marca `falhou (FORMAL: portão
do brain ausente)` e não executa nem consome tentativa.

## Hipótese ou pergunta testável

Se <condição>, então <efeito>, porque <mecanismo proposto>.

## Predição

Ao executar <teste>, espera-se observar <resultado mensurável>.

## Critérios pré-registrados

### Sucesso

### Fracasso

### Morte da linhagem

- abandonar se:
- máximo de tentativas:
- sinal mínimo para continuar:
- custo máximo autorizado:

## Faixas de dados

- faixas autorizadas para exploração:
- faixas que ficarão contaminadas:
- holdout/faixas limpas proibidas nesta tarefa:
- domínio de validade da afirmação e razão `ponto/fronteira` a emitir:

## Ground truth antes de qualquer resultado novo

| quantidade | entrada | esperado | tolerância | ação se falhar |
|---|---|---|---|---|
| | | | | abortar; nenhum resultado posterior é válido |

O ground truth aparece no output do mesmo programa antes das medidas novas.

## Plano de execução e orçamento

- script permanente ou scratch autorizado:
- ambiente/runtime/flags/threads:
- parâmetros e seeds exatos:
- custo estimado por família/escala:
- ordem: barato → caro
- teto computacional/tempo:
- regra de aborto sem cortar controles de rigor:

### Checkpoints obrigatórios

- gravar após cada `(família, escala, configuração, seed)` concluído;
- caminho/padrão dos checkpoints:
- gravar manifest e última linha de status antes de iniciar a próxima célula;
- se interrompido, declarar células concluídas, parciais e não iniciadas;
- nunca apagar checkpoint antes do diretor fechar a tarefa.

## Controles e red team aplicáveis

- modelos nulos e o que cada um preserva:
- null-como-real com seeds disjuntos:
- controles estatísticos: shuffle | jitter σ=0.1 | bins | N/A com justificativa
- realizações: >=20 seeds; se exigir p99 empírico, >=100 realizações
- sensibilidade de média/mediana/assimetria:
- gate de tautologia/semântica:

## Métricas e artefatos esperados

| métrica | definição | unidade | domínio | arquivo de origem |
|---|---|---|---|---|

- JSON de métricas:
- log de execução:
- manifest de checkpoints:
- comando reproduzível:

## Formato da nota esperada

A nota deve conter ground truth, parâmetros, ambiente, faixas tocadas, artefatos,
output `[VALIDACAO]`, esperado × obtido, controles, anomalias, limitações,
recomendação e `## Desfecho` para o diretor preencher.

## Achado não previsto

O executor deve responder na nota, mesmo que com `nenhum`. Um achado inesperado
não promove nem redireciona esta execução; o diretor seguinte o endereça por
escrito: acatar, registrar OP ou descartar com motivo.
