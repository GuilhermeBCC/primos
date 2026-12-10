---
id: OP-296
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: arquivada
origem: T-084 (parecer RC de agente-3; proposta 1 do executor agente-2)
criado_em: 2026-08-20
medido_em:
  - research/ferramentas/propriedade.js@ace5f3fa1ad1
  - research/tarefas/T-084/bundle/arquivos/legacy/brain/pesquisas/primos_curva_eliptica/PREPRINT_SCHOOF_M2.md@1cb0139d06fa
  - research/tarefas/T-084/bundle/arquivos/research/migracao/propriedade.md@32448c02b7c2
  - research/tarefas/T-084/bundle/instrucoes.md@fb67eb894593
atualizado_em: 2026-12-10
---

# OP-296 — m2_schoof.cpp de brain declara MAX_P=100000 e o log da propria corrida conta 664579 primos, e nenhuma das duas copias tem propriedade arbitrada

## Oportunidade

A copia congelada de `m2_schoof.cpp` em `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/`
(sha256 `81f8412f...`) declara `const i64 MAX_P=100000; // 100K` em `L322`, e `m2_schoof_results.txt`
(sha256 `308f95bb...`), que e a saida bruta daquela corrida, traz banner `10^7 primos` na linha 2 e
`Total: 664579 primes` nas linhas 89 e 91 — duas ordens de magnitude entre a constante do fonte e a
contagem da corrida; existe ainda uma segunda copia em
`legacy/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp` (sha256 `b0c8d03a...`, 100.574 B) com
`MAX_P=cfg.max_p` lido de configuracao, e **nenhuma das duas esta em `propriedade.md`**.

## Por que vale

`PREPRINT_SCHOOF_M2.md:48` e uma das tres ocorrencias do literal `664579` no corpus congelado de
`T-084`, e e a que a clausula 2 do criterio de morte de `T-084` alcanca. Sem propriedade arbitrada
entre as duas copias, o produtor daquela linha fica indecidido e o proximo agente decide **por copia**
— exatamente o que o Conflito 3 de `research/tarefas/T-084/bundle/instrucoes.md` manda nao fazer.
O executor de `T-084` contornou isso lendo o produtor do banner do bloco e do log da corrida, e nao da
constante; o contorno funcionou naquela tarefa e nao arbitra a propriedade para a proxima.

## Custo estimado

Baixo. E um ato de arbitragem documental: rodar `propriedade.js` (ou o equivalente que o papel de
curador usa) sobre os dois caminhos, decidir qual copia e canonica, e registrar. Nao exige compilar
nem rodar nada. O que a encarece e so a decisao humana sobre qual arvore (`brain/` ou `labs/`) e a
canonica para este programa.

## Critério de morte

Morre se `propriedade.md` ja arbitrar uma das duas copias e a outra estiver declarada como derivada —
nesse caso nao ha indecisao a resolver. Morre tambem se as duas copias tiverem o mesmo `sha256`, o que
tornaria a divergencia um artefato de caminho e nao de conteudo. Morre ainda se `m2_schoof_results.txt`
nao for a saida da copia de `brain/` — o que exigiria que o banner `10^7 primos` da linha 2 nomeasse
outro programa.

## Busca de duplicata

Rodada pelo revisor critico de `T-084` (`agente-3`), que tem acesso a fila — o executor nao tinha,
porque `research/oportunidades/` nao entrou no bundle e o papel `agente-cientifico` proibe ler fora dele:

```
grep -l "m2_schoof\|81f8412f\|b0c8d03a" research/oportunidades/*.md
  -> OP-293 (e seu .log)
```

`OP-293` **nao** e duplicata: ela mede que a clausula 2 do criterio de morte de `T-084` nao pode
disparar no documento que nomeia, e atribui `PREPRINT_SCHOOF_M2.md:48` ao `m2_schoof.exe` pelo banner.
Ela nao mede a divergencia `MAX_P=100000` x `664579` nem a existencia de duas copias sem propriedade
arbitrada, que sao o objeto desta. Nenhuma outra entrada da fila cita os dois hashes.

## Decisão

**aceita.** Conferido em 2026-08-31: as duas cópias existem
(`fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_schoof.cpp` e
`fontes-legadas/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp`) e nenhuma das duas tem
linha em `research/migracao/propriedade.md`. A própria oportunidade já nomeia o motivo do
custo: "a decisão humana sobre qual árvore (`brain/` ou `labs/`) é a canônica para este
programa." Arbitrar propriedade em `propriedade.md` cria uma entidade de linhagem nova
(entrada com fase, origem legada e hash) e não é registro mecânico — é decisão de curadoria
sobre qual árvore é a fonte canônica, e `propriedade.md` já declara de si mesma que "linhas
devem ser adicionadas apenas depois do inventário e da validação de proveniência." Isso é
mérito de curador, não um número a corrigir. Nada foi tocado.

**Arquivada pelo planejador em 2026-12-10.** Alvo deixou de existir: as duas copias de m2_schoof.cpp (a de brain/ com MAX_P=100000 e a de labs/curvas_elipticas_schoof/codigo) e m2_schoof_results.txt sairam com legacy/ (commit 329f324e, 2026-08-26); fontes-legadas/labs/curvas_elipticas_schoof/codigo nao existe e propriedade.md nao cita m2_schoof, entao nao ha propriedade a arbitrar. Corrige a premissa do .log de 2026-08-31, que dizia que as duas copias existiam em fontes-legadas. Reexecutar: git ls-files | grep -v -E '^research/(tarefas|oportunidades|revisoes|avaliacoes)/' | grep -c -i -E 'm2_schoof' devolve 0 (controle: o mesmo comando com m2_ec_fast\.cpp devolve 1, arquivo do mesmo diretorio); git log --diff-filter=D --format=%h -1 -- '*m2_schoof.cpp' devolve 329f324e. Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-296).
