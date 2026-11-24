---
id: PROP-T-296
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-23
atualizado_em: 2026-11-23
decidido_por: critico-t296
decididas: 1
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila até ser
> confirmado — propor é barato de propósito; admitir é de outro ator.

Nenhum arquivo de lab, dossiê, `fontes-externas/` ou `fontes-legadas/` foi tocado. Blocos: (A) notas datadas prontas com lugar exato; (B) tarefa (nenhuma); (C) oportunidade. Os textos vêm de `RES-T-296` §§1–6. Os números de linha foram lidos nas **cópias congeladas** do bundle (`research/tarefas/T-296/bundle/arquivos/research/…`, por `grep -n "^##"`, `wc -l`, `sed -n` e `tr -cd '\r' < … | wc -c`), sob `sha256` conferido no manifesto: o integrador deve reconferir nos arquivos **vivos** antes de aplicar. **Estado a declarar em todas as notas: a tarefa `T-296` terminou `passou` (estado de execução): o critério de morte pré-registrado não disparou; nada vira teorema nem claim.**

Em `forma-fechada-ruido-2026-11-23.md` e em `C-091` **não há** nota de `T-295` (por `grep -n "T-295"` nas cópias congeladas: a única ocorrência de "T-295" é a menção a `T-295` dentro do bullet de `T-294` em `C-091`, linha 71); a nota de `T-296` abaixo é, por isso, **autossuficiente** quanto ao que `T-295` já entregou.

## A. Notas datadas prontas

### A1. Lab `p007-lei-parabolica-r3` — `research/labs/p007-lei-parabolica-r3/lab.md`

**Lugar exato.** Subseção nova `### Atualização T-296 (2026-11-23): cotas de coeficiente e rearranjo da decomposição de Vaughan conferidos por enumeração; critério de morte não disparou; H1 segue hipótese`, **depois** da subseção `### Atualização T-295 (…)` (linha 105; o último bullet, `- **Estado.** H1\* continua **hipótese**; o passo "classificação em tipos I e II"…`, é a linha 112; a linha 113 é vazia) e **antes** de `## Técnicas descartadas` (linha 114). Atualizar `atualizado_em` e acrescentar entrada em `lab.log.md` com o motivo "T-296 conferiu por enumeração exata e por prova curta as cotas `|c(r)| ≤ log r` e `|β(e)| ≤ log e`, o rearranjo coeficiente a coeficiente e as faixas dos pares ativos de A₂ e A₃ de RES-T-292 §4.1, que `RC-T-295` achado 2 apontava como sem comando; critério não disparou".

**Texto.**

