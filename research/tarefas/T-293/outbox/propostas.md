---
id: PROP-T-293
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-23
atualizado_em: 2026-11-23
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila até ser confirmado — propor é barato de propósito; admitir é de outro ator.

Nenhum arquivo de lab, dossiê ou `fontes-legadas/` foi tocado. Blocos: (A) notas datadas prontas com lugar exato; (B) propostas de tarefa; (C) oportunidades. Os textos vêm de `RES-T-293` §§1–8. Os números de linha foram lidos nas **cópias congeladas** do bundle (`research/tarefas/T-293/bundle/arquivos/research/…`, por `grep -n` e `sed -n`); o integrador deve **reconferir nos arquivos vivos** antes de editar. **Aplicar só se `RC-T-293` não tiver achado bloqueante** contra §§3–6 de `RES-T-293`. Todas dizem a mesma coisa sobre o grau de certeza da H1: **a derivação refeita em `T-292` ficou fechada nos pontos que ela própria listava como esboço ou citação não lida, exceto que os originais de Vaaler e van der Corput continuam não lidos; H1 segue hipótese, sem promoção a claim, e `Atualização T-292` continua valendo como escrita.**

## A. Notas datadas prontas

### A1. Lab `p007-lei-parabolica-r3` — `research/labs/p007-lei-parabolica-r3/lab.md`

**Lugar exato.** Subseção nova `### Atualização T-293 (2026-11-23): Perron e lemas fechados; H1 segue hipótese`, **depois** da subseção `### Atualização T-292 (…)` (que ocupa as linhas 71–78 da cópia congelada; termina no marcador `- **Numérico.** O apoio de contagem-lema21 …`, linha 78; a linha 79 é vazia) e **antes** de `## Técnicas descartadas` (linha 80). Atualizar `atualizado_em` e acrescentar entrada em `lab.log.md` com o motivo "T-293 fechou por escrito a separação por Perron e substituiu a contagem de Fouvry–Iwaniec por prova direta; Vaaler e van der Corput seguem com enunciado lido só em fonte secundária; a nota registra isso sem mudar o critério (a)". Não alterar as notas de `T-288`, `T-290` e `T-292`.

**Texto.**

> Nota datada, aplicada pelo `revisor-integrador` como entregue em `RES-T-293` (parecer `RC-T-293`). Não altera o critério de encerramento nem as notas anteriores.
>
> `T-293` fechou, por escrito, os pontos que `RES-T-292` §4.6 listava como esboçados ou citados e que `RC-T-292` pediu para fechar: (i) **a separação de `D < mn ≤ 2D` por Perron truncado**, com `T = D²`, `c = 1/ln x` e extremos meio-inteiros, está escrita por inteiro, com prova da fórmula truncada; o custo é um fator `2F ≈ 1,2·ln x` e um erro `≪ x^(−1/2+ε)`, isto é, a primeira cláusula do critério de morte (erro `≫ x^(11/24)` em `D ≈ √x`) **não disparou**; (ii) **a contagem de Fouvry–Iwaniec foi substituída por prova direta** para `α = β = 1` (Lema C, constantes `27` e `48,8`), testada por força bruta em 315 células com `A ≠ B`, que cobre o caso `H' ≠ M` que o parecer apontou como não testado; (iii) a álgebra de expoentes foi refeita em frações exatas, com `K` clampado em `[1, H'M]` e `H'` de `1` a `D`.
>
> - **Profundidade das fontes.** [**Nenhum dos três originais foi lido**: Vaaler (Bull. AMS 1985) devolveu HTTP 403 e não foi aberto por outro caminho; Graham–Kolesnik é livro; Fouvry–Iwaniec (J. Number Theory 1989) não tem texto aberto achado]. Os enunciados de Vaaler e de van der Corput foram **lidos em fontes abertas que os citam** (Nowak arXiv 0809.3924 Lema 1; Ding arXiv 2211.10621 Lema 2.1; LWY Lema 2.3) e **as hipóteses foram conferidas** nas somas de `RES-T-292` §§4.2–4.3; nenhuma é violada. Como nenhum original foi lido, **a segunda cláusula do critério de morte da `T-293` não pôde disparar**, e isso não é confirmação no original.
> - **O que ainda é só leitura ou citação.** Vaaler e van der Corput (enunciados secundários; a posição de `α` no enunciado de van der Corput vem de leitura com perda de símbolos); a identidade de Vaughan e a classificação em tipos I e II (`RES-T-292` §4.1, classificação por leitura); Ma–Wu (5.16) segue **não lido** (vão `OP-985`), embora o tipo I não dependa dele; a versão publicada de LWY segue não lida.
> - **Comandos.** `node research/tarefas/T-293/outbox/codigo/expoentes-t293.js` (107 `OK`, 0 `FALHA`); `contagem-elementar.js` (0 violações em 315 células); `perron-custo.js` e `perron-numerico.js` (0 violações); `lemas-numerico.js` (0 violações de Vaaler em 1 200 000 pontos). Numérico: confere enunciados e constantes em tamanho pequeno; apoio, não prova.
> - **Estado.** H1* continua **hipótese**. O que mudou: a condição que `T-292` deixou ("Perron esboçado; contagem de Fouvry–Iwaniec citada e não lida") deixou de ser pendência; sobram pendências de **leitura de original** (Vaaler, van der Corput) e a do mérito (`RC-T-293`). Sem promoção a claim; o critério (a) deste lab continua sem desfecho `resolvida` (a barra de `AGENTS.md` §2.5 exige parecer e conformidade e esta nota não os substitui).

