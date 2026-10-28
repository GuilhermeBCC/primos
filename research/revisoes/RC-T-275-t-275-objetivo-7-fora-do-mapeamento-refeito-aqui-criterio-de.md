---
id: RC-T-275
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-275
ator: critico-T275-s1
severidade: maior
estado: resolvida
origem: revisao critica de T-275
criado_em: 2026-10-27T23:22:32-03:00
atualizado_em: 2026-10-27T23:30:06-03:00
---

# RC-T-275 — T-275: Objetivo 7 fora do mapeamento (refeito aqui, criterio de morte segue disparado); anomalia de GPT 5.6 Sol e erro de comparacao; resto sobrevive

## Contrato e execução

Prometido (`tarefa.md`): congelar README/LICENSE/enunciado dos tres repositorios openai/*, ler o corpo o suficiente para enunciado e método, e dizer por objetivo de `research/objetivos/OBJETIVOS.md` se alguma afirmação do projeto fica superada, contradita ou sem precedência; critério de morte: morre se nenhuma afirmação sob os objetivos ficar assim. Entregue: `outbox/resultado.md` (R1; critério DISPARADO), `como-regenerar.md`, `propostas.md`, 33 trechos conferidos por script, `fontes-t275/` (16 arquivos com sidecar) e `fontes-externas/`.

Conferido por mim (motor: GNU grep 3.0, `grep --version`; `pdftotext` Poppler; `sha256sum`; nunca `-i` com `-F`; nada baixado foi executado):

- **Objetivo 7 no bundle.** `sha256sum research/objetivos/OBJETIVOS.md` = `bundle/arquivos/research/objetivos/OBJETIVOS.md` = `9a292ed7…6576e1`, o hash que `prova-contexto.md` lista (7653 B). `grep -c -i -E "clique" OBJETIVOS.md` = 2 (linhas 57 e 59: Objetivo 7). A varredura D do executor (`varreduras/objetivos-termos.txt`) consultou nove termos sem `clique` (1 arquivo, controle `primorial` reencontrado), e `resultado.md` §2 mapeia "seis objetivos". O Objetivo 7 estava dentro do bundle e não foi mapeado.
- **33 trechos.** Reexecutei `node research/tarefas/T-275/outbox/codigo/verifica-trechos.js research/tarefas/T-275/bundle/arquivos`: sha256 do script = `ba50ba93…` (igual ao do evento 000007), saída idêntica (`diff`) a `tabelas/verifica-trechos.txt`: 33 achados, 0 ausentes, controles negativos 0/4.
- **long_gaps.pdf (rede, scratchpad, sem executar).** O PDF obtido por WebFetch tem sha256 `e7ede84b…104b` (igual a `SHA256SUMS-downloads.txt`); `pdftotext -layout -enc UTF-8` dá 29317 B, sha256 `aa47603f…d033` (igual ao declarado). GNU grep 3.0, `-i -E`, 1 arquivo legível: `Jacobsthal`, `covering system`, `primorial`, `Maier`, `Pomerance`, `Iwaniec` = 0; controle positivo `Konyagin` = 4 (mesmo número do executor). A ausência reproduz sobre o texto integral. `coprime` tem 4 linhas (l.137, 369, 375, 505), todas na análise de somas de divisores, nenhuma sobre Jacobsthal.
- **Licenças e hashes.** `sha256sum fontes-t275/PrimeGaps186/LICENSE` = `ten-proofs/LICENSE` = `c71d239d…0ab4`; `LongGapsBetweenPrimes/LICENSE` = `cfc7749b…d30`; `short_gaps_numerics.pdf` = `79190b2c…0031`; todos iguais ao `alvo_sha256` dos sidecares onde conferi (LICENSE e PDF de PrimeGaps186) e a `SHA256SUMS-downloads.txt`. `grep -c "Apache License"` = 4 em cada um dos três LICENSE. `long_gaps.pdf` e `ten-proofs-oai.pdf` não foram congelados (só excertos), como declarado.
- **PrimeGaps186 / Polymath.** `resultado.md` §1.1 não afirma que 186 bate o 246: diz "nao e comparavel", situa o 186 entre 246 (incondicional) e 6 (sob EH generalizada), nomeia `physical_integral_bounds` como "nao e teorema publicado" e carrega `[LIDO — abstract, via resumo parafraseado do WebFetch; corpo nao lido]` para Polymath 8b. Passa a pergunta 9.
- **G1 e G5a.** `draft_artigo_fase1.tex` l.218 (no bundle) termina com "The state-of-the-art lower bounds on maximal prime gaps ... Ford, Green, Konyagin, Maynard, and Tao": a classificação "superada, condicional a correção do Teorema 1.1" se sustenta pelo excerto (Teorema 1.1 "improves (1.1) by a factor log2 X", sobre o limite de FGKMT por fator log_2/log_3, verificado abaixo). G5a: `uniformidade_elliott_halberstam.md` l.75 ("Zhang ... Maynard-Tao ... nível θ > 1/2") contra l.117 ("Não existe na literatura um resultado de tipo BV com nível > 1/2 para qualquer família de módulos"): a contradição interna existe e é independente dos três repositórios.

## Achados

1. **maior — O Objetivo 7 ficou fora do mapeamento e do critério de morte.** `resultado.md` §2 e §3 ("seis objetivos", "O texto do dono nao nomeia os temas") ignoram a linha 57 de `OBJETIVOS.md`. A conclusão do executor (critério disparou) precisa ser reconferida com o Objetivo 7; fiz isso abaixo e ela se mantém, mas o resultado entregue não a contém. Menor conserto: acrescentar ao resultado (ou ao registro do integrador) a tabela do Objetivo 7 abaixo e trocar "seis" por "sete".

   **Mapeamento refeito contra o Objetivo 7 ("algoritmo polinomial para o problema do clique máximo")**, vínculo por tema (clique), como a regra pré-registrada de `instrucoes.md` §4 exige texto do dono ou dossiê:

   | linha sob o Objetivo 7 | relação com os três repositórios | base (comando) |
   |---|---|---|
   | C-021 / `PSQ-c-021` (isomorfismo crivo↔clique; "curvatura = 1 → P; > 1 → NP-difícil") | **intocada** | `grep -c -i -E "clique"` em `ten-proofs-termos.txt`: zero hits no texto integral de ten-proofs (253 páginas, 1 arquivo, controle `Shannon` 6); nos arquivos congelados de `fontes-t275/` a única linha com `clique` é um identificador Lean do comparador de ten-proofs. Nenhum dos três trata de algoritmos para clique, curvatura ou dificuldade NP |
   | `artigos/09_paley_clique_ramsey` (ω(P_p), cotas de R(k,k) por Paley, 2 cores) | **intocada** | objeto distinto: o capítulo 9 é R_k(3), k cores, triângulo, k grande; ten-proofs tem zero `Paley` e zero `R(k, k)` (`ten-proofs-termos.txt`) |
   | C-086 (SAT+FWL para R(3,10)) | **intocada** | zero `R(3, 10)` em ten-proofs; R(3,10) é 2 cores, o capítulo 9 não o cobre |
   | ten-proofs item 9 (R_k(3) ≥ (c k^{1/3}/log k)^k; Shannon capacity de grafos com α = 2 é ilimitada) | **fonte, não afirmação do projeto** | `[LIDO — excerto ten-proofs-cap9, Teorema 1.1 e Ramsey–Shannon]`. Teste de sensibilidade: `grep -r -l -i -E "Shannon capacity|capacidade de Shannon|independence number|n[uú]mero de independ"` em `research/objetivos`, `research/labs`, `artigos`, `fontes-legadas` devolve só um arquivo de `curvas_elipticas_schoof` e um HTML de referência de Evans; nenhuma afirmação do projeto sobre capacidade de Shannon ou número de independência existe para ser tocada |
   | IPR "S(n) ≤ R_n(3) − 2" (lab inevitabilidade, adjacente ao Objetivo 7 só por Ramsey) | **complementada** | a desigualdade segue verdadeira; R_k(3) superexponencial não implica cota para S(k) (G6 do executor) |

   Vínculo por dossiê (sensibilidade que o executor não considerou): `REGISTRY.md` l.26-28 (`F-03: Complexidade NP × Bacias CRT`, "EM FOCO — isomorfismo crivo↔clique + álgebra aritmética de cliques", claims C-020, C-021, C-074..C-081) agrupa a Frente C (C-020; `draft_artigo_fase1.tex`, onde mora G1) com a frente do clique. Se o integrador ou o dono lerem F-03 como o dossiê do Objetivo 7, G1 ("superada, condicional") passaria a estar sob um objetivo e o critério de morte NÃO dispararia. Minha leitura, que mantenho: o Objetivo 7 foi registrado hoje, o dono o limita a "clique máximo" ("não é diretamente P vs NP"), nenhum texto liga F-03 ao Objetivo 7, e reinterpretar o critério depois de ver o resultado é vedado (`revisor-critico.md` §10); a Frente C trata de cobertura/CRT e da muralha SAT, não do problema do clique. Logo, **sob o Objetivo 7 por tema, nenhuma linha fica superada, contradita ou sem precedência, e o critério de morte segue DISPARADO**. A sensibilidade F-03 fica declarada para o integrador, que é quem julga conformidade do critério.
2. **menor — A "anomalia" de GPT 5.6 Sol é erro de comparação do executor.** `resultado.md` §1.2 diz que a cota com `log_4 X` no denominador "seria menor que a de FGKMT e contradiz 'improving…'". Pelo layout do `pdftotext` (numerador `log X log2 X`, denominador `log4 X`), Sol = `log X · log_2 X / log_4 X` e FGKMT = `log X · log_2 X · log_4 X / log_3 X`. Com t = log_3 X, log_4 X = ln t, log_2 X = e^t: Sol/FGKMT = t/(ln t)² (calculado em `node -e`: 1,93 em t = 5; 1,89 em t = 10; 4,72 em t = 100), que tende a infinito. A cota é **maior** que a de FGKMT, exatamente como o texto diz ("improving"), e o Teorema 1.1 é maior que as duas (Teorema/Sol = log_2 (log_4)²/(log_3)² → ∞). Não há inconsistência no texto; a renderização de `log_4` no denominador está certa. Efeito: a nota "nao usei essa cota" e a linha de `prova-contexto.md` ("aparente inconsistencia… nao resolvida") não procedem, e o texto passa a dizer que a literatura citada pelo artigo já tinha uma cota de fórum (Erdős Problems) acima de FGKMT antes do Teorema 1.1, o que reforça G1 sem alterá-lo. Menor conserto: trocar a anomalia por essa comparação (com a fórmula), mantendo o rótulo de que a cota de Sol é só atribuída pelo artigo.
3. **menor — "logo o resultado nao e uma cota para j(P_k)" é afirmação sobre a construção, não sobre a possibilidade.** O fato sustentado: na prova do Teorema 1.1 os elementos sobreviventes N+s (s ∈ S) são coprimos com Q (nenhum primo ≤ x os cobre) e só são compostos por primos auxiliares em (z, y] com z > H > x (`H < z < y < Q` e `x < H`, excerto l.35 e 48), portanto a lacuna produzida não é um intervalo de não-coprimos com o primorial. O texto não prova que nenhuma outra construção dê j(P_k); a frase deve dizer "a prova não produz". Menor conserto: reescrever a frase com esse escopo.
4. **menor — Regenerabilidade do bundle (pergunta 10 e item 6 do pedido): suficiente, com um aviso a repetir.** `como-regenerar.md` §4 documenta que `fontes-t275/ext/<x>` no bundle = `research/tarefas/T-275/fontes-externas/<x>` no repositório vivo (cópias temporárias apagadas, porque `FONTES-E-ESCRITA.md` §8 reserva `fontes-tNNN` a cópia verbatim), e `README.md` de `fontes-externas` traz a seção "Regenerar" com `git ls-remote`, `curl` e `pdftotext`. Verifiquei que o mapeamento é reproduzível: o script lê o bundle e dá saída idêntica. Exclusões de `prova-contexto.md` olhadas uma a uma: nenhuma muda a conclusão (os `.lean` e o certificado não entram em nenhuma afirmação; PDF integral de long_gaps conferi eu mesmo; `varredura-2` tem contagens em `COMANDOS.md` §B; T-276 e T-273 não são fontes de nenhuma afirmação deste resultado). Defeito residual: a exclusão `research/tarefas/` (demais) deixou T-226 só via `RES-T-226`, e a frase "T-226 ja mediu a tabela de Ziller e rebaixou o 0.43" (G4) vem desse resultado, não de comando próprio; o executor já a trata como assunto de T-226/T-227. Menor conserto: marcar G4 como "segundo RES-T-226", leitura.

Nenhum achado bloqueante.

## Explicação rival

Para "o critério disparou": a explicação mais barata é que o executor concluiu isso sem o Objetivo 7 e a conclusão ficou certa por acaso, porque o Objetivo 7 é sobre algoritmos para clique e os três resultados tratam de lacunas entre primos e de R_k(3). Verifiquei essa explicação (tabela do achado 1): é a que se sustenta, com a ressalva do dossiê F-03. A rival oposta, de que o critério não dispara porque o Objetivo 7 liga clique a Ramsey e o item 9 é Ramsey, não se sustenta: R_k(3) com k cores não é cota nem algoritmo para clique máximo, e não há afirmação do projeto sobre Shannon capacity ou número de independência para ser superada. Para "G1 superada": a explicação rival seria que o draft fala de lacunas em escala Jacobsthal e não de G(X); o próprio texto do draft diz "maximal prime gaps", então a superação é de fato sobre G(X), condicional à correção do manuscrito (Lean `self-assessed`).

## O que não caiu

- As três leituras de repositório (README, axiomas, `formalization.yaml`) e as marcações `[LIDO — …]`: nenhuma afirmação de ausência ou de ineditismo sem profundidade declarada. PrimeGaps186 não é apresentado como superando 246.
- A ausência de Jacobsthal em long_gaps.pdf (reproduzida sobre o texto integral, com controle positivo), os 33 trechos, os sha256 de dois LICENSE e do PDF congelado, as licenças Apache-2.0, a não-congelação de PDFs sem licença declarada.
- G1 (superada, condicional), G5a (contradição interna real, independente dos repositórios) e G2/G5b como classificadas (fora de objetivos por tema).
- O critério de morte dispara também com o Objetivo 7 (achado 1), pelo vínculo por tema; a sensibilidade F-03 está declarada.

## Oportunidades

- Propostas do executor decididas por `propor.js confirmar` (ver `propostas.md` após a confirmação). A nota datada de G1 em `draft_artigo_fase1.tex` (em `artigos/`) só pode ser aplicada pelo integrador via `sobrepor-nota.js`; ela segue como oportunidade de registro, não como edição minha.
- Pergunta aberta para o dono ou o integrador (não é condição de parecer): F-03 do REGISTRY deve ser ligado ao Objetivo 7? Sem resposta escrita, a leitura por tema vale.
