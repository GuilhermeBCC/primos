---
id: OP-229
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-073
papel_alvo: revisor-critico
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-229 — o gargalo por estado era impresso no corpo das 7 projecoes de 12 a 19/ago e nunca foi achado em nenhuma: 0 ocorrencias de 'criada' na secao Achados das sete, contra a linha do gargalo presente nas sete

## Oportunidade

O gargalo por estado nunca esteve invisivel na projecao — estava ausente dos ACHADOS — e a
diferenca entre estar impresso no corpo e ser achado nao esta escrita em protocolo nenhum.

## Por que vale

Medido em T-073 e reproduzido no parecer RC-T-073 por dois comandos:

    grep -h "gargalo" research/projecoes/retrospectiva-2026-08-1*.md
    for f in research/projecoes/retrospectiva-2026-08-1*.md; do sed -n '/^## Achados/,$p' "$f" | grep -c "criada"; done

O primeiro devolve a linha `- gargalo: **criada** com <N>h somadas em <M> passagens` nas
SETE projecoes de 12 a 19/ago, em serie crescente de 193,5h/34 ate 1353,2h/68. O segundo
devolve **0 nas sete**. O gargalo era impresso todo dia e nunca foi achado nenhum dia.

OP-224 e RES-T-047 secao 2.2 sao exatas sobre o achado, mas podem ser lidas como se o
gargalo estivesse invisivel na projecao, e ele nunca esteve. Registrar a distincao evita
que a proxima leitura dessas duas fontes superestime o defeito: o que so o achado tem —
`severidade`, `dono`, o eco em `main()`, e ser o material que `emitir()` converte em
oportunidade — e o que faz corpo de projecao nao virar fila. Isso nao esta dito em
`melhoria-continua.md` nem em `pulso-da-pesquisa.md`. O que se perde ao nao fazer: prosa de
projecao continua sendo confundida com sinal acionavel, e a proxima tarefa mede o defeito
errado.

## Custo estimado

Baixo. Um paragrafo em `melhoria-continua.md` secao 4 dizendo o que `## Achados` carrega
que o corpo nao carrega. Nao exige mudanca de codigo.

## Critério de morte

Se, depois do registro, `melhoria-continua.md` ainda nao disser o que um item de
`## Achados` carrega que uma linha do corpo da projecao nao carrega, a tarefa derivada
falhou.

## Busca de duplicata

Buscado por termo exato `gargalo`, `corpo da projecao` e `achado` em
`research/oportunidades/`. OP-224 mede o portao de 72h nunca cruzado e OP-055/OP-223 medem
a atribuicao de causa da espera acumulada; nenhuma das tres mede a diferenca entre corpo e
achado. Nao encontrada duplicata. Relacionada, aberta no mesmo parecer: OP-230.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-073` criou o achado `gargalo-por-estado`, que nomeia o estado mesmo sem tarefas vivas acima de 72 h; tarefa concluída no evento `000010`.**
