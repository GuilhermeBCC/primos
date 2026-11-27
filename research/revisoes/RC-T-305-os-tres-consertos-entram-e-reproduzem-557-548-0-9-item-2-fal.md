---
id: RC-T-305
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-305
ator: critico-t305
severidade: menor
estado: aberta
origem: T-305
criado_em: 2026-11-27T15:58:52-03:00
atualizado_em: 2026-11-27T15:58:52-03:00
---

# RC-T-305 — os tres consertos entram e reproduzem (557/548/0/9); item 2 falha alto com .git vazio; filtro de MANIFESTO.md e case-sensitive; proposta de escape em historico.js e montar-contexto.js nao procede (ida e volta 16 de 16); nenhum bloqueante

## Contrato e execução

Prometido (`tarefa.md`, 3 itens): (1) allowlist da outbox derivada do contrato sem liberar caminho arbitrário; (2) E3.7/E3.8 pulam com motivo escrito sem `.git` e rodam no repositório real; (3) `celula()` escapa `\` antes de `|`, com teste de divisor que consome o par. Entregue: 5 diffs, `resultado.md`, `propostas.md` (3 entradas), ensaio `codigo/ensaio-t305.js`. Os três itens foram conferidos pela letra e reproduzem; a lacuna está nos achados.

**Profundidade da leitura (AGENTS 2.11):** só fonte interna, lida inteira (`resultado.md`, `propostas.md`, os 5 diffs, o ensaio, `section`/`validOutboxPolicy`/`validateOutboxWrite`/`splitRow`/`readEntries`). Nenhuma fonte externa; perguntas 9 e 10 sem objeto novo (a entrega não afirma ausência nem ineditismo; o bundle declara as saídas do contrato, e a exclusão não muda a conclusão).

**Comandos** (motor: node v26.7.0, git 2.47.1.windows.2, win32; sem `grep -i -F`; sem commit; nada escrito fora de `research/revisoes/`):
- Cópia NOVA `scratchpad/t305-critico/c1` por `ensaio-t305.js preparar` (saída `{"clonou":true,"rastreados":28122,"copiados":28113}`, `.git` clonado). `git apply -p1 --check` e `apply` nos 5 diffs: 5 de 5 ok; os 4 `sha256` citados em `resultado.md` batem com `sha256sum` (o do `montar-contexto.test.diff.txt` não é citado no `resultado.md`, só em `diffs-sha256.txt`). `--check` também passa contra o repositório real.
- `node test/run.js` na cópia, em segundo plano: **tests 557, pass 548, fail 0, skipped 9**, exit 0. Igual ao declarado.
- `ensaio-t305.js allowlist`, `espinha` e `contra`: exit 0, 0 e 0; a contra-prova dá `tests 4, pass 0, fail 4` com as ferramentas originais.
- Ataques escritos por mim, em `scratchpad/t305-critico/ataque1.js` a `ataque5.js`, rodados na cópia (ataque1 a 3) e no repositório só-leitura (ataque4 e 5).

## Achados

1. **menor — o filtro que reserva `MANIFESTO.md` é sensível a caixa.** `saidasDoContrato` compara `politica === "MANIFESTO.md"`. Comando `ataque1.js`: `outbox/manifesto.md` → `["manifesto.md"]`, `outbox/Manifesto.MD` → `["Manifesto.MD"]`, `outbox/RESULTADO.md` → `["RESULTADO.md"]`. No `planContext` real (`ataque2.js`) os três entram em `outbox_opcional` e `validateOutboxWrite` os **permite**. Em NTFS, `RESULTADO.md` e `resultado.md` são o mesmo arquivo, então um nome opcional aponta para arquivo que já é obrigatório. **Efeito medido: nenhum.** `MANIFESTO.md` vive em `bundle/outbox/` e `validateOutboxWrite` grava em `<tarefa>/outbox/` (`ataque2.js`: `mesmo arquivo ... false`, `task outbox: []`); então o nome reservado não protege nada que a escrita alcance. Mas o critério de morte diz "sem afrouxar", e uma guarda por nome reservado que um `toLowerCase` contorna é guarda mal escrita. **Menor conserto:** comparar sem caixa (`politica.toLowerCase() === "manifesto.md"`) e descartar nome que já está em `outbox` ou `saidasDoPapel` sem caixa. Não bloqueia.

2. **menor — o contrato pode liberar escrita de nome que ele mesmo manda NÃO entregar, e nomes de dispositivo do Windows.** `ataque1.js`: `"Nao entregar prova.md."` → `["prova.md"]`; `"nao crie prova.md"` idem; `outbox/nul.md` → `["nul.md"]` (no Windows `NUL.md` é o dispositivo `NUL`, a escrita some); `outbox/.md` → `[".md"]`; `outbox/MANIFE~1.MD` entra. Tudo é permissão **opcional**, e o autor do contrato é quem a concede, então não há caminho arbitrário nem escrita fora de `<tarefa>/outbox/`. É o preço declarado da lista fechada por palavra; `resultado.md` §6 já diz que o nome em prosa vale como menção. Registro. **Menor conserto:** nenhum exigido; se quiser, recusar nome base reservado do Windows e nome que começa por `.`.

3. **menor — a proposta 1 de `propostas.md` (escape de `\` em `historico.js:62` e `montar-contexto.js:995`) NÃO procede como defeito.** Medida: o leitor de cada tabela é o par do escritor. `historico.js` `readEntries` parte em `/(?<!\\)\|/` e desescapa `\|`; `splitRow` de `montar-contexto.js` faz o mesmo. Ida e volta REAL com 8 valores hostis (`a|b`, `a\|b`, `a\\|b`, `fim\`, `||`, `a\||b`, `x\y`, `a\\\|b`): `ataque4.js` (`appendHistory` → `readEntries` do repositório): **8 de 8 voltam idênticos e a contagem de linhas sobe 1 por entrada**; `ataque5.js` (`tableMd` → `splitRow`, funções extraídas do texto de `montar-contexto.js`): **8 de 8**. Pior: escapar `\` só no escritor (o que a proposta sugere por analogia com Z-107) **quebraria** a leitura, porque nenhum dos dois leitores desescapa `\\`. O critério de morte sugerido na proposta usa "divisor que consome o par", que nenhum leitor do repositório usa, então ele não discrimina o defeito real. Z-107 é diferente: o consumidor é um renderizador Markdown externo, e o conserto vale nos dois modelos (item 3 abaixo). `resultado.md` §8 declara a transferência como hipótese não medida, e está certo ao declarar; a medição desfaz a hipótese. **Menor conserto:** recusar a proposta 1 (`propor.js confirmar`).

4. **menor — desvio de rito: busca fora do bundle depois do congelamento.** `resultado.md` §7 declara um `Grep` de `replace\(/\\\|/g` em `research/ferramentas/*.js`, e a instrução da tarefa diz "Use somente o bundle". Pelo meu eixo: o desvio é declarado, tem controle positivo (`projetar-espinha.js:91`) e não alterou nenhum diff; só gerou a proposta 1, que cai pelo achado 3. Conformidade do rito é do integrador. Não afeta o mérito dos três itens.

## Explicação rival

Para o item 1: "o conserto só repete a lista fixa `prova.md`, `evidencia.md`" não vale por inteiro, porque `outbox/<caminho>` entre crases também entra (`dados/saida.dat`, `tabelas/*.dat`), e a contra-prova mostra `pass 0 fail 4` com a ferramenta original. Para o item 2: "o salto esconde falha real" é a rival principal e **não se sustenta**: medi quatro estados da cópia com `node --test --test-name-pattern "T-174 E3"`:

| estado do `.git` | resultado |
|---|---|
| clone completo | tests 8, pass 8, fail 0, skipped 0 |
| ausente | tests 8, pass 6, fail 0, skipped 2 |
| pasta vazia (corrompido) | tests 8, pass 6, **fail 2**, skipped 0 |
| arquivo `gitdir:` (worktree) | tests 8, pass 8, fail 0, skipped 0 |

O salto depende só de a pasta não existir, e `.git` quebrado falha alto. Para o item 3: "só arruma o divisor do teste" é excluída por `ataque3.js`: com o `celula()` novo, 16 valores hostis (inclui `a\|b`, `a\\|b`, `fim\`, `\`, `||`, `a\||b`, `\|\|`) voltam idênticos com 9 pedaços **em dois modelos** de renderizador (um que consome o par; outro à `cmark-gfm`, que parte em `|` sem barra antes e desescapa `\|` antes do inline). No modelo `cmark-gfm` o `celula()` ANTIGO perdia a barra de `a\|b` (virava `a|b`), então o conserto vale também ali, não só no divisor do teste. Modelos escritos por mim a partir do que sei de CommonMark e GFM; nenhum renderizador foi instalado, então a legibilidade em renderizador real não foi verificada.

## O que não caiu

- **Item 1, núcleo:** nenhum nome hostil escapou da pasta de saída. `ataque1.js` devolve `[]` para `..`, `..\`, `/etc`, `C:/`, `**`, `*.md` sem diretório, `outbox/` vazio, `outbox/codigo` (diretório), `:ads`, ponto final, `.git/config`, dois-pontos, vírgula, parêntese, NUL, nome com CRLF, homóglifo cirílico (`pr\u043eva.md`), largura total (`\uff50rova.md`), zero-width, `Prova.MD` (bare é sensível a caixa e cai), bloco cercado sem crase, seção `Notas` e `Objetivo` duplicada. `outbox/a\b.md` vira `a/b.md` (stripTicks), contido em `<tarefa>/outbox/`. O que o nome opcional pode sobrescrever é só o que o contrato nomeia: `<tarefa>/outbox/` não recebe arquivo do fluxo antes do executor (`ls` da outbox de T-305: só entregas). Nada de caminho livre; os curingas são os já aceitos `dir/*.ext`.
- **Item 1, testes:** 18 ataques de caminho e 9 de prosa conferem com as listas do diff; `planContext` + `mountContext` + `validateOutboxWrite` negam `extra.md`, `../fora.md`, `prova.md.bak`, `dados/prova.md`; pesquisa simples não ganha `prova.md`.
- **Catraca:** `ARQUIVOS_N3` tem 6 itens, `montar-contexto.js` não está (`false`), controle `validar.js` `true`. O item 1 podia seguir.
- **Item 2:** `.git` gitfile (worktree) roda 8 de 8; o salto é só por ausência da pasta.
- **Item 3:** `\\|`, `\` no fim e `||` estão cobertos (`ataque3.js`, 16 de 16). `espinha` do ensaio: 0 falhas.
- **Reprodução:** 5 de 5 diffs aplicam, `557/548/0/9` reproduz, contra-prova `0/4`.
- **Critério de morte da tarefa:** não dispara.

## Oportunidades

- Achado 1 e achado 2 podem ir como um único conserto posterior de `saidasDoContrato` (comparação sem caixa e nome reservado do Windows); nada muda nos resultados de hoje.
- Proposta 1 (`propostas.md`): **recusar**, com o achado 3 como motivo escrito. Propostas 2 e 3 (contrato nomeia entregável sem torná-lo obrigatório; registro de fechamento de OP-1010, OP-1012 e Z-107 com ressalvas) ficam para o `propor.js confirmar`; a 3 tem as ressalvas certas, e acrescento a de achado 1 para OP-1010.

**Para o integrador, em ordem:** (1) `git apply -p1 --check` e aplicar os 5 diffs de `tabelas/*.diff.txt`, em qualquer ordem (nenhum toca o mesmo arquivo; `projetar-espinha.js` e `claims-nativos.test.js` já levam a T-304 aplicada no disco); (2) criar as entradas de histórico dos arquivos tocados (`montar-contexto.js`, os 3 testes, `projetar-espinha.js`), com os motivos de `resultado.md` §§1 a 3; (3) `npm run research:preflight` e `node test/run.js` (esperado 557/548/0/9, mais testes que existam no repositório real); (4) fechar OP-1010, OP-1012 e Z-107 com as ressalvas; (5) recusar a proposta 1 de `propostas.md`; (6) o desvio do achado 4 é conformidade, do integrador. Não é preciso devolver.