> Nota datada, aplicada pelo `revisor-integrador` como entregue em `RES-T-296`. Não altera o critério de encerramento nem as notas anteriores. **Estado de `T-296`: `passou`, no sentido de execução: o critério de morte pré-registrado não disparou.** **O grau de certeza de H1 não sobe a claim.**
>
> - **O que mediu.** `node research/tarefas/T-296/outbox/codigo/vaughan-cotas.js pequeno` e `… grandes` (Node v26.7.0), com `U = V = D^(1/3)` (`b ≤ U` testado como `b³ ≤ D`), `n ∈ (D, ⌊2001D/1000⌋]`, em `D` = **todo inteiro** de `27` a `3000` e mais `10^4`, `10^5`, `123456`, `999999`, `10^6` (`6739839` valores de `n`, duas execuções). Definições copiadas de `RES-T-292` §4.1 no manifesto antes de medir; `c(r)` e `β(e)` calculados **pela definição**, sem reaproveitar o código de `T-295`.
> - **(a)** `|c(r)| ≤ log r` para **todo** `r ≤ ⌊D^(2/3)⌋`: `0` violações; maior excesso `1,776e−15`; a cota é **justa** (igualdade em dezenas de milhares de pares `(D, r)`). **(b)** `|β(e)| ≤ log e` para todo `e ≤ ⌊2001D/1000⌋`: `0` violações. **(c)** `A₁ + A₂ + A₃ = Λ(n)` coeficiente a coeficiente em vetores inteiros de `log p`: `0` falhas em `6739839` valores de `n`. **(d)** pares ativos (coeficiente não nulo) de `A₃` com `b ∈ (U, B/V]` e `e ∈ (V, B/U]` e de `A₂` com `r ≤ D^(2/3)`: `0` fora; nenhum divisor `r > D^(2/3)` de `n` tem parcela `(b,c)`.
> - **Controle positivo.** Sinal de `A₂` trocado, índice de `A₂` com `r < D^(2/3)/2`, limite de (a) por `0,5·log r`, limite de (b) por `0,5·log e` e faixa de `A₃` reduzida a `(U, B/(2V)]` **falham os cinco** em `D ∈ [27, 700]`; a faixa de `A₃` é atingida (`28` valores de `D` têm `b` na cota).
> - **O que isso vale, e o que não vale.** (a), (b), (d) e o rearranjo (c) têm **prova de uma a cinco linhas** (desigualdade triangular contra `Σ_{c|r} Λ(c) = log r`; partição de `Σ_{bc|n} μ(b)Λ(c)` por `b ≤ U` e `c ≤ V`, com `Σ_{b|m} μ(b) = [m=1]`), **minha e não revisada**. A enumeração confere a **transcrição das definições para código** e a ausência de erro de corte; não acrescenta evidência analítica além das provas, como `RC-T-295` achados 1 e 2 já indicavam. Isso fecha o que `RC-T-295` achado 2 listava como não contado: `|c(r)| ≤ log r`, `|β(e)| ≤ log e` e o coeficiente `1` em `k` no tipo II de `A₂` (que é consequência de `c(r)` não depender de `k`).
> - **O que continua sem comando ou sem leitura no original.** (i) A derivação do rearranjo **não foi comparada** com o texto de Vaughan (1980, fórmula (3)), **não lido**; só com a identidade de Möbius. (ii) As cotas de soma de `RES-T-292` §§4.2–4.3 (Vaaler, van der Corput, separação) e os expoentes `11/24` e `3/7` seguem **dadas as cotas**: `expoentes-cadeia.js` de `T-295` transcreve as fórmulas, não as refaz. (iii) Teorema A.6 de Graham–Kolesnik, Ma–Wu e o LWY publicado, não lidos (`OP-985`). (iv) A divisão `U = V = D^(1/6)` (`OP-992`). (v) A derivação inteira segue reconstrução de um agente. (vi) A enumeração é em `2974` valores contíguos de `D` mais cinco: para "todo `D`" valem só as provas.
> - **Estado.** H1\* continua **hipótese**. O passo "cotas de coeficiente e rearranjo da decomposição" de `RES-T-292` §4.1 passa de "leitura minha, sem comando" a **comando mais prova curta não revisada**; o resto da cadeia fica como acima. O critério (a) deste lab continua sem desfecho `resolvida` (a barra de `AGENTS.md` §2.5 não é substituída por esta nota).

### A2. Nota da pesquisa — `research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md`

**Lugar exato.** **Ao fim do arquivo**, depois da linha 156 (o arquivo tem 156 linhas, `wc -l` na cópia congelada; a "Atualização T-294" começa na linha 154). **Defeito conhecido, `OP-986`:** não consertar aqui; acrescentar ao fim. Entrada em `forma-fechada-ruido-2026-11-23.log.md`.

**Texto.**

