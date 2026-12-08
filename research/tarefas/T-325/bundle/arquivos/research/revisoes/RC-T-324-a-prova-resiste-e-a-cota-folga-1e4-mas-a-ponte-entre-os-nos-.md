---
id: RC-T-324
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-324
ator: sub-crit-r
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-12-08T12:54:06-03:00
atualizado_em: 2026-12-08T12:54:06-03:00
---

# RC-T-324 — A prova resiste e a cota folga 1e4, mas a ponte entre os nos reais e o codigo e ambiente que os certificou nao foi conferida


## Contrato e execução

Prometido: decidir se a prova do rascunho (§§2–3) sustenta `choleskyOk=true ⇒ λ_min(Ã) ≥ −B`, e se a folga dos níveis a=112 e a=113 de C1000.9 se reproduz. Medido pelo executor (`outbox/resultado.md`): reexecução, refação da §3, 6000 matrizes n≤7 em racional exato, controle bit a bit de (E), leitura parcial de Rump 2006 e Demmel LAWN 14.

Conferi por conta própria, com comando:

- `node codigo/recalcular-B.js` (a partir de `outbox/`, Node v26.7.0): folga/B = 1,5248e+4 (a=112, n=771) e 1,3850e+4 (a=113, n=809). Conta de ordem de grandeza, à mão: B ≈ (n+2)·u·tr Ã ≈ 7,4e-9 e 8,2e-9, contra folga 1,1e-4. A folga sobra por 4 ordens, então um erro de constante de até ~10^3 em B não mudaria a conclusão numérica.
- Dados: varri `rodada-alvo115.tsv` real (script `node -e` sobre as colunas m, a, status): theta a=112: 47819 nós, max m = 771; theta a=113: 619 nós, max m = 809. Bate com a transcrição do bundle. Fica sem leitura minha o conteúdo dos 11 `falhou` e 77 `grande` (fora do escopo declarado).
- Refiz (a)–(f) da §3 (contagem de fatores em (c) e (d), Perron-Frobenius em (e), Weyl em (f)): não achei desigualdade falsa. O furo de "Ã finita" é real: `node codigo/hipotese-finito.js …` devolve `true` para `[+Inf]` e `[[+Inf,.],[0,1]]` (reexecutei, mesma saída).

Lacuna: o resultado prova e testa **a função `choleskyOk` no ambiente de hoje**. A conclusão que o lab quer (H1 sai de C-114 para os nós do TSV) exige que o `true` de cada nó tenha vindo desta função, com esta aritmética. Isso não foi conferido (achado 1).

## Achados

**1. `maior` — o elo entre "nó certificado no TSV" e "este `choleskyOk`, neste ambiente" é afirmado por leitura e não foi medido.**
Evidências: (i) `git log --format='%h %ad' -- theta-escala.js` mostra um único commit, de 2026-12-03 21:02; o `rodada-alvo115.log` registra retomadas às 20:06 e 20:34 do mesmo dia (`grep -n "===" rodada-alvo115.log`), isto é, **antes** do único commit do arquivo; o `.meta.md` do TSV diz que as 96 primeiras linhas são "da época do código denso". Logo, o código que de fato rodou em parte dos nós não está no git, e ninguém conferiu que `choleskyOk`, o `t = L − 1e-6·L` e o operador de `M` eram os mesmos. (ii) O `.meta.md` do TSV não registra versão do Node, CPU nem número de threads; os controles de (E) foram rodados hoje, em Node v26.7.0 nesta máquina, e a hipótese (E) é sobre a execução de 2026-12-03/05. (iii) Nenhum nó real foi re-fatorado: a "reprodução" usa TSV sintético com as mesmas contagens e extremos de m, que só exerce a conta de B.
Efeito: a Proposição fica sustentada como enunciado sobre `choleskyOk`; a frase "H1 sai de C-114 e fica (E)" ainda não se aplica aos nós, e o resultado.md corretamente não a afirma, mas também não declara este elo como condicional (§6 lista Ã finita, M_ij=1 e (E), não a proveniência do `true`).
Menor conserto: declarar em §6 a proveniência do `true` (código executado, Node, CPU) como condição aberta, ou registrar que ela não é conferível para as linhas anteriores ao commit.

**2. `menor` — a Proposição, como escrita no rascunho, é falsa sem "Ã finita".** Demonstrado acima (`choleskyOk([+Inf])` é `true`). O executor o achou e o declarou, o que é correto; o conserto de uma linha é do rascunho do lab. Não afeta a conclusão porque a diagonal real é ≈112–113 e as entradas estão em [−1,0].

**3. `menor` — a conferência cruzada com Rump 2006 (0,999×B) repousa em texto de PDF com símbolos perdidos, reconstruído pelo executor.** O marcador `[LIDO — §1–§2 …]` está correto e o risco foi declarado, mas "a Proposição tem a mesma forma que o teorema publicado" é mais forte que uma reconstrução permite; a razão 0,999 não é evidência de coincidência independente (as duas cotas são ≈ γ_{n+1}·tr). Não conferi o PDF de Rump (não o reabri nesta revisão). Nada na conclusão depende disso, desde que fique como "apoio, não confirmação".

**4. `menor` — o teste exato cobre n ≤ 7 e o grafo completo.** O corpo do argumento para n≈771–809 é só a prova. É coerente com o que o executor declara. Registro apenas que o grafo completo tem λ_min em forma fechada e não exercita erro de cancelamento em grafo esparso real.

Sobre OP-1066: Higham e Rump-Jeannerod continuam `[NÃO ABERTO]` e o resultado.md não conclui nada que dependa deles; o Demmel é citado com profundidade (§2, Lema 2.1, Teorema 2.1) e sem afirmação de ausência. A pergunta 9 não gera achado. Pergunta 10: o `prova-contexto.md` lista só fontes incluídas; a exclusão do TSV real (teto de 1 MB) é declarada e foi o que levou ao TSV sintético; coberta pelo achado 1(iii).

## Explicação rival

Rival mais barata para "erro zero violações em 2669 casos": B folga demais e qualquer cota grosseira passaria. Descartada em parte: f* chegou a 0,0556 de B em n≤7 e o controle com B×0,01 acha 3 violações em 500 casos, então o teste morde. Para n≈800 a folga é 10^4 e vale o mesmo argumento, sem teste exato ali. Outra rival: o 1,0 de folga/B vem de transcrição da tabela de montagem, não do TSV; refutada pela minha varredura do TSV real (max m 771 e 809).

## O que não caiu

A prova (a)–(f), a conta de B (folga/B ≥ 1,3e+4 nos dois níveis), o controle de FMA e de `Math.sqrt` sobre o código real (29765 fatorações bit a bit), o furo de Ã finita (achado e declarado pelo próprio executor), o gate de tautologia (a cota depende de n e da aritmética, não é identidade polinomial; a fórmula não foi apresentada como descrição aritmética de primos). A conclusão fica em R1, "enunciado verificado em amostra mais releitura", e não sobe sem o elo do achado 1.

## Oportunidades

- Re-executar `choleskyOk` sobre uma amostra de nós reais (regenerando M por `tetoTheta` com a semente) no ambiente de hoje e comparar com o `true` do TSV: fecha o achado 1(i)–(iii). É experimento novo, logo não é condição deste parecer.
- Gravar versão do Node e CPU no `.meta.md` das rodadas que alimentam certificado.
