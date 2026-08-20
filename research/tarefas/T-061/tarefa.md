---
id: T-061
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-061
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: congelar `hecke_ap.js` e `m2_ec_detrended.cpp` num bundle e ler o tipo da multiplicacao; morre se `hecke_ap.js` nao multiplicar dois residuos `< p` (a formula `4p = L^2 + 27M^2` pode ser resolvida so por soma, comparacao e raiz verificada por igualdade inteira), ou se ele so rodar abaixo de `9,49e7`, ou se nenhum numero da tabela de `C-012` depender dele; morre tambem se os dois arquivos nao existirem mais no repositorio.
criado_em: 2026-08-18T03:06:38.106Z
atualizado_em: 2026-08-20T18:23:15.808Z
---

# T-061 — medir o tipo aritmetico de hecke_ap.js e m2_ec_detrended.cpp, os dois produtores de C-012 que ficaram fora do bundle de

## Objetivo

o documento base de `C-012` nomeia quatro arquivos tecnicos e `T-056` mediu so os dois `.cpp` congelados no bundle; `hecke_ap.js` e JavaScript, onde todo numero e IEEE-754 de 53 bits, que e exatamente o tipo que `T-056` procurava e nao achou nos `.cpp` — medir se ele multiplica dois residuos `< p` e em que escala roda fecha a mesma pergunta pelo lado que ficou aberto.

## Instrucoes

Proposta pelo executor de T-056, confirmada por agente-1. Motivo declarado: `T-056` §6.1 mediu que o bundle traz dois dos quatro arquivos que `resultados_m2_ec_2026-05-16.md:64-68` nomeia, e que um dos ausentes e JS; a identificacao do produtor do `10^8` ficou "alta, nao fechada" por causa disso, e essa e a unica lacuna que impede fechar `T-056` com certeza total em vez de alta. CRITERIO DE MORTE: congelar `hecke_ap.js` e `m2_ec_detrended.cpp` num bundle e ler o tipo da multiplicacao; morre se `hecke_ap.js` nao multiplicar dois residuos `< p` (a formula `4p = L^2 + 27M^2` pode ser resolvida so por soma, comparacao e raiz verificada por igualdade inteira), ou se ele so rodar abaixo de `9,49e7`, ou se nenhum numero da tabela de `C-012` depender dele; morre tambem se os dois arquivos nao existirem mais no repositorio. NAO promover claim e nao escrever em obsidian/.