> **Atualização T-296 (2026-11-23).** Nota datada aplicada pelo `revisor-integrador`; o corpo acima e as notas de `T-288`, `T-290`, `T-293` e `T-294` não foram reescritos. Base: `RES-T-296`. **Nenhum grau de certeza sobe a claim.**
>
> A decomposição de Vaughan com `U = V = D^(1/3)` de `RES-T-292` §4.1 teve conferidas por enumeração exata (`vaughan-cotas.js`, Node v26.7.0; `D` de `27` a `3000` todos e mais `10^4`, `10^5`, `123456`, `999999`, `10^6`; `n ∈ (D, ⌊2001D/1000⌋]`; `6739839` valores de `n`) as cotas `|c(r)| ≤ log r` e `|β(e)| ≤ log e`, o rearranjo `A₁ + A₂ + A₃ = Λ(n)` coeficiente a coeficiente (vetores inteiros em `log p`, `0` falhas) e as faixas dos pares ativos (`A₃`: `b ∈ (U, B/V]`, `e ∈ (V, B/U]`; `A₂`: `r ≤ D^(2/3)`; `0` fora). Cinco controles por mutação (sinal de `A₂`, índice de `A₂`, `0,5·log r`, `0,5·log e`, faixa de `A₃`) **falham**, logo o verificador pega o erro. Cada item tem **prova de uma a cinco linhas** (`Σ_{c|r} Λ(c) = log r`; `Σ_{b|m} μ(b) = [m=1]`), de um agente e não revisada; a enumeração confere a transcrição, não acrescenta evidência analítica. `T-296` terminou `passou` (estado de execução; critério não disparou). **H1\* segue hipótese.** Seguem sem comando ou sem leitura no original: a comparação com Vaughan 1980 (fórmula (3)); as cotas de soma de §§4.2–4.3 e os expoentes `11/24` e `3/7` (dadas as cotas); o A.6 de Graham–Kolesnik; Ma–Wu e o LWY publicado (`OP-985`); a divisão `D^(1/6)` (`OP-992`); e um terceiro leitor da derivação.

### A3. Dossiê `C-091` — `research/evidencias/brain/C-091/evidencia.md`

**Lugar exato.** Na seção `## Nota datada 2026-11-23 — fonte analítica da constante (T-288)` (linha 47), **depois** do bullet de `Atualização T-294` (linha 71 na cópia congelada) e **antes** de `## Proveniência e reprodução` (linha 73); a linha 72 é vazia. **O arquivo é CRLF** (`75` CR em `75` linhas na cópia congelada; `tr -cd '\r' < evidencia.md | wc -c`) e deve continuar CRLF: inserir com `\r\n` e reconferir o contador depois. Não tocar enunciado, `estado_epistemico`, `rigor`, `origem` nem `legado_*`. Como o dossiê não tem nota de `T-295`, a nota abaixo diz o que `T-295` entregou numa frase.

**Texto.**

> Atualização `T-296` (2026-11-23), base `RES-T-296`. Mesmas restrições: não toca o enunciado, `estado_epistemico`, `rigor` nem `legado_*`.
>
> - A condição "condicional à Proposição 4.1 de LWY" segue **sem promoção**. `T-295` (encerrada `falhou` por critério de morte, por redação da tarefa) reproduzira a identidade de Vaughan da prova própria de `RES-T-292` §4.1; `RC-T-295` achado 2 apontou que as cotas `|c(r)| ≤ log r` e `|β(e)| ≤ log e` e o rearranjo por coeficiente não tinham comando. `RES-T-296` os conferiu por **enumeração exata** (`D` de `27` a `3000` todos e mais cinco valores até `10^6`; `6739839` valores de `n`; `0` violações; cinco controles por mutação falham) e por **prova curta de uma a cinco linhas**, de um agente e não revisada. O critério de morte não disparou (estado de execução `passou`).
> - **Seguem sem comando ou sem leitura no original:** a comparação com Vaughan 1980 (fórmula (3)); as cotas de soma de `RES-T-292` §§4.2–4.3 e os expoentes `11/24` e `3/7` (dadas as cotas); o Teorema A.6 de Graham–Kolesnik; Ma–Wu e o LWY publicado (`OP-985`). Nada aqui é teorema; H1\* segue **hipótese**.

