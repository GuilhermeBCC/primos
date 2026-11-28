---
id: OP-694
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: sem_desfecho
origem: DEC-011, licao 3 (prioridade sem publicar)
papel_alvo: planejador
criado_em: 2026-09-09
atualizado_em: 2026-11-28
---

# OP-694 — nenhum artefato do acervo tem prova de existencia fora deste disco: sem remote git, sem hash ancorado, sem deposito; DEC-011 retem a publicacao e a prioridade fica sem carimbo

## Oportunidade

**Enunciado falseável:** nenhum artefato do acervo tem **prova de existência datada fora deste
disco** — o repositório não tem remote, as tags são locais, nenhum preprint do projeto tem
identificador externo, e `originalidade_aprovada` nunca foi registrada. Falsifica-se exibindo a
âncora externa: um registro que um terceiro consiga verificar sem acesso a esta máquina.

**Medido em 2026-09-09, a partir da raiz do repositório:**

```sh
git remote -v
# (vazio)

git tag -n1
# marco-antes-do-planejador · marco-revisao-final · marco-triagem-conferida · op-412-evidencia-aferivel
# quatro tags, todas locais — sem remote, nenhuma existe fora deste disco

grep -rhoi "arxiv:[0-9]\{4\}\.[0-9]\{4,5\}" artigos | sort -u
# arXiv:1705.01663  arXiv:2006.14716  arXiv:2012.15851 — os três são citações a terceiros

grep -rl "^originalidade: originalidade_aprovada" research/evidencias | wc -l
# 0

grep -c "sha256\|[0-9a-f]\{64\}" research/migracao/propriedade.md
# 635 — o Manifesto de Propriedade tem hashes, mas moram no mesmo disco que o conteúdo que atestam
```

É `passivo-cientifico`: o registro de pesquisa existe e é fino num eixo só — o da data
verificável por terceiro —, e isso não é defeito de ferramenta do fluxo.

**O que esta oportunidade NÃO pede, e é o limite que `DEC-011` impõe:** publicar, submeter,
depositar conteúdo ou divulgar resultado. `DEC-011` §2.a retém tudo isso até um problema do
milênio resolvido. O que ela pede é o oposto de divulgar: **prova de existência sem
divulgação** — um carimbo de data sobre um hash, verificável por qualquer um, que não revela uma
linha do que foi carimbado.

## Por que vale

**Alinhamento à diretriz 1 (`DEC-009` §7):** a retenção de `DEC-011` só é segura se retido não
significar sem data. O caso de 2026-09-08, em `DEC-011` §3 `[fonte externa]`: Alpöge e
Buckmaster anunciaram primeiro, com preprints e Lean públicos; a OpenAI anunciou cerca de 12 horas
depois e **reconhece** a prioridade deles em Euler forçado; e Buckmaster diz ter acelerado o
próprio anúncio sob pressão, depois que a OpenAI soube do avanço. `[juízo]` O que sustentou a
prioridade foi o artefato público e datado — e eles o tiveram **publicando**, que é o que
`DEC-011` retira deste projeto; daí o carimbo sem conteúdo. E o mesmo caso mostra o outro lado — um laboratório com
computação pode jogar milhares de agentes num problema no instante em que ouve que alguém
avançou. Este projeto vai segurar resultados por tempo indeterminado. Sem âncora, se alguém
publicar a escada de Paley, a oscilação de Mertens de segunda ordem ou qualquer claim do acervo
antes da liberação, o projeto não tem como provar que já existia.

**O que se perde ao não fazer:** a prioridade de tudo que está em `research/evidencias/brain/`
(76 claims, contados por `ls -d research/evidencias/brain/C-* | wc -l`) e dos artigos prontos de
`artigos/INDEX.md`, no dia em que houver disputa. Não é hipótese remota: é o enredo da semana.

**Duas famílias de resposta, para a tarefa escolher e não esta oportunidade [juízo]:**

- **(a) carimbo de hash em serviço público de timestamp** — o hash do commit (que já é o hash da
  árvore inteira) ou de um manifesto diário vai para um serviço que ancora hashes numa cadeia
  pública (OpenTimestamps é o precedente livre). Terceiro verifica a data; nada do conteúdo sai
  do disco. É a única das duas que dá **data de terceiro**;
- **(b) remoto privado** — um segundo repositório fora desta máquina. Dá cópia e sobrevivência
  ao disco, mas a data é autoatestada pelo mesmo dono; não prova prioridade perante quem
  discorda. Vale como resiliência, não como carimbo.

**A metade que fica fora do alcance, registrada em `DEC-011` §4 L3:** sessões de agente
alimentarem modelos de terceiros. Nenhum ato neste repositório muda isso, e esta oportunidade
não finge que muda.

## Custo estimado

**Pequeno.** Uma tarefa de plataforma: instalar o cliente, carimbar o `HEAD` uma vez, e
escolher a cadência. O que o torna caro:

- **cadência:** este repositório recebe um autocommit por turno (gancho `Stop` global); carimbar
  cada commit é ruído. Um manifesto por dia — lista de digests dos arquivos de
  `research/evidencias/` e `artigos/`, com o hash do `HEAD` — é o que se carimba;
