---
id: DEC-012
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-10-07
atualizado_em: 2026-10-07
---

# DEC-012 — duas semanas só de pesquisa: o planejador não cria tarefa de plataforma de 2026-10-07 a 2026-10-21

## 1. A decisão do dono, e o que é dele e o que não é

Em 2026-10-07, ao dono foram apresentadas duas opções, A e B, com a medição da §2. A fala do
dono, verbatim:

> Vamos de A

O texto da opção A **não é fala do dono**: foi escrito pelo assistente na mesma sessão, e o
dono o escolheu. Reproduzido como foi apresentado:

> **A) Duas semanas só de pesquisa.** Nenhuma tarefa de plataforma nova, a menos que trave uma
> tarefa de pesquisa. Os defeitos continuam sendo registrados como OP, mas esperam na fila. É
> barato e dá para voltar atrás.

Tudo da §3 em diante é operacionalização dessa opção pelo papel `arquiteto`, e os pontos que não
saem do texto acima estão marcados **[juízo]**.

## 2. O que foi medido

Todos os comandos rodaram a partir da raiz do repositório, em 2026-10-07.

**Tarefas criadas, por mês e por classe.** Lê `classe:` e `criado_em:` de cada
`research/tarefas/T-*/tarefa.md`:

```bash
for d in research/tarefas/T-*/; do f=$d/tarefa.md; [ -f $f ] || continue; c=$(grep -m1 '^classe:' $f|cut -d' ' -f2); dt=$(grep -m1 '^criado_em:' $f|cut -c12-18); echo "$dt $c"; done | sort | uniq -c
```

| mês | pesquisa | plataforma | migração | sem `classe:` |
|---|---:|---:|---:|---:|
| 2026-08 | 76 | 22 | 22 | 20 |
| 2026-09 | 13 | 53 | 3 | 0 |
| 2026-10 (até dia 7) | 4 | 8 | 0 | 0 |

**Arquivos novos de ciência, por semana ISO.** Arquivos adicionados sob `research/labs`,
`research/evidencias`, `research/linhagens` e `artigos`:

```bash
git log --diff-filter=A --name-only --format='@@%ad' --date=format:'%Y-%V' -- research/labs research/evidencias research/linhagens artigos | awk '/^@@/{w=substr($0,3);next} NF{c[w]++} END{for(k in c)print k,c[k]}' | sort
```

Saída: `2026-32 6`, `2026-33 1259`, `2026-34 46`, `2026-35 85`, `2026-36 22`, `2026-37 1`,
`2026-40 2`. A semana 33 é dominada pela migração do legado e **não** é taxa de descoberta; o
que a série mostra é a queda para quase zero a partir da semana `2026-37`.

**Na semana 41**, no momento da medição, 1498 arquivos alterados sob `research/tarefas`, `research/rodadas`,
`research/contexto` e `research/entregas`, e 0 sob os quatro caminhos de ciência acima — mesma
classificação por caminho, aplicada a `git log --name-only --format='@@%ad' --date=format:'%Y-%V'`.
O primeiro número cresce com os autocommits posteriores (o revisor obteve 1504 na mesma noite);
o zero não mudou.

**Fila de oportunidades por tipo e estado.** Lê `tipo:` e `estado:` de cada
`research/oportunidades/OP-*.md` que não é `.log.md`, com este script, rodado por `node` a partir de um arquivo:

```js
const fs=require('fs'),p=require('path');const d='research/oportunidades';const c={};
for(const f of fs.readdirSync(d)){if(!/^OP-.*.md$/.test(f)||f.endsWith('.log.md'))continue;
const s=fs.readFileSync(p.join(d,f),'utf8').slice(0,3000);const t=(s.match(/^tipo:s*(S+)/m)||[])[1];
const e=(s.match(/^estado:s*(S+)/m)||[])[1];const k=t+' '+e;c[k]=(c[k]||0)+1;}
console.log(Object.entries(c).sort((a,b)=>b[1]-a[1]).map(x=>x[1]+' '+x[0]).join('
'));
```


| tipo | `aceita` | `aberta` |
|---|---:|---:|
| defeito | 190 | 33 |
| registro | 24 | 6 |
| pesquisa | 10 | 0 |

