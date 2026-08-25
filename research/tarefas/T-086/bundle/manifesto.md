---
id: bundle:38e605d5-b0dc-4289-a063-ed5e0a7dcbfc
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:38e605d5-b0dc-4289-a063-ed5e0a7dcbfc
assembled_at: 2026-08-25T03:14:49.552Z
tarefa_id: T-086
papel: agente-cientifico
limite_bytes: 1000000
---

# Manifesto do bundle

## Componentes

- tarefa.md
- papel.md
- instrucoes.md
- contexto.md
- prova-contexto.md
- manifesto.md
- arquivos/
- outbox/

## Outbox permitida

- resultado.md
- propostas.md
- codigo/verificacao-kummer-estendida.py
- tabelas/saida-verificacao.txt

## Fontes congeladas por copia direta

`OP-174`: o resolvedor automatico exige metadado que os `.py` de outbox nao possuem. As
copias abaixo foram conferidas na montagem; o metodo e os limites estao em
`prova-contexto.md`.

| path no bundle | sha256 |
|---|---|
| arquivos/research/tarefas/T-064/outbox/verificacao-kummer-estendida.py | e326f0f99bf7d15b1dc9a79b2d7518f84305ead8dcfc52ae261087fb81dec847 |
| arquivos/research/tarefas/T-083/outbox/enumeracao-mutantes.py | 55a17bc41f7487e5e04b70d43eed223250bffec52aeb8aa10dcd931fbb1e1c8c |
