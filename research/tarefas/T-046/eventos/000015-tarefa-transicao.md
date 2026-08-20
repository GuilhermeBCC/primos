---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-08-20T05:33:35.528Z
atualizado_em: 2026-08-20T05:33:35.528Z
id: 4c5f3e85-5547-48f4-835b-349d2a164053
evento_id: 4c5f3e85-5547-48f4-835b-349d2a164053
tarefa_id: T-046
sequencia: 15
tipo_evento: tarefa.transicao
ocorrido_em: 2026-08-20T05:33:35.528Z
hash_anterior: 3d0ffa972dc9ca208e914e04541ee38eadee928295cae040cf4921d89fd5e03e
hash: f9965b3a9e0aa69043643688a4008c685661d3b1e5aede226b109e63f1692313
estado_anterior: montando_contexto
estado_destino: contexto_pronto
motivo: Remontagem do bundle apos o reescopo do arquiteto (evento 000013): o bundle anterior (2026-08-18) congelava o escopo ANTIGO e seu tarefa_sha256 44cd21a6 nao casa mais com a tarefa.md vigente (41f539ac). Bundle novo bundle:0bb79c9e, 409.571 B de fonte (teto 1.000.000), 36 fontes resolvidas, 0 referencias nao resolvidas, preflight PASSOU (2743 documentos). Congelei as tres entradas que a ordem exige e o automatico nao alcanca: RC-T-046 (dc393eb5, fonte verbatim das duas edicoes), o estado do alvo RES-T-046 (6e21c913, marcado no bundle como copia de leitura e nao como alvo) e o evento 000010 (ca754e73, unica fonte que justifica fazer tambem a segunda edicao, que o parecer marca opcional). Registrei DOIS conflitos em vez de omiti-los: (1) a frase da edicao 1 existe em tres redacoes nao byte-identicas nas fontes (Achado 1 do parecer, secao final do parecer, motivo do evento 000010) e a tarefa.md arbitrou a segunda - o bundle nomeia as tres e manda usar a da ordem; (2) a ordem troca a cabeca do marcador da linha 226 e nao diz o que fazer com a oracao seguinte ('Significa apenas que a execucao satisfez o criterio pre-registrado de secao 1'), que existia para glosar 'passou' - lacuna declarada no bundle para o executor declarar, nao para resolver em silencio. Verifiquei na montagem que as duas condicoes do criterio de morte estao satisfeitas agora (linha 226 diz 'Estado de execucao: passou'; linhas 117-119 listam 7 nomes). Exclui por ESCOPO, e nao por bytes, as 4 ferramentas .js e as 6 retrospectivas que eram objeto das medicoes ja julgadas: congela-las de novo convidaria o remedir que a ordem proibe. Portao de precedencia nao se aplica - a tarefa nao afirma novidade nem toca enunciado de claim; fica registrado que olhei. A outbox VIVA nao foi tocada, conforme o aviso do evento 000013: resultado.md segue com sha256 6e21c913e29b5b9bf045eb7eb8807b4f7de3d6e49f807371cf33c259b86104f6 e mtime 2026-08-18T22:55:12-03:00. Nao executei as edicoes (isso e do agente-cientifico), nao promovi claim e nada foi escrito em obsidian/ ou legacy/. Peguei o lease de mutacao por conta propria porque --reservar nao o adquire quando proximo_estado e null (OP-232).
ator: agente-2
---

# Evento 000015 — tarefa.transicao

## Motivo

Remontagem do bundle apos o reescopo do arquiteto (evento 000013): o bundle anterior (2026-08-18) congelava o escopo ANTIGO e seu tarefa_sha256 44cd21a6 nao casa mais com a tarefa.md vigente (41f539ac). Bundle novo bundle:0bb79c9e, 409.571 B de fonte (teto 1.000.000), 36 fontes resolvidas, 0 referencias nao resolvidas, preflight PASSOU (2743 documentos). Congelei as tres entradas que a ordem exige e o automatico nao alcanca: RC-T-046 (dc393eb5, fonte verbatim das duas edicoes), o estado do alvo RES-T-046 (6e21c913, marcado no bundle como copia de leitura e nao como alvo) e o evento 000010 (ca754e73, unica fonte que justifica fazer tambem a segunda edicao, que o parecer marca opcional). Registrei DOIS conflitos em vez de omiti-los: (1) a frase da edicao 1 existe em tres redacoes nao byte-identicas nas fontes (Achado 1 do parecer, secao final do parecer, motivo do evento 000010) e a tarefa.md arbitrou a segunda - o bundle nomeia as tres e manda usar a da ordem; (2) a ordem troca a cabeca do marcador da linha 226 e nao diz o que fazer com a oracao seguinte ('Significa apenas que a execucao satisfez o criterio pre-registrado de secao 1'), que existia para glosar 'passou' - lacuna declarada no bundle para o executor declarar, nao para resolver em silencio. Verifiquei na montagem que as duas condicoes do criterio de morte estao satisfeitas agora (linha 226 diz 'Estado de execucao: passou'; linhas 117-119 listam 7 nomes). Exclui por ESCOPO, e nao por bytes, as 4 ferramentas .js e as 6 retrospectivas que eram objeto das medicoes ja julgadas: congela-las de novo convidaria o remedir que a ordem proibe. Portao de precedencia nao se aplica - a tarefa nao afirma novidade nem toca enunciado de claim; fica registrado que olhei. A outbox VIVA nao foi tocada, conforme o aviso do evento 000013: resultado.md segue com sha256 6e21c913e29b5b9bf045eb7eb8807b4f7de3d6e49f807371cf33c259b86104f6 e mtime 2026-08-18T22:55:12-03:00. Nao executei as edicoes (isso e do agente-cientifico), nao promovi claim e nada foi escrito em obsidian/ ou legacy/. Peguei o lease de mutacao por conta propria porque --reservar nao o adquire quando proximo_estado e null (OP-232).
