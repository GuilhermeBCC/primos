---
id: RES-T-236
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-236
ator: cientifico-T236-s1
bundle_id: bundle:7ff518c6-852b-4520-952a-497007d46a4c
criado_em: 2026-10-11
atualizado_em: 2026-10-12
---

# RES-T-236 — Hagedorn 2009, Hajdu-Saradha 2012 e Costello-Watts 2015: quem publica h(25) e com que precedência

**Estado de execução: `passou`. Rigor alcançado: R1** (leitura de literatura com trechos conferidos
verbatim por script, mais dois cruzamentos numéricos entre tabelas publicadas). `passou` quer dizer só que o
critério de morte pré-registrado não disparou: as três fontes foram lidas no corpo por rota legítima (tabela de
tentativas, linhas 12, 14 e 16). Não quer dizer que algum claim foi confirmado ou retratado; nada aqui promove
nem retrata. A hipótese do lab de bacias CRT é de Guilherme Farias Lima; esta tarefa só trata de quem
publicou h(25) primeiro.

## 0. Hipótese e predição, com a ressalva sobre o momento em que foram escritas

- **Hipótese:** se Hagedorn (2009) calculou h(n) para n < 50, a Tabela 1 dele contém h(25), e as publicações de
  Hajdu-Saradha e Costello-Watts, que o citam como fonte dos valores, não os reimprimem para n = 25.
- **Predição:** (a) a Tabela 1 de Hagedorn tem a linha `25 258`; (b) a varredura de Hajdu-Saradha e de
  Costello-Watts dá zero para `258`.
- **Critério de morte (de `tarefa.md`):** falha se nenhuma das três fontes puder ser lida no corpo.
- **Ressalva honesta:** a montagem (etapa 0) leu os textos antes de eu escrever a predição, então (a) e (b) não
  foram testes cegos. Elas foram conferidas aqui contra o extrato congelado, e o resultado poderia ter sido outro
  (se o 258 estivesse em coluna de outro n, o cruzamento da seção 3 teria mostrado).

## 1. Resposta por fonte

| fonte | versão lida | ano (cabeçalho) | lida no corpo? | publica h(25)? | valor |
|---|---|---|---|---|---|
| Hagedorn, *Computation of Jacobsthal's function h(n) for n < 50* | Math. Comp. 78 (2009), n. 266, pp. 1073-1087 | publicado em 2008-11-20; volume de abril de 2009 | sim [LIDO — texto completo de cópia do Internet Archive, sem conferência byte a byte com o ams.org, 1044 linhas; extrato HAG, linhas 59-61] | **sim** | **258** [LIDO — HAG, linha 86, Tabela 1] |
| Hajdu-Saradha, *Disproof of a conjecture of Jacobsthal* | Math. Comp. 81 (2012), n. 280, pp. 2461-2471 (publicada) | publicado em 2012-03-26 | sim [LIDO — texto completo de cópia do Internet Archive, sem conferência byte a byte com o ams.org, 712 linhas; extrato HSA, linha 59] | **não** (varredura: zero para `258`, `257` e `h(25)`) | remete a Hagedorn |
| Costello-Watts, *An upper bound on Jacobsthal's function* | Math. Comp. 84 (2015), n. 293, pp. 1389-1399 (publicada) | publicado em 2014-11-06 | sim [LIDO — texto completo de cópia do Internet Archive, sem conferência byte a byte com o ams.org, 716 linhas; extrato COW, linha 59] | **não** (varredura: zero para `258`, `257` e `h(25)`) | remete a Hagedorn; cita explicitamente h(49) = 742 |

