---
id: RC-T-304-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-304
ator: critico-t304
severidade: menor
estado: aberta
origem: T-304
criado_em: 2026-11-27T15:16:24-03:00
atualizado_em: 2026-11-27T15:16:24-03:00
---

# RC-T-304-r2 — r2: os sete consertos entraram e reproduzem (552/543/0/9, ensaio PASSOU); B3 e B14 fechados; o criterio dos 9 pedacos nao ve barra antes de pipe; nenhum bloqueante

## Contrato e execução

Prometido na reentrega: os sete consertos pedidos por `RC-T-304` (achado 1 `every`; B3 invertido; "basta um"/"id se repete" retirados; oito campos como texto não vazio com B14; `celula()` na espinha com teste de pipe; `process.env.ESPINHA` retirado; limite do achado 3 declarado em §11 do protocolo e no schema). Entregue: 6 diffs, `resultado.md` refeito, ensaio de 12 fixtures da guarda, `propostas.md` com 4 entradas. Cada conserto conferido abaixo, pela letra.

**Profundidade da leitura (AGENTS 2.11):** só fonte interna, lida inteira: `guardas-superficie.diff.txt`, a parte `celula`/`renderizarNativos` de `projetar.diff.txt`, as linhas novas de `claims-nativos.test.diff.txt`, as notas de `claim-nativo.diff.txt` e `evidencia.schema.diff.txt`, `resultado.md` §§1-3. Nenhuma fonte externa; perguntas 9 e 10 sem objeto novo.

**Comandos** (Node v26.7.0, git 2.47.1.windows.2; sem `grep -i -F`; sem commit; nada escrito fora de `research/revisoes/`, `research/oportunidades/` e transições):
- Cópia NOVA `scratchpad/t304-critico/r2` com `.git` clonado (`ensaio-t304.js preparar`: `sha256` LF do ensaio `4dabd3c4...` = o declarado); `git apply -p1 --check` e `apply` nos 6 diffs, exit 0 nos seis.
- `node test/run.js` na cópia, `run_in_background`: **tests 552, pass 543, fail 0, skipped 9**, exit 0 — igual ao declarado.
- Ensaio `preparar` + `provar` em segunda cópia nova (`r2b`): `Veredito do ensaio: PASSOU`, exit 0; a linha do pipe aparece com `pedacos ... = 9 (esperado 9)`.
- Ataques: `ataques-guarda2.js` (B0-B14 + N1-N4) e `ataque-espinha2.js` sobre as ferramentas da cópia `r2`.

## Achados

