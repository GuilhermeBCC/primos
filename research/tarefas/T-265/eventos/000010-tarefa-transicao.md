---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-14T22:31:50.913Z
atualizado_em: 2026-10-14T22:31:50.913Z
id: 466f7fc2-4829-471c-90e9-821178f210d8
evento_id: 466f7fc2-4829-471c-90e9-821178f210d8
tarefa_id: T-265
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-14T22:31:50.913Z
hash_anterior: e15bca539b8544560e5c63808bf2396475121418218d339a6c87156789f20589
hash: a3ddc12a6056096f3bf1c0d07f229d2c6acc698203af2ef01c115324e536fba3
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: return_for_formal_fix (revisor-integrador.md §1 item 7 e §3: manchete excede o medido = defeito formal, nao consome tentativa cientifica; criterio de morte DISPAROU como escrito e a tarefa fecha depois como falhou --por-criterio-de-morte, nao ha o que refazer na medicao). Defeitos, todos em outbox/resultado.md (bundle nao contem copia; coordenadas na copia viva outbox, sha de stats_t265.txt regeneravel por stats-t265.js): (1) titulo (l.12) e §6.2 (l.76) mantem viva 'o theta separa P=1/2 de P>=0.505', leitura pos-hoc nao pre-registrada, enquanto o criterio declara abandonada 'o theta distingue vies de ausencia de vies' (RC-T-265 achado 1): escrever que a leitura da tarefa esta abandonada como escrita e que a separacao P=1/2 vs P>=0.505 e medicao pos-hoc dos nulos, R2, nao claim; tirar a frase da manchete. (2) l.69 'P1 acertou': medido 1.4301 em 2P-1=0.01 contra previsto ~1.50-1.51; 'sd cai com P' nao e monotonico (0.0766 em 0.505, 0.0810 em 0.51, 0.0766 em 0.52): 'acertou parcialmente' e 'cai a partir de 0.52' (sugestao nao vinculante). (3) l.76 e l.65 'nao ordena niveis de vies': vale para a localizacao e para uma realizacao unica do original; o sd do nulo ordena (0.0478, 0.0312, 0.0214, 0.0163) e a coluna separacao divide por sd(P_cnt), a menor: escopar a frase. (4) l.75 usa o limiar 7.8e-4 (RC-T-263, igualdade media=ruido em S1 final, X=10^8) como se fosse limiar do theta (regress com X>=5000): nao repetir como limiar do theta. (5) tabelas/congelamento.txt l.7: errata carimbada 17:36Z 'ANTES de qualquer corrida' mas carga.txt registra corrida 14:32:02-03 (17:32:02Z) a 17:36:33Z: NAO reescrever a errata (regiao congelada); acrescentar nota datada ao fim dizendo que o carimbo estava errado e que o horario real foi ~17:31Z (mtime 14:31:59-03). Conferido e OK: lease expirada e readquirida por lease.js acquire e o caminho de FLUXO.md l.48 (executando, lease expirada: readquira e retome), corrida dentro da lease; sha256 LF de gera-copias-t265.js e stats-t265.js iguais ao evento 000007 (sha256sum); preflight PASSOU (8505 docs). Item 10: a tarefa nao concluiu, nada a mover agora; verificar origem de T-265 ao concluir.
ator: integrador-T265-s1
outbox_sha256: be616aef3e379519a976cc4e4d878e12cd359b54a4201a74ab15489762438412
outbox_markdown_sha256: propostas.md=c701db7ef6d204294a5b9712e8d8a0088a5eac7d04ba0234c17c9e317f2b15ab;resultado.md=ca99a5efa6ce56000b953aafef7c685d7c1b7b3a5541bac036cc6e0932818dbf
outbox_codigo_sha256: gera-copias-t265.js=05d5ab7e7b0ce85ac92e810f65bf079ec2d1c408e152b9f508445bc334bf10af;stats-t265.js=9df88fc04852e894b46eef0d000906de7f179d6c05a26fd10e9f1e1ee6050e12
---

# Evento 000010 — tarefa.transicao

## Motivo

return_for_formal_fix (revisor-integrador.md §1 item 7 e §3: manchete excede o medido = defeito formal, nao consome tentativa cientifica; criterio de morte DISPAROU como escrito e a tarefa fecha depois como falhou --por-criterio-de-morte, nao ha o que refazer na medicao). Defeitos, todos em outbox/resultado.md (bundle nao contem copia; coordenadas na copia viva outbox, sha de stats_t265.txt regeneravel por stats-t265.js): (1) titulo (l.12) e §6.2 (l.76) mantem viva 'o theta separa P=1/2 de P>=0.505', leitura pos-hoc nao pre-registrada, enquanto o criterio declara abandonada 'o theta distingue vies de ausencia de vies' (RC-T-265 achado 1): escrever que a leitura da tarefa esta abandonada como escrita e que a separacao P=1/2 vs P>=0.505 e medicao pos-hoc dos nulos, R2, nao claim; tirar a frase da manchete. (2) l.69 'P1 acertou': medido 1.4301 em 2P-1=0.01 contra previsto ~1.50-1.51; 'sd cai com P' nao e monotonico (0.0766 em 0.505, 0.0810 em 0.51, 0.0766 em 0.52): 'acertou parcialmente' e 'cai a partir de 0.52' (sugestao nao vinculante). (3) l.76 e l.65 'nao ordena niveis de vies': vale para a localizacao e para uma realizacao unica do original; o sd do nulo ordena (0.0478, 0.0312, 0.0214, 0.0163) e a coluna separacao divide por sd(P_cnt), a menor: escopar a frase. (4) l.75 usa o limiar 7.8e-4 (RC-T-263, igualdade media=ruido em S1 final, X=10^8) como se fosse limiar do theta (regress com X>=5000): nao repetir como limiar do theta. (5) tabelas/congelamento.txt l.7: errata carimbada 17:36Z 'ANTES de qualquer corrida' mas carga.txt registra corrida 14:32:02-03 (17:32:02Z) a 17:36:33Z: NAO reescrever a errata (regiao congelada); acrescentar nota datada ao fim dizendo que o carimbo estava errado e que o horario real foi ~17:31Z (mtime 14:31:59-03). Conferido e OK: lease expirada e readquirida por lease.js acquire e o caminho de FLUXO.md l.48 (executando, lease expirada: readquira e retome), corrida dentro da lease; sha256 LF de gera-copias-t265.js e stats-t265.js iguais ao evento 000007 (sha256sum); preflight PASSOU (8505 docs). Item 10: a tarefa nao concluiu, nada a mover agora; verificar origem de T-265 ao concluir.