"Não publica" é afirmação sobre a **varredura**, nas condições da seção 5, e não sobre o artigo inteiro: o motor
foi `RegExp` do Node `v26.7.0` por linha, sem flag `i`; denominador: 712 linhas (Hajdu-Saradha) e 716 linhas
(Costello-Watts) de `pdftotext -layout`, um arquivo cada, decodificado como UTF-8 sem erro; controles positivos:
`234` em Hajdu-Saradha (1 linha, h(24), extrato HSA linha 95) e `742` em Costello-Watts (2 linhas). Comando:
`node research/tarefas/T-236/fontes-externas/extrato236.js` (etapa 0), tabelas na seção 5 de cada extrato.

### 1.1 O que cada artigo diz de Hagedorn (trechos conferidos por `verifica-trechos.js`)

- Hagedorn, Tabela 1: a linha de n = 25 é `15 100   25 258           35 432` [LIDO — HAG, linha 86]. O texto
  que segue diz `us to calculate h(n) for 25 ≤ k ≤ 49.` [LIDO — HAG, linha 94], e que esses valores são as
  entradas sombreadas da tabela. (O artigo escreve `h(n)` e `k` na mesma frase; é a mesma variável, o índice do
  primorial. A sombra não sobrevive ao `pdftotext`, então não verifiquei por cor que a linha de 25 é sombreada: o
  que está lido é a frase, que inclui k = 25.)
- Hajdu-Saradha: `Hagedorn [2] has computed the exact` [LIDO — HSA, linha 81] `values of h(r) for r < 50`, e
  `exact values of h(r) given in [2], we get the exact values of` [LIDO — HSA, linha 98]. O Teorema 1.2 é
  `236 = H(24) > h(24) = 234.` [LIDO — HSA, linha 95]: a fonte para n ≤ 24 é a tabela de Hagedorn e o aporte
  novo é H(r), não h(r).
- Costello-Watts: `From Hagedorn [2] we have explicit values of h(k) for k ≤ 49` [LIDO — COW, linha 100] e
  `culations we have h(49) = 742` [LIDO — COW, linha 87].

## 2. Precedência frente a Ziller 2019

| item | Hagedorn | Ziller |
|---|---|---|
| publicação | Math. Comp. 78 (2009), publicado em 2008-11-20 [LIDO — HAG, linha 61] | arXiv:1903.11973v2, 29 Mar 2019 [LIDO — ZIL (extrato de T-226), linha 61] |
| h(25) | 258 [LIDO — HAG, linha 86] | 258, linha `25 97 113 258 258` (k, p_k, q_k, h, H) [LIDO — ZIL, linha 184] |
| intervalo de h(k) | k ≤ 49 | Tabela 2 cobre k = 20..43 |

- **Precedência:** entre as fontes lidas, Hagedorn publica h(25) = 258 com mais de dez anos de antecedência sobre
  Ziller 2019 (2008-11-20 contra 29 Mar 2019 da v2 do arXiv; a data da v1 não está no extrato). O resumo de Ziller descreve o aporte como o cálculo da função de Jacobsthal
  **máxima** H(k) até k = 43 [LIDO — ZIL, abstract, linhas 6-10 do bloco 1-16]; a coluna h(k) da Tabela 2 está
  rotulada como o primorial Jacobsthal "according to definition 1.2" [LIDO — ZIL, bloco 492-592]. Se Ziller
  recalculou h(k) ou só o reproduziu a partir de Hagedorn, o extrato congelado **não** diz, e o extrato do Ziller
  não foi varrido por `Hagedorn`: o bloco de bibliografia (676-709) congelado em T-226 só traz as refs. [2], [3] e [12].
- **Concordância:** o cruzamento da seção 3 dá 24 de 24 valores de h(k), k = 20..43, iguais entre a Tabela 1 de
  Hagedorn e a coluna h(k) da Tabela 2 de Ziller. Não há conflito de valor.
- **Ziller-Morack 2017** (extrato de T-226) também imprime h(25) = 258 (linha `25 97 258 128 4`, [LIDO — ZIM,
  linha 216]) e declara seguir a notação de Hagedorn 2009 [LIDO — ZIM, linha 85].
