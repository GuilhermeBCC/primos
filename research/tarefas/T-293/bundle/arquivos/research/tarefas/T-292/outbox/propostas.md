---
id: PROP-T-292
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-23
atualizado_em: 2026-11-23
decidido_por: critico-t292
decididas: 1
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila até ser confirmado — propor é barato de propósito; admitir é de outro ator.

Nenhum arquivo de lab, dossiê ou `fontes-legadas/` foi tocado. Blocos: (A) notas datadas prontas com lugar exato; (B) propostas de tarefa; (C) oportunidades. Os textos vêm de `RES-T-292` §§1, 3, 4.5, 4.6 e 5. Os números de linha abaixo foram lidos nas **cópias congeladas do bundle** (`research/tarefas/T-292/bundle/arquivos/research/…`, comando `grep -n` e `sed -n` sobre elas); o integrador deve **reconferir nos arquivos vivos** antes de editar. **Aplicar só se o parecer `RC-T-292` não tiver achado bloqueante contra a prova de `RES-T-292`**; se o crítico reprovar um dos passos de §4.6, o texto das notas muda para "verificação independente falhou em [passo]".

## A. Notas datadas prontas

Todas dizem a mesma coisa: a condição "se a Proposição 4.1 de LWY estiver certa" das notas de `T-290` passa a ser "**coberta por derivação independente na faixa `D ≤ C√x`**, com ressalvas". Nenhuma promove claim, e nenhuma muda enunciado, `estado_epistemico`, `rigor`, `originalidade` ou `legado_*`.

### A1. Lab `p007-lei-parabolica-r3` — `research/labs/p007-lei-parabolica-r3/lab.md`

**Lugar exato.** Dentro de `## Resultado intermediário (T-288, OP-981, 2026-11-23)`, **depois** da subseção `### Atualização T-290 (2026-11-23): H1 por citação, condicional` (que ocupa as linhas 59–69 da cópia congelada, terminando no marcador `- **Critério (a) deste lab.**…`; a linha 70 é vazia) e **antes** de `## Técnicas descartadas` (linha 71 da cópia). Nova subseção `### Atualização T-292 (2026-11-23): LWY 4.1 refeita na faixa D ≤ C√x`. Atualizar `atualizado_em` e acrescentar entrada em `lab.log.md` com o motivo "T-292 refez por escrito os termos tipo I e II de LWY 4.1 em x^(3/7) ≤ D ≤ C√x e reproduz (x³D²)^(1/9), (x²D⁷)^(1/12) e o corte x^(6/13); a condição 'se LWY 4.1 estiver certa' das notas de T-290 passa a 'coberta por derivação independente, com ressalvas'". Não alterar o critério de encerramento nem as notas de `T-288` e `T-290`.

**Texto.**

