---
id: RC-T-153
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-153
ator: agente-3
severidade: menor
estado: aberta
origem: T-153 (degrau de merito, agente-3)
criado_em: 2026-10-06T04:23:06-03:00
atualizado_em: 2026-10-06T04:23:06-03:00
---

# RC-T-153 — a clausula para AGENTS.md 2.10 morde o caso Perron e so acrescenta a 2.10, o script reproduz byte a byte, mas a lacuna de quorum declarada na secao 4 nao existe e o -i -E escapado e o controle da ferramenta recomendada tem dois vaos de redacao

## Contrato e execução

**O que a entrega promete** (`research/tarefas/T-153/outbox/resultado.md`, executor `agente-4`):
(a) os números do anexo de `PROP-T-150`, cada um com fonte por comando, e duas correções ao
anexo (três assinaturas do abort; a ferramenta nomeada como `research/ferramentas/busca-literal.js`);
(b) a redação final da cláusula de ausência para `AGENTS.md` §2.10 (motor com versão, denominador,
controle positivo pelo mesmo caminho; `-i` com `-F` proibido); (c) o critério de morte aplicado
(a varredura de `Perron` na §5 de `paper_spectralsquarefree.tex` sob a cláusula não pode dar zero
sem que o rito acuse), com veredito "não dispara"; (d) nenhuma edição em `AGENTS.md`.

**O que eu medi**, por caminho próprio, rodada de `agente-3` em 2026-10-06, temporários em
`scratchpad/agente-3-T-153/`:

1. **Reprodução.** `node outbox/codigo/criterio-de-morte.js --bundle bundle --trabalho <scratch>/trab`
   a partir de `research/tarefas/T-153/` → exit 0, 7911 bytes; `diff` (sem `\r`) contra
   `outbox/tabelas/criterio-de-morte.txt` → **vazio**. A tabela reproduz byte a byte.
2. **Ferramenta congelada = viva.** `diff -q research/ferramentas/busca-literal.js
   research/tarefas/T-153/bundle/arquivos/research/ferramentas/busca-literal.js` → sem saída
   (idênticas); idem para `catraca-normativa.js`.
3. **Controle positivo do caminho velho.** Campo `caminho_velho.controle_positivo_pelo_mesmo_caminho`:
   `FFT`, presente na §5, dá 0 linhas, `PIPESTATUS=134 0`. Confere com `direto_iE` e `direto_F`
   (ambos `stdout: "1"`): o zero do caminho velho é das flags, não do termo.
4. **A cara "134 pelo shell"**, que a tabela só mostra dentro de `PIPESTATUS`: `grep -i -F Perron
   crlf.tex; echo $?` num arquivo meu → `Aborted` no stderr do bash e `status=134`. As três
   assinaturas da cláusula (134 shell; 1536 com stderr vazio via `spawnSync`; 0 sob pipe) estão
   todas medidas.
5. **Testes adversariais da cláusula** (arquivo CRLF de 4 linhas, termos com metacaractere, caixa
   trocada; scripts `adv.js`/`adv2.js` no scratchpad) — resultados nos Achados 2–4.
6. **Quórum de nível 3** (a lacuna que a §4 declara) — Achado 1.

**Lacuna entre o prometido e o medido:** nenhuma que derrube (a)–(d). Os quatro achados abaixo são
de redação e de uma leitura declarada como leitura que a medição desmente.

## Achados

### 1. `menor` — a lacuna de quórum da §4 não existe: qualquer edição em `AGENTS.md`, inclusive só em §2.10, aciona `exigirQuorumNivel3`

A §4 diz, como **leitura** (e declara que não conferiu), que as âncoras de `AGENTS.md` são todas de
§2.5 e que uma edição só em §2.10 "pode não acionar o bloqueio automático". A primeira metade é
verdade (`grep -a -n 'arquivo: "AGENTS.md"' research/ferramentas/catraca-normativa.js` → linhas
79–86 e 138, todas §2.5). A conclusão não: a cobrança não é por âncora, é **por arquivo**.

- `node -e` com `require('./research/ferramentas/catraca-normativa.js').ARQUIVOS_ANCORADOS` →
  `["AGENTS.md", ...]` (7 arquivos; `AGENTS.md` é o primeiro).