- **Consequência para T-226 (fechamento de vão, não correção):** o resultado de T-226 já declarava a lacuna: dizia
  que a primeira publicação de h(25) era "provavelmente Hagedorn 2009 — não lido; isso fica como vão" e deixava a
  prioridade histórica aberta (`sed -n 86,90p` e `sed -n 193,197p research/tarefas/T-226/outbox/resultado.md`, linhas 88
  e 195). Esta tarefa lê o corpo de Hagedorn e fecha esse vão: a Tabela 1 dele traz h(25) = 258, valor igual ao de Ziller
  e de Ziller-Morack. O valor não muda (258, logo K_crit(97) = j(P_25) − 1 = 257 pela ponte demonstrada em T-226) e a
  conclusão de T-226 fica de pé com uma fonte mais antiga. Não há atribuição errada em T-226 a corrigir. Não reescrevo
  T-226; o registro de fechamento está em `propostas.md`.

## 3. Cruzamentos numéricos (`outbox/codigo/verifica-trechos.js`, saída em `outbox/tabelas/verifica-trechos.txt`)

Comando: `node research/tarefas/T-236/outbox/codigo/verifica-trechos.js`, Node `v26.7.0`, saída com exit 0 e
`falhas: 0`.

1. **Seção 1 do script:** 16 trechos citados nesta entrega, todos achados verbatim por `indexOf` na seção 4 do
   extrato (16 de 16; o script procura só entre `## 4. Blocos` e `## 5. Varredura`, para não se reencontrar na
   própria varredura).
2. **Seção 2:** 6 controles negativos (por exemplo `25 257` e `h(25) = 258` na Tabela de Hagedorn, `h(25)` em
   Hajdu-Saradha, `258` em Costello-Watts, `25 97 113 257 257` em Ziller), 0 ocorrências nos 6. Uma primeira versão do
   script procurava no arquivo inteiro e reprovou dois negativos porque achava a *regex da varredura* escrita na
   seção 5 do extrato; corrigi para limitar à seção 4 e deixo registrado: um negativo que se reencontra no próprio
   texto de auditoria não mede a fonte.
3. **Seção 3:** a Tabela 1 de Hagedorn foi lida do bloco de linhas 73-82 (não por regex sobre o número 258): 49 pares
   (n, h(n)), n = 1..49, com h(25) = 258. As linhas 73-75 trazem, no primeiro token, n e h(n) de um dígito
   concatenados (1,2), (2,4), (3,6); o script os separa. Isto atende à instrução de conferir o alinhamento da
   coluna de n = 25 lendo o bloco, e nao so a regex.
4. **Seção 4:** a linha `h(n + 1)` de Hagedorn para n = 19..33 (15 valores, [LIDO — HAG, linha 111]) bate 15 de 15
   com a Tabela 1 do mesmo artigo. É redundância interna da fonte primária: o 258 aparece duas vezes, em duas tabelas,
   uma como h(25) e outra como h(n+1) com n = 24.
5. **Seção 5:** 24 de 24 linhas da Tabela 2 de Ziller (k = 20..43) reconhecidas pelo analisador, 24 de 24 com h(k) igual
   ao de Hagedorn. Se o analisador não reconhecesse uma linha por quebra de coluna do `pdftotext`, ela não contaria
   como igual nem como diferente (o script imprime isso); neste caso nenhuma ficou de fora.

Limite do cruzamento da seção 5: usa o extrato de Ziller de **T-226** (blocos congelados lá), não uma nova leitura
do arXiv. O que foi lido por mim e é novo nesta tarefa são as três fontes da Math. Comp.

## 4. Impedimentos, vãos e o que NÃO foi lido

