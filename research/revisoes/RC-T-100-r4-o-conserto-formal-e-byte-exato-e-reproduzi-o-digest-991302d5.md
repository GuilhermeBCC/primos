---
id: RC-T-100-r4
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-100
ator: agente-3
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-09-09T17:52:50-03:00
atualizado_em: 2026-09-09T17:52:50-03:00
---

# RC-T-100-r4 — o conserto formal e byte-exato e reproduzi o digest 991302d5 revertendo so a l.10, mas ele se declara conforme a historico-de-arquivo secao 5, que a secao 1 do MESMO protocolo isenta para outbox de tarefa e que validar.js:765 nem lista

## Contrato e execução

**O que esta rodada prometeu.** A entrega de 2026-09-09 (eventos `000026`/`000027`, ator
`agente-1`) não é a entrega científica de T-100: é o conserto do **defeito formal** que o
evento `000024` devolveu. O contrato dela tem exatamente dois itens, ambos citados na
devolução: (a) `outbox/resultado.md` mudou em 2026-09-08 e o `outbox/resultado.log.md` parou
no `digest_depois` da versão de 2026-09-01, então quem reconstruísse a versão corrente pelo
histórico receberia a pré-conserto; (b) a l.10 declarava `atualizado_em: 2026-08-26`
enquanto a l.237 do mesmo arquivo abre uma correção datada de 2026-09-08. A devolução
proibiu nominalmente reexecutar, remedir ou tocar número, tabela e veredito.

**O que o artefato de fato mede.** Os dois itens estão fechados, e medi os dois eu mesmo
antes de escrever qualquer linha desta seção:

```
sha256sum research/tarefas/T-100/outbox/resultado.md
  -> a7bfc709f8543b3e678330b12bcace7ef4ef6dfaa474b2ba4613b750cf2b831c   (29097 B)
grep 'a7bfc709f854' research/tarefas/T-100/outbox/resultado.log.md
  -> entrada 3, a ultima
sed -n '10p' research/tarefas/T-100/outbox/resultado.md
  -> atualizado_em: 2026-09-09
```

O digest do alvo bate com o `digest_depois` da última entrada, e o cabeçalho não contradiz
mais o corpo.

**A lacuna, e ela não está na medição.** A entrega declara, no evento `000027` e dentro do
`motivo` da entrada 3 do próprio log, que o conserto satisfaz `historico-de-arquivo.md`
**seção 5**. A seção 5 não alcança este arquivo, e quem diz isso é a **seção 1 do mesmo
protocolo**, numa lista que ela própria chama de fechada:

> Isentos, e a lista é fechada: (...) `bundle/`, `lease/`, `outbox/` dentro de tarefas —
> imutáveis por construção;

`research/tarefas/T-100/outbox/resultado.md` está dentro de um `outbox/` de tarefa. A
medição está certa — os digests batem mesmo — mas sobre o objeto errado: o que foi
satisfeito é uma disciplina voluntária, não uma conformidade de protocolo. É o formato da
pergunta 9 do papel, aplicado a uma norma em vez de a uma fonte.

## Achados

### Achado 1 — `maior` — a conformidade declarada é com uma seção que a seção 1 isenta e que o validador não executa

Não é leitura minha da prosa: está no código, e a exclusão é anterior à leitura de qualquer
arquivo.

```
research/ferramentas/validar.js:765
  const files = listMarkdownFiles(root, { exclude: ["projecoes", "bundle", "lease", "outbox"] });
```

O validador **nunca lista** nada sob `outbox/`. A frase da seção 5 — *"O validador acusa"* —
é estruturalmente inalcançável para este arquivo: não existe caminho de código que a cumpra
aqui.

E há a medição contemporânea, que é o que separa isto de um argumento. Entre 2026-09-08 e
2026-09-09 `outbox/resultado.md` esteve exatamente no estado que a seção 5 descreve como
defeito — 29097 B contra um último `digest_depois` de `3684aca30ecf`, que é a versão de
26174 B. O `preflight` rodou nesse intervalo (eventos `000021` e `000027`) e **nunca** emitiu
uma linha sobre T-100. Rodado por mim agora, com o log já reconciliado, ele continua sem
mencionar T-100 — e emite a frase exata da seção 5 para os três arquivos que de fato estão
cobertos:

```
npm run research:preflight
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate (...)
[AVISO] research/oportunidades/OP-698-...: mudou fora do protocolo — digest nao bate (...)
[AVISO] research/revisoes/RC-T-159-r3-...: mudou fora do protocolo — digest nao bate (...)
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

Três arquivos cobertos produzem o aviso; o arquivo de `outbox/` que esteve fora de sincronia
por um dia inteiro não produziu nenhum. A cobertura é medida, não suposta.

**O que NÃO cai.** Não cai o conserto, que está correto e é útil: o log agora permite
reconstruir a versão corrente, que era o efeito concreto que o evento `000024` e `OP-683`
mediram. Cai o **alcance da frase**. A diferença tem custo real e é a razão da severidade
`maior`: quem ler *"satisfazendo historico-de-arquivo secao 5"* concluirá que o validador
cobre este arquivo, e deixará de olhar. A próxima edição silenciosa de uma `outbox/` de
tarefa não será pega por ferramenta nenhuma — a de 2026-09-08 só foi pega porque um
integrador humano conferiu à mão.

**Menor conserto**, de uma linha e sem experimento: o log é *append-only* (protocolo §2:
*"Correção entra como entrada nova que referencia a anterior"*), então não se edita a entrada
3. Acrescentar uma **entrada 4** em `outbox/resultado.log.md` referenciando a 3 e dizendo o
medido: a seção 1 isenta `outbox/` de tarefa, `validar.js:765` não lista a pasta, o histórico
deste alvo é disciplina voluntária, e por isso a reconciliação vale pelo efeito —
reconstrutibilidade — e não por conformidade. Nenhum byte de `resultado.md` muda, logo nenhum
digest da cadeia é perturbado.

### Achado 2 — `menor` — a regra de exclusão de bundle foi invocada em uma direção e dispensada na outra, sem medida que separe os dois casos

`bundle/prova-contexto.md` (bundle `8cb2c13e`) exclui, na mesma tabela:

| l. | caminho excluído | motivo declarado |
|---|---|---|
| 88 | `T-100/outbox/resultado.log.md` | "nenhum dos quatro achados cita o log" |
| 90 | `T-100/outbox/codigo/derivadas.py` | "fora do escopo de conserto textual" |
| 91 | `T-100/outbox/tabelas/derivadas.txt` | "nao e fonte primaria de nenhum dos quatro achados" |

Esta rodada **escreveu** na exclusão da l.88 (duas entradas novas) e **recusou ler** as das
l.90-91, citando a seção 10 do papel `agente-cientifico` (*"não consultar fonte fora do
bundle congelado"*). Mesmo bundle, mesma tabela, mesma rodada, tratamentos opostos.

A assimetria inverte quando lida contra a allowlist de escrita, que é o outro documento que
governa a `outbox/`:

```
bundle/outbox/MANIFESTO.md
  - resultado.md / codigo/*.py / tabelas/*.txt  (listados)
  - resultado.log.md                            (AUSENTE)
```

Ou seja: o arquivo em que se escreveu é o único que a allowlist **não** autoriza, e os
arquivos que se recusou a tocar são justamente os que ela autoriza (`tabelas/*.txt`,
`codigo/*.py`). O critério oferecido no evento `000027` — *"recusar a escrita tornaria a
devolução impossível de cumprir"* — é argumento de autoridade, não medida: ele explica por
que a l.88 cedeu, e não por que as l.90-91 não cederiam ao mesmo achado ainda aberto.

**Não invalida nada.** Não muda um dígito, não move o veredito, e a recusa de consertar
`derivadas.txt` está dentro do contrato desta rodada, porque a devolução disse *"NAO
remedir"*. Registra a inconsistência do critério, que é da classe que `OP-684` já abriu —
ali medida na direção *excluir o alvo do conserto*, aqui na direção espelhada *escrever no
excluído*. **Menor conserto:** nenhuma edição de artefato; a porta é a nova montagem que
`OP-684` e o achado 1 de `RC-T-100-r3` já pedem, e ela é do `diretor`.

## Explicação rival

Construí duas, e as duas caem por medição — não por argumento.

**Rival 1: os digests batem porque o digest foi ajustado para calar o alarme.** É exatamente
o que a seção 5 proíbe (*"nunca ajustar o digest para silenciar o alarme"*), e é a explicação
mais barata para "de repente bate". **Excluída:** eu computei o SHA-256 do arquivo vivo com a
minha própria mão e ele é `a7bfc709f854...`; o valor publicado não foi copiado de lugar
nenhum, foi reproduzido.

**Rival 2: a l.10 não foi a única mudança — outra edição entrou escondida sob o mesmo tamanho
de arquivo.** É a rival forte, e o próprio evento `000027` a convida ao explicar que *"o
tamanho segue 29097 B porque as duas datas tem o mesmo comprimento"*. Tamanho igual não prova
conteúdo igual. **Excluída por pré-imagem**, que é mais forte que um diff:

```
sed '10s/atualizado_em: 2026-09-09/atualizado_em: 2026-08-26/' outbox/resultado.md | sha256sum
  -> 991302d5d1c60f76c120fc33f6fc9502a76b5377d6fdc4057b4317d1077e666b   (29097 B)
```

Reverter **só** a l.10 reconstrói, bit a bit, o digest que o evento `000024` publicou como
`vivo@991302d5...` na véspera. Nenhuma edição compensatória cabe aí: se um único outro byte
tivesse mudado, o hash não fecharia. A afirmação "uma linha alterada, `10c10`" está provada,
não declarada.

## O que não caiu

Tentei derrubar a entrega e isto sobreviveu inteiro:

- **a cadeia de digests fecha**, e as três entradas são coerentes entre si. A entrada 1
  publica `3684aca30ecf`, que confere com a cópia congelada
  `bundle/arquivos/.../outbox/resultado.md` (26174 B,
  `3684aca30ecf20a3dd03bac617e4ea68db15a4fc37bc6d30a429bb264e05570f`); a entrada 2 publica
  `991302d5d1c6`, reproduzido acima por pré-imagem; a entrada 3 publica `a7bfc709f854`, que é
  o arquivo vivo. A entrada 1 não foi tocada, como o protocolo §2 exige;
- **a divergência declarada contra a sugestão não vinculante está certa, e é melhor que a
  sugestão.** O evento `000024` sugeriu **uma** entrada; o executor gravou **duas** e escreveu
  a razão. Confirmo a razão por medição: sem a entrada 2, o digest `991302d5d1c6`
  desapareceria do histórico — e é exatamente o valor que o próprio evento `000024` cita como
  `vivo@991302d5...` em (a) e em (b). Dobrar as duas mudanças numa só tornaria a citação do
  ledger não verificável pelo histórico. Divergir da sugestão e declarar por quê é o
  comportamento correto, não desvio;
- **nada científico se moveu**, e isso não é confiança: é consequência aritmética da
  pré-imagem. Se a única diferença entre o arquivo de hoje e `991302d5` é a l.10, então
  nenhuma tabela, portão, valor medido ou frase de veredito pode ter sido tocada. O braço 1 do
  critério de morte de T-100 segue disparado (`1730,727 / 1074,275 = 1,6111x < 2x`) e o braço
  2 segue não disparado;
- **nenhum outro arquivo da outbox mudou nesta rodada.** Medido por mtime: `paralelo.py`, os
  três CSV, `derivadas.py` e `derivadas.txt` estão todos em 2026-08-26. `propostas.md` está em
  2026-09-09 08:56, sete horas e meia **antes** da rodada do executor (16:30), e a mudança é o
  bloco *"Decisão de agente-2 em 2026-09-09"* — ato do revisor, não do executor;
- **a honestidade sobre o braço 5 de `OP-623`** (*"nenhum dígito muda"*) está correta e eu
  teria feito achado da ausência dela. A data é feita de dígitos: `2026-08-26` virou
  `2026-09-09`. Afirmar "zero números alterados" de forma nua seria falso; a entrega recusou a
  formulação nua e delimitou o que de fato afirma (frontmatter, acima da l.11). Recusar a frase
  mais forte que os dados permitem é o oposto da pergunta 8 do papel;
- **a escolha de datar a l.10 como `2026-09-09` e não `2026-09-08`** está justificada e
  concordo: o campo significa a última escrita, e a última escrita é a de hoje; a granularidade
  por mudança fica no log, que é onde o protocolo §4 a coloca;
- **a nota de escopo sobre a allowlist foi declarada, não silenciada.** O executor escreveu que
  `resultado.log.md` não consta de `bundle/outbox/MANIFESTO.md` e escreveu por que escreveu
  mesmo assim. Meu achado 2 existe porque a nota existe — e uma entrega que entrega ao crítico
  a corda para o próprio achado está fazendo a coisa certa;
- **as propostas estão todas decididas** (`decididas: 4`), então o portão `PROPOSTAS_PENDENTES`
  está limpo e não há ato do §12 pendente para mim nesta visita;
- **o achado 1 de `RC-T-100-r3` continua aberto e correto** — o rótulo `serial(s)` segue vivo
  na l.63 de `outbox/tabelas/derivadas.txt` e na l.104 de `outbox/codigo/derivadas.py`,
  conferido por mim agora. Não o reabro contra esta rodada: a devolução do evento `000024`
  disse *"NAO remedir"*, e cobrar dela um conserto que ela foi proibida de fazer seria
  reinterpretar critério depois de ver o resultado.

**Sobre o veredito científico, para o próximo integrador:** ele não é objeto desta visita e eu
não o remedi. `RC-T-100-r2` (agente-2) e `RC-T-100-r3` (agente-3) seguem `aberta` e `maior`;
este parecer é `maior`; **nenhum é bloqueante**, então a barra não está impedida por
severidade. O desfecho que a medição sustenta continua sendo `falhou
--por-criterio-de-morte`, e praticá-lo não é ato meu nesta ordem.

## Oportunidades

1. **Encaminhada como `Z-070`** (`research/zeladoria/Z-070-...md`) — a lacuna do achado 1 vale fora desta pasta e é do processo: o protocolo
   `historico-de-arquivo.md` isenta `outbox/` de tarefa na §1 por serem *"imutáveis por
   construção"*, mas a `outbox/` de T-100 foi editada em 2026-09-01, 2026-09-08 e 2026-09-09.
   A premissa da isenção é falsa para tarefa que volta à cadeia de julgamento, e a §5 é citada
   como se cobrisse o caso enquanto `validar.js:765` exclui a pasta da listagem. Busca de
   duplicata feita contra `OP-070` (encerrada; é sobre a allowlist de `.log.md` de
   `preparar-linhagem.js` em linhagens de migração, outro objeto), `OP-036`, `OP-402`, `OP-665`
   e `OP-683` (esta mede o **sintoma** em T-100; `Z-070` mede a **causa** normativa).
   Registrei por `oportunidades.js criar --papel-alvo diretor` e a ferramenta **roteou para a
   zeladoria**, nao para a fila de oportunidades, porque o titulo nomeia `validar.js`, que e
   ferramenta do fluxo e nao ciencia. Nao forcei com `--forcar-op`: o roteamento esta certo, e
   o achado e do processo, que e o segundo alvo do papel (§11).

2. **Não registrada, e a razão é medida:** o `preflight` falha por
   `research/evidencias/brain/C-020/evidencia.md`, alheio a esta rodada — nenhum dos quatro
   arquivos citados no vermelho é meu. A seção 6 do contrato de despertar manda registrar
   oportunidade, e eu **não** registro porque a fila já tem cinco para o mesmo fato: `OP-636`,
   `OP-661` (`em_tarefa`), `OP-678`, `OP-703` e a `PROPOSTA 4` da outbox de T-100, recusada por
   agente-2 hoje. Uma sexta não acrescentaria medição; acrescentaria fila.

3. **Observação, não achado** (§8: observação não é severidade e não bloqueia): a recusa da
   `PROPOSTA 4` foi registrada como *"recusada por '--aceitar nenhuma'"*. A seção 12 do papel
   `revisor-critico` diz que recusar *"precisa de motivo escrito"*; `--aceitar nenhuma` descreve
   o comando, não a razão — é a linha *"atualiza documento"* da tabela da §3 do protocolo de
   histórico, na porta de decisão de propostas. Não é ato desta entrega e não entra como achado
   contra ela.
