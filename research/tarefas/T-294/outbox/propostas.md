---
id: PROP-T-294
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-23
atualizado_em: 2026-11-23
decidido_por: critico-t294
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

Nenhum arquivo de lab, dossiê, `fontes-externas/` ou `fontes-legadas/` foi tocado. Blocos: (A) notas datadas prontas com lugar exato; (B) proposta de tarefa; (C) oportunidades. Os textos vêm de `RES-T-294` §§1–9. Os números de linha foram lidos nas **cópias congeladas** do bundle (`research/tarefas/T-294/bundle/arquivos/research/…`, por `awk 'NR>=a && NR<=b'` e `grep -n`) e **conferidos iguais aos arquivos vivos** por `cmp -s` (os quatro: sem diferença em 2026-11-23); o integrador deve **reconferir** antes de editar, porque outra tarefa pode ter tocado o arquivo depois. **Aplicar só se `RC-T-294` não tiver achado bloqueante** contra §§4–6 de `RES-T-294`. Todas dizem a mesma coisa sobre o grau de certeza da H1: **Vaaler (Teorema 18) e van der Corput (Teorema 2.2, com Kusmin–Landau) foram lidos nas páginas dos originais, conferidos contra a derivação, e duas hipóteses de contorno, consertáveis sem tocar expoente, foram escritas; H1\* segue hipótese, sem promoção a claim.** O Teorema A.6 de Graham–Kolesnik, a identidade de Vaughan, Ma–Wu e o LWY publicado seguem não lidos; Fouvry–Iwaniec segue substituído pelo Lema C.

## A. Notas datadas prontas

### A1. Lab `p007-lei-parabolica-r3` — `research/labs/p007-lei-parabolica-r3/lab.md`

**Lugar exato.** Subseção nova `### Atualização T-294 (2026-11-23): Vaaler e van der Corput lidos no original; H1 segue hipótese`, **depois** da subseção `### Atualização T-293 (…)` (linha 80; termina no marcador `- **Comandos.** O integrador reexecutou os cinco scripts …`, linha 91; a linha 92 é vazia) e **antes** de `## Técnicas descartadas` (linha 93). Atualizar `atualizado_em` e acrescentar entrada em `lab.log.md` com o motivo "T-294 leu no original Vaaler (Teorema 18) e Graham–Kolesnik (Teoremas 2.1 e 2.2), fechou a posição de α e a pendência de leitura desses dois lemas, e escreveu o conserto de duas hipóteses de contorno; nenhum expoente muda". Não alterar as notas de `T-288`, `T-290`, `T-292`, `T-293`.

**Texto.**

> Nota datada, aplicada pelo `revisor-integrador` como entregue em `RES-T-294` (parecer `RC-T-294`). Não altera o critério de encerramento nem as notas anteriores; **o grau de certeza de H1 não sobe a claim**.
>
> `T-294` leu, nas cópias fornecidas pelo dono (`research/labs/p007-lei-parabolica-r3/fontes-externas/`, `sha256` conferido), **Vaaler, Bull. AMS 12 (1985), Teorema 18 com prova** `[LIDO — págs. 206–212 e Teorema 6; as demais não]` e **Graham–Kolesnik (1991), págs. 6–9** (convenção de §2.1, Teorema 2.1 de Kusmin–Landau e Teorema 2.2 de van der Corput, ambos com prova; Lemas 2.3 e 2.4) `[LIDO — págs. 6–9]`. O que isso fecha, do que `T-293` deixara aberto: (i) o enunciado de Vaaler **confere** com a forma usada em `RES-T-292` §§4.2–4.3 e `RES-T-293` §4.1 (majorante igual a `k_N/(2N+2)`, `|c_h| ≤ 1/(2π|h|)`, dependência `D/H`; três formas coincidem a `1,2e−15`; 0 violações em 154 049 pontos, inclusive nos inteiros); (ii) a **posição de `α`** no Teorema 2.2 é `α|I|λ^(1/2) + λ^(−1/2)`, lida no original e na prova (achado 2 de `RC-T-293` fechado), e a constante implícita é **absoluta** (derivei `C = 10` da prova; razão máxima medida `1,197`).
>
> - **Hipóteses.** Duas divergências *literais*, ambas consertadas por escrito sem mudar expoente: o Teorema 2.2 supõe `a, b` inteiros (§2.1) e a soma do tipo I foi escrita em `(A/m, B/m]` com `A, B` meio-inteiros; `(⌊A/m⌋, ⌊B/m⌋]` soma **o mesmo conjunto de inteiros** (identidade), `λ` não piora e `α ≤ 8,05` para `D ≥ 1,9e4`. E `λ₂ = 0,25` de `RES-T-292` §4.2 (ii) não é cota inferior de `f''` com `B = 2,001D` (mínimo exato `0,249625`; `OP-987`). Tipo II: extremos `(N, 2N]` já inteiros com `N = 2^j`. Os expoentes `11/24` e `3/7` **não mudam** (`expoentes-t293.js` reexecutado: saída idêntica).
> - **Profundidade que continua faltando.** O Teorema A.6 de Graham–Kolesnik (apêndice) **não foi lido**: que a forma citada por outros artigos seja a de Vaaler é inferência (a forma de Nowak e LWY é algebricamente a do original). Fouvry–Iwaniec segue **substituído** pelo Lema C (`T-293`); Ma–Wu (5.16) e o LWY publicado, **não lidos** (`OP-985`); identidade de Vaughan e classificação em tipos I e II, **leitura**.
> - **Comandos.** `node research/tarefas/T-294/outbox/codigo/vaaler-original.js` e `…/vdc-hipoteses.js` (critério de sucesso atendido nos dois); `node research/tarefas/T-293/outbox/codigo/expoentes-t293.js` reexecutado (107 `OK`, 0 `FALHA`). Numérico: tamanho finito, apoio, não prova.
> - **Estado.** H1\* continua **hipótese**; a dependência de fontes *secundárias* para Vaaler e van der Corput **acabou**, e o que sobra é a lista acima mais a cadeia sem terceiro leitor além dos críticos. O critério (a) deste lab continua sem desfecho `resolvida` (a barra de `AGENTS.md` §2.5 não é substituída por esta nota).