### A2. Nota da pesquisa — `research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md`

**Lugar exato.** **Ao fim do arquivo**, depois da linha 148 da cópia congelada (item `4.` da lista da "Atualização T-288"). O arquivo tem 148 linhas e **não** contém "Atualização T-292" (`grep -n "Atualiza"` devolve só as linhas 128 e 142: o `integrador-t292` não a aplicou aqui). **Defeito conhecido, `OP-986`:** a "Atualização T-290" (linha 142) corta a lista da "Atualização T-288", cujos itens `3.` e `4.` ficaram nas linhas 145–148; **não tentar consertar aqui**, acrescentar ao fim. Entrada em `forma-fechada-ruido-2026-11-23.log.md`.

**Texto.**

> **Atualização T-293 (2026-11-23).** Nota datada aplicada pelo `revisor-integrador`; o corpo acima e as notas de `T-288` e `T-290` não foram reescritos. Base: `RES-T-293`, parecer `RC-T-293`. A "Atualização T-292" do lab (`lab.md`) registra que `T-292` falhou pelo critério de morte e que a derivação própria ficou sem integração; esta nota não a repete.
>
> Os três pontos que a derivação de `RES-T-292` deixava como esboço ou citação não lida e que o parecer `RC-T-292` pediu para fechar foram atacados em `T-293`: a separação por Perron (com `T = D²`) ficou escrita por inteiro e **não** dispara o critério de morte (erro de truncamento `≪ x^(−1/2+ε)`, contra o limite `x^(11/24)`); a contagem de Fouvry–Iwaniec foi **substituída por prova direta** (para `α = β = 1`) e testada com `H' ≠ M`; a álgebra de expoentes cobre `H'` de `1` a `D`. **Fica aberto:** os enunciados de Vaaler e de van der Corput foram lidos **só em fontes secundárias** (os originais não abriram: HTTP 403 e livro), Ma–Wu (5.16) segue não lido, e a derivação ainda é reconstrução de um agente. H1 segue **hipótese**; a forma segue hipótese do Guilherme Farias Lima; precedência da constante segue com `T-291`.

### A3. Dossiê `C-091` — `research/evidencias/brain/C-091/evidencia.md`

**Lugar exato.** Na seção `## Nota datada 2026-11-23 — fonte analítica da constante (T-288)` (linha 47 da cópia), **depois** do último marcador da "Atualização `T-290`" (linha 62 da cópia: `- Este dossiê continua sem promoção a claim; …`) e **antes** de `## Proveniência e reprodução` (linha 65). **O arquivo é CRLF** (67 caracteres CR; `tr -cd '\r' < evidencia.md | wc -c`) e deve continuar CRLF. Não tocar enunciado, `estado_epistemico`, `rigor`, `originalidade` nem `legado_*`. Entrada em `evidencia.log.md`. Esta nota **não** substitui uma "Atualização T-292" (o dossiê da cópia congelada tem só a de `T-290`, linha 58, `grep -n "^Atualiza"`).