- **ams.org e a página do autor dão HTTP 403 a `curl`** (Cloudflare `Cf-Mitigated: challenge`, em 2026-10-12 UTC);
  nenhum desafio foi contornado e o `WebFetch` também recebeu 403. As três leituras vieram de cópias do **Internet
  Archive**: Hagedorn, da cópia da página do próprio autor (`hagedorn.pages.tcnj.edu`, snapshot de 2026-06-12);
  Hajdu-Saradha e Costello-Watts, do PDF do ams.org arquivado em 2025-09-07 e 2025-09-15. Os três PDFs trazem o
  cabeçalho da revista (`Math. Comp.` volume, número, páginas), então são as versões paginadas, não preprints. O
  `sha256` de cada PDF está no front matter do extrato. Não comparei byte a byte com o PDF do ams.org (inacessível
  aqui), e o Internet Archive pode ter alterado a cópia; o cabeçalho e o conteúdo conferem com o que o resumo do
  ams.org (lido no navegador) anuncia para Hagedorn.
- O ams.org afirma, na página de resumo de Hagedorn lida no navegador, que PDFs de volumes com mais de cinco anos são
  de acesso livre; o Unpaywall marca as três como acesso aberto. Isso sustenta que a rota é legítima, não que o
  `curl` seja aceito.
- **Hajdu-Saradha e Costello-Watts: preprint × publicado.** T-226 leu os preprints (Debrecen e arXiv); aqui li os
  publicados. Não comparei os textos inteiros; só a varredura de `258`/`257`/`h(25)` coincide (zero nos dois pares) e o
  controle positivo reaparece em cada um. A diferença de título de Costello-Watts (arXiv "A computational upper bound...",
  Math. Comp. "An upper bound...") continua sem conferência de conteúdo.
- O manuscrito de Costello-Watts do repositório da UCD (cabeçalho "Volume 00") foi obtido e varrido apenas para
  cotejo (tentativas, linha 17); não entra nas conclusões.
- Não li a v1 de Ziller (só a v2 de T-226) nem o resto de Hagedorn além dos blocos do extrato e da varredura da
  montagem: nenhuma conclusão aqui depende da seção do algoritmo.
- A afirmação "primeiro a publicar h(25)" **não** está feita: o que está lido é que Hagedorn a publica em 2008-11-20 e
  que o seu texto trata os valores de 25 a 49 como o aporte novo (HAG, linha 94). Não varri literatura anterior a 2008.

## 5. Anomalias

Nenhuma de valor: os 24 de 24 e os 15 de 15 concordam. Uma de ferramenta, já descrita na seção 3, item 2: um
controle negativo achava a regex de auditoria; corrigido. Uma de redação da fonte: Hagedorn escreve
`h(n) for 25 ≤ k ≤ 49` com `n` e `k` na mesma frase [LIDO — HAG, linha 94].

## 6. Pergunta de transferência (papel, seção 8)

**Sim**, de forma estreita. Estrutura abstrata: "vão de fonte primária declarado numa tarefa anterior, fechado por
leitura posterior do corpo". Frentes candidatas: outros vãos de fonte primária declarados em entregas de T-225/T-226 ou no
lab de bacias CRT, e qualquer texto que cite Ziller 2019 como origem de h(k) para 25 ≤ k ≤ 49 sem mencionar Hagedorn
(o portão de precedência da montagem achou 153 hits em T-225/T-226, nenhum em REGISTRY/RETRACTIONS/STATE; ver
`montagem/portao-precedencia.md`; não li cada hit). Custo real de testar: uma varredura por `Ziller` e `h(k)` nas
mesmas raízes mais leitura de cada ocorrência. Risco de falsa analogia: aqui o vão estava declarado; em outros textos
pode não estar, e Ziller de fato calcula H(k) (máximo) até k = 43 [LIDO — ZIL, abstract]; se Ziller recalculou h(k), o
extrato não diz.

## 7. Arquivos

`outbox/resultado.md` (este), `outbox/como-regenerar.md`, `outbox/codigo/verifica-trechos.js`,
`outbox/tabelas/verifica-trechos.txt`, `outbox/propostas.md`. Fontes: `fontes-externas/` (três extratos, script,
tentativas).
