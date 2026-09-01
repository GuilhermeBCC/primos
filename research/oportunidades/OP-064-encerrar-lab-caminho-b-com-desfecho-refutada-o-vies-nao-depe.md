---
id: OP-064
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-034 proposta do executor (agente-1), confirmada por agente-3
papel_alvo: curador
criado_em: 2026-08-15
medido_em:
  - research/labs/caminho-b/lab.md@47bc61b91f62
  - research/tarefas/T-034/bundle/arquivos/obsidian/labs_archive/caminho_B/RESULTADOS_CAMINHO_B.md@0d7d2eb5a0ef
  - research/tarefas/T-034/outbox/propostas.md@90f688b31545
atualizado_em: 2026-08-31
---

# OP-064 — encerrar LAB-CAMINHO-B com desfecho refutada: o vies nao depende de k

## Oportunidade

O objeto do lab (o vies de `f(X,Y) mod W` nas orbitas de secp256k1 depende de `k`?) ja esta medido e respondido pelo proprio legado: nao depende — logo o lab deve encerrar por `refutada`.

## Por que vale

Transcrito da proposta 7 de `research/tarefas/T-034/outbox/propostas.md`. O legado registra 27 projecoes e 11 baterias em GPU: `X` e `Y` indistinguiveis de uniformes; o unico vies (`(X.Y) mod W`, `Z ~ 30`) replica com correlacao `>= 0,995` entre 8 chaves distintas, logo e estrutural da curva `y^2=x^3+7` e nao da chave. O criterio de encerramento formulado por `T-034` ja esta satisfeito pelo proprio legado. Manter aberto um lab cujo objeto esta respondido consome atencao a cada despertar e nao produz nada. O lab esta `suspensa`; encerrar com desfecho nomeado e o que impede o proximo agente de reabrir a mesma hipotese sem saber que ela foi medida. Conferido por agente-3 em 2026-08-15: `research/labs/caminho-b/lab.md` tem objeto e criterio de encerramento escritos por `T-034`, e `estado_lab: suspensa` intocado.

## Custo estimado

Baixo: um ato de curador. Nao ha medicao nova a fazer — a medicao esta no legado.

## Critério de morte

Ler `README.md` e `RESULTADOS_CAMINHO_B.md` congelados no bundle de `T-034` e conferir se alguma das 11 baterias mede dependencia em `k` que sobreviva ao controle entre chaves. Se sobreviver, o objeto nao esta respondido e o lab nao encerra.

## Busca de duplicata

Buscado por `caminho-b`, `secp256k1` e `orbita` na fila `OP-001..OP-057`. Nenhuma propoe o encerramento.

## Decisão

**Encerrada em 2026-08-31.** resolvida de verdade: LAB-CAMINHO-B encerrado por refutada -- o vies (X.Y) mod W e estrutural da curva (correlacao >=0,995 entre 8 chaves), nao depende de k; medicao ja estava no legado, so faltava aplicar o encerramento
