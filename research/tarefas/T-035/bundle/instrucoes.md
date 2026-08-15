---
id: bundle:441bcd64-1eea-479f-994b-b1c06f3912c8:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:441bcd64-1eea-479f-994b-b1c06f3912c8
---

# Instrucoes

Contexto do lab: documento unico — hipotese de extensao do Teorema de Estruturacao Espectral
de `Z` para o anel de inteiros de Gauss `Z[i]`. O lab `LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA`
esta com objeto NAO declarado (a secao de objeto do lab canonico traz o marcador de pendencia
do diretor). Isto nao bloqueia esta tarefa: transcricao verbatim nao precisa do objeto do lab,
e formular objeto e trabalho do diretor, nao seu.

### Escopo

Preparar para a fase `preparada` o UNICO documento marcado `migrar=sim` do lab
`generalizacao_espectral_algebrica`, com prefixo de linhagem **GEA**. Transcricao verbatim:
nada e reescrito, reinterpretado, reclassificado ou renumerado.

Nao ha documento `migrar=talvez` neste lab — os outros 12 arquivos do lab estao classificados
`migrar=nao` (andaimes do loop legado: LOG_PESQUISA, avancos, diario, direcoes, estado,
hipoteses, fila, TEMPLATEs, scratch/README, READMEs). Eles nao entram, e nao ha decisao do dono
pendente sobre eles nesta tarefa.

O prefixo **GEA** nao tem uso previo: `research/linhagens/` tem `ccl`, `ces`, `ctb`, `icg`,
`ipr`, `kum`, `lgb`, `mer`, `prp`, `psq` e `shd`, e `propriedade.md` nao registra nenhuma
entidade `GEA-`. Medido nesta montagem.

### Portao de precedencia — percorrido na montagem, e o resultado VINCULA

Busca por constante e termo tecnico exato em `REGISTRY.md`, `STATE.md` e `RETRACTIONS.md` —
nao por tema:

- **`C-072`, confirmado (26/mai):** *"Produto de Euler espectral generaliza para Z[i]:
  C_spec^{Z[i]} ~ 0.726241 via ramificacao/inercia/decomposicao"*, artefato
  `23_espectral_gauss.py`, tres escalas (M=500, 1000, 2000), erro < 0.002. **Este e exatamente
  o enunciado que o documento a transcrever levanta como hipotese** — o documento termina em
  "Proximos Passos: iremos gerar o grafo de coprimalidade para os inteiros de Gauss...", isto
  e, ele e o PRE-REGISTRO do que `C-072` ja mediu, e nao um resultado inedito;
- **`C-100`, confirmado (16/jul):** limite espectral da coprimalidade, `C_spec ~ 0.67846226`,
  pesos `w_p` = raiz positiva de `w^2+(p-1)w-(p-1)=0`. E literalmente a formula do §1 do
  documento, que o §3 deforma trocando `p` pela norma `N(pi)`;
- **`C-101` e `C-105`, confirmados (16/jul):** estruturacao espectral e limite analitico do gap
  espectral. Adjacentes, mesma fronteira `F-08`;
- **nenhum dos quatro consta de `RETRACTIONS.md`.** As retratacoes `R-01`..`R-13` nao tocam a
  linha espectral de coprimalidade;
- **termos que NAO aparecem** em `REGISTRY.md`, `STATE.md` nem `RETRACTIONS.md`: `Dedekind`,
  `laplaciano`, `autovalor` (a palavra), `ramificado`, `inerte`. Fica registrado que olhei —
  **ausencia de precedente nao prova originalidade**, e aqui a presenca ja decidiu a questao;
- `research/entregas/T-015-f-08.md` ja enquadra `C-072` como a generalizacao dirigida da
  fronteira `F-08`, e `research/evidencias/externas/AUD-ZETA23-impacto-nos-claims.md` lista
  `C-072`, `C-100`, `C-101` e `C-105` entre os 17 claims adjacentes a zeta/RH/GRH sem rebaixar
  nenhum deles. Nenhum dos dois entra no bundle: sao referencia, nao insumo da transcricao —
  estao listados na secao "Registro que ja mediu estas entidades", ao final deste manifesto.

**Consequencia direta, e ela vincula:** transcrever este documento NAO cria enunciado novo. Ele
entra como `investigacao.hipoteses` na fase `preparada`, o legado segue autoritativo, e nada
nele vira claim ativo. Nao promova, nao reclassifique, nao "atualize" o texto para refletir que
`C-072` ja foi confirmado — o corpo sai verbatim, com o "Proximos Passos" no futuro que o
original escreveu. Em divergencia sobre o que ja foi validado, prevalece a leitura conservadora,
que e a que nao promove.

### Entradas