### A4. Oportunidade `OP-981` — `research/oportunidades/OP-981-levar-pela-barra-a-forma-fechada-candidata-do-ruido-de-kumme.md`

**Lugar exato.** Seção `## Andamento 2026-11-23 — T-296: …` depois de qualquer seção `## Andamento` existente e **antes** de `## Decisão`; **não** preencher `## Decisão` (é do planejador). Entrada em `OP-981….log.md`. Se o integrador já aplicou nota de `T-295` aqui, acrescentar ao fim da mesma seção. **Não li** o estado atual de `OP-981` além do que o bundle congelou; reconferir o lugar nos arquivos vivos.

**Texto.**

> `T-296` conferiu, por enumeração exata e prova curta, as cotas `|c(r)| ≤ log r` e `|β(e)| ≤ log e`, o rearranjo `A₁ + A₂ + A₃ = Λ(n)` coeficiente a coeficiente e as faixas dos pares ativos da decomposição de Vaughan de `RES-T-292` §4.1 (`6739839` valores de `n`; `0` violações; cinco controles por mutação falham; critério não disparou). Fecha o que `RC-T-295` achado 2 dizia sem comando. Seguem abertos: Vaughan 1980 (fórmula (3)) não lido, as cotas de soma de §§4.2–4.3 (dadas as cotas), A.6, Ma–Wu e o LWY publicado (`OP-985`). Estado de `OP-981`: **inalterado**.

## B. Proposta de tarefa

Nenhuma. O que resta da cadeia é leitura de originais (Vaughan 1980, A.6, Ma–Wu, LWY publicado) e um terceiro leitor da derivação; nenhum desses se mede por comando, e a forma de os abrir já está em `OP-985`.

## C. Oportunidades

### oportunidade: Vaughan 1980 fórmula (3), a fonte da decomposição de RES-T-292 4.1, nunca foi lida no original e nao esta entre os vaos de literatura registrados
- decidido_por: critico-t296
- tipo: registro
- porque: `RES-T-296` §4 deriva `Λ = A₁ + A₂ + A₃` a partir de Möbius e `Σ_{b|m} μ(b) = [m=1]`; `RES-T-292` §4.1 diz que Liu–Wu–Yang citam "Vaughan 1980, fórmula (3), que **não li**" e que a rota é "diferença de rota, não de enunciado". Nenhuma tarefa abriu o original para comparar a forma clássica `Λ·1_{≤U} + μ_{≤V}*log − μ_{≤V}*Λ_{≤U}*1 + μ_{>V}*Λ_{>U}*1` com a identidade usada. `OP-985` lista Ma–Wu e o LWY publicado, não Vaughan. Custo: obter a fonte (vão de literatura se o PDF não abrir, §2.11) e ler a fórmula; pode ser que `OP-985` seja o lugar certo para acrescentar, em vez de OP nova. Quem decide é o planejador.

[relato: os números das notas vêm de `research/tarefas/T-296/outbox/tabelas/cotas-controles.saida.txt`, `cotas-pequeno.saida.txt`, `cotas-grandes.saida.txt` e dos CSVs `cotas-por-D-*.csv`; comando e `sha256` em `resultado.md` §8. `6739839 = 4504152 + 2235687`, por `echo $((…))`.]

[relato: `2974` valores contíguos de `D` e `4504152` valores de `n` em `tabelas/cotas-pequeno.saida.txt`; `123456` e `999999` são dois dos cinco `D` grandes de `tabelas/cotas-grandes.saida.txt` (`2235687` valores de `n`); `6739839` é a soma, por `echo $((4504152+2235687))`.]

## Decisão de critico-t296 em 2026-11-23

- **recusada** 1 (Vaughan 1980 fórmula (3), a fonte da decomposição de RES-T-292 4.1, nunca foi lida no original e nao esta entre os vaos de literatura registrados): recusada por '--aceitar nenhuma'