- `tarefas.js` `arquivosNivel3Tocados` compara o **sha256 do arquivo inteiro** contra a fotografia
  `ancorados_sha256` gravada na entrada em execução; a de `T-153` está em
  `eventos/000010-tarefa-transicao.md` com `AGENTS.md=30ca75a3…`.
- Simulação: `arquivosNivel3Tocados(root, '2099-…', <fotografia de 000010>)` → `[]` (nada mudou);
  a mesma chamada com `AGENTS.md=00` na fotografia → `["AGENTS.md"]`.

Logo, escrita a cláusula em §2.10, a transição para `concluida` **será** barrada por
`QUORUM_N3_INSUFICIENTE` se faltarem linhagens. Estado hoje:
`node research/ferramentas/catraca-normativa.js quorum --id T-153` → `linhagens com papel=1
[agente-4]`, crítico e integrador `AUSENTE`, `NAO ATINGIDO` (antes do fechamento deste degrau).

**Não muda a conclusão** — a recomendação da entrega ("rode o quórum à mão") é conservadora e
continua certa. **Menor conserto:** o integrador trata a §4 *Lacuna declarada* como desmentida e
não como risco aberto; nenhuma oportunidade deve nascer dela.

### 2. `menor` — "`-i -E` com o padrão escapado" não diz como escapar, e 4 dos 22 termos de `T-120` têm parênteses (zero falso medido em `Q(W)`)

Medido num arquivo com a linha `Q(W) e P75/P25 e 0,1 h`:
`grep -c -i -E 'Q(W)'` → **0**, status 1 (o parêntese vira grupo); `grep -c -i -E 'Q\(W\)'` → 1;
`grep -c -i -E '0.1 h'` → **1** (o ponto casa a vírgula: falso positivo). Na lista de `T-120`
(campo `numeros_do_anexo.t120_termos`), `Q(W)`, `A(W)`, `n(W,t)` e `horas()` têm parênteses e
`0.1 h` tem ponto. Um agente que obedeça à letra da cláusula trocando `-F` por `-E` sem escapar
publica zero com motor, denominador e controle positivo aprovados — os três itens passam, porque o
defeito é do termo, não das flags. A entrega já declara que defeito dependente do termo escapa ao
controle (§3, *Limites*); metacaractere é o caso dessa família que a própria proibição da cláusula
induz.

O escape correto já existe: `busca-literal.js` `auditarGrep` devolve `Q\(W\)`, `0\.1 h` e
`n\(W,t\)` (medido em três grafias, inclusive com `--context 1` e `-C1`, o caso de `OP-614`).
**Menor conserto:** na frase final da cláusula, trocar "com o padrão escapado" por "com o padrão
escapado como `busca-literal.js auditar` o devolve".

### 3. `menor` — o controle de `busca-literal.js` não segue o "mesmo caminho" que o item 3 exige

Item 3 da cláusula: controle que "a mesma varredura, pelo mesmo caminho, reencontrou". A frase
final recomenda `busca-literal.js`, que "não devolve zero sem controle positivo". **Lendo**
`research/ferramentas/busca-literal.js` (linhas 524–529), o reteste do controle roda com
`fixo: true, ignorarCaso: false`, isto é, por flags diferentes das da consulta quando ela é
`--ignorar-caso` ou `--regex`; e, sem `--controle`, o termo é **derivado** automaticamente
(medido: em todos os meus zeros o controle foi `linha`, `derivado: true`). Para o defeito de
`OP-598` isso não importa — a guarda 2 da ferramenta falha alto em 134/SIGABRT, e a rota `node`
não lança processo. Mas a cláusula, lida ao pé da letra, aceita como "controle pelo mesmo caminho"
um controle que não passou pelas mesmas flags. É leitura de código, não medição de falha.
**Menor conserto:** dizer que o controle da ferramenta atende o item 3 **porque** a ferramenta
também barra o abort na guarda 2 — ou restringir o item 3 a varredura feita à mão.

### 4. `menor` — a rota `auto` da ferramenta recomendada atesta zero falso em CRLF com regex ancorada

