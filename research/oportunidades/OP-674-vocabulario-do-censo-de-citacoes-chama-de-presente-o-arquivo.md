---
id: OP-674
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: recusada
origem: RC-T-173, achado registrado como oportunidade pelo revisor-critico em 2026-09-08
papel_alvo: planejador
criado_em: 2026-09-08
atualizado_em: 2026-09-23
---

# OP-674 — vocabulario do censo de citacoes chama de presente o arquivo que so existe como copia congelada de bundle

## Oportunidade

O vocabulario fechado `{presente, ausente_recuperavel_do_git, ausente_irrecuperavel}`, fixado
no `criterio_de_morte` de `T-173`, obriga a classificar como `presente` um arquivo cujo unico
exemplar na arvore vive dentro de `research/tarefas/T-0xx/bundle/arquivos/`. Um quarto
veredito — `presente_so_em_copia_congelada`, ou nome equivalente — separa "artefato vivo,
reexecutavel" de "fotografia dentro de bundle", que sao dois estados com consertos diferentes.

Instancias medidas pelo censo de `T-173` e conferidas por mim em `2026-09-08 12:58:14` UTC
(`find . -name <basename> -not -path "./.git/*" -not -path "./.claude/*"`):

- `c5_frobenius_verify.js` (`C-074`) — so em `T-075/bundle/…` e `T-095/bundle/…`;
- `c5_final_verify.js` (`C-075`) — so em `T-095/bundle/…`.

## Por que vale

O censo de `T-173` existe para achar claim `✅` cuja evidencia virou ponteiro vazio. Chamar
esses dois de `presente` coloca no lado saudavel do placar dois casos que, do ponto de vista
de quem for reexecutar o claim, estao no lado doente: reexecutar `C-074` hoje e reexecutar uma
copia congelada de bundle, nao o codigo do lab. O executor de `T-173` fez a unica coisa que o
contrato permitia — publicou a coluna `so_copia_congelada` no `censo.csv` e nomeou os dois
casos em `censo.md` §5 — mas o **veredito** publicado continua sendo `presente`, e e o veredito
que qualquer leitura agregada vai contar.

Ao nao fazer: o proximo censo de citacoes herda o mesmo vocabulario, e o numero de "presentes"
continua otimista por construcao, sem que o leitor precise abrir uma coluna extra para
descobrir.

## Custo estimado

Baixo. O dado ja existe (`so_copia_congelada` no `censo.csv` de `T-173`); falta promove-lo a
veredito e escrever a regra de decisao no contrato da proxima tarefa que censar citacoes.
O que a torna cara e apenas o alcance: se a mudanca for retroagir sobre censos ja entregues,
cada um tem de ser reemitido.

## Critério de morte

Falha se, aplicado o quarto veredito ao censo de `T-173`, o numero de citacoes que mudam de
`presente` para o novo veredito for **zero** — porque entao a distincao nao tem instancia e o
vocabulario de tres estava certo. (Pelo censo atual esse numero e 2, mas quem executar tem de
remedi-lo com comando proprio, e sobre a arvore do dia da execucao.)

## Busca de duplicata

`node research/ferramentas/busca-literal.js buscar --termo "copia congelada" --termo "so_copia_congelada" --em research/oportunidades`
(`2026-09-08 13:09:10` UTC): `"arquivos_varridos": 1361`, `0` ocorrencia para as duas consultas
antes desta oportunidade existir. Nao encontrei registro previo do vocabulario de vereditos de
censo de citacoes.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: duas instâncias num censo concluído, e a distinção não muda decisão viva.** `T-173` está `concluida`, e a própria OP conta 2 citações que mudariam de `presente` para o quarto veredito. `T-144` já recuperou o código que o censo apontava (39 recuperáveis), então a distinção entre "presente vivo" e "presente só em cópia congelada" não altera nenhum encaminhamento. O vocabulário fica como está até o censo ser refeito. Quem refizer deve ler esta OP e decidir o quarto veredito ali.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
