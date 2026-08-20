---
id: bundle:71124d19-633b-4887-96f2-f47017b04071
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:71124d19-633b-4887-96f2-f47017b04071
assembled_at: 2026-08-20T19:44:14.080Z
tarefa_id: T-083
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
- enumeracao-mutantes.py
- propostas.md (opcional)

## Fontes congeladas por copia direta (fora do digest automatico)

`OP-174`: o resolvedor exige `id:` em front matter, que `.py` e `.txt` nao tem. Digests
conferidos na montagem; detalhe e metodo em `prova-contexto.md`.

| path no bundle | sha256 |
|---|---|
| arquivos/research/tarefas/T-064/outbox/verificacao-kummer-estendida.py | e326f0f99bf7d15b1dc9a79b2d7518f84305ead8dcfc52ae261087fb81dec847 |
| arquivos/montagem/sonda-mutantes.py | 03f20311076207e65649ced1a2f49b9f28d8c788cd41e3423cb9ddf64e08a456 |
| arquivos/montagem/sonda-saida.txt | 9fb4892a5b34d450460be782a4b8870c23a1accc82103210b20446bbb248d150 |
| arquivos/montagem/sonda-mutantes-2.py | dd6e83d41d0eb3c80549c4666a321142a905becb3237b4e64b7ce149908cbf8e |
| arquivos/montagem/sonda-saida-2.txt | 17cb9924ae848ea854f5fb3ac33dfaa5036096e3165ced24ef3483b5273b4aca |
| arquivos/montagem/custo.py | bfee2da15621a9e7fbca3da9a6a49a00952157066a674e077ac7c528fd5f0ebc |
| arquivos/montagem/custo-saida.txt | 28c2295e0520fa4e712b7d19c2b2d6463b8852242c806c99f7efe5883de26818 |