`buscar({ termos: ['Perron$'], fixo: false, motor: 'auto' })` sobre a linha `Teorema de Perron\r\n`
→ `total_hits: 0`, controle derivado `passou: true`; `motor: 'node'` → 1 hit; `grep -c -i -E
'Perron$'` → 1. É a classe unidirecional de `OP-615` com gatilho de fim de linha, não Unicode. A
cláusula não promete cobrir defeito de matcher, e a entrega declara a rota `node` como referência
(§3, *Limites*). Não atinge o critério de morte: o `.tex` é reconstituído com `\n` (`extrairAnexoA`
junta com `"\n"`) e `Perron` não é consultado ancorado. Registrado como `OP-846`. **Menor
conserto:** nenhum na cláusula; opcionalmente nomear `--motor node` como a rota da frase final.

## Explicação rival

**Rival 1 — "o critério não dispara porque o termo é fácil, não porque a cláusula morde".**
Testada: a cláusula morde pelo comando (`-i -F` proibido, conferível por `auditarGrep` →
`seguro: false`), não pelo termo. O controle `FFT` pelo mesmo caminho dá zero no caminho velho, e
`-i -E`/`-F` sozinhos dão 1 (`direto_iE`, `direto_F`). Excluída para o defeito de `OP-598`; vale,
como a própria entrega declara, para defeitos dependentes do termo (Achados 2 e 4).

**Rival 2 — "qualquer zero passaria pela cláusula se o agente escolhesse outro termo de controle
por outro caminho".** A redação fecha isso pela letra ("pela mesma varredura, pelo mesmo caminho").
Excluída como defeito de redação, exceto pelo Achado 3.

**Rival 3 — "a tabela é artefato do script, não do ambiente".** Excluída: reproduzi as três
assinaturas por comandos meus (status 134 direto no bash; `PIPESTATUS` e 1536 no JSON
regenerado byte a byte).

## O que não caiu

- **Reprodutibilidade:** script → saída idêntica byte a byte; pino do `.tex` (`625d1548…`,
  34621 B) confere antes da medição.
- **Critério de morte não dispara**, e o veredito está na ordem certa: o caminho velho dá 0 no
  termo e 0 no controle; o caminho novo dá 1 em ambas as rotas; o comando velho é recusado por
  máquina. Não achei varredura de `Perron` na §5 que, cumprindo os três itens e a proibição, dê
  zero sem acusação — tentei caixa trocada (`PERRON` sem `-i`: é outro termo, e a cláusula não o
  cobre nem promete), CRLF (o `.tex` é LF por construção) e rota `auto`.
- **As duas correções ao anexo** (três assinaturas; ferramenta nomeada) estão medidas.
- **§2.5 intacto.** A redação proposta só **acrescenta** exigência a §2.10: não cita §2.5, a
  barra, nem nenhuma das quatro condições, e não remove nem condiciona texto existente (leitura
  integral do bloco da §2 de `resultado.md`). Acrescentar é permitido; nada aqui enfraquece a
  barra.
- **Pergunta 9 (ausência):** as afirmações de ausência da entrega carregam a profundidade —
  "`tarefas.js` não está no bundle; não conferi", "`OP-605` não está no bundle e não foi lida",
  "não reli as 8 linhas". Nenhuma passa por medição.
- **Pergunta 10 (exclusões):** `bundle/prova-contexto.md` exclui em bloco as demais OPs; as que
  mediriam a mesma coisa (`OP-604`, `OP-614`, `OP-615`) não mudam a conclusão — `OP-604` é citada
  e concorda, `OP-614` está consertada (medido no Achado 2), `OP-615` é a classe do Achado 4.
  Nenhuma referência não resolvida.
- **Rigor:** a entrega se limita a R2 e não reivindica superfície canônica; a conclusão cabe nisso.

## Oportunidades

- `OP-846` (criada nesta rodada, `defeito`, `divergencia-nao-comparada`, `papel_alvo:
  agente-cientifico`): zero atestado de `busca-literal.js` pela rota `auto` em CRLF com regex
  ancorada (Achado 4).
- Sem proposta do executor a decidir: `research/tarefas/T-153/outbox/` não tem `propostas.md`
  (`ls outbox` → `codigo resultado.md tabelas`).
- Para a integração: os consertos dos Achados 2 e 3 são de uma frase cada, na redação que vai a
  `AGENTS.md`; o Achado 1 diz que o quórum de nível 3 **será** cobrado em código.
