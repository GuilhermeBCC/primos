---
id: OP-621
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: sessao 2026-09-05 (OP-620 encerrada): o corpo de OP-620 saiu com 3 numeros repassados do texto do usuario e 1 contado a olho errado; nada no harness conferiu
papel_alvo: diretor
criado_em: 2026-09-05
atualizado_em: 2026-09-05
---

# OP-621 — numero que o agente escreve ou fala sem ter saido de ferramenta na mesma sessao nao e barrado por nada: gancho PostToolUse e Stop que confere Write, Edit, heredoc e texto final contra o transcript

## Oportunidade

Nada no harness compara o que o agente **escreve** (Write, Edit, heredoc no Bash) ou **fala**
(texto final) com o que as ferramentas **devolveram na mesma sessao**; um gancho de harness que
faz essa comparacao lendo o `transcript_path` acusa, no proprio turno, o numero que veio de
memoria, de relato de terceiro ou de conta de cabeca — a classe de erro que `AGENTS.md` §2.4 e
§2.10 proibem por texto e que continuou acontecendo depois das duas normas. A frase falseavel:
**o gancho, rodado sobre a escrita original de `OP-620`, acusa exatamente os quatro numeros que
a revisao adversarial de `OP-620` desmentiu, e nas escritas em `research/` das sessoes locais
acusa menos de um numero em cada tres.**

## Por que vale

**O erro que a motivou, medido.** O corpo de `OP-620` foi escrito com `33`, `17,0` e `8,6`
copiados do relato colado pelo usuario (nenhuma ferramenta da sessao os produziu) e com `20`
contado a olho numa listagem (`ls … | grep -i …`) que a revisao adversarial recontou em `23`.
O gancho, rodado depois sobre o transcript dessa sessao, acusa os quatro e nenhum outro:

```
node C:\Users\guilh\.claude\hooks\primos\numeros-sem-fonte.js <transcript 5d469e7d> write OP-620-numero
alvo: linha 117; numeros distintos: 13; presentes: 9; AUSENTES: 4
NUMERO SEM FONTE NESTA SESSAO — repassados do texto do usuario sem conferir: 33, 17,0, 8,6;
nao sairam de nenhuma ferramenta desta sessao (derivado de cabeca ou inventado): 20.
```

**Por que e camada diferente de `OP-620`, `OP-577` e `OP-501`.** `OP-620` (encerrada) conferia
`resultado.md` contra os artefatos da **outbox** e caiu porque, nas instancias do fluxo
(`T-151`, `T-152`), o numero **esta** na saida bruta e o erro e de flag ou rotulo. Esta OP
confere contra as **saidas de ferramenta da sessao** — piscina muito maior (toda leitura, todo
comando) — e mira outra classe: numero que **nao saiu de ferramenta nenhuma**. E a classe do
autoexame de origem (*"afirmei um fato que eu podia ter medido em menos de um minuto"*) e a
minha em `OP-620`. `OP-577` (saida == comando reexecutado) e `OP-501` (norma) sao as camadas
seguintes; esta e a primeira, e a unica que age **antes** de o documento existir.

**Ja existe, ja rodou ao vivo, fora do repositorio de proposito.** Script de `204` linhas,
sem dependencia, em `C:\Users\guilh\.claude\hooks\primos\numeros-sem-fonte.js` (sha256
`8171b9aa4d8b…`), registrado em `.claude/settings.local.json` do projeto — arquivo que o git
ignora (`git check-ignore -v .claude/settings.local.json` → regra global do usuario) — como
`PostToolUse` com matcher `Write|Edit|Bash` e como `Stop`. Ficou fora de `research/ferramentas/`
porque ferramenta do fluxo entra por tarefa e parecer, e o autocommit do `Stop` global comita
tudo que fica na arvore. Na sessao em que nasceu ele ja acusou um `Write` de teste com o numero
simulado `4711,9`, e calou nos `Write` seguintes cujos numeros vinham de saidas de comando.

**Regras do gancho.** (1) Numero da prosa "tem fonte" se algum token de `tool_result`
anterior e igual a ele, ou **arredonda/trunca** para ele (a saida imprime `1,291734`, o texto
escreve `1,2917`); inteiro so arredonda de `100` em diante. (2) Ignora blocos cercados, codigo
inline, IDs (`OP-`, `T-`, `RC-`…), `§`, datas, horas, anos, `arquivo:linha`. (3) Linha com
`[relato: origem]`, `[juizo]`, `[hipotese]` ou `[leitura]` nao e conferida — e a valvula de
§2.10 (*rodar* vs *ler*), legivel por maquina e visivel ao revisor. (4) Em `PostToolUse` a
escrita ja aconteceu: sai com `exit 2` e a mensagem vai ao agente como feedback. Em `Stop`
emite `{"decision":"block","reason":…}`, o agente ganha **uma** volta para rodar o comando ou
marcar, e `stop_hook_active` cala a segunda. Contrato dos ganchos (`transcript_path` e `cwd`
na entrada, `stop_hook_active`, `exit 2` em `PostToolUse`, `settings.local.json` ignorado)
[relato: subagente `claude-code-guide` sobre a pagina de hooks da documentacao; o `exit 2` e o
`stop_hook_active` foram alem disso **exercitados** aqui com entradas simuladas por arquivo].

