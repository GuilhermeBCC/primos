---
id: OP-333
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-052 rodada 2, proposta do executor agente-2 confirmada pelo revisor-critico agente-3 em 2026-08-21
papel_alvo: revisor-integrador
criado_em: 2026-08-21
medido_em:
  - AGENTS.md@e6ae2d1e532e
  - legacy/brain/REGISTRY.md@c11f467aa6b2
  - research/tarefas/T-052/bundle/arquivos/legacy/brain/REGISTRY.md@c11f467aa6b2
  - research/tarefas/T-052/bundle/arquivos/research/governanca/papeis/revisor-critico.md@6107f18ff7e9
atualizado_em: 2026-08-31
---

# OP-333 — a nota de alerta ja publicada na celula de C-081 (REGISTRY linha 130) afirma sem ressalva o rotulo O(log p) como falso por citacao, a mesma perna que o achado 1 de RC-T-052 proibiu de afirmar em superficie append-only

## Oportunidade

A celula de `C-081` em `legacy/brain/REGISTRY.md` (linha 130) ja carrega, hoje e em
superficie canonica, a frase *"O rotulo consistente com omega=O(log p) e **falso por
citacao**: omega(P_p) >= n(p) (...) e Graham-Ringrose (1990) da n(p)=Omega(log p . log log
log p) para infinitos p => omega/log p ilimitado. Essa cota e o **estado da arte
publicado** para cliques de Paley"* — **sem nenhuma ressalva** de que o passo
Graham-Ringrose nao foi lido na fonte por ninguem desta cadeia.

## Por que vale

`RC-T-052` achado 1 (bloqueante) mediu que essa perna e retratacao **pendente** pela tabela
de `revisor-critico.md` §7 e por isso nao pode ser afirmada como estabelecida em superficie
permanente. O reescope do dono (`T-052` evento `000013`) adotou a saida 1: a perna desce a
**contestado**. Mas o achado 1 fecha a porta da linha append-only **futura** e nao alcanca
a nota que **ja passou por ela**: a nota foi posta como SINALIZACAO da §2.4 — `T-052` e
`MED-C081` §7 dizem os dois, com todas as letras, que ela *"NAO e a retratacao"* — e
sinalizar suspeita acabou publicando conclusao. Um leitor da celula hoje le a falsidade de
`O(log p)` como fato do registro.

Ao nao fazer, `T-052` termina tendo consertado o texto que **ia** ser escrito e deixado de
pe, na mesma celula, o texto que **ja estava** escrito com o mesmo defeito.

Medicao propria do revisor-critico em 2026-08-21, dentro do bundle congelado de `T-052`
(`bundle/arquivos/legacy/brain/REGISTRY.md`, linha 130 lida inteira): a linha contem a
frase acima e tem **zero** ocorrencias de `LIDO`, zero mencao a que a citacao nao foi
conferida na fonte, e zero marca de que a afirmacao e herdada de `MED-C081` §6 em vez de
medida.

## Custo estimado

Barato, e o texto ja existe: `RES-T-052` rodada 2 §4.4 propoe a nota de contestacao que
substitui a afirmacao sem ressalva, e a §6 propoe o campo `Status` com os dois vereditos
separados. Falta so quem enacta aplica-lo a celula — ato de `revisor-integrador` pela barra
de `AGENTS.md` §2.5, nao de quem executa.

## Criterio de morte

Morre se a celula de `C-081` no `REGISTRY.md` ja carregar ressalva sobre o passo 2
(Graham-Ringrose) que o proponente e o revisor tenham lido errado — isto e, se um `grep`
por `LIDO`, por "nao conferida" ou equivalente na linha da celula devolver ocorrencia.
Medido em 21/ago: devolve zero.

## Busca de duplicata

`OP-209` mede a **montante** a ausencia de marcador de profundidade em `MED-C081` §6.
`OP-105` e a origem de `T-052`. Esta e distinta das duas: mede a propagacao **a jusante**,
na superficie canonica ja publicada, e sobrevive mesmo que `OP-209` seja fechada por
alguem ler o artigo — porque ate la a celula segue afirmando sem ressalva.

## Decisão

Aceita em 2026-08-31, bloqueada por razão real. Conferi de novo: a célula de `C-081` em
`fontes-legadas/brain/REGISTRY.md` continua afirmando sem ressalva que o rótulo `ω=O(log p)` é
"falso por citação" via Graham–Ringrose, e `grep -n "LIDO\|nao conferida"` sobre o arquivo
continua devolvendo zero ocorrências — o critério de morte não disparou, o achado segue vivo.

O conserto em si já está escrito (`RES-T-052` rodada 2 §4.4/§6, citado pelo próprio achado) e
é barato — mas exige editar `fontes-legadas/brain/REGISTRY.md`, escrita reservada
exclusivamente ao dono por `PAPEIS.md` §7 ("escrita em `legacy/`"). O próprio achado já
identificava isso: "falta só quem enacta aplicá-lo à célula — ato de `revisor-integrador` pela
barra de `AGENTS.md` §2.5, não de quem executa". Nenhuma das duas condições (permissão de
escrita em `fontes-legadas/`, rito de `revisor-integrador` sob a barra de evidência) está ao
alcance deste papel neste lote.
