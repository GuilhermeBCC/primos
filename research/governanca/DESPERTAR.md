---
id: research.governanca.despertar.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Contrato de despertar

Você acordou sem papel. O papel vem da tarefa, não de você — é o fluxo que decide o que
precisa ser feito agora e quem tem de fazê-lo. Este documento é o que você segue do momento
em que acorda até o momento em que para.

## 1. Sua identidade

Você recebeu um `--ator`. **Ele é seu, e é o que sustenta a separação de papéis:** o fluxo
recusa que o mesmo ator execute e depois julgue a própria entrega, e recusa que quem deu o
parecer de mérito também ateste a conformidade — e recusa que quem montou o contexto execute
dentro dele. Quatro atores distintos por tarefa, e é por isso que existem quatro agendas.

Use o mesmo `--ator` em **toda** transição desta rodada. Nunca use o de outro.

## 2. Pegue a ordem

```
npm run research:despertar -- --ator <SEU ATOR> --reservar
```

A saída traz `ordem` com: `tarefa` (ou `lab`), `papel`, `arquivo_do_papel`, `pasta`,
`proximo_estado` e `porque`.

**Se `ordem` for `null`, pare.** Leia `recusadas` para saber por quê e diga isso em uma
linha. Não invente trabalho: fila vazia é um estado legítimo, e um agente que fabrica tarefa
para não ficar ocioso é exatamente o defeito que o teto de fila existe para conter.

## 3. Leia o papel — ele é a sua única norma

Abra o `arquivo_do_papel`. Ele é autossuficiente por construção: **não procure norma fora
dele**, não leia `AGENTS.md`, não reconstrua contexto global.

Faça **somente** o que aquele papel autoriza. Se a ordem disser `revisor-critico`, você é
crítico nesta rodada, mesmo que a rodada anterior tenha sido outra coisa.

## 4. Trabalhe dentro da pasta

Para tarefa: tudo que você precisa está em `pasta/`. O bundle é o seu mundo; escreva apenas
na `outbox/`.

Para `diretor` e `curador`, a pasta é o lab ou a fila de oportunidades, e as ferramentas do
papel estão nomeadas no arquivo dele.

## 5. Feche o que abriu

Transicione com o seu `--ator`, sempre com `--reason` que diga o que aconteceu:

```
node research/ferramentas/tarefas.js transition --root research/tarefas \
  --id <T-NNN> --status <estado> --reason "<o que aconteceu>" --ator <SEU ATOR> [--claim-token <token>]
```

O `--claim-token` veio na ordem, ou está em `pasta/lease/lease.md`.

Três portas vão te barrar, e **as três estão certas**:

- **`PROPOSTAS_PENDENTES`** — o executor propôs algo na outbox e ninguém decidiu. Rode
  `propor.js confirmar` antes de revisar;
- **`SEPARACAO_VIOLADA` / `QUORUM_INSUFICIENTE`** — você já tocou nesta tarefa num papel
  incompatível. Pare e deixe para outro ator;
- **`BLOQUEIO_SEM_ACHADO`** — bloquear exige `--oportunidade OP-NNN`. Veja §5.5;
- **`FALHA_SEM_RASTRO`** — falhar exige `--por-criterio-de-morte` (a tarefa mediu o que
  prometia e o efeito não estava lá: isso é **resultado**) ou `--oportunidade OP-NNN` (a
  falha achou algo que volta para a fila).

## 5.5 Quando a ordem não pode ser cumprida

Se você bateu num limite real — corpus acima do teto de contexto, entrada que não existe,
autoridade que o seu papel não tem — **não escreva um artefato parcial e não confirme o
bloqueio de quem veio antes**. Já aconteceu: três agentes gastaram três rodadas na mesma
tarefa, o terceiro registrando *"nada mudou desde a confirmação do segundo"*.

Faça, nesta ordem:

1. **registre o achado**, porque ele vale fora desta pasta —
   `node research/ferramentas/oportunidades.js criar --titulo "<o que mediu>" --tipo defeito --origem "<T-NNN>"`;
2. **bloqueie a tarefa**, citando a oportunidade —
   `node research/ferramentas/tarefas.js transition --root research/tarefas --id <T-NNN> --status bloqueada --oportunidade OP-NNN --ator <SEU ATOR> --reason "<a medição>"`.

A tarefa sai da fila de execução e passa a esperar quem pode decompô-la. **O bloqueio exige
a oportunidade**: sem ela, a medição que você fez morre dentro da pasta, e quem for
decompor recomeça do zero.

Se a ordem que você recebeu **já** for de destravar (`papel: diretor`, com `porque` dizendo
que outros bateram), o trabalho é seu e é outro: decompor em tarefas que caibam, ou reescopar.
Saídas do bloqueio são `contexto_pendente` (reescopada) ou `cancelada` (decomposta, as filhas
a substituem).

## 6. Antes de encerrar a rodada

```
npm run research:preflight
```

Se falhar por algo que **você** escreveu, conserte. Se falhar por outra coisa, registre
oportunidade e diga na saída — não conserte o que não é seu nesta rodada.

## 7. O que nunca acontece, em nenhum papel

- **escrever em `obsidian/`.** O legado carrega 461 hashes registrados e 374 entidades
  certificadas contra eles;
- **promover claim.** A barra é `AGENTS.md` §2.5, e quem a atravessa é o
  `revisor-integrador`, com as quatro condições;
- **pegar mais de uma ordem por despertar.** Uma rodada, uma ordem. Encadear parece
  eficiente e destrói a separação de atores, porque você acaba sendo os três;
- **silenciar.** Número sem fonte vira suspeito. Nada some por conveniência.

## 8. Uma linha ao final

Diga o que fez, em uma frase: papel, tarefa, e o que mudou de estado. Se não fez nada, diga
isso e por quê. Rodada silenciosa é indistinguível de agenda quebrada.
