---
id: PROP-T-325
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-08
atualizado_em: 2026-12-08
decidido_por: sub-crit-v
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

### oportunidade: contar as linhas theta anteriores ao commit de theta-escala.js a partir do log da rodada
- decidido_por: sub-crit-v
- tipo: registro
- porque: `RC-T-324` achado 1(i) pede o número de nós cuja época de código não está no git; `T-325` não pôde determiná-lo porque `rodada-alvo115.log` não está no bundle. Ler `grep -n "===" rodada-alvo115.log` e cruzar com o horário do commit `84df0996` (2026-12-03 21:02) dá o número, e fecha a ressalva "identidade de código" da emenda de `C-114` quando ele for pequeno. Se não fizer, a emenda carrega a ressalva sem tamanho.

### oportunidade: gravar versão do Node e CPU no .meta.md das rodadas que alimentam certificado
- decidido_por: sub-crit-v
- tipo: registro
- porque: o `.meta.md` de `rodada-alvo115.tsv` não registra Node, CPU nem threads; (E) só foi conferida no ambiente de hoje (Node v26.7.0, i5-13420H, `T-324`/`T-325`). `RC-T-324` já registrou como oportunidade. Sem isso, a hipótese H1-b da emenda de `C-114` fica sem prova sobre a época da rodada.

### oportunidade: o tempo de parede das reexecuções densas com 10 processos em paralelo é de 6 a 8 vezes o do TSV (razões por nó impressas por `node` sobre `reexec.saida.txt` e `amostra.tsv`)
- decidido_por: sub-crit-v
- tipo: registro
- porque: os 5 nós do código denso levaram `7.4855e+6` a `7.5377e+6` ms em `reexec.saida.txt`, contra `9.43e+5` a `1.17e+6` ms no TSV; o código denso é limitado por memória ou largura de banda, não por CPU; não é defeito de certificado (0 `false`), mas muda o custo de qualquer reexecução futura do caminho denso em paralelo. Reexecutar esse caminho com menos processos ou sozinho mede o fator (hipótese, não medida aqui).

## Decisão de sub-crit-v em 2026-12-08

- **recusada** 1 (contar as linhas theta anteriores ao commit de theta-escala.js a partir do log da rodada): recusada por '--aceitar nenhuma'
- **recusada** 2 (gravar versão do Node e CPU no .meta.md das rodadas que alimentam certificado): recusada por '--aceitar nenhuma'
- **recusada** 3 (o tempo de parede das reexecuções densas com 10 processos em paralelo é de 6 a 8 vezes o do TSV (razões por nó impressas por `node` sobre `reexec.saida.txt` e `amostra.tsv`)): recusada por '--aceitar nenhuma'