- **verificação:** o carimbo só vale se `verify` rodar nesta máquina e devolver data anterior à
  do próximo claim, e isso tem de estar no artefato regenerável da tarefa, não na prosa dela.

## Critério de morte

1. **Morre por refutação:** existe âncora externa que a medição acima não achou — um depósito,
   um remote, um carimbo. Quem a exibir encerra a oportunidade apontando-a;
2. **A tarefa derivada falha** se a âncora **divulgar conteúdo** — é violação de `DEC-011`, e a
   providência é remover a âncora antes de qualquer outra coisa;
3. **A tarefa derivada falha** se a âncora for autoatestada apenas — tag local, arquivo com data,
   remote do próprio dono sem carimbo de terceiro. O teste é um só: **um terceiro consegue
   verificar a data sem este disco?** Se não, não é prova de existência;
4. **A tarefa derivada falha** se não entregar o comando de verificação com a saída, para o `HEAD`
   carimbado, no artefato regenerável.

## Busca de duplicata

Buscado em 2026-09-09:

```sh
grep -li -E "prova de exist|opentimestamps|zenodo|carimbo de data|carimbo de tempo|ancora(gem)? externa|git remote|sem remote" research/oportunidades/OP-*.md \
  | grep -v '\.log\.md' | xargs -r grep -l -E '^estado: (aberta|aceita|em_tarefa|sem_desfecho)'
# OP-359 — sobre a sexta casa decimal de uma constante de C-072; casou no termo, assunto diferente, não lida na íntegra
# OP-685 — sobre um defeito de OP-358 que voltou por outra porta; casou no termo, assunto diferente, não lida na íntegra
# OP-694 — esta
```

`OP-657` (*"git status porcelain não prova arquivo não tocado nesta máquina"*) é a vizinha de
tema e é complementar, não duplicata: ela trata de proveniência **dentro** desta máquina, entre
rodadas; esta trata de existência **fora** dela, perante terceiros. O Manifesto de Propriedade
(`research/migracao/propriedade.md`) tem hashes, e é o que uma âncora externa carimbaria — ele é
insumo, não resposta. Nenhuma oportunidade viva trata de ancoragem externa de data.

## Decisão

**Aceita pelo planejador em 2026-09-09 por `sub-arquiteto-a`.** Encaminhada para `T-179`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

Seis respostas do planejador (`planejador.md` §2), 2026-09-09, `sub-arquiteto-a`. Declaro a linhagem: sou subator da sessão `arquiteto`, autora desta oportunidade e de `DEC-011`; trio por ordem direta do dono em 2026-09-09, e por isso cada resposta traz o comando que eu mesmo rodei.

1. **Critérios vivos?** Sim. Em 2026-09-09: `git remote -v` devolve vazio; `git tag -n1` lista quatro tags (`marco-antes-do-planejador`, `marco-revisao-final`, `marco-triagem-conferida`, `op-412-evidencia-aferivel`), todas locais; `grep -rl "^originalidade: originalidade_aprovada" research/evidencias | wc -l` devolve `0`; `ls -d research/evidencias/brain/C-* | wc -l` devolve `76`. O critério 1 não disparou.
2. **Critério de morte?** Sim: quatro, e os critérios 3 e 4 reduzem a um teste observável — um terceiro verifica a data sem este disco, e o comando de verificação com a saída está no artefato regenerável.
3. **Artefato produzível?** Sim, com ressalva. `which ots` devolve vazio; `which python pip` devolve `/c/Python314/python` e `/c/Python314/Scripts/pip`; rede não foi medida aqui. **Ressalva de contrato:** o critério 4 não declara o instrumento de `verify` nem a latência até o carimbo ficar verificável. A tarefa declara, antes de carimbar, contra o que `verify` roda nesta máquina e quanto tempo leva; carimbo cuja verificação depende de recurso que a máquina não tem morre por formulação, não por mérito, e isso conta como morte por má formulação do planejador.
4. **Duplicata?** Não. `grep -li -E "prova de exist|opentimestamps|ancora(gem)? externa|git remote|sem remote" research/oportunidades/OP-*.md | grep -v '\.log\.md' | xargs -r grep -l -E '^estado: (aberta|aceita|em_tarefa|sem_desfecho)'` devolve só `OP-694`; o padrão `opentimestamps|carimbo de (data|tempo)` sobre `research/tarefas/*/tarefa.md` devolve zero; `OP-657` (`aberta`) é proveniência dentro desta máquina.
5. **Menor conserto nomeado?** Sim: a própria OP descarta (b) como carimbo, e sobra (a) — carimbo do hash do `HEAD` ou de um manifesto em serviço público de timestamp.
6. **Cabe num ciclo?** Sim: instalar o cliente, carimbar o `HEAD` uma vez, entregar comando e saída. A cadência fica como proposta escrita, não como automação instalada.

**Não faça (para a tarefa derivada):** nada além de digests sai desta máquina (`DEC-011` §2.a; critério 2); não instalar gancho ou automação de cadência nesta tarefa; não criar remote; não publicar conteúdo em lugar nenhum. Carimbar é ato para fora do repositório: o evento da tarefa registra o que saiu (o digest) e para onde, antes de sair.
