---
id: T-235
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-235
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 1
criterio_de_morte: a tarefa falha se o sucessor corrigido ainda cair no fallback em mais de 1 por cento dos primos p = 1 mod 3 ate 10^6, ou se divergir de eisenstein_bf em qualquer primo (fonte: saida do script de medicao da outbox)
criado_em: 2026-10-11T21:26:18.629Z
atualizado_em: 2026-10-12T01:48:09.468Z
---

# T-235 — OP-893: caminho Cornacchia de m2_ec_fast.cpp quase nunca e seguido; sucessor corrigido e medido

## Objetivo

produzir sucessor corrigido da funcao cornacchia de fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp (nao-residuo cubico em vez de quadratico na l.22; laco que nunca testa u = 2b), e medir sobre os primos p = 1 mod 3 ate 10^6 quantos caem no fallback antes e depois e se o resultado (representacao de p) coincide com eisenstein_bf em todos

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-11: 'pode seguir com as OPs abertas'. Origem: OP-893 (ler inteira; diagnostico completo em RC-T-229 achado A1, scripts em research/tarefas/T-229/outbox/codigo/ e no parecer). fontes-legadas/ e copia byte a byte e nao se edita: o sucessor vai na outbox e o integrador o coloca onde FONTES-E-ESCRITA.md manda (precedente: sucessor declarado em research/evidencias/ com comentario 'sucessor de...'). Ground truth antes de medir. g++ existe no ambiente; python nao.
