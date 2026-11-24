---
id: PROP-T-291
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-24
atualizado_em: 2026-11-24
decidido_por: critico-t291
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

Três blocos: (A) notas datadas prontas para o `revisor-integrador` aplicar, com o lugar exato (texto de `RES-T-291`, seções 1, 3, 4 e 5); (B) propostas de tarefa; (C) oportunidades. Nenhum dossiê, lab, `fontes-externas/` ou `fontes-legadas/` foi tocado por esta tarefa. Padrão das notas: o das atualizações `T-288` a `T-296` (bloco datado, sem reescrever o corpo, sem tocar enunciado, `estado_epistemico`, `rigor` nem `legado_*`).

## A. Notas datadas prontas

### A1. Lab `p007-lei-parabolica-r3` — `research/labs/p007-lei-parabolica-r3/lab.md`

**Lugar exato.** Subseção nova `### Atualização T-291 (2026-11-24): precedência local e externa da forma` logo **depois** do último item da subseção `### Atualização T-296 (2026-11-23)…` (o item `- **Estado.** H1\* continua **hipótese**…`, linha 121 em 2026-11-24) e **antes** de `## Técnicas descartadas` (linha 125). Atualizar `atualizado_em`; entrada em `lab.log.md` com o motivo "T-291 fecha a precedência da constante: não achada; parcela η(1/2) em fonte secundária (Sárközy 1985, original não lido)".

**Texto.**

> ### Atualização T-291 (2026-11-24): precedência local e externa da forma
>
> Nota datada, a ser aplicada pelo `revisor-integrador` como entregue em `RES-T-291`; o corpo acima não é reescrito. **Nenhum grau de certeza sobe a claim.**
>
> - **Zero registrado, com denominador.** Portão de Precedência (`portao-precedencia.js`, função `buscar`, Node v26.7.0), duas rodadas (47 e 32 termos), `26 949` arquivos UTF-8 de `research/` e `fontes-legadas/`; `93` arquivos não-UTF-8 não lidos (nenhum PDF foi buscado por dentro). Vinte controles positivos da mesma grafia reencontrados. `C_inf`, `ζ(1/2)`, `η(1/2)` e `1,1048986` só aparecem na linhagem do próprio projeto. Zeros por casamento de token inteiro (`1.10489`, `1.4603545`, `partial factorization`) **não** contam como ausência (`RES-T-291` §3).
> - **Fonte externa, a constante: não achada.** Lidos no corpo, com a profundidade de `RES-T-291` §4: Du–Lagarias (arXiv 2006.15439, §1, §5 pp. 22–23 e Apêndice A pp. 23–26) e Du–Lagarias–Yangjit (arXiv 2112.14422, §1 e §10). Tratam `G_n` (produto da linha de Pascal) com `p ≤ αn`; a central binomial aparece só em §5 com Kummer para `√(2n) < p ≤ 2n` e escala `n`. Nenhum resultado para `p ≤ √N`, nenhum multinomial, nenhum `ζ(1/2)`. **Não lidos:** as provas desses artigos (§§2.2–4 e §§4–9 só por palavra-chave), Ma–Wu (Period. Math. Hungar.), Granville–Ramaré 1996, Erdős–Graham–Ruzsa–Straus 1975, Broughan 2002 e **Sárközy 1985**. Isso **não** estabelece ausência.
> - **Parcela do caso θ = 1/2 em fonte secundária.** MathWorld ("Sárközy's Theorem", lido por resumo de ferramenta) atribui a Sárközy (J. Number Theory 20, 1985, 70–80) `ln s(n) ∼ (√2 − 2)ζ(1/2)√n` para a "square part" de `C(2n,n)`. Como `(√2 − 2)ζ(1/2)√n = η(1/2)√(2n)`, é o `η(1/2)` de `C_inf(1/2) = 1/2 + η(1/2)`, sem o `1/2`. Conferência numérica própria (`sarkozy-conferencia.js`): a leitura "maior quadrado que divide `C(2n,n)`" tem erro relativo `11,0 % → 0,39 %` em `N` de `1,5e6` a `1,6e14`; o limiar pré-registrado de `1,0 %` não foi cumprido em `N ≈ 1,4e12` (`1,08 %`). `S_sf/√N` (primos `≤ √N`, expoente ímpar) mede `0,49992`, isto é, `1/2`. O que falta para `1/2 + η(1/2)` é exatamente essa paridade, da natureza de H1.
> - **Estado.** A forma geral e `C_inf(1/2)` seguem **hipótese do Guilherme Farias Lima**, sem fonte publicada achada; o original de Sárközy é o próximo item de leitura (pode ser fonte de H1 em θ = 1/2: **hipótese**, não lido).