Congeladas em `arquivos/`: o corpo legado (2.850 bytes),
`research/labs/generalizacao-espectral-algebrica/lab.md`,
`research/governanca/protocolos/migracao-entidade.md`, `research/migracao/MAPEAMENTO-LEGADO.md`,
o nucleo do brain (`REGISTRY.md`, `STATE.md`, `RETRACTIONS.md`) e o perfil normativo.

**CONFLITO REGISTRADO — a lista de trabalho cobre SEIS populacoes, e por isso ela nao pode ser
usada como esta.** `research/migracao/inventario-bruto/fatia-pequena-manual.jsonl` tem 27 linhas
e **20** marcadas `migrar=sim`, espalhadas por `obsidian/artigos/`, `obsidian/engenharia/` e
cinco labs (`crivo_tensorial_bridge`, `generalizacao_espectral_algebrica`,
`generalizacao_ruido_central`, `langlands_geometric_bridge`, `_autoavaliacao`). **Uma** delas e
deste lab.

Desde `OP-048` a ferramenta recusa lista multi-populacao em vez de misturar em silencio, entao
apontar `--lista` para o arquivo bruto **falha** com a mensagem de populacoes distintas — nao
produz lote errado. Isso nao dispensa a filtragem: e ela que faz a tarefa andar, e **nao** se
resolve passando `--aceitar-multi-populacao true`, que prepararia quatro labs alheios e dois
diretorios de artigos sob o prefixo `GEA`.

**Resolucao pre-registrada, dentro das suas permissoes:** derive a lista filtrada para
`outbox/lista-gea.jsonl` — que esta na allowlist — e aponte `--lista` para ela. Comando exato,
rodado da raiz do repositorio, por `node -e` ou em um `.js` temporario seu:

    const fs = require("fs");
    const origem = "research/migracao/inventario-bruto/fatia-pequena-manual.jsonl";
    const linhas = fs.readFileSync(origem, "utf8").split(/\r?\n/).filter(Boolean)
      .filter((l) => { const o = JSON.parse(l);
        return o.caminho.includes("/generalizacao_espectral_algebrica/") && o.migrar === "sim"; });
    fs.writeFileSync("research/tarefas/T-035/outbox/lista-gea.jsonl", linhas.join("\n") + "\n");
    console.log(linhas.length);

Confira antes de prosseguir — se qualquer um dos tres nao bater, pare e registre achado:

    sha256 de research/migracao/inventario-bruto/fatia-pequena-manual.jsonl (a origem)
    = 2ffaa58fbc5593ac5a1ffb98ddfa0707c8ff0afae325504c40d6ab02de4d3e50   (13125 bytes, 27 linhas)

    sha256 de research/tarefas/T-035/outbox/lista-gea.jsonl (a lista derivada)
    = f54dc1dd825f42caae9e92b0e5b1f54e68969876ebbd4ebcb15770b0a7f2e454   (490 bytes, 1 linha)

    o comando imprime 1

A linha e copiada verbatim da origem: filtrar nao reescreve nenhum campo. Ela declara
`tipo_documento: investigacao.hipoteses`, e e esse valor que a ferramenta grava no front matter
do preparado — voce nao escolhe tipo.

O bundle nao existe para alimentar a ferramenta — ela le o repositorio por caminho, por
contrato. A copia congelada existe para a **conferencia**: e contra ela que se confere corpo
verbatim e digest.

### Saidas — tudo, sem excecao, dentro de `outbox/`

    node research/ferramentas/preparar-linhagem.js \
      --prefixo GEA \
      --lista research/tarefas/T-035/outbox/lista-gea.jsonl \
      --destino research/tarefas/T-035/outbox/linhagens \
      --ator <seu ator>

Rodada da raiz do repositorio. Com `--destino`, a ferramenta escreve o documento em
`outbox/linhagens/gea/` e o pedido de integracao em `outbox/propriedade-pendente.md`, e **nao
toca** `research/linhagens/` nem `research/migracao/propriedade.md`. Sem `--destino` ela escreve
no canonico — o que este papel nao pode fazer.

O ID e deterministico, foi medido nesta montagem com o proprio `idsUnicos` da ferramenta, e ja
esta na allowlist da outbox:

    GEA-01-hipotese-espectral-aneis <- obsidian/labs/generalizacao_espectral_algebrica/01_hipotese_espectral_aneis.md

O basename nao casa o padrao de ID local (`B-`, `N-`, `P-`, `exp-`), entao o ID vem do slug do
nome do arquivo — e por isso o `01` inicial sobrevive: nenhum ID historico e renumerado porque
o legado nao numera este documento em serie propria. Se sair diferente, a ferramenta mudou de
comportamento e isso e achado, nao detalhe.

