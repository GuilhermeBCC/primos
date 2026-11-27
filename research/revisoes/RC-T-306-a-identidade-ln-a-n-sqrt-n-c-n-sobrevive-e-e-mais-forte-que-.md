---
id: RC-T-306
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-306
ator: critico-t306
severidade: maior
estado: aberta
origem: T-306
criado_em: 2026-11-27T16:36:47-03:00
atualizado_em: 2026-11-27T16:50:00-03:00
---

# RC-T-306 — A identidade ln A_n = sqrt(N) C(N) sobrevive e e mais forte que a ressalva do executor (script e preprint provam a definicao), mas o 1,14 foi lido errado e a ausencia nao seguiu a 2.10

## Contrato e execução

**Prometido** (`tarefa.md`): ler a definição de `A_n` em C-091 (dossiê, origem legada, script); provar a identidade ou a diferença exata; medir em 4+ escalas; recalcular `(1-sqrt2) zeta(1/2)` e dar a frase de correção de OP-982. Critério de morte: dispara se `ln A_n = sum_{p<=sqrt(2n)} v_p ln p` exatamente.

**Medido por mim** (nenhum parecer anterior reutilizado; scripts próprios em `scratchpad\t306-critico\`):

- `node research/tarefas/T-306/outbox/codigo/t306-medicao.js <scratch>` (node, mesma versão do output) reproduziu a saída: `sha256sum` e `cmp` iguais a `tabelas/t306-medicao.saida.txt` (`62343d09...`). `t306-op982.js` idem (`e52bb253...`, `cmp` igual). Os `sha256` dos dois `.js` conferem com o `resultado.md`.
- Prova de `prova.md`, linha a linha: (i) `N!/(n!)^2 = binom(2n,n)`; (ii) Legendre dá `v_p = sum_j (floor(2n/p^j) - 2 floor(n/p^j))`; (iv) multiplicar por `ln p` e somar no mesmo conjunto. Correta. Independente: `crit1.js` (BigInt, fatoração completa de `binom(2n,n)`, rota diferente da do executor): `n = 1..300, 2048, 4096, 5000, 12500`, 304 valores, 0 divergências de `ln A_n`; e `n <= 5e4` com `2n = p^2`, `p` primo: só `n = 2`.
- OP-982: o produto `(1-sqrt2) zeta(1/2) = 0.6048986434216` e a soma `1.1048986434216` reproduzem; `grep -n "1.1048986" research/evidencias/brain/C-091/evidencia.md` (GNU grep 3.0, 1 arquivo, `sha256` do dossiê `35420c9b...`) devolve as linhas 29, 53, 54, 60, 66, 71, 81, como diz o executor. A linha 29 é a do enunciado; a linha 53 já registra a correção (nota de T-288), o que o executor reconhece.

Lacuna: a identidade é verdadeira e o veredito `passou` se sustenta. As lacunas estão nas ressalvas e na anomalia (achados 1 a 3).

## Achados

**1. maior — a ressalva de proveniência ("não está provado que seja byte a byte o script citado por C-091") é provável, e a definição tem uma segunda fonte que o bundle deixou de fora.**

- `git show 329f324e^:legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/06_central_binomial_factorization.py | sha256sum` devolve `9d157ebe2a55e96a5b6ea133bb67350f47368957e4efbbf874b3d826f5777e46`, igual ao da cópia de T-144 (`sha256sum research/tarefas/T-144/outbox/codigo/06_central_binomial_factorization.py`). Esse é **exatamente** o caminho que `P-012/PROPOSTA.md` (linha 45, `C-091`) cita como "Arquivo de validação". O mesmo hash vale para `legacy/brain/propostas_arquivadas/P-012_.../06_central_binomial_factorization.py` e está declarado em `research/tarefas/T-144/outbox/tabelas/manifesto-proposto.csv`, linha 38 (`sha256_catfile_confere=true`). `git ls-tree -r --name-only 329f324e^` (motor: git, 1 commit, antes da exclusão de `legacy/`) lista os dois caminhos.
- O preprint `artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md` (`sha256` `00d9e54b...`, linhas 35 a 41) define `A_n = prod_{p<=sqrt(2n)} p^{v_p}` e `B_n = prod_{sqrt(2n)<p<=2n} p^{v_p}`, com `binom(2n,n) = A_n B_n`, e na linha 77 registra `ln(A_n) = 517.1737` em `n = 10^5`. O executor mede `517.173715369` em `n = 1e5` e o meu `crit3.js` dá `517.1737`. Esta é uma segunda fonte, independente do script, da **definição** e de um **número** de `A_n`.
- O preprint nunca esteve no bundle. `grep -n "artigos" research/tarefas/T-306/bundle/prova-contexto.md` não devolve linha, e `manifesto-montagem.md` não o lista nem exclui (pergunta 10 do papel). Aqui a omissão **não** muda a conclusão: ela a reforça.
- Consequência: a frase que o veredito pode carregar é "`ln A_n = sum_{p<=sqrt(2n)} v_p ln p` é a definição do script `06_central_binomial_factorization.py` citado por P-012 e C-091 (`sha256` conferido no git antes da exclusão de `legacy/`) e do preprint legado em `artigos/`; logo `ln A_n = sqrt(N) C(N)` de C-113". Não precisa do recuo "identidade com a cópia de T-144".

**Menor conserto:** substituir a ressalva de `resultado.md` §1 e §7 pela frase acima, com os dois comandos.

**2. maior — a anomalia "1,14" foi lida como `n`, e sua origem não é "não-verificada"; a proposta 1 se apoiava nessa leitura.**

- O lab diz `N = 10^4 .. 3.10^6` (`research/labs/p007-lei-parabolica-r3/lab.md`, linha 183, "medição robusta de `C(1/2,N)` estabiliza em ~1,14"), e `N = 2n`; o dossiê C-091 escreve "n≤3M". `resultado.md` §6.1 compara a 11 pontos escolhidos (`n = 3e6` dá `1.1179454`) e conclui "nao ha `n` que de 1,14".
- `node crit1.js` (soma de `v_p ln p` por Legendre, passo 997, `N = 1e4..3e6`, 1500 valores de `n`): média `1.14112`, mediana `1.13963`, mín `0.91093`, máx `1.38828`. Passo 1999, `n = 1e4..3e6`, 1496 valores: média `1.13842`, mediana `1.13731`. O "~1,14" é **compatível** com a média ou mediana de `ln A_n/sqrt(2n)` na janela. Não afirmo que foi essa a estatística do lab (o script do lab não está em `experimentos/`, só `forma-fechada-ruido*`); afirmo que ela se regenera por comando.
- `research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md`, linha 87, já atribui o "~1,14" ao termo `N^(-1/6)`. A leitura do executor ("origem nao-verificada") ignora essa nota, que está no mesmo lab que o bundle incluiu.
- Efeito: o `resultado.md` §6.1 e a proposta 1 de `propostas.md` apresentam como defeito uma leitura de ponto onde o lab fala de janela. Recusei a proposta 1 (abaixo). A conclusão da tarefa não depende disso.

**Menor conserto:** reescrever §6.1 como "1,14 é compatível com a média e a mediana na janela `N = 1e4..3e6` (comando: ...) e com o termo `N^(-1/6)` já registrado; `N` e não `n`".

**3. menor — a ausência "só esta cópia existe" (§1 do resultado) não segue AGENTS 2.10.**

O executor nomeia o motor (`Glob`), mas não dá denominador nem controle positivo; e o próprio registro de exclusões do manifesto diz que o nome do arquivo aparece em prosa em REGISTRY, dossiê C-091 e P-012. `find . -path ./.claude -prune -o -name "06_central*" -print` devolve só T-144 e a cópia do bundle (o `.claude/worktrees` tem cópias de documentos, sem o `.py`), mas a prova de proveniência do achado 1 vem do git, que o executor não usou. Sem nenhum efeito de mérito.

**4. menor — a observação em `prova.md` (iii) sobre ponto flutuante é incompleta.**

O texto diz que `p <= math.sqrt(N)` só difere de `p <= isqrt(N)` se `sqrt N` for inteiro mal arredondado, e que `p^2 = 2n` exige `p = 2`. Falta o caso `N = p^2 - 1` com `p` grande: `node crit2.js` mostra `Math.sqrt(p*p-1) >= p` para `p = 67108879` (menor primo achado a partir de 1e6), isto é `n = 2251800820318320`, e para `p` vizinhos. Para o script `06` (`n` de 100 a 100000) e para as 11 escalas medidas (a maior `n = 4e15`; a checagem `setDifere` do executor varre `p` em `(r, floor(sqrt)+2]` e deu 0) isso não ocorre; a identidade matemática (raiz real) não é afetada. É erro de escopo da observação, não da prova.

**Menor conserto:** trocar a observação por "a comparação em ponto flutuante do script poderia incluir um primo extra se `N = p^2 - 1` e `p >= 67108879`; fora do domínio do script e das 11 escalas".

**5. menor — desvio declarado: `cmp` do dossiê C-091 contra o disco depois do congelamento.** Está no `resultado.md` §7, declarado, com efeito de mérito nulo (confere o próprio bundle). Registro para o integrador julgar o rito; não é achado de mérito.

**6. conferência de números (pergunta do despacho).** Cada número de `resultado.md` §§3 a 5 está nos dois `tabelas/*.saida.txt` (reproduzidos acima) ou no comando `grep -n` do §4. O único valor sem comando do próprio executor é o "1,14", que é citação do dossiê (achado 2). O `resultado.md` não menciona o hook `numeros-sem-fonte.js`; não posso conferir o que ele bloqueou pelo texto entregue, e não encontrei número sem script.

## Explicação rival

A mais barata para "`ln A_n = sqrt(N) C(N)` com diferença 0 em 11 escalas" é que as duas coisas **são a mesma soma** com nomes diferentes: os conjuntos de primos coincidem e `v_p(N!/(n!)^2) = v_p(binom(2n,n))`. É exatamente o que `prova.md` afirma, e não é rival: é a conclusão. Rival de leitura de `B_n`: (a) literal da prosa de P-012 (`prod p` em `(sqrt(2n), 2n]` com todos os primos, `v_p` ignorado): `ln A'` negativo em 5 escalas (`-520.4611` em `n = 1e3`, `-6128518.9400` em `n = 1e7`; saída do executor, reproduzida), logo inviável; (b) terceira leitura, "parte de expoente `>= 2`" ou "maior quadrado": `node crit3.js` dá `ln(parte v_p>=2)/sqrt(N) = 0.926, 0.731, 0.613, 0.609, 0.678, 0.640` e `maior quadrado = 0.882, 0.711, 0.598, 0.594, 0.672, 0.632` em `n = 1e4, 1e5, 1e6, 3e6, 1e7, 1e8`, perto de `eta(1/2) = 0.6049` (Sárközy/Sander, no dossiê), longe de `C = 1.1049`; e o enunciado de C-091 escreve `C = 1/2 + eta(1/2)`, que inclui a parte `1/2` dos primos pequenos com `v_p = 1` (`0.42 a 0.51` em `crit3.js`, T-291 `0,49992`). Logo (b) não é a definição de C-091. A definição do preprint (`artigos/`, linhas 35 a 41) é a do script.

## O que não caiu

- A identidade `ln A_n = sqrt(N) C(N)`, por Legendre, e a diferença exata 0 (reproduzida por scripts do executor e por `crit1.js`, rota BigInt própria).
- `(1-sqrt2) zeta(1/2) = 0.6048986`, `1/2 + (1-sqrt2) zeta(1/2) = 1.1048986`; OP-982 não morre; a frase de correção proposta (`C = 1/2 + eta(1/2) = 1/2 + (1-sqrt2) zeta(1/2) = 1.1048986`) está certa.
- A leitura "numericamente `o(sqrt n)`" da última coluna é medição declarada como tal; não vira prova do limite, que continua condicional (C-113).
- O resultado não afirma ineditismo nem ausência externa.

## Fontes dos números deste parecer

[relato: saída dos scripts do crítico, em `C:\Users\guilh\AppData\Local\Temp\claude\0a824a9529cd4241\872ed86d-6b7d-4e5c-88e1-210d20e5c593\scratchpad\t306-critico\`, fora do repositório, regeneráveis com `node <script>` e sem argumentos] `crit1.js` (`sha256` `919d3e57...`, saída `crit1.saida.txt` `db69c32f...`: 304 divergências 0; janela do 1,14: média 1.14112, mediana 1.13963, mín 0.91093, máx 1.38828 em 1500 `n`; 1496 `n` dão média 1.13842, mediana 1.13731); `crit2.js` (`7ba73104...`, `p = 67108879`); `crit3.js` (`a2e71124...`, saída `269a5982...`, inclui 517.1737). [relato: valores do executor, não recalculados por mim fora da reprodução por `cmp`] 1.1048986434216, 517.173715369, 1.1179454. [relato: valor de T-291 citado no dossiê C-091, não conferido aqui] 0,49992.

## Oportunidades

- Onde a nota vai (para o integrador): C-113 é claim nativo, e não está em `research/migracao/propriedade.md` (`grep -n "C-113"` no arquivo não devolve linha); a nota datada em Limitações ("fora do escopo" de `prova.md` §6 item 5 de T-299) pode ir no próprio dossiê. C-091 está em fase `preparada` (`propriedade.md`, linha 181, autoritativo `fontes-legadas/brain/REGISTRY.md`, `sha256` `c11f467a...`): a nota datada vai no dossiê equivalente, `research/evidencias/brain/C-091/evidencia.md`, como as de T-288, T-290 e T-298, sem tocar o enunciado, `estado_epistemico`, `rigor` nem `legado_*`. A correção do enunciado (linha 29) só vale no `REGISTRY` legado e depende da fase; não aplicável agora.
- Registrar a proveniência por git do script 06 (achado 1) na nota de C-091, para que a identidade seja citada sem a ressalva.
