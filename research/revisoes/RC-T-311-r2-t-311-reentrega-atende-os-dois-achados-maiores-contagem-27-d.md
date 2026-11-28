---
id: RC-T-311-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-311-r2
ator: critico-T311-s1
severidade: menor
estado: resolvida
origem: revisao critica da reentrega de T-311
criado_em: 2026-11-28T17:54:13-03:00
atualizado_em: 2026-11-28T18:03:55-03:00
---

# RC-T-311-r2 — T-311 reentrega atende os dois achados maiores; contagem 27 da nota de DEC-013 esta errada

## Contrato e execução

A reentrega promete atender os dois achados maiores de RC-T-311. Conferido rodando, nesta rodada.

- Teste novo contra `git show 9527a087:research/ferramentas/oportunidades.js` (cópia temporária, removida): 2 pass e 4 fail (as quatro da faixa). Contra a versão atual: tests 6, pass 6, fail 0.
- `node research/ferramentas/catraca-normativa.js`: PASSOU, 28 âncoras em 4 arquivos.
- `find research/governanca -name '*.md' ! -name '*.log.md'`: só `DECISOES.md`, `FLUXO.md`, os sete papéis e `piloto-frente-admitida.md`. `DEC-006` e `protocolos/oportunidades.md` não existem mais; o teste (linhas 239-243) agora afirma a inexistência.
- Referências aos dois caminhos antigos, `grep -rn` excluindo `.git`, `.claude`, `.rag`, `fontes-legadas`, bundles, manifestos e `.log.md`: nenhuma em `research/ferramentas`, `research/testes`, `research/schemas`, `_templates`, `AGENTS.md`, `FLUXO.md` nem `papeis/` (a única ocorrência é o teste que afirma a inexistência). Restam ocorrências só em registros datados (OPs, `medidas.json`, nota de `DECISOES.md`) e em `FUNCIONAMENTO.md` linhas 158 e 226 (mapa derivado).

## Achados

1. **Achado 1 de RC-T-311 (premissa "reversível") — atendido.** `FLUXO.md` §7 (linha 314) e `revisor-integrador.md` (linhas 93-97) agora dizem que `sem_desfecho` não tem saída por ferramenta (`ORIGENS_QUE_ENCERRAM`, `OP-1028`) e que `encerrada` também não volta. A nova base de "na dúvida, `difere`" não é só um nome novo: a assimetria deixou de ser reversibilidade e passou a ser custo de afirmação falsa. `encerrada` afirma resolução (`AGENTS.md` §2.2 exige prova) e, segundo o texto, derruba a causa de bloqueio de tarefa presa; `sem_desfecho` só nega resolução. O custo da outra direção é declarado: OP parada até a saída existir. Sustenta-se, com a ressalva de que o beco de OP-598 continua e depende de OP-1028.
2. **Achado 2 de RC-T-311 (arquivos vivos) — atendido.** Os dois arquivos foram fundidos e removidos; a norma está só nos três lugares.
3. **menor — a contagem "27" da nota de DEC-013 está errada.** `git diff --name-status 348f3182 HEAD -- research/governanca/ | grep '^D'` sem `.log.md` dá 25, e `git ls-tree` de `348f3182` dá 34 `.md` de norma. O 25 original de DEC-013 estava certo contando os dois; "27 (25 + 2)" conta duas vezes. Conserto: trocar a frase por "25, incluindo os dois que saíram por último".
4. **menor — (C) é releitura de estado, não reconferência de critério.** `resultado.md` §(C) confere estado e comando; os `.log.md` de OP-598, OP-694 e OP-681 não ganharam entrada nova (6, 7 e 7 linhas), e o de OP-598 ainda diz que os critérios 1 a 3 não foram reconferidos. A exceção retroativa em `FLUXO.md` §7 declara isso corretamente e passa a reconferência ao integrador; não esconde nada.
5. **menor — `FUNCIONAMENTO.md` linhas 158 e 226** ainda apontam o arquivo apagado (link morto em mapa derivado). Fora do escopo de norma; vira oportunidade ao zelador.

## Explicação rival

Que "não reversível" apenas rebatize a mesma regra: não é, porque a justificativa mudou de uma premissa falsa (reversibilidade) para uma verificável no texto (efeito de `encerrada` sobre a causa de bloqueio e exigência de prova), e o custo passou a ser declarado.

## O que não caiu

A regra por caso, o teste (reprova a versão antiga em 4 de 6), a ausência de caminho a `encerrada` sem artefato, a catraca, e a ressalva sobre OP-1020 repousar na leitura do crítico de T-310.

## Oportunidades

Link morto em `FUNCIONAMENTO.md` (zelador) e correção da contagem de DEC-013 (arquiteto).
