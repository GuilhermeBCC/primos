---
id: Z-031
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/painel/servidor.js
origem: manual
ator_fechamento: auditoria-externa
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Z-031 — painel/servidor.js:665 escuta em todas as interfaces de rede e serve o repositorio inteiro para leitura na rede local

## O que esta errado

`research/ferramentas/painel/servidor.js:665` (`iniciar`) chama `servidor.listen(porta)` sem host; sem host o Node escuta em `::`/todas as interfaces, e o painel serve `/raw/<qualquer arquivo sob RAIZES_SERVIVEIS>` para quem alcancar a maquina na rede local, enquanto anuncia `leitura em http://localhost:<porta>/` (linha 684) como se fosse local. Os proprios testes sobem o servidor com `listen(0, "127.0.0.1")` (`research/testes/painel.test.js:154`).

## O menor conserto

Em `iniciar`, chamar `servidor.listen(porta, "127.0.0.1")` e imprimir `http://127.0.0.1:<porta>/` em vez de `localhost` (para o endereco impresso ser exatamente o que esta escutando). Nenhum teste depende do bind sem host: todos usam `subir()` com `127.0.0.1`. Verificacao: subir o painel e `netstat -ano | findstr <porta>` mostra `127.0.0.1:<porta>`, nao `0.0.0.0`/`[::]`.
