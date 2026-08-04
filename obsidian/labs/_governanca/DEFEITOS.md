# DEFEITOS — registro de defeitos de norma, ferramenta e registro

> Criado em 2026-08-04. Append-only. Ver `_governanca/NUCLEO.md` §4 (fila tipada).

Esta é a fila do que **não é pesquisa**. Existe porque o `ROADMAP.md` §1 é fila de
**pesquisa**, e misturar tipos gastava o decisor no tipo errado: das 7 primeiras
decisões do curador, **2** foram consumidas por itens que não podiam virar lab por
construção (`OP-045`, defeito entre a constituição e o §28; `OP-049`, citação errada
num claim confirmado).

## Os dois tipos, e eles têm donos diferentes

| tipo | o que é | quem resolve |
|---|---|---|
| `defeito` | erro em ferramenta, script de governança, norma ou processo | **relator** leva à pauta; o dono decide; a correção é de quem tem permissão sobre o arquivo |
| `registro` | claim mal citado, escopo errado, hipótese sem intervalo, manchete que cobre menos do que diz | **o lab que apurou**, via Proposta (§41) → dono |

**Distinção que importa e que já foi violada:** nenhum agente — nem o curador, nem o
relator — **propõe redação** de claim. O canal de correção de `REGISTRY.md` é a
Proposta do lab que fez a apuração, e a decisão é do dono (Artigo 7.2/7.6, §41). Este
arquivo **relata** que há defeito; ele não redige o conserto.

## Regra de tipagem

> Se o desfecho ideal for **uma edição em documento do projeto**, não é `pesquisa`.

Pesquisa produz conhecimento novo sobre o objeto de estudo. Estes dois produzem
correção.

## Transição (2026-08-04)

As entradas de tipo `defeito`/`registro` que **já estão** no `ROADMAP.md` §1 —
`OP-045`, `OP-049`, `OP-051`, `OP-052` — **ficam onde estão**. O relator as varre e as
leva à pauta. Só as **novas** vêm para cá. Motivo: `detectar-contradicoes.js` casa
seção por regex de um dígito e há referências à numeração do `ROADMAP` no `AGENTS.md`
e nos prompts — restruturar agora troca um problema de fila por um de parser.

## Registro

`ID` = `DEF-NNN`. Releia o maior ID **imediatamente antes de gravar**.

| ID | tipo | defeito | origem | data | estado | notas |
|:--:|:----:|---------|:------:|:----:|:------:|-------|