*Observação ao integrador:* o número `1,08 %` e o limiar não cumprido vêm do script (`sarkozy-conferencia.saida.txt`, linha "criterio"). Se preferir não repetir o valor, trocar por "o limiar pré-registrado de `1,0 %` não foi cumprido numa das escalas".

### A2. Nota da pesquisa — `research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md`

**Lugar exato.** No **fim** do arquivo, depois do parágrafo `**Atualização T-296 (2026-11-23).**` (última linha em 2026-11-24). Não reescrever o corpo, **nem** a seção `## Precedência` (que `Atualização T-288` já declara "rasa"). Não mexer em `OP-986`. Entrada no `.log.md`.

**Texto.**

> **Atualização T-291 (2026-11-24).** Nota datada aplicada pelo `revisor-integrador`; o corpo e as notas anteriores não foram reescritos. Base: `RES-T-291`. **Nenhum grau de certeza muda.**
>
> O parágrafo "Precedência" acima (quatro buscas web, só abstract) é superado por `RES-T-291`: Portão local sobre `26 949` arquivos com controles; vinte e duas consultas externas e leituras de corpo declaradas. **A constante e a forma geral não foram achadas.** Achou-se, em fonte **secundária** (MathWorld, "Sárközy's Theorem"), `ln s(n) ∼ (√2 − 2)ζ(1/2)√n` para a parte quadrada de `C(2n,n)`, atribuída a Sárközy (1985), original **não lido**; é `η(1/2)·√N`, a parcela `i ≥ 2` mais a correção de paridade que não é a parte lisa inteira. O caso θ = 1/2 de `C_inf` fica então com uma citação a verificar no original; θ ≠ 1/2 e multinomiais seguem sem fonte achada. Du–Lagarias e Du–Lagarias–Yangjit foram lidos no corpo (parcialmente) e **não** têm a constante: tratam `G_n` e a escala `n`.

### A3. Dossiê `C-091` — `research/evidencias/brain/C-091/evidencia.md` (arquivo **CRLF**: inserir com `\r\n`)

**Lugar exato.** Atualização `T-291` como parágrafo `Atualização \`T-291\` (2026-11-24)…` logo depois do último item da nota `T-296` (a linha `- **Seguem sem comando ou sem leitura no original:** …`, linha ~70 em 2026-11-24) e **antes** de `## Proveniência e reprodução` (linha 78). Atualizar `atualizado_em`; entrada em `evidencia.log.md`. Não tocar enunciado, `estado_epistemico`, `rigor`, `originalidade`, `legado_*`. Preservar CRLF em todas as linhas novas (a política do repositório é `eol=lf`, mas este arquivo está em CRLF; conferir com `file`).

**Texto.**

> Atualização `T-291` (2026-11-24), base `RES-T-291`. Mesmas restrições: não toca o enunciado, `estado_epistemico`, `rigor` nem `legado_*`.
>
> - **Precedência da constante `1,1048986 = 1/2 + η(1/2)`:** **não achada** em fonte aberta nem no repositório (Portão local, `26 949` arquivos, controles positivos; OEIS: sequência `1,1,0,4,8,9,8,6,4,3,4` sem resultado; `η(1/2)` isolada é A113024). Isso não é originalidade.
> - **Parcela `η(1/2)`:** MathWorld ("Sárközy's Theorem", fonte secundária) atribui a Sárközy (J. Number Theory 20, 1985) `ln s(n) ∼ (√2 − 2)ζ(1/2)√n` para a parte quadrada de `C(2n,n)`, igual a `η(1/2)·√N`. Conferência numérica própria: erro `0,39 %` em `N ≈ 1,6e14`. Original **não lido** (403). A diferença `1/2` é a parte livre de quadrados dos primos `≤ √N`, medida `0,49992`.
> - Du–Lagarias (arXiv 2006.15439) e Du–Lagarias–Yangjit (arXiv 2112.14422) foram lidos no corpo (parcialmente): tratam o produto da linha de Pascal na escala `n`; **não** trazem esta constante.

### A4. OP-981 — `research/oportunidades/OP-981-levar-pela-barra-a-forma-fechada-candidata-do-ruido-de-kumme.md`

**Lugar exato.** Nova seção `## Andamento 2026-11-24 — T-291: precedência da constante` **depois** da seção `## Andamento 2026-11-23 — T-296…` (linha 38) e **antes** de `## Decisão` (linha 42). Não preencher a `## Decisão` (é do planejador). Entrada em `OP-981…log.md`. Estado de `OP-981`: **inalterado**.

**Texto.**