### A2. Nota da pesquisa — `research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md`

**Lugar exato.** **Ao fim do arquivo**, depois da linha 152 (último parágrafo da "Atualização T-293", que começa na linha 150; o arquivo tem 152 linhas, `wc -l`). **Defeito conhecido, `OP-986`:** não consertar aqui (a "Atualização T-290", linha 142, corta a lista da "Atualização T-288"); acrescentar ao fim. Entrada em `forma-fechada-ruido-2026-11-23.log.md`.

**Texto.**

> **Atualização T-294 (2026-11-23).** Nota datada aplicada pelo `revisor-integrador`; o corpo acima e as notas de `T-288`, `T-290` e `T-293` não foram reescritos. Base: `RES-T-294`, parecer `RC-T-294`. **Nenhum grau de certeza sobe a claim.**
>
> Os originais de Vaaler (Teorema 18, Bull. AMS 1985) e de Graham–Kolesnik (Teoremas 2.1 e 2.2, págs. 6–9) foram **lidos** nas cópias que o dono forneceu `[LIDO — páginas citadas, não o artigo e o livro inteiros]`. O enunciado de Vaaler confere com o usado na derivação; a posição de `α` no teste da segunda derivada é `α|I|λ^(1/2) + λ^(−1/2)` e a constante é absoluta; os extremos do tipo I e a constante `λ₂` ganharam conserto escrito (extremos inteiros por `⌊·⌋`, identidade; `0,249625` em vez de `0,25`), **sem mudar** `11/24` nem `3/7`. **Fica aberto:** o Teorema A.6 do livro (apêndice) não foi lido; Ma–Wu (5.16) e o LWY publicado, não lidos; a derivação segue reconstrução de um agente. H1 segue **hipótese**; a forma segue hipótese do Guilherme Farias Lima; precedência da constante segue com `T-291`.

### A3. Dossiê `C-091` — `research/evidencias/brain/C-091/evidencia.md`

**Lugar exato.** Na seção `## Nota datada 2026-11-23 — fonte analítica da constante (T-288)` (linha 47), **depois** do marcador da "Atualização `T-293`" (linha 64; o marcador está na linha 66; as linhas 67 e 68 são vazias) e **antes** de `## Proveniência e reprodução` (linha 69). **O arquivo é CRLF** (71 caracteres CR; `tr -cd '\r' < evidencia.md | wc -c`) e deve continuar CRLF (inserir com `\r\n`; conferir o contador depois). Não tocar enunciado, `estado_epistemico`, `rigor`, `originalidade` nem `legado_*`. Entrada em `evidencia.log.md`.

**Texto.**

