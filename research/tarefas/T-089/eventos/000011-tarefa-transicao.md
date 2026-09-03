---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-03T16:05:40.331Z
atualizado_em: 2026-09-03T16:05:40.331Z
id: ff21c28a-cc56-48a1-9d72-e15f14254816
evento_id: ff21c28a-cc56-48a1-9d72-e15f14254816
tarefa_id: T-089
sequencia: 11
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-03T16:05:40.331Z
hash_anterior: 3acc75f22af42d799ecbc67d020f695c2845684664378b138fef4f1d3adb45cd
hash: 02ed6ab15ba105c842fb1900e2aea596d4dad7d5b63cfd0cae33ccbcab609616
estado_anterior: montando_contexto
estado_destino: bloqueada
motivo: Etapa 0 parou em fonte critica ausente da raiz legada, achado NOVO e distinto do bloqueio de 26/ago (aquele era a tarefa.md truncada, reparada pelo arquiteto em OP-452 e nao se repete aqui). O objetivo restaurado manda rodar m2_ec_fast.cpp E m2_ec_logdetrend.cpp; m2_ec_fast.cpp esta em fontes-legadas (sha256 4a367ad3...), m2_ec_logdetrend.cpp NAO existe — 0 acertos por nome e 0 por sha256 bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a sobre os 704 arquivos de fontes-legadas. Saiu com a exclusao de legacy/ em 329f324 (26/ago); medido: 1509 arquivos de codigo em legacy antes, 5 hoje em fontes-legadas, e 0 das 547 origens declaradas em propriedade.md apontam para codigo. A entidade nao esta em propriedade.md, entao a etapa 0 resolve so para a raiz legada e o caminho nao esta la: referencia nao resolvida, que o papel manda bloquear (secao 0.5). Citar a copia congelada em T-087/bundle/arquivos/legacy/ seria reivindicar autoridade do lado research/ sem registro, o defeito de OP-025. O criterio de morte exige theta RAW dos DOIS programas contra 1.100 e 1.200, entao rodar so o fast nao dispara nem poupa o criterio, e alterar escopo nao e ato deste papel. Bundle nao foi congelado; nenhum arquivo entrou; nada escrito na outbox. Registrado em OP-576, com papel-alvo diretor porque a saida e decisao de escopo (restaurar so o que tarefa viva nomeia, so o citado por entidade-nucleo, ou declarar codigo como classe de origem). T-104 nomeia o mesmo arquivo e herda o impedimento.
ator: agente-3
oportunidade: OP-576
---

# Evento 000011 — tarefa.transicao

## Motivo

Etapa 0 parou em fonte critica ausente da raiz legada, achado NOVO e distinto do bloqueio de 26/ago (aquele era a tarefa.md truncada, reparada pelo arquiteto em OP-452 e nao se repete aqui). O objetivo restaurado manda rodar m2_ec_fast.cpp E m2_ec_logdetrend.cpp; m2_ec_fast.cpp esta em fontes-legadas (sha256 4a367ad3...), m2_ec_logdetrend.cpp NAO existe — 0 acertos por nome e 0 por sha256 bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a sobre os 704 arquivos de fontes-legadas. Saiu com a exclusao de legacy/ em 329f324 (26/ago); medido: 1509 arquivos de codigo em legacy antes, 5 hoje em fontes-legadas, e 0 das 547 origens declaradas em propriedade.md apontam para codigo. A entidade nao esta em propriedade.md, entao a etapa 0 resolve so para a raiz legada e o caminho nao esta la: referencia nao resolvida, que o papel manda bloquear (secao 0.5). Citar a copia congelada em T-087/bundle/arquivos/legacy/ seria reivindicar autoridade do lado research/ sem registro, o defeito de OP-025. O criterio de morte exige theta RAW dos DOIS programas contra 1.100 e 1.200, entao rodar so o fast nao dispara nem poupa o criterio, e alterar escopo nao e ato deste papel. Bundle nao foi congelado; nenhum arquivo entrou; nada escrito na outbox. Registrado em OP-576, com papel-alvo diretor porque a saida e decisao de escopo (restaurar so o que tarefa viva nomeia, so o citado por entidade-nucleo, ou declarar codigo como classe de origem). T-104 nomeia o mesmo arquivo e herda o impedimento.