> `T-291` rodou o Portão de Precedência (duas rodadas, `26 949` arquivos UTF-8, `93` não-UTF-8 não lidos, 20 controles positivos) e leu no corpo, com profundidade declarada, Du–Lagarias e Du–Lagarias–Yangjit. **A constante e a forma geral não foram achadas**; o critério de morte "já publicada" **não** dispara para elas (nem fica excluído: Sárközy 1985, Granville–Ramaré, Ma–Wu e Broughan 2002 **não foram lidos**). Em fonte secundária (MathWorld), a parcela `η(1/2)` do caso θ = 1/2 é atribuída a Sárközy (1985) como `ln s(n) ∼ (√2 − 2)ζ(1/2)√n`, o log do maior quadrado dividindo `C(2n,n)`; conferência numérica própria `0,39 %` em `N ≈ 1,6e14`. Para `C_inf(1/2)` inteira falta a paridade (`S_sf/√N` medido `0,49992`). Se o original confirmar, o critério de morte "vira citação" passa a valer só para essa parcela. Seguem abertos: `OP-985` (Ma–Wu, LWY publicado) e a leitura de Sárközy.

## B. Propostas de tarefa

### tarefa: ler Sárközy 1985 no original e conferir o enunciado de MathWorld
- decidido_por: critico-t291
- objetivo: confirmar, com o artigo `J. Number Theory 20 (1985) 70–80` aberto pelo dono (copia em `fontes-externas/`), se o teorema é `ln(maior quadrado que divide C(2n,n)) ∼ η(1/2)·√(2n)`, em que página, e se a prova cobre a paridade de `⌊N/p⌋` para `p` perto de `√N`.
- morte: abandona se o enunciado do original não for `ln s(n) ∼ (√2 − 2)ζ(1/2)√n` para o maior quadrado (a atribuição de MathWorld cai e a precedência de θ = 1/2 volta a "não achada"), ou se o artigo não puder ser aberto depois de uma tentativa com a cópia do dono.
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-P007-LEI-PARABOLICA-R3
- porque: é a única fonte achada que toca a constante, e `RES-T-291` §1 item 3 e §7 a deixam não lida.

### tarefa: decomposição S_sq e S_sf em C(n,k) e multinomial com k fixo
- decidido_por: critico-t291
- objetivo: medir `S_sq/√N` e `S_sf/√N` para `C(N,k)` com `k = θN` (θ ≠ 1/2) e multinomiais, e testar se `S_sf/√N → (k−1)/2`-análogo e `S_sq/√N → −ζ(1/2)(Σ√θ_j − 1)`, em ≥ 5 escalas e ≥ 20 amostras por escala.
- morte: abandona se, em `N ≥ 1e13`, `S_sq/√N` ficar a mais de 3 % de `−ζ(1/2)(Σ√θ_j − 1)` em algum caso com o erro não decrescente em log-log, ou se `S_sf/√N` não convergir.
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-P007-LEI-PARABOLICA-R3
- porque: `RES-T-291` §5 só mediu θ = 1/2; a decomposição é barata e separa a parcela de ζ(1/2) da parte de paridade (H1).

## C. Oportunidades

### oportunidade: Portão de Precedência recusa corpus com binários e casa só por token inteiro
- decidido_por: critico-t291
- tipo: defeito
- classe: nao-classificada
- porque: em `T-291`, a CLI `portao-precedencia.js buscar --em research --em fontes-legadas` falhou com `ARQUIVOS_IGNORADOS` por 93 arquivos não-UTF-8 (26 pdf, 50 png, 2 exe, 10 pyc, 4 olean, 1 txt), o que força quem quiser varrer o repositório a escrever um driver; e o casamento por token inteiro transforma `1.10489` e `partial factorization` em zero silencioso diante de `1.1048986` e `partial factorizations`. Sem ferramenta de exclusão explícita e sem aviso de prefixo numérico, o zero local "cobre" menos do que parece.

## Origem dos números

`26949` e `93` vêm de `tabelas/portao-denominador.txt` (saída do driver sobre `portao-precedencia.js`); `0,49992` (`S_sf/√N`), `0,39 %` e `1,08 %` vêm de `tabelas/sarkozy-conferencia.saida.txt` (`node codigo/sarkozy-conferencia.js`); `1.4603545` é um termo de consulta do Portão, não um resultado [relato: saídas listadas em `RES-T-291` §9 e §10].

## Decisão de critico-t291 em 2026-11-24

- **criada** `T-297` — decomposição S_sq e S_sf em C(n,k) e multinomial com k fixo
- **encaminhada** 3 (Portão de Precedência recusa corpus com binários e casa só por token inteiro): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **recusada** 1 (ler Sárközy 1985 no original e conferir o enunciado de MathWorld): nao selecionada pelo revisor