> Atualização `T-294` (2026-11-23), parecer `RC-T-294`. Mesmas restrições: não toca o enunciado, `estado_epistemico`, `rigor` nem `legado_*`.
>
> - A condição "condicional à Proposição 4.1 de LWY" segue **sem promoção**. `RES-T-294` leu **no original** Vaaler (Teorema 18) e Graham–Kolesnik (Teoremas 2.1 e 2.2, págs. 6–9) `[LIDO — páginas citadas]`: o enunciado de Vaaler confere com o usado; a posição de `α` e a constante absoluta do teste da segunda derivada ficaram fechadas; duas hipóteses de contorno (extremos inteiros, `λ₂ = 0,25`) têm conserto escrito sem mudar `11/24` nem `3/7`. **Pendência de leitura de Vaaler e de van der Corput fechada; continuam abertos** o Teorema A.6 do livro (não lido), Ma–Wu e o LWY publicado (`OP-985`), e a identidade de Vaughan com a classificação em tipos I e II (leitura). A fonte analítica da constante `1,1048986` de `θ = 1/2` depende dessa derivação e do Teorema A de `RES-T-288`. Dossiê continua sem promoção a claim; o rigor segue o que o dossiê declara.

### A4. Oportunidade `OP-985` — `research/oportunidades/OP-985-vao-de-literatura-corpos-de-ma-wu-period-math-hung-83-2021-e.md`

**Lugar exato.** Seção nova `## Andamento 2026-11-23 — T-294: Vaaler e Graham–Kolesnik lidos no original`, **depois** da seção `## Andamento 2026-11-23 — T-293: Vaaler e Fouvry–Iwaniec também não abrem` (linha 88, termina na linha 95; a linha 96 é vazia) e **antes** de `## Decisão` (linha 97). Entrada em `OP-985….log.md`. **Não** preencher `## Decisão` (é do planejador).

**Texto.**

> [relato: `RES-T-294` §§3–6 (executor `cientista-t294`); fontes fornecidas pelo dono em chat em 2026-11-23, `sha256` conferido contra os sidecars `.meta.md`: `vaaler-1985-bull-ams.pdf` `e606ccef…cd4c1a`; `graham-kolesnik-1991-p6.png` a `p9.png`]
>
> - **Vaaler, Bull. AMS 12 (1985), Teorema 18** `[LIDO — págs. 206–212 e Teorema 6, p. 192; as demais 25 págs. não]`: confere com a forma de `RES-T-292`/`RES-T-293`. O vão de leitura de Vaaler **fecha**.
> - **Graham–Kolesnik (1991), págs. 6–9** `[LIDO — págs. 6 a 9]`: Teoremas 2.1 e 2.2 com prova; posição de `α` e hipótese "extremos inteiros" lidas no original. O vão de leitura de van der Corput **fecha** para o Teorema 2.2.
> - **Continua aberto neste vão:** Graham–Kolesnik Teorema A.6 (apêndice; o dono pode fornecer a página), capítulo 1 do livro (convenção do símbolo `≪`), Ma–Wu (5.16), LWY publicado. Fouvry–Iwaniec: **substituído** pelo Lema C (`T-293`), não lido.
> - O vão "acesso institucional" que `T-293` registrou ficou **resolvido para Vaaler e para as páginas 6–9 do livro** pela entrega do dono, que não passou por `ams.org`.

### A5. Pontos que **não** recebem nota

`RES-T-292`, `RES-T-293` e `RC-T-*` são imutáveis: o conserto de extremos e de `λ₂` vai como errata datada ao lado deles se o integrador quiser (ver C1), nunca por reescrita.

## B. Proposta de tarefa

### tarefa: Conferir por enumeração a classificação em tipos I e II da decomposição de Vaughan usada em RES-T-292 §4.1
- decidido_por: critico-t294
- objetivo: enumerar, para `D` até um teto fixo, os termos `A₁`, `A₂`, `A₃` da identidade de Vaughan com `U = V = D^(1/3)` e conferir que cada par `(m, n)` cai nas faixas de tipo I (`m ≤ D^(1/3)`) ou tipo II (`m, n` em `[D^(1/3)/2, 2D^(2/3)]`) como `RES-T-292` §4.1 afirma.
- morte: abandona se algum termo da enumeração cair fora das duas faixas (então a classificação por leitura está errada e a cadeia perde um passo), ou se a enumeração não reproduzir a identidade de `vaughan-identidade.js` com erro máximo `≤ 1e-12`.
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-P007-LEI-PARABOLICA-R3
- porque: é o último passo da cadeia de `H1*` que `RES-T-292` §4.6 marca como "leitura minha, sem comando" e que `RES-T-293` e `RES-T-294` não tocam; `T-294` fechou a leitura de Vaaler e de van der Corput, e este é o passo que resta sem comando.

## C. Oportunidades

