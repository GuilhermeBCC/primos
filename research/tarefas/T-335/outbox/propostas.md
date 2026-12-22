---
id: PROP-T-335
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-21
atualizado_em: 2026-12-21
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

### tarefa: onde o estimador de dois estagios deixa de passar, e quanto custa enumerar o nivel 1 de C500.9
- objetivo: medir em G(120;0,9, semente 20261221, aRaiz 33) o gate com TETO em {100, 150, 200, 300, 500}, RU e semente pre-registrados, para achar a profundidade minima de unidade em que o exato 22983 cai no IC95 com erro <= 10 por cento; e medir o custo (ms de processaNo e CPU somada sobre parede) do estagio 1 exato do nivel 1 de C500.9 (53192 nos) sem replicas.
- morte: o estagio 1 exato do nivel 1 de C500.9 custa mais de 24 h de parede em 11 workers pela soma dos ms medidos em um subconjunto aleatorio de 500 nos do nivel 1; ou o gate reprova em todo TETO testado abaixo de 500.
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-CLIQUE-MAXIMO-ESPACOS
- porque: T-335 mostrou que o estimador passa com unidades fundas (TETO 500, erro -0,0013) e reprova com unidades nas raizes (TETO 100, erro -0,9221); C500.9 so enumera o nivel 0 com TETO 500 (53192 filhos no nivel 1), entao saber se o nivel 1 e enumeravel decide se o estimador de dois estagios tem alguma chance em C500.9 ou se so a rodada em profundidade com retomada (OP-1098) mede o relogio.

## Registro

Achado desta tarefa que cabe numa oportunidade ja existente e nao cria outra: a medicao do relogio de C500.9 por estimador continua sem rota que passe o gate; a linha pertence a OP-1098 (rodada em profundidade com retomada por TSV). Nao proponho oportunidade nova.
