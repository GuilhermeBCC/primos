---
id: OP-041
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-021
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-041 — gerador de tarefas de migracao emite em 11/11 tarefas (T-021..T-031) criterio de aceitacao fora da outbox que o papel executor nao pode cumprir

## Oportunidade

O gerador de tarefas de migração escreve, em toda tarefa `classe: migracao`, o critério de
aceitação *"auditoria registrada em `research/migracao/auditorias/`"* — caminho fora da
outbox — ao lado do critério que proíbe escrever fora dela; o papel executor não pode
satisfazer os dois, e satisfaz o que a fronteira impõe.

## Por que vale

Medido: **11 de 11** tarefas `classe: migracao` carregam o critério (T-021 a T-031), e 10
delas ainda estão em `criada`. Em T-021 o conflito consumiu registro de dois atores distintos
— `agente-1` ao congelar o bundle (evento 000004) e `agente-2` ao entregar — e nenhum dos
dois podia resolvê-lo, porque o defeito está no gerador e não na execução.

Não fazer é pagar o mesmo impasse mais dez vezes e, pior, treinar os atores a tratar critério
de aceitação como negociável: um critério que o papel não pode cumprir ensina a contorná-lo,
e a próxima vez que um critério for contornado pode ser uma em que ele estava certo.

## Custo estimado

Baixo por tarefa, e a correção certa é no gerador, não nas tarefas. Duas saídas: ou o critério
passa a nomear a outbox (*"auditoria registrada na outbox; movê-la para
`research/migracao/auditorias/` é ato do `revisor-integrador`"*), ou a autoridade de escrita
naquele diretório passa a constar explicitamente do papel que audita. Encarece se as 10
tarefas em `criada` precisarem ser reemitidas em vez de corrigidas no lugar.

## Critério de morte

Corrigir o gerador e varrer as 11 tarefas: se alguma ainda exigir, de um papel que não pode
escrever fora da outbox, escrita fora dela, o conserto falhou. E se, depois do conserto, uma
entrega de migração ainda registrar o mesmo conflito, o diagnóstico estava errado e a causa é
outra — o que também mata esta oportunidade.

## Busca de duplicata

Buscada a fila por `gerador`, `migracao`, `auditorias` e `outbox`: `OP-017` comprou a
restrição de escrita à outbox e as duas rotas do `preparar-linhagem.js`, mas não alcançou o
gerador de tarefas, que segue emitindo o critério anterior à restrição. Esta é o resíduo
daquele conserto, não uma duplicata dele.

## Decisão

**Encerrada em 2026-08-14 pelo dono, saida (a): o criterio passa a nomear a outbox.**

Texto novo: *"auditoria de fidelidade registrada na propria outbox
(outbox/auditoria-fidelidade.md); move-la para research/migracao/auditorias/ e ato do
revisor-integrador no segundo ato, junto do aplicar — voce NAO escreve la."* E o mesmo padrao
de dois atos que a rota (a) de OP-017 estabeleceu para os documentos de linhagem.

**Alcance real: 7, nao 11.** T-021 a T-023 ja concluiram e T-024 esta em `em_conformidade` —
as quatro pagaram o impasse e suas instrucoes estao congeladas. Corrigidas T-025..T-031, que
viraram T-035..T-041.

**Nao havia gerador a consertar.** A OP dizia, com razao, que a correcao certa seria no
gerador; conferido que nenhuma ferramenta de `research/ferramentas/` emite tarefa de migracao
— as 11 vieram de um script efemero. Entao o conserto foi nas tarefas, que e a saida cara que
a propria OP previu em *"encarece se as 10 tarefas em criada precisarem ser reemitidas"*.

**Criterio de morte, medido:** 7/7 corrigidas, 0 ainda exigindo escrita fora da outbox.

**Guarda contra repetir o defeito que criou esta OP.** O erro original foi reescrever as duas
linhas visiveis e nao varrer o resto. Desta vez auditei TODO caminho citado na instrucao: dos
7 fora da outbox, 6 sao entrada ou proibicao e apenas `research/migracao/auditorias/` era
escrita exigida. Depois do conserto sobram tres mencoes a `research/`, todas como proibicao ou
atribuicao a outro papel — nenhuma como escrita do executor.
