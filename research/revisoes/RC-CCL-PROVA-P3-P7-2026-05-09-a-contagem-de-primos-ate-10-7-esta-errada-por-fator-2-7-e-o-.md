---
id: RC-CCL-PROVA-P3-P7-2026-05-09
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: CCL-PROVA-P3-P7-2026-05-09
ator: auditoria-externa
severidade: bloqueante
estado: aberta
origem: julgamento de merito das 374 entidades validada, a pedido do dono, 2026-08-25
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-CCL-PROVA-P3-P7-2026-05-09 — a contagem de primos ate 10^7 esta errada por fator 2,7 e o texto se autocontradiz sobre qual e a camada dominante

## Contrato e execução

A secao P7 promete medir a distribuicao de omega entre os squarefree ate 10^7 e nomear a camada dominante. O artefato reporta 1.805.089 primos.

## Achados

**Bloqueante.** pi(10^7) = 664.579. O valor reportado erra por fator 2,7. `CCL-INVESTIGACAO-RAZAO-2026-05-09` — do mesmo lote de migracao — traz o valor correto e declara ter corrigido o bug (primos maiores que raiz de N recebiam omega=0). Alem disso o texto se autocontradiz: diz que os primos NAO sao a camada dominante e, duas linhas depois, que a camada dominante e omega=1.

**Menor conserto:** marcar a secao P7 como superada por `CCL-INVESTIGACAO-RAZAO-2026-05-09`. A secao P3 nao e afetada pelo bug.

## Explicação rival

Nenhuma explicacao rival e necessaria: o valor correto de pi(10^7) e tabelado e o proprio projeto ja identificou a causa do erro.

## O que não caiu

A secao P3 (convergencia do produto sobre 1-1/p^2 para 6/pi^2) nao depende do calculo de omega e permanece correta.

## Oportunidades

O caso mostra um par corretor/corrigido migrando junto sem vinculo. Vale oportunidade sobre marcar supersessao no ato da preparacao.