**Leitura [juízo].** A §4 de `research/governanca/papeis/planejador.md` põe defeito à frente de
pesquisa, e com 190 defeitos aceitos contra 10 pesquisas a ordem garante que pesquisa quase
nunca chega à vez. A regra do vazio da mesma seção existia para isso e não impediu a queda — o
motivo não foi medido aqui.

## 3. O que fica decidido

1. **Vigência:** de 2026-10-07 a 2026-10-21, inclusive.
2. **O planejador não cria tarefa de `classe: plataforma` nem de `classe: migracao`**, exceto
   quando a tarefa nova nomeia, no objetivo, uma tarefa de `classe: pesquisa` viva que ela
   destrava, e diz o que nessa tarefa está travado. [juízo] Também é exceção o portão
   `npm run research:preflight` vermelho, porque ele impede integrar qualquer coisa, inclusive
   pesquisa (`DEC-008` §2 item 6).
3. **Pesquisa passa à frente de defeito.** Na ordem da §4 do planejador, as classes 3 e 4
   (pesquisa com e sem artefato) vão antes das classes 1, 2 e 5 durante a vigência. [juízo]
   A classe 1 sobe só quando o defeito atinge a entidade que a tarefa de pesquisa vai usar.
   Durante a vigência, esta ordem **prevalece** sobre a ordem da §4 do planejador e sobre a regra
   do vazio, inclusive sobre a frase *"A classe 1 continua primeiro"*; um parecer crítico aberto
   contra entidade que nenhuma pesquisa viva usa espera. Isso é o custo aceito da opção A.
4. **Defeitos continuam sendo registrados** pelo protocolo de oportunidades (`AGENTS.md` §2.9).
   Ficam `aceita` ou `aberta` na fila; nenhum é recusado por causa desta decisão.
5. **O diretor também não propõe** tarefa de plataforma ou migração por
   `research/ferramentas/propor.js` no período, com as mesmas exceções do item 2. O bloco foi
   escrito em `research/governanca/papeis/diretor.md` §6, que é o que o diretor lê.
6. **Quando faltar oportunidade de pesquisa pronta**, o planejador não preenche a vaga com
   plataforma: a rodada termina sem criar nada, e isso fica escrito. [juízo] Fila parada sem
   pesquisa é o sinal que esta decisão quer ver, não uma falha a esconder.

## 4. O que esta decisão NÃO faz

- **não toca em código.** `planejar.js`, `propor.js` e `tarefas.js create` não passam a recusar
  nada; quem cumpre são os papéis, que leem `planejador.md` e `diretor.md`. Um ator que crie
  tarefa direto por `tarefas.js create` escapa da pausa, e isso fica declarado aqui. Uma trava em código seria tarefa de plataforma, e criá-la agora contrariaria
  esta decisão;
- **não para tarefa já criada.** Tarefas de plataforma vivas seguem servidas pela escada atual;
- **não mexe na zeladoria** (linha 0 de `despertar.js`) nem em tarefa criada pelo dono, que
  continua na frente de tudo;
- **não muda** rito, barra de evidência (`AGENTS.md` §2.5), separação de atores ou classes;
- **não escolhe o alvo de `OP-692`.** O arquivo diz `estado: em_tarefa`, mas nenhum
  `tarefa.md` a cita (`grep -rl "OP-692" research/tarefas` só acha bundles de T-129 e T-139); o
  alvo segue sem escolha, e sem ele as 10 pesquisas aceitas são
  o que a fila tem para servir.

## 5. Como saber se funcionou

Em 2026-10-21, rodar os dois primeiros comandos da §2 e comparar com a semana de 2026-10-07:
tarefas `pesquisa` criadas no período, e arquivos novos sob os caminhos de ciência. Se nenhum
dos dois subir, o gargalo não era a ordem da fila — as rivais são falta de oportunidade de
pesquisa escrita, falta de alvo (`OP-692`) e custo do rito por tarefa. Ao fim da vigência a
regra cai sozinha; prorrogar exige nova fala do dono. O dono pode encerrar antes, a qualquer
momento e sem justificar (`DEC-004` §5).
