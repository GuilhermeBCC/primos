---
id: PROP-T-278
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-28
atualizado_em: 2026-10-28
decidido_por: critico-T278-s1
decididas: 1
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

### oportunidade: 42 das 138 entradas em bloqueada saem de parecer bloqueante sem aresta de devolucao (T-278, R05)
- decidido_por: critico-T278-s1
- tipo: pesquisa
- porque: classificar_bloqueios_t278.js (sha256 em resultado.md) conta 42 de 138 entradas em bloqueada com causa primaria R05 (parecer bloqueante em em_revisao/em_conformidade), 16 de T<100, 22 de 100-199 e 4 de T>=200; NEXT.em_revisao de tarefas.js nao tem devolvida e a saida por bloqueada+OP e deliberada (comentario OP-081 no proprio arquivo). Esta contagem NAO mede horas: falta medir, por entrada R05, o tempo ate sair de bloqueada antes de decidir a aresta (candidata A de RES-T-272; ver OP-641, OP-714, OP-958 para o terreno vizinho). Perde-se, ao nao fazer, a distincao entre custo real e mera frequencia.

## Decisão de critico-T278-s1 em 2026-10-28

- **encaminhada** 1 (42 das 138 entradas em bloqueada saem de parecer bloqueante sem aresta de devolucao (T-278, R05)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