> Nota datada, aplicada pelo `revisor-integrador` como entregue em `RES-T-292` (parecer `RC-T-292`). Não altera o critério de encerramento nem as notas de `T-288` e `T-290` acima.
>
> `T-292` **refez por escrito, com expoentes**, os termos tipo I e tipo II da Proposição 4.1 de Liu–Wu–Yang (arXiv 2105.10844 v1) na faixa `x^(3/7) ≤ D ≤ C√x`, por identidade de Vaughan, Vaaler, teste da segunda derivada de van der Corput (par `(1/2,1/2)`) e Cauchy–Schwarz com agrupamento, sem tomar a Proposição 3.1 de LWY como caixa-preta. A derivação **reproduz** `(x³D²)^(1/9)` (tipo I), `(x²D⁷)^(1/12)` (tipo II, eq. (4.3) de LWY com `δ = 0`) e o cruzamento em `x^(6/13)`, e dá `Σ_{p≤C√x} ln p · ψ(x/p) ≪ x^(11/24+ε)`, que cobre H1\*. (O `6/13` das notas de `T-290` continua verdadeiro a fortiori; aquele corte trivial não era necessário porque a eq. (4.2) vale abaixo de `x^(6/13)`.) A condição "se a Proposição 4.1 de LWY estiver certa" passa a **"coberta por derivação independente nesta faixa, com as ressalvas abaixo"**.
>
> - **Profundidade.** [LIDO — LWY texto completo, §§1–5; **Ma–Wu: só o resumo** (corpo atrás de paywall) — **vão de literatura**; versão publicada de LWY (Indag. Math. 33 (2022) 388–396): **existe, não lida** (HTTP 403 do editor), enunciado da 4.1 publicado **não comparado**]. O termo tipo I foi derivado sem a eq. (5.16) de Ma–Wu e coincide com o primeiro termo de (4.10) de LWY.
> - **Ressalvas.** A derivação cita sem reler o lema de Vaaler, a contagem de Fouvry–Iwaniec (Lema 2.1 de LWY) e o teste da segunda derivada de van der Corput; a separação de `D < mn ≤ 2D` por Perron é esboço; é reconstrução de um único autor-agente, **não verificação formal** (`RES-T-292` §4.6).
> - **Divergências com LWY v1** (nenhuma afeta (4.3) na faixa `D ≤ C√x`): o termo `X^(−1/2)HMN` de (3.2) aparece impresso em (4.7) como `(x^(−1)DH′)^(1/2)`, mas por substituição direta vale `D^(3/2)x^(−1/2)H′^(−1/2)`; a otimização de (4.9) em `[1, D^(1/2)]` não atinge `(x^(−1)D²)^(1/3)` (vale `D^(1/2)`, absorvido por `D^(5/6)`); a condição `H′ ≤ N` é desnecessária com `δ = 0` (`RES-T-292` §4.5).
> - **Comandos.** `node research/tarefas/T-292/outbox/codigo/expoentes-prova-propria.js` (álgebra de expoentes em frações exatas; 28 `OK`, 0 `FALHA`); `node research/tarefas/T-292/outbox/codigo/vaughan-identidade.js` (identidade, `n ≤ 40000`, erro máximo `1.421e-14`). Numérico: apoio, não prova; razões `≈ 10^(−2)`, nenhuma célula `≥ 1` (`RES-T-292` §5.3).
> - **Estado.** H1 segue **sem promoção a claim**; a forma segue hipótese do Guilherme Farias Lima. O critério (a) deste lab continua sem desfecho `resolvida` (exige também o teste fora da amostra e a barra de `AGENTS.md` §2.5); esta nota não o cumpre.

### A2. Nota da pesquisa — `research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md`

**Lugar exato.** **Ao fim do arquivo**, depois da linha 148 da cópia congelada. **Atenção a um defeito anterior:** a "Atualização T-290" (linhas 142–144) foi inserida **no meio** da lista numerada da "Atualização T-288", cujos itens `3.` e `4.` ficaram nas linhas 145–148, **depois** da nota de `T-290` (comando: `sed -n 126,148p` na cópia congelada). A nota nova vai ao **fim do arquivo** (depois da 148), sem tentar consertar o defeito; o conserto é a oportunidade C2. Entrada em `forma-fechada-ruido-2026-11-23.log.md`.

**Texto.**

> **Atualização T-292 (2026-11-23).** Nota datada aplicada pelo `revisor-integrador`; o corpo acima e as notas de `T-288` e `T-290` não foram reescritos. Base: `RES-T-292`, parecer `RC-T-292`.
>
> A condição "se a Proposição 4.1 de LWY estiver certa" da nota de `T-290` passa a **"coberta por derivação independente na faixa `D ≤ C√x`"**: `T-292` refez os termos tipo I e II com o par `(1/2,1/2)` (Vaughan, Vaaler, segunda derivada, Cauchy–Schwarz com agrupamento) e reproduz `(x³D²)^(1/9)`, `(x²D⁷)^(1/12)` e o corte `x^(6/13)`; dá `Σ_{p≤√N} ln p · ψ(aN/p) ≪ N^(11/24+ε)`. O termo tipo I não depende mais da eq. (5.16) de Ma–Wu. **Fica aberto:** Ma–Wu (5.16) **não lido** (paywall; vão de literatura), a versão publicada de LWY **não lida**, os lemas de Vaaler, Fouvry–Iwaniec e van der Corput **citados sem reler**, e a separação de variáveis por Perron em esboço (`RES-T-292` §4.6). H1 segue sem promoção a claim; a precedência da constante segue com `T-291`.

### A3. Resultado `RES-T-290` e `RES-T-288` — ponteiro

**Lugar exato.** Nenhuma edição em `RES-T-288` nem em `RES-T-290` (entregas concluídas, imutáveis). Só citar `RES-T-292` nas notas A1, A2 e A4.

### A4. Dossiê `C-091` — `research/evidencias/brain/C-091/evidencia.md`