1. **menor — o critério "9 pedaços para 7 células" é cego a barra antes de pipe, e `celula()` não escapa a barra.** `celula()` faz `.replace(/\|/g, "\\|")` sem escapar `\` antes, e o teste conta pedaços com `split(/(?<!\\)\|/)`, a mesma suposição. Ataque `ataque-espinha2.js`: `estado_epistemico: "a\\|b"` (valor `a\|b`) → célula `a\\|b`; o critério do teste dá **9** (passa), um divisor que consome o par `\\` (estilo CommonMark/markdown-it) dá **10** pedaços, ou seja a linha deslocaria uma coluna. O cmark-gfm só trata `\|` como escape, então nele talvez fique certo; não há renderizador no repositório e não instalei nenhum, então **a legibilidade no Markdown renderizado NÃO foi verificada**: li a saída (`| \`C-301\` | nativa | apoiado \| confirmado \| \`x\` | R3 | ok | ativo | T-900 |`), que está correta como texto. Para o caso comum (pipe simples, `fim com barra\`, HTML, link) o critério e o escape batem: 9 por ambos os divisores. Conta de 9 pedaços: `| a | b | c | d | e | f | g |` tem 7 células e 9 pedaços (um vazio antes e um depois), certa como contagem para pipe simples; só não prova nada sobre barra. **Menor conserto:** escapar `\` primeiro (`replace(/\\/g, "\\\\")` antes do pipe) e contar com o divisor que consome o par. Não bloqueia: o valor vem de campo de front matter, e `\|` literal em `estado_epistemico` não é vocabulário real.

2. **observação — `rascunho_sha256` só de dígitos é rejeitado.** O parser devolve `Number` para 64 dígitos (N1 → "sem campo rascunho_sha256"). Um sha256 legítimo só de dígitos tem probabilidade da ordem de 1e-13 (cálculo, (10/16)^64); o C-113 real tem letras e passa. Registro, sem conserto pedido.

3. **observação — o `every` vale para arquivos cujo nome começa por `<parecer_merito>-`.** Parecer com o mesmo `id` em arquivo de outro nome não é visto (N4 → 0 achados). Pré-existente (o filtro `startsWith` é anterior a T-304), e fora do contrato. Registro.

## Explicação rival

A rival para "os consertos entraram" é **o executor ter apenas reescrito o texto e mantido o `some`**. Excluída por execução: B3 que dava 0 achados agora dá 1 (`ator_critico crit-b difere do ator do parecer RC-T-804 (crit-b, exec-a)`), e B14 (`ator_executor` vazio) idem (`sem campo ator_executor`). Para o item de tabela, a rival "o teste de pipe prova legibilidade" não vale: ele prova contagem de pedaços, não renderização (achado 1).

## O que não caiu

- **Conserto 1 (`every`):** B3 reprova 1 achado; B2, B1, B4, B7-B9, B12, B13 seguem acusados; B0 (controle) 0 achados. Teste B3 invertido e variantes existem (`claims-nativos.test.diff.txt` linhas B3, B3 inverso, B3 controle com dois do crítico passando).
- **Conserto 3:** `git grep -n -i -E "basta um|se repete" -- ` não aparece nos 6 diffs como justificativa; o texto agora diz "isso vale para todo parecer" com a medição (0 repetidos, `uniq -d`). A medição é minha, reproduzida no parecer anterior (382 ids; a reentrega cita 383 porque `RC-T-304` já existe).
- **Conserto 4 (campos não vazios):** B14 e N2/N3 reprovam; o C-113 real passa (guarda 0 achados no ensaio).
- **Conserto 6:** `grep -n "process.env\|ESPINHA" *.diff.txt` só acha `ESPINHA` como constante e ids de projeção; o `require` do teste é relativo.
- **Conserto 7:** o limite do achado 3 está em §11 do protocolo ("texto cru ... `Exec-A` ou uma lista num evento forjado escapam") e no schema ("comparado como texto, sem normalizar caixa nem tipo"); B5 e B6 continuam passando, como declarado.
- **Reprodução:** 6 de 6 diffs aplicam; 552/543/0/9; ensaio PASSOU; legados com `sha256` IGUAL.
- **Critério de morte da tarefa:** não dispara; nenhum item toca `validar.js`; C-113 e legados com 0 achados.

## Oportunidades

Proposta 4 de `propostas.md` (defeito de tipo de campo, achados 2, 3, 4 do parecer anterior): recusada por `propor.js confirmar --aceitar nenhuma`, porque 2 e 4 foram corrigidos nesta entrega e 3 está declarado. OP-1016 segue válida só quanto ao formato de `rascunho_sha256` (a parte de campo vazio foi resolvida por T-304); OP-1017 (Wikilink) intacta.

**Para o integrador, em ordem:** (1) aplicar os 6 diffs de `tabelas/*.diff.txt` na ordem alfabética, com `git apply -p1 --check` antes (todos aplicam limpos hoje); (2) criar as duas entradas de histórico (`claim-nativo.md` e `evidencia.schema.md`), com os motivos de `resultado.md` §3, mais a ressalva `every` e o Wikilink omitido de propósito no schema; (3) `npm run research:preflight` e `node test/run.js` (esperado 552/543/0/9 + os testes que existirem no repositório real); (4) fechar OP-1008, OP-1006, Z-105, Z-106, OP-1005 (esta com a ressalva de que o C-113 real não dispara o `renderIndex`); (5) o achado 1 deste parecer pode ir como oportunidade ou conserto posterior: a conferência de barra não muda nenhum resultado de hoje. Não é preciso devolver.
