---
id: PROP-T-242
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-12
atualizado_em: 2026-10-12
decidido_por: critico-T242-s1
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: guardas de superficie (T-242) fora de validar.js e norma ainda diz "nao ha guarda de codigo"
- decidido_por: critico-T242-s1
- tipo: defeito
- classe: nao-classificada
- porque: `guardas-superficie.js` entra no preflight por `package.json` (`research:preflight`), porque `validar.js` e `catraca-normativa.js` sao nivel 3 (`ARQUIVOS_N3`) e T-242 nao os altera; `npm run research:validate` e `node research/ferramentas/validar.js` NAO rodam as tres guardas. Ligar `conferirSuperficies(projectRoot, issues)` dentro de `validateResearch` e uma linha, mas exige o quorum de nivel 3 e decisao do dono. Alem disso `FONTES-E-ESCRITA.md` secoes 7 item 6, 8 item 4 e 9 item 5 continuam dizendo "nao ha guarda de codigo" depois da instalacao (norma de nivel 1/2, edicao do integrador pelo rito de DEC-010), e a tabela de comandos de `AGENTS.md` secao 3 (nivel 3) nao lista `npm run research:superficies`. Se nada disso for feito, a norma descreve um estado que o codigo ja superou.

### oportunidade: campos tarefa_id e ator do sidecar fontes-tNNN nao estao na norma
- decidido_por: critico-T242-s1
- tipo: defeito
- classe: nao-classificada
- porque: `FONTES-E-ESCRITA.md` secao 8 item 6 pede "a tarefa de origem" sem nomear o campo; a guarda de T-242 le `tarefa_id` e `ator` porque e o que os 50 sidecars de T-231 em `fontes-t225/` gravam (precedente, nao norma). Sem nomear os campos na norma, outro autor de sidecar pode usar `origem` livre e a guarda reprova por falta de campo (falha fechada, mas confusa). Custo: uma frase na secao 8 item 6.

### oportunidade: guardas de sidecar e de pino nao detectam falsificacao de historico
- decidido_por: critico-T242-s1
- tipo: pesquisa
- classe: nao-classificada
- porque: a guarda (a) aceita um pino com papel `dono` e origem `dono` gravado por qualquer agente; a guarda (b) confia no `ator` declarado no sidecar. Fechar isso exigiria assinatura fora da arvore (por exemplo, pino do bloco do dono guardado fora do alcance de escrita dos agentes) ou conferencia contra git por commit; ambas sao desenho de plataforma com custo proprio e ficam fora desta tarefa.

## Decisão de critico-T242-s1 em 2026-10-13

- **encaminhada** 1 (guardas de superficie (T-242) fora de validar.js e norma ainda diz "nao ha guarda de codigo"): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 2 (campos tarefa_id e ator do sidecar fontes-tNNN nao estao na norma): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **encaminhada** 3 (guardas de sidecar e de pino nao detectam falsificacao de historico): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa --classe nao-classificada'