**Medido tambem, para voce nao ler como defeito:** `transcrever()` sobre esta origem devolve
lista **vazia** — o documento nao tem linha de `Status:`, `Nivel:`, `Rigor:`, `Validade:` nem
cabecalho equivalente nas primeiras 80 linhas. O preparado vai dizer *"o original declara: nada
sobre status ou rigor"*, e aqui isso e **verdade conferida**, nao o defeito de transcricao de
menos que `OP-039` registrou. Confira e diga isso no `resultado.md`.

O segundo ato **nao e seu**:
`preparar-linhagem.js aplicar --outbox research/tarefas/T-035/outbox` e ato do
`revisor-integrador`, e e ele quem reverifica a procedencia contra o legado antes de mover
qualquer coisa para a superficie canonica.

### Conflito registrado: onde vai a auditoria

A tarefa exige auditoria de fidelidade registrada, e o destino canonico dela e
`research/migracao/auditorias/` — onde **nenhum papel do fluxo escreve**. **Nao resolva
escrevendo la.** Produza a auditoria em `outbox/auditoria-fidelidade-gea.md`, declarando no
proprio documento o destino canonico pretendido —
`research/migracao/auditorias/gea-preparada-<AAAA-MM-DD>.md`, no padrao de
`ctb-preparada-2026-08-05.md` — para o integrador coloca-la la no segundo ato.

### Permissoes

Pode: ler o bundle; derivar `outbox/lista-gea.jsonl` da lista bruta pelo comando acima; rodar
`preparar-linhagem.js` (ato 1, com `--destino`) e comandos de leitura sobre o caminho que a
lista nomeia; escrever **somente** dentro de `outbox/`.

Nao pode: escrever em `obsidian/` (461 hashes registrados e 374 entidades certificadas contra
eles); escrever em `research/linhagens/`, `research/migracao/propriedade.md` ou
`research/migracao/auditorias/`; rodar `preparar-linhagem.js` sem `--destino`; rodar
`preparar-linhagem.js aplicar`; passar `--aceitar-multi-populacao`; promover claim (a barra e
AGENTS.md 2.5 e quem a atravessa e o `revisor-integrador`); classificar epistemologicamente;
renumerar ID historico; avancar a fase para `validada` ou `migrada`; formular o objeto do lab
(e do diretor).

### Criterios de aceitacao

1. `outbox/lista-gea.jsonl` derivada com os tres digests/contagens conferidos, e nenhuma linha
   de outra populacao nela — 1 de 1, de `generalizacao_espectral_algebrica`;
2. corpo verbatim conferido (`dest.endsWith(orig)`), 1 de 1, contra a copia congelada em
   `arquivos/`;
3. digest SHA-256 da origem registrado no documento preparado e conferido contra a copia
   congelada — as duas colunas batem ou a entrega para. A origem tem
   `a8c84f9410a00423ea4f63c713daf2014e1f8ca17e256a31a60fbb7b6fc99a15`, 2.850 bytes;
4. ID final `GEA-01-hipotese-espectral-aneis`, sem renumeracao;
5. **nenhum campo epistemologico atribuido** no front matter: a preparacao transcreve, nao
   atribui;
6. nenhuma escrita fora de `outbox/`, e nenhuma em `obsidian/`;
7. auditoria de fidelidade em `outbox/auditoria-fidelidade-gea.md`, com o destino canonico
   declarado;
8. `outbox/resultado.md` declara o que foi medido, o que nao foi, e o limite do que afirma —
   nomeadamente: o conflito da lista multi-populacao e o que voce fez a respeito; a lista vazia
   de declaracoes transcritas; e que o portao de precedencia ja achou `C-072` confirmado
   cobrindo a hipotese deste documento, de modo que a transcricao nao afirma novidade.

### Criterio de morte

A tarefa carrega isencao registrada em `tarefa.md`: transcricao verbatim nao testa hipotese, e a
correcao se decide pelo digest conferido na integracao. Nao ha hipotese a falsear, logo nao ha
criterio de morte a pre-registrar, e nao ha estatistica candidata que exigisse modelo nulo. O
que substitui: **qualquer** divergencia de digest ou de corpo interrompe a entrega e vira
achado — parcial silencioso e o defeito, nao a falha.

O teto de contexto foi medido nesta montagem e nao foi atingido: as 36 fontes resolvidas somam
307.702 bytes, contra teto de 1.000.000. Se tivesse estourado, a saida seria decompor, nunca
truncar.

Use somente o bundle. Nao leia o repositorio alem do que a lista de trabalho nomeia, e nao
escreva fora da outbox. Se faltar contexto, registre a lacuna — nao pesquise por conta propria.