**Custo de falso positivo, medido nas sessoes locais.** Modo `varrer` sobre os `18`
transcripts desta pasta (`~/.claude/projects/C--Users-guilh-projects-javascript-primos/`),
toda escrita cujo caminho contem `research/`:

| transcript | escritas | numeros | ausentes | % |
|---|--:|--:|--:|--:|
| 51628ed8 | 11 | 122 | 45 | 37 |
| 5d469e7d (esta) | 2 | 20 | 4 | 20 |
| 5101bbe6 | 5 | 21 | 2 | 10 |
| 6737da04 | 17 | 49 | 2 | 4 |
| outras 6 com escrita | — | — | 0 | 0 |
| **total** | **67** | **392** | **53** | **14** |

Sem a sessao `51628ed8`: `8` ausentes em `270`, **3%**. Nessa sessao os `45` sao uma tabela de
`MED-C093-omega-central-2ln2.md:70` (`217`, `1,2917`, `1,2732`…) que **nenhuma ferramenta
daquela sessao imprimiu** e cujo CSV o comando registrado gera (`central.csv`) **nao existe no
repositorio** (`find research -name "central*.csv"` → nada). Nao e falso positivo: e §2.4 sem
fonte regeneravel, exatamente o que o gancho existe para acusar. Os dois casos de `b18adc85`
(`1,9263`, `1,9380`) eram arredondamento e sumiram com a regra (1).

**Limites, declarados.** Inteiro pequeno passa por coincidencia (o `13` de `T-152` estaria na
piscina de qualquer sessao). Numero derivado de cabeca (`98,1%`, razao) e acusado, e o remedio
e calcula-lo por comando — que e o que §2.4 pede. Numero copiado de arquivo que a sessao nao
abriu e acusado, e o remedio e abrir o arquivo. Prosa de subagente conta como saida de
ferramenta: numero inventado por subagente passa (cadeia de confianca, nao resolvida aqui).
Nao alcanca afirmacao de fato sem numero (*"rg nao existe"*), que continua sendo trabalho do
revisor adversarial.

## Custo estimado

**Baixo para ligar, medio para promover.** Ligar e o que ja esta feito: dois registros em
`settings.local.json` e um script fora do repositorio. Promover e (a) mover o script para
`research/ferramentas/` com teste (a suite `varrer` + os tres JSON de simulacao servem de
base), (b) registrar o gancho no `.claude/settings.json` **tracked**, que alcanca todo agente
que rode sob este diretorio, e (c) decidir se `Stop` segura a parada (uma volta extra por
sessao acusada) ou so avisa. O que torna caro e (b)+(c): e mudanca de harness para todos os
atores, e `FUNCIONAMENTO.md:200` declara que **nao se sabe onde o agendador dos agentes roda**
— se nao e sob este `cwd`, o gancho tracked nao os alcanca e o escopo real e "sessoes
humanas e subagentes locais".

## Critério de morte

A tarefa derivada **falha** se qualquer um destes disparar:

1. **Nao pega o que a motivou.** `numeros-sem-fonte.js <transcript 5d469e7d> write OP-620-numero`
   deixar de acusar `33`, `17,0`, `8,6` e `20`, ou passar a acusar algum dos `9` presentes.
   (O transcript esta fora do repositorio; a tarefa copia os `JSON` de simulacao e um recorte
   do transcript para `outbox/tabelas/` para tornar a medicao regeneravel.)
2. **Ruido acima da utilidade.** Uma semana ligado nas sessoes locais, a mediana por sessao de
   `ausentes/numeros` em escritas de `research/` (modo `varrer`) passar de `1` em `3`, **e** as
   acusacoes nao se resolverem numa volta com "rode o comando" ou marcador. Nesse caso presenca
   contra a sessao tambem nao e o predicado e o gancho vira so `Stop`-aviso.
3. **Nao alcanca o fluxo.** Medido onde o agendador roda: se as sessoes dos agentes nao
   carregam `.claude/settings.json` deste diretorio, o escopo encolhe para sessoes humanas e
   a OP se reescreve com esse escopo, em vez de prometer o que nao alcanca.

## Busca de duplicata

Comandos rodados em 2026-09-05, raiz do projeto:

- `ls research/oportunidades | grep -v "\.log\.md" | grep -i "hook\|gancho\|transcript\|pretooluse\|sessao\|sessão"`
  → `1` titulo, `OP-439` (parede de outra sessao como denominador; alheia).
- `grep -l -i "transcript\|PreToolUse\|PostToolUse\|gancho de parada\|hook Stop" research/oportunidades/OP-*.md research/governanca/decisoes/*.md`
  → nenhum.
- `OP-620` (encerrada hoje): piscina diferente (artefatos da outbox) e classe diferente
  (presente-mas-rotulado-errado); a revisao que a derrubou e a origem desta.
- `OP-577` (aceita, `diretor`) e `OP-501` (aceita, bloqueada): camadas seguintes, compoem.
- `T-150`/`T-152`: mesma familia (zero so sai com atestado), especializada em busca literal.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