**Texto.**

> Atualização `T-293` (2026-11-23), parecer `RC-T-293`. Mesmas restrições: não toca o enunciado, `estado_epistemico`, `rigor` nem `legado_*`.
>
> - A condição "condicional à Proposição 4.1 de LWY" da nota de `T-290` segue **sem promoção**. `RES-T-293` fechou a separação por Perron (custo `2F ≈ 1,2·ln x`, erro `≪ x^(−1/2+ε)`, critério de morte não disparado) e substituiu a contagem de Fouvry–Iwaniec por prova direta; sobram como pendência **os originais de Vaaler e de van der Corput, não lidos** (enunciados lidos em fontes secundárias, hipóteses conferidas nas somas) e o mérito do parecer. A fonte analítica da constante `1,1048986` de `θ = 1/2` depende dessa derivação e do Teorema A de `RES-T-288`. Dossiê continua sem promoção a claim; o rigor segue o que o dossiê declara.

### A4. Ponteiros

Nenhuma edição em `RES-T-288`, `RES-T-290`, `RES-T-292` nem em `RC-T-*`. Só citar `RES-T-293` nas notas A1–A3.

## B. Propostas de tarefa

**B1. Leitura dos três originais por quem tem acesso institucional** (Vaaler, Bull. AMS 12 (1985) 183–216, Teorema 18; Graham–Kolesnik, Teoremas A.6 e 2.2; Fouvry–Iwaniec, J. Number Theory 33 (1989) 311–333, Lema 1), para confrontar os enunciados que `RES-T-293` §4 usou em fontes secundárias. **Critério de morte:** abandona se, com os três abertos, os enunciados coincidirem com os de §4 (então o vão fecha sem tarefa); muda de rumo se alguma hipótese diferir. **Isto é o `OP-985` ampliado**; a tarefa só nasce se o dono ou alguém com acesso a pedir. Custo: minutos de quem tem acesso; para o agente, inacessível.

(Não proponho mais tarefa: o próximo passo natural, `T-289` (média quadrática) e `T-291` (precedência), já existem.)

## C. Oportunidades

**C1. Registro** — `OP-985` (já aberta): acrescentar ao "Andamento" que, em 2026-11-23, `ams.org` devolveu HTTP 403 a `curl` e a `WebFetch` para o artigo de Vaaler e que a busca de Fouvry–Iwaniec (1989) devolveu só referências; o vão é o mesmo (acesso institucional) e agora cobre os **três** lemas de `RES-T-292` §4.6. Nenhuma rota de contorno foi tentada.

**C2. Defeito** — `RES-T-292` §4.2 (ii) usa `λ₂ = hxm²/(4D³)` (`0,25`), mas com `B = 2,001D` o mínimo exato de `f''` dá `2/2,001³ = 0,24963` [relato: `node -e "console.log(2/2.001**3)"` = `0.24962537468773427`], e a razão `2D²/(mhx) ≤ 2C²` correspondente é `4,01·D²/(hxm) ≤ 4,01C²` com o `λ` exato (`RES-T-293` §4.2). Sem efeito em expoente. Tipo `defeito`, ferramenta do fluxo: nenhum, é redação de resultado concluído. Corrigir por errata datada ao lado de `RES-T-292`, não por reescrita (resultado imutável).

**C3. Registro** — `OP-986` (já aberta, defeito de `forma-fechada-ruido-2026-11-23.md`): `RES-T-293` não a consertou e a nota A2 foi desenhada para não depender do conserto. Nada a fazer aqui.

[relato: `0809.3924` e `2211.10621` são identificadores arXiv baixados por `curl` e abertos por `pdftotext` nesta tarefa; `1 200 000` é `pontos=1200000` em `tabelas/lemas-numerico.saida.txt`.]