### oportunidade: RES-T-292 4.2(ii) e RES-T-293 4.2 aplicam o Teorema 2.2 de Graham-Kolesnik a intervalo de extremos nao inteiros, e G-K 2.1 supoe a e b inteiros; conserto (floor, floor] e identidade, sem efeito em expoente
- decidido_por: critico-t294
- tipo: defeito
- classe: nao-classificada
- porque: a hipótese literal do Teorema 2.2 (§2.1, p. 6) não vale para `(A/m, B/m]` com `A, B` meio-inteiros; o conserto `(⌊A/m⌋, ⌊B/m⌋]` está escrito e conferido em `RES-T-294` §5.4 (`vdc-hipoteses.js` (2): conjunto de inteiros idêntico em 20 000 configurações, `λ'` não piora, `α' ≤ 8,0472`). Nenhum expoente muda. Sem registro, a próxima releitura de `RES-T-292` §4.2 reabre a dúvida; custo baixo: errata datada ao lado de `RES-T-292` e de `RES-T-293` §4.2, junto com a de `OP-987` (mesmo parágrafo, `λ₂ = 0,25`).

### oportunidade: Constante implicita do teorema de van der Corput nao e 1 em fase adversarial (razao 1,197 em f quadratica), e RES-T-293 4.2 testou so fases reais
- decidido_por: critico-t294
- tipo: registro
- porque: `RES-T-293` §4.2 reporta razão máxima `0,346` (fases reais, constante 1) e escreve que o enunciado "com constante 1 é folgado nas fases reais"; `RES-T-294` §5.3 mede `1,197` em fase quadrática adversarial (`α = 1`) e deriva `C = 10` da prova. A frase de `RES-T-293` está correta como escrita (só fases reais); o registro evita que alguém reaproveite "constante 1" fora delas. Sem efeito em expoente.

### oportunidade: Vaaler 1985 p. 210 imprime (2N+1)^-1 k_N na linha "Moreover" do Teorema 18, onde a prova pede (2N+2)^-1
- decidido_por: critico-t294
- tipo: registro
- porque: leitura da imagem ampliada de p. 210 e verificação numérica (`vaaler-original.js` (e): só `(2N+2)^(−1)` dá `p_N(0) = 1/2`). Não afeta (7.14), a desigualdade usada; serve a quem citar o caso de igualdade (extremal). Outro leitor com o original em mãos deve confirmar que não é artefato da cópia.

### oportunidade: OP-985 — pedir ao dono a pagina do Teorema A.6 de Graham-Kolesnik (apendice) e o capitulo 1 (convencao de ≪)
- decidido_por: critico-t294
- tipo: registro
- porque: único ponto da leitura pedida que `T-294` não pôde cumprir (§4.3 de `RES-T-294`): sem o A.6, "a forma citada pelos outros artigos é a do original" fica inferência. Custo: duas páginas do livro, que o dono já forneceu (p. 6–9). Entra na nota A4 como pendência dentro de `OP-985`; este item só existe para o revisor decidir se vale nota própria.

[relato: os decimais com vírgula vêm das saídas de `RES-T-294`, que usam ponto decimal: `pontos=154049` e `1.221e-15` em `tabelas/vaaler-original.saida.txt`; `0.249625`, `1.1971`, `0.3460`, `8.04715` em `tabelas/vdc-hipoteses.saida.txt`. `154 049`, `1,197`, `0,249625` e `0,346` são essas grandezas com separador brasileiro.]

## Decisão de critico-t294 em 2026-11-23

- **criada** `T-295` — Conferir por enumeração a classificação em tipos I e II da decomposição de Vaughan usada em RES-T-292 §4.1
- **encaminhada** 2 (RES-T-292 4.2(ii) e RES-T-293 4.2 aplicam o Teorema 2.2 de Graham-Kolesnik a intervalo de extremos nao inteiros, e G-K 2.1 supoe a e b inteiros; conserto (floor, floor] e identidade, sem efeito em expoente): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **recusada** 3 (Constante implicita do teorema de van der Corput nao e 1 em fase adversarial (razao 1,197 em f quadratica), e RES-T-293 4.2 testou so fases reais): nao selecionada pelo revisor
- **recusada** 4 (Vaaler 1985 p. 210 imprime (2N+1)^-1 k_N na linha "Moreover" do Teorema 18, onde a prova pede (2N+2)^-1): nao selecionada pelo revisor
- **recusada** 5 (OP-985 — pedir ao dono a pagina do Teorema A.6 de Graham-Kolesnik (apendice) e o capitulo 1 (convencao de ≪)): nao selecionada pelo revisor
