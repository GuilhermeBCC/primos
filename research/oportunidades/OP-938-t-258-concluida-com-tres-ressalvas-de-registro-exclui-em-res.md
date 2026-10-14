---
id: OP-938
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-258 via RC-T-258
papel_alvo: planejador
criado_em: 2026-10-14
atualizado_em: 2026-10-14
---

# OP-938 — T-258 concluida com tres ressalvas de registro: exclui em resultado 6.4, horario de congelamento.txt e Exclusoes vazia no bundle

## Oportunidade

Registro: RC-T-258 (menor) deixou tres achados que nao devolvem T-258 e nao tem outro lugar. (1) `outbox/resultado.md` 6.4 escreve que "compativel com o nulo" em T-256 "exclui" vies uniforme maior que 0,005; o medido e poder >= 80% por celula (nao 100%), uma realizacao real, entao a leitura correta e "teria detectado em >= 80% das replicas" (a frase de resultado.md secoes 0 e 4 ja esta correta). Texto que cite T-256 deve carregar esse escopo. (2) `tabelas/congelamento.txt` declara 12:53:19Z, mas o mtime e 09:53:35 -03 (12:53:35Z), igual ao de `gera-copias.log`: 12:53:19Z cai entre o mtime de preregistro.txt (09:53:11 -03) e o de congelamento.txt, porque a linha de psie_pod.cpp foi anexada depois da geracao da copia e antes da primeira corrida (o proprio texto do arquivo e do resultado diz isso). (3) `bundle/prova-contexto.md` tem a secao Exclusoes vazia; as exclusoes reais estao so em `manifesto-montagem.md` (build recusou OUTPUT_EXISTS).

## Por que vale

Quem cita T-258 ou T-256 sem o escopo repete o excesso de linguagem que o proprio parecer apontou; o custo de nao registrar e esse. Fontes: RC-T-258 achados 1 a 3; conferencia do integrador-T258-s1: `sha256sum` do preregistro = o de congelamento.txt, e `ls -la --time-style=full-iso research/tarefas/T-258/outbox/tabelas` mostra congelamento.txt e gera-copias.log em 09:53:35 -03.

## Custo estimado

Nota de uma linha por item; nenhuma remedicao. A outbox de T-258 e entrega congelada: nao foi editada pelo integrador.

## Critério de morte

Morre se algum documento posterior a T-258 ja carrega o escopo (vies uniforme, poder >= 80%) ao citar T-256: nao medido pelo integrador.

## Busca de duplicata

`grep -l -E "T-258" research/oportunidades/OP-*.md` (integrador-T258-s1, GNU grep do Git Bash, sem `-i -F`) antes de criar esta OP: so OP-937 (lease, outro assunto). Sem duplicata encontrada; controle positivo: OP-937 foi reencontrada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
