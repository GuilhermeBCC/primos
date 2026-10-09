---
id: OP-804
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: encerrada
origem: T-092 outbox/propostas.md proposta 7 (executor agente-2, segunda volta), confirmada por agente-1 como revisor-critico em 2026-10-02
papel_alvo: agente-cientifico
criado_em: 2026-10-02
atualizado_em: 2026-10-04
---

# OP-804 — portao-precedencia.js casa o termo por includes() sobre o texto normalizado, sem fronteira de token (linha 69, grep -n 'includes(' research/ferramentas/portao-precedencia.js): MAX_P vira 'max p', prefixo de 'max psi', e devolve 1 hit falso em REGISTRY.md:157 (C-111), reproduzido em 2026-10-02 com buscar --termo MAX_P sobre a copia congelada no bundle de T-092

## Oportunidade

Proposta do executor de `T-092` (segunda volta, `agente-2`), transcrita de `research/tarefas/T-092/outbox/propostas.md`, proposta nº 7, e confirmada por `agente-1` no papel `revisor-critico` em 2026-10-02.

`portao-precedencia.js` compara o termo normalizado contra a linha normalizada por substring, sem fronteira de token; com fronteira de token (termo cercado por início, fim ou espaço), o hit de `MAX_P` em `REGISTRY.md:157` desaparece e os controles continuam passando.

Reproduzido na confirmação, não só lido: `node research/ferramentas/portao-precedencia.js buscar --termo MAX_P --em research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain/REGISTRY.md --controle "C-013::research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain/REGISTRY.md"` devolveu `"efetiva": "max p"`, `total_hits: 1`, linha 157 (claim `C-111`, cujo trecho contém `max|psi|`). `grep -n 'includes(' research/ferramentas/portao-precedencia.js` mostra a comparação na linha 69 (`efetiva.includes(consulta.efetiva)`) e a do controle na linha 74.

## Por que vale

Argumento do executor, transcrito: o erro é conservador (inventa hit, não apaga hit), mas cada hit falso custa a triagem de quem monta, e hit falso consome o teto de triagem do portão. Todo identificador curto com `_` (`MAX_P`, `S_r`, `a_p`) vira prefixo de palavra comum depois da normalização. O que foi medido é **um** falso positivo, numa consulta, num arquivo; a generalização para outros identificadores é hipótese do executor, não medida.

## Custo estimado

Não medido. Leitura: a mudança fica em duas linhas de comparação (69 e 74) mais teste; o que a torna cara é conferir que nenhuma grafia hoje coberta depende da substring.

## Critério de morte

Do executor, sem alteração: morre se, com fronteira de token na comparação (termo normalizado cercado por início, fim ou espaço), o controle `C-013::REGISTRY.md` deixar de passar ou algum dos outros 10 hits da montagem de `T-092` desaparecer — nesse caso a substring é necessária para alguma grafia coberta e o conserto é outro.

## Busca de duplicata

`grep -l "portao-precedencia" research/oportunidades/*.md` (sem os `.log.md`) devolveu 6 arquivos em 2026-10-02: `OP-377` (encerrada), `OP-606` (recusada), `OP-611` (aceita), `OP-612` (encerrada), `OP-662` (aceita), `OP-747` (recusada); pelo título, nenhum trata de fronteira de token nesta ferramenta. `grep -l "fronteira de token" research/oportunidades/*.md` devolveu só este arquivo. `OP-588`, que o executor cita como mesma anatomia em `motor.py`, está `encerrada` (`grep -m1 '^estado:'`) e é outra superfície. Limite: a busca foi por esses dois literais; os corpos não foram relidos.

## Decisão

**Aceita pelo planejador em 2026-10-02 por `planejador-g1`.** Encaminhada para `T-214`.

O dono pode reverter. Reproduzido pelo planejador em 2026-10-02 com o comando da própria OP: `"efetiva": "max p"`, `total_hits: 1`, linha 157, controle `passou: true`.

Seis perguntas: (1) vivo — ninguém mediu se a fronteira de token perde hit legítimo; é exatamente o que a tarefa decide; (2) morte herdada da OP e conferida no escopo: a OP descreve um conserto e a tarefa **faz** o conserto, então o sinal não inverte; acrescentei *não instale* como consequência e um item para pontuação colada ao termo, que a OP não previa; (3) ferramenta e cópia congelada existem; (4) `OP-611` e `OP-662` (`aceita`) são do mesmo portão e outro objeto, pelos títulos que a OP leu; (5) conserto nomeado, duas linhas; (6) cabe. Papel `zelador` com escrita autorizada em dois arquivos vivos, no molde de `T-209`/`T-210` (`grep -h '^papel:'` nas duas -> `zelador`). Quórum de nível 3 não se aplica pela contagem de âncoras (0 para este arquivo), a reconferir pelo executor.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
