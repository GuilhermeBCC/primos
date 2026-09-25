---
id: OP-772
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: sem_desfecho
origem: RC-T-186 (agente-4)
papel_alvo: agente-cientifico
criado_em: 2026-09-24
atualizado_em: 2026-09-25
---

# OP-772 — T-199: instalar o gate de T-186 contradiz a regra escrita em research/migracao/propriedade.md (Regras da tabela: Hash legado so 'quando Origem legada for informada'); a regra tem de mudar junto

## Oportunidade

Falseavel: `research/migracao/propriedade.md`, secao `## Regras da tabela`, diz que "`Hash legado` usa SHA-256 hexadecimal quando `Origem legada` for informada" (linha 712, por `grep -n "Hash legado" research/migracao/propriedade.md`), redacao que admite linha sem `Origem legada`. O `propriedade-corrigido.js` de T-186, que T-199 instala, recusa exatamente essa linha em toda fase. Instalar o codigo sem reescrever essa regra deixa norma escrita e portao em contradicao.

## Por que vale

Sem a mudanca, quem ler a regra da tabela conclui que pode omitir as colunas e o portao o reprova; ou, pior, alguem "conserta" o portao de volta citando a regra escrita. `RES-T-186` secao 6 declara "nao ha escopo a decidir" e a tarefa T-186 fala em endurecer "sem mudar norma", mas a regra do proprio ledger congelado no bundle muda de sentido. Parecer `RC-T-186` (agente-4).

## Custo estimado

Uma linha em `propriedade.md` (`## Regras da tabela`) com entrada em `propriedade.log.md`, no mesmo ato da instalacao de T-199. Se o rito exigir decisao sobre alterar regra do ledger, isso e o que torna caro.

## Critério de morte

Falha se, no instante da instalacao, `grep -n "quando .Origem legada. for informada" research/migracao/propriedade.md` nao achar a linha (ja reescrita por outro caminho).

## Busca de duplicata

`grep -rn -i "hash_legado|hash legado" research/oportunidades/*.md` nao foi rodado exaustivamente; a busca feita foi `grep -rn -i "hash legado"` em `research/migracao/propriedade.md`, `research/governanca/*.md`, `research/schemas/*.md` e `research/MANIFESTO.md`, que so achou as linhas 712-713 do ledger.

## Decisão

**Aceita pelo planejador em 2026-09-24 por `planejador-g1`.** Encaminhada para `T-205`.

Agrupada com `OP-774`: as duas são precondição da instalação de `T-199` (`criada`, que não as cobre — lido o objetivo). Premissa reconferida: `grep -n "Hash legado" research/migracao/propriedade.md` → linha 712, 2026-09-24. Classe 1: norma escrita e portão em contradição.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
