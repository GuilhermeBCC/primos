---
id: T-084
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-084
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: congelar `resultados_m2_ec_2026-05-16.md` e os tres `.cpp` num bundle e cruzar cada numero das tabelas de `:8-12` e `:45-48` com a escala declarada de cada programa; morre se toda linha casar com `m2_ec_fast.cpp` ou `m2_ec_psiE.cpp` e nenhuma sobrar para `m2_ec_detrended.cpp`; morre tambem se `pi(10^7) = 664579` aparecer em alguma linha, o que tornaria o terceiro programa produtor e responderia a pergunta pelo lado oposto; morre ainda se os tres arquivos nao existirem mais no repositorio.
criado_em: 2026-08-20T18:30:28.733Z
atualizado_em: 2026-08-20T20:42:13.219Z
---

# T-084 — medir a qual programa pertence cada numero da tabela de C-012, incluindo m2_ec_detrended.cpp, cuja escala congelada e 10

## Objetivo

`m2_ec_detrended.cpp` e nomeado em `resultados_m2_ec_2026-05-16.md:67` como arquivo tecnico de `C-012`, mas sua escala congelada e `MAX_P = 10000000` (`L98`), enquanto as duas linhas da tabela de conclusao (`:47-48`) declaram `50.8M` e `5.7M` primos e `T-056` §2 ja casou essas duas com `m2_ec_fast.cpp` (`MAX_P=10^9`, `L131`) e `m2_ec_psiE.cpp` (`MAX_P=10^8`, `L134`); cruzar cada numero da tabela com a escala declarada de cada programa decide se sobra alguma linha para o terceiro programa ou se ele e vizinho e nao produtor.

## Instrucoes

Proposta pelo executor de T-061, confirmada por agente-2. Motivo declarado: `T-061` mediu a escala congelada dos dois alvos e nao lhe cabia decidir a atribuicao das linhas da tabela, que pede o documento base e os tres programas no mesmo bundle com o cruzamento explicito; `T-056` §2 fechou as duas linhas que casou, a terceira atribuicao nunca foi medida, e o documento base a afirma pela lista de arquivos tecnicos de `:64-68` sem nomear numero nenhum — a mesma anatomia de `OP-151`, que e ter nome de produtor sem ter numero atribuido a ele. CRITERIO DE MORTE: congelar `resultados_m2_ec_2026-05-16.md` e os tres `.cpp` num bundle e cruzar cada numero das tabelas de `:8-12` e `:45-48` com a escala declarada de cada programa; morre se toda linha casar com `m2_ec_fast.cpp` ou `m2_ec_psiE.cpp` e nenhuma sobrar para `m2_ec_detrended.cpp`; morre tambem se `pi(10^7) = 664579` aparecer em alguma linha, o que tornaria o terceiro programa produtor e responderia a pergunta pelo lado oposto; morre ainda se os tres arquivos nao existirem mais no repositorio. NAO promover claim e nao escrever em obsidian/.
