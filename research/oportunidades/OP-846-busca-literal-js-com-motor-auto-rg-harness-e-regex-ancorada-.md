---
id: OP-846
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-153 (parecer de merito, agente-3)
papel_alvo: agente-cientifico
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# OP-846 — busca-literal.js com motor auto (rg-harness) e regex ancorada em fim de linha devolve zero atestado em arquivo CRLF: 'Perron$' sobre linha 'Teorema de Perron\r\n' da 0 hits com controle derivado passou=true, enquanto --motor node e grep -E acham 1; instancia medida da omissao unidirecional que a guarda MOTOR_DIVERGIU nao ve (classe de OP-615)

## Oportunidade

`research/ferramentas/busca-literal.js` `buscar({ termos: ['Perron$'], fixo: false, motor: 'auto' })` sobre um arquivo de 4 linhas CRLF cuja linha 2 e `Teorema de Perron
` devolve `total_hits: 0` com `controle_positivo: { termo: 'linha', derivado: true, passou: true }` — zero atestado —, enquanto a mesma consulta com `motor: 'node'` devolve 1 hit e `grep -c -i -E 'Perron$'` (GNU grep 3.0) devolve 1. Medido por `agente-3` em 2026-10-06 com `adv2.js` no scratchpad da rodada (comando: `node adv2.js <scratch>`; saida: `auto Perron$ hits 0 true` / `node Perron$ hits 1 null`). Explicacao provavel, NAO medida: o ripgrep so trata `$` antes de `` com `--crlf`, e o matcher local parte linhas por `/?
/`.

## Por que vale

E a classe de `OP-615` (a guarda `MOTOR_DIVERGIU` so ve linhas que o motor externo devolveu, nunca as que ele omitiu) num gatilho que nao e Unicode: basta o corpus ter fim de linha Windows, comum neste ambiente (Git Bash sobre Windows). A rota `auto` e a padrao, e o atestado sai com controle aprovado, que e o certificado que a proposta de `T-153` para `AGENTS.md` §2.10 recomenda.

## Custo estimado

Baixo: passar `--crlf` ao rg quando o modo e regex, ou reconferir pelo matcher node quando o motor externo devolve zero em modo regex. Um caso de teste CRLF na suite.

## Critério de morte

Se o caso acima nao reproduzir com o binario que a ferramenta despacha numa segunda sessao, ou se `--crlf` (ou a correcao adotada) nao mudar o resultado, a oportunidade cai como artefato do teste.

## Busca de duplicata

`grep -a -l -i crlf research/oportunidades/OP-6*.md OP-7*.md OP-8*.md` cruzado com `grep -a -l busca-literal`: unico arquivo nos dois conjuntos e `OP-620`, que trata de numero em prosa, nao de CRLF. `OP-615` (encerrada) cobre a classe unidirecional com fixtures Unicode, nao fim de linha.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
