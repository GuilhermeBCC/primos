---
id: RC-C-041
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: C-041
severidade: maior
estado: aberta
origem: decisao das oportunidades abertas
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# RC-C-041 — o numero esta certo e o script citado nao o produz

## Contrato e execução

`C-041` afirma *"Nicolas: 0 violações em 50.8M primos"*, status `CONFIRMED`, evidência
`frente_a_nicolas.cpp`.

**Verificado nos dois fontes:**

| script | limite de varredura | primos alcançados | citado? |
|---|---|---:|:--:|
| `frente_a_nicolas.cpp` | `LIMIT = 10000000` (10^7) | ~620 mil | **sim** |
| `validacao_v2.cpp` | `NIC_LIMIT = 1000000000` (10^9) | **50.847.534** | **não** |

`pi(10^9) = 50.847.534` — os "50.8M" do claim vêm de `validacao_v2.cpp`, que o claim não
cita. O script citado varre 82x menos.

## Achados

**1 — `maior`. O elo entre afirmação e artefato está trocado, e o número está certo.**
Este é o ponto que separa `C-041` de `C-043`: lá o número não se sustentava; aqui ele se
sustenta, só que por um artefato que o claim não nomeia. Quem auditar seguindo a citação
mede 620 mil primos, não encontra os 50,8 milhões, e conclui que o claim está inflado — sem
estar.
*Menor conserto:* acrescentar `validacao_v2.cpp` à evidência. Não altera enunciado, estado,
rigor nem tipo.

**2 — `menor`. O rigor R3 sobrevive, mas por razão que a citação não deixa ver.**
R3 pede duas escalas ou método independente. As duas escalas existem — 10^7 e 10^9 — e é
isso que sustenta o R3. Com um só script citado, o R3 fica sem base aparente.

## Explicação rival

**A rival: os 50,8M vêm de outro lugar ainda, e a coincidência com pi(10^9) é acidental.**
Excluída. `pi(10^9) = 50.847.534` arredonda para 50,8M com precisão de três algarismos, e
`validacao_v2.cpp` declara `NIC_LIMIT = 1000000000` explicitamente. Duas coincidências
independentes nesse grau não é a explicação mais barata.

## O que não caiu

**O enunciado sobrevive inteiro.** Zero violações do critério de Nicolas em 50,8 milhões de
primos é o que o par de scripts mede, e nada neste parecer o contradiz.

Por isso a severidade é `maior` e não `bloqueante`: `C-041` **pode** ser promovido assim que
a citação for corrigida. É defeito de rastreabilidade, e rastreabilidade tem conserto
mecânico.

## Menor conserto

Acrescentar `validacao_v2.cpp` à célula de evidência. Uma linha.

**O passo adjacente vale mais que o conserto:** este defeito só apareceu porque alguém leu o
fonte. Varrer os demais claims procurando o mesmo padrão — número afirmado que o script
citado não alcança — é barato de automatizar e é a diferença entre corrigir um caso e fechar
a classe. Registrado como tarefa.