**Lugar exato.** Na seção `## Nota datada 2026-11-23 — fonte analítica da constante (T-288)` (linha 47 da cópia), **depois** do último marcador da "Atualização `T-290`" (linha 62 da cópia: `- Este dossiê continua sem promoção a claim…`) e **antes** de `## Proveniência e reprodução` (linha 65). **O arquivo é CRLF** e deve continuar CRLF. Não tocar enunciado, `estado_epistemico`, `rigor`, `originalidade`, `legado_*`. Entrada em `evidencia.log.md`.

**Texto.**

> Atualização `T-292` (2026-11-23), parecer `RC-T-292`. Mesmas restrições: não toca o enunciado, `estado_epistemico`, `rigor` nem `legado_*`.
>
> - A condição "condicional à Proposição 4.1 de LWY" da nota de `T-290` fica atualizada: `RES-T-292` refez por escrito os termos tipo I e II dessa proposição na faixa `D ≤ C√x` e reproduz os expoentes `(x³D²)^(1/9)` e `(x²D⁷)^(1/12)`; H1\* passa a estar **coberta por derivação independente nesta faixa, com ressalvas** (lemas de Vaaler, Fouvry–Iwaniec e van der Corput citados sem reler; Perron em esboço; Ma–Wu (5.16) **não lido**; versão publicada de LWY **não lida**). A fonte analítica da constante `1,1048986` de `θ = 1/2` depende dessa derivação e do Teorema A de `RES-T-288`.
> - O comando que reproduz a álgebra: `node research/tarefas/T-292/outbox/codigo/expoentes-prova-propria.js`. Numérico: apoio, não prova.
> - Este dossiê continua sem promoção a claim; o rigor segue o que o dossiê declara.

## B. Propostas de tarefa

### tarefa: fechar os passos citados e esboçados da derivação de LWY 4.1 (separação por Perron e lemas)
- decidido_por: critico-t292
- objetivo: escrever por inteiro a separação de `D < mn ≤ 2D` por Perron truncado com `T = D²` e extremos meio-inteiros para o tipo II de `RES-T-292` §4.3, e reler no original o lema de Vaaler (Graham–Kolesnik, Teorema A.6), a contagem de Fouvry–Iwaniec e o teste da segunda derivada de van der Corput, conferindo as constantes `α` e `C` do §4.2 (ii) e §4.3 (d).
- morte: abandona se a separação por Perron com `T = D²` não fechar o custo em `x^ε` (erro de truncamento `≫ x^(11/24)` em `D ≈ √x`), ou se algum dos três lemas, lido no original, exigir hipótese que as somas de §4.2 e §4.3 violam.
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-P007-LEI-PARABOLICA-R3
- porque: `RES-T-292` §4.6 lista cinco pontos citados ou esboçados; a barra pede que esses cinco sejam fechados por quem não os escreveu.

## C. Oportunidades

### oportunidade C1: vão de literatura — Ma–Wu (Period. Math. Hung. 83 (2021) 39–48) e LWY publicado (Indag. Math. 33 (2022) 388–396), corpos não obtidos
- tipo: registro
- porque: `RES-T-292` §3: o corpo de Ma–Wu está atrás de paywall e a página de LWY publicado devolveu HTTP 403; uma tentativa por rota de contorno foi negada pelo sistema e não foi insistida. Só o dono, por acesso institucional ou biblioteca, pode obter os dois PDFs. Com eles, a eq. (5.16) de Ma–Wu e o enunciado da Proposição 4.1 publicada podem ser comparados com `RES-T-292` §4.2 e §4.5. Registrar não custa; perder o vão é perder o ponto onde a derivação nunca foi comparada com a fonte que o artigo de LWY cita.

### oportunidade C2: defeito de posição — a "Atualização T-290" foi inserida no meio da lista da "Atualização T-288" em `forma-fechada-ruido-2026-11-23.md`
- tipo: defeito
- classe: residuo-de-conserto
- porque: lendo a cópia congelada (`sed -n 126,148p`), os itens `3.` e `4.` da nota de `T-288` ficaram **depois** da nota de `T-290` (linhas 145–148), de modo que quem lê a nota de `T-290` encontra dois itens que não são dela e a lista de `T-288` parece sem os dois últimos. Custo de conserto: mover as linhas 142–144 para depois da 148, com entrada em `.log.md`; perda ao não fazer: leitura errada da proveniência da nota.

## Decisão de critico-t292 em 2026-11-23

- **criada** `T-293` — fechar os passos citados e esboçados da derivação de LWY 4.1 (separação por Perron e lemas)
