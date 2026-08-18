# ðŸ“ Log de Pesquisa: Sato-Tate Vertical & Espectro de Cliques

Este log documenta o histÃ³rico de descobertas, validaÃ§Ãµes e experimentos numÃ©ricos que culminaram na fundaÃ§Ã£o deste laboratÃ³rio dedicado Ã  conexÃ£o vertical entre grafos de Paley, famÃ­lias de curvas elÃ­pticas de Legendre e momentos aritmÃ©ticos de formas modulares.

---

## ðŸ“… [06 Jun 2026] - CriaÃ§Ã£o do LaboratÃ³rio e ConsolidaÃ§Ã£o TeÃ³rica
* **AÃ§Ã£o:** CriaÃ§Ã£o do laboratÃ³rio `sato_tate_vertical_cliques` para centralizar a pesquisa da "Sato-Tate Vertical".
* **Contexto:** 
  A conexÃ£o clÃ¡ssica de modularidade investiga uma Ãºnica curva elÃ­ptica $E$ variando o primo $p$ (distribuiÃ§Ã£o horizontal de Sato-Tate). Este laboratÃ³rio consolida a descoberta de que ao fixarmos o primo $p$ e variarmos a curva elÃ­ptica na famÃ­lia de Legendre $E_{0,1,v}$, os momentos dessa distribuiÃ§Ã£o vertical correspondem exatamente Ã s contagens de cliques $c_k$ no grafo de Paley $P_p$.
* **Conquistas Consolidadas:**
  1. **$c_5$ Descoberto & Provado:** DependÃªncia exata de $c_5$ em termos do segundo momento de Frobenius $T_5$ (peso 2 / GL(2)).
  2. **$c_6$ Modular & $W_3(p)$ Identificado:** Mostrou-se que o termo residual $W_3(p)$ (peso 3 / GSp(4)) Ã© mapeado perfeitamente por formas modulares de peso 3 de nÃ­vel 20 (ex: `20.3.d.a` do LMFDB via identidades hipergeomÃ©tricas $_3F_2$).
  3. **Visualizador no Dashboard:** IntegraÃ§Ã£o de um simulador interativo na interface principal (`index.html` e `app.js`) mostrando a evoluÃ§Ã£o dos histogramas verticais e a convergÃªncia dos momentos para as contagens de cliques.
* **PrÃ³ximos Passos:**
  - Realizar red-teaming na hipÃ³tese da **Anomalia Mod 7** para verificar se hÃ¡ alguma obstruÃ§Ã£o geomÃ©trica ou torÃ§Ã£o racional local nÃ£o-trivial associada aos primos desviantes ($701, 1093, 1289, 1373$).
  - Desenvolver script de validaÃ§Ã£o formal para acoplamentos de termos cruzados no clique $c_7$.

---

## [06 Jun 2026] - Levantamento bibliografico inicial e plano de extracao

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R0/R1
* **Hipotese:** A relacao proposta entre contagens de cliques de Paley e momentos verticais de Frobenius deve ser decomposta em claims testaveis contra literatura de generalized Paley graphs, funcoes hipergeometricas finitas, formas modulares e momentos de Frobenius.
* **Implementacao/Teste:** Foram baixados PDFs abertos/arXiv para `referencias/` e verificado que os arquivos salvos possuem cabecalho `%PDF`. Nao houve validacao matematica/computacional de nova formula nesta etapa.
* **Arquivos:** `referencias/INDEX.md`; `PLANEJAMENTO_EXTRACAO_MAXIMA.md`; 10 PDFs em `referencias/`.
* **Resultado:** Corpus inicial criado e plano de leitura/extracao definido. `obsidian/.research/STATE.md` e `obsidian/registry/CLAIMS.md` nao foram encontrados neste checkout, portanto o README do lab deve ser tratado como hipotese interna ate validacao.
* **Status:** Inconclusivo para descoberta; util como preparacao.
* **Motivo:** Levantamento de estado da arte nao confirma a nova relacao; apenas estabelece o material e os criterios para testar.
* **Deve repetir?** Sim, apos localizar referencias primarias pendentes: Cohen 1988, Broere-Doman-Ridley 1988, Evans-Pulham-Sheehan, e Mullin-Yucas 2005.
* **Proximo passo:** Fichar os PDFs e reproduzir primeiro `K_3`/`K_4` por character sums antes de atacar `c_5`, `c_6`, `c_7`.
* **Transferencia possivel:** O metodo de separar termos polinomiais, Gauss/Jacobi, hipergeometricos e modulares pode ser reutilizado em outras frentes que envolvam residuos quadraticos, curvas elipticas e formas modulares.

---

## [06 Jun 2026] - Criacao do scheduler de pesquisa

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R0 operacional
* **Hipotese:** Uma fila controlada por gates de rigor deve reduzir repeticao, impedir promocao prematura e priorizar as validacoes que desbloqueiam a ponte Paley-Legendre.
* **Implementacao/Teste:** Criado `SCHEDULER_PESQUISA.md` com trilhas, estados, prioridades, sprint inicial, bloqueios e criterios de promocao. Nao houve teste matematico nesta etapa.
* **Arquivos:** `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Scheduler inicial pronto para guiar fichamento, validacao `c_3/c_4`, ponte Legendre, red team mod 7 e compressao por orbitas `3F2`.
* **Status:** Funcionou como infraestrutura de gestao; inconclusivo para descoberta matematica.
* **Motivo:** O arquivo organiza execucao e criterios, mas nao produz evidencia sobre a relacao.
* **Deve repetir?** Sim, atualizar o scheduler ao final de cada sessao tecnica.
* **Proximo passo:** Executar `S0-01` e `S0-03`: fichar Dawsey-McCarthy 2020 e criar a primeira validacao exata de `c_3/c_4`.
* **Transferencia possivel:** O modelo de scheduler pode ser reutilizado em outros labs com trilhas de literatura, validacao, red team e promocao.

---

## [06 Jun 2026] - Fichamento Dawsey-McCarthy 2020 e validacao exata K3/K4

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** As formulas conhecidas para `K_3(P_p)` e `K_4(P_p)` no caso Paley `k=2` devem bater exatamente com contagem direta de cliques para primos pequenos `p == 1 mod 4`.
* **Predicao:** Para cada primo testado, a diferenca entre contagem direta e formula fechada deve ser zero para `K_3` e `K_4`.
* **Implementacao/Teste:** Fichado Dawsey-McCarthy 2020 e criado script de validacao direta. O script testou `p = 5, 13, 17, 29, 37, 41, 53, 61, 73`.
* **Arquivos:** `referencias/FICHAMENTO_ESTADO_DA_ARTE.md`; `referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt`; `validacoes/validacao_c3_c4_character_sums.py`; `resultados/validacao_c3_c4_character_sums.txt`; `SCHEDULER_PESQUISA.md`.
* **Resultado:** `status_global: PASSOU`. As diferencas foram zero para `K_3` e `K_4` em todos os 9 primos.
* **Status:** Funcionou como validacao basal R1.
* **Motivo:** A validacao reproduz formulas conhecidas contra contagem direta, mas ainda nao valida `c_5+`, ponte Legendre-Frobenius, `W_3(p)` ou anomalia mod 7.
* **Red Team:** O fichamento encontrou fragilidade no README do lab: a formula interna de `c_3(P_p)` usa `(p-3)/48`, enquanto Dawsey-McCarthy 2020 e a checagem por grafo fortemente regular dao `(p-5)/48`. O README nao foi alterado porque e protegido; tratar a formula antiga como suspeita ate correcao autorizada.
* **Deve repetir?** Sim, expandir a validacao para uma implementacao explicita por character sums, nao apenas formula fechada.
* **Proximo passo:** Fichar McCarthy-Springfield 2024 e implementar a expansao independente de `K_4(P_p)` por caracteres/orbitas.
* **Transferencia possivel:** A rotina de comparar contagem direta vs formula fechada deve ser reutilizada antes de qualquer validacao de `c_5`, `c_6` e `c_7`.

---

## [06 Jun 2026] - Fichamento McCarthy-Springfield 2024 e expansao por caracteres

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A base combinatoria `K_3/K_4(P_p)` deve ser reproduzida tambem por expansao de caracteres com um vertice transladado para `0`, nao apenas por formula fechada ou contagem direta.
* **Predicao:** Para cada primo `p == 1 mod 4`, a expansao por caracteres deve coincidir exatamente com a contagem direta e com as formulas fechadas de Dawsey-McCarthy 2020.
* **Implementacao/Teste:** Fichado McCarthy-Springfield 2024; criado script `validacao_c3_c4_character_expansion.py`. O script testou `p = 5, 13, 17, 29, 37, 41, 53, 61, 73`.
* **Arquivos:** `referencias/FICHAMENTO_ESTADO_DA_ARTE.md`; `referencias/mccarthy_springfield_2024_hypergeometric_orbits_generalized_paley.txt`; `validacoes/validacao_c3_c4_character_expansion.py`; `resultados/validacao_c3_c4_character_expansion.txt`; `SCHEDULER_PESQUISA.md`.
* **Resultado:** `status_global: PASSOU`. A expansao por caracteres bateu com contagem direta e formulas fechadas para `K_3` e `K_4` em todos os 9 primos.
* **Status:** Funcionou como validacao basal R1 reforcada.
* **Motivo:** Ha dois caminhos computacionais independentes para `K_3/K_4`, mas isso ainda nao valida a ponte Legendre-Frobenius, `c_5+`, `W_3(p)` ou anomalia mod 7.
* **Red Team:** McCarthy-Springfield reduz orbitas `3F2` de `S4` para `S5`, mas para `k=2` a reducao e `0%`; portanto essa literatura nao explica por si so nenhuma novidade no caso Paley basal. A utilidade principal aparece para `k >= 4` ou para residuos internos que gerem muitos termos `3F2`.
* **Deve repetir?** Sim, quando houver termos `3F2` internos de `c_6/W_3`, implementar orbitas `G_k` para evitar redundancia.
* **Proximo passo:** Escrever a derivacao beta da ponte Legendre e iniciar validacao `c_5`.
* **Transferencia possivel:** A normalizacao por translacao para fixar um vertice em `0` deve ser aplicada em `c_5+` para reduzir dimensao antes de qualquer contagem direta pesada.

---

## [07 Jun 2026] - Ponte beta Legendre-Frobenius para c5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** O numero de triangulos `c_3(Gamma)` na vizinhanca comum da aresta `{0,1}` de `P_p` e recuperado por uma formula envolvendo o momento vertical torcido `T_5(p)=sum chi(v)a_v^2+p-3` da familia de Legendre.
* **Predicao:** Para primos pequenos `p == 1 mod 4`, a diferenca entre `c_3(Gamma)` direto e a formula com `T_5` deve ser zero; alem disso `K_5(P_p)=p(p-1)c_3(Gamma)/40` deve bater com contagem direta quando executada.
* **Implementacao/Teste:** Criada nota beta `teorias/ponte_legendre_cliques_v1_beta.md` e script `validacoes/validacao_momentos_legendre_c5.py`. O script testou `p = 13, 17, 29, 37, 41, 53, 61, 73`; contou `K_5` diretamente para `p = 29, 37, 41, 53`.
* **Arquivos:** `teorias/ponte_legendre_cliques_v1_beta.md`; `validacoes/validacao_momentos_legendre_c5.py`; `resultados/validacao_momentos_legendre_c5.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status_global: PASSOU`. As diferencas de `c_3(Gamma)` foram zero em todos os 8 primos; as diferencas de `K_5` direto foram zero nos 4 primos onde a contagem direta foi executada.
* **Status:** Funcionou como validacao beta R1.
* **Motivo:** A evidencia apoia a ponte `c_5/T_5` em escala pequena, mas ainda nao prova originalidade, nao valida `c_6/c_7/W_3`, e nao substitui busca de precedencia.
* **Red Team:** A incidencia indica `K_5(P_p)=p(p-1)c_3(Gamma)/40`, enquanto o README do lab registra divisor `/20`. A formula antiga deve ser tratada como suspeita ate correcao autorizada e busca de precedencia.
* **Deve repetir?** Sim, com escala maior e derivacao simbolica de character sums.
* **Proximo passo:** Buscar referencias historicas diretas para a formula de `c_3(Gamma)/T_5`, formalizar red team da anomalia mod 7 e preparar validacao `c_6` somente depois de estabilizar a normalizacao de `c_5`.
* **Transferencia possivel:** A estrategia "fixar uma aresta, contar subcliques na vizinhanca comum e traduzir residuos por tracos de Legendre" e candidata para `c_6`, substituindo triangulos em `Gamma` por 4-cliques em estruturas condicionadas.

## Exploracao Proativa

**Resultado obtido:** A ponte `c_5/T_5` passou em 8 primos pequenos e revelou fator de incidencia `/40`.

**3 perguntas que ninguem fez:**

1. O erro de fator `/20` no README vem de uma contagem orientada de arestas que pode, em outra normalizacao, preservar uma quantidade util?
2. O sinal de `T_5(p)` separado por `u=a^2-b^2` tem padrao de baixa dimensao quando projetado por classes de congruencia diferentes de mod 4?
3. A operacao de fixar uma aresta em Paley tem uma interpretacao de quociente geomÃ©trico na familia de Legendre que explique por que o segundo momento torcido aparece antes de qualquer forma modular nao-CM?

**Conexao inesperada mais promissora:** Incidencia combinatoria por arestas como mecanismo de reducao geometrica.

**Por que pode ser real:** A mesma normalizacao transforma `K_5` em triangulos num subgrafo definido por duas condicoes quadraticas, exatamente o cenario em que a curva de Legendre tem tres pontos marcados `0,1,v`.

**Teste minimo para verificar:** Derivar simbolicamente a expansao de `c_3(Gamma)` ate obter `sum chi(v)a_v^2` sem usar a formula pronta.

**Custo estimado:** medio.

---

## [07 Jun 2026] - Precedencia c5/T5, red team mod 7 e bloqueio c6/W3

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 documental
* **Hipotese:** Antes de avanÃ§ar para `c_6/W_3`, a formula `c_3(Gamma)/T_5` deve ser comparada com precedentes historicos e a anomalia mod 7 deve ter criterio de morte formal.
* **Implementacao/Teste:** Baixados e indexados Conrad 2014, Carlitz 1956 e KTVZ 2025. Criados `PRECEDENCIA_C5_T5.md`, `red_team/anomalia_mod7_red_team.md` e `teorias/preparacao_c6_w3_bloqueada.md`.
* **Arquivos:** `referencias/PRECEDENCIA_C5_T5.md`; `red_team/anomalia_mod7_red_team.md`; `teorias/preparacao_c6_w3_bloqueada.md`; `referencias/INDEX.md`; `referencias/FICHAMENTO_ESTADO_DA_ARTE.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Precedencia direta exata para `c_3(Gamma)/T_5` nao foi encontrada nesta rodada. Foram encontrados precedentes parciais fortes: Conrad para expansao por Legendre, KTVZ para padroes de residuos/cliques Paley/geometria, e Carlitz como fonte historica potencial ainda pendente de OCR.
* **Status:** Inconclusivo para originalidade; util para controle de precedencia.
* **Motivo:** A literatura encontrada cobre a filosofia e casos vizinhos, mas nao a formula especifica validada no lab.
* **Red Team:** A anomalia mod 7 permanece R0 ate definir metrica residual e executar controles. `c_6/W_3` fica bloqueado ate red team de normalizacao `c_5`, OCR de Carlitz e/ou execucao do protocolo mod 7 se a anomalia for usada como motivacao.
* **Deve repetir?** Sim, com OCR de Carlitz, busca por cyclotomic numbers e busca por `K_5` de Paley.
* **Proximo passo:** Fixar a metrica residual da anomalia mod 7 ou executar primeiro o red team do fator `/40`.
* **Transferencia possivel:** O padrao de precedencia parcial deve ser usado nas proximas frentes: separar filosofia conhecida, formula conhecida e formula validada internamente.

---

## [07 Jun 2026] - Red team da normalizacao c5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A incidencia correta entre 5-cliques e triangulos na vizinhanca comum de uma aresta e `K_5(P_p)=p(p-1)c_3(Gamma)/40`.
* **Predicao:** O fator `/40` deve coincidir com contagem direta de `K_5` quando executada; o fator `/20` deve produzir o dobro quando `c_3(Gamma)>0`.
* **Implementacao/Teste:** Criados `red_team/normalizacao_c5_red_team.md` e `validacoes/red_team_normalizacao_c5.py`; executado em `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.
* **Arquivos:** `red_team/normalizacao_c5_red_team.md`; `validacoes/red_team_normalizacao_c5.py`; `resultados/red_team_normalizacao_c5.txt`; `referencias/PRECEDENCIA_C5_T5.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status_global_fator40: PASSOU`. O fator `/20` foi refutado em 11 casos nao nulos.
* **Status:** Funcionou como red team R1 da normalizacao.
* **Motivo:** A prova por incidencia e a validacao computacional concordam; ainda nao valida originalidade nem substitui OCR de Carlitz.
* **Red Team:** Uniformidade de `c_3(Gamma_e)` por aresta passou para primos pequenos testados; `/40` bateu com `K_5` direto em `p=29,37,41,53`; `/20` divergiu em `p=41,53` contra contagem direta e em 11 casos nao nulos contra a normalizacao por incidencia.
* **Deve repetir?** Sim, se aparecer uma notacao orientada alternativa para `c_3(Gamma)`.
* **Proximo passo:** Fixar metrica residual para executar o red team mod 7; OCR de Carlitz segue bloqueado por falta de ferramenta local.
* **Transferencia possivel:** Toda reducao futura por incidencia em `c_6+` deve explicitar o numero de subestruturas por clique antes de usar fatores globais.

---

## [08 Jun 2026] - Correcao do README e red team mod 7 na metrica T5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** Se a anomalia mod 7 ja aparece na camada validada `T_5`, entao o residuo `T_5/p` apos remover `1`, `1/p` e `u/p` deve apresentar efeito por `p mod 7` acima de shuffles aleatorios.
* **Predicao:** `eta2_mod7` deve superar o envelope de shuffle e competir bem com congruencias alternativas.
* **Implementacao/Teste:** README corrigido com formulas validadas para `c_3` e `c_5`; criada metrica em `red_team/metrica_mod7_t5_residual.md`; criado e executado `validacoes/red_team_mod7_t5_residual.py` para primos `p == 1 mod 4` ate 1500.
* **Arquivos:** `README.md`; `red_team/metrica_mod7_t5_residual.md`; `validacoes/red_team_mod7_t5_residual.py`; `resultados/red_team_mod7_t5_residual.txt`; `red_team/anomalia_mod7_red_team.md`; `teorias/preparacao_c6_w3_bloqueada.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: FALHOU`. `eta2_mod7=0.03261406`, enquanto o shuffle teve range `[0.00468462, 0.09248388]`; `mod7_acima_shuffle_max=False`. A melhor congruencia alternativa foi `mod56` com `eta2=0.06452660`.
* **Status:** Refutado nesta metrica. A anomalia mod 7 nao tem suporte na camada `T_5` testada.
* **Motivo:** O efeito mod 7 nao superou controles de shuffle e nao foi a melhor congruencia.
* **Red Team:** Dos suspeitos, apenas `p=1373` ficou muito alto na metrica (`abs_percentile=0.9741`); `701`, `1093` e `1289` nao sustentam o padrao como grupo.
* **Deve repetir?** Sim, apenas se houver outra metrica explicitamente definida, por exemplo em `c_6/W_3`.
* **Proximo passo:** Buscar precedencia historica/OCR Carlitz e preparar `c_6/W_3` sem usar `T_5` como evidencia positiva de mod 7.
* **Transferencia possivel:** O protocolo de residualizar uma metrica antes de testar congruencias deve ser reutilizado em `c_6/W_3`.

---

## [08 Jun 2026] - Validacao de orbitas 3F2 para infraestrutura c6/W3

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A implementacao local da acao de orbitas `3F2` deve reproduzir os tamanhos de `X_k` e o numero de orbitas `G_k` da tabela de McCarthy-Springfield para `k=2..8`.
* **Predicao:** Para cada `k`, `|X_k|` e o numero de orbitas calculadas devem coincidir exatamente com a tabela.
* **Implementacao/Teste:** Corrigida a definicao computacional de `X_k` para impor `t4,t5 notin {t1,t2,t3}` e implementados os mapas `T1..T8`. Executado `validacoes/validacao_orbitas_3f2.py`.
* **Arquivos:** `teorias/orbitas_3f2_mapa_v1_beta.md`; `validacoes/validacao_orbitas_3f2.py`; `resultados/validacao_orbitas_3f2.txt`; `teorias/preparacao_c6_w3_bloqueada.md`; `SCHEDULER_PESQUISA.md`; `README.md`; `LOG.md`.
* **Resultado:** `status_global: PASSOU`. A validacao reproduziu `|X_k| = 1, 12, 93, 424, 1425, 3876, 9037` e orbitas `1, 1, 6, 12, 33, 63, 131` para `k=2..8`.
* **Status:** Funcionou como infraestrutura R1.
* **Motivo:** O teste valida a acao combinatoria de orbitas sobre indices, mas nao calcula valores `3F2`, nao prova modularidade e nao desbloqueia `W_3(p)` sozinho.
* **Red Team:** O primeiro rascunho falhou em `k=2` porque usava `X_k` incompleto e geradores insuficientes; a falha foi preservada como evidencia de artefato de implementacao e corrigida antes da promocao.
* **Deve repetir?** Sim, quando termos internos de `c_6/W_3` forem mapeados para `X_k`, e depois com valores numericos `3F2`.
* **Proximo passo:** Mapear a formula futura de `c_6/W_3` para indices `X_k`; em paralelo, continuar OCR/leitura de Carlitz e busca de precedencia por cyclotomic numbers/K5 Paley.
* **Transferencia possivel:** A infraestrutura de orbitas pode ser aplicada a qualquer frente que gere grandes somas hipergeometricas finitas com indices em `(Z/kZ)^5`, desde que o mapa para `X_k` seja formalizado.

## Anomalia Detectada

**Contexto:** executando `validacao_orbitas_3f2.py` para reproduzir a tabela de orbitas.
**O que era esperado:** fechamento de orbitas preservando `X_k`.
**O que foi observado:** o gerador saiu de `X_2` no primeiro rascunho.
**Por que isso e estranho:** a literatura define mapas `T_i : X_k -> X_k`; sair do conjunto indica erro local de dominio ou de geradores.
**Possiveis explicacoes:**
1. Bug no codigo: confirmado; faltava impor `t4,t5 notin {t1,t2,t3}`.
2. Artefato numerico: nao aplicavel, pois o teste e exato modulo `k`.
3. Fenomeno real: refutado nesta etapa, pois a correcao reproduziu a tabela.
**Teste para distinguir bug de fenomeno:** comparar `|X_k|` com a tabela antes de calcular orbitas.
**Nivel:** Anomalia leve, resolvida.

## Exploracao Proativa

**Resultado obtido:** A infraestrutura de orbitas `3F2` reproduziu a tabela de McCarthy-Springfield para `k=2..8`.

**3 perguntas que ninguem fez:**

1. As orbitas com tamanho menor que 120 concentram exatamente os termos que podem carregar contribuicoes modulares especiais em `c_6/W_3`?
2. A compressao por `S5` tem uma interpretacao cohomologica como simetria de cinco pontos marcados em curvas hiperelipticas de genero 2?
3. Se os termos de `c_6` nao cairem naturalmente em `X_k`, a falha do mapeamento mede uma obstrucao combinatoria real ou apenas uma escolha ruim de coordenadas?

**Conexao inesperada mais promissora:** orbitas pequenas como filtro para termos excepcionais.
**Por que pode ser real:** estabilizadores nao triviais em acoes hipergeometricas frequentemente indicam simetrias adicionais, e simetria adicional pode reduzir a dimensao efetiva do residuo.
**Teste minimo para verificar:** quando houver a lista de termos de `c_6`, separar representantes por tamanho de orbita e comparar contribuicao residual por classe.
**Custo estimado:** medio.

---

## [08 Jun 2026] - Busca local de precedencia por termos equivalentes K5/c3(Gamma)/T5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 documental
* **Hipotese:** Se a formula `c_3(Gamma)/T_5` ja estiver presente no corpus local baixado, ela deve aparecer por termos equivalentes como `cyclotomic numbers`, `K5 Paley`, `pairwise square differences`, `quadratic residue patterns` ou `Paley graph K5 count`.
* **Predicao:** A busca textual local deve localizar uma formula direta para `K_5(P_p)`, `c_3(Gamma)` ou uma normalizacao equivalente, caso esteja nos textos ja extraidos.
* **Implementacao/Teste:** Executada busca local nos textos de `referencias/`, `teorias/` e `red_team/` por termos equivalentes. Reexaminados trechos de Conrad 2014 e KTVZ 2025.
* **Arquivos:** `referencias/PRECEDENCIA_C5_T5.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Nenhuma formula direta local foi encontrada. Conrad reforca a cadeia historica Aladov/von Sterneck/Jacobsthal/Davenport/Weil para padroes quadraticos; KTVZ/Goncharova explicita `n_p(K_ell)` como cliques de Paley divididos por translacao e fornece precedente geometrico para `K_4`, nao para `K_5/T_5`.
* **Status:** Inconclusivo para originalidade; util para reduzir ambiguidade de precedencia no corpus local.
* **Motivo:** Ausencia no corpus local nao prova ausencia na literatura. O risco segue medio/alto em cyclotomic numbers e trabalhos antigos nao digitalizados.
* **Red Team:** A busca local pode falhar por OCR ausente, terminologia alternativa ou referencias citadas mas nao baixadas. Carlitz 1956 segue bloqueado por OCR.
* **Deve repetir?** Sim, com OCR de Carlitz e busca externa por cyclotomic numbers/Paley K5.
* **Proximo passo:** Tentar obter leitura/OCR de Carlitz ou, se rede estiver disponivel, buscar PDFs/metadados de Parnami-Agrawal-Rajwade, Katre-Rajwade, Evans-Pulham-Sheehan e trabalhos sobre `squares with pairwise square differences`.
* **Transferencia possivel:** O criterio de distinguir "filosofia conhecida" de "formula especifica encontrada" deve ser usado antes de qualquer claim em `c_6/W_3`.

---

## [08 Jun 2026] - Reconstrucao visual e leitura minima de Carlitz 1956

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 documental/operacional
* **Hipotese:** O PDF escaneado de Carlitz 1956 pode ser reconstruido em paginas PNG legiveis a partir das imagens internas, permitindo auditoria visual mesmo sem OCR textual.
* **Predicao:** As paginas renderizadas devem preservar ordem e posicao do texto, permitindo identificar objetivo, teoremas e referencias principais.
* **Implementacao/Teste:** Criado `validacoes/extrair_carlitz_scan_pages.py`; o script usa `pypdf` e `PIL` do runtime empacotado do Codex para ler os operadores `cm/Do`, reconstruir coordenadas e exportar 5 paginas PNG em `referencias/carlitz_1956_scan_pages/`.
* **Arquivos:** `validacoes/extrair_carlitz_scan_pages.py`; `resultados/extracao_carlitz_scan_pages.txt`; `referencias/carlitz_1956_scan_pages/carlitz_1956_page_01.png` a `carlitz_1956_page_05.png`; `referencias/INDEX.md`; `referencias/PRECEDENCIA_C5_T5.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para extracao visual. A leitura minima identificou que Carlitz conta solucoes de `a_1 xi_1^m + ... + a_s xi_s^m = alpha` em `GF(q^2)` com `m | q+1`, usando classes ciclotomicas, caracteres multiplicativos, somas de Gauss e funcao Jacobi-Kummer generalizada.
* **Status:** Funcionou como desbloqueio parcial de referencia.
* **Motivo:** Carlitz e precedente historico para metodos ciclotomicos/character sums, mas a leitura visual minima nao encontrou formula direta para grafos de Paley, `K_5`, `Gamma`, curvas de Legendre ou `T_5`.
* **Red Team:** Sem OCR pesquisavel, a auditoria ainda pode perder ocorrencias ou notacao equivalente. A conclusao negativa e limitada a leitura visual minima.
* **Deve repetir?** Sim, com OCR completo ou transcricao seletiva das formulas principais.
* **Proximo passo:** Usar Carlitz como trilha de precedencia metodologica e buscar externamente a literatura citada/relacionada: Mitchell, Stickelberger, Parnami-Agrawal-Rajwade, Katre-Rajwade e textos sobre cyclotomic numbers aplicados a Paley.
* **Transferencia possivel:** A tecnica de reconstruir PDFs escaneados por coordenadas pode ser reutilizada em outras referencias antigas sem OCR dentro do lab.

---

## [08 Jun 2026] - Parnami-Agrawal-Rajwade 1982 e trilha cyclotomic numbers

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 documental
* **Hipotese:** A literatura de cyclotomic numbers citada por Dawsey-McCarthy pode conter precedencia parcial ou direta para contagens equivalentes a `Gamma` e `K_5`.
* **Predicao:** Uma referencia primaria sobre Jacobi sums/cyclotomic numbers deve definir objetos equivalentes a contagens simultaneas de `chi(v)` e `chi(v+1)`, e pode ou nao mencionar grafos de Paley/cliques.
* **Implementacao/Teste:** Busca externa por termos `Paley graph 5-cliques cyclotomic numbers`, `K5 Paley graph cyclotomic numbers`, `pairwise square differences Paley graph cliques` e `Parnami Agrawal Rajwade cyclotomic numbers`. Baixado Parnami-Agrawal-Rajwade 1982 para `referencias/`. Como o PDF e escaneado, foi renderizado em PNGs com `validacoes/extrair_carlitz_scan_pages.py`.
* **Arquivos:** `referencias/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.pdf`; `referencias/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.txt`; `referencias/parnami_agrawal_rajwade_1982_scan_pages/`; `resultados/extracao_parnami_agrawal_rajwade_1982_scan_pages.txt`; `referencias/INDEX.md`; `referencias/PRECEDENCIA_C5_T5.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Parnami-Agrawal-Rajwade 1982 define numeros ciclotomicos `A_ij = #{v : chi(v)=zeta^i, chi(v+1)=zeta^j}` e relaciona esses numeros a Jacobi sums. Isso e precedente metodologico forte para a estrutura de `Gamma`, mas a leitura visual minima nao encontrou grafos de Paley, `K_5`, `c_3(Gamma)`, curvas de Legendre ou `T_5`.
* **Status:** Promissor como trilha de precedencia; inconclusivo para precedencia direta.
* **Motivo:** A referencia se aproxima do nucleo combinatorio `chi(v), chi(v+1)`, mas ainda nao cobre triangulos no subgrafo condicionado nem o momento vertical de Legendre.
* **Red Team:** Sem OCR pesquisavel, a leitura pode perder notacao equivalente. Alem disso, uma formula em numeros ciclotomicos pode ser equivalente a `c_3(Gamma)/T_5` sem mencionar Paley ou Legendre.
* **Deve repetir?** Sim, com OCR/transcricao seletiva e com Katre-Rajwade 1985/1987.
* **Proximo passo:** Baixar/fichar Katre-Rajwade 1985 (`https://eudml.org/doc/205966`) e Katre-Rajwade 1987 (`https://doi.org/10.7146/math.scand.a-12171`) antes de preparar qualquer claim sobre originalidade.
* **Transferencia possivel:** A trilha `A_ij` pode virar uma linguagem intermediaria para derivar simbolicamente `c_3(Gamma)`, separando a parte puramente ciclotomica da parte que realmente exige curvas de Legendre.

---

## [08 Jun 2026] - Katre-Rajwade 1985/1987 baixados e classificados

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 documental
* **Hipotese:** Katre-Rajwade 1985/1987 podem esclarecer se a formula `c_3(Gamma)/T_5` e apenas uma reescrita de numeros ciclotomicos/Jacobi sums conhecidos.
* **Predicao:** Se houver precedencia direta, deve aparecer uma contagem equivalente a triangulos na vizinhanca comum ou a `K_5(P_p)`; se houver apenas precedencia parcial, devem aparecer `A_ij`, Jacobi sums, ordem 4/Jacobsthal ou ordem 5 sem `Gamma/T_5`.
* **Implementacao/Teste:** Baixados PDFs primarios abertos: Katre-Rajwade 1985 de EuDML/ICM e Katre-Rajwade 1987 de Mathematica Scandinavica. Ambos sao PDFs escaneados; foram renderizados em PNGs com `validacoes/extrair_carlitz_scan_pages.py`.
* **Arquivos:** `referencias/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.pdf`; `referencias/katre_rajwade_1985_scan_pages/`; `resultados/extracao_katre_rajwade_1985_scan_pages.txt`; `referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf`; `referencias/katre_rajwade_1987_scan_pages/`; `resultados/extracao_katre_rajwade_1987_scan_pages.txt`; `referencias/INDEX.md`; `referencias/PRECEDENCIA_C5_T5.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** 1985 define `J(i,j)` e `A_ij` e afirma equivalencia entre Jacobi sums e numeros ciclotomicos; inclui solucao do problema ciclotomico e caso de ordem 5. 1987 resolve ambiguidade de sinal para numeros ciclotomicos de ordem 4 e Jacobsthal em termos de `q=s^2+t^2`. Leitura visual minima nao encontrou `K_5`, `Gamma`, Legendre ou `T_5`.
* **Status:** Precedencia parcial forte; inconclusivo para precedencia direta.
* **Motivo:** A trilha ciclotomica e claramente classica e cobre objetos imediatamente vizinhos, mas a ponte `c_3(Gamma)/T_5` ainda nao apareceu explicitamente.
* **Red Team:** Sem OCR pesquisavel, pode haver equivalencia escondida em notacao de `A_ij`/Jacobi sums; nao declarar originalidade.
* **Deve repetir?** Sim, por transcricao seletiva e derivacao simbolica de `c_3(Gamma)` em linguagem `A_ij`.
* **Proximo passo:** Criar nota beta de derivacao `c_3(Gamma)` via numeros ciclotomicos/Jacobi sums, com criterio de sucesso: isolar exatamente qual parte e classica e onde entra `T_5`.
* **Transferencia possivel:** A mesma linguagem ciclotomica pode servir como baseline antes de tentar `c_6/W_3`, para evitar confundir termo classico de ordem baixa com residuo modular novo.

---

## [08 Jun 2026] - Derivacao beta de c3(Gamma) por indicadores ciclotomicos

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** `c_3(Gamma)` pode ser escrito exatamente como uma soma ordenada de indicadores de residuos quadraticos, deixando claro que `A_ij`/cyclotomic numbers cobrem a camada de dois pontos, mas triangulos em `Gamma` exigem uma configuracao multivariada de diferencas.
* **Predicao:** A soma `sum_{x,y,z} G(x)G(y)G(z)R(x-y)R(x-z)R(y-z)` deve ser igual a `6 c_3(Gamma)` e tambem bater com a formula `T_5` ja validada.
* **Implementacao/Teste:** Criados `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md` e `validacoes/validacao_c3_gamma_ciclotomica.py`. O teste foi executado para `p = 13, 17, 29, 37, 41, 53, 61, 73`.
* **Arquivos:** `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md`; `validacoes/validacao_c3_gamma_ciclotomica.py`; `resultados/validacao_c3_gamma_ciclotomica.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status_global: PASSOU`. A soma ordenada foi divisivel por 6 e coincidiu com `c3Gamma_direto` e `c3Gamma_formula_T5` em todos os primos testados.
* **Status:** Funcionou como baseline R1.
* **Motivo:** A identidade de indicadores e exata e separa o nivel classico de padroes quadraticos da pergunta ainda aberta: como a expansao se reorganiza em termos polinomiais, Gaussianos/Jacobsthal/Jacobi e `T_5`.
* **Red Team:** Usar `(1+chi(t))/2` incluiria zeros e contaminaria `v=0,1`; por isso o teste usa `R(t)=(chi(t)+chi(t)^2)/2`, que anula `0`. Colisoes entre `x,y,z` sao anuladas por `R(x-y)R(x-z)R(y-z)`.
* **Anomalia detectada:** Para `p=13,17,29,37`, `|Gamma|` existe mas `c_3(Gamma)=0`; isso nao e erro, apenas ausencia de triangulos no subgrafo condicionado em escala pequena. A partir de `p=41`, aparecem triangulos (`5,20,20,40` nos primos testados).
* **Deve repetir?** Sim, com expansao simbolica dos monomios de caracteres.
* **Proximo passo:** Expandir a soma de indicadores e agrupar termos por tipo: polinomial, Gauss/Jacobsthal, Jacobi/cyclotomic e bloco Legendre `T_5`.
* **Transferencia possivel:** Antes de qualquer `c_6/W_3`, criar baseline analogo para a estrutura condicionada de 4-cliques, para evitar promover como modular um termo que ja seja ciclotomico classico.

---

## [08 Jun 2026] - Analise numerica dos 512 monomios de c3(Gamma)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A expansao completa de `c_3(Gamma)` em `2^9 = 512` monomios de caracteres pode ser auditada por padroes de sinais dos fatores `x`, `x-1`, `y`, `y-1`, `z`, `z-1`, `x-y`, `x-z`, `y-z`.
* **Predicao:** A transformada Walsh-Hadamard da distribuicao dos padroes de sinais deve recuperar a soma ordenada de indicadores quando os 512 monomios forem somados e divididos por `512`.
* **Implementacao/Teste:** Criado `validacoes/analise_expansao_c3_gamma_monomios.py`; executado para `p = 41, 53, 61, 73`.
* **Arquivos:** `validacoes/analise_expansao_c3_gamma_monomios.py`; `resultados/analise_expansao_c3_gamma_monomios.txt`; `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU`. Para cada primo, a soma dos 512 monomios dividida por `512` recuperou exatamente a soma ordenada de indicadores (`30, 120, 120, 240`).
* **Status:** Funcionou como mapa numerico R1 da expansao.
* **Motivo:** A analise permite auditar contribuicoes por grau e assinatura (`vertex`, `pair`) sem declarar ainda uma formula fechada.
* **Anomalia/observacao:** Para `p=53` e `p=73`, monomios de grau alto com assinaturas `vertex=4;pair=1`, `vertex=3;pair=3` e `vertex=6;pair=3` aparecem entre os maiores em valor absoluto, junto com o termo constante. O sinal muda entre esses primos, entao isso ainda nao e uma constante nem um bloco identificado.
* **Red Team:** Nenhum bloco foi identificado formalmente como `T_5`; qualquer associacao agora seria numerologia. O resultado deve ser usado apenas como mapa para agrupamento.
* **Deve repetir?** Sim, com comparacao direta contra a formula fechada e agrupamentos teoricamente motivados.
* **Proximo passo:** Testar agrupamentos por tipo de monomio contra os termos `p^3 - 54p^2 + 866p - 3579`, `12u(p-19)` e `15T_5`.
* **Transferencia possivel:** A transformada por padroes de sinais pode ser reutilizada em `c_6` para mapear uma expansao muito maior antes de tentar reducao modular.

---

## [08 Jun 2026] - Ajuste dos grupos de monomios contra p,u,T5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** Agrupar os 512 monomios por assinatura `(vertex_degree, pair_degree)` deve permitir separar quais grupos contribuem para a parte polinomial, para a parte gaussiana `u` e para o bloco Legendre `T_5`.
* **Predicao:** O total dos grupos deve ajustar exatamente a formula `p^3 -54p^2 +866p -3579 +12u*p -228u +15T5`; se `T_5` estiver localizado, poucas assinaturas devem ter coeficiente de `T5` nao nulo.
* **Implementacao/Teste:** Criado `validacoes/analise_grupos_monomios_vs_t5.py`; executado para `p = 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.
* **Arquivos:** `validacoes/analise_grupos_monomios_vs_t5.py`; `resultados/analise_grupos_monomios_vs_t5.txt`; `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU`. O total ajustou exatamente a formula global. Todas as 28 assinaturas ajustaram exatamente na base `[p^3,p^2,p,1,u*p,u,T5]` na amostra. Apenas tres assinaturas tiveram coeficiente de `T5` nao nulo: `vertex=4;pair=3` com `6`, `vertex=5;pair=2` com `6`, e `vertex=6;pair=2` com `3`.
* **Status:** Promissor como mapa R1; nao promovido.
* **Motivo:** Os coeficientes `6+6+3=15` recuperam exatamente o coeficiente global de `T_5`, sugerindo localizacao do bloco Legendre dentro da expansao.
* **Red Team:** Ajuste exato em 11 primos nao e prova. Pode haver coincidencia finita ou dependencia linear oculta na amostra. A conclusao permitida e apenas: "estas assinaturas sao candidatas fortes ao bloco `T_5`".
* **Deve repetir?** Sim, com prova simbolica e contra-auditoria em mais primos.
* **Proximo passo:** Provar simbolicamente que apenas `vertex=4;pair=3`, `vertex=5;pair=2` e `vertex=6;pair=2` carregam `T_5`, e que os demais grupos reduzem a termos classicos.
* **Transferencia possivel:** Para `c_6/W_3`, primeiro fazer agrupamento por assinatura antes de procurar forma modular; isso pode revelar quais blocos sao realmente residuais.

## Exploracao Proativa

**Resultado obtido:** O coeficiente `15T_5` foi localizado numericamente em tres assinaturas de monomios.

**3 perguntas que ninguem fez:**

1. Essas tres assinaturas correspondem a subconfiguracoes de cinco pontos em que cada variavel aparece com paridade exatamente compativel com a curva de Legendre?
2. O padrao `6,6,3` vem de simetrias do grupo `S_3` dos vertices do triangulo ou de estabilizadores de configuracoes de pares?
3. Em `c_6`, o analogo do bloco modular pode ser detectado antes de calcular formas modulares, procurando assinaturas com paridade/geometria de genero 2?

**Conexao inesperada mais promissora:** localizacao do termo modular por assinatura de monomios antes de qualquer comparacao com LMFDB.
**Por que pode ser real:** O ajuste recupera exatamente o coeficiente global de `T_5` e restringe o suporte a tres classes estruturais, nao a uma combinacao arbitraria dos 512 termos.
**Teste minimo para verificar:** derivar simbolicamente uma das tres assinaturas e mostrar que ela produz uma soma `sum_v chi(v)a_v^2` ou uma forma equivalente.
**Custo estimado:** medio.

---

## [08 Jun 2026] - Validacao direta do bloco candidato T5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A soma das tres assinaturas candidatas `vertex=4;pair=3`, `vertex=5;pair=2` e `vertex=6;pair=2` e exatamente o bloco `15T5 - 42u - 84`; o complemento dos 512 monomios nao contem `T5`.
* **Predicao:** Para primos independentes, `S_T5 - (15T5 - 42u - 84) = 0` e `S_complemento - (p^3 -54p^2 +866p -3495 +12u*p -186u) = 0`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_bloco_t5_assinaturas.py` para `p = 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193`.
* **Arquivos:** `validacoes/validacao_bloco_t5_assinaturas.py`; `resultados/validacao_bloco_t5_assinaturas.txt`; `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status_global: PASSOU`. Todas as diferencas foram zero nos 15 primos testados.
* **Status:** Promissor R1 reforcado; nao promovido a R3.
* **Motivo:** O teste remove uma explicacao alternativa fraca de que o ajuste geral apenas distribuiu `T5` por regressao: o bloco candidato passa direto e o complemento fica sem `T5`.
* **Red Team:** Ainda e uma validacao em amostra finita. Pode haver dependencia oculta entre features ou falha fora da faixa. Falta prova simbolica por character sums.
* **Deve repetir?** Sim, com prova formal e, se necessario, mais primos como contra-auditoria.
* **Proximo passo:** Provar simbolicamente `S_T5 = 15T5 - 42u - 84`, comeÃ§ando por reparametrizar os monomios das tres assinaturas em torno da variavel Legendre `v`.
* **Transferencia possivel:** Em `c_6/W_3`, procurar primeiro blocos candidatos por assinatura e validar complemento sem termo modular antes de procurar formas automorfas.

---

## [08 Jun 2026] - Localizacao dos 15 monomios individuais do bloco T5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** Dentro das tres assinaturas candidatas, apenas alguns monomios individuais carregam o coeficiente de `T5`; localiza-los reduz a prova simbolica a um conjunto pequeno.
* **Predicao:** Ajustando cada um dos 512 monomios individualmente contra `[p^3,p^2,p,1,u*p,u,T5]`, a soma dos coeficientes individuais de `T5` deve ser `15`.
* **Implementacao/Teste:** Criado `validacoes/analise_monomios_individuais_vs_t5.py`; executado para `p = 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.
* **Arquivos:** `validacoes/analise_monomios_individuais_vs_t5.py`; `resultados/analise_monomios_individuais_vs_t5.txt`; `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU`. Todos os 512 monomios ajustaram exatamente na base testada. Exatamente 15 monomios tiveram coeficiente `T5` nao nulo; cada um teve coeficiente `T5=1`, somando `15`.
* **Status:** Promissor R1 reforcado; nao promovido.
* **Motivo:** A prova simbolica pode agora focar 15 termos concretos, em vez de 512 monomios ou 3 assinaturas agregadas.
* **Red Team:** Ajuste individual em amostra finita ainda nao e prova. Os 15 termos podem ter dependencia nao detectada fora da amostra; e preciso reparametrizar formalmente.
* **Deve repetir?** Sim, com prova simbolica e classificacao por orbitas de `S_3` nas variaveis `x,y,z`.
* **Proximo passo:** Agrupar os 15 monomios por simetria de permutacao e tentar uma mudanca de variaveis que revele `sum_v chi(v)a_v^2`.
* **Transferencia possivel:** Este procedimento de "localizar primeiro, provar depois" deve guiar `c_6/W_3`, onde a expansao sera maior.

---

## [08 Jun 2026] - Orbitas S3 dos 15 monomios T5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** Os 15 monomios individuais que carregam `T5` devem ser estaveis por permutacoes dos vertices `x,y,z` e decompor em poucas orbitas, reduzindo o trabalho da prova simbolica.
* **Predicao:** A acao de `S_3` sobre os fatores `x`, `x-1`, `y`, `y-1`, `z`, `z-1`, `x-y`, `x-z`, `y-z` deve preservar o conjunto dos 15 candidatos.
* **Implementacao/Teste:** Criado e executado `validacoes/analise_orbitas_15_monomios_t5.py`.
* **Arquivos:** `validacoes/analise_orbitas_15_monomios_t5.py`; `resultados/analise_orbitas_15_monomios_t5.txt`; `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU`. Os 15 monomios se fecham sob `S_3` e formam 4 orbitas, de tamanhos `3,3,3,6`.
* **Status:** Funcionou como reducao combinatoria R1; nao e prova da identidade com `T5`.
* **Motivo:** A analise mostra que a prova pode ser reduzida a representantes de orbitas, mas ainda falta reparametrizar as somas e demonstrar `S_T5 = 15T5 - 42u - 84`.
* **Red Team:** A acao de `S_3` foi validada por nomes normalizados dos fatores; ainda pode haver erro de convencao se a normalizacao de sinais de `x-y`, `x-z`, `y-z` for usada em contexto onde `chi(-1) != 1`. Nesta frente os primos sao `p == 1 mod 4`, entao `chi(-1)=1`; fora desse escopo, repetir a validacao.
* **Deve repetir?** Sim, quando a prova simbolica dos representantes for escrita.
* **Proximo passo:** Reparametrizar os 4 representantes das orbitas para tentar obter diretamente `sum_v chi(v)a_v^2` e os termos corretivos `-42u - 84`.
* **Transferencia possivel:** Em `c_6/W_3`, a localizacao de termos residuais deve ser imediatamente seguida por agrupamento sob simetrias antes de qualquer comparacao com formas modulares.

---

## [08 Jun 2026] - Separacao entre suporte T5 puro e correcao ciclotomica

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** As 4 orbitas dos 15 monomios individuais explicam o suporte `T5` puro, enquanto os termos corretivos `-42u - 84` devem vir dos demais monomios das tres assinaturas agregadas.
* **Predicao:** O ajuste das orbitas deve produzir `15T5`; os monomios restantes nas assinaturas `(4,3)`, `(5,2)` e `(6,2)` devem produzir `-42u - 84`; o agregado deve recuperar `15T5 - 42u - 84`.
* **Implementacao/Teste:** Criado e executado `validacoes/analise_orbitas_t5_vs_formula.py` para `p = 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.
* **Arquivos:** `validacoes/analise_orbitas_t5_vs_formula.py`; `resultados/analise_orbitas_t5_vs_formula.txt`; `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU`. As orbitas deram `3T5`, `3T5`, `3T5` e `6T5`, somando `15T5`. Os 21 monomios corretivos sem `T5` deram `-42u - 84`. O agregado de 36 monomios deu `15T5 - 42u - 84`.
* **Status:** Promissor R1 reforcado; nao promovido a prova.
* **Motivo:** O teste separa a camada Legendre vertical da correcao ciclotomica, reduzindo a prova simbolica a dois subproblemas menores.
* **Anomalia detectada:** A expectativa inicial de que os 15 monomios explicariam sozinhos `15T5 - 42u - 84` era forte demais. Eles explicam apenas `15T5`; a correcao vem de monomios sem coeficiente `T5`.
* **Red Team:** O resultado segue sendo ajuste em amostra finita e pode depender da base escolhida. A conclusao permitida e apenas estrutural: a prova deve separar suporte `T5` e correcao sem `T5`.
* **Deve repetir?** Sim, por derivacao simbolica dos 4 representantes e dos 21 termos corretivos.
* **Proximo passo:** Listar os 21 monomios corretivos e agrupa-los por simetria para tentar provar `-42u - 84` por linguagem ciclotomica/Jacobsthal.
* **Transferencia possivel:** Em `c_6/W_3`, nunca assumir que o termo modular e seus termos corretivos pertencem ao mesmo suporte monomial; separar suporte modular puro de correcoes classicas.

---

## [08 Jun 2026] - Orbitas dos 21 monomios corretivos sem T5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** Os 21 monomios corretivos sem `T5` devem se organizar em poucas orbitas de `S_3`, cada uma com contribuicao puramente ciclotomica em `1` e `u`.
* **Predicao:** As orbitas devem se fechar sob permutacoes de `x,y,z`; a soma total deve ajustar exatamente `-42u - 84` e nenhum coeficiente de `T5` deve aparecer.
* **Implementacao/Teste:** Criado e executado `validacoes/analise_orbitas_21_corretivos.py` para `p = 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.
* **Arquivos:** `validacoes/analise_orbitas_21_corretivos.py`; `resultados/analise_orbitas_21_corretivos.txt`; `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU`. Os 21 monomios se fecham em 5 orbitas. Duas orbitas de tamanho 6 deram `-24 - 12u` cada; tres orbitas de tamanho 3 deram `-12 - 6u` cada. A soma total foi `-84 - 42u`.
* **Status:** Promissor R1 reforcado; nao promovido a prova.
* **Motivo:** A correcao sem `T5` agora tem representantes e formulas-alvo por orbita, reduzindo a prova a 5 identidades ciclotomicas.
* **Red Team:** O ajuste continua sendo em amostra finita e depende da base `[p^3,p^2,p,1,u*p,u,T5]`. A interpretacao como "ciclotomica/Jacobsthal" e plausivel pela dependencia em `u`, mas ainda exige derivacao formal.
* **Deve repetir?** Sim, por prova simbolica das 5 orbitas corretivas e comparacao com formulas classicas de ordem 4/Jacobsthal.
* **Proximo passo:** Tentar reparametrizar primeiro uma orbita corretiva de tamanho 3 para obter `-12 - 6u`; em paralelo, buscar nas referencias Katre-Rajwade/Jacobsthal a identidade correspondente.
* **Transferencia possivel:** Em `c_6/W_3`, corretivos nao modulares devem ser isolados por orbitas antes de qualquer leitura modular do residuo.

---

## [08 Jun 2026] - Reparametrizacao da orbita corretiva 3

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A orbita corretiva 3 pode ser reduzida por soma interna quadratica em `z`, desde que as restricoes `chi(f)^2` dos fatores nao selecionados sejam preservadas.
* **Predicao:** O controle ingenuo sem restricoes deve dar apenas `-6u`; a soma monomial correta, excluindo `z=0,1`, deve dar `-12 - 6u`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_reparam_orbita_corretiva_3.py` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193`.
* **Arquivos:** `validacoes/validacao_reparam_orbita_corretiva_3.py`; `resultados/validacao_reparam_orbita_corretiva_3.txt`; `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU`. A soma completa ingÃªnua validou `J=2u` e `orbita_ingenua=-6u`; a soma restrita da expansao validou `representante=-4-2u` e `orbita_corretiva_3=-12-6u`.
* **Status:** Promissor R1 reforcado; nao e prova final.
* **Motivo:** A reparametrizacao identifica a origem do termo constante: ele vem das bordas `z=0,1` removidas pelos fatores `chi^2`, nao do nucleo Jacobsthal.
* **Anomalia detectada:** A primeira tentativa esperava `J=4+2u` e falhou por exatamente uma constante de borda. Isso revelou que nao se pode apagar os fatores nao selecionados da expansao dos indicadores.
* **Red Team:** A validacao usa soma direta apenas para primos menores e forma colapsada para os maiores por custo computacional; a identidade `J=2u` ainda precisa ser ligada a uma formula classica de Jacobsthal/Jacobi.
* **Deve repetir?** Sim, para as orbitas corretivas 1, 2, 4 e 5.
* **Proximo passo:** Reparametrizar a orbita corretiva 4, que tambem tem tamanho 3, verificando se o mesmo mecanismo de borda explica `-12 - 6u`.
* **Transferencia possivel:** Em `c_6/W_3`, fatores `chi^2` nao selecionados devem ser mantidos como restricoes de borda durante qualquer reducao; remove-los pode deslocar constantes e criar falso residuo modular.

---

## [08 Jun 2026] - Reparametrizacao da orbita corretiva 4

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A orbita corretiva 4 pode ser reparametrizada por `y=xv`, transformando a soma cubica em `z` numa soma linear em tracos de Legendre `a_v`, mais termos de borda impostos por `chi^2`.
* **Predicao:** O representante deve decompor como `parte_linear_em_a_v + borda = (-2 - 2u) + (-2) = -4 - 2u`; a orbita deve dar `-12 - 6u`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_reparam_orbita_corretiva_4.py` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193`.
* **Arquivos:** `validacoes/validacao_reparam_orbita_corretiva_4.py`; `resultados/validacao_reparam_orbita_corretiva_4.txt`; `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU`. A parte linear em `a_v` ajustou `-2 - 2u`, a borda ajustou `-2`, o representante deu `-4 - 2u`, e a orbita deu `-12 - 6u`.
* **Status:** Promissor R1 reforcado; nao e prova final.
* **Motivo:** A reparametrizacao mostra que aparecer `a_v` linearmente nao implica termo vertical quadratico `T5`; nesta orbita, a soma linear colapsa para expressao ciclotomica em `u`.
* **Red Team:** A validacao direta foi feita ate `p=53`; para primos maiores foi usada a forma colapsada. Falta prova formal da identidade linear ponderada em `a_v`.
* **Deve repetir?** Sim, para as orbitas corretivas 1, 2 e 5.
* **Proximo passo:** Reparametrizar a orbita corretiva 5, tambem de tamanho 3, para completar as orbitas menores antes das orbitas de tamanho 6.
* **Transferencia possivel:** Em `c_6/W_3`, termos lineares em tracos nao devem ser classificados como modulares ate verificar se colapsam para somas ciclotomicas de ordem baixa.

---

## [09 Jun 2026] - Reparametrizacao da orbita corretiva 5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A orbita corretiva 5 e a translacao da orbita corretiva 4 por `X=x-1`, `Y=y-1`, `Z=z-1`, e deve ter a mesma decomposicao em parte linear em `a_v` e borda.
* **Predicao:** O representante deve decompor como `parte_linear_em_a_v + borda = (-2 - 2u) + (-2) = -4 - 2u`; a orbita deve dar `-12 - 6u`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_reparam_orbita_corretiva_5.py` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193`.
* **Arquivos:** `validacoes/validacao_reparam_orbita_corretiva_5.py`; `resultados/validacao_reparam_orbita_corretiva_5.txt`; `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU`. A parte linear em `a_v` ajustou `-2 - 2u`, a borda ajustou `-2`, o representante deu `-4 - 2u`, e a orbita deu `-12 - 6u`.
* **Status:** Promissor R1 reforcado; nao e prova final.
* **Motivo:** A validacao confirma que as orbitas corretivas 4 e 5 sao pares transladados e que a aparicao linear de `a_v` continua colapsando para termo ciclotomico.
* **Red Team:** A validacao direta foi feita ate `p=53`; para primos maiores foi usada a forma colapsada. Falta prova formal da identidade linear ponderada em `a_v`.
* **Deve repetir?** Sim, para as orbitas corretivas 1 e 2.
* **Proximo passo:** Reparametrizar a orbita corretiva 1, de tamanho 6, verificando se ela se divide em duas copias de uma das orbitas de tamanho 3 ou se exige uma identidade nova.
* **Transferencia possivel:** Em `c_6/W_3`, simetrias por translacao podem revelar pares de orbitas corretivas equivalentes antes de qualquer interpretacao modular.

---

## [09 Jun 2026] - Reparametrizacao da orbita corretiva 1

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A orbita corretiva 1 pode ser reparametrizada por `y=xv`, `z=xt`, reduzindo cada representante a uma soma linear em `a_{1/v}` mais uma borda removida por `z-1 != 0`.
* **Predicao:** O representante deve decompor como `parte_linear_em_a_{1/v} + borda = (-2 - 2u) + (-2) = -4 - 2u`; como a orbita tem tamanho 6, a orbita deve dar `-24 - 12u`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_reparam_orbita_corretiva_1.py` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193`.
* **Arquivos:** `validacoes/validacao_reparam_orbita_corretiva_1.py`; `resultados/validacao_reparam_orbita_corretiva_1.txt`; `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU`. A parte linear em `a_{1/v}` ajustou `-2 - 2u`, a borda ajustou `-2`, o representante deu `-4 - 2u`, e a orbita deu `-24 - 12u`.
* **Status:** Promissor R1 reforcado; nao e prova final.
* **Motivo:** A orbita de tamanho 6 nao exigiu uma identidade nova; o fator dobrado vem do tamanho da orbita, enquanto o representante tem a mesma estrutura das orbitas 4 e 5.
* **Red Team:** A validacao direta foi feita ate `p=41`; para primos maiores foi usada a forma colapsada. Falta prova formal da soma dupla em `v,t` que produz `-2 - 2u`.
* **Deve repetir?** Sim, para a orbita corretiva 2.
* **Proximo passo:** Reparametrizar a orbita corretiva 2 e verificar se ela e a translacao/complemento da orbita 1.
* **Transferencia possivel:** Em `c_6/W_3`, orbitas maiores podem ser apenas multiplos simetricos de representantes ja explicados; checar representantes antes de introduzir novas estruturas.

---

## [09 Jun 2026] - Reparametrizacao da orbita corretiva 2

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A orbita corretiva 2 e a companheira transladada/complementar da orbita corretiva 1, trocando o fator selecionado `z` por `z-1`, e deve ter a mesma decomposicao em parte cubica e borda.
* **Predicao:** O representante deve decompor como `parte_cubica + borda = (-2 - 2u) + (-2) = -4 - 2u`; como a orbita tem tamanho 6, a orbita deve dar `-24 - 12u`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_reparam_orbita_corretiva_2.py` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193`.
* **Arquivos:** `validacoes/validacao_reparam_orbita_corretiva_2.py`; `resultados/validacao_reparam_orbita_corretiva_2.txt`; `teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU`. A parte cubica ajustou `-2 - 2u`, a borda ajustou `-2`, o representante deu `-4 - 2u`, a orbita deu `-24 - 12u`, e `mesma_decomposicao_da_orbita_1=True`.
* **Status:** Promissor R1 reforcado; nao e prova final.
* **Motivo:** A validacao confirma que a orbita 2 nao introduz nova estrutura; ela completa a reparametrizacao das 5 orbitas corretivas.
* **Red Team:** A validacao direta foi feita ate `p=41`; para primos maiores foi usada a forma colapsada. Falta prova formal da soma cubica em `v,t` e das bordas.
* **Deve repetir?** Sim, apenas em modo prova formal, nao como nova varredura numerica.
* **Proximo passo:** Escrever uma nota de prova beta consolidando as 5 orbitas corretivas e isolando as identidades auxiliares a provar: `J=2u`, soma linear em `a_v`, soma cubica em `v,t` e bordas.
* **Transferencia possivel:** Em `c_6/W_3`, completar todas as orbitas corretivas antes de analisar suporte modular evita confundir termos de borda com residuos novos.

---

## [09 Jun 2026] - Nota beta das orbitas corretivas

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** As cinco orbitas corretivas sem `T5` podem ser organizadas como reducoes ciclotomicas/Jacobsthal, restando poucas identidades auxiliares a provar formalmente.
* **Predicao:** Uma nota consolidada deve separar orbitas, representantes, reparametrizacoes, bordas e identidades pendentes sem promover o resultado a teorema.
* **Implementacao/Teste:** Criada `teorias/prova_beta_orbitas_corretivas_c3_gamma.md`, consolidando os resultados das validacoes das orbitas corretivas 1 a 5.
* **Arquivos:** `teorias/prova_beta_orbitas_corretivas_c3_gamma.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Nota beta criada. As identidades auxiliares pendentes foram isoladas: `J=2u`, soma linear ponderada em `a_v`, somas dupla/cubica em `v,t` e bordas.
* **Status:** Funcionou como consolidacao R1; nao e prova final.
* **Motivo:** A frente agora tem mapa formal dos subproblemas matematicos restantes para a correcao `-84 - 42u`.
* **Red Team:** A nota explicita que remover fatores `chi(f)^2` gera deslocamento de borda e que a interpretacao como Jacobi/Jacobsthal ainda precisa de prova e precedencia.
* **Deve repetir?** Sim, apos provar ou refutar cada identidade auxiliar.
* **Proximo passo:** Atacar primeiro `J=2u` por somas de Jacobi/Jacobsthal, pois e a identidade auxiliar mais simples e ja apareceu na orbita corretiva 3.
* **Transferencia possivel:** O formato de nota beta pode ser reutilizado para o suporte `15T5` e depois para `c_6/W_3`.

---

## [09 Jun 2026] - Identidade auxiliar J=2u

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A identidade auxiliar `J=sum chi(x(x-1)y(y-1)(x-y))=2u` e uma soma de Jacobi/Jacobsthal de ordem 4 e equivale a um momento linear torcido da familia de Legendre.
* **Predicao:** A soma direta `J` deve coincidir com `-sum_v chi(v(v-1))a_v` e com `2u` para primos `p == 1 mod 4`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_identidade_j_2u.py`; criada nota `teorias/prova_beta_j_2u.md`.
* **Arquivos:** `validacoes/validacao_identidade_j_2u.py`; `resultados/validacao_identidade_j_2u.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU`. A validacao confirmou `J_direto = J_legendre = 2u` para primos de `5` ate `241` na amostra.
* **Status:** Promissor R1; nao e prova final.
* **Motivo:** A identidade foi isolada e normalizada, mas ainda falta prova geral ou transcricao de formula classica.
* **Red Team:** A convencao de `u` foi fixada como `p=a^2+b^2`, `a` impar, `b` par. Sem essa convencao o sinal pode mudar. A aparicao de `2u` sugere precedencia em Jacobsthal/cyclotomic numbers.
* **Deve repetir?** Sim, apos transcrever Katre-Rajwade/Jacobsthal ou derivar a soma de Jacobi.
* **Proximo passo:** Buscar/transcrever a formula classica de Jacobsthal que da `2u`, ou derivar `sum_v chi(v(v-1))a_v=-2u` diretamente.
* **Transferencia possivel:** A tecnica de transformar soma de dois parametros em momento linear torcido deve ser aplicada ao suporte `15T5` para separar termos lineares de termos quadraticos.

---

## [09 Jun 2026] - Transcricao Katre-Rajwade 1987 para Jacobsthal ordem 4

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 documental
* **Hipotese:** Katre-Rajwade 1987 fornece uma ancora de precedencia para o aparecimento de parametros do tipo `u=a^2-b^2` em somas de Jacobsthal de ordem 4.
* **Predicao:** A referencia deve definir uma soma de Jacobsthal e usar parametros `s,t` derivados de `q=s^2+t^2`, com `s=s0^2-t0^2` quando `q=p^2`.
* **Implementacao/Teste:** Inspecionadas visualmente as paginas PNG 1 e 2 de Katre-Rajwade 1987; criada transcricao seletiva em `referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md`; atualizada a nota `teorias/prova_beta_j_2u.md`.
* **Arquivos:** `referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** A referencia define `Phi_2(a;q)=sum_x chi(x(x^2+a))` e usa parametros de ordem 4 com `q=s^2+t^2`. Para `q=p^2`, a formula exibida implica `s=s0^2-t0^2`, a mesma forma do `u` do lab.
* **Status:** Promissor como precedencia estrutural; nao e prova de `J=2u`.
* **Motivo:** A transcricao ancora `u` em somas classicas de Jacobsthal, mas ainda falta transformar `J` numa `Phi_2` ou combinacao equivalente.
* **Red Team:** A leitura e visual e seletiva, nao OCR completo. Nao declarar equivalencia exata sem derivacao.
* **Deve repetir?** Sim, quando derivar `J` por Jacobi/Jacobsthal ou ao transcrever paginas adicionais.
* **Proximo passo:** Derivar formalmente `J=2u` a partir de uma soma de Jacobi/Jacobsthal, verificando se ela corresponde a `Phi_2(a;p^2)` ou a uma combinacao de somas de ordem 4.
* **Transferencia possivel:** A mesma ancora de ordem 4 deve ser usada para provar as partes lineares `-2-2u` das orbitas corretivas 1, 2, 4 e 5.

---

## [09 Jun 2026] - Comparacao J versus Phi2 em Fp2

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A identidade `J=2u` corresponde ao valor da soma de Jacobsthal `Phi_2(a;p^2)` quando `a` e quadrado mas nao quarta potencia em `F_{p^2}`.
* **Predicao:** Para primos `p == 1 mod 4`, `Phi_2(square_nonfourth;p^2)` deve coincidir com `J=2u`; `Phi_2(fourth;p^2)` deve dar o sinal oposto.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_j_vs_phi2_p2.py`, implementando aritmetica em `F_{p^2}` e calculando `Phi_2` por classes multiplicativas.
* **Arquivos:** `validacoes/validacao_j_vs_phi2_p2.py`; `resultados/validacao_j_vs_phi2_p2.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU`. Para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97`, `Phi_2(square_nonfourth;p^2)=J=2u` e `Phi_2(fourth;p^2)=-2u`.
* **Status:** Promissor R1 reforcado; nao e prova final.
* **Motivo:** A validacao identifica a classe correta de ordem 4 em `F_{p^2}` e liga numericamente `J` a Jacobsthal classico.
* **Red Team:** O teste compara valores, mas ainda nao constroi um isomorfismo formal entre a soma dupla `J` em `F_p` e uma soma `Phi_2` em `F_{p^2}`.
* **Deve repetir?** Sim, se o isomorfismo formal for proposto.
* **Proximo passo:** Construir o isomorfismo formal entre `J` e `Phi_2(a;p^2)` para `a` quadrado nao quarta potencia, ou derivar a igualdade por Jacobi sums.
* **Transferencia possivel:** A mesma comparacao em `F_{p^2}` pode ajudar a classificar as somas lineares `-2-2u` das outras orbitas corretivas.

---

## [09 Jun 2026] - Reducao quartica de J por soma de Jacobi

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A identidade auxiliar `J=2u` pode ser reduzida a uma soma de Jacobi quartica: se `rho^2=chi`, entao `J(p)=J(rho,rho)^2+conjugado(J(rho,rho)^2)=2 Re(J(rho,rho)^2)`.
* **Predicao:** Para cada `p == 1 mod 4`, a soma direta `J` deve coincidir exatamente com `2 Re(J(rho,rho)^2)` e com `2u`, onde `p=a^2+b^2`, `a` impar, `b` par, `u=a^2-b^2`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_j_quartic_jacobi.py`, calculando um caractere quartico por raiz primitiva, a soma de Jacobi `J(rho,rho)` em inteiros gaussianos e a soma direta dupla `J`.
* **Arquivos:** `validacoes/validacao_j_quartic_jacobi.py`; `resultados/validacao_j_quartic_jacobi.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`. Em todos os casos `J = 2 Re(J(rho,rho)^2) = 2u`.
* **Status:** Promissor R1 reforcado; nao e prova final.
* **Motivo:** A validacao isola uma formula classica provavel para `J=2u`, reduzindo o problema pendente a provar a transformacao da soma dupla em uma combinacao de somas de Jacobi quarticas.
* **Red Team:** O resultado ainda depende da escolha/normalizacao de `rho` e de mostrar que termos quarticos nao desejados cancelam na expansao. O teste valida valores, nao substitui a derivacao formal.
* **Deve repetir?** Sim, apos obter a expansao formal ou ao conferir a normalizacao em Parnami/Katre-Rajwade.
* **Proximo passo:** Provar formalmente `J = J(rho,rho)^2 + conjugado(J(rho,rho)^2)` por expansao de caracteres quarticos; depois atacar `sum_v peso(v)a_v=-2-2u`.
* **Transferencia possivel:** A mesma decomposicao em caracteres quarticos deve ser testada nas somas lineares das orbitas 1, 2, 4 e 5 antes de introduzir nova estrutura modular.

---

## [09 Jun 2026] - Ponte quartica global e red team linha-a-linha

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A reducao `J=2 Re(J(rho,rho)^2)` passa por uma ponte global `J=S4+conjugado(S4)`, onde `S4=sum_{x,y} rho(x(1-x)y(1-y))`, e nao por uma identidade ponto a ponto ou linha-a-linha.
* **Predicao:** A soma `S4` deve coincidir com `J(rho,rho)^2`, a parte real dobrada deve coincidir com `J` e `2u`, mas uma tentativa de igualdade por fibra em `x` deve falhar em geral.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_ponte_quartica_global_j.py`, que calcula `J`, `S4`, `J(rho,rho)^2` e procura contraexemplo para a versao linha-a-linha.
* **Arquivos:** `validacoes/validacao_ponte_quartica_global_j.py`; `resultados/validacao_ponte_quartica_global_j.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113`. A ponte global passou e o red team encontrou falhas linha-a-linha, por exemplo `p=13`, `x=2`, com lados `6` e `-4`.
* **Status:** Promissor R1 reforcado; nao e prova final.
* **Motivo:** O teste refinou o alvo formal: provar uma identidade global de cancelamento, nao uma equivalencia por fibras.
* **Red Team:** A prova candidata mais simples, linha-a-linha em `x`, foi refutada. Isso impede promover a reducao quartica sem uma derivacao global real.
* **Deve repetir?** Sim, apos propor uma expansao formal da ponte global ou ao testar caminho alternativo por somas de Jacobi/Hasse-Davenport.
* **Proximo passo:** Provar `J=S4+conjugado(S4)` globalmente por expansao de caracteres quarticos, buscando o cancelamento do fator `x-y` apenas apos somar em duas variaveis.
* **Transferencia possivel:** Para as identidades `-2-2u`, testar primeiro se a equivalencia tambem e global; evitar provas por fibra antes de verificar red team semelhante.

---

## [09 Jun 2026] - Red team dos caminhos locais para a ponte global

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A ponte `J=S4+conjugado(S4)` e uma identidade global; tentativas de prova por fibra em `x`, por diagonal `d=x-y` ou por anti-simetria simples devem falhar.
* **Predicao:** A ponte global deve continuar passando, mas deve existir erro local nao nulo em fibras e diagonais, com soma total dos erros igual a zero.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_red_team_ponte_global_j.py`, testando ponte global, erro por fibra, erro por diagonal e comportamento sob `x -> 1-x`.
* **Arquivos:** `validacoes/validacao_red_team_ponte_global_j.py`; `resultados/validacao_red_team_ponte_global_j.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`. A ponte global passou; fibra e diagonal falharam localmente mas tiveram erro total zero; o erro por fibra e simetrico por `x -> 1-x`, nao anti-simetrico.
* **Status:** Red team R1 util; nao e prova da ponte.
* **Motivo:** A sessao eliminou caminhos de prova locais que pareciam naturais mas seriam incorretos.
* **Red Team:** O proprio teste e o red team: prova por fibra, diagonal e anti-simetria simples ficam bloqueadas por contraexemplos computacionais.
* **Deve repetir?** Sim, se uma nova particao local for proposta.
* **Proximo passo:** Buscar prova por ortogonalidade de caracteres, Hasse-Davenport ou identidade global de Jacobi; nao tentar prova local por fibras/diagonais.
* **Transferencia possivel:** Aplicar o mesmo red team local antes de tentar provar as identidades `-2-2u` das orbitas 1, 2, 4 e 5.

---

## [10 Jun 2026] - Rota Fourier-Gauss para a ponte global de J

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A ponte global pode ser atacada por Fourier aditivo: expandindo `chi(x-y)` via soma de Gauss, `J` deve virar `G(chi)^-1 sum_{t != 0} chi(t)H(t)H(-t)`, com `H(t)=sum_x chi(x(1-x))psi(tx)`.
* **Predicao:** A reconstrucao Fourier deve coincidir com a soma direta `J` e com `2 Re(J(rho,rho)^2)` para os primos testados.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_rota_fourier_ponte_j.py`, usando caractere aditivo complexo para reconstruir `J` por Fourier e comparar com a soma direta e com o alvo quartico.
* **Arquivos:** `validacoes/validacao_rota_fourier_ponte_j.py`; `resultados/validacao_rota_fourier_ponte_j.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97`. A reconstrucao Fourier bateu com erro numerico abaixo de `1e-7` e o alvo quartico inteiro coincidiu exatamente.
* **Status:** Promissor R1; nao e prova final.
* **Motivo:** A sessao encontrou uma formulacao global adequada para prova: avaliar uma soma ponderada de `H(t)H(-t)` por Gauss/Jacobi, evitando caminhos locais ja refutados.
* **Red Team:** A validacao usa complexos aproximados; ela confirma a rota, mas nao substitui uma derivacao exata em somas de Gauss.
* **Deve repetir?** Sim, se a avaliacao formal de `H(t)` for proposta ou se houver mudanca de normalizacao de `psi`/`G(chi)`.
* **Proximo passo:** Avaliar formalmente `G(chi)^-1 sum_{t != 0} chi(t)H(t)H(-t)` e demonstrar que e `2 Re(J(rho,rho)^2)`.
* **Transferencia possivel:** A mesma rota Fourier pode ser aplicada as somas lineares `-2-2u` das orbitas corretivas, caso tambem resistam a particoes locais.

---

## [17 Jun 2026] - Reducao multiplicativa de H(t)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A funcao `H(t)=sum_x chi(x(1-x))psi(tx)` pode ser expandida por transformada multiplicativa como soma de Gauss/Jacobi, e a soma em `t` da rota Fourier pode ser reduzida por ortogonalidade a uma soma unidimensional em caracteres.
* **Predicao:** Para `t != 0`, `H(t)` deve coincidir numericamente com `1/(p-1) sum_A G(A^{-1})A(t)J(chi A, chi)`, e a soma reduzida em `A` deve reconstruir `J`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_reducao_multiplicativa_Ht.py`, comparando `H(t)` direto, `H(t)` por caracteres, `J` por Fourier e `J` pela soma reduzida em `A`.
* **Arquivos:** `validacoes/validacao_reducao_multiplicativa_Ht.py`; `resultados/validacao_reducao_multiplicativa_Ht.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61`. O erro numerico maximo ficou abaixo de `1e-7`.
* **Status:** Promissor R1; nao e prova final.
* **Motivo:** O problema formal foi reduzido de uma soma em `x,y,t` para uma soma unidimensional em caracteres multiplicativos `A`.
* **Red Team:** A validacao usa complexos aproximados e nao mostra ainda o colapso da soma em `A` para os caracteres quarticos; nao promover.
* **Deve repetir?** Sim, quando houver uma simplificacao simbolica por Hasse-Davenport/produtos de Jacobi.
* **Proximo passo:** Simplificar formalmente a soma unidimensional em `A` e provar que ela e `J(rho,rho)^2 + conjugado(J(rho,rho)^2)`.
* **Transferencia possivel:** A mesma transformada multiplicativa pode servir para as identidades lineares `-2-2u` das orbitas corretivas 1, 2, 4 e 5.

---

## [17 Jun 2026] - Red team da soma A nao esparsa

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese refutada:** O colapso da soma unidimensional em caracteres `A` ocorre porque apenas caracteres quarticos contribuem de modo relevante.
* **Predicao:** Se a hipotese fosse falsa, haveria muitos caracteres nao quarticos com modulo grande, e a soma final dependeria de cancelamento global de fases.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_red_team_soma_A_nao_esparsa.py`, medindo os modulos dos termos normalizados da soma em `A` e contando contribuintes nao quarticos grandes.
* **Arquivos:** `validacoes/validacao_red_team_soma_A_nao_esparsa.py`; `resultados/validacao_red_team_soma_A_nao_esparsa.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` como red team para `p = 13, 17, 29, 37, 41, 53, 61, 73`. Os termos excepcionais `A=1` e `A=chi` tem modulo `1/(p-1)`, enquanto os demais tem modulo `p^(3/2)/(p-1)`, incluindo muitos nao quarticos.
* **Status:** Red team R1; nao e prova final.
* **Motivo:** A prova nao deve tentar reduzir a soma por suporte esparso quartico. O fenomeno e cancelamento de fase.
* **Red Team:** A hipotese de suporte esparso foi refutada por contribuintes nao quarticos grandes em todos os primos testados.
* **Deve repetir?** Sim, se surgir nova alegacao de suporte pequeno ou truncamento por classes especiais.
* **Proximo passo:** Procurar uma identidade de cancelamento global da soma em `A`, possivelmente por Hasse-Davenport ou produto de Jacobi, sem descartar caracteres nao quarticos.
* **Transferencia possivel:** Em `c_6/W_3`, evitar interpretar poucos caracteres especiais como suporte real sem auditar o modulo dos demais termos.

---

## [17 Jun 2026] - Involucao natural da soma A

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A soma unidimensional em caracteres tem uma simetria exata sob a involucao `A -> chi A^{-1}`, pois o termo normalizado troca os papeis de `A` e `B=chi A^{-1}`.
* **Predicao:** Para todo caractere `A`, o termo `T(A)` deve coincidir com `T(chi A^{-1})`; entretanto, esses pares nao devem ser assumidos conjugados reais.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_involucao_soma_A.py`, medindo o erro de `T(A)=T(B)`, o erro contra conjugacao e a parte imaginaria das somas por orbitas.
* **Arquivos:** `validacoes/validacao_involucao_soma_A.py`; `resultados/validacao_involucao_soma_A.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`. A igualdade por involucao passou com erro numerico pequeno, mas os pares nao sao conjugados e as orbitas ainda tem parte imaginaria grande.
* **Status:** Promissor R1; nao e prova final.
* **Motivo:** A involucao reduz o numero de termos da soma em `A`, mas ainda nao explica o cancelamento global de fases.
* **Red Team:** Refutada a leitura de que parear por `A -> chi A^{-1}` ja torna a soma real ou resolve o colapso.
* **Deve repetir?** Sim, se for proposta uma nova simetria entre orbitas.
* **Proximo passo:** Procurar a proxima simetria ou identidade de fase entre orbitas da involucao, sem assumir suporte esparso nem pares reais.
* **Transferencia possivel:** Em somas futuras de `c_6/W_3`, testar involucoes naturais e verificar se os pares sao realmente conjugados antes de usar simetria como prova.

---

## [17 Jun 2026] - Grupo conjugacao-involucao da soma A

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A realidade global da soma em `A` e explicada pelas orbitas do grupo gerado por conjugacao `A -> A^{-1}` e pela involucao `A -> chi A^{-1}`.
* **Predicao:** As somas dos termos `T(A)` em cada orbita desse grupo devem ser reais, mesmo que as orbitas menores de `A -> chi A^{-1}` nao sejam reais.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_grupo_conjugacao_soma_A.py`, agrupando os indices por `k -> -k` e `k -> chi-k`.
* **Arquivos:** `validacoes/validacao_grupo_conjugacao_soma_A.py`; `resultados/validacao_grupo_conjugacao_soma_A.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`. As orbitas tem tamanhos `2` ou `4`, e cada soma orbital ficou real dentro do erro numerico.
* **Status:** Promissor R1; nao e prova final.
* **Motivo:** A realidade da soma final agora tem uma explicacao orbital concreta. Ainda falta avaliar os valores reais das orbitas.
* **Red Team:** A validacao nao prova que as somas orbitais colapsam para os dois termos quarticos; ela apenas explica a parte imaginaria.
* **Deve repetir?** Sim, quando houver formula candidata para o valor real das orbitas.
* **Proximo passo:** Avaliar simbolicamente as somas reais por orbitas do grupo conjugacao-involucao.
* **Transferencia possivel:** O mesmo agrupamento por conjugacao+involucao deve ser usado em somas futuras antes de interpretar fases complexas como ruÃ­do.

---

## [17 Jun 2026] - Perfil dos valores reais por orbita A

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** Embora as orbitas do grupo conjugacao-involucao sejam reais, seus valores nao sao determinados apenas pelo tamanho da orbita nem pelas orbitas excepcionais.
* **Predicao:** Orbitas de mesmo tamanho devem apresentar valores reais variados; a contribuicao generica das orbitas de tamanho 4 deve ser relevante.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_perfil_valores_orbitas_A.py`, medindo valores por orbita, contribuicao excepcional/generica e variacao dentro das orbitas de tamanho 4.
* **Arquivos:** `validacoes/validacao_perfil_valores_orbitas_A.py`; `resultados/validacao_perfil_valores_orbitas_A.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53`. O range dos valores de orbitas de tamanho 4 foi grande em todos os casos; por exemplo, `p=29` teve `range_tam4=41.325605`.
* **Status:** Red team R1; nao e prova final.
* **Motivo:** A avaliacao orbital precisa de uma identidade de fase/traco mais fina; uma formula por tamanho de orbita ou por orbitas excepcionais falha.
* **Red Team:** Refutadas as simplificacoes "depende so do tamanho" e "as orbitas excepcionais dominam".
* **Deve repetir?** Sim, se aparecer uma formula candidata para valores orbitais.
* **Proximo passo:** Procurar uma identidade de fase/traco para as orbitas genericas de tamanho 4.
* **Transferencia possivel:** Em `c_6/W_3`, nao usar apenas tamanho de orbita como preditor de contribuicao sem medir o perfil dos valores.

---

## [17 Jun 2026] - Conjugacao termo a termo na soma A

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A conjugacao de caracteres satisfaz `T(A^{-1})=conjugado(T(A))`, de modo que orbitas genericas do grupo conjugacao-involucao contribuem como `4Re(T(A))`.
* **Predicao:** Para todos os caracteres `A`, o erro de conjugacao deve ser numericamente pequeno, e a soma de cada orbita generica deve coincidir com `4Re(T(A))`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_conjugacao_termos_A.py`, verificando conjugacao termo a termo e a formula `4Re(T(A))` nas orbitas genericas.
* **Arquivos:** `validacoes/validacao_conjugacao_termos_A.py`; `resultados/validacao_conjugacao_termos_A.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`. O erro de conjugacao ficou abaixo de `1e-7`; as orbitas genericas somaram `4Re(T(A))`.
* **Status:** Promissor R1; nao e prova final.
* **Motivo:** A fase imaginaria esta agora controlada por conjugacao termo a termo; o alvo foi reduzido a avaliar `Re(T(A))`.
* **Red Team:** A validacao nao fornece formula fechada para `Re(T(A))`; apenas reduz a estrutura de fases.
* **Deve repetir?** Sim, quando houver formula candidata para `Re(T(A))`.
* **Proximo passo:** Procurar formula fechada ou identidade de traco para `Re(T(A))` nas orbitas genericas de tamanho 4.
* **Transferencia possivel:** Em somas futuras, primeiro buscar conjugacao termo a termo antes de tentar avaliar fases orbitais.

---

## [18 Jun 2026] - Unidade de fase para Re(T(A))

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** Para termos genericos, `Re(T(A))` pode ser isolado como traco real de uma unidade de fase `U(A)=T(A)/|T(A)|`, com `|T(A)|=p^(3/2)/(p-1)`.
* **Predicao:** Cada orbita generica deve contribuir como `4 p^(3/2)/(p-1) Re(U(A))`; `U(A)` nao deve ser confundida com raiz da unidade simples.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_unidade_fase_ReTA.py`, validando modulo unitario, formula orbital e distancia de `U(A)` a raizes da unidade de ordem `p-1`.
* **Arquivos:** `validacoes/validacao_unidade_fase_ReTA.py`; `resultados/validacao_unidade_fase_ReTA.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`. As orbitas genericas seguem `4 p^(3/2)/(p-1) Re(U(A))`, e `U(A)` nao e explicada por raiz da unidade simples.
* **Status:** Promissor R1; nao e prova final.
* **Motivo:** O alvo formal foi refinado para uma identidade de traco de unidades de fase de Jacobi/Gauss.
* **Red Team:** Refutada a simplificacao "fase = raiz da unidade multiplicativa simples".
* **Deve repetir?** Sim, se houver formula candidata para `U(A)` ou `Re(U(A))`.
* **Proximo passo:** Procurar identidade de traco para `Re(U(A))` nas orbitas genericas.
* **Transferencia possivel:** Em `c_6/W_3`, distinguir fases de Jacobi/Gauss de raizes da unidade simples antes de simplificar termos.

---

## [18 Jun 2026] - Decomposicao explicita da fase U(A)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A unidade de fase `U(A)=T(A)/|T(A)|` pode ser escrita explicitamente como produto de fases normalizadas de Gauss e Jacobi.
* **Predicao:** Para `A` generico e `B=chi A^{-1}`, deve valer `U(A)=gamma(A^{-1})gamma(B^{-1})j(chi A,chi)j(chi B,chi)B(-1)/gamma(chi)`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_decomposicao_fase_UA.py`, comparando `U(A)` direto contra o produto normalizado de fases.
* **Arquivos:** `validacoes/validacao_decomposicao_fase_UA.py`; `resultados/validacao_decomposicao_fase_UA.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`. O erro de fase ficou abaixo de `1e-7`.
* **Status:** Promissor R1; nao e prova final.
* **Motivo:** A forma exata do objeto de fase foi isolada; agora a prova precisa simplificar esse produto por Hasse-Davenport/produtos de Jacobi.
* **Red Team:** A validacao ainda e numerica e nao prova a identidade formal nem o colapso de traco.
* **Deve repetir?** Sim, apos qualquer simplificacao simbolica proposta.
* **Proximo passo:** Aplicar Hasse-Davenport/produtos de Jacobi ao produto normalizado que define `U(A)`.
* **Transferencia possivel:** A mesma normalizacao por fases deve ser usada para somas futuras antes de buscar identidades de traco.

---

## [18 Jun 2026] - Simplificacao de U(A) por Gauss sums

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A identidade de Jacobi `J(C,D)=G(C)G(D)/G(CD)` reduz a fase generica `U(A)` a uma expressao apenas em somas de Gauss.
* **Predicao:** Para `A` generico e `B=chi A^{-1}`, deve valer `U(A)=G(A^{-1})^2G(chi A)^2G(chi)B(-1)/(G(A)G(B)p^(3/2))`, com modulo unitario e erro numerico pequeno contra `U(A)` direto.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_simplificacao_UA_por_gauss.py`, comparando a fase direta com a formula somente em Gauss sums e verificando o modulo unitario.
* **Arquivos:** `validacoes/validacao_simplificacao_UA_por_gauss.py`; `resultados/validacao_simplificacao_UA_por_gauss.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`; erro maximo observado da formula de Gauss da ordem de `1.10e-13`.
* **Status:** Promissor R1; nao e prova final.
* **Motivo:** A validacao confirma a reducao numerica da fase, mas ainda nao avalia simbolicamente o traco real nem fecha a identidade `J=2u`.
* **Red Team:** A reducao depende da aplicacao correta das identidades de Gauss/Jacobi e foi testada apenas numericamente em primos pequenos; qualquer promocao exige derivacao formal ou verificacao independente.
* **Deve repetir?** Sim, apos aplicar Hasse-Davenport ou propor uma formula fechada para `Re(U(A))`.
* **Proximo passo:** Aplicar Hasse-Davenport/produtos de Gauss a `U(A)=G(A^{-1})^2G(chi A)^2G(chi)B(-1)/(G(A)G(B)p^(3/2))`.
* **Transferencia possivel:** Em `c_6/W_3`, converter produtos de Jacobi para Gauss sums antes de interpretar cancelamentos de fase pode revelar identidades orbitais mais testaveis.

---

## [18 Jun 2026] - Reflexao de Gauss e par misto de U(A)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A forma apenas em Gauss sums de `U(A)` simplifica por reflexao de Gauss para o cubo de um par misto `M(A)=gamma(A^{-1})gamma(chi A)`, mas Hasse-Davenport quadratico nao se aplica diretamente a esse par.
* **Predicao:** Deve valer `U(A)=gamma(chi)M(A)^3/A(-1)` para `A` generico; a identidade quadratica de Hasse-Davenport deve passar como controle em pares `G(C)G(chi C)`, enquanto a aplicacao ingenua ao par misto deve falhar.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_reflexao_gauss_mixed_pair_UA.py`, comparando `U(A)` direto contra a formula por reflexao, validando Hasse-Davenport como controle e medindo a falha do pareamento misto ingenuo.
* **Arquivos:** `validacoes/validacao_reflexao_gauss_mixed_pair_UA.py`; `resultados/validacao_reflexao_gauss_mixed_pair_UA.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97`; erro maximo da reflexao da ordem de `7.12e-14`; erro do HD misto ingenuo perto de `2`, mostrando que a substituicao e invalida genericamente.
* **Status:** Promissor R1 com red team; nao e prova final.
* **Motivo:** A reducao diminui o alvo formal para estudar o traco de `gamma(chi)M(A)^3/A(-1)`, mas tambem bloqueia a rota simplista por Hasse-Davenport direto.
* **Red Team:** A identidade quadratica de Hasse-Davenport foi validada como controle; a tentativa de tratar `G(A^{-1})G(chi A)` como `G(C)G(chi C)` foi refutada numericamente.
* **Deve repetir?** Sim, se surgir qualquer formula candidata para `M(A)`, `M(A)^3` ou `Re(U(A))`.
* **Proximo passo:** Estudar `M(A)=gamma(A^{-1})gamma(chi A)` por orbitas, transformacao adicional ou identidade especifica antes de tentar fechar `J=2u`.
* **Transferencia possivel:** Para `c_6/W_3`, separar pares realmente Hasse-Davenport de pares mistos antes de reduzir produtos de fases.

## ExploraÃ§Ã£o Proativa

**Resultado obtido:** `U(A)` foi reduzido a `gamma(chi)M(A)^3/A(-1)`, com `M(A)=gamma(A^{-1})gamma(chi A)`.

**3 perguntas que ninguÃ©m fez:**

1. O par misto `M(A)` e um traco de Frobenius de uma soma hipergeometrica finita de baixa ordem, em vez de uma fase Gaussiana isolada?
2. O cubo `M(A)^3` possui cancelamento orbital mais simples que `M(A)`, por causa da simetria `A -> chi A^{-1}`?
3. Existe uma interpretacao de `M(A)` como correlacao de duas representacoes multiplicativas, onde o obstaculo Hasse-Davenport vira uma matriz de transferencia unitÃ¡ria?

**ConexÃ£o inesperada mais promissora:** tratar `M(A)` como objeto hipergeometrico/unitario de traco, nao como produto que deve colapsar termo a termo.
**Por que pode ser real (nÃ£o apenas analogia vaga):** `M(A)` e produto de duas fases normalizadas e aparece elevado ao cubo exatamente no traco real orbital; isso sugere que a estrutura relevante pode estar no momento cÃºbico de fases, nao na avaliacao individual.
**Teste mÃ­nimo para verificar:** medir orbitas de `M(A)^3/A(-1)` sob `A -> A^{-1}` e `A -> chi A^{-1}` e procurar se a soma orbital depende de invariantes simples como ordem de `A^2` ou classe quartica.
**Custo estimado:** baixo.

---

## [29 Jun 2026] - Auditoria visual e refutacao da rota direta por Greene 4.37

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2-beta
* **Hipotese:** A orbita `T1..T8` do quintuplo principal `(2,2,2;0,3)` contem, apos permutacoes, um caso Dixon `(A,B,C;C-A,C-B)` do Teorema 4.37 de Greene.
* **Predicao:** Pelo menos um dos 30 representantes deve admitir uma das `3! * 2!` ordenacoes Dixon.
* **Implementacao/Teste:** A pagina 97 do PDF primario foi renderizada a 300 dpi e lida visualmente. `validacao_rota_dixon_3f2_U.py` enumerou exatamente a orbita e todas as ordenacoes dos parametros.
* **Arquivos:** `referencias/greene_1987_p97_theorem_4_37.png`; `teorias/auditoria_beta_rota_dixon_greene_v1.md`; `validacoes/validacao_rota_dixon_3f2_U.py`; `resultados/validacao_rota_dixon_3f2_U.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** A notacao visual confirma denominadores `C*bar(A)` e `C*bar(B)`. O principal, o degenerado e os 30 representantes da orbita produziram zero parametrizacoes Dixon.
* **Status:** Refutado para a rota direta por Greene 4.37 dentro de `X_4`; a identidade `H_main=H_deg` permanece promissora R2 e nao foi refutada.
* **Motivo:** A enumeracao e exaustiva no grupo de transformacoes implementado e inclui todas as permutacoes superiores e inferiores.
* **Red Team:** O teste nao exclui transformacoes degeneradas com termos delta fora de `X_4`, nem uma derivacao independente por ortogonalidade. `PASSOU` no output significa que o teste de refutacao foi executado corretamente, nao que a hipotese original sobre Dixon sobreviveu.
* **Deve repetir?** Nao para `T1..T8`; repetir somente se uma nova transformacao comprovada ampliar o grupo.
* **Proximo passo:** Derivar `H_main=H_deg` pela definicao em coeficientes binomiais/Jacobi e auditar separadamente as reducoes degeneradas do Teorema 3.15 de Greene.
* **Transferencia possivel:** Para `c_6/W_3`, testar compatibilidade com os padroes de avaliacao antes de assumir que uma orbita nao degenerada alcanca um caso fechado.

## Anomalia Detectada

**Contexto:** auditoria da suposta aplicacao de Dixon finito ao sublema `U`.
**O que era esperado:** ao menos um representante da orbita deveria ter denominadores `C*bar(A),C*bar(B)`.
**O que foi observado:** nenhum dos 30 representantes possui essa forma, apesar da igualdade numerica exata com um `3F2` degenerado.
**Por que isso e estranho:** a colisao principal-degenerado e sistematica em 15 primos, mas nao e explicada pelas transformacoes nao degeneradas ja catalogadas.
**Possiveis explicacoes:**

1. Transformacao degenerada com termos delta do Teorema 3.15.
2. Identidade especial de ordem 4 obtida por ortogonalidade/Jacobi.
3. Transformacao adicional nao contida em `T1..T8`.

**Teste para distinguir:** expandir ambos os lados na definicao 3.10 e isolar explicitamente os caracteres triviais.
**Nivel:** Anomalia significativa para a prova, sem impacto na validacao numerica existente.

## Exploracao Proativa

**Resultado obtido:** a rota Dixon direta foi eliminada por incompatibilidade exata de parametros.

**3 perguntas que ninguem fez:**

1. A colisao principal-degenerado ocorre somente porque `rho^2=chi`, ou persiste para caracteres de ordem `2m`?
2. Os termos delta das reducoes degeneradas formam um operador de fronteira que classifica quais orbitas de `X_k` colapsam fora de `X_k`?
3. Em linguagem de representacoes, a passagem para parametro trivial corresponde a separar uma componente induzida/Eisenstein da componente cuspidal?

**Conexao inesperada mais promissora:** ampliar o grafo de orbitas com arestas degeneradas rotuladas pelos termos delta, em vez de tratar `X_k` como universo fechado.
**Por que pode ser real:** o representante fatoravel comprovado esta fora de `X_4`, e Greene 3.15 descreve precisamente correcoes quando parametros se tornam triviais ou coincidem.
**Teste minimo:** aplicar simbolicamente cada caso de Greene 3.15 aos 30 representantes e verificar se algum produz `(0,3,0;2,1)` com os fatores corretos.
**Custo estimado:** medio.

## Mapa de Adjacencias - atualizacao

| Area adjacente | Conexao potencial | Ja tentado? | Teste minimo |
| --- | --- | --- | --- |
| Hipergeometria finita degenerada | Arestas com termos delta entre `X_4` e parametros triviais | Parcial | Auditar Greene 3.15 caso a caso |
| Algebra de Jacobi/Gauss | Prova direta da colisao sem transformacao `3F2` | Parcial | Expandir Definition 3.10 e usar ortogonalidade |
| Teoria de representacoes | Separacao Eisenstein/cuspidal explicando o termo `+1` | Nao | Formular apenas depois da identidade exata |

**Adjacencia mais promissora:** hipergeometria finita degenerada.
**Por que nao foi explorada ainda:** o mapa de McCarthy-Springfield opera no conjunto nao degenerado `X_k`.
**O que seria necessario para testar:** transcricao auditada de Greene 3.15 e rastreamento dos fatores de normalizacao.

---

## [18 Jun 2026] - Orbitas do par misto M(A)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** O par misto `M(A)=gamma(A^{-1})gamma(chi A)` tem simetrias orbitais uteis, mas os valores orbitais de `V(A)=M(A)^3/A(-1)` nao sao determinados por invariantes rasos.
* **Predicao:** Devem valer `M(chi A^{-1})=M(A)`, `V(chi A^{-1})=V(A)` e `V(A^{-1})=conjugado(V(A))`; por outro lado, orbitas com mesmo tamanho, ordem de `A`, ordem de `A^2` ou classe quartica devem apresentar valores reais diferentes.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_orbitas_par_misto_MA.py`, agrupando os caracteres pelo grupo gerado por `A -> A^{-1}` e `A -> chi A^{-1}` e medindo spreads por invariantes simples.
* **Arquivos:** `validacoes/validacao_orbitas_par_misto_MA.py`; `resultados/validacao_orbitas_par_misto_MA.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97`. As simetrias passaram com erro numerico pequeno; os spreads por tamanho/ordem/classe ficaram grandes em geral, chegando a cerca de `7.865`.
* **Status:** Promissor R1 com red team; nao e prova final.
* **Motivo:** A realidade orbital de `V(A)` esta controlada, mas uma formula simples por invariantes basicos foi refutada.
* **Red Team:** Refutadas formulas que dependem apenas de tamanho da orbita, ordem de `A`, ordem de `A^2` ou classe quartica isolada.
* **Deve repetir?** Sim, se surgir formula candidata para soma orbital, ou se forem adicionados invariantes mais finos.
* **Proximo passo:** Testar identidades diretamente para a soma orbital de `V(A)=M(A)^3/A(-1)`, possivelmente comparando com valores de Jacobi quarticos ou com uma parametrizacao por representante.
* **Transferencia possivel:** Para `c_6/W_3`, medir primeiro os spreads intra-invariante antes de tentar comprimir orbitas por classes simples.

## ExploraÃ§Ã£o Proativa

**Resultado obtido:** `M(A)` e `V(A)` tem simetria orbital forte, mas os valores orbitais nao colapsam por invariantes basicos.

**3 perguntas que ninguem fez:**

1. A soma orbital de `V(A)` pode ser escrita como traco de uma matriz `2x2` unitaria associada ao par `{A, A^{-1}}`?
2. O representante correto da orbita nao e a ordem de `A`, mas o par de fases `(gamma(A), gamma(chi A))` modulo conjugacao?
3. A variacao orbital que sobra e equivalente a um simbolo de Jacobi quartico oculto, nao capturado por `ord(A)` nem por classe quartica isolada?

**Conexao inesperada mais promissora:** parametrizar a orbita por pares de fases conjugadas, como em um traco unitario, em vez de por invariantes discretos do caractere.
**Por que pode ser real, nao apenas analogia vaga:** a validacao mostra que a conjugacao fecha a orbita e torna a soma real, mas os invariantes discretos nao explicam o valor; isso aponta para um invariante de fase.
**Teste minimo para verificar:** gerar tabela por orbita contendo `Re(V_orb)`, `arg(gamma(A))`, `arg(gamma(chi A))` e testar se uma combinacao linear/trigonometrica simples explica o valor.
**Custo estimado:** baixo.

---

## [18 Jun 2026] - Parametrizacao trigonometrica da soma orbital de V(A)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A soma orbital de `V(A)=M(A)^3/A(-1)` e exatamente `|Orb(A)| cos(3 arg M(A)-arg A(-1))`, mas essa parametrizacao ainda depende da fase mista `arg M(A)`.
* **Predicao:** A formula trigonometrica deve coincidir com a soma orbital direta para todos os representantes; controles usando apenas `arg gamma(A^{-1})` ou apenas `arg gamma(chi A)` devem falhar.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_parametrizacao_trig_orbital_VA.py`, comparando a soma orbital direta com a formula de cosseno e com dois controles negativos por fases isoladas.
* **Arquivos:** `validacoes/validacao_parametrizacao_trig_orbital_VA.py`; `resultados/validacao_parametrizacao_trig_orbital_VA.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97`; erro trigonometrico maximo da ordem de `3.57e-13`; controles com fases isoladas falharam com erros grandes.
* **Status:** Promissor R1; nao e prova final.
* **Motivo:** A soma orbital agora tem uma forma de traco trigonometrico exata, mas o termo dificil continua sendo a fase mista `arg M(A)`.
* **Red Team:** Refutada a tentativa de substituir `arg M(A)` por uma fase isolada de `gamma(A^{-1})` ou `gamma(chi A)`.
* **Deve repetir?** Sim, se houver proposta de avaliacao fechada ou parametrizacao independente de `arg M(A)`.
* **Proximo passo:** Buscar avaliacao ou parametrizacao independente de `arg M(A)`, possivelmente via soma hipergeometrica finita ou normalizacao quartica conhecida.
* **Transferencia possivel:** Em `c_6/W_3`, reduzir orbitas complexas a tracos trigonomÃ©tricos antes de procurar formulas fechadas.

## ExploraÃ§Ã£o Proativa

**Resultado obtido:** `S_orb(A)=|Orb(A)| cos(3 arg M(A)-arg A(-1))`.

**3 perguntas que ninguem fez:**

1. `arg M(A)` pode ser obtido por uma soma de Jacobi quartica normalizada depois de mudar `A` para `A^2`?
2. O fator `3 arg M(A)` indica uma simetria cubica ligada a `3F2`, conectando este bloco a `W_3`?
3. A distribuicao dos `arg M(A)` por orbitas segue uma lei de Sato-Tate discreta, e o valor `2u` aparece como terceiro momento dessa distribuicao?

**Conexao inesperada mais promissora:** investigar `3 arg M(A)` como momento cubico de fase, nao como fase individual a ser fechada termo a termo.
**Por que pode ser real, nao apenas analogia vaga:** o cubo aparece estruturalmente em `V(A)` e a soma final de `J` exige cancelamento global; momentos de fase sao um alvo mais natural que valores individuais.
**Teste minimo para verificar:** computar `sum_orbit cos(3 arg M(A)-arg A(-1))` e comparar sua decomposicao com `2u/gamma(chi)` por classes de orbitas.
**Custo estimado:** baixo.

---

## [18 Jun 2026] - Momento cubico global de V(A)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A identidade `J=2u` pode ser reescrita como a soma de dois termos excepcionais mais um momento cubico global das fases mistas `V(A)=M(A)^3/A(-1)`.
* **Predicao:** Deve valer `J=T(1)+T(chi)+p^(3/2)/(p-1)gamma(chi)sum_{A != 1,chi}V(A)`; os termos excepcionais devem somar `-2/(p-1)`, logo a parte generica deve ser `2u+2/(p-1)`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_momento_cubico_global_VA.py`, comparando a soma direta em `A`, a soma generica por `V(A)`, os termos excepcionais e o valor inteiro `2u`.
* **Arquivos:** `validacoes/validacao_momento_cubico_global_VA.py`; `resultados/validacao_momento_cubico_global_VA.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113`. A parte excepcional passou como `-2/(p-1)` e a parte generica como `2u+2/(p-1)`.
* **Status:** Promissor R1; nao e prova final.
* **Motivo:** O alvo formal ficou mais concentrado: provar a avaliacao global de `sum V(A)` ou derivar os termos excepcionais e a identidade de momento.
* **Red Team:** A validacao ainda usa somas complexas numericas; nao promove para R3 sem derivacao formal por ortogonalidade/Jacobi/Gauss.
* **Deve repetir?** Sim, apos qualquer derivacao simbolica para `sum V(A)` ou para `T(1)+T(chi)`.
* **Proximo passo:** Derivar formalmente `T(1)+T(chi)=-2/(p-1)` como sublema pequeno, ou buscar avaliacao fechada para `sum_{A != 1,chi}V(A)`.
* **Transferencia possivel:** Em `c_6/W_3`, separar termos excepcionais antes de interpretar o momento global generico.

## ExploraÃ§Ã£o Proativa

**Resultado obtido:** a parte generica da soma e exatamente `2u+2/(p-1)` depois de retirar os excepcionais `-2/(p-1)`.

**3 perguntas que ninguem fez:**

1. O termo `2/(p-1)` e apenas borda de caracteres triviais, ou e a sombra de uma compactificacao natural da soma em caracteres?
2. A avaliacao global de `sum V(A)` pode ser provada por uma unica ortogonalidade multiplicativa apos expandir `M(A)^3` em tres variaveis?
3. O mesmo mecanismo excepcional `-2/(p-1)` aparece nas quatro orbitas corretivas lineares `-2-2u`?

**Conexao inesperada mais promissora:** expandir `sum_A M(A)^3/A(-1)` antes de tentar avaliar fases; isso pode transformar o momento cubico em uma contagem de solucoes com ortogonalidade multiplicativa.
**Por que pode ser real, nao apenas analogia vaga:** `M(A)` e produto de duas Gauss sums normalizadas; elevar ao cubo gera seis somas e a soma em `A` deve impor uma restricao multiplicativa exata.
**Teste minimo para verificar:** criar uma validacao que expande `sum_A M(A)^3/A(-1)` em variaveis de campo e compara a restricao de ortogonalidade resultante com `2u+2/(p-1)`.
**Custo estimado:** medio.

---

## [18 Jun 2026] - Sublema dos termos excepcionais T(1) e T(chi)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** Os termos excepcionais da soma unidimensional satisfazem individualmente `T(1)=T(chi)=-1/(p-1)`, por identidades padrao `G(1)=-1`, `J(chi,chi)=-1` e `J(1,chi)=-1`.
* **Predicao:** Para `p == 1 mod 4`, os fatores `G(1)`, `J(chi,chi)`, `J(1,chi)` e `chi(-1)` devem produzir `T(1)+T(chi)=-2/(p-1)` sem depender da soma generica.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_sublema_excepcionais_T1_Tchi.py`, auditando cada fator e os termos `T(1)`, `T(chi)` separadamente.
* **Arquivos:** `validacoes/validacao_sublema_excepcionais_T1_Tchi.py`; `resultados/validacao_sublema_excepcionais_T1_Tchi.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`; `T(1)=T(chi)=-1/(p-1)` dentro do erro numerico.
* **Status:** Promissor R1; sublema com derivacao curta, mas ainda dentro da nota beta.
* **Motivo:** A parte excepcional deixou de ser um padrao observado no momento global e virou um sublema isolado por fatores padrao.
* **Red Team:** O teste separou os fatores para evitar que `-2/(p-1)` fosse apenas cancelamento numerico da soma global.
* **Deve repetir?** Sim, se a normalizacao de caracteres/Gauss/Jacobi for alterada.
* **Proximo passo:** Atacar a parte generica `sum_{A != 1,chi} V(A)`, possivelmente expandindo `M(A)^3/A(-1)` e usando ortogonalidade multiplicativa.
* **Transferencia possivel:** Em `c_6/W_3`, isolar termos triviais/quadraticos antes de analisar momentos globais.

---

## [18 Jun 2026] - Expansao ortogonal de sum_A V(A)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A parte generica pode ser atacada expandindo `sum_A V(A)` antes de tentar avaliar fases individuais; a soma em `A` deve impor a restricao multiplicativa `x1x2x3=-y1y2y3`.
* **Predicao:** A expansao por ortogonalidade deve coincidir com a soma direta sobre caracteres; removendo `A=1,chi`, a parte generica escalada deve ser `2u+2/(p-1)`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_expansao_ortogonal_sumVA.py`, construindo as somas de triplas por produto e comparando com `sum_A V(A)` e com a parte generica esperada.
* **Arquivos:** `validacoes/validacao_expansao_ortogonal_sumVA.py`; `resultados/validacao_expansao_ortogonal_sumVA.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73`. A expansao ortogonal reproduziu `sum_A V(A)` e a parte generica `2u+2/(p-1)`.
* **Status:** Promissor R1; nao e prova final.
* **Motivo:** A dependencia de fases individuais foi removida e substituida por uma soma restrita explicita em seis variaveis.
* **Red Team:** A validacao ainda calcula a soma restrita; nao fornece forma fechada nem prova simbolica da avaliacao final.
* **Deve repetir?** Sim, apos qualquer mudanca na normalizacao de `M(A)`, `V(A)` ou `psi`.
* **Proximo passo:** Reduzir a restricao `x1x2x3=-y1y2y3` por mudanca de variaveis para uma soma de Legendre/Jacobi menor.
* **Transferencia possivel:** Em `c_6/W_3`, expandir momentos de fases antes de procurar suporte esparso pode transformar cancelamento global em restricoes multiplicativas exatas.

## ExploraÃ§Ã£o Proativa

**Resultado obtido:** `sum_A V(A)` virou uma soma com restricao `prod x = -prod y`.

**3 perguntas que ninguem fez:**

1. A mudanca `yi = -xi ti` reduz a restricao para `t1t2t3=1` e revela uma soma de Kloosterman/Legendre de dimensao menor?
2. A soma restrita e uma contagem de pontos de uma variedade torica cuja traca de Frobenius e exatamente `2u`?
3. O sinal `-` na restricao de produto e a origem estrutural dos termos `-2/(p-1)` excepcionais?

**Conexao inesperada mais promissora:** interpretar a soma restrita como soma torica com produto fixo.
**Por que pode ser real, nao apenas analogia vaga:** a restricao multiplicativa saiu diretamente da ortogonalidade de caracteres, nao de ajuste numerico.
**Teste minimo para verificar:** reparametrizar por `y_i=-x_i t_i` com `t1t2t3=1` e verificar se a soma reduzida coincide com a expansao ortogonal.
**Custo estimado:** baixo.

---

## [18 Jun 2026] - Reducao torica de sum_A V(A)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1
* **Hipotese:** A soma restrita da expansao ortogonal de `sum_A V(A)` pode ser reduzida por `y_i=-x_i t_i` para uma soma torica dupla com `t1t2t3=1`.
* **Predicao:** Para `p == 1 mod 4`, deve valer
  `sum_A V(A)=(p-1)G(chi)^3/p^3 * sum_{t1t2t3=1, t_i!=1} chi((1-t1)(1-t2)(1-t3))`, e a parte generica escalada deve continuar igual a `2u+2/(p-1)`.
* **Implementacao/Teste:** Executado `validacoes/validacao_reducao_torica_sumVA.py`, comparando a soma direta em caracteres, a soma torica dupla e a parte generica esperada.
* **Arquivos:** `validacoes/validacao_reducao_torica_sumVA.py`; `resultados/validacao_reducao_torica_sumVA.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137`.
* **Status:** Promissor R1; nao e prova final.
* **Motivo:** A reducao troca seis variaveis com restricao de produto por uma soma dupla de Legendre `Q(p)`, mantendo a normalizacao da parte generica.
* **Red Team:** A validacao ainda nao avalia `Q(p)` em forma fechada; ela apenas confirma que a mudanca de variaveis e o colapso das somas em `x_i` preservam o valor.
* **Deve repetir?** Sim, se a normalizacao de `psi`, `G(chi)` ou `V(A)` mudar.
* **Proximo passo:** Relacionar `Q(p)` a uma soma de Legendre/Jacobi ou a uma curva de menor dimensao, usando `t3=(t1t2)^-1`.
* **Transferencia possivel:** Em `c_6/W_3`, procurar parametrizacoes toricas antes de tentar avaliar orbitas hipergeometricas maiores.

## Exploracao Proativa

**Resultado obtido:** a parte generica foi reduzida a uma soma torica dupla `Q(p)`.

**3 perguntas que ninguem fez:**

1. `Q(p)` e a traca de Frobenius de uma curva eliptica explicitamente isomorfa a uma curva de Legendre com parametro fixo?
2. O corte `t_i != 1` explica exatamente os termos excepcionais `-2/(p-1)` como pontos removidos de uma compactificacao torica?
3. A transformacao `s=(1-t1)(1-t2)(1-(t1t2)^-1)` tem fibras com cardinalidade expressa por uma soma quadratica simples?

**Conexao inesperada mais promissora:** tratar `Q(p)` como soma de Legendre de uma familia de fibras em uma superficie torica.
**Por que pode ser real, nao apenas analogia vaga:** a restricao `t1t2t3=1` e o produto `prod(1-t_i)` surgem diretamente da ortogonalidade e de somas de Gauss, nao de ajuste numerico.
**Teste minimo para verificar:** eliminar `t2` ou calcular as fibras de `s` e testar se `Q(p)` vira uma soma unidimensional `sum_s chi(s)N_s`.
**Custo estimado:** baixo.

---

## [18 Jun 2026] - Identificacao de Q(p) por fibras de Legendre

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2-beta
* **Hipotese:** A soma torica `Q(p)` e igual a uma soma afim de Legendre em duas variaveis e, por fibras, retorna ao momento linear torcido `J(p)`.
* **Predicao:** Deve valer `Q(p)=sum_{a,b} chi(a(1-a)b(1-b)(ab-1))=-sum_v chi(v(v-1))a_v=2u`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_Qp_superficie_legendre.py`, comparando `Q_tor`, `Q_aff`, `Q_fib`, `Q_trace` e `2u`.
* **Arquivos:** `validacoes/validacao_Qp_superficie_legendre.py`; `resultados/validacao_Qp_superficie_legendre.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.
* **Status:** Promissor; a cadeia tem derivacao formal curta, mas ainda precisa revisao de prova antes de promocao.
* **Motivo:** A soma torica deixou de ser um alvo novo isolado: ela e uma reparametrizacao do mesmo momento de Legendre `J(p)`.
* **Red Team:** A validacao checa quatro representacoes independentes; risco restante esta em sinal, normalizacao de `a_v` e tratamento de `a=0,1`.
* **Deve repetir?** Sim, apos redigir a prova formal ou alterar a definicao de `a_v`.
* **Proximo passo:** Revisar a cadeia completa `sum_A V(A) -> Q(p) -> J(p) -> 2u` como prova beta sem lacunas de dominio.
* **Transferencia possivel:** Para `c_6/W_3`, testar se somas toricas aparentemente novas sao apenas reparametrizacoes de momentos verticais ja conhecidos antes de invocar modularidade mais pesada.

## Exploracao Proativa

**Resultado obtido:** `Q(p)` foi identificado com `J(p)=2u`.

**3 perguntas que ninguem fez:**

1. A cadeia `sum_A V(A) -> Q(p) -> J(p)` e uma transformada involutiva que explica por que a prova voltou ao ponto inicial?
2. Em `c_6/W_3`, uma expansao ortogonal analoga retorna a um momento conhecido ou produz uma variedade genuinamente nova?
3. A compactificacao torica dos zeros removidos codifica exatamente os termos excepcionais `T(1),T(chi)`, sugerindo um principio geral para separar borda e interior?

**Conexao inesperada mais promissora:** usar o retorno `Q(p)=J(p)` como diagnostico: se uma reducao de `c_6` nao retornar a um momento conhecido, ela pode estar isolando o primeiro objeto novo.
**Por que pode ser real, nao apenas analogia vaga:** aqui a equivalencia veio por mudanca de variaveis e identificacao de fibras, nao por match numerico.
**Teste minimo para verificar:** repetir a estrategia de expansao ortogonal em um bloco corretivo diferente e checar se a soma torica resultante volta a um momento de Legendre conhecido.
**Custo estimado:** medio.

---

## [18 Jun 2026] - Red team formal da cadeia sum_A V(A) -> Q(p) -> J(p)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2-beta
* **Hipotese:** O trecho novo da cadeia `sum_A V(A) -> Q(p) -> J(p)` nao contem erro de sinal, dominio ou termos excepcionais.
* **Predicao:** A revisao deve explicar a origem do sinal `-`, justificar a extensao de `Q(p)` para `F_p^2` por zeros do polinomio e separar o que foi provado por reparametrizacao do que ainda depende da identidade externa `J(p)=2u`.
* **Implementacao/Teste:** Criado `red_team/red_team_cadeia_sumV_Qp_J.md`, auditando quatro etapas: expansao ortogonal, mudanca torica, extensao afim e identificacao das fibras de Legendre.
* **Arquivos:** `red_team/red_team_cadeia_sumV_Qp_J.md`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** A cadeia `sum_A V(A) -> Q(p) -> J(p)` passou no red team. O red team tambem registrou que `Q(p)` nao e um objeto novo independente; e uma reparametrizacao de `J(p)`.
* **Status:** Manter beta; nao promover a R3.
* **Motivo:** A etapa nova ficou formalmente coerente, mas a promocao ainda depende de uma prova limpa de `J(p)=2u` via Jacobi/Jacobsthal e normalizacao historica de sinal.
* **Red Team:** Risco residual concentrado em `J(p)=2u`, nao no trecho `Q(p)->J(p)`.
* **Deve repetir?** Sim, se a definicao de `a_v`, `psi`, `G(chi)` ou `V(A)` mudar.
* **Proximo passo:** Conferir a normalizacao classica de `J(rho,rho)=A+Bi` em Parnami/Katre-Rajwade e redigir a prova formal independente de `J(p)=2u`.
* **Transferencia possivel:** Para `c_6/W_3`, usar este red team como filtro: distinguir somas toricas que sao reparametrizacoes de momentos conhecidos de somas realmente novas.

## Exploracao Proativa

**Resultado obtido:** a cadeia nova passou no red team, mas revelou que `Q(p)` e uma reparametrizacao de `J(p)`.

**3 perguntas que ninguem fez:**

1. A volta `sum_A V(A)->Q(p)->J(p)` indica uma dualidade de Fourier-multiplicativa que pode ser formulada como operador quase-involutivo?
2. Em `c_6/W_3`, qual seria o teste automatico para detectar que uma soma torica retornou a um momento vertical ja conhecido?
3. Os termos excepcionais `T(1),T(chi)` correspondem exatamente a componentes de borda da compactificacao torica removida?

**Conexao inesperada mais promissora:** transformar a cadeia fechada em criterio diagnostico para futuros blocos de `c_6`: retorno a momento conhecido significa "nao modular novo"; nao-retorno pode apontar para `W_3`.
**Por que pode ser real, nao apenas analogia vaga:** a equivalencia aqui foi estabelecida por igualdades de caracteres e fibras de Legendre, nao por proximidade numerica.
**Teste minimo para verificar:** aplicar a mesma expansao/reducao a uma das somas lineares `-2-2u` e checar se ela retorna a uma soma de Jacobsthal de ordem 4.
**Custo estimado:** medio.

---

## [19 Jun 2026] - Normalizacao quartica de J(rho,rho)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2-beta
* **Hipotese:** A soma de Jacobi quartica `J(rho,rho)` obedece a normalizacao classica `A+Bi`, com `A^2+B^2=p` e `A == -1 mod 4`; isso fixa `Re(J(rho,rho)^2)=u`.
* **Predicao:** Para `p=a^2+b^2`, `a` impar positivo e `b` par positivo, a validacao deve encontrar `|A|=a`, `|B|=b`, `A == -1 mod 4` e `A^2-B^2=u`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_normalizacao_jacobi_quartica_A_mod4.py`, calculando `J(rho,rho)` por caracteres quarticos exatos e comparando com a representacao `p=a^2+b^2`.
* **Arquivos:** `validacoes/validacao_normalizacao_jacobi_quartica_A_mod4.py`; `resultados/validacao_normalizacao_jacobi_quartica_A_mod4.txt`; `teorias/prova_beta_j_2u.md`; `referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193, 197, 229, 233, 241`.
* **Status:** Promissor; normalizacao interna auditada, mas precedencia textual ainda parcial.
* **Motivo:** A ambiguidade de sinal que afeta `A` foi resolvida pela regra `A == -1 mod 4`; o sinal de `B` depende da escolha de `rho` e nao altera `Re(J(rho,rho)^2)`.
* **Red Team:** A validacao nao substitui OCR/transcricao completa de Katre-Rajwade/Parnami; ela apenas confirma que a normalizacao computacional do lab e compatÃ­vel com a regra classica esperada.
* **Deve repetir?** Sim, se a escolha do caracter quartico ou da raiz primitiva for alterada.
* **Proximo passo:** Redigir a prova formal beta de `J(p)=2u` a partir de `J=2Re(J(rho,rho)^2)` e da normalizacao `A == -1 mod 4`.
* **Transferencia possivel:** Para outras somas quarticas corretivas, sempre separar o sinal de `A` fixado por congruencia do sinal de `B` dependente do caracter.

## Exploracao Proativa

**Resultado obtido:** `J(rho,rho)=A+Bi` foi normalizado por `A == -1 mod 4`, e `Re(J(rho,rho)^2)=u`.

**3 perguntas que ninguem fez:**

1. As somas lineares `-2-2u` das outras orbitas corretivas tambem dependem apenas de `A^2-B^2`, ou exigem o sinal de `B`?
2. A falha dos caminhos locais para `J=S4+conj(S4)` pode ser explicada por perda do sinal de `B` antes da soma global?
3. Em `c_6/W_3`, o primeiro termo genuinamente novo deve envolver `AB` ou outro invariante sensivel ao sinal de `B`, em vez de apenas `A^2-B^2`?

**Conexao inesperada mais promissora:** usar a sensibilidade ao sinal de `B` como detector de novidade: termos que dependem apenas de `A^2-B^2` provavelmente continuam ciclotomicos de ordem 4; termos que exigem `AB` podem apontar para estrutura mais rica.
**Por que pode ser real, nao apenas analogia vaga:** a auditoria mostra que `J=2u` usa apenas a parte real do quadrado de uma soma quartica, eliminando a ambiguidade de `B`.
**Teste minimo para verificar:** decompor as somas lineares `-2-2u` em termos de `A^2-B^2`, `A`, `B` e `AB` para ver se algum sinal de `B` sobrevive.
**Custo estimado:** medio.

---

## [19 Jun 2026] - Prova formal beta de J(p)=2u

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2-beta
* **Hipotese:** Com a ponte global `J(p)=2Re(J(rho,rho)^2)` e a normalizacao quartica `J(rho,rho)=A+Bi`, `A == -1 mod 4`, a identidade auxiliar fecha como `J(p)=2u`.
* **Predicao:** A prova deve separar o lema ainda pendente (`J=2Re(...)`) da parte ja formal (`Re((A+Bi)^2)=A^2-B^2=u`).
* **Implementacao/Teste:** Criado `teorias/prova_formal_beta_j_2u_v1.md`, organizando definicoes, lemas, proposicao beta, demonstracao condicional, red team e limitacoes.
* **Arquivos:** `teorias/prova_formal_beta_j_2u_v1.md`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Prova beta escrita. Ela fecha a avaliacao de `2Re(J(rho,rho)^2)=2u`, mas mantem o lema global `J=2Re(J(rho,rho)^2)` como pendencia formal.
* **Status:** Promissor R2-beta; nao promover R3.
* **Motivo:** A parte de normalizacao esta formalizada; a ponte global ainda depende de demonstracao simbolica apesar das validacoes.
* **Red Team:** Conclusao forte demais foi bloqueada; documento declara explicitamente "Nao promover para R3".
* **Deve repetir?** Sim, apos prova simbolica do lema global ou transcricao primaria completa.
* **Proximo passo:** Provar simbolicamente o lema global por expansao quartica ou rota Fourier-Gauss.
* **Transferencia possivel:** Usar o mesmo formato para as somas lineares `-2-2u`: separar lema estrutural, normalizacao classica e red team.

## Exploracao Proativa

**Resultado obtido:** a prova beta mostra que a unica lacuna real para `J=2u` e o lema global `J=2Re(Jrho^2)`.

**3 perguntas que ninguem fez:**

1. O erro local refutado por fibras/diagonais e uma coboundary cuja soma global zera por ortogonalidade quartica?
2. A rota Fourier-Gauss ja contem uma identidade de Parseval multiplicativa que transforma o fator `x-y` em `S4+conj(S4)`?
3. Em `c_6/W_3`, qual sera o analogo do "lema global" que separa termo classico de termo modular?

**Conexao inesperada mais promissora:** tratar a ponte global como problema de cancelamento de erro local, nao como avaliacao de cada fibra.
**Por que pode ser real:** red teams mostraram que os erros por fibra/diagonal somam zero apesar de falharem localmente.
**Teste minimo:** construir script que compute a matriz de erro local e tente expressa-la como divergencia/coboundary sob simetrias simples.
**Custo estimado:** medio.

---

## [19 Jun 2026] - Sublema Selberg/Dixon para a ponte global de J

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2-beta
* **Hipotese:** A ponte global `J(p)=2Re(J(rho,rho)^2)` e o caso degenerado `A=B=C=chi` de uma avaliacao finita tipo Selberg/Dixon:
  `S(chi,chi,chi)=J(rho,rho)^2+J(rho^-1,rho^-1)^2`.
* **Predicao:** A soma dupla direta `sum chi(x(1-x)y(1-y)(x-y))` deve coincidir exatamente com a soma dos dois quadrados conjugados de Jacobi, com parte imaginaria zero e valor `2u`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_sublema_selberg_dixon_j.py`, usando inteiros gaussianos exatos para `J(rho,rho)` e comparando contra a soma direta.
* **Arquivos:** `teorias/prova_beta_lema_global_selberg_dixon_j_v1.md`; `validacoes/validacao_sublema_selberg_dixon_j.py`; `resultados/validacao_sublema_selberg_dixon_j.txt`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.
* **Status:** Promissor R2-beta; manter em `REVIEW`, nao promover R3.
* **Motivo:** A forma exata do sublema foi isolada e validada, mas ainda falta uma prova simbolica completa ou referencia primaria para a avaliacao Selberg/Dixon/Jacobsthal.
* **Red Team:** A busca rapida por produto unico de Jacobi sums quarticas falhou; a forma correta e soma de dois quadrados conjugados. A classificacao "Selberg/Dixon" ainda e estrutural, nao uma citacao verificada.
* **Deve repetir?** Sim, apos obter referencia primaria ou derivacao local.
* **Proximo passo:** Buscar ou demonstrar a avaliacao finita `S(chi,chi,chi)=J(rho,rho)^2+J(rho^-1,rho^-1)^2`.
* **Transferencia possivel:** Para `c_6/W_3`, procurar se somas com fatores de Vandermonde em mais variaveis caem em Selberg finito antes de atribuir modularidade genuina.

## Exploracao Proativa

**Resultado obtido:** a lacuna global foi reduzida a uma avaliacao finita especifica, nao mais a uma ponte ampla mal localizada.

**3 perguntas que ninguem fez:**

1. O termo `W_3` de `c_6` e o primeiro caso em que a avaliacao Selberg finita deixa de colapsar para dois caracteres quarticos?
2. A degeneracao `A=B=C=chi` pode ser vista como limite singular de uma identidade de Dixon finita com termos excepcionais controlaveis?
3. Existe uma assinatura computacional simples que distingue "colapso Selberg" de "termo modular novo" olhando apenas para o suporte em caracteres?

**Conexao inesperada mais promissora:** tratar `J=2u` como o caso `n=2` de uma hierarquia Selberg; `c_6/W_3` pode corresponder ao primeiro caso nao-colapsado.
**Por que pode ser real:** o fator `x-y` e exatamente o Vandermonde de uma integral de Selberg em duas variaveis, nao uma semelhanca superficial.
**Teste minimo:** escrever a soma corretiva de `c_6` no formato beta/Vandermonde e verificar se a expansao em caracteres tem suporte colapsado ou distribuido.
**Custo estimado:** medio.

---

## [19 Jun 2026] - Red team Selberg total versus locus split

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2-beta
* **Hipotese:** A teoria de Selberg sums finitas de Evans/Patterson poderia provar diretamente o lema global `J=2Re(J(rho,rho)^2)`.
* **Predicao:** Se a Selberg sum total em quadraticos monicos fosse a prova direta, entao `Se_full=sum_c mu(c)chi(c(0)c(1))rho(D(c))` deveria coincidir com `J_ordered=sum_{x,y}chi(x(1-x)y(1-y)(x-y))`.
* **Implementacao/Teste:** Criado `validacoes/red_team_selberg_split_vs_full.py`, comparando `J_ordered`, a Selberg total sobre quadraticos monicos e a contribuicao split nao ordenada dobrada.
* **Arquivos:** `referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md`; `validacoes/red_team_selberg_split_vs_full.py`; `resultados/red_team_selberg_split_vs_full.txt`; `teorias/prova_beta_lema_global_selberg_dixon_j_v1.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: FALHOU_COMO_PROVA_DIRETA`. Para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73`, `Se_full != J_ordered`, mas `2Se_split_unordered = J_ordered`.
* **Status:** Promissor como precedencia estrutural; refutado como prova direta.
* **Motivo:** A literatura de Selberg sums atua sobre todos os polinomios monicos de grau fixo; o lema do lab esta restrito ao locus split, isto e, pares de raizes em `F_p`.
* **Red Team:** A parte imaginaria de `Se_full` aparece nos testes, enquanto `J_ordered` e real. A prova precisa separar ou controlar a contribuicao irredutivel.
* **Deve repetir?** Sim, se a definicao da Selberg sum externa escolhida mudar.
* **Proximo passo:** Provar a versao split-Selberg `2Se_split_unordered=J(rho,rho)^2+J(rho^-1,rho^-1)^2`, ou encontrar referencia especifica para locus split.
* **Transferencia possivel:** Em `c_6/W_3`, qualquer uso de Selberg finito deve distinguir soma total em polinomios de soma restrita a configuracoes split antes de interpretar modularidade.

## Exploracao Proativa

**Resultado obtido:** a analogia Selberg foi refinada: ela aponta a estrutura correta, mas nao entrega a prova sem uma decomposicao split/irredutivel.

**3 perguntas que ninguem fez:**

1. A parte irredutivel de `Se_full` e exatamente a parte imaginaria conjugada que falta para selecionar um dos dois quadrados de Jacobi?
2. Existe uma projecao por trace/norm de `F_{p^2}` que transforma o locus irredutivel em `Phi_2(a;p^2)`, conectando a validacao anterior `J` vs `Phi_2`?
3. Para `c_6/W_3`, o termo modular novo pode nascer justamente da impossibilidade de eliminar a parte irredutivel em grau 3?

**Conexao inesperada mais promissora:** usar a decomposicao split versus irredutivel como ponte entre a validacao `Phi_2` em `F_{p^2}` e a forma Selberg.
**Por que pode ser real:** o red team mostrou numericamente que `Se_full` carrega uma componente imaginaria sistematica, enquanto o split dobrado isola exatamente `J`.
**Teste minimo:** calcular explicitamente `Se_irred=Se_full-Se_split` e comparar com `J(rho,rho)^2` ou `Phi_2` para detectar uma identidade conjugada.
**Custo estimado:** baixo.

---

## [19 Jun 2026] - Decomposicao split/irredutivel da Selberg quadratica

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2-beta
* **Hipotese:** A objecao do red team Selberg total/locus split pode ser resolvida separando `Se_full=Se_split+Se_irred`, onde `Se_split=Re(J(rho,rho)^2)` e `Se_irred` e puramente imaginaria.
* **Predicao:** Para `p == 1 mod 4`, deve valer `Se_full=conjugado(Jrho^2)`, `Se_split=(Re(Jrho^2),0)`, `Se_irred` com parte real zero e `J_ordered=2Se_split`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_decomposicao_split_irred_selberg_j.py`, usando inteiros gaussianos exatos para comparar `Jrho^2`, Selberg total, split, irredutivel e `J_ordered`.
* **Arquivos:** `teorias/prova_beta_split_selberg_j_v1.md`; `validacoes/validacao_decomposicao_split_irred_selberg_j.py`; `resultados/validacao_decomposicao_split_irred_selberg_j.txt`; `referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.
* **Status:** Promissor R2-beta; manter em `REVIEW`, nao promover R3.
* **Motivo:** A passagem Selberg total -> locus split -> `J=2Re(Jrho^2)` ficou formalizada condicionalmente. A lacuna restante e apenas a avaliacao total `Se_full=conjugado(Jrho^2)`.
* **Red Team:** A decomposicao irredutivel e formalmente plausivel porque discriminantes irredutiveis sao nao quadrados e `rho(D)^2=-1`; ainda falta conferir a normalizacao da Selberg total contra uma fonte primaria.
* **Deve repetir?** Sim, se a convencao de `rho`, `D(c)`, `mu(c)` ou `c(1)` mudar.
* **Proximo passo:** Buscar ou provar `sum_c mu(c)chi(c(0)c(1))rho(D(c))=conjugado(J(rho,rho)^2)`.
* **Transferencia possivel:** Para `c_6/W_3`, aplicar a mesma separacao total/split/irredutivel em somas de grau maior antes de classificar um termo como modular novo.

## Exploracao Proativa

**Resultado obtido:** a ponte global foi reduzida a uma unica avaliacao Selberg total com normalizacao explicita.

**3 perguntas que ninguem fez:**

1. A avaliacao total `Se_full=conj(Jrho^2)` pode ser provada diretamente por fatoracao do discriminante em `F_{p^2}`?
2. A parte irredutivel pura imaginaria e uma sombra de `Phi_2` em `F_{p^2}`, explicando a validacao anterior `J` versus `Phi_2`?
3. Em grau 3, a parte irredutivel deixa de ser puramente imaginaria e vira exatamente o tipo de termo que aparece como `W_3`?

**Conexao inesperada mais promissora:** usar `F_{p^2}` para converter quadraticos irredutiveis em pares conjugados e recuperar a avaliacao total por uma soma de Jacobi ordinaria.
**Por que pode ser real:** quadraticos irredutiveis de grau 2 sao exatamente pares conjugados em `F_{p^2}`, e a frente ja tem uma validacao `J` vs `Phi_2(a;p^2)`.
**Teste minimo:** parametrizar `Se_irred` por elementos de `F_{p^2}\setminus F_p` e comparar com a soma `Phi_2` validada.
**Custo estimado:** medio.

---

## [19 Jun 2026] - Reducao A,B da Selberg total

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2-beta
* **Hipotese:** A Selberg total pode ser reduzida a uma soma bidimensional sem `mu(c)`: `sum_AB chi(AB)rho^-1((B-A-1)^2-4A)`.
* **Predicao:** A forma `s,t` da Selberg total, a forma reduzida `A,B` e `J(rho^-1,rho^-1)^2` devem coincidir exatamente.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_reducao_total_selberg_por_ab.py`; tambem foi testada e refutada uma tentativa de separacao por fibra em `A`.
* **Arquivos:** `teorias/prova_beta_avaliacao_total_selberg_j_v1.md`; `validacoes/validacao_reducao_total_selberg_por_ab.py`; `resultados/validacao_reducao_total_selberg_por_ab.txt`; `teorias/prova_beta_split_selberg_j_v1.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113`.
* **Status:** Promissor R2-beta; manter em `REVIEW`, nao promover R3.
* **Motivo:** A remocao de `mu(c)` e a mudanca `(s,t)->(A,B)` sao formais; a igualdade da soma `A,B` com o quadrado de Jacobi foi validada, mas ainda precisa prova simbolica.
* **Red Team:** A prova por fibra em `A` falhou para `p=13,17,29`; nao repetir como caminho principal.
* **Deve repetir?** Sim, se a convencao de `rho`, `mu(c)` ou `D(c)` mudar.
* **Proximo passo:** Provar `sum_AB chi(AB)rho^-1((B-A-1)^2-4A)=J(rho^-1,rho^-1)^2` por transformacao de Jacobi, `F_{p^2}` ou referencia de Selberg/Dixon.
* **Transferencia possivel:** A tecnica `mu(D)rho(D)=rho^-1(D)` pode simplificar somas Selberg de grau maior em `c_6/W_3`.

## Exploracao Proativa

**Resultado obtido:** a lacuna foi reduzida de uma soma em polinomios para uma soma explicita em duas variaveis `A,B`.

**3 perguntas que ninguem fez:**

1. A expressao `(B-A-1)^2-4A` e discriminante de uma involucao birracional que leva `(A,B)` a dois parametros independentes de Jacobi?
2. Existe uma transformacao de Kummer em `F_{p^2}` que lineariza simultaneamente `AB` e esse discriminante?
3. Em `c_6`, a mesma troca `mu(D)rho(D)=rho^-1(D)` produz uma soma de discriminante cubico cuja parte irredutivel e modular?

**Conexao inesperada mais promissora:** tratar a soma `A,B` como uma conica de discriminante fixado e tentar somar primeiro sobre o discriminante.
**Por que pode ser real:** a forma reduzida separa explicitamente os dois pesos `chi(AB)` e `rho^-1(D)`, o que e compativel com uma contagem por fibras de discriminante.
**Teste minimo:** fixar `D` e medir a fibra `N_D=sum_{A,B: (B-A-1)^2-4A=D} chi(AB)` para ver se vira `rho^-1`-Jacobi unidimensional.
**Custo estimado:** baixo.

---

## [19 Jun 2026] - Fibras de discriminante da soma Selberg A,B

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2-beta
* **Hipotese:** A soma `sum_AB chi(AB)rho^-1((B-A-1)^2-4A)` pode ser reduzida por fibras de discriminante `D`, com uma fibra unidimensional `N_D`.
* **Predicao:** Fixando `D`, deve valer `N_D=sum_u chi((u^2-D)((u+2)^2-D))` e `Se=sum_D N_D rho^-1(D)`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_fibras_discriminante_selberg_ab.py`, comparando a fibra direta em `A,B`, a fibra quartica em `u` e o total reconstruido.
* **Arquivos:** `teorias/prova_beta_fibras_discriminante_selberg_j_v1.md`; `validacoes/validacao_fibras_discriminante_selberg_ab.py`; `resultados/validacao_fibras_discriminante_selberg_ab.txt`; `teorias/prova_beta_avaliacao_total_selberg_j_v1.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`.
* **Status:** Promissor R2-beta; manter em `REVIEW`, nao promover R3.
* **Motivo:** A reparametrizacao por `u=B-A-1` e formal e reduz a fibra a uma soma quartica. O total reconstruido bate com a soma `A,B`.
* **Red Team:** `N_D` nao depende apenas de `chi(D)`. Exemplo: para `p=13`, `N_D` em `chi(D)=-1` assume `[-7,-3,1,5]`.
* **Deve repetir?** Sim, se a definicao de discriminante mudar.
* **Proximo passo:** Avaliar `sum_D rho^-1(D)N_D`, possivelmente interpretando `N_D` como traco de uma familia eliptica ou aplicando uma transformacao de Greene/Jacobi.
* **Transferencia possivel:** Para `c_6/W_3`, a fibra de discriminante pode revelar quando uma soma de grau maior deixa de colapsar para termos quarticos.

## Exploracao Proativa

**Resultado obtido:** a soma Selberg reduzida agora e uma transformada quartica de uma familia `N_D`.

**3 perguntas que ninguem fez:**

1. `N_D` e o traco de Frobenius de uma curva eliptica isogena a Legendre com parametro racional em `D`?
2. A transformada `sum_D rho^-1(D)N_D` e uma transformada de Fourier multiplicativa de tracos, explicando o quadrado de Jacobi?
3. Em grau 3, as fibras de discriminante viram superficies cujo traco e exatamente o candidato `W_3`?

**Conexao inesperada mais promissora:** tratar `N_D` como familia eliptica vertical e a soma contra `rho^-1(D)` como momento torcido.
**Por que pode ser real:** `N_D` e uma soma de Legendre de quartica separavel em pares quadrÃ¡ticos, forma tÃ­pica de modelo hipereliptico genus 1 quando nao ha raizes repetidas.
**Teste minimo:** calcular invariantes ou tracos de `y^2=(u^2-D)((u+2)^2-D)` e comparar com uma familia de Legendre parametrizada por `D`.
**Custo estimado:** medio.

---

## [19 Jun 2026] - Reducao de N_D a traco de Legendre torcido

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2-beta
* **Hipotese:** Para `D != 0,1`, a fibra quartica `N_D=sum_u chi((u^2-D)((u+2)^2-D))` e o traco de uma curva de Legendre com parametro `lambda=1/(1-D)`, torcido por `chi(1-D)`.
* **Predicao:** Deve valer `N_D=-1-chi(1-D)a_{1/(1-D)}`, com `N_0=p-2` e `N_1=-2`; alem disso, `sum_D rho^-1(D)N_D` deve coincidir com `-1-sum_{lambda != 0,1}rho^-1(lambda(lambda-1))a_lambda` e com `J(rho^-1,rho^-1)^2`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_ND_legendre_transform.py`, testando todos os `D` para 13 primos e comparando a soma por fibras, a soma transformada em `lambda` e o quadrado da soma de Jacobi quartica inversa.
* **Arquivos:** `teorias/prova_beta_ND_legendre_v1.md`; `validacoes/validacao_ND_legendre_transform.py`; `resultados/validacao_ND_legendre_transform.txt`; `teorias/prova_beta_fibras_discriminante_selberg_j_v1.md`; `teorias/prova_beta_avaliacao_total_selberg_j_v1.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113`.
* **Status:** Promissor R2-beta; manter em `REVIEW`, nao promover R3.
* **Motivo:** A identidade de `N_D` e a soma total foram validadas exatamente em multiplos primos, mas a prova simbolica completa do mapa birracional/twist e da identidade final de Jacobi ainda nao foi escrita.
* **Red Team:** `D=0` e `D=1` sao singulares e precisam ser separados; a formula regular sem esses casos falharia. A explicacao alternativa mais simples e que a identidade seja a transformacao padrao de quartica genus 1 para Legendre, nao necessariamente uma estrutura nova.
* **Deve repetir?** Sim, se a normalizacao de `a_lambda`, `rho` ou `N_D` mudar.
* **Proximo passo:** Provar `-1-sum_{lambda != 0,1}rho^-1(lambda(lambda-1))a_lambda = J(rho^-1,rho^-1)^2` por expansao de `a_lambda` e ortogonalidade, ou escrever explicitamente o mapa birracional da quartica para Legendre com twist `chi(1-D)`.
* **Transferencia possivel:** Para `c_6/W_3`, tratar fibras de discriminante como familias elipticas/superficies antes de tentar reduzir por invariantes rasos como `chi(D)`.

## Anomalia Detectada

**Contexto:** validacao de `N_D` como traco de Legendre torcido.
**O que era esperado:** uma relacao de traco unica para todos os `D`.
**O que foi observado:** os casos `D=0` e `D=1` sao singulares e seguem formulas separadas (`p-2` e `-2`).
**Por que isso e estranho:** a soma total contra `rho^-1(D)` elimina `D=0`, mas `D=1` deixa uma constante `-2` que e essencial para a constante final `-1`.
**Possiveis explicacoes:**

1. Singularidade geometrica real da quartica nos parametros `D=0,1`.
2. Artefato de normalizacao de pontos no infinito em modelo quartico.
3. Fenomeno real: a constante `-1` da transformada final nasce exatamente da combinacao do termo singular `D=1` com a soma dos caracteres quarticos nao triviais.

**Teste para distinguir bug de fenomeno:** escrever a contagem projetiva do modelo quartico e conferir os pontos no infinito para `D != 0,1`, depois calcular manualmente `D=0,1`.
**Nivel:** Anomalia leve.

## Exploracao Proativa

**Resultado obtido:** `N_D` foi reduzido a tracos de Legendre torcidos, e a transformada total bate com `J(rho^-1,rho^-1)^2`.

**3 perguntas que ninguem fez:**

1. A constante `-1` da transformada final e uma contribuicao universal de degeneracoes em familias Selberg de grau 2?
2. Em grau 3, as degeneracoes analogas produzem termos constantes que parecem modulares quando nao sao separados?
3. O peso `rho^-1(lambda(lambda-1))` e uma forma de monodromia Kummer que pode antecipar quais twists aparecem em `W_3`?

**Conexao inesperada mais promissora:** degeneracoes da familia de fibras podem explicar termos residuais que antes pareciam anomalias modulares.
**Por que pode ser real:** nesta validacao, os casos singulares nao sao ruÃ­do; eles contribuem exatamente para a constante correta da identidade total.
**Teste minimo:** no proximo modelo de grau maior, separar primeiro as fibras singulares e comparar a soma residual antes de procurar forma modular.
**Custo estimado:** medio.

---

## [19 Jun 2026] - Identidade transformada reduzida a sublema Dixon/Jacobi

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2-beta
* **Hipotese:** A identidade transformada `-1-sum_lambda B(lambda(lambda-1))a_lambda=J(B,B)^2`, com `B=rho^-1`, e uma forma Dixon/Jacobi que deve reduzir a uma soma dupla `U`.
* **Predicao:** Expandindo `a_lambda`, deve valer `Se=-1+B(-1)U`, onde `U=sum_{lambda,x}B(lambda)B(1-lambda)chi(x(1-x)(lambda-x))`; a identidade final equivale a `U=B(-1)(J(B,B)^2+1)`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_identidade_transformada_dixon_jacobi.py`, comparando `U`, `B(-1)(J^2+1)`, `Se=-1+B(-1)U`, a soma transformada direta e `J^2`.
* **Arquivos:** `teorias/prova_beta_identidade_transformada_dixon_jacobi_v1.md`; `validacoes/validacao_identidade_transformada_dixon_jacobi.py`; `resultados/validacao_identidade_transformada_dixon_jacobi.txt`; `teorias/prova_beta_ND_legendre_v1.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.
* **Status:** Promissor R2-beta; manter em `REVIEW`, nao promover R3.
* **Motivo:** A lacuna foi reduzida a um sublema explicito e auditavel, com o termo excepcional `+1` isolado. Ainda falta prova textual completa do sublema ou referencia primaria.
* **Red Team:** A expansao sozinha nao prova a identidade; ela transfere a dificuldade para `U=B(-1)(J(B,B)^2+1)`. Nao registrar como teorema ate fechar esse sublema.
* **Deve repetir?** Sim, se mudar a convencao de `a_lambda`, `B(-1)` ou `J(B,B)`.
* **Proximo passo:** Provar o sublema Dixon/Jacobi por identidade finita conhecida ou por expansao/ortogonalidade multiplicativa; alternativamente localizar em Evans/Patterson/Anderson/Carlitz.
* **Transferencia possivel:** Em `c_6/W_3`, esperar sublemas Dixon/Selberg de maior grau com termos excepcionais; separar esses termos antes de interpretar residuos como modularidade.

## Anomalia Detectada

**Contexto:** expansao da identidade transformada em `lambda,x`.
**O que era esperado:** a soma dupla poderia colapsar diretamente para `J(B,B)^2`.
**O que foi observado:** o colapso correto exige `J(B,B)^2 + 1` dentro de `U`; o `+1` e cancelado pela constante externa `-1`.
**Por que isso e estranho:** ignorar esse termo produziria erro constante em todos os primos, apesar de todos os termos principais parecerem corretos.
**Possiveis explicacoes:**

1. Termo excepcional de uma identidade Dixon/Selberg finita.
2. Contribuicao de degeneracoes/pontos removidos nas mudancas de variavel.
3. Artefato de normalizacao de `a_lambda`; verificar se outra convencao absorve a constante.

**Teste para distinguir bug de fenomeno:** derivar `U` por uma identidade de Selberg finita e rastrear onde aparece o `+1`.
**Nivel:** Anomalia significativa para a prova, leve para a validade computacional.

## Exploracao Proativa

**Resultado obtido:** a identidade transformada foi reduzida ao sublema `U=B(-1)(J(B,B)^2+1)`.

**3 perguntas que ninguem fez:**

1. O termo `+1` e a assinatura geral de uma fibra degenerada em todas as reducoes Selberg para cliques?
2. A versao de grau 3 troca esse `+1` por um termo de traco de superficie, explicando a dificuldade de `c_6/W_3`?
3. Existe uma interpretacao categorica simples: `J^2` como parte cuspidal e `+1` como parte Eisenstein/constante?

**Conexao inesperada mais promissora:** separar desde cedo partes constantes/Eisenstein de partes cuspidais nos momentos verticais.
**Por que pode ser real:** aqui a parte constante nao e ruÃ­do numerico; ela e necessaria para fechar a identidade exata.
**Teste minimo:** reescrever o proximo candidato de `W_3` como soma total menos contribuicoes degeneradas antes de ajustar contra forma modular.
**Custo estimado:** medio.

---

## [19 Jun 2026] - Reparametrizacao Appell do sublema U

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2-beta
* **Hipotese:** O sublema `U=sum_{lambda,x}B(lambda)B(1-lambda)chi(x(1-x)(lambda-x))` pode ser reparametrizado por `lambda=xy` em uma soma Appell com kernel `B(1-xy)`.
* **Predicao:** Deve valer `U=sum_{x,y}B(x)chi(1-x)B(y)chi(1-y)B(1-xy)`, e essa forma deve continuar coincidindo com `B(-1)(J(B,B)^2+1)`.
* **Implementacao/Teste:** Criado e executado `validacoes/validacao_reparam_appell_sublema_U.py`, comparando `U` original, `U_appell` e o alvo `B(-1)(J^2+1)`.
* **Arquivos:** `teorias/prova_beta_reparam_appell_sublema_U_v1.md`; `validacoes/validacao_reparam_appell_sublema_U.py`; `resultados/validacao_reparam_appell_sublema_U.txt`; `teorias/prova_beta_identidade_transformada_dixon_jacobi_v1.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.
* **Status:** Promissor R2-beta; manter em `REVIEW`, nao promover R3.
* **Motivo:** A mudanca `lambda=xy` e formal e validada; ela reduz a lacuna a uma soma Appell/Selberg padronizavel. Ainda falta avaliar essa soma.
* **Red Team:** A reparametrizacao nao fecha a prova; apenas troca a forma do sublema. O risco principal e chamar de "Dixon" sem referencia primaria compativel. Checagem exploratoria em `p=13,17,29,37` refutou a explicacao rasa de que o `+1` vem das bordas `x=0`, `y=0`, `x=1`, `y=1` ou `xy=1`; todas essas contribuicoes deram zero.
* **Deve repetir?** Sim, se a convencao de `B`, `chi(-1)` ou dominio de `p` mudar.
* **Proximo passo:** Provar ou localizar referencia para `sum_xy B(x)chi(1-x)B(y)chi(1-y)B(1-xy)=B(-1)(J(B,B)^2+1)`, provavelmente via Appell/Greene/Fuselier ou transformacao `3F2(1)`.
* **Transferencia possivel:** Em `c_6/W_3`, tentar primeiro mudancas multiplicativas que transformem acoplamentos aditivos em kernels `1-xy`, antes de expandir tudo em muitos caracteres.

## Anomalia Detectada

**Contexto:** reparametrizacao `lambda=xy` do sublema `U`.
**O que era esperado:** a dificuldade poderia permanecer no fator `lambda-x`.
**O que foi observado:** o fator desaparece e vira `B(1-xy)`, mas o alvo ainda inclui o termo excepcional `+1`.
**Por que isso e estranho:** a forma Appell parece mais simetrica e padrao, mas a constante excepcional sobrevive; isso sugere que a constante nao era artefato da parametrizacao anterior.
**Possiveis explicacoes:**

1. Termo excepcional intrinseco de uma identidade Appell/Dixon finita.
2. Contribuicao de degeneracoes `xy=1`, onde o kernel `B(1-xy)` zera/seleciona a borda.
3. Efeito de normalizacao de caracteres nulos em `0`.

**Teste para distinguir bug de fenomeno:** separar a soma Appell por `xy=1`, `x=1`, `y=1` e parte generica, medindo qual bloco carrega o `+1`.
**Nivel:** Anomalia leve, mas relevante para a prova.

## Exploracao Proativa

**Resultado obtido:** `U` foi convertido em uma soma Appell de duas variaveis com kernel `B(1-xy)`.

**3 perguntas que ninguem fez:**

1. O termo `+1` vem exatamente do divisor `xy=1` e pode ser separado geometricamente?
2. A soma Appell e o prototipo de uma familia de momentos verticais onde `W_3` aparece ao trocar `B` por personagens de ordem maior?
3. A forma `1-xy` conecta a cadeia atual a convolucoes multiplicativas/transformada de Mellin finita, em vez de Selberg aditivo?

**Conexao inesperada mais promissora:** a troca `lambda=xy` sugere uma rota por hipergeometria finita multiplicativa, nao apenas por discriminantes.
**Por que pode ser real:** a validacao preserva o valor exato em 15 primos e troca o acoplamento `lambda-x` por `1-xy`, forma natural em Appell/Greene.
**Teste minimo:** decompor `U_appell` por uma base de caracteres multiplicativos ou por uma identidade Appell/Greene; a explicacao por bordas simples ja foi enfraquecida.
**Custo estimado:** baixo.

---

## [19 Jun 2026] - Soma Appell como momento de Greene 2F1

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2-beta
* **Hipotese:** A soma Appell `U=sum_xy B(x)chi(1-x)B(y)chi(1-y)B(1-xy)` e um momento ponderado da funcao hipergeometrica finita `2F1(rho,B;rho|x)`.
* **Predicao:** Pela formula de soma de caracteres de Greene, com `A=C=rho` e `D=B=rho^-1`, deve valer `sum_y B(y)chi(1-y)B(1-xy)=p*2F1(rho,B;rho|x)` para `x != 0`, logo `U=p*sum_x B(x)chi(1-x)2F1(rho,B;rho|x)`.
* **Implementacao/Teste:** Extraido texto local de Fuselier 2007 para `referencias/fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.txt`; criado e executado `validacoes/validacao_appell_para_greene_2f1.py`.
* **Arquivos:** `referencias/fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.txt`; `teorias/prova_beta_appell_para_greene_2f1_v1.md`; `validacoes/validacao_appell_para_greene_2f1.py`; `resultados/validacao_appell_para_greene_2f1.txt`; `teorias/prova_beta_reparam_appell_sublema_U_v1.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.
* **Status:** Promissor R2-beta; manter em `REVIEW`, nao promover R3.
* **Motivo:** A soma foi ancorada numa definicao padrao de Greene/Fuselier, mas a avaliacao do momento em `x` ainda nao foi demonstrada.
* **Red Team:** A transcricao OCR de Fuselier tem caracteres degradados; a escolha de conjugacoes foi validada computacionalmente, mas precisa conferencia visual antes de citacao formal. A reducao para `2F1` nao fecha a prova.
* **Deve repetir?** Sim, se a convencao de Greene, de caracteres conjugados, ou de extensao em zero mudar.
* **Proximo passo:** Converter `p*sum_x B(x)chi(1-x)2F1(rho,B;rho|x)` em uma `3F2(1)` ou aplicar transformacao de Greene para avaliar o momento.
* **Transferencia possivel:** Para `c_6/W_3`, momentos ponderados de `2F1` podem ser a ponte operacional entre somas de cliques e termos `3F2/W_3`.

## Anomalia Detectada

**Contexto:** identificacao da soma Appell com `2F1`.
**O que era esperado:** a forma Appell poderia exigir uma teoria de duas variaveis.
**O que foi observado:** a soma interna em `y` ja e uma `2F1` comum de Greene; a dificuldade esta no momento externo ponderado.
**Por que isso e estranho:** a estrutura aparentemente bidimensional desce para uma familia unidimensional, mas o termo `+1` do alvo continua presente.
**Possiveis explicacoes:**

1. O momento externo e uma `3F2(1)` especial com termo excepcional.
2. A transformacao de Greene com `A=C` gera um delta/termo de borda invisivel na decomposicao Appell simples.
3. A normalizacao OCR pode esconder uma conjugacao que altera a forma aparente do momento.

**Teste para distinguir bug de fenomeno:** derivar o momento pela definicao de Greene como soma sobre caracteres e comparar com uma `3F2(1)` parametrizada.
**Nivel:** Anomalia leve.

## Exploracao Proativa

**Resultado obtido:** `U` agora e um momento ponderado de `2F1(rho,B;rho|x)`.

**3 perguntas que ninguem fez:**

1. O `+1` e exatamente o termo de caractere trivial quando o momento de `2F1` e convertido para `3F2(1)`?
2. A camada `c_6/W_3` pode ser prevista como o primeiro momento de ordem maior de `2F1`, antes de aparecer como forma modular?
3. A transformacao de Greene `x -> 1-x` troca o peso `B(x)chi(1-x)` por uma normalizacao diretamente Jacobi?

**Conexao inesperada mais promissora:** interpretar a cadeia Selberg como uma sequencia `Appell -> 2F1 moment -> 3F2(1)`.
**Por que pode ser real:** Dawsey-McCarthy ja usam `3F2(1)` para `K_4`; a soma atual caiu exatamente no tipo de objeto que alimenta essas transformacoes.
**Teste minimo:** implementar a definicao por caracteres de Greene de `3F2(1)` e procurar parametros que reproduzam o momento.
**Custo estimado:** baixo.

---

## [29 Jun 2026] - Sublema U como par especial/degenerado de 3F2

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2-beta
* **Hipotese:** O momento `U` e um valor `3F2(1)` quartico e pode ser avaliado por uma transformacao degenerada do Dixon finito de Greene.
* **Predicao:** Pela formula de soma dupla (3.6), deve valer `U=p^2*3F2(chi,chi,chi;epsilon,B|1)`. Deve existir um quintuplo degenerado com o mesmo valor e avaliacao em `J(B,B)^2`.
* **Implementacao/Teste:** Busca exata nos `4^5=1024` quintuplos quarticos em `p=13,17,29,37`; depois validacao dedicada em 15 primos por `validacoes/validacao_3f2_especial_sublema_U.py`.
* **Arquivos:** `referencias/greene_1987_hypergeometric_functions_finite_fields.pdf`; `referencias/greene_1987_hypergeometric_functions_finite_fields.txt`; `referencias/INDEX.md`; `teorias/prova_beta_3f2_especial_sublema_U_v1.md`; `validacoes/validacao_3f2_especial_sublema_U.py`; `resultados/validacao_3f2_especial_sublema_U.txt`; `teorias/prova_beta_appell_para_greene_2f1_v1.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`. Em todos, `U=H_main=H_deg=B(-1)(J(B,B)^2+1)` com erro exato zero.
* **Avaliacao formal obtida:** `H_deg=p^2*3F2(epsilon,B,epsilon;chi,rho|1)=B(-1)(J(B,B)^2+1)` por fatoracao fora da diagonal e `J(chi,chi)=-1`.
* **Status:** Promissor R2-beta; manter em `REVIEW`, nao promover R3.
* **Motivo:** A identificacao `U=H_main` e a avaliacao de `H_deg` sao formais. Falta demonstrar a transformacao especial `H_main=H_deg`.
* **Red Team:** O quintuplo principal `(2,2,2,0,3)` pertence a `X_4`, mas o degenerado `(0,3,0,2,1)` nao pertence; logo a igualdade nao vem das orbitas `T1..T8`. Greene 1987 Theorem 4.37 foi localizado como Dixon finito, mas a tipografia extraida ainda nao permite certificar a substituicao dos parametros sem ambiguidade.
* **Deve repetir?** Nao como busca bruta. Repetir apenas como auditoria simbolica do Teorema 4.37 ou derivacao independente.
* **Proximo passo:** Transcrever visualmente o Teorema 4.37 e verificar se ele produz diretamente `H_main=H_deg`; se nao, buscar uma cadeia curta pelas transformacoes (4.23)-(4.26) e reducao degenerada.
* **Transferencia possivel:** Em `c_6/W_3`, mapear primeiro os momentos para quintuplos `3F2` e testar se caem em avaliacao Dixon degenerada antes de atribuir um termo modular novo.

## Anomalia Detectada

**Contexto:** busca exata de parametros `3F2` para o momento `U`.
**O que era esperado:** um unico quintuplo correspondente ao momento.
**O que foi observado:** nove quintuplos quarticos reproduziram o mesmo valor em quatro primos; um deles tem dois parametros superiores triviais e fatoriza imediatamente.
**Por que isso e estranho:** o representante fatoravel fica fora de `X_4`, portanto a igualdade nao e explicada pelo grupo de orbitas ja validado.
**Possiveis explicacoes:**

1. Dixon finito de Greene com termos degenerados.
2. Colisao especial causada por `B^2=chi` e ordem 4.
3. Coincidencia numerica sistematica; enfraquecida por 15 primos e erro exato zero.

**Teste para distinguir:** substituicao rigorosa dos parametros no Teorema 4.37 de Greene.
**Nivel:** Anomalia significativa para a prova.

## Exploracao Proativa

**Resultado obtido:** o sublema `U` foi isolado como `3F2(chi,chi,chi;epsilon,B|1)` e ligado a um caso degenerado fatoravel.

**3 perguntas que ninguem fez:**

1. Quais quintuplos fora de `X_k` funcionam como atratores degenerados das orbitas `3F2` internas?
2. O primeiro termo genuinamente modular em `c_6/W_3` e precisamente aquele que nao admite representante degenerado com parametro trivial?
3. A quantidade de parametros triviais apos transformacoes fornece um criterio computavel para separar parte Eisenstein de parte cuspidal?

**Conexao inesperada mais promissora:** usar degenerabilidade hipergeometrica como teste previo de modularidade genuina.
**Por que pode ser real:** nesta cadeia, o objeto aparentemente novo colapsa quando encontra um representante com parametros triviais, e o termo `+1` emerge da diagonal removida.
**Teste minimo:** para futuros quintuplos de `c_6`, buscar representantes degenerados e comparar com o mapa de orbitas antes de calcular formas modulares.
**Custo estimado:** baixo.

---

## [29 Jun 2026] - Correcao de normalizacao 3F2 e prova degenerada v2 do sublema U

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2-beta, candidata a R3 apos auditoria independente
* **Hipotese:** A falha da simetria de pares indicava uma barra transcrita incorretamente em Dawsey-McCarthy (3.6); com a correcao, `U` deveria ser um `3F2` degenerado avaliavel por Greene 3.8 e 4.9.
* **Predicao:** A formula corrigida, Corolario 3.14(i), a simetria (3.18), a reducao fechada e `B(-1)(J(B,B)^2+1)` deveriam coincidir exatamente.
* **Implementacao/Teste:** Renderizadas e auditadas visualmente Dawsey-McCarthy p. 7 e Greene pp. 83-86, 90. Criada validacao v2 em 15 primos com aritmetica gaussiana exata.
* **Arquivos:** `referencias/dawsey_mccarthy_2020_formula_3_6_crop.png`; `referencias/dawsey_mccarthy_2020_formulas_3_7_3_11_crop.png`; `referencias/greene_1987_p83_corollary_3_14.png`; `referencias/greene_1987_p90_theorem_4_9.png`; `teorias/prova_beta_3f2_sublema_U_v2.md`; `validacoes/validacao_3f2_sublema_U_v2.py`; `resultados/validacao_3f2_sublema_U_v2.txt`; artefatos v1 marcados como invalidos; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `status: PASSOU` em 15/15 primos. A identificacao correta e `U=p^2*3F2(chi,chi,epsilon;epsilon,B|1)`. A reducao formal fornece `U=B(-1)(J(B,B)^2+1)`. A interpretacao v1 falhou em 15/15 sob a formula correta.
* **Status:** Prova beta v2 promissora; v1 refutada como interpretacao hipergeometrica. Nao promover ainda.
* **Motivo:** Todas as igualdades da cadeia v2 coincidem exatamente e a derivacao usa formulas primarias auditadas; devido ao erro de normalizacao descoberto nesta sessao, exige-se uma rota independente pela Definicao 3.10 antes de R3.
* **Red Team:** O controle estrutural foi a simetria de pares de Greene. Ele detectou a troca indevida `bar(C)*E -> C*bar(E)`. A igualdade bruta das somas v1 era verdadeira, mas nao validava os rotulos `3F2`.
* **Deve repetir?** Sim, uma vez por implementacao independente da Definicao 3.10.
* **Proximo passo:** Calcular o mesmo `3F2` diretamente pela soma sobre caracteres e coeficientes binomiais de Greene, sem usar (3.6).
* **Transferencia possivel:** Toda futura identificacao hipergeometrica em `c_6/W_3` deve passar primeiro por simetria de pares e por duas representacoes independentes.

## Anomalia Detectada

**Contexto:** tentativa de ligar a orbita principal a casos Dixon degenerados.
**O que era esperado:** a formula (3.6) deveria respeitar Greene (3.18).
**O que foi observado:** a implementacao v1 quebrava a simetria e produzia valores conjugados ou distintos; a barra sobre `C` havia sido invertida.
**Por que isso e estranho:** 15 primos com erro zero entre duas somas nao detectaram que ambas implementavam o mesmo kernel errado.
**Teste para distinguir bug de fenomeno:** comparar com Corolario 3.14(i), cuja simetria e manifesta.
**Nivel:** Anomalia significativa; refutou a interpretacao v1 e desbloqueou uma prova mais curta.

## Exploracao Proativa

**Resultado obtido:** `U` e diretamente degenerado e reduz a `2F1`, sem Dixon `3F2`.

**3 perguntas que ninguem fez:**

1. Quantas identificacoes anteriores de momentos usam apenas uma representacao de Greene e podem esconder barras invertidas?
2. A degenerescencia direta de `U` e um criterio geral para separar termos de borda/Eisenstein antes de `c_6/W_3`?
3. Um verificador simbolico de conjugacoes pode gerar automaticamente ground truths de simetria para hipergeometria finita?

**Conexao inesperada mais promissora:** usar identidades de simetria como testes unitarios de normalizacao, nao apenas como ferramentas de simplificacao.
**Por que pode ser real:** a simetria (3.18) detectou um erro que todas as comparacoes internas anteriores preservavam.
**Teste minimo:** implementar a Definicao 3.10 independentemente e comparar com (3.6) para todos os quintuplos quarticos em primos pequenos.
**Custo estimado:** medio.

## Mapa de Adjacencias - atualizacao

| Area adjacente | Conexao potencial | Ja tentado? | Teste minimo |
| --- | --- | --- | --- |
| Testes metamorfologicos | Simetrias conhecidas como oraculos de corretude | Sim | Generalizar para 2F1/3F2 e `X_k` |
| Algebra de Jacobi | Fecha o sublema apos reducao degenerada | Sim | Auditoria independente via Definicao 3.10 |
| Partes Eisenstein/cuspidal | Parametro trivial sinaliza componente de borda | Parcial | Aplicar como classificador em candidatos de `c_6` |

**Adjacencia mais promissora:** testes metamorfologicos para identidades de caracteres.
**Por que nao foi explorada antes:** os testes comparavam alvos numericos, mas nao invariancias obrigatorias da definicao.
**O que seria necessario para testar:** uma segunda implementacao por coeficientes binomiais e um corpus pequeno de identidades estruturais.

---

## [30 Jun 2026] - Auditoria ciclotomica independente e promocao R3 do sublema U

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para o sublema isolado
* **Hipotese:** A Definicao 3.10 de Greene deve reproduzir `U=p^2*3F2(chi,chi,epsilon;epsilon,B|1)` sem usar as formulas empregadas na prova v2.
* **Predicao:** O resto de `(p-1)p^2*3F2-(p-1)U` deve ser zero modulo `Phi_(p-1)`, juntamente com dois ground truths binomiais e a simetria de pares.
* **Implementacao/Teste:** Implementada soma sobre todos os caracteres em `Z[zeta_(p-1)]`, com Jacobi e coeficientes binomiais construidos diretamente pelas Definicoes 2.4 e 3.10. Comparacao exata por reducao ciclotomica em oito primos.
* **Arquivos:** `teorias/auditoria_independente_definicao_3_10_U_v1.md`; `validacoes/auditoria_definicao_3_10_U.py`; `resultados/auditoria_definicao_3_10_U.txt`; `teorias/prova_3f2_sublema_U_v2.md`; `teorias/prova_beta_3f2_sublema_U_v2.md`; `teorias/prova_beta_identidade_transformada_dixon_jacobi_v1.md`; `teorias/prova_beta_j_2u.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` para `p=13,17,29,37,41,53,61,73`. Em cada escala passaram `p*binom(epsilon,epsilon)=p-2`, `p*binom(chi,epsilon)=-1`, igualdade com `U` e simetria de pares.
* **Status:** Sublema `U=B(-1)(J(B,B)^2+1)` promovido a R3. A cadeia global `J=2u` permanece R2-beta.
* **Motivo:** Ha derivacao formal, 15 escalas na implementacao v2 e metodo alternativo exato em oito escalas, satisfazendo o protocolo de reproducibilidade R3.
* **Red Team:** O auditor nao importa (3.6), a prova v2 ou suas rotinas. A aritmetica usa restos simbolicos modulo `Phi_(p-1)`, sem tolerancia numerica.
* **Deve repetir?** Nao para o sublema, salvo mudanca de convencao de caracteres. Sim para cada elo anterior da cadeia global.
* **Proximo passo:** Auditar de tras para frente `identidade transformada -> U`, depois `N_D -> identidade transformada`, antes de qualquer promocao de `J=2u`.
* **Transferencia possivel:** O auditor ciclotomico pode validar futuras identificacoes `2F1/3F2` de `c_6/W_3` diretamente pela definicao.

## Deteccao de Anomalias

Nao houve resto residual, falha localizada ou dependencia da escala nas oito realizacoes exatas. O custo cresce com `p`, mas nenhum padrao numerico foi usado na conclusao.

## Exploracao Proativa

**Resultado obtido:** uma identidade hipergeometrica finita foi certificada por duas rotas exatas independentes.

**3 perguntas que ninguem fez:**

1. O auditor ciclotomico consegue detectar automaticamente todos os casos degenerados antes de aplicar orbitas `X_k`?
2. A mesma representacao permite separar componentes triviais e nao triviais dos candidatos de `W_3` sem ajuste modular?
3. A dimensao do resto em `Q[zeta_n]` pode servir como assinatura computacional de equivalencia entre somas de caracteres?

**Conexao inesperada mais promissora:** transformar identidades obrigatorias de hipergeometria finita em testes metamorfologicos reutilizaveis.
**Por que pode ser real:** a auditoria opera na definicao e detecta conjugacoes incorretas antes de qualquer interpretacao modular.
**Teste minimo:** aplicar o mesmo motor a formulas `2F1` conhecidas e a um representante nao degenerado de `X_4`.
**Custo estimado:** medio.

---

## [30 Jun 2026] - Promocao R3 do elo identidade transformada para U

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para a proposicao autonoma
* **Hipotese:** A passagem `Se=-1+B(-1)U` vale termo a termo em `lambda`, inclusive nas bordas `0,1`.
* **Predicao:** Zero falhas locais e `Se_direta=Se_U=J(B,B)^2` em todas as escalas.
* **Implementacao/Teste:** Criado auditor independente que recalcula `a_lambda` nas duas formas, os pesos quarticos, as bordas e a soma de Jacobi, sem importar o teste anterior.
* **Arquivos:** `teorias/auditoria_identidade_transformada_para_U_v1.md`; `validacoes/auditoria_identidade_transformada_para_U.py`; `resultados/auditoria_identidade_transformada_para_U.txt`; `teorias/prova_identidade_transformada_para_U_v1.md`; `teorias/prova_beta_identidade_transformada_dixon_jacobi_v1.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 15/15 primos, com zero falhas para cada `lambda` e bordas nulas.
* **Status:** Elo `identidade transformada -> U` promovido a R3. A origem de `Se` em `N_D` permanece R2-beta.
* **Motivo:** A prova e algebrica, o sublema usado e R3 e o red team local elimina cancelamentos espurios de sinais.
* **Red Team:** Foram comparados os termos antes da soma global; nenhum residuo ou excecao apareceu.
* **Deve repetir?** Nao neste escopo, salvo mudanca de convencao de `a_lambda` ou de caracteres em zero.
* **Proximo passo:** Auditar `N_D -> Se`, com tratamento separado de `D=0,1`.
* **Transferencia possivel:** A estrategia de verificar identidades por fibra antes da soma deve ser aplicada aos termos degenerados futuros de `c_6/W_3`.

## Deteccao de Anomalias

Nenhuma anomalia foi detectada: as duas formas de `a_lambda` coincidiram em todas as fibras, e as bordas foram exatamente nulas.

## Exploracao Proativa

**Resultado obtido:** o segundo elo consecutivo da cadeia foi fechado por controle local, nao apenas por igualdade global.

**3 perguntas que ninguem fez:**

1. A auditoria por fibra de `N_D` revelara termos excepcionais adicionais alem de `D=0,1`?
2. As constantes `-1` e `+1` podem ser organizadas como uma contabilidade geral de fibras degeneradas?
3. Em `c_6`, a separacao precoce de fibras singulares elimina falsos residuos modulares?

**Conexao inesperada mais promissora:** contabilidade sistematica de termos de borda ao longo de toda a cadeia Selberg-Legendre.
**Por que pode ser real:** os termos constantes atuais sao necessarios e sobrevivem a cada mudanca de representacao.
**Teste minimo:** produzir tabela por `D` no proximo elo, marcando parte regular e contribuicoes `D=0,1`.
**Custo estimado:** baixo.

---

## [30 Jun 2026] - Promocao R3 de N_D para Se e das fibras (A,B)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para dois elos autonomos
* **Hipotese:** `N_D` reduz a Legendre por uma 2-isogenia com singulares controlados, e `(A,B)<->(D,u)` e uma bijecao que preserva `chi(AB)`.
* **Predicao:** Zero falhas por `D` nas cinco etapas da reducao e zero falhas entre todos os `p^2` pares da parametrizacao.
* **Implementacao/Teste:** Criados dois auditores independentes. O primeiro verifica decomposicao quadratica, isogenia, escala, transformacao `S3`, formula final, `D=0,1` e soma ponderada. O segundo verifica bijecao, inversa, fator `1/16`, peso e total.
* **Arquivos:** `teorias/auditoria_ND_para_identidade_transformada_v1.md`; `validacoes/auditoria_ND_para_identidade_transformada.py`; `resultados/auditoria_ND_para_identidade_transformada.txt`; `teorias/prova_ND_para_identidade_transformada_v1.md`; `teorias/auditoria_fibras_discriminante_AB_v1.md`; `validacoes/auditoria_fibras_discriminante_AB.py`; `resultados/auditoria_fibras_discriminante_AB.txt`; `teorias/prova_fibras_discriminante_AB_v1.md`; notas beta relacionadas; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Ambos passaram em 13/13 primos. O auditor de `N_D` teve zero falhas por fibra; o auditor `(A,B)` cobriu todos os pares com zero colisoes e zero divergencias de peso.
* **Status:** `N_D -> Se` e `(A,B) -> (D,u) -> N_D` promovidos isoladamente a R3. A origem da soma dupla em `(A,B)` permanece R2-beta.
* **Motivo:** Existem provas formais curtas e validacoes exaustivas locais em multiplas escalas.
* **Red Team:** `D=0,1` foram separados; nenhuma igualdade foi aceita apenas pelo total global.
* **Deve repetir?** Nao nesses escopos, salvo mudanca de convencao. Sim no elo anterior.
* **Proximo passo:** Auditar a derivacao da soma dupla `sum_AB chi(AB)B((B-A-1)^2-4A)` a partir da Selberg total.
* **Transferencia possivel:** A cadeia fornece um protocolo para separar bijecao, isogenia e fibras singulares em futuros momentos de `c_6`.

## Anomalia Detectada

Nenhuma nova anomalia surgiu. Os unicos casos excepcionais foram exatamente `D=0,1`, como previsto, com contribuicoes `p-2` e `-2`.

## Exploracao Proativa

**Resultado obtido:** quatro elos consecutivos da cadeia agora possuem provas R3 isoladas.

**3 perguntas que ninguem fez:**

1. A soma dupla anterior tambem e uma mera bijecao, ou introduz multiplicidades ocultas?
2. A 2-isogenia observada e a estrutura geometrica que reaparece no primeiro termo genuino de `c_6`?
3. O protocolo de fibras pode ser automatizado para detectar singularidades antes de qualquer ajuste por formas modulares?

**Conexao inesperada mais promissora:** a cadeia complexa esta se decompondo em transformacoes locais certificaveis, em vez de uma unica identidade Selberg opaca.
**Por que pode ser real:** cada elo sobreviveu a controles ponto a ponto e os termos excepcionais ficaram explicitamente contabilizados.
**Teste minimo:** aplicar o mesmo esquema local ao elo Selberg total para soma dupla.
**Custo estimado:** medio.

## [30 Jun 2026] - Promocao R3 da reducao Selberg total para (A,B)

* **Frente:** avaliacao exata da soma de Selberg associada a `c_6/W_3`.
* **Nivel de rigor:** R3 para o elo isolado.
* **Hipotese:** a mudanca afim `A=t`, `B=1+s+t` transforma termo a termo a soma sobre `c(T)=T^2+sT+t` na soma dupla em `(A,B)`, sem remover o locus `D=0` nem introduzir multiplicidade.
* **Implementacao/Teste:** demonstracao algebrica e auditoria exaustiva da inversa, bijecao, discriminante, caracteres, termos e totais para todos os `p^2` pares em 14 primos.
* **Arquivos:** `teorias/prova_selberg_total_para_AB_v1.md`; `teorias/auditoria_selberg_total_para_AB_v1.md`; `validacoes/auditoria_selberg_total_para_AB.py`; `resultados/auditoria_selberg_total_para_AB.txt`; `teorias/prova_beta_avaliacao_total_selberg_j_v1.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** 14/14 primos passaram, de `p=5` a `p=113`, com zero falhas ponto a ponto. O locus `D=0` foi preservado e anulou ambos os lados exatamente. A transformacao cobriu `p^2/p^2` imagens em cada campo.
* **Status:** Funcionou. O elo Selberg total -> soma `(A,B)` foi promovido isoladamente a R3.
* **Motivo:** existe prova formal curta, auditada independentemente em multiplas escalas finitas e sem excecao de dominio.
* **Deve repetir?** Nao para este elo; repetir apenas se a normalizacao dos caracteres for alterada.
* **Limitacao:** a identidade global com `J_ordered = 2 S_e^{split}` permanece R2 porque a passagem split/irredutivel ainda nao recebeu auditoria isolada.
* **Proximo passo:** verificar formal e computacionalmente a correspondencia 2:1 entre pares ordenados de raizes distintas e quadraticos split, e provar que a contribuicao irredutivel tem parte real nula.
* **Transferencia possivel:** o mesmo padrao de auditoria local pode verificar outras reparametrizacoes de somas de caracteres antes de se manipular os totais.

### Deteccao de Anomalias

Nenhuma anomalia foi detectada. Em particular, os termos com discriminante zero, que poderiam expor uma extensao inconsistente dos caracteres, anularam exatamente nos dois lados.

### Exploracao Proativa

**Resultado obtido:** equivalencia ponto a ponto, e nao apenas igualdade dos totais, entre a soma polinomial e a soma em `(A,B)`.

**3 perguntas que ninguem fez:**

1. A mudanca afim `(s,t) -> (A,B)` conjugaria outras estatisticas de polinomios quadraticos a formas de discriminante com fibras uniformes?
2. A anulacao exata em `D=0` pode ser formulada como extensao natural de um feixe de Kummer, eliminando tratamentos de borda em uma prova geometrica?
3. Existe uma interpretacao de Fourier finita na qual a transformacao `(A,B)` diagonaliza parte do operador de correlacao associado a `c(0)c(1)`?

**Conexao inesperada mais promissora:** a bijecao afim sugere que o calculo pode ser organizado como uma transformada de caracteres sobre `F_p^2`, separando geometria das fibras e oscilacao multiplicativa.
**Por que pode ser real (nao apenas analogia vaga):** todos os fatores do somando tornam-se funcoes explicitas de `AB` e de uma unica forma quadratica em `(A,B)`.
**Teste minimo para verificar:** calcular a transformada aditiva bidimensional do kernel para primos pequenos e verificar se o suporte ou os autovalores exibem reducao estrutural reproduzivel.
**Custo estimado:** medio.

---

## [18 Jul 2026] - Promocao R3 da passagem split/irredutivel e fechamento dos elos de J=2u

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para o elo isolado
* **Hipotese:** A passagem `J_ordered = 2 Se_split = 2 Re(Se_full)` vale com cobertura exatamente 2:1 dos pares ordenados sobre os quadraticos split e com contribuicao irredutivel puramente imaginaria termo a termo.
* **Predicao:** Zero falhas em sete blocos de checagem: classificacao independente por busca bruta de raizes, cobertura 2:1 fibra a fibra, igualdade termo ordenado vs termo polinomial, imaginaridade de cada termo irredutivel, nulidade em `D=0`, identidades globais e fecho `J_ordered=2u` com paridade `Re(Jrho) == -1 mod 4`.
* **Implementacao/Teste:** Criado auditor independente que nao importa rotinas anteriores, classifica quadraticos por busca de raizes (sem `chi(D)`), deriva `mu` da fatoracao explicita e usa aritmetica gaussiana exata. Executado em 21 primos `p == 1 mod 4`, de 5 a 197.
* **Arquivos:** `teorias/prova_split_irred_selberg_j_v1.md`; `teorias/auditoria_split_irred_selberg_j_v1.md`; `validacoes/auditoria_split_irred_selberg_j.py`; `resultados/auditoria_split_irred_selberg_j.txt`; `teorias/prova_beta_split_selberg_j_v1.md` (marcada superada); `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 21/21 primos com zero falhas ponto a ponto. Checks adicionais: a troca `rho -> rho^-1` conjuga `Se_full` e fixa `Se_split`; contagens estruturais `p(p-1)/2`, `p`, `p(p-1)/2` confirmadas; `Se_full = conj(Jrho^2)` e `J_ordered = 2u` exatos em todas as escalas; `Re(Jrho) == -1 mod 4` em todos os primos.
* **Status:** O elo split/irredutivel foi promovido a R3. Com isso, todos os seis elos da cadeia `J_ordered -> Se_full -> (A,B) -> (D,u)/N_D -> Se -> U -> J(B,B)^2` possuem provas R3 isoladas.
* **Motivo:** Prova formal curta (cobertura 2:1, `rho(D)=chi(x-y)` no split, `rho(D)=+-i` no irredutivel, `chi(-1)=1`) mais auditoria independente exaustiva em multiplas escalas, conforme protocolo R3.
* **Red Team:** A dependencia em `chi(-1)=1` foi explicitada como intrinseca (`4 | p-1` e condicao de existencia de `rho`). A escolha do caractere quartico nao afeta `Se_split`. A unica pendencia externa da identidade global `J=2u` e a citacao primaria da paridade classica de `J(rho,rho)` (Gauss; Katre-Rajwade 1987 sem OCR pesquisavel).
* **Deve repetir?** Nao para este elo, salvo mudanca de convencao de caracteres ou de `mu`.
* **Proximo passo:** Consolidar a nota de composicao ponta a ponta `J_ordered = 2u` citando os seis elos R3 e atualizar `teorias/prova_formal_beta_j_2u_v1.md`; em paralelo, ancorar bibliograficamente a normalizacao quartica.
* **Transferencia possivel:** O padrao "cobertura k:1 fibra a fibra + separacao real/imaginaria termo a termo" deve ser reaplicado quando `c_6/W_3` gerar somas sobre quarticos monicos, onde o locus de fatoracao tem mais estratos.

### Deteccao de Anomalias

Nenhuma anomalia foi detectada. Os unicos termos nulos foram exatamente os de raiz dupla (`D=0`), como previsto, e nenhum termo irredutivel teve parte real nao nula.

### Exploracao Proativa

**Resultado obtido:** a cadeia inteira de `J=2u` agora e uma sequencia de elos R3 auditados isoladamente; a identidade global deixou de depender de qualquer hipotese externa nao provada, restando apenas ancoragem bibliografica de uma paridade classica.

**3 perguntas que ninguem fez:**

1. A decomposicao real/imaginaria da Selberg quadratica generaliza para cubicos e quarticos monicos, com cada estrato de fatoracao contribuindo em uma unica classe de fase `rho(D)`?
2. O fato de `Se_irred` ser puramente imaginaria significa que a parte irredutivel carrega exatamente a informacao do sinal de `B` em `Jrho = A+Bi`, que a parte split nao ve?
3. Existe uma involucao natural no locus irredutivel (conjugacao de Frobenius nas raizes em `F_{p^2}`) que emparelha termos `+i` e `-i` e explica o valor exato de `Im(Se_full)` como soma de Jacobsthal?

**Conexao inesperada mais promissora:** usar a parte imaginaria `Im(Se_full) = -2AB` (observada nos dados: por exemplo `p=13`: `Jrho=(3,-2)`, `Im(Se_full)=12=-2*3*(-2)`) como segunda equacao independente para extrair `A` e `B` separadamente de somas combinatorias reais.
**Por que pode ser real:** `Se_full = conj(Jrho^2)` implica `Im(Se_full) = -2AB` exatamente; uma contagem combinatoria cuja assinatura seja a parte imaginaria daria acesso ao sinal de `B`, que nenhuma contagem simetrica atual distingue.
**Teste minimo:** procurar uma soma ordenada antissimetrica em `(x,y)` cujo valor seja `Im(Se_full)` e validar contra `-2AB` nos mesmos 21 primos.
**Custo estimado:** baixo.

---

## [18 Jul 2026] - Promocao R3 da identidade global J(p)=2u por composicao e lema de paridade interno

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para a identidade global
* **Hipotese:** Com os seis elos R3 fechados, `J(p)=sum chi(x(x-1)y(y-1)(x-y))=2u` segue por composicao, desde que a paridade `Re(Jrho)` impar seja provada sem depender de citacao externa.
* **Predicao:** A contagem direta de `J(p)`, o valor composto `2Re(Jrho^2)` e o valor fechado `2u` devem coincidir para todos os primos `p == 1 mod 4` abaixo de 500, e o mecanismo do lema de paridade (`rho(1/4)=chi(2)`, `Jrho - chi(2)` divisivel por 2 em `Z[i]`) deve valer em todos.
* **Implementacao/Teste:** Nova prova interna do lema de paridade: o emparelhamento `x <-> 1-x` em `J(rho,rho)` tem unico ponto fixo `x=1/2` com termo `rho(1/4)=chi(2)=+-1`, logo `Jrho=2S+chi(2)` com `S` em `Z[i]`, forcando `Re(Jrho)` impar e `Im(Jrho)` par; a unicidade da representacao por dois quadrados fecha `|A|=a`, `|B|=b`. Criada validacao ponta a ponta em 44 primos.
* **Arquivos:** `teorias/prova_composicao_j_2u_v1.md`; `validacoes/validacao_composicao_j_2u_end_to_end.py`; `resultados/validacao_composicao_j_2u_end_to_end.txt`; `teorias/prova_formal_beta_j_2u_v1.md` (marcada superada); `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 44/44 primos `p < 500`. Todas as igualdades e paridades exatas; zero falhas.
* **Status:** `J(p)=2u` promovida a R3. A congruencia mais fina `A == -1 mod 4` nao e usada na prova e permanece como pendencia bibliografica apenas para normalizacoes com sinal.
* **Motivo:** A antiga dependencia externa (Lema 2 da nota beta) foi substituida por prova interna autocontida; o Lema 1 (ponte quartica global) esta fechado pela cadeia Selberg de seis elos R3 auditados isoladamente.
* **Red Team:** A validacao ponta a ponta compara contagem direta com valor fechado, detectando qualquer descasamento de convencao acumulado entre elos. A escolha `rho` vs `rho^-1` foi verificada como irrelevante. Promocao e sobre validade, nao originalidade: `J=2u` pode existir em Jacobsthal e sucessores; busca de precedencia adicionada a fila.
* **Deve repetir?** Nao, salvo mudanca de convencao de caracteres.
* **Proximo passo:** Retomar `teorias/prova_beta_orbitas_corretivas_c3_gamma.md` e fechar simbolicamente as identidades restantes das 5 orbitas corretivas (`-12-6u`, `-24-12u`), agora que a pece auxiliar `J=2u` e R3; alvo final: prova completa de `S_T5 = 15T5 - 42u - 84`.
* **Transferencia possivel:** O truque do ponto fixo de involucao para paridades em `Z[i]` e reutilizavel para fixar paridades de somas de Jacobi de ordem maior em `c_6/W_3`, onde congruencias de normalizacao serao necessarias de novo.

### Deteccao de Anomalias

Nenhuma anomalia. O termo do ponto fixo `rho(1/4)` coincidiu com `chi(2)` em todos os 44 primos, cobrindo os dois casos `chi(2)=+1` (`p == +-1 mod 8`) e `chi(2)=-1`.

### Exploracao Proativa

**Resultado obtido:** a identidade auxiliar central das orbitas corretivas de `c_3(Gamma)` esta fechada em R3 com prova totalmente interna.

**3 perguntas que ninguem fez:**

1. O mesmo emparelhamento `x <-> 1-x` fixa paridades de `J(rho,rho^k)` para caracteres de ordem 8, antecipando as normalizacoes que `c_6/W_3` vai exigir?
2. As identidades restantes das orbitas corretivas (`-12-6u`, `-24-12u`) podem ser reescritas como partes reais de somas de Selberg quadraticas menores, reutilizando a decomposicao split/irredutivel em vez de novas expansoes ad hoc?
3. A cadeia inteira `J -> Selberg -> 3F2 -> Jacobi` e um caso da filosofia "toda contagem simetrica real e parte real de um objeto quartico"; a parte imaginaria `-2AB` tem contraparte combinatoria em `P_p`?

**Conexao inesperada mais promissora:** reutilizar a decomposicao split/irredutivel como maquina geral: contagens reais = partes reais de somas sobre polinomios monicos com peso `rho(D)`.
**Por que pode ser real:** funcionou exatamente para `J`; as somas das orbitas corretivas restantes tem a mesma estrutura `chi(quadratico em duas variaveis)`.
**Teste minimo:** tentar escrever a orbita corretiva de alvo `-12-6u` como `2Re` de uma soma de Selberg quadratica com pesos deslocados e validar em 15 primos.
**Custo estimado:** medio.

---

## [18 Jul 2026] - Precedencia de J=2u: valor conhecido, com leitura modular de peso 3 (16.3.c.a)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 documental (precedencia)
* **Hipotese:** A identidade `J=2u`, recem promovida a R3, pode ter precedente direto na literatura de Jacobsthal/ciclotomia de ordem 4 e na trilha K4 de Paley.
* **Implementacao/Teste:** Busca externa por K5/Jacobsthal e releitura dirigida do texto local de Dawsey-McCarthy 2020, incluindo Lemma 3.5, Secao 8 e bibliografia.
* **Arquivos:** `referencias/PRECEDENCIA_C5_T5.md` (nova secao); `teorias/prova_composicao_j_2u_v1.md` (limitacao de precedencia atualizada); `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Tres achados verificaveis. (1) O valor `2Re(J(chi4,chi4)^2)=2x^2-2y^2` e conhecido: Dawsey-McCarthy 2020, Lemma 3.5(2), citando Katre-Rajwade 1987 Props 1 & 2 (PDF ja no lab; a transcricao seletiva agora tem alvo exato). (2) `2u = alpha(p)`, o p-esimo coeficiente da newform CM de peso 3 `eta(4z)^6` em `S_3(Gamma_0(16),(-4/.))` (LMFDB 16.3.c.a), com Corolario 8.1 expressando `K_4(G(p))` via `alpha(p)` - a "escada de pesos" ja toca peso 3 na camada K4, mas por forma CM. (3) A ponte soma-dupla `J_ordered=2Re(Jrho^2)` provavelmente e lema interno de Evans-Pulham-Sheehan 1981, cuja formula K4 contem `4y^2`; fonte primaria segue nao obtida. Busca externa por formula K5 de Paley continuou negativa (literatura para em K3/K4; contar k-cliques de ordem maior segue problema aberto).
* **Status:** `J=2u` reclassificado como resultado conhecido em valor e leitura modular; a contribuicao interna e a rota de prova (Selberg quadratica + split/irredutivel + lema de paridade por ponto fixo) e a maquina de auditoria, reutilizaveis em `c_6/W_3`.
* **Motivo:** Regra do lab: distinguir filosofia conhecida, formula conhecida e formula validada internamente. Aqui a formula e conhecida; a rota e o metodo nao foram encontrados na literatura consultada.
* **Red Team:** A conclusao "conhecido" e mais segura que a anterior "possivelmente conhecido"; o risco agora e o inverso - subestimar a novidade da rota. Nao reivindicar originalidade da rota sem conferir a prova interna de EPS 1981.
* **Deve repetir?** Sim, quando EPS 1981 for obtido.
* **Proximo passo:** Voltar ao item 1 da fila: fechar simbolicamente as orbitas corretivas restantes de `c_3(Gamma)` usando a maquina split/irredutivel; em paralelo, obter EPS 1981.
* **Transferencia possivel:** O fato de `K_4` ja se expressar por um coeficiente de peso 3 CM (16.3.c.a) da um alvo de controle para `c_6/W_3`: qualquer candidato modular para `W_3(p)` deve primeiro ser separado da componente CM conhecida antes de reivindicar conteudo nao-CM (ex.: 20.3.d.a).

### Deteccao de Anomalias

Nenhuma anomalia computacional; sessao documental. A observacao estrutural relevante: a forma 16.3.c.a e CM por `Q(i)`, exatamente o corpo dos `J(chi4,chi4)` - a aparicao de peso 3 na camada K4 e "abeliana/CM", compativel com a expectativa de que conteudo genuinamente novo em `c_6/W_3` deva ser nao-CM.

### Exploracao Proativa

**Resultado obtido:** a identidade auxiliar `J=2u` foi ancorada na literatura e ganhou leitura modular de peso 3 CM.

**3 perguntas que ninguem fez:**

1. O residuo `W_3(p)` de `c_6`, apos subtrair a componente CM 16.3.c.a (que ja sabemos presente via `u` e `u^2`), fica mais proximo de um unico coeficiente nao-CM como 20.3.d.a?
2. A cadeia Selberg do lab, aplicada a cubicos monicos em vez de quadraticos, produz os analogos de peso mais alto que EPS nunca precisou?
3. Os coeficientes `alpha(p)=2u` de 16.3.c.a aparecem em TODAS as camadas `c_k` (k>=4) como "esqueleto CM", com pesos crescentes entrando apenas nos residuos?

**Conexao inesperada mais promissora:** usar 16.3.c.a como "forma de controle" para red team de qualquer identificacao modular futura de `W_3(p)`.
**Por que pode ser real:** `u` e polinomios em `u` geram a parte CM; um ajuste espurio de `W_3` contra uma forma nao-CM seria detectado se a mesma qualidade de ajuste aparecer contra a componente CM conhecida.
**Teste minimo:** quando houver serie `W_3(p)`, regredir contra `{1, p, p^2, u, u^2, alpha(p)}` antes de qualquer comparacao com 20.3.d.a.
**Custo estimado:** baixo.

---

## [19 Jul 2026] - Fechamento das identidades auxiliares das 5 orbitas corretivas de c3(Gamma)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para os lemas isolados; orbitas corretivas sobem de R1 para R2
* **Hipotese:** As identidades pendentes das orbitas corretivas (`sum peso(v)a_v = -2-2u`, somas em `v,t`, bordas `-2`) reduzem-se a momentos lineares elementares de `a_v` mais o `J=2u` ja R3, e a "soma cubica" da orbita 2 nao e uma identidade independente.
* **Predicao:** (a) `sum_(v!=0,1) a_v = -2` com `a_0=a_1=1`; (b) `sum chi(v)a_v = -2`; (c) `sum chi(v(v-1))a_v = -2u`; (d) bordas `-2` via `J(chi,chi)=-1`; (e) o monomio da orbita 2 coincide termo a termo com o da orbita 1 sob `(x,y,z)->(1-x,1-y,1-z)`.
* **Implementacao/Teste:** Provas formais curtas: Lema 0 (soma quadratica completa `sum chi(Ax^2+Bx+C)=-chi(A)`), Lemas B/C por ortogonalidade e `J(chi,chi)=-chi(-1)`, Lema D como corolario de `J=2u` (expandir `a_v` reproduz exatamente `J_ordered`), Proposicao E pela involucao afim que permuta os 9 fatores com fator `chi(-1)^3=1`. Auditor independente: Lema 0 exaustivo sobre todos os `(A,B,C)` em 6 primos; lemas e montagem em 20 primos; involucao termo a termo em 5 primos.
* **Arquivos:** `teorias/prova_momentos_lineares_av_v1.md`; `validacoes/auditoria_momentos_lineares_av.py`; `resultados/auditoria_momentos_lineares_av.txt`; `teorias/prova_beta_orbitas_corretivas_c3_gamma.md` (status atualizado para R2); `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em todos os blocos. A montagem lemma-based recuperou `parte linear = -2-2u`, `borda = -2`, `representante = -4-2u` para as orbitas 1 e 4, nas duas formas (colapsada em `w` e soma dupla em `v,t`), e a soma das 5 orbitas da `-84-42u` exatamente.
* **Status:** Todas as identidades auxiliares das orbitas corretivas estao provadas. O que resta para R3 pleno de `soma_21_corretivos = -84-42u` e a contabilidade formal das reparametrizacoes (`y=xv`, `z=xt`, bordas `chi(f)^2`), hoje validada contra soma direta tripla em primos pequenos.
* **Motivo:** Os valores de cada peca sao agora teoremas; a pendencia restante e de bookkeeping, nao de identidade.
* **Red Team:** A involucao da orbita 2 depende de `chi(-1)=1`; fora de `p == 1 mod 4` as orbitas 1 e 2 diferem por sinal. A descoberta de que a orbita 2 nao era identidade independente elimina uma frente de trabalho que a nota beta listava como pendente - red team positivo contra esforco redundante.
* **Deve repetir?** Nao para os lemas; sim para a contabilidade formal das reparametrizacoes.
* **Proximo passo:** Item 1 da fila: formalizar a contabilidade das reparametrizacoes das orbitas; depois atacar o bloco `15T5`.
* **Transferencia possivel:** O par (Lema 0 + momentos lineares de `a_v`) e a caixa de ferramentas minima para qualquer expansao monomial futura; em `c_6/W_3`, os analogos serao momentos de `a_v` com pesos quarticos, e o mesmo padrao de involucoes afins deve ser testado antes de tratar orbitas como independentes.

### Deteccao de Anomalias

Nenhuma anomalia. A unica surpresa foi estrutural e positiva: a orbita 2 e imagem afim da orbita 1, o que a nota beta nao havia registrado (tratava como "companheira transladada/complementar", nao como igualdade termo a termo).

### Exploracao Proativa

**Resultado obtido:** as 5 orbitas corretivas colapsam em 2 identidades geometricas (orbitas 1=2, 4=5, mais a 3), todas alimentadas pelos mesmos 4 lemas.

**3 perguntas que ninguem fez:**

1. O grupo afim gerado por `(x,y,z)->(1-x,1-y,1-z)` e translacoes age sobre os 512 monomios; quantas das 28 assinaturas colapsam sob essa acao maior que `S_3`?
2. Os 15 monomios do bloco `T5` tambem se emparelham sob a involucao afim, reduzindo a prova simbolica pendente de 4 orbitas para menos representantes?
3. O padrao "peso c(1+c) = c+1" que converte restricoes `chi^2` em somas de dois momentos e um mecanismo geral para trocar bordas por momentos completos?

**Conexao inesperada mais promissora:** aplicar o grupo afim completo (nao so `S_3`) a expansao dos 512 monomios antes da prova do bloco `15T5`.
**Por que pode ser real:** a acao afim ja colapsou 2 das 5 orbitas corretivas sem custo; o bloco `T5` tem simetrias compativeis (os fatores sao os mesmos 9).
**Teste minimo:** computar as orbitas dos 15 monomios `T5` sob o grupo gerado por `S_3`, `(x,y,z)->(1-x,1-y,1-z)` e translacao, e contar representantes.
**Custo estimado:** baixo.

---

## [19 Jul 2026] - Descoberta: cada monomio do bloco T5 vale T5(p); prova formal para 9 dos 15

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para os 9 monomios das orbitas G1/G2; R1 numerico para os 15
* **Hipotese (inicial):** sob o grupo afim `G = S3 x {id, t->1-t}` (ordem 12), as 4 orbitas `S3` dos 15 monomios `T5` colapsam em menos orbitas.
* **Predicao:** as orbitas de representantes `x*y*y-1*z*z-1*x-y*x-z` e `x-1*y*y-1*z*z-1*x-y*x-z` se fundem sob `sigma: t->1-t`; total 3 orbitas G.
* **Implementacao/Teste:** acao de `sigma` e `S3` sobre mascaras de 9 fatores; verificacao numerica por soma direta tripla restrita em passada unica; depois prova formal e auditor dedicado.
* **Arquivos:** `validacoes/validacao_grupo_afim_15_monomios_t5.py`; `resultados/validacao_grupo_afim_15_monomios_t5.txt`; `teorias/prova_monomios_t5_g1_g2_v1.md`; `validacoes/auditoria_monomios_t5_g1_g2.py`; `resultados/auditoria_monomios_t5_g1_g2.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Colapso 4->3 confirmado (tamanhos 3, 6, 6). **Descoberta alem da predicao:** as somas das tres orbitas coincidem entre si e com `T5(p)` - cada um dos 15 monomios vale exatamente `T5(p)`, verificado 15/15 em 8 primos (`p=13..73`). Em seguida, prova formal para G1 e G2 (9 monomios): fixado `x`, o par `(y,z)` desacopla e `sum_{y!=z} f(y)f(z) = (sum f)^2 - sum f^2 = a_x^2 - (p-3)`; com os pesos `chi(x)` (G2) e `chi(x(x-1))` (G1), os totais fecham em `T5` usando o twist novo `a_{1/v} = chi(v)a_v` (Lema T) e a troca de peso `sum chi(v(v-1))a_v^2 = sum chi(v)a_v^2` (Lema W). Auditoria 8/8 primos, incluindo os passos internos para todo `x`.
* **Status:** 9/15 monomios do bloco `T5` promovidos a R3 individualmente. A afirmacao antiga "as 4 orbitas somam 15T5" foi substituida pela forma forte "cada monomio = T5", que e o enunciado certo a provar.
* **Motivo:** A igualdade individual e mais forte e mais simples de provar que a agregada; o desacoplamento em `x` reduz cada monomio G1/G2 a momentos ja controlados.
* **Red Team:** A igualdade entre orbitas G distintas nao e explicada pela simetria G (elas sao orbitas separadas) - e um fato adicional que a prova de G1/G2 confirma por calculo direto, mas que para G3 permanece conjectural ate a prova. O passo `sum f^2 = p-3` exige `0,1,x` distintos; a exclusao `x != 0,1` vem do dominio.
* **Deve repetir?** Nao para G1/G2; sim para G3 quando a prova sair.
* **Proximo passo:** Provar a orbita G3 (rep `x*x-1*y-1*z*x-y*x-z*y-z`): a soma em `x` e quartica, `sum_x chi(x(x-1)(x-y)(x-z)) = -1 - a(E_{y,z})`, e a soma dupla restante fibra no cross-ratio - mesma maquinaria dos elos `N_D` R3.
* **Transferencia possivel:** O truque `(sum f)^2 - sum f^2` converte restricoes de colisao (`y != z`) em momentos quadraticos - e o mecanismo exato pelo qual cliques geram segundos momentos de Frobenius. Em `c_6`, colisoes triplas devem gerar `(sum f)^3 - 3(sum f)(sum f^2) + 2(sum f^3)`, prevendo momentos cubicos e a entrada de peso 3 nao-CM.

### Deteccao de Anomalias

**Contexto:** teste de colapso de orbitas sob o grupo afim.
**O que era esperado:** somas iguais dentro de cada orbita G; valores distintos entre orbitas.
**O que foi observado:** as tres orbitas G tem a MESMA soma, igual a `T5(p)`, em todos os primos testados.
**Por que isso e estranho:** nao ha simetria evidente ligando orbitas G distintas; a igualdade atravessa classes de simetria.
**Possiveis explicacoes:** (1) coincidencia finita - enfraquecida por 8 primos e pela prova formal de G1/G2; (2) uma bijecao oculta adicional (alem de G) entre os dominios; (3) todos os monomios sao avaliacoes diferentes do mesmo objeto geometrico (momento da familia de Legendre), e a igualdade e o conteudo real do bloco `T5`.
**Teste para distinguir:** provar G3; se a prova de G3 tambem terminar em `T5` sem usar bijecao com G1/G2, a explicacao (3) prevalece.
**Nivel:** Anomalia estrutural positiva - virou a hipotese de trabalho.

### Exploracao Proativa

**Resultado obtido:** o bloco `15T5` deixou de ser um agregado de regressao e virou 15 identidades individuais, 9 ja provadas.

**3 perguntas que ninguem fez:**

1. A formula de inclusao-exclusao de ordem 3 preve exatamente quais momentos cubicos de `a_v` aparecem em `c_6` - da para derivar a lista de monomios de `c_4(Gamma')` antes de expandir os `2^14` termos?
2. O twist `a_{1/v}=chi(v)a_v` e a involucao `v->1-v` geram a acao de `S_3` no lambda da curva de Legendre; os pesos `chi(v)`, `chi(v-1)`, `chi(v(v-1))` sao um sistema completo de representantes dos twists - isso classifica TODOS os segundos momentos possiveis?
3. A igualdade entre orbitas G distintas sugere uma "rigidez de momentos": qualquer monomio com assinatura `(vertex>=4, pair>=2)` contendo um par desacoplavel vale automaticamente `T5`?

**Conexao inesperada mais promissora:** a pergunta 1 - prever a estrutura de `c_6` pela combinatoria de inclusao-exclusao antes de qualquer expansao bruta.
**Por que pode ser real:** em `c_5`, o segundo momento entrou exatamente pelo termo `-sum f^2` da colisao dupla; em `c_6` ha colisoes triplas e o padrao combinatorio e forcado.
**Teste minimo:** derivar simbolicamente a expansao de `c_4(Gamma)` (4-cliques na vizinhanca comum) so pela inclusao-exclusao e comparar com a contagem direta em 3 primos.
**Custo estimado:** medio.

---

## [19 Jul 2026] - Fusao dos labs: c6_paley_modular absorvido como exploratorio_c6

* **Frente:** operacional (organizacao do lab), sem conteudo matematico novo.
* **Nivel de rigor:** N/A - nenhuma alegacao foi criada, alterada ou promovida.
* **Motivacao:** os dois labs eram o mesmo programa (k-cliques de `P_p` como momentos verticais de familias de Legendre), atacado por metodos diferentes: prova formal aqui, regressao/LOOCV la.
* **Implementacao:** `git mv` do lab inteiro para `exploratorio_c6/`, preservando sua estrutura interna (`codigo/`, `orbit_structure/`, `LOG.md`, `README.md`). Decisao do autor: manter o nome `sato_tate_vertical_cliques` e preservar a subarvore intacta em vez de redistribuir nas pastas deste lab.
* **Verificacao de integridade:** 240 arquivos rastreados movidos, todos como rename `R100` (conteudo byte-a-byte identico); 241 em disco (1 e `__pycache__` ignorado). Contagens conferem com a origem. Nenhum arquivo editado, renomeado ou descartado.
* **Referencias atualizadas:** 46 arquivos, 69 referencias no total - 12 scripts de `langlands_geometric_bridge/validacoes/`, 34 scripts de `labs_archive/c7_paley_modular/`, e docs de 4 labs. Verificacao final: 74/74 caminhos citados apontam para alvos existentes; zero referencias ao caminho antigo no repo.
* **Defeito pre-existente encontrado e corrigido:** os `BASE_DIR` desses 46 scripts apontavam para a RAIZ do lab c6, mas os dados sempre estiveram em `codigo/`. Provado contra `HEAD` anterior a fusao: os scripts ja falhariam em `load_data()` antes do move. Reapontados para `exploratorio_c6/codigo`; `stepwise_W3.py` agora executa ate o fim (exit 0, carrega 19 primos) - antes era impossivel.
* **Erro proprio detectado e revertido:** a primeira tentativa de edicao usou `Set-Content -Encoding utf8` do PowerShell 5.1, que injetou BOM em 12 arquivos `.py` e inflou o diff (ate +14/-14 linhas). Revertido com `git checkout` e refeito por substituicao em nivel de bytes: resultado final e exatamente 1 linha alterada por arquivo, zero BOM.
* **Gate de rigor preservado:** `c_6/W_3` continua BLOQUEADO. A subarvore recebeu cabecalho de status declarando que e R1-R2 com retratacoes (`invH*u`, `P1_sq`, `tw_quad`, `T1^2/p` espurios com 82 primos; e o registro de H-002 do `langlands_geometric_bridge` de que as "formulas exatas" de `W_3` por `3F2`/newforms eram sobreajuste). Regra nova em `preparacao_c6_w3_bloqueada.md`: nenhum valor de la entra numa prova da raiz sem revalidacao R0-R4, e qualquer serie reusada passa antes pelo controle CM `{1,p,p^2,u,u^2,alpha(p)}`.
* **Regressao:** as 4 auditorias da raiz foram reexecutadas apos a fusao; todas `PASSOU`, exit 0.
* **Risco assumido:** proximidade fisica entre material provado e material ajustado aumenta a chance de promocao acidental. Mitigado por cabecalho de status na subarvore, tabela de rigor no README, nota no scheduler e regra explicita no arquivo de bloqueio.
* **Proximo passo:** inalterado - item 1 da fila (orbita G3 do bloco `T5`). A fusao nao muda a fila de pesquisa.

---

## [20 Jul 2026] - Fechamento da orbita G3 e do bloco 15T5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para os 6 monomios da orbita G3; bloco `15T5` fechado em R3 quando combinado com S1-66.
* **Hipotese:** O representante G3 `x*x-1*y-1*z*x-y*x-z*y-z` tambem vale `T5(p)`, embora nao seja ligado a G1/G2 pela simetria afim `G`.
* **Predicao:** Fixando `(y,z)`, a soma em `x` deve reduzir a uma soma quartica de Legendre com `lambda = y(1-z)/(y-z)`; a soma dupla restante deve fibrar em `lambda` e produzir `sum chi(lambda-1)a_lambda^2 + p - 3 = T5(p)`.
* **Implementacao/Teste:** Prova formal por cross-ratio: `sum_x chi(x(x-1)(x-y)(x-z)) = -1 - chi(y-z)a_lambda`; parametrizacao da fibra `z = y(1-lambda)/(y-lambda)` com `p-3` pontos; pesos fibrados `chi((y-1)z(y-z)) = chi(1-lambda)` e `sum_y chi((y-1)z) = -chi(1-lambda)a_lambda`; uso do Lema W para trocar `chi(lambda-1)` por `chi(lambda)`. Auditoria independente checou a identidade quartica para todos os pares `(y,z)`, a bijecao das fibras, os dois termos fibrados, a soma direta de `S_475` e os 6 masks G3.
* **Arquivos:** `teorias/prova_monomios_t5_g3_v1.md`; `validacoes/auditoria_monomios_t5_g3.py`; `resultados/auditoria_monomios_t5_g3.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 11/11 primos `p == 1 mod 4` (`13..101`). Todos os 6 monomios G3 tiveram soma direta restrita igual a `T5(p)`. Com S1-66, cada um dos 15 monomios do bloco `T5` vale individualmente `T5(p)`, logo o bloco agregado e `15T5`.
* **Status:** G3 promovida a R3. O bloco `15T5` esta fechado; falta apenas a contabilidade formal dos 21 corretivos para promover a formula completa `S_T5 = 15T5 - 42u - 84`.
* **Motivo:** A prova elimina a ultima parte conjectural do bloco `T5` e explica a igualdade entre orbitas G distintas como manifestacao da mesma familia de Legendre via fibra de cross-ratio, nao como coincidencia numerica.
* **Red Team:** Escopo depende de `p == 1 mod 4` e `chi(-1)=1`. A auditoria separa os passos para reduzir risco de uma soma direta mascarar erro de parametrizacao. Originalidade nao foi reivindicada; a busca de precedencia para decomposicoes monomiais de `K_5(P_p)` segue aberta.
* **Deve repetir?** Nao para G3 no escopo atual; repetir apenas se a convencao de `a_v` ou do dominio restrito mudar.
* **Proximo passo:** Formalizar a contabilidade das 21 orbitas corretivas e consolidar a prova completa de `S_T5 = 15T5 - 42u - 84`.
* **Transferencia possivel:** A fibra de cross-ratio converte um monomio com tres diferencas em segundo momento de Legendre. Em `c_6`, monomios com mais diferencas podem exigir fibras de configuracoes de quatro pontos e devem ser atacados por cross-ratio antes de qualquer expansao bruta.

### Deteccao de Anomalias

Nenhuma anomalia computacional. A anomalia estrutural anterior foi resolvida: G3 nao e simetrica a G1/G2, mas fibrationa para o mesmo segundo momento `T5`.

### Exploracao Proativa

**Resultado obtido:** o bloco `15T5` foi fechado por duas maquinas complementares: desacoplamento `(sum f)^2 - sum f^2` para G1/G2 e fibra de cross-ratio para G3.

**3 perguntas que ninguem fez:**

1. A classificacao dos 512 monomios por "tipo de maquina" (desacoplamento, cross-ratio, momento linear, borda) reduz a prova completa a uma tabela de quatro lemas?
2. Em `c_6`, as configuracoes de quatro pontos geram diretamente momentos cubicos de Legendre ou entram como tracos de superficies antes de reduzir a curvas?
3. A igualdade individual dos 15 monomios sugere uma rigidez por acao de `PGL_2(F_p)` que poderia provar familias inteiras de monomios de uma vez?

**Conexao inesperada mais promissora:** classificar os monomios por maquina de reducao, nao por mascara bruta.
**Por que pode ser real:** G1/G2 e G3 tinham mascaras diferentes, mas ambas reduziram ao mesmo momento por mecanismos estruturais simples.
**Teste minimo:** pegar os 21 corretivos ja avaliados e etiquetar cada orbita com a maquina usada (`momento linear`, `borda`, `involucao afim`) antes de escrever a prova final.
**Custo estimado:** baixo.

---

## [20 Jul 2026] - Contabilidade formal dos 21 corretivos sem T5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para `soma_21_corretivos = -84 - 42u`.
* **Hipotese:** Os 21 monomios corretivos sem `T5` se agrupam em 5 orbitas `S3`, e a preservacao explicita das restricoes `chi(f)^2` fecha a soma em `-84 - 42u`.
* **Predicao:** As orbitas devem valer `O1=O2=-24-12u` e `O3=O4=O5=-12-6u`; o total deve ser `-84-42u`.
* **Implementacao/Teste:** Criada prova final `teorias/prova_orbitas_corretivas_21_v1.md`, combinando os lemas R3 de `prova_momentos_lineares_av_v1.md` com a contabilidade das bordas. Criada auditoria independente que checa: orbitas `S3` disjuntas cobrindo 21 masks; somas diretas por Hadamard/contagem de sinais; decomposicoes de O1, O3, O4/O5; involucao afim `O2=O1`; total agregado.
* **Arquivos:** `teorias/prova_orbitas_corretivas_21_v1.md`; `validacoes/auditoria_contabilidade_21_corretivos.py`; `resultados/auditoria_contabilidade_21_corretivos.txt`; `teorias/prova_beta_orbitas_corretivas_c3_gamma.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 11/11 primos `p == 1 mod 4` (`13..101`). As cinco orbitas bateram com os valores fechados, e o total direto dos 21 masks foi exatamente `-84 - 42u`.
* **Status:** 21 corretivos promovidos a R3. A nota beta foi marcada como historica/superada para este ponto.
* **Motivo:** A pendencia nao era mais de identidade, mas de bookkeeping das restricoes. A auditoria detectaria exatamente o erro antigo de tratar `chi(f)^2` como `1` sem remover bordas.
* **Red Team:** A prova depende de `chi(-1)=1`; fora de `p == 1 mod 4`, a involucao `O2=O1` pode mudar sinal. O complemento dos 512 monomios ainda nao esta coberto por esta prova.
* **Deve repetir?** Nao no escopo atual; repetir se mudar a convencao do dominio restrito ou dos masks.
* **Proximo passo:** Consolidar a prova `S_T5 = 15T5 - 42u - 84`, combinando S1-66/S1-67 com S1-68 e auditando as 36 masks agregadas.
* **Transferencia possivel:** Para `c_6/W_3`, as bordas `chi(f)^2` devem ser tratadas como restricoes de dominio desde o primeiro dia; do contrario, constantes e termos CM podem ser deslocados sem alterar a aparencia assintotica.

### Deteccao de Anomalias

Nenhuma anomalia nova. A principal fragilidade historica foi confirmada como risco real: remover as restricoes `chi(f)^2` desloca constantes de borda.

### Exploracao Proativa

**Resultado obtido:** os 36 monomios das assinaturas que carregam `T5` agora se separam em dois blocos R3: `15T5` e `-84-42u`.

**3 perguntas que ninguem fez:**

1. O complemento dos 512 monomios tambem se decompÃµe em maquinas pequenas (`L0`, momentos lineares, cross-ratio), ou exige um novo tipo de soma?
2. A parte `-42u` dos corretivos e a parte `15T5` podem ser vistas como projecoes ortogonais de uma mesma representacao de `PGL_2(F_p)`?
3. Em `c_6`, quais termos de borda geram componente CM antes de aparecer qualquer forma modular nao-CM?

**Conexao inesperada mais promissora:** tratar bordas como fonte de componentes CM previsiveis.
**Por que pode ser real:** aqui as bordas geraram exatamente constantes e multiplos de `u`, sem tocar `T5`.
**Teste minimo:** antes de usar dados de `exploratorio_c6`, separar nos masks de `c_6` a contribuicao dos termos com bordas dominantes e regredir primeiro contra `{1,p,p^2,u,u^2}`.
**Custo estimado:** medio.

---

## [20 Jul 2026] - Consolidacao de S_T5 nas 36 masks centrais

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para `S_T5 = 15T5 - 42u - 84` no escopo das 36 masks centrais.
* **Hipotese:** As 36 masks das assinaturas `(4,3)`, `(5,2)` e `(6,2)` sao a uniao disjunta do bloco `15T5` (S1-66/S1-67) com os 21 corretivos (S1-68).
* **Predicao:** A soma direta das 36 masks deve ser `15T5 - 42u - 84`, com subtotal `15T5` nas 15 masks `T5` e subtotal `-84-42u` nas 21 masks corretivas.
* **Implementacao/Teste:** Criada prova de composicao `teorias/prova_ST5_36_monomios_v1.md`. Criada auditoria independente por contagem de padroes de sinais/Hadamard, sem importar os validadores anteriores, checando particao `15+21=36`, cada mask `T5 = T5(p)`, subtotal corretivo e total agregado.
* **Arquivos:** `teorias/prova_ST5_36_monomios_v1.md`; `validacoes/auditoria_ST5_36_monomios.py`; `resultados/auditoria_ST5_36_monomios.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 15/15 primos `p == 1 mod 4` (`13..149`). A particao passou; todos os subtotais e o total direto das 36 masks bateram exatamente.
* **Status:** `S_T5 = 15T5 - 42u - 84` promovida a R3 para as 36 masks centrais.
* **Motivo:** A prova agora e composicao de tres blocos R3 independentes: G1/G2, G3 e 21 corretivos. A auditoria reduz o risco de erro de particao ou mask duplicada.
* **Red Team:** A promocao nao cobre o complemento das 512 masks, apenas o bloco central onde aparece `T5`. O escopo segue `p == 1 mod 4` e dominio restrito.
* **Deve repetir?** Nao para as 36 masks; repetir se a lista de masks ou a convencao de assinatura mudar.
* **Proximo passo:** Mapear o complemento das 512 masks por maquinas de reducao para decidir se a prova completa de `c_3(Gamma)` pode ser fechada sem nova identidade.
* **Transferencia possivel:** A estrategia "particionar masks por blocos R3 antes de expandir tudo" deve ser obrigatoria em `c_6/W_3`; evita regressao global opaca e deixa cada componente auditavel.

### Deteccao de Anomalias

Nenhuma anomalia nova. A auditoria confirmou que a particao `15+21` cobre exatamente as 36 masks centrais, sem duplicatas.

### Exploracao Proativa

**Resultado obtido:** o bloco central que contem `T5` esta fechado em R3 por composicao modular.

**3 perguntas que ninguem fez:**

1. O complemento das 512 masks tem algum bloco de momento quadratico oculto que cancela antes de aparecer na formula final?
2. A decomposicao `15T5 - 42u - 84` e a primeira linha de uma filtragem por profundidade de colisoes (`T5` = colisao dupla; `u` = borda/Jacobsthal)?
3. O mesmo esquema de masks pode gerar automaticamente candidatos de momentos para `c_6` antes de qualquer ajuste numerico?

**Conexao inesperada mais promissora:** filtragem por profundidade de colisoes.
**Por que pode ser real:** os termos `T5` vieram de momentos quadraticos e os corretivos de bordas/momentos lineares.
**Teste minimo:** classificar as 512 masks por numero de fatores de diferenca e de vertices ausentes, e comparar a classe com o tipo de maquina de reducao ja provada.
**Custo estimado:** baixo.

---

## [20 Jul 2026] - Mapa R1 do complemento das 512 masks

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 diagnostico.
* **Hipotese:** Fora das 36 masks centrais ja fechadas em R3, nao deve haver componente `T5`; o complemento deve ser roteavel por maquinas de baixa ordem (`L0`, momentos lineares, bordas, separacao de vertices e somas triangulares sem momento quadratico).
* **Predicao:** Agrupando as 512 masks por assinatura `(vertex,pair)` e ajustando cada assinatura na base `[p^3,p^2,p,1,u*p,u,T5]`, o coeficiente de `T5` deve aparecer apenas em `(4,3)`, `(5,2)` e `(6,2)`.
* **Implementacao/Teste:** Criado `validacoes/mapa_maquinas_complemento_512.py`, que recompila as somas por contagem de padroes de sinais/Hadamard em 11 primos e rotula cada assinatura por maquina candidata. Criada nota `teorias/mapa_complemento_512_masks_v1_beta.md`.
* **Arquivos:** `teorias/mapa_complemento_512_masks_v1_beta.md`; `validacoes/mapa_maquinas_complemento_512.py`; `resultados/mapa_maquinas_complemento_512.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Controles: `total_masks=512`, `central_masks_R3=36`, `complement_masks=476`, `assinaturas_com_ajuste_falho=[]`, `T5_fora_do_bloco_central=[]`.
* **Resumo por maquina:** `L0` cobre 192 masks; momentos lineares/bordas 126; separavel/Jacobi baixa ordem 64; triangulo com bordas 42; duas diferencas sem `T5` aparente 45; triangulo alto sem `T5` aparente 7.
* **Status:** Mapa R1 concluido. Nao promove o complemento; apenas remove a suspeita imediata de `T5` oculto fora do bloco central.
* **Motivo:** A ausencia de `T5` fora das 36 masks reduz o risco de ter fechado apenas uma parte do momento quadratico. O gargalo passa a ser provar o complemento por orbitas, nao procurar novo momento `T5`.
* **Red Team:** Agrupar por assinatura pode esconder cancelamento entre orbitas. Ajuste finito nao prova ausencia de `T5`; a proxima etapa deve refinar por orbitas `S_3`, especialmente nas classes de maior risco.
* **Deve repetir?** Sim, apos refino por orbitas ou se mudar a base de features.
* **Proximo passo:** Refinar por orbitas `S_3` as 52 masks de maior risco: `(4,2)` com 45 masks e triangulares altas `(5,3),(6,3)` com 7 masks.
* **Transferencia possivel:** Para `c_6/W_3`, este mapa sugere iniciar por assinaturas e detectar o suporte do momento antes de qualquer regressao modular.

### Deteccao de Anomalias

Nenhuma anomalia negativa. Observacao estrutural: a assinatura `(6,3)` tem formula `2u*p - 8u`, ou seja, termo `u*p` sem `T5`; isso e uma classe pequena mas de alto risco para prova, pois combina todos os vertices e todas as diferencas.

### Exploracao Proativa

**Resultado obtido:** o `T5` esta concentrado nas 36 masks centrais; o complemento nao mostra momento quadratico na base testada.

**3 perguntas que ninguem fez:**

1. A assinatura `(6,3)` e um discriminante/volume orientado que mede apenas a componente CM `u*p`?
2. As 45 masks `(4,2)` se decompÃµem em orbitas ja equivalentes a O1/O4 por complementacao de fatores?
3. Existe uma filtragem geral por `pair_count` em que `pair=2` e `pair=3` separam, respectivamente, segundo momento real e componente CM de borda?

**Conexao inesperada mais promissora:** a assinatura `(6,3)` como teste-miniatura para componentes CM de alta densidade.
**Por que pode ser real:** ela usa todos os 9 fatores, mas ainda nao contem `T5`; o resultado `2u*p-8u` sugere cancelamento forte do momento quadratico.
**Teste minimo:** isolar a mask `(6,3)` unica e tentar reparametrizar por cross-ratio ou por `J=2u` com um fator livre gerando o multiplicador `p-4`.
**Custo estimado:** baixo.

---

## [20 Jul 2026] - Refino por orbitas das 52 masks de maior risco

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 diagnostico por orbita.
* **Hipotese:** As 52 masks de maior risco no complemento (`(4,2)`, `(5,3)`, `(6,3)`) se decompÃµem em poucas orbitas `S_3`, sem coeficiente `T5` quando ajustadas por orbita.
* **Predicao:** O refino deve cobrir 52 masks, produzir formulas por orbita na base `[p^3,p^2,p,1,u*p,u,T5]`, e manter `orbitas_com_T5=[]`.
* **Implementacao/Teste:** Criado `validacoes/refino_orbitas_risco_complemento.py`, que agrupa as masks alvo por orbitas `S_3`, recalcula somas por Hadamard em 11 primos e ajusta cada orbita. Criada nota `teorias/refino_orbitas_risco_complemento_v1_beta.md`.
* **Arquivos:** `teorias/refino_orbitas_risco_complemento_v1_beta.md`; `validacoes/refino_orbitas_risco_complemento.py`; `resultados/refino_orbitas_risco_complemento.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Foram encontradas 12 orbitas cobrindo 52 masks; `ajustes_falhos=[]`; `orbitas_com_T5=[]`.
* **Orbitas destacadas:** `(6,3)` e uma unica mask `511`, com formula `2u*p - 8u = 2u(p-4)`; `(5,3)` tem duas orbitas, ambas `-12-6u`; `(4,2)` tem 9 orbitas com formulas sem `T5`.
* **Status:** R1 concluido; nao promove nenhuma orbita do complemento a R3.
* **Motivo:** O refino remove o risco de cancelamento por assinatura esconder `T5` dentro das 52 masks mais perigosas. Agora ha representantes concretos para prova formal.
* **Red Team:** Ajuste finito por orbita ainda nao e prova. A presenca de `u*p` na mask 511 e estruturalmente forte e pode exigir argumento novo, embora pareca derivar de uma fibra livre sobre `J=2u`.
* **Deve repetir?** Sim, quando houver prova de alguma orbita ou se a base de features for alterada.
* **Proximo passo:** Provar a orbita unica `(6,3)`/mask 511: `sum_D chi(produto dos 9 fatores) = 2u(p-4)`.
* **Transferencia possivel:** Em `c_6/W_3`, orbitas unitarias de assinatura maxima podem funcionar como detectores precoces de componentes CM multiplicadas por potencias de `p`.

### Deteccao de Anomalias

**Contexto:** refino por orbitas das masks de maior risco.
**O que era esperado:** formulas sem `T5`; possivelmente muitas orbitas distintas.
**O que foi observado:** apenas 12 orbitas; a unica mask `(6,3)` tem formula `2u(p-4)`.
**Por que isso e estranho:** a mask 511 usa todos os 9 fatores, mas nao gera `T5`; ela parece colapsar para componente CM `u` com uma fibra livre de tamanho `p-4`.
**Possiveis explicacoes:** (1) cancelamento por simetria total; (2) fibra sobre o Jacobsthal `J=2u`; (3) artefato de ajuste finito, embora 11 primos e zero falhas tornem isso menos provavel.
**Teste para distinguir:** derivar mask 511 por uma reparametrizacao que exponha `J=2u` vezes uma fibra de cardinalidade `p-4`.
**Nivel:** anomalia estrutural significativa, mas ainda R1.

### Exploracao Proativa

**Resultado obtido:** as 52 masks mais perigosas nao contÃªm `T5` por orbita, e a maior densidade `(6,3)` aponta para `2u(p-4)`.

**3 perguntas que ninguem fez:**

1. A mask completa 511 e o determinante de uma configuracao de tres pontos em `P^1`, cuja fibra natural tem tamanho `p-4`?
2. As duas orbitas `(5,3)` com `-12-6u` sao exatamente bordas da mask 511 quando um dos seis fatores de vertice e removido?
3. As formulas `(4,2)` sem `u` sao todas casos de Lema 0 iterado, enquanto as com `u` sao sombras de `J=2u`?

**Conexao inesperada mais promissora:** provar 511 primeiro e obter as orbitas `(5,3)` como bordas dela.
**Por que pode ser real:** 511 contem todos os fatores; remover um fator de vertice produz as orbitas `(5,3)`.
**Teste minimo:** fixar `(x,y)` e somar em `z` na mask 511, preservando as bordas, para ver se aparece `J=2u` multiplicado por contagem livre.
**Custo estimado:** baixo.

---

## [20 Jul 2026] - Validacao da retratacao c7, direcionamento e exclusao do arquivo

* **Frente:** operacional/auditoria (recuperacao do arquivo `c7_paley_modular`), sem matematica nova na escada.
* **Nivel de rigor:** validacao de retratacao (Â§29) + regra de processo (Â§44). Nenhum claim promovido.
* **Contexto:** analise externa apontou que a retratacao R3->R0 do c7 (06/jun) nunca chegou ao REGISTRY, que os scripts do arquivo tinham caminhos quebrados, e que o pre-filtro de orbitas (poly puro vs aritmetico) era um ativo enterrado. Pediu-se validar, direcionar e excluir o arquivo apos extrair o relevante.
* **Validacao executada (independente):**
  1. **R-13 confirmada:** REGISTRY vai so ate R-12; a retratacao do c7 esta ausente. O template `c7_independent_audit.py` (recuperado) roda ate o fim: LAYER 1 mostra `c5(Gamma)` por contagem bruta = 0/21 enquanto a orbita `0_rep0x0_sz1` vale milhoes (e `T[0]=(p-2)...(p-6)`), e LAYER 4 confirma a identidade polinomial. Erro semantico, nao estatistico.
  2. **Pre-filtro 1062/11146 re-derivado do dado cru** (`exp16_wht5_results.json`, def. do detector: poly grau<=6 em `p`, res<1e-9): 1062 tautologicas, 11146 aritmeticas. Difere do rotulo gravado `orbitsFittingPoly=513` (classificacao diferente) â€” usar 1062.
  3. **c6 limpo:** detector no dataset `W_3` (34 primos) da 0 tautologicos; `u`, `T5`, `I1..I3` aritmeticos.
* **Arquivos (direcionamento duravel):**
  - `AGENTS.md` Â§44 (Gate de Tautologia Polinomial) â€” novo.
  - `SCHEDULER_PESQUISA.md` â€” bloco GATE DE TAUTOLOGIA na fila de c_6/W_3.
  - `exploratorio_c6/codigo/c7_independent_audit.py` â€” template preservado (git mv do arquivo antes de excluir).
  - `../langlands_geometric_bridge/LOG_PESQUISA.md` â€” direcao para a Frente A (mais exposta).
  - `../inevitabilidade_estrutural_primos_ramsey/LOG.md` â€” nota de processo leve.
  - `../../brain/propostas/P-016_retratacao_c7_gate_tautologia/PROPOSTA.md` â€” atualizada.
* **Exclusao:** `labs_archive/c7_paley_modular` removido apos extrair: (a) template de auditoria (preservado), (b) dado de orbitas (ja em `exploratorio_c6/codigo` desde a fusao), (c) licao+pre-filtro (no detector, na auditoria c6 e no Â§44), (d) retratacao (em P-016). Nada perdido.
* **Pendente de aprovacao do Guilherme (Â§41):** enacao de R-13 no `REGISTRY.md` + `.research/RETRACTIONS.md`. O agente NAO editou o REGISTRY; a linha esta pronta em P-016.
* **Status:** direcionamento aplicado; arquivo excluido; R-13 aguarda enacao.
* **Transferencia possivel:** o par (detector de tautologia + template de auditoria por contagem bruta) e reutilizavel em qualquer frente que ajuste formula para quantidade aritmetica â€” F-08 (Kummer), F-05 (RH), qualquer regressao de invariante.

---

## [20 Jul 2026] - Prova da mask completa 511

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para a orbita unica `(6,3)`/mask `511`.
* **Hipotese:** A mask completa
  `chi(x(x-1)y(y-1)z(z-1)(x-y)(x-z)(y-z))` colapsa para `2u(p-4)` ao somar primeiro em `z` e reparametrizar `(x,y)` pelo cross-ratio `lambda=x(1-y)/(x-y)`.
* **Predicao:** A soma direta tripla deve satisfazer `S_511=2u(p-4)`, e a decomposicao deve bater ponto a ponto com o lema quartico, `J=2u`, e `sum chi(lambda(lambda-1))a_lambda=-2u`.
* **Implementacao/Teste:** Criada a prova `teorias/prova_mask511_completa_v1.md`. Criada auditoria independente `validacoes/auditoria_mask511_completa.py`, recalculando caracteres, `a_lambda`, soma direta, identidade quartica para todos os pares admissiveis, fibras de cross-ratio e decomposicao final.
* **Arquivos:** `teorias/prova_mask511_completa_v1.md`; `validacoes/auditoria_mask511_completa.py`; `resultados/auditoria_mask511_completa.txt`; `teorias/refino_orbitas_risco_complemento_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). Zero falhas na soma direta, na identidade quartica, nas fibras e na decomposicao `-J-(p-3)M=2u(p-4)`.
* **Status:** `S_511=2u(p-4)` promovida a R3 no escopo `p == 1 mod 4`.
* **Motivo:** A prova nao depende de ajuste numerico; o ajuste R1 anterior foi substituido por uma identidade formal curta apoiada por lemas R3 ja existentes.
* **Red Team:** O primeiro teste falhou por confusao de normalizacao: foi usado incorretamente `u` como coeficiente pequeno da representacao por dois quadrados. Corrigido para a convencao do lab, `u=A^2-B^2=J/2`. A auditoria agora deriva `u` por `A^2-B^2` e checa independentemente `J=2u`.
* **Deve repetir?** Nao para a mask `511`; repetir se a convencao de `u` ou de `a_lambda` mudar.
* **Proximo passo:** Provar as duas orbitas `(5,3)` reps `479` e `495`, ambas `-12-6u`, testando se sao bordas/remocoes controladas da mask completa.
* **Transferencia possivel:** A tecnica "somar em uma variavel, converter a quartica em `a_lambda`, e usar fibra de cross-ratio com peso constante" deve ser tentada nas orbitas `(5,3)` antes de abrir uma maquina nova.

### Deteccao de Anomalias

**Contexto:** primeira execucao da auditoria da mask `511`.
**O que era esperado:** `S_511=2u(p-4)` com `u` conforme usado nos validadores anteriores.
**O que foi observado:** falha imediata em `p=13` quando `u` foi tomado como coeficiente pequeno de `p=a^2+b^2`.
**Por que isso e estranho:** a formula global estava correta numericamente; a falha apontou apenas para mistura de convencoes de `u`.
**Possiveis explicacoes:** (1) bug no script de `u`; (2) ambiguidade documental entre `A`, `B` e `u=A^2-B^2`; (3) regressao conceitual se a convencao nao for explicitada.
**Teste para distinguir:** recalcular `u=A^2-B^2`, verificar `J=2u` e repetir a decomposicao completa.
**Nivel:** anomalia leve, corrigida; deve servir como alerta de normalizacao.

### Exploracao Proativa

**Resultado obtido:** a mask de maior densidade `(6,3)` nao carrega `T5`; ela e controlada por `J=2u` via uma fibra de tamanho `p-3` e o termo inicial `-J`.

**3 perguntas que ninguem fez:**

1. As orbitas `(5,3)` sao exatamente residuos de remover um fator de vertice da prova da mask `511`?
2. Existe uma filtragem por numero de raizes fixas na quartica que prediz automaticamente quando aparece `T5`, `J` ou apenas polinomio em `p`?
3. Em linguagem geomÃ©trica, a mask `511` mede o discriminante de cinco pontos em `P^1`; a decomposicao por cross-ratio pode ser uma sombra de uma contagem em moduli `M_{0,5}`?

**Conexao inesperada mais promissora:** bordas da mask `511` como caminho para as orbitas `(5,3)`.
**Por que pode ser real:** os reps `479` e `495` removem fatores de vertice mantendo as tres diferencas, exatamente o tipo de perturbacao que deve trocar `J` por bordas lineares.
**Teste minimo:** decompor reps `479` e `495` pela mesma soma em `z`, listar o peso de fibra em `lambda`, e checar se ele reduz a combinacao dos lemas lineares ja provados.
**Custo estimado:** baixo.

---

## [20 Jul 2026] - Prova das orbitas (5,3) reps 479 e 495

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para as duas orbitas `(5,3)` no dominio restrito `D`.
* **Hipotese:** As orbitas de reps `479` e `495` sao bordas controladas da mask completa: cada representante vale `-4-2u` em `D`, e cada orbita de tamanho 3 vale `-12-6u`.
* **Predicao:** Para rep `479`, a soma completa deve valer `-2-2u`; a borda nao selecionada `z=1` deve valer `2`; portanto a soma restrita deve valer `-4-2u`. Rep `495` deve ser igual por involucao `(x,y,z)->(1-x,1-y,1-z)`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_5_3_479_495_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_5_3_479_495.py`, checando soma completa, momentos lineares, borda `z=1`, reps restritos, orbitas e involucao termo a termo.
* **Arquivos:** `teorias/prova_orbitas_5_3_479_495_v1.md`; `validacoes/auditoria_orbitas_5_3_479_495.py`; `resultados/auditoria_orbitas_5_3_479_495.txt`; `teorias/refino_orbitas_risco_complemento_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). Zero falhas na involucao `479->495`; orbitas `479,503,509` e `495,507,510` bateram `-12-6u`.
* **Status:** Orbitas `(5,3)` promovidas a R3 no dominio restrito `D`.
* **Motivo:** A prova separa explicitamente soma completa e borda do dominio. Isso resolve a diferenca entre o calculo direto completo (`-2-2u`) e o valor do refino restrito (`-4-2u`).
* **Red Team:** O risco principal era comparar objetos diferentes: soma completa em `F_p^3` versus soma no dominio restrito usado pelo Hadamard de sign-patterns. A auditoria agora testa os dois valores e a borda de diferenca.
* **Deve repetir?** Nao para O10/O11; repetir se o refino de masks passar a usar soma completa em vez de dominio `D`.
* **Proximo passo:** Provar as 9 orbitas `(4,2)`, comecando pelas formulas puramente polinomiais (`6p-42`, `3p-21`, `12p-48`, `9p-27`) antes das duas orbitas com `u`.
* **Transferencia possivel:** Para as orbitas `(4,2)`, tratar cada mask como soma completa mais bordas de fatores nao selecionados deve evitar falsas discrepancias com o refino restrito.

### Deteccao de Anomalias

**Contexto:** inicio da prova dos reps `(5,3)`.
**O que era esperado:** o representante individual deveria valer `-4-2u`.
**O que foi observado:** a soma completa inicial de rep `479` valeu `-2-2u`.
**Por que isso e estranho:** o ajuste por orbita salvo no refino indicava `-12-6u`, isto e, `-4-2u` por representante.
**Possiveis explicacoes:** (1) erro no refino; (2) erro na derivacao; (3) diferenca entre soma completa e dominio restrito.
**Teste para distinguir:** medir a borda `z=1` que o dominio restrito exclui, mas a soma completa permite porque `z-1` nao e fator selecionado.
**Nivel:** anomalia metodologica resolvida. A borda vale exatamente `2`.

### Exploracao Proativa

**Resultado obtido:** as duas orbitas `(5,3)` sao controladas por momentos lineares de Legendre mais uma borda constante.

**3 perguntas que ninguem fez:**

1. As orbitas `(4,2)` polinomiais sao apenas somas completas elementares corrigidas por um conjunto pequeno de bordas constantes?
2. As orbitas `(4,2)` com `u` aparecem exatamente quando uma borda deixa um momento `J=2u` sem cancelar?
3. A distincao "soma completa versus dominio restrito" pode ser formalizada como operador de inclusao-exclusao sobre o hipergrafo dos nove fatores?

**Conexao inesperada mais promissora:** usar inclusao-exclusao de bordas como linguagem comum para o complemento inteiro.
**Por que pode ser real:** a discrepancia inteira em O10/O11 foi explicada por uma unica borda de valor `2`.
**Teste minimo:** para cada orbita `(4,2)`, comparar soma completa com soma restrita e listar quais bordas nao selecionadas carregam as correcoes.
**Custo estimado:** baixo.

---

## [20 Jul 2026] - Prova do bloco p-7 nas orbitas (4,2)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para cinco orbitas `(4,2)`: O01, O02, O05, O06 e O07.
* **Hipotese:** As orbitas `(4,2)` com formulas `6p-42` e `3p-21` sao geradas por representantes que valem `p-7` no dominio restrito `D`.
* **Predicao:** Para reps-base `207`, `215` e `222`, a soma em `z` deve decompor a soma em tres componentes universais `[-2, -2, p-3]`, resultando em `p-7`; reps `235` e `237` devem seguir por involucao global.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_4_2_bloco_p7_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_4_2_bloco_p7.py`, que checa as formulas internas em `z`, componentes, valores restritos dos reps, involucoes e totais orbitais.
* **Arquivos:** `teorias/prova_orbitas_4_2_bloco_p7_v1.md`; `validacoes/auditoria_orbitas_4_2_bloco_p7.py`; `resultados/auditoria_orbitas_4_2_bloco_p7.txt`; `teorias/refino_orbitas_risco_complemento_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). Todas as componentes bateram `[-2,-2,p-3]`; O01/O05/O07 bateram `6p-42`; O02/O06 bateram `3p-21`.
* **Status:** Bloco `p-7` promovido a R3.
* **Motivo:** A prova usa uma reducao elementar em `z` no proprio dominio restrito `D`; a auditoria verifica as subidentidades, nao apenas o valor agregado.
* **Red Team:** A primeira versao da auditoria por soma direta repetida ficou lenta demais e foi encerrada; a versao final usa cache de sign-patterns restritos e Hadamard, mantendo a mesma contagem direta para todos os masks. Risco remanescente: a prova escrita ainda deixa as identidades bidimensionais `-2,-2,p-3` como lemas elementares auditados; se a meta for artigo, convem expandir essas tres avaliacoes em linhas completas.
* **Deve repetir?** Nao para O01/O02/O05/O06/O07; repetir se o dominio `D` ou a ordem dos fatores mudar.
* **Proximo passo:** Provar O03 (`12p-48`) e O09 (`9p-27`), depois O04/O08 (`-24-12u`).
* **Transferencia possivel:** O padrao `soma em z -> tres componentes universais` deve ser testado em O03/O09; se aparecerem componentes `p-3` duplicadas, explica os coeficientes `2p-8` e `3p-9` por representante.

### Deteccao de Anomalias

**Contexto:** auditoria do bloco `p-7`.
**O que era esperado:** contagem direta simples encerrar rapidamente.
**O que foi observado:** a versao inicial repetia varreduras triplas para cada mask e ficou lenta demais.
**Por que isso e estranho:** a matematica era simples, mas a implementacao desperdicava tempo de pesquisa.
**Possiveis explicacoes:** custo multiplicado por 5 orbitas, 14 primos e varias chamadas independentes.
**Teste para distinguir:** substituir por uma unica varredura restrita por primo e transformada de Hadamard para obter todos os masks.
**Nivel:** anomalia operacional resolvida.

### Exploracao Proativa

**Resultado obtido:** cinco das nove orbitas `(4,2)` foram reduzidas ao mesmo esqueleto `[-2,-2,p-3]`.

**3 perguntas que ninguem fez:**

1. O03 e O09 sao apenas multiplicidades maiores do mesmo componente `p-3`?
2. O04/O08 introduzem `u` porque uma das tres componentes universais troca `p-3` por `J=2u`?
3. Existe uma base pequena de componentes bidimensionais que gera todas as 52 masks de risco sem regressao numerica?

**Conexao inesperada mais promissora:** construir uma tabela de componentes bidimensionais, em vez de provar cada mask isoladamente.
**Por que pode ser real:** cinco orbitas diferentes colapsaram no mesmo triplo de componentes.
**Teste minimo:** decompor O03/O09/O04/O08 em componentes apos soma em `z` e agrupar os componentes por valor (`-2`, `p-3`, `2u`, etc.).
**Custo estimado:** baixo.

---

## [20 Jul 2026] - Prova das orbitas (4,2) polinomiais O03 e O09

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O03 e O09.
* **Hipotese:** As duas orbitas `(4,2)` polinomiais restantes sao geradas por componentes bidimensionais simples no dominio restrito `D`.
* **Predicao:** Rep `219` deve decompor em `[-2,p-3,p-3]`, valendo `2p-8`; rep `252` deve decompor em `[p-3,p-3,p-3]`, valendo `3p-9`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_4_2_polinomiais_restantes_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_4_2_polinomiais_restantes.py`, checando formulas internas, componentes, reps restritos e totais orbitais com cache de sign-patterns.
* **Arquivos:** `teorias/prova_orbitas_4_2_polinomiais_restantes_v1.md`; `validacoes/auditoria_orbitas_4_2_polinomiais_restantes.py`; `resultados/auditoria_orbitas_4_2_polinomiais_restantes.txt`; `teorias/refino_orbitas_risco_complemento_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). O03 bateu `12p-48`; O09 bateu `9p-27`; zero falhas nas formulas internas.
* **Status:** O03 e O09 promovidas a R3.
* **Motivo:** A prova reduz ambas a somas quadraticas elementares no dominio restrito; a auditoria verifica as subcomponentes, nao apenas o total.
* **Red Team:** Nao ha termo aritmetico novo aqui; qualquer tentativa de interpretar O03/O09 como sinal modular seria overclaim. Elas sao polinomiais no escopo provado.
* **Deve repetir?** Nao para O03/O09; repetir se a definicao de `D` mudar.
* **Proximo passo:** Provar O04/O08, ambas `-24-12u`; espera-se que uma componente exponha `J=2u`.
* **Transferencia possivel:** A decomposicao por componentes agora cobre 7 das 9 orbitas `(4,2)`. Para O04/O08, buscar exatamente qual componente troca `p-3` por `-2u` ou combinacao equivalente.

### Deteccao de Anomalias

Nenhuma anomalia nova. O03/O09 confirmaram a expectativa de serem puramente polinomiais.

### Exploracao Proativa

**Resultado obtido:** todas as orbitas `(4,2)` polinomiais foram fechadas por componentes elementares.

**3 perguntas que ninguem fez:**

1. O04/O08 sao o unico ponto do complemento `(4,2)` onde a familia de Legendre entra de fato?
2. A presenca de `u` em O04/O08 depende de selecionar exatamente um dos pares `x`/`x-1` de forma assimetrica?
3. A tabela de componentes pode virar um certificado automatico para o complemento inteiro das 512 masks?

**Conexao inesperada mais promissora:** usar O04/O08 como detector minimo do momento `J=2u` dentro de `(4,2)`.
**Por que pode ser real:** todas as outras orbitas `(4,2)` ja colapsaram para constantes e multiplos de `p-3`.
**Teste minimo:** decompor rep `221` por soma em `z`, listar componentes e comparar com os lemas `sum a_v=-2`, `sum chi(v)a_v=-2`, `sum chi(v(v-1))a_v=-2u`.
**Custo estimado:** baixo.

---

## [20 Jul 2026] - Prova das orbitas (4,2) com termo u O04/O08

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O04 e O08.
* **Hipotese:** As duas orbitas `(4,2)` restantes sao os unicos casos desse bloco que carregam `u`, por uma componente bidimensional equivalente ao momento torcido `sum chi(v(v-1))a_v=-2u`.
* **Predicao:** Reps `221` e `238` devem decompor no dominio restrito `D` em `[-2,-2u,-2]`, valendo `-4-2u`; as orbitas de tamanho 6 devem valer `-24-12u`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_4_2_u_restantes_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_4_2_u_restantes.py`, checando formulas internas em `z`, componentes, reps restritos e totais orbitais com cache de sign-patterns.
* **Arquivos:** `teorias/prova_orbitas_4_2_u_restantes_v1.md`; `validacoes/auditoria_orbitas_4_2_u_restantes.py`; `resultados/auditoria_orbitas_4_2_u_restantes.txt`; `teorias/refino_orbitas_risco_complemento_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). O04 e O08 bateram `-24-12u`; zero falhas nas formulas internas.
* **Status:** O04/O08 promovidas a R3. Com S1-74 e S1-75, todas as 9 orbitas `(4,2)` de maior risco estao provadas em R3.
* **Motivo:** A decomposicao separa o termo aritmetico `u` em uma componente unica e reutiliza lemas lineares R3 ja estabelecidos.
* **Red Team:** O risco principal e normalizacao de `u`; a auditoria usa `u=A^2-B^2` e os valores batem com `J=2u`. A prova nao reivindica novidade para o lema `J=2u`, apenas sua aplicacao nesta contabilidade de masks.
* **Deve repetir?** Nao para O04/O08; repetir apenas se a convencao de `u`, `a_v` ou dominio `D` mudar.
* **Proximo passo:** Consolidar as 12 orbitas de maior risco `((4,2),(5,3),(6,3))` em uma nota agregada R3, substituindo o mapa R1.
* **Transferencia possivel:** A tabela de componentes `[-2]`, `[p-3]`, `[-2u]` agora cobre todo o bloco `(4,2)` e deve ser usada como modelo para qualquer complemento futuro em `c_6/W_3`.

### Deteccao de Anomalias

Nenhuma anomalia nova. O04/O08 confirmaram a predicao de que o termo `u` entra por uma unica componente `-2u`.

### Exploracao Proativa

**Resultado obtido:** as 9 orbitas `(4,2)` de maior risco foram fechadas por uma algebra de componentes pequena.

**3 perguntas que ninguem fez:**

1. A soma das 12 orbitas de maior risco possui uma formula agregada simples que revele cancelamentos entre `u*p`, `u` e termos polinomiais?
2. A mesma algebra de componentes classifica automaticamente as 476 masks complementares, reduzindo a prova global a uma tabela finita?
3. Em `c_6/W_3`, os termos de maior risco podem ser isolados por uma tabela analoga antes de qualquer regressao modular?

**Conexao inesperada mais promissora:** consolidar a prova das 52 masks de risco como uma tabela de componentes, nao como 12 provas soltas.
**Por que pode ser real:** todas as orbitas fechadas usaram poucas maquinas: quartica/cross-ratio, momentos lineares e somas quadraticas.
**Teste minimo:** criar uma nota agregada com tabela por orbita, dependencia de lemas e total das 52 masks.
**Custo estimado:** baixo.

---

## [20 Jul 2026] - Consolidacao R3 das 12 orbitas de maior risco

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para o bloco agregado das 52 masks de maior risco.
* **Hipotese:** As 12 orbitas de maior risco `((4,2),(5,3),(6,3))` ja provadas individualmente compoem uma soma agregada simples e auditavel.
* **Predicao:** A uniao das 12 orbitas deve cobrir exatamente 52 masks sem duplicata, e a soma direta no dominio restrito `D` deve ser `45p-315+2up-44u`.
* **Implementacao/Teste:** Criada nota `teorias/prova_agregada_12_orbitas_risco_v1.md`. Criada auditoria `validacoes/auditoria_agregada_12_orbitas_risco.py`, checando cobertura, assinaturas, formulas por orbita e soma direta das 52 masks por Hadamard restrito.
* **Arquivos:** `teorias/prova_agregada_12_orbitas_risco_v1.md`; `validacoes/auditoria_agregada_12_orbitas_risco.py`; `resultados/auditoria_agregada_12_orbitas_risco.txt`; `teorias/refino_orbitas_risco_complemento_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). Cobertura: 52 masks totais, 52 unicas, assinaturas corretas. Soma agregada: `45p-315+2up-44u`.
* **Status:** Bloco das 12 orbitas de maior risco promovido a R3 agregado.
* **Motivo:** O mapa R1 de S1-71 agora foi substituido, para essas 52 masks, por uma composicao de provas R3 locais mais auditoria agregada independente.
* **Red Team:** Nao provar o complemento inteiro por extrapolacao. O resultado cobre apenas as 52 masks priorizadas; as outras 424 masks complementares continuam dependendo do mapa de maquinas R1.
* **Deve repetir?** Sim se a lista de masks de risco mudar; nao para a composicao atual.
* **Proximo passo:** Escolher a proxima classe do complemento para prova R3, preferindo `triangulo_de_diferencas_com_bordas` ou `momentos_lineares_e_bordas`.
* **Transferencia possivel:** Para `c_6/W_3`, o padrao util e provar blocos por orbitas, depois auditar cobertura agregada antes de procurar invariantes modulares.

### Deteccao de Anomalias

Nenhuma anomalia nova. A soma agregada revelou uma forma compacta:

```txt
45(p-7) + 2u(p-22).
```

Isso e apenas uma reorganizacao das orbitas provadas, nao uma nova formula global.

### Exploracao Proativa

**Resultado obtido:** 52 masks de maior risco foram consolidadas em R3 com formula agregada.

**3 perguntas que ninguem fez:**

1. A forma `45(p-7)+2u(p-22)` indica que o bloco de risco tem duas camadas independentes: componente combinatoria e componente CM?
2. As classes restantes do complemento podem ser ordenadas por qual componente da algebra `{-2,p-3,-2u,2u(p-4),T5}` elas usam?
3. O mesmo procedimento de cobertura agregada detectaria automaticamente tautologias polinomiais antes de chegar em `c_6/W_3`?

**Conexao inesperada mais promissora:** classificar o complemento restante por algebra de componentes, nao por assinatura bruta.
**Por que pode ser real:** a assinatura `(4,2)` so ficou compreensivel quando agrupada por componentes, nao apenas por contagem de fatores.
**Teste minimo:** gerar uma tabela para as 424 masks restantes com maquina candidata, assinatura, tamanho de orbita e base de componentes esperada.
**Custo estimado:** medio.

---

## [20 Jul 2026] - Refino R1 da classe triangulo de diferencas com bordas

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 diagnostico por orbita.
* **Hipotese:** A classe `triangulo_de_diferencas_com_bordas`, assinaturas `(v,3)` com `v <= 3`, deve se decompor por orbitas `S_3` sem coeficiente `T5`.
* **Predicao:** O refino deve cobrir 42 masks, produzir formulas por orbita na base `[p^3,p^2,p,1,u*p,u,T5]`, e manter `orbitas_com_T5=[]`.
* **Implementacao/Teste:** Criado `validacoes/refino_orbitas_triangulo_bordas.py`, que agrupa as 42 masks por orbitas `S_3`, recalcula somas por Hadamard no dominio restrito `D` e ajusta cada orbita. Criada nota `teorias/refino_orbitas_triangulo_bordas_v1_beta.md`.
* **Arquivos:** `teorias/refino_orbitas_triangulo_bordas_v1_beta.md`; `validacoes/refino_orbitas_triangulo_bordas.py`; `resultados/refino_orbitas_triangulo_bordas.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Foram encontradas 13 orbitas cobrindo 42 masks; `ajustes_falhos=[]`; `orbitas_com_T5=[]`.
* **Resumo:** formulas repetidas: `1=-12,u=-6` em 4 orbitas; `p=6,1=-24` em 3; `p=6,1=-42` em 3; `u*p=2,u=-8` em 2; `1=-6` em 1.
* **Status:** R1 concluido; nenhuma orbita desta classe foi promovida a R3 nesta sessao.
* **Motivo:** O refino transforma uma classe por assinatura em alvos orbitais pequenos e mostra que ainda nao ha `T5` fora do bloco central.
* **Red Team:** Ajuste finito por orbita nao e prova. As orbitas unitarias com `u*p` podem reutilizar a mask 511, mas isso precisa ser demonstrado por mudanca de variaveis ou auditoria local.
* **Deve repetir?** Sim, se a base de features ou o dominio `D` mudar.
* **Proximo passo:** Provar as orbitas unitarias O01 rep `448=-6`, O10 rep `469=2u(p-4)` e O13 rep `490=2u(p-4)`.
* **Transferencia possivel:** Esta classe sugere que a mask 511 gera novas sombras `2u(p-4)` quando apenas tres fatores de vertice sao escolhidos.

### Deteccao de Anomalias

**Contexto:** refino da classe `(v,3)`, `v<=3`.
**O que era esperado:** formulas sem `T5`, possivelmente polinomiais e lineares em `u`.
**O que foi observado:** duas orbitas unitarias, reps `469` e `490`, tem a mesma formula `2u(p-4)` da mask completa `511`.
**Por que isso e estranho:** essas masks usam apenas tres fatores de vertice, mas retêm o mesmo termo `u*p-4u` da mask completa.
**Possiveis explicacoes:** (1) transladadas/complementos parciais da prova da mask 511; (2) cancelamento de bordas; (3) coincidencia de ajuste finito.
**Teste para distinguir:** reparametrizar reps `469` e `490` pela mesma soma quartica/cross-ratio usada na mask 511.
**Nivel:** anomalia estrutural leve/promissora, ainda R1.

### Exploracao Proativa

**Resultado obtido:** a classe triangulo com bordas tem 13 orbitas e nenhuma evidencia de `T5`.

**3 perguntas que ninguem fez:**

1. Por que `469` e `490` preservam exatamente `2u(p-4)` mesmo com apenas metade dos fatores de vertice?
2. As quatro orbitas `-12-6u` sao bordas das orbitas unitarias `2u(p-4)`, como ocorreu em `(5,3)`?
3. Existe uma acao afim maior que `S_3` agrupando `448`, `469`, `490` e `511` como faces de um mesmo discriminante?

**Conexao inesperada mais promissora:** tratar `469/490` como sombras da mask completa `511`.
**Por que pode ser real:** a formula coincide exatamente, inclusive o deslocamento `p-4`.
**Teste minimo:** somar primeiro na variavel sem fator de vertice faltante e verificar se aparece a mesma fibra de cross-ratio.
**Custo estimado:** baixo.

---

## [20 Jul 2026] - Prova das orbitas unitarias do triangulo com bordas

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O01, O10 e O13 da classe `triangulo_de_diferencas_com_bordas`.
* **Hipotese:** As orbitas unitarias reps `448`, `469` e `490` admitem provas curtas: `448` por soma quadratica restrita e `469/490` por momento torcido `J=2u` com tres bordas removidas.
* **Predicao:** Rep `448` deve decompor em `[-2,-2,-2]`; rep `469` deve ter soma completa `2u(p-1)`, tres bordas `2u`, e soma restrita `2u(p-4)`; rep `490` deve ser equivalente a `469` por translacao global.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_unitarias_triangulo_bordas_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_unitarias_triangulo_bordas.py`, checando componentes, momento torcido, soma completa, bordas, restricao a `D` e translacao termo a termo.
* **Arquivos:** `teorias/prova_orbitas_unitarias_triangulo_bordas_v1.md`; `validacoes/auditoria_orbitas_unitarias_triangulo_bordas.py`; `resultados/auditoria_orbitas_unitarias_triangulo_bordas.txt`; `teorias/refino_orbitas_triangulo_bordas_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). `448=-6`; `469=490=2u(p-4)`; translacao `469->490` sem falhas.
* **Status:** O01/O10/O13 promovidas a R3.
* **Motivo:** A prova separa a soma completa de `469` das bordas `x=1,y=1,z=1`, evitando confundir dominio completo com dominio restrito `D`.
* **Red Team:** O resultado de `469/490` coincide com a mask completa `511`, mas por uma decomposicao propria; nao foi assumida equivalencia sem prova. A auditoria mede as bordas separadamente.
* **Deve repetir?** Nao para O01/O10/O13; repetir se o dominio `D` mudar.
* **Proximo passo:** Provar as quatro orbitas `-12-6u`: O05 rep `453`, O08 rep `458`, O11 rep `470`, O12 rep `474`.
* **Transferencia possivel:** As orbitas `-12-6u` provavelmente sao bordas das unitarias `469/490`, como as orbitas `(5,3)` foram bordas de uma soma maior.

### Deteccao de Anomalias

Nenhuma anomalia nova. A coincidencia `469=490=511=2u(p-4)` foi explicada por soma completa mais bordas, nao por ajuste numerico.

### Exploracao Proativa

**Resultado obtido:** tres orbitas unitarias da classe triangular foram fechadas em R3.

**3 perguntas que ninguem fez:**

1. As quatro orbitas `-12-6u` sao exatamente as bordas individuais das unitarias `469/490`?
2. A orbita `448=-6` funciona como termo de Euler/caracteristica da configuracao de tres pontos evitando `{0,1}`?
3. A igualdade de valor entre `469`, `490` e `511` indica uma invariancia de discriminante sob adicionar/remover os tres fatores complementares?

**Conexao inesperada mais promissora:** interpretar `469/490/511` como tres modelos equivalentes apos correcao de bordas.
**Por que pode ser real:** todos produzem exatamente `2u(p-4)` por mecanismos de borda distintos.
**Teste minimo:** decompor O05/O08/O11/O12 como remocoes de uma borda das unitarias.
**Custo estimado:** baixo.

---

## [21 Jul 2026] - Prova das quatro orbitas -12-6u do triangulo com bordas

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O05, O08, O11 e O12 da classe `triangulo_de_diferencas_com_bordas`.
* **Hipotese:** As quatro orbitas `-12-6u` sao controladas por componentes elementares e pelo momento torcido `sum chi(v(v-1))a_v=-2u`.
* **Predicao:** Reps `453`, `458`, `470` e `474` devem valer `-4-2u` no dominio restrito `D`; orbitas de tamanho 3 devem valer `-12-6u`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_menos12_menos6u_triangulo_bordas_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_menos12_menos6u_triangulo_bordas.py`, checando formulas internas em `z`, componentes, reps restritos e totais orbitais.
* **Arquivos:** `teorias/prova_orbitas_menos12_menos6u_triangulo_bordas_v1.md`; `validacoes/auditoria_orbitas_menos12_menos6u_triangulo_bordas.py`; `resultados/auditoria_orbitas_menos12_menos6u_triangulo_bordas.txt`; `teorias/refino_orbitas_triangulo_bordas_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). Componentes: `453=[-2,-2,-2u]`, `458=[-2,-2u,-2]`, `470/474=[-2-2u,-2]`.
* **Status:** O05/O08/O11/O12 promovidas a R3.
* **Motivo:** As quatro orbitas foram reduzidas aos lemas lineares R3 ja estabelecidos, com auditoria local das formulas internas.
* **Red Team:** A prova de `474` usa analogia estrutural com `470`, mas a auditoria verifica componentes e soma restrita ponto a ponto. Nao ha promocao para as seis orbitas polinomiais restantes.
* **Deve repetir?** Nao para O05/O08/O11/O12; repetir se a convencao de `a_v`, `u` ou dominio `D` mudar.
* **Proximo passo:** Provar as seis orbitas polinomiais restantes: O02/O03/O04 `6p-24` e O06/O07/O09 `6p-42`.
* **Transferencia possivel:** A classe triangular agora tem 7/13 orbitas em R3; a prova das seis restantes deve ser puramente quadratica, sem `u`.

### Deteccao de Anomalias

Nenhuma anomalia nova. A estrutura prevista se confirmou: as orbitas `-12-6u` sao componentes de borda com uma unica contribuicao `-2u`.

### Exploracao Proativa

**Resultado obtido:** quatro orbitas triangulares com termo `u` foram fechadas.

**3 perguntas que ninguem fez:**

1. As seis orbitas polinomiais restantes compartilham apenas dois esqueletos, `p-4` e `p-7`, como nos blocos anteriores?
2. A classe triangular inteira pode ser consolidada em uma formula agregada simples antes de provar o complemento restante?
3. O padrao de componentes `[-2,-2,-2u]` aparece em outras assinaturas com duas diferencas?

**Conexao inesperada mais promissora:** depois das seis polinomiais, consolidar a classe triangular completa em R3.
**Por que pode ser real:** ja ha 7/13 orbitas provadas e as seis restantes nao carregam `u` nem `T5`.
**Teste minimo:** decompor O02/O03/O04/O06/O07/O09 por soma quadratica restrita e verificar componentes.
**Custo estimado:** baixo.

---

## [21 Jul 2026] - Prova das seis orbitas polinomiais do triangulo com bordas

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O02, O03, O04, O06, O07 e O09 da classe `triangulo_de_diferencas_com_bordas`.
* **Hipotese:** As seis orbitas restantes sao puramente quadraticas: O02/O03/O04 devem valer `6p-24` e O06/O07/O09 devem valer `6p-42`.
* **Predicao:** Os reps `449/450/451` devem valer `2p-8`, com componentes permutadas `[p-3,p-3,-2]`; os reps `454/455/459` devem valer `p-7`, com componentes permutadas `[p-3,-2,-2]`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_polinomiais_triangulo_bordas_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_polinomiais_triangulo_bordas.py`, checando formula interna em `z`, componentes, reps restritos e totais orbitais.
* **Arquivos:** `teorias/prova_orbitas_polinomiais_triangulo_bordas_v1.md`; `validacoes/auditoria_orbitas_polinomiais_triangulo_bordas.py`; `resultados/auditoria_orbitas_polinomiais_triangulo_bordas.txt`; `teorias/refino_orbitas_triangulo_bordas_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). O02/O03/O04 valem `6p-24`; O06/O07/O09 valem `6p-42`.
* **Status:** O02/O03/O04/O06/O07/O09 promovidas a R3. A classe `triangulo_de_diferencas_com_bordas` agora tem 13/13 orbitas cobertas por provas R3 locais.
* **Motivo:** A derivacao remove explicitamente as bordas `z=0,1,x,y` da soma quadratica completa e reduz os reps a componentes elementares.
* **Red Team:** O risco principal era confundir ajuste finito com prova; mitigado por derivacao por componentes e auditoria de todos os masks das orbitas via Hadamard no dominio `D`.
* **Deve repetir?** Nao para estas seis orbitas; repetir se o dominio `D` ou a ordenacao dos nove fatores mudar.
* **Proximo passo:** Consolidar as 13 orbitas da classe triangular em uma prova agregada R3 e atualizar o mapa complementar dos 512 masks.
* **Transferencia possivel:** O mesmo padrao de soma interna `-1 - chi(xy) - chi((x-1)(y-1))` deve ajudar a fechar outras classes com exatamente dois fatores envolvendo `z`.

### Deteccao de Anomalias

Nenhuma anomalia nova. As seis orbitas restantes seguiram o padrao quadratico previsto, sem termo `u` e sem `T5`.

### Exploracao Proativa

**Resultado obtido:** a classe triangular com bordas esta fechada localmente em 13/13 orbitas R3.

**3 perguntas que ninguem fez:**

1. A soma agregada da classe triangular simplifica para um bloco curto combinavel com as 52 orbitas de risco?
2. O operador "somar primeiro na variavel ausente" classifica automaticamente todas as classes sem `T5`?
3. Existe uma decomposicao por grafo de fatores que prediz quando a saida sera polinomial, linear em `u` ou `T5`?

**Conexao inesperada mais promissora:** usar a prova triangular como detector estrutural para classes sem `T5`.
**Por que pode ser real:** todas as 13 orbitas fecharam por apenas duas somas internas: quadratica comum e momento torcido `a_v`.
**Teste minimo:** consolidar a classe triangular e comparar seu agregado com o mapa dos 476 masks complementares.
**Custo estimado:** baixo.

---

## [21 Jul 2026] - Consolidacao agregada da classe triangulo com bordas

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para a soma agregada da classe `triangulo_de_diferencas_com_bordas`.
* **Hipotese:** As 13 orbitas provadas localmente somam um bloco fechado `36p-252+4u(p-10)`.
* **Predicao:** A soma por orbitas e a soma direta dos 42 masks no dominio `D` devem coincidir com `36p-252+4u(p-10)` para cada primo testado.
* **Implementacao/Teste:** Criada prova `teorias/prova_agregada_triangulo_bordas_v1.md`. Criada auditoria `validacoes/auditoria_agregada_triangulo_bordas.py`, checando unicidade dos masks, valores orbitais, soma por orbitas e soma direta via Hadamard.
* **Arquivos:** `teorias/prova_agregada_triangulo_bordas_v1.md`; `validacoes/auditoria_agregada_triangulo_bordas.py`; `resultados/auditoria_agregada_triangulo_bordas.txt`; `teorias/refino_orbitas_triangulo_bordas_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`); `masks_total=42`, `masks_unicos=42`.
* **Status:** Classe triangular consolidada em R3.
* **Motivo:** A soma agregada foi verificada por dois caminhos: composicao das orbitas provadas e soma direta dos 42 masks.
* **Red Team:** O risco de dupla contagem foi controlado por unicidade dos masks; o risco de erro aritmetico foi controlado por soma direta independente.
* **Deve repetir?** Nao para esta classe; repetir se o mapa de masks ou dominio `D` mudar.
* **Proximo passo:** Atualizar o mapa complementar dos 512 masks incorporando `S_triangulo_bordas = 36p-252+4u(p-10)`.
* **Transferencia possivel:** O agregado fornece um bloco fechado adicional para reduzir o complemento dos 512 masks sem introduzir `T5`.

### Deteccao de Anomalias

Nenhuma anomalia nova. O agregado preservou exatamente a estrutura esperada: termo polinomial `36(p-7)` mais correcao `4u(p-10)`.

### Exploracao Proativa

**Resultado obtido:** a classe triangular foi consolidada como bloco fechado R3.

**3 perguntas que ninguem fez:**

1. Quantos dos 476 masks complementares ja podem ser cobertos por blocos R3 fechados sem novas provas locais?
2. O coeficiente `4u(p-10)` aponta para quatro copias corrigidas da fibra quartica `2u(p-4)`?
3. A decomposicao por classes de assinatura gera uma algebra pequena de blocos `p-7`, `2u(p-4)` e `T5`?

**Conexao inesperada mais promissora:** recomputar o complemento global por blocos R3 em vez de por masks individuais.
**Por que pode ser real:** agora ha blocos centrais, de risco e triangulares com formulas fechadas e auditorias diretas.
**Teste minimo:** atualizar `mapa_complemento_512_masks_v1_beta.md` com uma tabela de cobertura R3 e saldo pendente.
**Custo estimado:** baixo.

---

## [21 Jul 2026] - Mapa complementar v2 com cobertura R3 de 130 masks

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 para o mapa global; R3 herdado apenas dos blocos provados.
* **Hipotese:** Os blocos R3 central, risco 52 e triangulo com bordas sao disjuntos, cobrem 130 masks e somam `15T5+81p-651+6up-126u`.
* **Predicao:** A auditoria deve obter `covered_unique=130`, saldo `382`, e soma direta dos 130 masks igual a formula agregada para cada primo testado.
* **Implementacao/Teste:** Criado `teorias/mapa_complemento_512_masks_v2_beta.md`. Criada auditoria `validacoes/auditoria_mapa_complemento_512_v2.py`, checando cobertura, saldo por assinatura e soma direta dos blocos.
* **Arquivos:** `teorias/mapa_complemento_512_masks_v2_beta.md`; `validacoes/auditoria_mapa_complemento_512_v2.py`; `resultados/auditoria_mapa_complemento_512_v2.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). Controles: `central_masks=36`, `risco_masks=52`, `triangulo_bordas_masks=42`, `covered_total=130`, `covered_unique=130`, `unresolved_total=382`.
* **Status:** Mapa v2 criado; cobertura R3 atual consolidada em 130/512 masks.
* **Motivo:** O mapa v1 era apenas diagnostico R1; a versao v2 separa o que ja e bloco R3 do saldo ainda aberto.
* **Red Team:** Nao foi promovido o complemento completo. A ausencia de `T5` nos 382 masks pendentes continua R1, baseada em ajuste por assinatura.
* **Deve repetir?** Sim, sempre que novo bloco for promovido a R3.
* **Proximo passo:** Refinar por orbitas `S_3` o bloco `L0_soma_quadratica_em_uma_variavel`, priorizando `(3,1)` e `(2,1)`.
* **Transferencia possivel:** A auditoria de cobertura permite promover blocos futuros sem recalcular toda a teoria, desde que os conjuntos sejam disjuntos e a soma direta bata.

### Deteccao de Anomalias

Nenhuma anomalia nova. A soma dos blocos R3 fechados bateu diretamente com `15T5+81p-651+6up-126u`.

### Exploracao Proativa

**Resultado obtido:** mapa v2 separa 130 masks R3 e 382 masks pendentes.

**3 perguntas que ninguem fez:**

1. O bloco `L0` pode ser fechado por uma unica prova parametrizada por assinatura, em vez de orbitas individuais?
2. O saldo `(3,1)+(2,1)` concentra toda a dificuldade real ou apenas a maior massa combinatoria?
3. A formula dos 130 masks ja sugere cancelamento parcial com algum subconjunto `L0` de mesmo termo `up`?

**Conexao inesperada mais promissora:** tratar `L0` como operador universal de remocao de tres bordas.
**Por que pode ser real:** as orbitas polinomiais triangulares usaram exatamente soma quadratica completa menos pontos proibidos.
**Teste minimo:** refinar `(3,1)` e `(2,1)` por orbitas `S_3`, ajustar em `[p^3,p^2,p,1,u*p,u,T5]` e verificar se `T5` continua ausente.
**Custo estimado:** baixo.

---

## [21 Jul 2026] - Refino L0 das assinaturas (2,1) e (3,1)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 diagnostico por orbita.
* **Hipotese:** As assinaturas L0 `(2,1)` e `(3,1)` refinam por orbitas `S_3` sem coeficiente `T5`.
* **Predicao:** O refino deve cobrir 105 masks, produzir ajustes exatos por orbita na base `[p^3,p^2,p,1,u*p,u,T5]`, e manter `orbitas_com_T5=[]`.
* **Implementacao/Teste:** Criado `validacoes/refino_l0_assinaturas_21_31.py`, que agrupa os 105 masks por orbitas `S_3`, recalcula somas por Hadamard no dominio restrito `D` e ajusta cada orbita. Criada nota `teorias/refino_l0_assinaturas_21_31_v1_beta.md`.
* **Arquivos:** `teorias/refino_l0_assinaturas_21_31_v1_beta.md`; `validacoes/refino_l0_assinaturas_21_31.py`; `resultados/refino_l0_assinaturas_21_31.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Foram encontradas 21 orbitas cobrindo 105 masks; `ajustes_falhos=[]`; `orbitas_com_T5=[]`.
* **Resumo:** formulas: `12p-48` em 8 orbitas; `6p-24` em 4; `6p-42` em 3; `-18` em 3; uma orbita quadratica `-6p^2+42p-72`.
* **Status:** R1 concluido; nenhuma orbita L0 foi promovida a R3 nesta sessao.
* **Motivo:** O refino transforma as maiores assinaturas pendentes do bloco L0 em alvos orbitais pequenos e confirma ausencia experimental de `T5`.
* **Red Team:** Ajuste finito por orbita nao e prova. A orbita O03 tem termo `p^2` e deve ser tratada separadamente, pois foge do padrao linear simples.
* **Deve repetir?** Sim, se a base de features, dominio `D` ou acao `S_3` mudar.
* **Proximo passo:** Provar as tres orbitas constantes `-18`: O12 rep `90`, O16 rep `101`, O19 rep `112`.
* **Transferencia possivel:** O mesmo refinador pode ser aplicado ao restante do bloco L0: `(0,1)`, `(1,1)`, `(4,1)`, `(5,1)`, `(6,1)`.

### Deteccao de Anomalias

**Contexto:** refino L0 de `(2,1)` e `(3,1)`.
**O que era esperado:** formulas lineares em `p` sem `T5`.
**O que foi observado:** a orbita O03, rep `70`, tem formula `-6p^2+42p-72`.
**Por que isso e estranho:** o rotulo L0 sugere soma quadratica em uma variavel, mas esta orbita mantem termo quadratico agregado.
**Possiveis explicacoes:** (1) a variavel somada nao remove todos os graus livres; (2) a orbita mistura seis masks com uma componente separavel de ordem `p^2`; (3) artefato de ajuste finito, embora tenha passado em 11 primos.
**Teste para distinguir:** provar O03 separadamente por soma em uma variavel e decompor os componentes restantes.
**Nivel:** anomalia estrutural leve, ainda R1.

### Exploracao Proativa

**Resultado obtido:** o maior bloco pendente testado ate agora, 105 masks, nao apresentou `T5`.

**3 perguntas que ninguem fez:**

1. As orbitas constantes `-18` sao apenas tres copias de uma borda universal com tamanho orbital 3?
2. A unica orbita quadratica O03 e o representante de uma familia separavel que deveria sair do rótulo L0?
3. O saldo L0 inteiro pode ser fechado por uma arvore de casos baseada em quantos fatores de vertice pertencem a extremidade da diferenca escolhida?

**Conexao inesperada mais promissora:** usar as orbitas constantes `-18` como primeiro bloco R3 de L0.
**Por que pode ser real:** formulas constantes costumam reduzir a somas quadráticas/bordas ja usadas em provas anteriores.
**Teste minimo:** provar reps `90`, `101` e `112` por soma interna e auditar os tres totais orbitais.
**Custo estimado:** baixo.

---

## [21 Jul 2026] - Prova das orbitas constantes L0

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O12, O16 e O19 do refino L0 `(2,1)/(3,1)`.
* **Hipotese:** As tres orbitas constantes `-18` sao explicadas por somas internas lineares/quadraticas com tres bordas, cada representante valendo `-6`.
* **Predicao:** Reps `90`, `101` e `112` devem decompor em componentes `[-2,-2,-2]`; cada orbita de tamanho 3 deve valer `-18`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_constantes_l0_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_constantes_l0.py`, checando formulas internas em `z`, componentes, reps restritos e totais orbitais.
* **Arquivos:** `teorias/prova_orbitas_constantes_l0_v1.md`; `validacoes/auditoria_orbitas_constantes_l0.py`; `resultados/auditoria_orbitas_constantes_l0.txt`; `teorias/refino_l0_assinaturas_21_31_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). Reps `90/101/112=-6`; orbitas O12/O16/O19 `=-18`.
* **Status:** O12/O16/O19 promovidas a R3.
* **Motivo:** As tres provas usam remocao explicita das bordas `z=0,1,x,y`, evitando depender apenas do ajuste R1.
* **Red Team:** A prova nao fecha as orbitas lineares nem a orbita quadratica O03; apenas o subbloco constante foi promovido.
* **Deve repetir?** Nao para O12/O16/O19; repetir se o dominio `D` mudar.
* **Proximo passo:** Provar as orbitas `6p-42` do refino L0: O07 rep `81`, O09 rep `83`, O14 rep `98`, O15 rep `99`.
* **Transferencia possivel:** O mecanismo de soma interna com tres bordas deve ajudar as orbitas `6p-42`, que provavelmente reduzem a reps `p-7`.

### Deteccao de Anomalias

Nenhuma anomalia nova. As tres orbitas constantes se explicaram por componentes uniformes `[-2,-2,-2]`.

### Exploracao Proativa

**Resultado obtido:** primeiro subbloco L0 promovido a R3.

**3 perguntas que ninguem fez:**

1. As orbitas `6p-42` sao exatamente seis copias de um representante `p-7` como no bloco `(4,2)` anterior?
2. As orbitas constantes `-18` indicam uma fronteira entre L0 linear e L0 puramente de borda?
3. O rep `112`, que usa `z(z-1)`, pode servir como template para separar a orbita quadratica O03?

**Conexao inesperada mais promissora:** reutilizar o formato de componentes `[-2,-2,p-3]` nas orbitas `6p-42`.
**Por que pode ser real:** varias provas anteriores de `p-7` surgiram exatamente de duas bordas `-2` e uma componente `p-3`.
**Teste minimo:** decompor reps `81/83/98/99` e verificar se cada um vale `p-7`.
**Custo estimado:** baixo.

---

## [21 Jul 2026] - Prova das orbitas L0 6p-42

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O07, O09, O14 e O15 do refino L0 `(2,1)/(3,1)`.
* **Hipotese:** As quatro orbitas `6p-42` sao orbitas de tamanho 6 cujos representantes valem `p-7`.
* **Predicao:** Reps `81/98` devem ter componentes `[p-3,-2,-2]`; reps `83/99` devem ter componentes `[-2,p-3,-2]`; todos devem valer `p-7`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_6p42_l0_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_6p42_l0.py`, checando formulas internas em `z`, componentes, reps restritos e totais orbitais.
* **Arquivos:** `teorias/prova_orbitas_6p42_l0_v1.md`; `validacoes/auditoria_orbitas_6p42_l0.py`; `resultados/auditoria_orbitas_6p42_l0.txt`; `teorias/refino_l0_assinaturas_21_31_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). Reps `81/83/98/99=p-7`; orbitas O07/O09/O14/O15 `=6p-42`.
* **Status:** O07/O09/O14/O15 promovidas a R3.
* **Motivo:** As quatro provas reduzem a soma em `z` ou `z-1` com remocao explicita das bordas e componentes elementares.
* **Red Team:** A prova nao fecha as orbitas `12p-48`, `6p-24` nem O03; apenas o subbloco `6p-42` foi promovido.
* **Deve repetir?** Nao para O07/O09/O14/O15; repetir se o dominio `D` mudar.
* **Proximo passo:** Provar as orbitas `6p-24`: O02 rep `69`, O05 rep `74`, O10 rep `85`, O18 rep `106`.
* **Transferencia possivel:** A estrutura `p-7` deve ajudar a fechar as orbitas `12p-48` como reps `2p-8` em orbitas de tamanho 6.

### Deteccao de Anomalias

Nenhuma anomalia nova. As quatro orbitas `6p-42` confirmaram exatamente o padrao `p-7` previsto.

### Exploracao Proativa

**Resultado obtido:** segundo subbloco L0 promovido a R3.

**3 perguntas que ninguem fez:**

1. As orbitas `6p-24` sao representantes `2p-8` ou orbitas de tamanho 3 com o mesmo mecanismo de duas componentes `p-3`?
2. As orbitas `12p-48` podem ser fechadas em lote por uma simetria que duplica o caso `6p-24`?
3. A orbita quadratica O03 resta como unico caso verdadeiramente diferente do bloco L0?

**Conexao inesperada mais promissora:** provar `6p-24` antes de `12p-48`, pois deve expor o mecanismo com duas componentes `p-3`.
**Por que pode ser real:** no refino triangular, `6p-24` veio de representantes `2p-8`.
**Teste minimo:** decompor reps `69/74/85/106` e verificar se cada um vale `2p-8`.
**Custo estimado:** baixo.

---

## [21 Jul 2026] - Prova das orbitas L0 6p-24

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O02, O05, O10 e O18 do refino L0 `(2,1)/(3,1)`.
* **Hipotese:** As quatro orbitas `6p-24` sao orbitas de tamanho 3 cujos representantes valem `2p-8`.
* **Predicao:** Reps `69/74` devem valer `2p-8` por contagem interna `p-4`; reps `85/106` devem ter componentes `[-2,p-3,p-3]`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_6p24_l0_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_6p24_l0.py`, checando contagem interna, componentes, reps restritos e totais orbitais.
* **Arquivos:** `teorias/prova_orbitas_6p24_l0_v1.md`; `validacoes/auditoria_orbitas_6p24_l0.py`; `resultados/auditoria_orbitas_6p24_l0.txt`; `teorias/refino_l0_assinaturas_21_31_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). Reps `69/74/85/106=2p-8`; orbitas O02/O05/O10/O18 `=6p-24`.
* **Status:** O02/O05/O10/O18 promovidas a R3.
* **Motivo:** As quatro provas reduzem a contagem `p-4` ou a soma em `z/z-1` com remocao explicita das bordas.
* **Red Team:** A prova nao fecha as orbitas `12p-48` nem O03; apenas o subbloco `6p-24` foi promovido.
* **Deve repetir?** Nao para O02/O05/O10/O18; repetir se o dominio `D` mudar.
* **Proximo passo:** Provar as orbitas `12p-48` do refino L0: O01/O04/O06/O08/O11/O13/O17/O20/O21.
* **Transferencia possivel:** As orbitas `12p-48` devem ser trataveis como reps `2p-8` em orbitas de tamanho 6 ou como combinacoes de duas copias do mecanismo atual.

### Deteccao de Anomalias

Nenhuma anomalia nova. O subbloco `6p-24` confirmou o padrao `2p-8` previsto.

### Exploracao Proativa

**Resultado obtido:** terceiro subbloco L0 promovido a R3.

**3 perguntas que ninguem fez:**

1. As nove orbitas `12p-48` podem ser fechadas por apenas quatro representantes independentes sob troca `z <-> z-1`?
2. O subtotal L0 ja provado tem uma formula agregada simples que deve ser auditada antes de atacar O03?
3. A orbita quadratica O03 pode cancelar exatamente o termo quadratico do agregado `(2,1)` quando combinada com `12p-48`?

**Conexao inesperada mais promissora:** consolidar os subblocos L0 lineares antes de O03 para isolar formalmente o termo `p^2`.
**Por que pode ser real:** ate agora todos os subblocos lineares fecharam por componentes elementares.
**Teste minimo:** provar `12p-48` e depois auditar o agregado linear L0 sem O03.
**Custo estimado:** medio.

---

## [21 Jul 2026] - Prova das orbitas L0 12p-48

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O01, O04, O06, O08, O11, O13, O17, O20 e O21 do refino L0 `(2,1)/(3,1)`.
* **Hipotese:** As nove orbitas `12p-48` sao orbitas de tamanho 6 cujos representantes valem `2p-8`.
* **Predicao:** Reps sem `z` devem valer `2p-8` por contagem `p-4`; reps com `z`, `z-1` ou `z(z-1)` devem decompor em componentes `[p-3,-2,p-3]` ou `[p-3,p-3,-2]`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_12p48_l0_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_12p48_l0.py`, checando contagens internas, componentes, reps restritos e totais orbitais.
* **Arquivos:** `teorias/prova_orbitas_12p48_l0_v1.md`; `validacoes/auditoria_orbitas_12p48_l0.py`; `resultados/auditoria_orbitas_12p48_l0.txt`; `teorias/refino_l0_assinaturas_21_31_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). Nove reps valem `2p-8`; nove orbitas valem `12p-48`.
* **Status:** O01/O04/O06/O08/O11/O13/O17/O20/O21 promovidas a R3.
* **Motivo:** As nove provas reduzem a contagens `p-4` ou a somas internas em `z`, `z-1`, `z(z-1)` com bordas removidas.
* **Red Team:** A prova nao fecha O03; a orbita quadratica continua separada e nao deve ser misturada aos subblocos lineares.
* **Deve repetir?** Nao para estas nove orbitas; repetir se o dominio `D` mudar.
* **Proximo passo:** Provar O03 rep `70`, orbita `[70,73,146,161,280,292]`, formula `-6p^2+42p-72`.
* **Transferencia possivel:** Com 20/21 orbitas do refino L0 fechadas, agora e possivel isolar O03 como unica fonte do termo quadratico no agregado `(2,1)`.

### Deteccao de Anomalias

Nenhuma anomalia nova. O bloco `12p-48` confirmou o padrao `2p-8`; a unica anomalia remanescente continua sendo O03.

### Exploracao Proativa

**Resultado obtido:** todos os subblocos lineares/constantes do refino L0 `(2,1)/(3,1)` foram fechados em R3.

**3 perguntas que ninguem fez:**

1. O03 e exatamente o negativo de seis copias de uma contagem de dominio bidimensional?
2. A formula agregada `(2,1)=-6p^2+102p-366` fica forçada por O03 mais os blocos R3 ja fechados?
3. O isolamento de O03 revela um novo tipo de maquina diferente de L0, talvez separavel de ordem `p^2`?

**Conexao inesperada mais promissora:** provar O03 por diferenca agregada como sanity check e depois por componentes diretos.
**Por que pode ser real:** todas as outras orbitas de `(2,1)` ja estao R3, entao o agregado R1 prediz O03 de modo rigidamente testavel.
**Teste minimo:** auditar O03 por soma direta, por diferenca do agregado `(2,1)` e por decomposicao local.
**Custo estimado:** medio.

---

## [21 Jul 2026] - Prova da orbita quadratica L0 O03

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O03 do refino L0 `(2,1)`.
* **Hipotese:** A orbita O03 e quadratica porque o representante `70=(x-1)y(x-y)` nao depende de `z`, gerando fator `p-4`, e a soma externa vale `-(p-3)`.
* **Predicao:** Rep `70` deve valer `-(p-3)(p-4)`; a orbita de tamanho 6 deve valer `-6p^2+42p-72`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbita_quadratica_l0_o03_v1.md`. Criada auditoria `validacoes/auditoria_orbita_quadratica_l0_o03.py`, checando soma interna em `x`, representante, soma direta da orbita e controle por diferenca do agregado `(2,1)`.
* **Arquivos:** `teorias/prova_orbita_quadratica_l0_o03_v1.md`; `validacoes/auditoria_orbita_quadratica_l0_o03.py`; `resultados/auditoria_orbita_quadratica_l0_o03.txt`; `teorias/refino_l0_assinaturas_21_31_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). Rep `70=-(p-3)(p-4)`; O03 `=-6p^2+42p-72`.
* **Status:** O03 promovida a R3. As 21 orbitas do refino L0 `(2,1)/(3,1)` agora estao cobertas por provas R3 locais.
* **Motivo:** A prova explica o termo quadratico por contagem de escolhas de `z` vezes soma externa `-(p-3)`, sem usar regressao.
* **Red Team:** A auditoria inicialmente falhou no controle por diferenca porque o subtotal das outras orbitas foi codificado incorretamente; corrigido para `60p-294` e rerodado com `PASSOU`. A prova direta ja estava correta.
* **Deve repetir?** Nao para O03; repetir se o dominio `D` mudar.
* **Proximo passo:** Consolidar as 21 orbitas do refino L0 `(2,1)/(3,1)` em uma prova agregada R3.
* **Transferencia possivel:** O mecanismo de O03 identifica uma submaquina separavel de ordem `p^2` dentro do rotulo L0.

### Deteccao de Anomalias

**Contexto:** auditoria de O03 por prova direta e controle por diferenca.
**O que era esperado:** prova direta e diferenca agregada baterem.
**O que foi observado:** a primeira execucao falhou apenas no controle por diferenca; a prova direta, soma da orbita e agregado `(2,1)` estavam corretos.
**Por que isso e estranho:** o erro parecia contradizer O03, mas era uma constante de controle mal codificada.
**Possiveis explicacoes:** bug no controle auxiliar, nao na teoria.
**Teste para distinguir:** corrigir subtotal das outras orbitas para `60p-294` e rerodar.
**Nivel:** artefato de auditoria corrigido.

### Exploracao Proativa

**Resultado obtido:** o refino L0 `(2,1)/(3,1)` esta fechado localmente em 21/21 orbitas R3.

**3 perguntas que ninguem fez:**

1. O bloco agregado L0 `(2,1)/(3,1)` pode ser incorporado ao mapa v2 aumentando cobertura R3 de 130 para 235 masks?
2. O termo quadratico de O03 e o unico termo `p^2` pendente em todas as assinaturas L0 ou apenas nesse subbloco?
3. A submaquina "sem z" deve ser separada formalmente de `L0_soma_quadratica_em_uma_variavel` no mapa v3?

**Conexao inesperada mais promissora:** atualizar o mapa de cobertura com o bloco L0 de 105 masks.
**Por que pode ser real:** agora todos os 105 masks do refino estao provados por orbitas R3.
**Teste minimo:** auditar agregado das 21 orbitas e cobertura nova do mapa.
**Custo estimado:** baixo.

---

## [21 Jul 2026] - Consolidacao agregada L0 (2,1)/(3,1)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para o bloco L0 das assinaturas `(2,1)` e `(3,1)`.
* **Hipotese:** As 21 orbitas provadas localmente somam `-6p^2+198p-822`.
* **Predicao:** A auditoria deve obter 105 masks unicos, subtotais `(2,1)=-6p^2+102p-366` e `(3,1)=96p-456`, e soma direta igual ao agregado.
* **Implementacao/Teste:** Criada prova `teorias/prova_agregada_l0_21_31_v1.md`. Criada auditoria `validacoes/auditoria_agregada_l0_21_31.py`, checando cobertura, valor orbital, subtotais por assinatura, soma por orbitas e soma direta via Hadamard.
* **Arquivos:** `teorias/prova_agregada_l0_21_31_v1.md`; `validacoes/auditoria_agregada_l0_21_31.py`; `resultados/auditoria_agregada_l0_21_31.txt`; `teorias/refino_l0_assinaturas_21_31_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). `masks_total=105`, `masks_unicos=105`, `coverage_ok=True`.
* **Status:** Bloco L0 `(2,1)/(3,1)` consolidado em R3.
* **Motivo:** A soma agregada foi verificada por dois caminhos: composicao das orbitas provadas e soma direta dos 105 masks.
* **Red Team:** O mapa global ainda nao foi atualizado; esta consolidacao fecha apenas este bloco de 105 masks.
* **Deve repetir?** Sim, se algum bloco global novo for incorporado ou se o dominio `D` mudar.
* **Proximo passo:** Atualizar o mapa de cobertura global, elevando cobertura R3 de 130 para 235 masks se a disjuncao passar.
* **Transferencia possivel:** O mesmo formato de consolidacao pode ser usado nos demais blocos L0 pendentes.

### Deteccao de Anomalias

Nenhuma anomalia nova. O termo quadratico agregado vem inteiramente de O03, como previsto.

### Exploracao Proativa

**Resultado obtido:** um bloco adicional de 105 masks esta pronto para entrar no mapa global R3.

**3 perguntas que ninguem fez:**

1. A cobertura R3 de 235 masks ja reduz o complemento aberto o suficiente para identificar o proximo gargalo estrutural?
2. O termo `-6p^2` do bloco L0 deve ser tratado como uma nova classe de maquina no mapa v3?
3. Os blocos L0 restantes podem ser fechados por reciclagem quase mecanica dos quatro tipos provados aqui?

**Conexao inesperada mais promissora:** atualizar o mapa global antes de escolher o proximo bloco, para medir o saldo real por assinatura.
**Por que pode ser real:** a distribuicao de pendencias muda bastante ao remover 105 masks.
**Teste minimo:** criar auditoria de cobertura v3 com central+risco+triangulo+L0(2,1)/(3,1).
**Custo estimado:** baixo.

---

## [21 Jul 2026] - Mapa complementar v3 com cobertura R3 de 235 masks

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2/R3 de contabilidade global; as formulas dos blocos sao herdadas de provas R3 locais.
* **Hipotese:** Os blocos R3 central, risco 52, triangulo com bordas e L0 `(2,1)/(3,1)` sao disjuntos e cobrem 235 dos 512 masks.
* **Predicao:** A auditoria deve obter `covered_unique=235`, `unresolved_total=277` e soma direta agregada `15T5-6p^2+279p-1473+6up-126u`.
* **Implementacao/Teste:** Criado mapa `teorias/mapa_complemento_512_masks_v3_beta.md`. Criada auditoria `validacoes/auditoria_mapa_complemento_512_v3.py`, checando contagens dos blocos, ausencia de sobreposicao, saldo por assinatura e soma direta dos 235 masks.
* **Arquivos:** `teorias/mapa_complemento_512_masks_v3_beta.md`; `validacoes/auditoria_mapa_complemento_512_v3.py`; `resultados/auditoria_mapa_complemento_512_v3.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). Cobertura: central 36, risco 52, triangulo 42, L0 105; total unico 235; saldo 277.
* **Status:** Mapa v3 criado. A cobertura R3 operacional subiu de 130 para 235 masks.
* **Motivo:** A auditoria confirmou disjuncao dos blocos e igualdade exata entre soma direta e formula agregada em todos os primos testados.
* **Red Team:** O mapa global v3 nao prova novas orbitas; ele apenas agrega blocos ja provados. O saldo de 277 masks ainda permanece R1/pendente.
* **Deve repetir?** Sim, sempre que um novo bloco R3 for incorporado ao mapa global.
* **Proximo passo:** Refinar por orbitas `S_3` o bloco L0 pendente de assinatura `(4,1)` com 45 masks, ou atacar `(3,2)` com 60 masks se a prioridade for reduzir o maior saldo.
* **Transferencia possivel:** O protocolo `refino -> provas por subblocos -> agregado -> mapa` pode ser reaplicado aos blocos L0 restantes.

### Deteccao de Anomalias

Nenhuma anomalia nova. O saldo v3 removeu completamente as assinaturas `(2,1)` e `(3,1)` do complemento, como previsto.

### Exploracao Proativa

**Resultado obtido:** o mapa complementar v3 tem 235/512 masks cobertos por blocos R3.

**3 perguntas que ninguem fez:**

1. A assinatura `(4,1)` recicla os mesmos quatro tipos L0 (`-18`, `6p-42`, `6p-24`, `12p-48`) ou exige nova maquina?
2. O maior bloco pendente `(3,2)` com 60 masks contem algum termo quadratico analogo a O03?
3. A distribuicao do saldo v3 por assinatura sugere uma filtragem por numero de bordas capaz de prever quais blocos terao termo `u`?

**Conexao inesperada mais promissora:** comparar `(4,1)` e `(3,2)` antes de provar tudo, procurando assinatura de maquinas ja conhecidas.
**Por que pode ser real:** o mapa v3 mostra blocos pendentes com tamanhos estruturados `45` e `60`, compatíveis com multiplos de orbitas `S_3`.
**Teste minimo:** rodar um refino orbital apenas para `(4,1)` e classificar as formulas por representante contra `p,u,T5,p^2`.
**Custo estimado:** medio.

---

## [21 Jul 2026] - Refino orbital L0 da assinatura (4,1)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 beta; diagnostico por orbitas e ajuste exato finito, sem prova formal.
* **Hipotese:** O saldo v3 na assinatura `(4,1)` pertence a maquina L0 e deve decompor em orbitas `S_3` sem componente `T5`.
* **Predicao:** As 45 masks devem particionar em orbitas `S_3`, com ajustes exatos na base `p^3,p^2,p,1,up,u,T5` e coeficiente de `T5` igual a zero.
* **Implementacao/Teste:** Criado `validacoes/refino_l0_assinatura_41.py`, reutilizando a enumeracao no dominio restrito `D`, transformada de Hadamard e ajuste exato por fracao racional.
* **Arquivos:** `teorias/refino_l0_assinatura_41_v1_beta.md`; `validacoes/refino_l0_assinatura_41.py`; `resultados/refino_l0_assinatura_41.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 11 primos. Foram encontradas 9 orbitas cobrindo 45/45 masks, `ajustes_falhos=[]`, `orbitas_com_T5=[]`.
* **Formula agregada experimental:** `S_(4,1)=6up+30p-60u-246`.
* **Status:** Refino `(4,1)` concluido como beta. Nao promover ate provar as orbitas.
* **Motivo:** A classificacao separa um alvo prioritario com termo `up`, tres orbitas com termo `u` e cinco orbitas lineares em `p`.
* **Red Team:** O ajuste em 11 primos pode ser coincidencia; a contabilidade orbital e confiavel, mas as formulas precisam de prova local ou auditoria independente.
* **Deve repetir?** Sim, depois das provas locais, para consolidar o agregado `(4,1)` em R3.
* **Proximo passo:** Provar O01, representante `79=x(x-1)y(y-1)(x-y)`, formula orbital experimental `6u(p-4)`.
* **Transferencia possivel:** Os blocos lineares `6p-42` e `6p-24` provavelmente reciclam as decomposicoes do L0 `(2,1)/(3,1)`; a orbita O01 pode reciclar a identidade `J=2u` com fator livre `p-4`.

### Deteccao de Anomalias

**Contexto:** refino do saldo v3 na assinatura `(4,1)`.
**O que era esperado:** formulas L0 sem `T5`, possivelmente lineares em `p` e `u`.
**O que foi observado:** uma orbita de tamanho 3 tem termo `6up-24u = 6u(p-4)`.
**Por que isso e estranho:** no bloco L0 `(2,1)/(3,1)`, o termo quadratico vinha de uma variavel livre; aqui a variavel livre parece multiplicar uma soma quartica `u`, nao uma constante.
**Possiveis explicacoes:** fator livre em `z` combinado com a identidade `J=2u`; artefato do ajuste; ou nova submaquina L0 de borda quartica.
**Teste para distinguir:** provar O01 por separacao da variavel livre e reduzir a soma restante a `J=2u`.
**Nivel:** anomalia leve/promissora.

### Exploracao Proativa

**Resultado obtido:** a assinatura `(4,1)` foi reduzida a 9 orbitas sem `T5`.

**3 perguntas que ninguem fez:**

1. A orbita O01 e exatamente uma copia de `J=2u` multiplicada por tres escolhas simetricas e por `p-4`?
2. As orbitas `-24-12u` sao bordas removidas da mesma soma O01, ou exigem identidade diferente?
3. A presenca de `up` em `(4,1)` antecipa o tipo de termo que vai aparecer em `(5,1)` e `(6,1)` no saldo v3?

**Conexao inesperada mais promissora:** tratar O01 como "mask 511 parcial sem dois fatores de diferenca" e tentar a mesma reducao quartica.
**Por que pode ser real:** a formula `6u(p-4)` sugere produto de tamanho de fibra livre por soma Jacobsthal.
**Teste minimo:** auditar o representante `79` separando a soma interna em `z` e comparando o resto com `2u`.
**Custo estimado:** baixo/medio.

---

## [21 Jul 2026] - Prova da orbita O01 do refino (4,1)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para a orbita O01 da assinatura `(4,1)`.
* **Hipotese:** O representante `79=x(x-1)y(y-1)(x-y)` nao depende de `z`, entao sua soma restrita deve ser `J(p)(p-4)=2u(p-4)`.
* **Predicao:** Os tres masks da orbita `[79,179,316]` devem valer individualmente `2u(p-4)`, e a soma orbital deve valer `6u(p-4)`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbita_41_o01_v1.md`. Criada auditoria `validacoes/auditoria_orbita_41_o01.py`, checando soma direta, reducao bidimensional a `J=2u`, tamanho da fibra livre `p-4` e soma orbital.
* **Arquivos:** `teorias/prova_orbita_41_o01_v1.md`; `validacoes/auditoria_orbita_41_o01.py`; `resultados/auditoria_orbita_41_o01.txt`; `teorias/refino_l0_assinatura_41_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). Cada representante vale `2u(p-4)`; O01 vale `6u(p-4)`.
* **Status:** O01 promovida a R3.
* **Motivo:** A prova reduz O01 a uma copia de `J(p)=2u` multiplicada pela fibra livre `p-4`; os outros dois masks sao renomeacoes por `S_3`.
* **Red Team:** A orbita nao indica nova maquina; a explicacao mais simples e reaproveitamento direto de `J=2u`. A prova nao cobre O03/O04/O06.
* **Deve repetir?** Nao para O01; repetir se o dominio `D` mudar.
* **Proximo passo:** Provar as tres orbitas `(4,1)` com formula `-24-12u`: O03, O04 e O06.
* **Transferencia possivel:** O mecanismo "soma `J=2u` vezes fibra livre" deve ser procurado em `(5,1)` e `(6,1)` antes de refinos mais pesados.

### Deteccao de Anomalias

Nenhuma anomalia nova. A aparente anomalia `up` do refino foi explicada como `J(p)` multiplicado por uma variavel livre.

### Exploracao Proativa

**Resultado obtido:** O01 de `(4,1)` foi fechada por reducao direta a `J=2u`.

**3 perguntas que ninguem fez:**

1. As orbitas `-24-12u` sao O01 com duas bordas subtraidas, ou sao copias independentes de `J=2u` com fibras degeneradas?
2. O agregado `(4,1)` pode ser provado por uma identidade unica de inclusao-exclusao em vez de quatro subprovas?
3. A aparicao de `p-4` como fibra livre fornece uma regra combinatoria para prever termos `up` no saldo v3?

**Conexao inesperada mais promissora:** tentar provar O03/O04/O06 por inclusao-exclusao a partir de O01.
**Por que pode ser real:** as tres orbitas valem `-24-12u`, que tem o mesmo componente `u` de O01 sem o fator `p`.
**Teste minimo:** auditar representantes `91`, `103` e `115` decompondo em soma base `J=2u` menos bordas.
**Custo estimado:** medio.

---

## [21 Jul 2026] - Prova das orbitas (4,1) com formula -24-12u

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O03, O04 e O06 da assinatura `(4,1)`.
* **Hipotese:** Os representantes `91`, `103` e `115` decompoem em duas componentes quadraticas elementares `-2` e uma componente `-J(p)=-2u`.
* **Predicao:** Cada representante deve valer `-4-2u`; cada orbita de tamanho 6 deve valer `-24-12u`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_41_menos24_menos12u_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_41_menos24_menos12u.py`, checando formulas internas ponto a ponto, componentes, valores restritos e somas orbitais.
* **Arquivos:** `teorias/prova_orbitas_41_menos24_menos12u_v1.md`; `validacoes/auditoria_orbitas_41_menos24_menos12u.py`; `resultados/auditoria_orbitas_41_menos24_menos12u.txt`; `teorias/refino_l0_assinatura_41_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos `p == 1 mod 4` (`13..137`). Reps `91/103/115=-4-2u`; O03/O04/O06 `=-24-12u`.
* **Status:** O03, O04 e O06 promovidas a R3.
* **Motivo:** A prova explica o termo `u` por uma componente `-J(p)` e as constantes por somas quadraticas elementares.
* **Red Team:** A prova nao usa ajuste finito; a auditoria checa as formulas internas. Ainda nao cobre as orbitas lineares O02/O05/O08/O07/O09.
* **Deve repetir?** Nao para estas tres orbitas; repetir se o dominio `D` mudar.
* **Proximo passo:** Provar as orbitas lineares restantes de `(4,1)`: O02/O05/O08 com `6p-42` e O07/O09 com `6p-24`.
* **Transferencia possivel:** A decomposicao `[-2,-2,-2u]` sugere que orbitas com um fator livre parcial podem ser tratadas por somas internas curtas antes de recorrer a ferramentas hipergeometricas.

### Deteccao de Anomalias

Nenhuma anomalia nova. As tres orbitas confirmaram a explicacao por bordas mais `J=2u`.

### Exploracao Proativa

**Resultado obtido:** O bloco `(4,1)` agora tem 4/9 orbitas provadas em R3, cobrindo o termo `6up-60u-72` do agregado experimental.

**3 perguntas que ninguem fez:**

1. As cinco orbitas lineares restantes podem ser fechadas por uma unica tabela de somas internas sem `J`?
2. O agregado `(4,1)` ja pode ser rederivado por subtracao das quatro orbitas R3 contra o refino para prever exatamente o bloco linear restante?
3. A ausencia total de `T5` em `(4,1)` e consequencia apenas da falta de triangulo completo de diferencas, ou de uma simetria mais forte?

**Conexao inesperada mais promissora:** provar as cinco orbitas lineares juntas, agrupando reps que usam somas internas `sum chi(z)` e `sum chi(z(z-1))`.
**Por que pode ser real:** os valores `6p-42` e `6p-24` ja apareceram em blocos L0 anteriores.
**Teste minimo:** adaptar a auditoria das orbitas L0 `6p-42`/`6p-24` para reps `87/107/118/117/122`.
**Custo estimado:** baixo/medio.

---

## [21 Jul 2026] - Prova das orbitas lineares e agregado (4,1)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para as orbitas lineares O02/O05/O07/O08/O09 e para o agregado completo `(4,1)`.
* **Hipotese:** As cinco orbitas lineares restantes de `(4,1)` sao explicadas por somas internas elementares em `z`, `z-1` e `z(z-1)`, sem termo `u` ou `T5`.
* **Predicao:** O02/O05/O08 devem valer `6p-42`; O07/O09 devem valer `6p-24`; somando todas as 9 orbitas, o bloco `(4,1)` deve valer `6up+30p-60u-246`.
* **Implementacao/Teste:** Criadas prova e auditoria das lineares (`teorias/prova_orbitas_41_lineares_v1.md`, `validacoes/auditoria_orbitas_41_lineares.py`) e auditoria agregada (`validacoes/auditoria_agregada_41.py`).
* **Arquivos:** `teorias/prova_orbitas_41_lineares_v1.md`; `validacoes/auditoria_orbitas_41_lineares.py`; `resultados/auditoria_orbitas_41_lineares.txt`; `teorias/prova_agregada_41_v1.md`; `validacoes/auditoria_agregada_41.py`; `resultados/auditoria_agregada_41.txt`; `teorias/refino_l0_assinatura_41_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Reps `87/107/118=p-7`; reps `117/122=2p-8`; agregado `(4,1)` com 45 masks unicos vale `6up+30p-60u-246`.
* **Status:** Bloco `(4,1)` consolidado em R3.
* **Motivo:** Todas as 9 orbitas agora tem provas locais R3 e a soma direta dos 45 masks bate com a formula agregada.
* **Red Team:** A auditoria agregada controla dupla contagem e assinatura. O mapa global ainda nao foi atualizado; portanto o ganho de cobertura ainda nao entrou no mapa v4.
* **Deve repetir?** Sim quando o bloco for incorporado ao mapa global.
* **Proximo passo:** Atualizar o mapa global de cobertura adicionando estes 45 masks R3 ao mapa v3.
* **Transferencia possivel:** O padrao das orbitas lineares deve acelerar os blocos pendentes `(5,1)`, `(6,1)` e possivelmente partes de `(3,2)`.

### Deteccao de Anomalias

Nenhuma anomalia nova. O bloco `(4,1)` fechou exatamente como previsto pelo refino beta.

### Exploracao Proativa

**Resultado obtido:** a cobertura R3 local ganhou mais 45 masks, prontos para entrar no mapa global.

**3 perguntas que ninguem fez:**

1. Ao remover `(4,1)`, o saldo v4 destaca `(3,2)` como unico gargalo dominante ou aparecem blocos pequenos mais baratos?
2. O termo `6up` de `(4,1)` cancela parcialmente termos `up` de blocos futuros, sugerindo uma estrutura global mais simples?
3. A regra "soma interna curta + bordas" classifica todo o setor com uma unica diferenca?

**Conexao inesperada mais promissora:** atualizar o mapa antes de escolher `(3,2)`, porque o saldo por assinatura pode mudar a prioridade real.
**Por que pode ser real:** o bloco `(4,1)` era um dos maiores saldos; removê-lo pode expor uma hierarquia diferente.
**Teste minimo:** criar `mapa_complemento_512_masks_v4_beta.md` e auditoria v4 com central+risco+triangulo+L0(2,1)/(3,1)+(4,1).
**Custo estimado:** baixo.

---

## [21 Jul 2026] - Mapa complementar v4 com cobertura R3 de 280 masks

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2/R3 de contabilidade global; as formulas dos blocos sao herdadas de provas R3 locais.
* **Hipotese:** O bloco R3 `(4,1)` e disjunto dos blocos ja cobertos no mapa v3 e eleva a cobertura de 235 para 280 masks.
* **Predicao:** A auditoria deve obter `covered_unique=280`, `unresolved_total=232` e soma direta agregada `15T5-6p^2+309p-1719+12up-186u`.
* **Implementacao/Teste:** Criado `teorias/mapa_complemento_512_masks_v4_beta.md`. Criada auditoria `validacoes/auditoria_mapa_complemento_512_v4.py`, checando contagens por bloco, ausencia de sobreposicao, saldo por assinatura e soma direta dos 280 masks.
* **Arquivos:** `teorias/mapa_complemento_512_masks_v4_beta.md`; `validacoes/auditoria_mapa_complemento_512_v4.py`; `resultados/auditoria_mapa_complemento_512_v4.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Cobertura: central 36, risco 52, triangulo 42, L0 `(2,1)/(3,1)` 105, L0 `(4,1)` 45; total unico 280; saldo 232.
* **Status:** Mapa v4 criado. A cobertura R3 operacional subiu de 235 para 280 masks.
* **Motivo:** A auditoria confirmou disjuncao dos blocos e igualdade exata entre soma direta e formula agregada em todos os primos testados.
* **Red Team:** O mapa global v4 nao prova novos masks; ele apenas agrega blocos ja provados. Os 232 masks restantes permanecem pendentes.
* **Deve repetir?** Sim, sempre que um novo bloco R3 for incorporado ao mapa global.
* **Proximo passo:** Refinar por orbitas `S_3` a assinatura pendente `(3,2)` com 60 masks; alternativa: `(2,2)` com 45 masks.
* **Transferencia possivel:** O sucesso do fluxo `(4,1)` sugere testar se `(3,2)` tambem se decompõe em somas internas curtas antes de usar maquinaria mais pesada.

### Deteccao de Anomalias

Nenhuma anomalia nova. A remocao de `(4,1)` do saldo ocorreu exatamente como previsto.

### Exploracao Proativa

**Resultado obtido:** mapa v4 cobre 280/512 masks por blocos R3.

**3 perguntas que ninguem fez:**

1. O saldo `(3,2)` de 60 masks contem termos `u`/`up`, ou e puramente linear como parte do setor de bordas?
2. O saldo `(2,2)` de 45 masks e uma versao mais simples de `(3,2)` e deve ser usado como prototipo?
3. A formula global coberta ja mostra cancelamentos que preveem o formato do complemento total?

**Conexao inesperada mais promissora:** refinar `(3,2)` e `(2,2)` apenas em modo R1 comparativo antes de escolher qual provar.
**Por que pode ser real:** ambos tem dois fatores de diferenca e podem compartilhar maquinas.
**Teste minimo:** criar refino orbital para `(3,2)` e classificar formulas por `p,u,T5,p^2`.
**Custo estimado:** medio.

---

## [21 Jul 2026] - Refino orbital da assinatura (3,2)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 beta; diagnostico por orbitas e ajuste exato finito, sem prova formal.
* **Hipotese:** A assinatura pendente `(3,2)` deve decompor por orbitas `S_3` em formulas sem `T5`, possivelmente com apenas termos lineares em `p` e `u`.
* **Predicao:** As 60 masks devem particionar em orbitas `S_3`, com ajustes exatos na base `p^3,p^2,p,1,up,u,T5` e coeficiente de `T5` igual a zero.
* **Implementacao/Teste:** Criado `validacoes/refino_assinatura_32.py`, reutilizando enumeracao no dominio restrito `D`, transformada de Hadamard e ajuste exato por fracao racional.
* **Arquivos:** `teorias/refino_assinatura_32_v1_beta.md`; `validacoes/refino_assinatura_32.py`; `resultados/refino_assinatura_32.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 11 primos. Foram encontradas 12 orbitas cobrindo 60/60 masks, `ajustes_falhos=[]`, `orbitas_com_T5=[]`.
* **Formula agregada experimental:** `S_(3,2)=60p-396-24u`.
* **Status:** Refino `(3,2)` concluido como beta. Nao promover ate provar as orbitas.
* **Motivo:** A classificacao reduz o maior saldo pendente a 10 orbitas lineares em `p` e 2 orbitas com termo `u`.
* **Red Team:** O ajuste em 11 primos pode ser coincidencia; a contabilidade orbital e confiavel, mas as formulas precisam de prova local ou auditoria independente.
* **Deve repetir?** Sim, depois das provas locais, para consolidar o agregado `(3,2)` em R3.
* **Proximo passo:** Provar O03/O04, reps `205/206`, formula orbital experimental `-24-12u`.
* **Transferencia possivel:** O padrao das orbitas lineares deve reciclar diretamente as provas de `(4,1)`; os blocos `3p-21` e `9p-27` podem revelar nova contagem elementar.

### Deteccao de Anomalias

**Contexto:** refino do maior saldo v4, assinatura `(3,2)`.
**O que era esperado:** possivel mistura com termos `T5` por haver dois fatores de diferenca.
**O que foi observado:** zero orbitas com `T5`; o termo `u` aparece apenas em O03/O04.
**Por que isso e estranho:** a assinatura tem dois fatores de diferenca, mas ainda parece governada por somas internas curtas, nao por momentos `T5`.
**Possiveis explicacoes:** falta o triangulo completo de diferencas; as bordas removidas matam o momento `T5`; ou a classificacao de maquinas deve separar quantidade de diferencas de conectividade do grafo de fatores.
**Teste para distinguir:** provar O03/O04 por decomposicao interna e verificar se as demais orbitas sao puramente elementares.
**Nivel:** anomalia leve/promissora.

### Exploracao Proativa

**Resultado obtido:** o maior saldo pendente foi reduzido a 12 orbitas sem `T5`.

**3 perguntas que ninguem fez:**

1. O criterio real para `T5` e conectividade triangular dos tres pares, nao apenas numero de fatores de diferenca?
2. As orbitas `3p-21` e `9p-27` indicam estabilizadores de tamanho 3 com contagens assimetricas que podem prever `(2,2)`?
3. O agregado `60p-396-24u` cancelaria exatamente parte de algum bloco `(2,2)` ou `(5,1)`?

**Conexao inesperada mais promissora:** atacar O03/O04 primeiro, porque isso isola todo o termo `u` de `(3,2)`.
**Por que pode ser real:** no refino, O03/O04 sao as unicas orbitas com `u`; se forem fechadas, o restante vira puramente elementar.
**Teste minimo:** adaptar a auditoria `-24-12u` de `(4,1)` aos reps `205/206`.
**Custo estimado:** baixo/medio.

---

## [21 Jul 2026] - Prova das orbitas (3,2) com formula -24-12u

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O03 e O04 da assinatura `(3,2)`.
* **Hipotese:** Os representantes `205` e `206` reduzem por soma interna em `z` a duas componentes quadraticas elementares `-2` e uma componente `-J(p)=-2u`.
* **Predicao:** Cada representante deve valer `-4-2u`; cada orbita de tamanho 6 deve valer `-24-12u`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_32_menos24_menos12u_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_32_menos24_menos12u.py`, checando formula interna ponto a ponto, componentes, valores restritos e somas orbitais.
* **Arquivos:** `teorias/prova_orbitas_32_menos24_menos12u_v1.md`; `validacoes/auditoria_orbitas_32_menos24_menos12u.py`; `resultados/auditoria_orbitas_32_menos24_menos12u.txt`; `teorias/refino_assinatura_32_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Reps `205/206=-4-2u`; O03/O04 `=-24-12u`.
* **Status:** O03 e O04 promovidas a R3.
* **Motivo:** A prova isola todo o termo `u` do refino `(3,2)` por uma componente `-J(p)`.
* **Red Team:** A prova nao usa ajuste finito; a auditoria checa as formulas internas. Ainda nao cobre as 10 orbitas lineares restantes.
* **Deve repetir?** Nao para estas duas orbitas; repetir se o dominio `D` mudar.
* **Proximo passo:** Provar as seis orbitas `(3,2)` com formula `6p-42`: O01/O02/O07/O08/O09/O12.
* **Transferencia possivel:** A concentracao do termo `u` em O03/O04 deixa o restante do bloco `(3,2)` como setor puramente elementar, provavelmente reutilizavel em `(2,2)`.

### Deteccao de Anomalias

Nenhuma anomalia nova. A anomalia leve do refino foi explicada: o termo `u` esta inteiramente em duas orbitas `-24-12u`.

### Exploracao Proativa

**Resultado obtido:** o componente aritmetico `u` de `(3,2)` foi isolado e fechado em R3.

**3 perguntas que ninguem fez:**

1. As seis orbitas `6p-42` sao todas a mesma soma interna com bordas renomeadas?
2. As orbitas pequenas `3p-21` e `9p-27` resultam de estabilizadores ou de contagens internas distintas?
3. A assinatura `(2,2)` tera tambem todo o termo `u` concentrado em duas orbitas?

**Conexao inesperada mais promissora:** provar as seis orbitas `6p-42` juntas por uma tabela unica de representantes.
**Por que pode ser real:** todas tem tamanho 6 e a mesma formula; o padrao ja apareceu em `(4,1)` e L0 `(2,1)/(3,1)`.
**Teste minimo:** adaptar a auditoria de orbitas lineares para reps `199/203/217/218/220/236`.
**Custo estimado:** baixo/medio.

---

## [21 Jul 2026] - Prova das orbitas (3,2) com formula 6p-42

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O01, O02, O07, O08, O09 e O12 da assinatura `(3,2)`.
* **Hipotese:** As seis orbitas `6p-42` sao explicadas por somas internas elementares em `x-z`, `z(x-z)` e `(z-1)(x-z)`.
* **Predicao:** Cada representante deve valer `p-7`; cada orbita de tamanho 6 deve valer `6p-42`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_32_6p42_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_32_6p42.py`, checando formulas internas ponto a ponto, componentes, valores restritos e somas orbitais.
* **Arquivos:** `teorias/prova_orbitas_32_6p42_v1.md`; `validacoes/auditoria_orbitas_32_6p42.py`; `resultados/auditoria_orbitas_32_6p42.txt`; `teorias/refino_assinatura_32_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Reps `199/203/217/218/220/236=p-7`; O01/O02/O07/O08/O09/O12 `=6p-42`.
* **Status:** Seis orbitas promovidas a R3.
* **Motivo:** A prova reduz todos os representantes a componentes com uma entrada `p-3` e duas entradas `-2`.
* **Red Team:** A prova nao usa ajuste finito; a auditoria checa os componentes. Ainda faltam as quatro orbitas pequenas O05/O11/O06/O10.
* **Deve repetir?** Nao para estas seis orbitas; repetir se o dominio `D` mudar.
* **Proximo passo:** Provar O05/O11 com `3p-21` e O06/O10 com `9p-27`.
* **Transferencia possivel:** O padrao de somas internas em `x-z` deve ser testado no bloco `(2,2)` antes de novas decomposicoes.

### Deteccao de Anomalias

Nenhuma anomalia nova. As seis orbitas `6p-42` repetem o padrao elementar visto em blocos anteriores.

### Exploracao Proativa

**Resultado obtido:** 8/12 orbitas de `(3,2)` estao fechadas em R3.

**3 perguntas que ninguem fez:**

1. As orbitas pequenas restantes diferem apenas pelo tamanho do estabilizador, ou por uma soma interna diferente?
2. O valor `9p-27=3(3p-9)` sugere tres copias de uma contagem `p-3` sem bordas adicionais?
3. O agregado restante apos subtrair as 8 orbitas R3 forca exatamente `24p-60`?

**Conexao inesperada mais promissora:** provar as quatro orbitas pequenas juntas e depois consolidar `(3,2)` imediatamente.
**Por que pode ser real:** todos os termos `u` ja foram fechados; o restante e puramente linear.
**Teste minimo:** auditoria dos reps `213/234` para `3p-21` e `214/233` para `9p-27`.
**Custo estimado:** baixo.

---

## [21 Jul 2026] - Prova das orbitas pequenas e agregado (3,2)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O05/O06/O10/O11 e para o agregado completo da assinatura `(3,2)`.
* **Hipotese:** As quatro orbitas pequenas restantes de `(3,2)` sao explicadas por somas internas elementares; a diferenca entre `3p-21` e `9p-27` vem do valor do representante e do estabilizador orbital, nao de termo aritmetico novo.
* **Predicao:** O05/O11 devem valer `3p-21`, O06/O10 devem valer `9p-27`, e a soma das 12 orbitas deve fechar exatamente em `S_(3,2)=60p-396-24u`.
* **Implementacao/Teste:** Criadas a prova local `teorias/prova_orbitas_32_pequenas_v1.md` e a auditoria `validacoes/auditoria_orbitas_32_pequenas.py`. Em seguida foi criada a prova agregada `teorias/prova_agregada_32_v1.md` com auditoria independente `validacoes/auditoria_agregada_32.py`.
* **Arquivos:** `teorias/prova_orbitas_32_pequenas_v1.md`; `validacoes/auditoria_orbitas_32_pequenas.py`; `resultados/auditoria_orbitas_32_pequenas.txt`; `teorias/prova_agregada_32_v1.md`; `validacoes/auditoria_agregada_32.py`; `resultados/auditoria_agregada_32.txt`; `teorias/refino_assinatura_32_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Reps `213/234=p-7`, orbitas O05/O11 `=3p-21`; reps `214/233=3p-9`, orbitas O06/O10 `=9p-27`. A auditoria agregada confirmou 60 masks unicos, assinatura correta e soma `60p-396-24u`.
* **Status:** Bloco `(3,2)` consolidado em R3.
* **Motivo:** Todas as 12 orbitas da assinatura agora possuem prova local ou auditoria agregada sem depender de ajuste finito.
* **Red Team:** A promocao vale para o bloco `(3,2)` isolado. O mapa global ainda nao foi recalculado com estes 60 masks, portanto a cobertura total segue oficialmente em v4 ate a criacao do mapa v5.
* **Deve repetir?** Nao para estas orbitas, salvo mudanca de dominio, ordem dos bits ou normalizacao de `u`.
* **Proximo passo:** Atualizar o mapa global de cobertura incorporando o bloco `(3,2)` e gerar `mapa_complemento_512_masks_v5_beta`.
* **Transferencia possivel:** O padrao de orbitas pequenas por estabilizador deve ser usado como controle inicial no refino da assinatura `(2,2)`.

### Deteccao de Anomalias

Nenhuma anomalia nova. A diferenca entre `3p-21` e `9p-27` foi explicada por representantes com componentes `[-2,-2,p-3]` versus `[p-3,p-3,p-3]`.

### Exploracao Proativa

**Resultado obtido:** o bloco `(3,2)` foi fechado em R3 com formula agregada `60p-396-24u`.

**3 perguntas que ninguem fez:**

1. O saldo v5 apos remover `(3,2)` ainda tera termo `u` concentrado em poucas assinaturas, ou o `u` passa a se distribuir?
2. As orbitas pequenas por estabilizador predizem automaticamente os blocos de tamanho 3 em `(2,2)`?
3. A ausencia de `T5` em `(3,2)` sugere que o gatilho real de `T5` exige o ciclo completo dos tres fatores de diferenca, nao dois fatores com bordas?

**Conexao inesperada mais promissora:** recalcular o mapa global antes de atacar `(2,2)`, porque o saldo v5 pode revelar uma assinatura menor ou uma simetria complementar.
**Por que pode ser real:** a incorporacao de 60 masks muda a distribuicao das assinaturas pendentes e pode alterar a prioridade otima.
**Teste minimo:** auditoria v5 com cobertura, soma direta e lista de assinaturas pendentes.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Mapa global v5 com bloco (3,2)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 para o mapa global; R3 herdado apenas para os blocos provados.
* **Hipotese:** Incorporar o bloco `(3,2)` de 60 masks R3 ao mapa v4 deve elevar a cobertura de 280 para 340 masks sem sobreposicao, removendo integralmente a assinatura `(3,2)` do saldo.
* **Predicao:** A soma coberta deve ser `15T5 - 6p^2 + 369p - 2115 + 12up - 210u`, com 172 masks pendentes.
* **Implementacao/Teste:** Criada auditoria `validacoes/auditoria_mapa_complemento_512_v5.py`, reutilizando os blocos v4 e as orbitas de `validacoes/auditoria_agregada_32.py`. A saida foi salva em `resultados/auditoria_mapa_complemento_512_v5.txt`.
* **Arquivos:** `teorias/mapa_complemento_512_masks_v5_beta.md`; `validacoes/auditoria_mapa_complemento_512_v5.py`; `resultados/auditoria_mapa_complemento_512_v5.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. `covered_total=340`, `covered_unique=340`, `unresolved_total=172`, `overlap_ok=True`, `block_32_sig_ok=True`, `counts_ok=True`.
* **Status:** Mapa v5 concluido. A cobertura R3 auditada passou de `280/512` para `340/512`.
* **Motivo:** A soma direta por Hadamard dos 340 masks coincide com a formula agregada em todos os primos testados.
* **Red Team:** O mapa global continua R2 porque e uma contabilidade de blocos; os 172 masks restantes nao devem ser tratados como explicados. A promocao R3 permanece restrita aos blocos com provas dedicadas.
* **Deve repetir?** Sim quando o proximo bloco pendente for provado, gerando v6.
* **Proximo passo:** Refinar a assinatura `(2,2)`, agora maior bloco pendente com 45 masks.
* **Transferencia possivel:** Usar como baseline de cobertura antes de testar se `(2,2)` compartilha os padroes elementares de `(3,2)`, `(4,1)` e L0.

### Deteccao de Anomalias

Nenhuma anomalia nova. A assinatura `(3,2)` desapareceu do saldo exatamente como previsto; o maior bloco pendente passou a ser `(2,2)` com 45 masks.

### Exploracao Proativa

**Resultado obtido:** mapa v5 com 340/512 masks cobertos por blocos provados.

**3 perguntas que ninguem fez:**

1. O saldo de 172 masks tem simetria de complemento que permita fechar dois blocos de uma vez?
2. A assinatura `(2,2)` e uma borda degenerada de `(3,2)` ou exige uma decomposicao nova?
3. O termo quadratico `-6p^2` ja esta totalmente explicado por L0, ou reaparece localmente em `(2,2)` com cancelamento global?

**Conexao inesperada mais promissora:** refinar `(2,2)` antes de qualquer frente historica, porque e o maior saldo e pode revelar se os termos quadraticos ficaram confinados ao L0.
**Por que pode ser real:** o mapa v5 isolou `(2,2)` como maior bloco, e as assinaturas ja fechadas sugerem que quantidade de fatores de diferenca nao basta para prever `T5`.
**Teste minimo:** decompor os 45 masks `(2,2)` por orbitas `S_3`, ajustar contra `p,u,T5` e listar orbitas com termo quadratico.
**Custo estimado:** baixo/medio.

---

## [22 Jul 2026] - Refino orbital da assinatura (2,2)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 beta; diagnostico por orbitas e ajuste exato finito, sem prova formal.
* **Hipotese:** A assinatura pendente `(2,2)` deve decompor por orbitas `S_3` em formulas elementares sem `T5`; se houver termo quadratico, ele deve ficar concentrado em poucas orbitas degeneradas.
* **Predicao:** Os 45 masks devem particionar em orbitas `S_3`, com ajustes exatos na base `p^3,p^2,p,1,up,u,T5` e coeficiente de `T5` igual a zero.
* **Implementacao/Teste:** Criado `validacoes/refino_assinatura_22.py`, reutilizando a enumeracao no dominio restrito `D`, transformada de Hadamard e ajuste exato por fracao racional.
* **Arquivos:** `teorias/refino_assinatura_22_v1_beta.md`; `validacoes/refino_assinatura_22.py`; `resultados/refino_assinatura_22.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 11 primos. Foram encontradas 9 orbitas cobrindo 45/45 masks, `ajustes_falhos=[]`, `orbitas_com_T5=[]`.
* **Formula agregada experimental:** `S_(2,2)=-6p^2+105p-369`.
* **Status:** Refino `(2,2)` concluido como beta. Nao promover ate provar as orbitas.
* **Motivo:** A classificacao reduz o maior saldo pendente a 7 orbitas lineares em `p` e 2 orbitas quadraticas.
* **Red Team:** O ajuste em 11 primos pode ser coincidencia; a contabilidade orbital e confiavel, mas as formulas precisam de prova local ou auditoria independente.
* **Deve repetir?** Sim, depois das provas locais, para consolidar o agregado `(2,2)` em R3.
* **Proximo passo:** Provar O07/O09, reps `212/232`, formula orbital experimental `-3p^2+21p-36`.
* **Transferencia possivel:** As orbitas lineares devem reciclar componentes de `(3,2)` e L0; as orbitas quadraticas podem explicar se o termo `-6p^2` do mapa permanece confinado a blocos degenerados.

### Deteccao de Anomalias

**Contexto:** refino do maior saldo v5, assinatura `(2,2)`.
**O que era esperado:** possivel aparicao de termo `T5` por haver dois fatores de diferenca.
**O que foi observado:** zero orbitas com `T5`; o termo quadratico aparece apenas nas orbitas pequenas O07/O09.
**Por que isso e estranho:** `(2,2)` tem dois fatores de diferenca, mas nao aciona `T5`; alem disso, o termo `p^2` aparece concentrado em duas orbitas de tamanho 3.
**Possiveis explicacoes:** as orbitas O07/O09 contam complementos de diagonais proibidas; ou o termo quadratico e uma borda degenerada que cancela globalmente com L0 em mapas posteriores.
**Teste para distinguir:** provar O07/O09 por soma interna direta e identificar a origem do fator `-(p-3)(p-4)` ou equivalente.
**Nivel:** anomalia leve/promissora.

### Exploracao Proativa

**Resultado obtido:** o bloco `(2,2)` foi reduzido a 9 orbitas sem `T5`, com agregado quadratico.

**3 perguntas que ninguem fez:**

1. As duas orbitas quadraticas O07/O09 sao complementares por troca simultanea `t -> 1-t` nos vertices?
2. O padrao `-3p^2+21p-36` e tres copias de uma contagem `-(p-3)(p-4)`?
3. O saldo restante depois de fechar `(2,2)` ficara sem termo quadratico, indicando confinamento total de `p^2`?

**Conexao inesperada mais promissora:** provar O07/O09 primeiro, porque elas carregam todo o termo quadratico do bloco.
**Por que pode ser real:** as outras sete orbitas sao lineares e parecem reutilizar provas elementares ja fechadas.
**Teste minimo:** auditoria dos reps `212/232` contra decomposicao interna e soma direta em 14 primos.
**Custo estimado:** baixo/medio.

---

## [22 Jul 2026] - Prova das orbitas quadraticas (2,2)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O07/O09 da assinatura `(2,2)`.
* **Hipotese:** As orbitas quadraticas O07/O09 sao tres copias de representantes que valem `-(p-3)(p-4)`, por soma quadratica completa com quatro exclusoes no dominio `D`.
* **Predicao:** Reps `212/232` devem valer `-(p-3)(p-4)`; as orbitas O07/O09, de tamanho 3, devem valer `-3p^2+21p-36`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_22_quadraticas_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_22_quadraticas.py`, checando as somas internas em `z`, os componentes externos e a soma direta via Hadamard.
* **Arquivos:** `teorias/prova_orbitas_22_quadraticas_v1.md`; `validacoes/auditoria_orbitas_22_quadraticas.py`; `resultados/auditoria_orbitas_22_quadraticas.txt`; `teorias/refino_assinatura_22_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. `rep212=rep232=-(p-3)(p-4)`; O07/O09 `=-3p^2+21p-36`.
* **Status:** O07 e O09 promovidas a R3.
* **Motivo:** A prova nao usa ajuste finito; deriva os representantes por soma quadratica completa e exclusoes explicitas `0,1,x,y`.
* **Red Team:** A auditoria separa os termos removidos `z=1` no rep `212` e `z=0` no rep `232`; ainda nao fecha as sete orbitas lineares restantes de `(2,2)`.
* **Deve repetir?** Nao para O07/O09, salvo mudanca de dominio, ordem dos bits ou normalizacao.
* **Proximo passo:** Provar as orbitas `(2,2)` lineares `12p-48`: O02/O05/O08.
* **Transferencia possivel:** O mecanismo `-(p-3)(p-4)` confirma que o termo quadratico de `(2,2)` e borda degenerada, reutilizavel em outros saldos com representantes independentes de um fator de diferenca.

### Deteccao de Anomalias

A anomalia do refino foi explicada parcialmente: todo o termo quadratico de `(2,2)` vem das duas orbitas pequenas O07/O09. Nao apareceu termo `T5` nem `u`.

### Exploracao Proativa

**Resultado obtido:** as duas orbitas quadraticas de `(2,2)` foram fechadas em R3.

**3 perguntas que ninguem fez:**

1. As orbitas `12p-48` sao exatamente duas copias de componentes `2p-8`, como no triangulo com bordas?
2. O agregado das sete orbitas lineares restantes e `147p-297` depois de remover O07/O09?
3. O mapa v6, apos fechar `(2,2)`, removera todo termo `p^2` novo do saldo pendente?

**Conexao inesperada mais promissora:** provar O02/O05/O08 juntas, pois todas tem formula `12p-48` e tamanho 6.
**Por que pode ser real:** a familia `12p-48` ja apareceu em L0 e em triangulo com bordas como soma de componentes lineares elementares.
**Teste minimo:** auditoria de representantes `197/202/216` por decomposicao interna em 14 primos.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Prova das orbitas (2,2) com formula 12p-48

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O02/O05/O08 da assinatura `(2,2)`.
* **Hipotese:** As tres orbitas `12p-48` sao explicadas por representantes que valem `2p-8`, derivados de somas internas lineares em `x-z` ou quadraticas em `z(x-z)`.
* **Predicao:** Reps `197/202/216` devem valer `2p-8`; as orbitas O02/O05/O08, de tamanho 6, devem valer `12p-48`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_22_12p48_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_22_12p48.py`, checando formulas internas, componentes, representantes via Hadamard e somas orbitais.
* **Arquivos:** `teorias/prova_orbitas_22_12p48_v1.md`; `validacoes/auditoria_orbitas_22_12p48.py`; `resultados/auditoria_orbitas_22_12p48.txt`; `teorias/refino_assinatura_22_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Reps `197/202/216=2p-8`; O02/O05/O08 `=12p-48`.
* **Status:** O02, O05 e O08 promovidas a R3.
* **Motivo:** A prova reduz os representantes a componentes `[p-3,-2,p-3]` ou `[-2,p-3,p-3]`, sem ajuste finito.
* **Red Team:** A prova cobre apenas tres das sete orbitas lineares restantes; O03/O04/O06 e O01 ainda precisam de auditoria dedicada.
* **Deve repetir?** Nao para estas tres orbitas, salvo mudanca de dominio, ordem dos bits ou normalizacao.
* **Proximo passo:** Provar O03/O04/O06 com `6p-42` e O01 com `9p-27`.
* **Transferencia possivel:** O padrao `2p-8` confirma reciclagem dos blocos L0/triangulo; pode acelerar as orbitas lineares finais de `(2,2)`.

### Deteccao de Anomalias

Nenhuma anomalia nova. As orbitas `12p-48` seguem o padrao elementar esperado.

### Exploracao Proativa

**Resultado obtido:** cinco das nove orbitas de `(2,2)` estao fechadas em R3.

**3 perguntas que ninguem fez:**

1. O01 `9p-27` pode ser provada junto com O03/O04/O06 por componentes `[p-3,p-3,p-3]` versus `[p-3,-2,-2]`?
2. As quatro orbitas restantes somam `33p-81`, o que sugere uma auditoria agregada curta?
3. O fechamento completo de `(2,2)` tornara o mapa v6 sem termo quadratico adicional alem do ja incorporado?

**Conexao inesperada mais promissora:** provar as quatro orbitas lineares finais em um unico arquivo.
**Por que pode ser real:** todas usam somente formulas elementares sem `u` nem `T5`.
**Teste minimo:** auditoria dos reps `195/198/201/204` em 14 primos.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Orbitas lineares finais e agregado (2,2)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O01/O03/O04/O06 e para o agregado completo da assinatura `(2,2)`.
* **Hipotese:** As quatro orbitas lineares finais de `(2,2)` sao explicadas pela soma interna comum `sum chi(x-z)` com exclusoes `0,1,x,y`; juntando as 9 orbitas provadas, o bloco deve somar `-6p^2+105p-369`.
* **Predicao:** O01 deve valer `9p-27`; O03/O04/O06 devem valer `6p-42`; o agregado dos 45 masks deve valer `-6p^2+105p-369`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_22_lineares_finais_v1.md` e auditoria `validacoes/auditoria_orbitas_22_lineares_finais.py`. Em seguida foi criada prova agregada `teorias/prova_agregada_22_v1.md` com auditoria `validacoes/auditoria_agregada_22.py`.
* **Arquivos:** `teorias/prova_orbitas_22_lineares_finais_v1.md`; `validacoes/auditoria_orbitas_22_lineares_finais.py`; `resultados/auditoria_orbitas_22_lineares_finais.txt`; `teorias/prova_agregada_22_v1.md`; `validacoes/auditoria_agregada_22.py`; `resultados/auditoria_agregada_22.txt`; `teorias/refino_assinatura_22_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Rep `195=3p-9`, reps `198/201/204=p-7`; O01 `=9p-27`, O03/O04/O06 `=6p-42`. A auditoria agregada confirmou `masks_unicos=45`, `signature_ok=True` e `S_(2,2)=-6p^2+105p-369`.
* **Status:** Bloco `(2,2)` consolidado em R3.
* **Motivo:** Todas as 9 orbitas da assinatura agora possuem prova local ou auditoria agregada, sem depender de ajuste finito.
* **Red Team:** A promocao vale para o bloco `(2,2)` isolado. O mapa global ainda nao foi recalculado com estes 45 masks; ate v6, a cobertura oficial do mapa permanece v5.
* **Deve repetir?** Nao para estas orbitas, salvo mudanca de dominio, ordem dos bits ou normalizacao.
* **Proximo passo:** Atualizar o mapa global de cobertura incorporando `(2,2)` e gerar v6.
* **Transferencia possivel:** O fechamento de `(2,2)` confirma que dois fatores de diferenca sem triangulo completo nao produzem `T5`; isso deve orientar a triagem dos saldos restantes.

### Deteccao de Anomalias

A ausencia de `T5` em `(2,2)` foi reforcada. O termo quadratico do bloco foi inteiramente explicado pelas orbitas O07/O09, enquanto as sete orbitas restantes sao lineares elementares.

### Exploracao Proativa

**Resultado obtido:** o bloco `(2,2)` foi fechado em R3.

**3 perguntas que ninguem fez:**

1. Depois do mapa v6, o maior saldo restante sera uma assinatura de borda pura ou uma assinatura com um fator de diferenca?
2. A regra empirica "sem triangulo completo, sem `T5`" sobrevive nos saldos `(1,2)` e `(5,1)`?
3. A soma dos blocos R3 ate v6 simplifica o termo quadratico para um padrao interpretavel em L0 + `(2,2)`?

**Conexao inesperada mais promissora:** atualizar o mapa v6 antes de escolher a proxima assinatura, porque a distribuicao de saldos muda substancialmente com a remocao de 45 masks.
**Por que pode ser real:** `(2,2)` era o maior bloco v5; removido ele, a prioridade pode mudar para uma assinatura menor mas estruturalmente mais informativa.
**Teste minimo:** auditoria v6 com cobertura, formula coberta e saldo por assinatura.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Mapa global v6 com bloco (2,2)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 para o mapa global; R3 herdado apenas para os blocos provados.
* **Hipotese:** Incorporar o bloco `(2,2)` de 45 masks R3 ao mapa v5 deve elevar a cobertura de 340 para 385 masks sem sobreposicao, removendo integralmente a assinatura `(2,2)` do saldo.
* **Predicao:** A soma coberta deve ser `15T5 - 12p^2 + 474p - 2484 + 12up - 210u`, com 127 masks pendentes.
* **Implementacao/Teste:** Criada auditoria `validacoes/auditoria_mapa_complemento_512_v6.py`, reutilizando os blocos v5 e as orbitas de `validacoes/auditoria_agregada_22.py`. A saida foi salva em `resultados/auditoria_mapa_complemento_512_v6.txt`.
* **Arquivos:** `teorias/mapa_complemento_512_masks_v6_beta.md`; `validacoes/auditoria_mapa_complemento_512_v6.py`; `resultados/auditoria_mapa_complemento_512_v6.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. `covered_total=385`, `covered_unique=385`, `unresolved_total=127`, `overlap_ok=True`, `block_22_sig_ok=True`, `counts_ok=True`.
* **Status:** Mapa v6 concluido. A cobertura R3 auditada passou de `340/512` para `385/512`.
* **Motivo:** A soma direta por Hadamard dos 385 masks coincide com a formula agregada em todos os primos testados.
* **Red Team:** O mapa global continua R2 porque e uma contabilidade de blocos; os 127 masks restantes nao devem ser tratados como explicados. A promocao R3 permanece restrita aos blocos com provas dedicadas.
* **Deve repetir?** Sim quando o proximo bloco pendente for provado, gerando v7.
* **Proximo passo:** Refinar a assinatura `(3,0)`, agora maior bloco pendente com 20 masks.
* **Transferencia possivel:** Como `(3,0)` nao tem fatores de diferenca, ele pode servir como controle de borda pura para comparar contra blocos com uma ou duas diferencas.

### Deteccao de Anomalias

Nenhuma anomalia nova. A assinatura `(2,2)` desapareceu do saldo exatamente como previsto; o maior bloco pendente passou a ser `(3,0)` com 20 masks.

### Exploracao Proativa

**Resultado obtido:** mapa v6 com 385/512 masks cobertos por blocos provados.

**3 perguntas que ninguem fez:**

1. O bloco `(3,0)` e puramente polinomial em `p` ou ainda carrega `u` por bordas quarticas?
2. A ausencia total de fatores de diferenca em `(3,0)` implica uma prova por produto de somas univariadas?
3. O saldo restante de 127 masks se organiza por complemento em pares de assinaturas pequenas e grandes?

**Conexao inesperada mais promissora:** refinar `(3,0)` antes das tarefas historicas, porque ele e o maior saldo e pode estabelecer o baseline de borda sem diferencas.
**Por que pode ser real:** os blocos recentes mostraram que a conectividade dos fatores de diferenca e decisiva para `T5`; `(3,0)` e o extremo sem conectividade.
**Teste minimo:** decompor os 20 masks `(3,0)` por orbitas `S_3`, ajustar contra `p,u,T5` e listar classes.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Refino orbital da assinatura (3,0)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 beta; diagnostico por orbitas e ajuste exato finito, sem prova formal.
* **Hipotese:** A assinatura pendente `(3,0)` e um bloco de borda pura sem fatores de diferenca, portanto deve decompor em formulas lineares em `p`, sem `u`, sem `T5` e sem termo quadratico.
* **Predicao:** Os 20 masks devem particionar em orbitas `S_3`, com ajustes exatos na base `p^3,p^2,p,1,up,u,T5` e coeficientes de `T5`, `u`, `up` e `p^2` iguais a zero.
* **Implementacao/Teste:** Criado `validacoes/refino_assinatura_30.py`, reutilizando enumeracao no dominio restrito `D`, transformada de Hadamard e ajuste exato por fracao racional.
* **Arquivos:** `teorias/refino_assinatura_30_v1_beta.md`; `validacoes/refino_assinatura_30.py`; `resultados/refino_assinatura_30.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 11 primos. Foram encontradas 6 orbitas cobrindo 20/20 masks, `ajustes_falhos=[]`, `orbitas_com_T5=[]`.
* **Formula agregada experimental:** `S_(3,0)=36p-156`.
* **Status:** Refino `(3,0)` concluido como beta. Nao promover ate provar as orbitas.
* **Motivo:** A classificacao confirma o papel de `(3,0)` como controle de borda pura: todas as orbitas sao lineares em `p`.
* **Red Team:** O ajuste em 11 primos pode ser coincidencia; a contabilidade orbital e confiavel, mas as formulas precisam de prova local ou auditoria independente.
* **Deve repetir?** Sim, depois das provas locais, para consolidar o agregado `(3,0)` em R3.
* **Proximo passo:** Provar O01/O02, reps `7/11`, formula orbital experimental `12p-48`.
* **Transferencia possivel:** A ausencia de `u` e `T5` em `(3,0)` reforca a triagem por conectividade dos fatores de diferenca antes de atacar blocos com uma ou duas diferencas.

### Deteccao de Anomalias

Nenhuma anomalia negativa. O resultado confirmou a expectativa de borda pura: zero `T5`, zero `u`, zero `p^2`.

### Exploracao Proativa

**Resultado obtido:** o maior saldo v6 foi reduzido a 6 orbitas lineares.

**3 perguntas que ninguem fez:**

1. O par O03/O06 `3p-9` corresponde aos monomios totalmente sem deslocamento e totalmente deslocados?
2. O par O04/O05 `3p-21` e apenas o mesmo mecanismo com uma exclusao extra por deslocamento misto?
3. Depois de fechar `(3,0)`, os blocos de 18 masks `(1,1)`, `(1,2)`, `(5,1)` se separam por complemento de bordas?

**Conexao inesperada mais promissora:** provar O01/O02 primeiro, pois sao as duas orbitas maiores e ambas valem `12p-48`.
**Por que pode ser real:** orbitas `12p-48` ja foram fechadas em L0 e `(2,2)` por componentes elementares `2p-8`.
**Teste minimo:** auditoria de representantes `7/11` em 14 primos, checando contagem de escolhas admissiveis e soma direta das orbitas.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Prova das orbitas (3,0) com formula 12p-48

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O01/O02 da assinatura `(3,0)`.
* **Hipotese:** As orbitas O01/O02 sao explicadas por representantes independentes de `z`, com exatamente `p-4` escolhas admissiveis de `z` e soma externa igual a `2`.
* **Predicao:** Reps `7/11` devem valer `2p-8`; as orbitas O01/O02, de tamanho 6, devem valer `12p-48`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_30_12p48_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_30_12p48.py`, checando contagem de `z`, soma externa, representantes via Hadamard e somas orbitais.
* **Arquivos:** `teorias/prova_orbitas_30_12p48_v1.md`; `validacoes/auditoria_orbitas_30_12p48.py`; `resultados/auditoria_orbitas_30_12p48.txt`; `teorias/refino_assinatura_30_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Reps `7/11=2p-8`; O01/O02 `=12p-48`.
* **Status:** O01 e O02 promovidas a R3.
* **Motivo:** A prova reduz os representantes a `2(p-4)`, sem ajuste finito.
* **Red Team:** A prova cobre apenas as duas orbitas maiores; O03/O04/O05/O06 ainda precisam de auditoria dedicada.
* **Deve repetir?** Nao para estas duas orbitas, salvo mudanca de dominio, ordem dos bits ou normalizacao.
* **Proximo passo:** Provar as orbitas pequenas `(3,0)`: O03/O06 `3p-9` e O04/O05 `3p-21`.
* **Transferencia possivel:** O mecanismo de borda pura deve ajudar a fechar os blocos pendentes sem fatores de diferenca, como `(2,0)` e `(4,0)`.

### Deteccao de Anomalias

Nenhuma anomalia nova. O resultado confirma que O01/O02 sao orbitas de borda pura sem `u`, `T5` ou termo quadratico.

### Exploracao Proativa

**Resultado obtido:** duas das seis orbitas de `(3,0)` foram fechadas em R3.

**3 perguntas que ninguem fez:**

1. O03/O06 `3p-9` sao representantes unitarios com soma externa `3p-9` sem multiplicador orbital?
2. O04/O05 `3p-21` diferem por uma exclusao extra que transforma `3p-9` em `3p-21`?
3. O agregado restante apos O01/O02 e `12p-60`, sugerindo prova conjunta curta?

**Conexao inesperada mais promissora:** provar as quatro orbitas pequenas juntas.
**Por que pode ser real:** todas dependem apenas de produtos de tres fatores de vertice e de exclusoes no dominio `D`.
**Teste minimo:** auditoria de representantes `21/42/22/26` em 14 primos.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Orbitas pequenas e agregado (3,0)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O03/O04/O05/O06 e para o agregado completo da assinatura `(3,0)`.
* **Hipotese:** As quatro orbitas pequenas de `(3,0)` sao explicadas por somas internas elementares em `z` ou `z-1`; juntando as 6 orbitas provadas, o bloco deve somar `36p-156`.
* **Predicao:** O03/O06 devem valer `3p-9`; O04/O05 devem valer `3p-21`; o agregado dos 20 masks deve valer `36p-156`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_30_pequenas_v1.md` e auditoria `validacoes/auditoria_orbitas_30_pequenas.py`. Em seguida foi criada prova agregada `teorias/prova_agregada_30_v1.md` com auditoria `validacoes/auditoria_agregada_30.py`.
* **Arquivos:** `teorias/prova_orbitas_30_pequenas_v1.md`; `validacoes/auditoria_orbitas_30_pequenas.py`; `resultados/auditoria_orbitas_30_pequenas.txt`; `teorias/prova_agregada_30_v1.md`; `validacoes/auditoria_agregada_30.py`; `resultados/auditoria_agregada_30.txt`; `teorias/refino_assinatura_30_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Reps `21/42=3p-9`, reps `22/26=p-7`; O03/O06 `=3p-9`, O04/O05 `=3p-21`. A auditoria agregada confirmou `masks_unicos=20`, `signature_ok=True` e `S_(3,0)=36p-156`.
* **Status:** Bloco `(3,0)` consolidado em R3.
* **Motivo:** Todas as 6 orbitas da assinatura agora possuem prova local ou auditoria agregada, sem depender de ajuste finito.
* **Red Team:** A promocao vale para o bloco `(3,0)` isolado. O mapa global ainda nao foi recalculado com estes 20 masks; ate v7, a cobertura oficial do mapa permanece v6.
* **Deve repetir?** Nao para estas orbitas, salvo mudanca de dominio, ordem dos bits ou normalizacao.
* **Proximo passo:** Atualizar o mapa global de cobertura incorporando `(3,0)` e gerar v7.
* **Transferencia possivel:** O fechamento de `(3,0)` fortalece o modelo de borda pura para futuras assinaturas `(2,0)` e `(4,0)`.

### Deteccao de Anomalias

Nenhuma anomalia nova. O bloco `(3,0)` confirmou ausencia de `u`, `T5` e termo quadratico.

### Exploracao Proativa

**Resultado obtido:** o bloco `(3,0)` foi fechado em R3.

**3 perguntas que ninguem fez:**

1. O mapa v7 deixara `(1,1)`, `(1,2)` e `(5,1)` como triplo empate de 18 masks?
2. As assinaturas de borda pura restantes `(2,0)` e `(4,0)` podem ser fechadas com o mesmo pacote de prova de `(3,0)`?
3. A soma global apos v7 separa nitidamente setores com e sem fatores de diferenca?

**Conexao inesperada mais promissora:** atualizar o mapa v7 antes de escolher entre os blocos empatados.
**Por que pode ser real:** remover `(3,0)` pode mudar a prioridade e evidenciar uma simetria de complemento.
**Teste minimo:** auditoria v7 com cobertura, formula coberta e saldo por assinatura.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Mapa global v7 com bloco (3,0)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 para o mapa global; R3 herdado apenas dos blocos provados.
* **Hipotese:** Incorporar o bloco `(3,0)` de 20 masks R3 ao mapa v6 deve elevar a cobertura de 385 para 405 masks sem sobreposicao, removendo integralmente a assinatura `(3,0)` do saldo.
* **Predicao:** A soma coberta deve ser `15T5 - 12p^2 + 510p - 2640 + 12up - 210u`, com 107 masks pendentes.
* **Implementacao/Teste:** Criada auditoria `validacoes/auditoria_mapa_complemento_512_v7.py`, reutilizando os blocos v6 e as orbitas de `validacoes/auditoria_agregada_30.py`. A saida foi salva em `resultados/auditoria_mapa_complemento_512_v7.txt` e a nota beta em `teorias/mapa_complemento_512_masks_v7_beta.md`.
* **Arquivos:** `teorias/mapa_complemento_512_masks_v7_beta.md`; `validacoes/auditoria_mapa_complemento_512_v7.py`; `resultados/auditoria_mapa_complemento_512_v7.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. `covered_total=405`, `covered_unique=405`, `unresolved_total=107`, `overlap_ok=True`, `block_30_sig_ok=True`, `counts_ok=True`.
* **Status:** Mapa v7 concluido. A cobertura R3 auditada passou de `385/512` para `405/512`.
* **Motivo:** A soma direta por Hadamard dos 405 masks coincide com a formula agregada em todos os primos testados.
* **Red Team:** O mapa global continua R2 porque e uma contabilidade de blocos; os 107 masks restantes nao devem ser tratados como explicados. A promocao R3 permanece restrita aos blocos com provas dedicadas.
* **Deve repetir?** Sim quando o proximo bloco pendente for provado, gerando v8.
* **Proximo passo:** Refinar a assinatura `(1,1)` com 18 masks por orbitas de `S_3`. Ha empate com `(1,2)` e `(5,1)`, mas `(1,1)` e o menor caso com um fator de vertice e um fator de diferenca.
* **Transferencia possivel:** O mapa v7 separa as bordas puras ja fechadas de blocos com conectividade minima; o refino `(1,1)` deve testar se um unico fator de diferenca ja introduz fenomenos alem de formulas lineares elementares.

### Deteccao de Anomalias

Nenhuma anomalia negativa. A assinatura `(3,0)` desapareceu do saldo exatamente como previsto. O novo saldo tem triplo empate de 18 masks em `(1,1)`, `(1,2)` e `(5,1)`.

### Exploracao Proativa

**Resultado obtido:** mapa v7 com 405/512 masks cobertos por blocos provados.

**3 perguntas que ninguem fez:**

1. O triplo empate `(1,1)`, `(1,2)`, `(5,1)` e estrutural por complemento/translacao ou apenas efeito da filtragem por blocos ja fechados?
2. A primeira assinatura com um fator de diferenca, `(1,1)`, ainda e puramente linear em `p`, ou introduz `u` por bordas quarticas locais?
3. A soma dos saldos de borda pura `(2,0)` e `(4,0)` fecha independentemente antes de qualquer bloco com diferenca, sugerindo uma decomposicao por numero de arestas internas no grafo de fatores?

**Conexao inesperada mais promissora:** refinar `(1,1)` antes de `(2,0)/(4,0)`.
**Por que pode ser real:** `(1,1)` e o menor caso que mistura fator de vertice e fator de diferenca, portanto testa a fronteira entre borda pura e conectividade aritmetica sem esperar os blocos maiores.
**Teste minimo:** decompor os 18 masks `(1,1)` por orbitas `S_3`, ajustar contra `p,u,T5` e listar quais orbitas sao lineares, quadraticas ou quarticas.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Refino orbital da assinatura (1,1)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 beta; diagnostico por orbitas e ajuste exato finito, sem prova formal.
* **Hipotese:** A assinatura `(1,1)`, menor caso misto com um fator de vertice e um fator de diferenca, deve decompor em formulas polinomiais elementares sem `T5`; o termo quadratico pode aparecer por bordas do dominio `D`.
* **Predicao:** Os 18 masks devem particionar em orbitas de `S_3`, com ajustes exatos na base `p^3,p^2,p,1,up,u,T5`, sem coeficiente de `T5` e sem falhas de ajuste.
* **Implementacao/Teste:** Criado `validacoes/refino_assinatura_11.py`, reutilizando enumeracao no dominio restrito `D`, transformada de Hadamard, orbitas `S_3` e ajuste exato por fracao racional.
* **Arquivos:** `teorias/refino_assinatura_11_v1_beta.md`; `validacoes/refino_assinatura_11.py`; `resultados/refino_assinatura_11.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 11 primos. Foram encontradas 4 orbitas cobrindo 18/18 masks, `ajustes_falhos=[]`, `orbitas_com_T5=[]`.
* **Formula agregada experimental:** `S_(1,1)=-12p^2+96p-192`.
* **Status:** Refino `(1,1)` concluido como beta. Nao promover ate provar as orbitas.
* **Motivo:** A classificacao mostra que um unico fator de diferenca ainda nao introduz `T5` nem `u`; duas orbitas sao quadraticas e duas sao lineares.
* **Red Team:** O ajuste em 11 primos pode ser coincidencia; a contabilidade orbital e confiavel, mas as formulas precisam de prova local ou auditoria independente.
* **Deve repetir?** Sim, depois das provas locais, para consolidar o agregado `(1,1)` em R3.
* **Proximo passo:** Provar O01/O02, reps `65/66`, formula orbital experimental `-6p^2+42p-72`.
* **Transferencia possivel:** O termo quadratico de `(1,1)` deve ser comparado com as orbitas quadraticas ja fechadas em L0 e `(2,2)`, pois pode vir do mesmo mecanismo de exclusoes no dominio `D`.

### Deteccao de Anomalias

Anomalia estrutural leve: `(1,1)` nao e puramente linear. As orbitas O01/O02 sao quadraticas, embora nao carreguem `u` nem `T5`. Isso sugere que o primeiro fator de diferenca cria degeneracao polinomial de borda, mas ainda nao conteudo aritmetico quartico.

### Exploracao Proativa

**Resultado obtido:** a assinatura `(1,1)` foi reduzida a 4 orbitas sem `T5`.

**3 perguntas que ninguem fez:**

1. As duas orbitas quadraticas O01/O02 sao exatamente o produto de uma soma externa `-p+3` por `p-4` escolhas admissiveis de `z`?
2. As orbitas lineares O03/O04 sao pares complementares por troca `z -> z-1`, ou exigem identidades distintas de exclusao?
3. O mesmo padrao "duas quadraticas + duas lineares" aparece em `(1,2)` apos complementar uma borda, ou o segundo fator de diferenca ja introduz `u`?

**Conexao inesperada mais promissora:** provar O01/O02 primeiro por reducao bidimensional.
**Por que pode ser real:** os representantes `65=x(x-y)` e `66=(x-1)(x-y)` sao independentes de `z`; o fator `z` deve entrar apenas como contagem de exclusoes `p-4`.
**Teste minimo:** auditoria de representantes `65/66` em 14 primos, checando a soma externa `-p+3`, o fator admissivel `p-4` e a soma orbital.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Prova das orbitas quadraticas (1,1)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O01/O02 da assinatura `(1,1)`.
* **Hipotese:** As orbitas quadraticas O01/O02 sao explicadas por representantes independentes de `z`, com `p-4` escolhas admissiveis de `z` e soma externa `3-p`.
* **Predicao:** Reps `65/66` devem valer `-(p-3)(p-4)`; as orbitas O01/O02, de tamanho 6, devem valer `-6p^2+42p-72`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_11_quadraticas_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_11_quadraticas.py`, checando identidade interna por `x`, contagem admissivel de `z`, representantes via Hadamard e somas orbitais.
* **Arquivos:** `teorias/prova_orbitas_11_quadraticas_v1.md`; `validacoes/auditoria_orbitas_11_quadraticas.py`; `resultados/auditoria_orbitas_11_quadraticas.txt`; `teorias/refino_assinatura_11_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Reps `65/66=-(p-3)(p-4)`; O01/O02 `=-6p^2+42p-72`.
* **Status:** O01 e O02 promovidas a R3.
* **Motivo:** A prova deriva os representantes por soma externa `E=3-p` e fibra `z` de tamanho `p-4`, sem ajuste finito.
* **Red Team:** A promocao vale apenas para O01/O02. As orbitas lineares O03/O04 ainda precisam de prova dedicada antes de consolidar `(1,1)`.
* **Deve repetir?** Nao para O01/O02, salvo mudanca de dominio, ordem dos bits ou normalizacao.
* **Proximo passo:** Provar O03/O04, reps `80/96`, formula orbital experimental `6p-24`.
* **Transferencia possivel:** O mesmo mecanismo `-(p-3)(p-4)` ja apareceu em orbitas quadraticas de L0 e `(2,2)`, reforcando a interpretacao de termo quadratico como borda degenerada do dominio `D`.

### Deteccao de Anomalias

A anomalia quadratica de `(1,1)` foi explicada para O01/O02: ela vem da multiplicacao da soma externa `3-p` pela fibra admissivel `p-4`, nao de `u` ou `T5`.

### Exploracao Proativa

**Resultado obtido:** duas das quatro orbitas de `(1,1)` foram fechadas em R3.

**3 perguntas que ninguem fez:**

1. As orbitas O03/O04 `6p-24` sao duas copias de representantes `2p-8`, como em blocos lineares anteriores?
2. O agregado restante apos O01/O02 e `12p-48`, exatamente a escala das orbitas lineares ja recorrentes?
3. A prova das orbitas lineares de `(1,1)` pode ser escrita como especializacao de uma familia geral `a(x-y)` com uma variavel livre?

**Conexao inesperada mais promissora:** provar O03/O04 em um unico arquivo curto.
**Por que pode ser real:** o agregado restante e `12p-48`, padrao ja fechado varias vezes por componentes elementares.
**Teste minimo:** auditoria de representantes `80/96` em 14 primos, checando componentes e soma direta das orbitas.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Prova das orbitas lineares (1,1)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para O03/O04 da assinatura `(1,1)`.
* **Hipotese:** As orbitas lineares O03/O04 sao explicadas por somas internas em `z` que removem os pontos `0,1,x,y`, reduzindo os representantes a componentes externos `2` e `3-p`.
* **Predicao:** Reps `80/96` devem valer `2p-8`; as orbitas O03/O04, de tamanho 3, devem valer `6p-24`.
* **Implementacao/Teste:** Criada prova `teorias/prova_orbitas_11_lineares_v1.md`. Criada auditoria `validacoes/auditoria_orbitas_11_lineares.py`, checando as somas internas em `z`, os componentes externos, os representantes via Hadamard e as somas orbitais.
* **Arquivos:** `teorias/prova_orbitas_11_lineares_v1.md`; `validacoes/auditoria_orbitas_11_lineares.py`; `resultados/auditoria_orbitas_11_lineares.txt`; `teorias/refino_assinatura_11_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Reps `80/96=2p-8`; O03/O04 `=6p-24`.
* **Status:** O03 e O04 promovidas a R3.
* **Motivo:** A prova deriva os representantes por somas completas de caracteres, sem ajuste finito.
* **Red Team:** A promocao vale para O03/O04. Como O01/O02 ja estavam R3, o proximo passo natural e a consolidacao agregada de `(1,1)`.
* **Deve repetir?** Nao para O03/O04, salvo mudanca de dominio, ordem dos bits ou normalizacao.
* **Proximo passo:** Consolidar as quatro orbitas de `(1,1)` em prova agregada R3.
* **Transferencia possivel:** O padrao `2p-8` reforca que orbitas lineares com um fator de diferenca isolado ainda sao controladas por somas elementares, nao por `u` ou `T5`.

### Deteccao de Anomalias

Nenhuma anomalia nova. O agregado restante apos O01/O02 era `12p-48` e foi explicado exatamente por O03/O04.

### Exploracao Proativa

**Resultado obtido:** todas as quatro orbitas de `(1,1)` agora tem prova local R3.

**3 perguntas que ninguem fez:**

1. O bloco `(1,2)` preserva a ausencia de `T5`, ou o segundo fator de diferenca muda a natureza da soma?
2. A assinatura `(5,1)` e complemento estrutural de `(1,2)` apos remover os blocos ja fechados?
3. A formula agregada de `(1,1)` pode ser incorporada ao mapa v8 sem alterar nenhum coeficiente de `u` ou `T5`, isolando apenas o termo quadratico?

**Conexao inesperada mais promissora:** consolidar `(1,1)` antes de atacar `(1,2)`.
**Por que pode ser real:** a consolidacao fecha um bloco inteiro de 18 masks e atualiza o saldo global de forma limpa.
**Teste minimo:** auditoria agregada de `(1,1)` em 14 primos, com unicidade de masks, assinatura correta e formula `-12p^2+96p-192`.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Prova agregada do bloco (1,1)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para o agregado completo da assinatura `(1,1)`.
* **Hipotese:** As quatro orbitas provadas O01/O02/O03/O04 cobrem todos os 18 masks da assinatura `(1,1)` e somam `-12p^2+96p-192`.
* **Predicao:** A auditoria agregada deve confirmar `masks_unicos=18`, `signature_ok=True`, cada soma orbital direta e a soma direta dos 18 masks contra a formula agregada.
* **Implementacao/Teste:** Criada prova `teorias/prova_agregada_11_v1.md` e auditoria `validacoes/auditoria_agregada_11.py`, reutilizando as formulas locais R3 de O01/O02 e O03/O04.
* **Arquivos:** `teorias/prova_agregada_11_v1.md`; `validacoes/auditoria_agregada_11.py`; `resultados/auditoria_agregada_11.txt`; `teorias/refino_assinatura_11_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. A auditoria confirmou `masks_total=18`, `masks_unicos=18`, `unique_ok=True`, `signature_ok=True` e `S_(1,1)=-12p^2+96p-192`.
* **Status:** Bloco `(1,1)` consolidado em R3.
* **Motivo:** Todas as quatro orbitas tem prova local R3 e a auditoria agregada elimina risco de sobreposicao ou assinatura incorreta.
* **Red Team:** A promocao vale para o bloco `(1,1)` isolado. O mapa global ainda precisa ser recalculado para incorporar estes 18 masks.
* **Deve repetir?** Nao para o bloco isolado, salvo mudanca de dominio, ordem dos bits ou normalizacao.
* **Proximo passo:** Atualizar o mapa global de cobertura incorporando `(1,1)` e gerar v8.
* **Transferencia possivel:** O fechamento de `(1,1)` mostra que um fator de diferenca isolado produz apenas termos polinomiais em `p`, inclusive quadratico, sem `u` nem `T5`; isso orienta o red team de `(1,2)` e `(5,1)`.

### Deteccao de Anomalias

A anomalia estrutural de `(1,1)` foi absorvida: o termo quadratico vem apenas de O01/O02; O03/O04 explicam o saldo linear `12p-48`.

### Exploracao Proativa

**Resultado obtido:** o bloco `(1,1)` foi fechado em R3.

**3 perguntas que ninguem fez:**

1. O mapa v8 reduzira o saldo para `89` masks e deixara `(1,2)`/`(5,1)` como empate principal?
2. O termo quadratico global apos v8 tera interpretacao como soma dos blocos L0, `(2,2)` e `(1,1)`?
3. Se `(1,2)` ainda nao contiver `T5`, qual e o menor padrao de conectividade que realmente reintroduz conteudo quartico?

**Conexao inesperada mais promissora:** atualizar o mapa v8 antes de refinar `(1,2)`.
**Por que pode ser real:** remover `(1,1)` pode mudar a prioridade dos saldos e expor relacoes por complemento com `(5,1)`.
**Teste minimo:** auditoria v8 com cobertura, formula coberta e saldo por assinatura.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Mapa global v8 com bloco (1,1)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 para o mapa global; R3 herdado apenas dos blocos provados.
* **Hipotese:** Incorporar o bloco `(1,1)` de 18 masks R3 ao mapa v7 deve elevar a cobertura de 405 para 423 masks sem sobreposicao, removendo integralmente a assinatura `(1,1)` do saldo.
* **Predicao:** A soma coberta deve ser `15T5 - 24p^2 + 606p - 2832 + 12up - 210u`, com 89 masks pendentes.
* **Implementacao/Teste:** Criada auditoria `validacoes/auditoria_mapa_complemento_512_v8.py`, reutilizando os blocos v7 e as orbitas de `validacoes/auditoria_agregada_11.py`. A saida foi salva em `resultados/auditoria_mapa_complemento_512_v8.txt` e a nota beta em `teorias/mapa_complemento_512_masks_v8_beta.md`.
* **Arquivos:** `teorias/mapa_complemento_512_masks_v8_beta.md`; `validacoes/auditoria_mapa_complemento_512_v8.py`; `resultados/auditoria_mapa_complemento_512_v8.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. `covered_total=423`, `covered_unique=423`, `unresolved_total=89`, `overlap_ok=True`, `block_11_sig_ok=True`, `counts_ok=True`.
* **Status:** Mapa v8 concluido. A cobertura R3 auditada passou de `405/512` para `423/512`.
* **Motivo:** A soma direta por Hadamard dos 423 masks coincide com a formula agregada em todos os primos testados.
* **Red Team:** O mapa global continua R2 porque e uma contabilidade de blocos; os 89 masks restantes nao devem ser tratados como explicados. A promocao R3 permanece restrita aos blocos com provas dedicadas.
* **Deve repetir?** Sim quando o proximo bloco pendente for provado, gerando v9.
* **Proximo passo:** Refinar a assinatura `(1,2)` com 18 masks por orbitas de `S_3`; depois comparar com `(5,1)`.
* **Transferencia possivel:** A remocao de `(1,1)` deixa `(1,2)` e `(5,1)` como empate principal, permitindo testar se o complemento/translacao preserva formulas sem `T5` ou introduz termo aritmetico.

### Deteccao de Anomalias

Nenhuma anomalia negativa. A assinatura `(1,1)` desapareceu do saldo exatamente como previsto. O maior saldo ficou empatado entre `(1,2)` e `(5,1)`, ambos com 18 masks.

### Exploracao Proativa

**Resultado obtido:** mapa v8 com 423/512 masks cobertos por blocos provados.

**3 perguntas que ninguem fez:**

1. `(1,2)` e `(5,1)` sao duais por complemento depois de fixar o dominio `D`, ou o complemento muda a classe de formula?
2. O segundo fator de diferenca em `(1,2)` cria `u`, ou ainda permanece polinomial em `p` como `(1,1)`?
3. O termo quadratico global `-24p^2` apos v8 se decompõe exatamente nos blocos L0, `(2,2)` e `(1,1)`, sem interacao cruzada?

**Conexao inesperada mais promissora:** refinar `(1,2)` antes de `(5,1)`.
**Por que pode ser real:** `(1,2)` e o menor caso com dois fatores de diferenca ainda pendente; ele testa a fronteira logo apos `(1,1)`.
**Teste minimo:** decompor os 18 masks `(1,2)` por orbitas `S_3`, ajustar contra `p,u,T5` e registrar se aparece `u` ou `T5`.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Refino orbital da assinatura (1,2)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 beta; diagnostico por orbitas e ajuste exato finito, sem prova formal.
* **Hipotese:** A assinatura `(1,2)`, menor caso pendente com um fator de vertice e dois fatores de diferenca, deve testar se o segundo fator de diferenca introduz `u` ou `T5`.
* **Predicao:** Os 18 masks devem particionar em orbitas de `S_3`, com ajustes exatos na base `p^3,p^2,p,1,up,u,T5`, registrando explicitamente orbitas com `u` ou `T5`.
* **Implementacao/Teste:** Criado `validacoes/refino_assinatura_12.py`, reutilizando enumeracao no dominio restrito `D`, transformada de Hadamard, orbitas `S_3` e ajuste exato por fracao racional.
* **Arquivos:** `teorias/refino_assinatura_12_v1_beta.md`; `validacoes/refino_assinatura_12.py`; `resultados/refino_assinatura_12.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 11 primos. Foram encontradas 4 orbitas cobrindo 18/18 masks, `ajustes_falhos=[]`, `orbitas_com_u=[]`, `orbitas_com_T5=[]`.
* **Formula agregada experimental:** `S_(1,2)=30p-138`.
* **Status:** Refino `(1,2)` concluido como beta. Nao promover ate provar as orbitas.
* **Motivo:** Todas as quatro orbitas sao lineares em `p`; dois fatores de diferenca ainda nao produziram `u` nem `T5` neste bloco.
* **Red Team:** O ajuste em 11 primos pode ser coincidencia; a contabilidade orbital e confiavel, mas as formulas precisam de prova local ou auditoria independente.
* **Deve repetir?** Sim, depois das provas locais, para consolidar o agregado `(1,2)` em R3.
* **Proximo passo:** Provar O03/O04, reps `196/200`, formula orbital experimental `12p-48`.
* **Transferencia possivel:** Se `(5,1)` for complemento/translacao de `(1,2)`, este refino sugere que ele tambem pode ser puramente linear; isso precisa de teste, nao de inferencia.

### Deteccao de Anomalias

Anomalia positiva: `(1,2)` ficou totalmente linear, sem `u`, sem `T5` e sem termo quadratico. Isso enfraquece a ideia de que dois fatores de diferenca bastam para reintroduzir conteudo quartico.

### Exploracao Proativa

**Resultado obtido:** a assinatura `(1,2)` foi reduzida a 4 orbitas lineares.

**3 perguntas que ninguem fez:**

1. O limiar para `T5` depende de formar um ciclo completo de diferencas, e nao apenas do numero de fatores de diferenca?
2. A assinatura `(5,1)` e uma forma complementar de `(1,2)` que preserva linearidade, ou a saturacao de fatores de vertice muda a borda?
3. O agregado `30p-138` pode ser derivado por uma regra geral de orbitas `3p-21` e `12p-48` sem distinguir os representantes?

**Conexao inesperada mais promissora:** provar O03/O04 primeiro.
**Por que pode ser real:** sao as orbitas maiores e ambas tem o padrao recorrente `12p-48`, com representantes previstos `2p-8`.
**Teste minimo:** auditoria de reps `196/200` em 14 primos, checando decomposicao interna e soma orbital direta.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Prova das orbitas (1,2) com formula 12p-48

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para as orbitas O03/O04 da assinatura `(1,2)`.
* **Hipotese:** Os representantes `196` e `200` reduzem a soma em `z` pela identidade
  `sum_{z notin {0,1,x,y}} chi(x-z) = -chi(x)-chi(x-1)-chi(x-y)`, deixando apenas tres somas externas elementares.
* **Predicao:** Cada representante deve valer `2p-8`; como cada orbita tem tamanho 6, O03 e O04 devem valer `12p-48`.
* **Implementacao/Teste:** Criada a prova `teorias/prova_orbitas_12_12p48_v1.md` e a auditoria independente `validacoes/auditoria_orbitas_12_12p48.py`, com saida em `resultados/auditoria_orbitas_12_12p48.txt`.
* **Arquivos:** `teorias/prova_orbitas_12_12p48_v1.md`; `validacoes/auditoria_orbitas_12_12p48.py`; `resultados/auditoria_orbitas_12_12p48.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Para o rep `196`, as partes sao `[-2,p-3,p-3]`; para o rep `200`, sao `[p-3,-2,p-3]`. Em ambos os casos o total e `2p-8`, e as orbitas valem `12p-48`.
* **Status:** O03/O04 promovidas a R3. O agregado `(1,2)` ainda nao deve ser promovido enquanto O01/O02 nao forem provadas.
* **Motivo:** A demonstracao usa apenas somas de caracteres quadraticos com exclusoes explicitas do dominio `D`, e a auditoria confere diretamente cada componente.
* **Red Team:** O risco principal e extrapolar o resultado para as orbitas pequenas. A prova cobre somente O03/O04; O01/O02 permanecem pendentes.
* **Deve repetir?** Nao para O03/O04, exceto se o dominio `D` ou a ordem dos bits mudar.
* **Proximo passo:** Provar O01/O02 da assinatura `(1,2)`, reps `193/194`, formula orbital experimental `3p-21`.
* **Transferencia possivel:** O padrao linear das orbitas grandes pode orientar a comparacao com `(5,1)`, mas a equivalencia por complemento/translacao ainda precisa de teste proprio.

### Deteccao de Anomalias

Nenhuma anomalia negativa nova. A anomalia positiva do refino `(1,2)` permanece: mesmo com dois fatores de diferenca, as orbitas grandes fecham por somas lineares elementares, sem `u` nem `T5`.

### Exploracao Proativa

**Resultado obtido:** duas maiores orbitas de `(1,2)` fechadas em R3.

**3 perguntas que ninguem fez:**

1. O01/O02 sao apenas representantes `p-7` multiplicados por orbitas de tamanho 3, ou ha uma exclusao assimetrica escondida?
2. `(5,1)` decompõe nas mesmas classes `3p-21` e `12p-48` sob complemento, ou o excesso de fatores de vertice muda o tipo de soma?
3. Todo subgrafo de diferencas sem ciclo triangular completo fica linear em `p`, enquanto o ciclo completo e o gatilho real de `T5`?

**Conexao inesperada mais promissora:** provar O01/O02 em conjunto.
**Por que pode ser real:** as duas orbitas pequenas parecem diferir apenas pela troca `x` por `x-1`, com a mesma formula experimental `3p-21`.
**Teste minimo:** auditoria dos reps `193/194` em 14 primos, com decomposicao por soma interna e prova curta.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Prova das orbitas (1,2) com formula 3p-21

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para as orbitas O01/O02 da assinatura `(1,2)`.
* **Hipotese:** Os representantes `193` e `194` reduzem pela mesma soma interna
  `sum_{z notin {0,1,x,y}} chi(x-z) = -chi(x)-chi(x-1)-chi(x-y)`, e cada representante vale `p-7`.
* **Predicao:** O01 e O02, ambas de tamanho 3, devem valer `3p-21`.
* **Implementacao/Teste:** Criada a auditoria `validacoes/auditoria_orbitas_12_3p21.py`, salva em `resultados/auditoria_orbitas_12_3p21.txt`, e a prova `teorias/prova_orbitas_12_3p21_v1.md`.
* **Arquivos:** `teorias/prova_orbitas_12_3p21_v1.md`; `validacoes/auditoria_orbitas_12_3p21.py`; `resultados/auditoria_orbitas_12_3p21.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Os reps `193/194` valem `p-7`; as orbitas O01/O02 valem `3p-21`.
* **Status:** O01/O02 promovidas a R3. Como O03/O04 ja estavam R3, a assinatura `(1,2)` esta pronta para consolidacao agregada separada.
* **Motivo:** A prova usa decomposicao em somas de caracteres com exclusoes explicitas do dominio `D`, e nao ajuste finito.
* **Red Team:** A primeira auditoria falhou no criterio de componentes porque a expectativa inicial deslocava o termo `p-3`. Os totais batiam, mas a decomposicao correta para ambos os reps e `[-2,-2,p-3]`. A auditoria foi corrigida antes da promocao.
* **Deve repetir?** Nao para O01/O02, exceto se a definicao do dominio `D` ou a ordem dos bits mudar.
* **Proximo passo:** Consolidar as quatro orbitas da assinatura `(1,2)` em prova agregada R3: `2(3p-21)+2(12p-48)=30p-138`.
* **Transferencia possivel:** A igualdade de decomposicao entre `193` e `194` sugere que `(5,1)` deve ser comparada por orbitas e nao apenas por representante; complemento/translacao pode preservar total, mas nao necessariamente os componentes.

### Deteccao de Anomalias

Anomalia leve/produtiva: reps `193` e `194` tem a mesma decomposicao `[-2,-2,p-3]`, apesar de trocarem `x` por `x-1` no peso externo. Isso indica simetria de borda mais forte do que a expectativa inicial e deve ser checado contra `(5,1)`.

### Exploracao Proativa

**Resultado obtido:** as quatro orbitas de `(1,2)` agora tem provas locais R3.

**3 perguntas que ninguem fez:**

1. A assinatura `(5,1)` e exatamente complemento de `(1,2)` no mapa de 512 masks, ou apenas tem o mesmo tamanho de saldo?
2. A decomposicao `[-2,-2,p-3]` caracteriza todas as orbitas `3p-21` com um fator de diferenca livre?
3. Existe uma regra de grafo de fatores em que arvores de diferencas produzem apenas termos lineares, enquanto ciclos produzem `u` ou `T5`?

**Conexao inesperada mais promissora:** consolidar `(1,2)` antes de refinar `(5,1)`.
**Por que pode ser real:** a consolidacao cria uma unidade R3 completa para comparar com o possivel complemento, reduzindo risco de comparar orbitas ainda beta.
**Teste minimo:** prova agregada que soma O01/O02/O03/O04, audita 18 masks unicos e confirma `30p-138`.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Prova agregada da assinatura (1,2)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para o agregado da assinatura `(1,2)`, herdando provas locais R3 das quatro orbitas.
* **Hipotese:** As quatro orbitas provadas O01/O02/O03/O04 cobrem exatamente os 18 masks de assinatura `(1,2)` e somam `30p-138`.
* **Predicao:** `S_(1,2)=2(3p-21)+2(12p-48)=30p-138`, sem termos `u`, `T5` ou quadratico.
* **Implementacao/Teste:** Criada a auditoria agregada `validacoes/auditoria_agregada_12.py`, salva em `resultados/auditoria_agregada_12.txt`, e a nota `teorias/prova_agregada_12_v1.md`.
* **Arquivos:** `teorias/prova_agregada_12_v1.md`; `validacoes/auditoria_agregada_12.py`; `resultados/auditoria_agregada_12.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. A cobertura interna tem `masks_total=18`, `masks_unicos=18`, `unique_ok=True`, `signature_ok=True`; a soma direta dos 18 masks bate com `30p-138`.
* **Status:** Assinatura `(1,2)` promovida a R3 como bloco isolado.
* **Motivo:** A auditoria combina provas orbitais locais, controle de dupla contagem, controle de assinatura e soma direta por Hadamard.
* **Red Team:** A promocao vale apenas para o bloco `(1,2)`; o mapa global v8 ainda nao foi atualizado com estes 18 masks. A comparacao com `(5,1)` tambem segue pendente.
* **Deve repetir?** Nao para o bloco isolado, salvo mudanca de dominio, ordem dos bits ou normalizacao.
* **Proximo passo:** Atualizar o mapa global incorporando `(1,2)` e gerar v9; depois refinar `(5,1)` e testar complemento/translacao.
* **Transferencia possivel:** `(1,2)` fornece um bloco linear puro para comparar com `(5,1)`; se `(5,1)` nao for linear, a diferenca deve localizar exatamente onde o complemento muda as bordas.

### Deteccao de Anomalias

Anomalia positiva preservada: todo o bloco `(1,2)` e linear em `p`, apesar de conter dois fatores de diferenca. Isso reforca a hipotese de que o surgimento de `T5` depende de um ciclo completo de diferencas ou de uma estrutura mais rica do que a contagem bruta de fatores de diferenca.

### Exploracao Proativa

**Resultado obtido:** bloco `(1,2)` fechado como `30p-138` em R3.

**3 perguntas que ninguem fez:**

1. O complemento de `(1,2)` dentro das 9 variaveis preserva linearidade apos restringir a `D`, ou introduz termo aritmetico por bordas assimetricas?
2. A diferenca entre blocos lineares e blocos com `u/T5` pode ser prevista por uma invariante de ciclo no grafo dos fatores?
3. O saldo global apos v9 tera uma decomposicao mais limpa do termo quadratico `-24p^2`, isolando os blocos realmente nao lineares?

**Conexao inesperada mais promissora:** atualizar v9 antes de refinar `(5,1)`.
**Por que pode ser real:** a nova contabilidade deve mostrar se `(5,1)` continua empatado como maior saldo ou se outra assinatura passa a dominar a fila.
**Teste minimo:** auditoria v9 de cobertura, saldo por assinatura e formula coberta.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Mapa global v9 com bloco (1,2)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 para o mapa global; R3 herdado apenas dos blocos provados.
* **Hipotese:** Incorporar o bloco `(1,2)` de 18 masks R3 ao mapa v8 deve elevar a cobertura de 423 para 441 masks sem sobreposicao, removendo integralmente a assinatura `(1,2)` do saldo.
* **Predicao:** A soma coberta deve ser `15T5 - 24p^2 + 636p - 2970 + 12up - 210u`, com 71 masks pendentes.
* **Implementacao/Teste:** Criada auditoria `validacoes/auditoria_mapa_complemento_512_v9.py`, reutilizando os blocos v8 e as orbitas de `validacoes/auditoria_agregada_12.py`. A saida foi salva em `resultados/auditoria_mapa_complemento_512_v9.txt` e a nota beta em `teorias/mapa_complemento_512_masks_v9_beta.md`.
* **Arquivos:** `teorias/mapa_complemento_512_masks_v9_beta.md`; `validacoes/auditoria_mapa_complemento_512_v9.py`; `resultados/auditoria_mapa_complemento_512_v9.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. `covered_total=441`, `covered_unique=441`, `unresolved_total=71`, `overlap_ok=True`, `block_12_sig_ok=True`, `counts_ok=True`.
* **Status:** Mapa v9 concluido. A cobertura R3 auditada passou de `423/512` para `441/512`.
* **Motivo:** A soma direta por Hadamard dos 441 masks coincide com a formula agregada em todos os primos testados.
* **Red Team:** O mapa global continua R2 porque e uma contabilidade de blocos; os 71 masks restantes nao devem ser tratados como explicados. A promocao R3 permanece restrita aos blocos com provas dedicadas.
* **Deve repetir?** Sim quando o proximo bloco pendente for provado, gerando v10.
* **Proximo passo:** Refinar a assinatura `(5,1)` com 18 masks e comparar com `(1,2)` por complemento/translacao.
* **Transferencia possivel:** O fechamento linear de `(1,2)` fornece baseline para detectar se `(5,1)` preserva linearidade ou introduz termo aritmetico por excesso de fatores de vertice.

### Deteccao de Anomalias

Nenhuma anomalia negativa. A assinatura `(1,2)` desapareceu do saldo exatamente como previsto. O maior saldo pendente ficou isolado em `(5,1)` com 18 masks; `(2,0)` e `(4,0)` ficaram em segundo lugar com 15 masks cada.

### Exploracao Proativa

**Resultado obtido:** mapa v9 com 441/512 masks cobertos por blocos provados.

**3 perguntas que ninguem fez:**

1. `(5,1)` e complemento efetivo de `(1,2)` no dominio `D`, ou o complemento troca linearidade por termos em `u`?
2. As assinaturas de borda pura `(2,0)` e `(4,0)` sao duais entre si depois de remover os blocos com diferencas?
3. O saldo final de 71 masks pode ser separado em uma parte puramente linear e uma parte aritmetica pequena antes de novas provas orbitais?

**Conexao inesperada mais promissora:** refinar `(5,1)` antes das bordas puras.
**Por que pode ser real:** `(5,1)` agora e o maior saldo isolado e testa diretamente se o bloco complementar ao `(1,2)` preserva a classe `linear_p`.
**Teste minimo:** decompor os 18 masks `(5,1)` por orbitas `S_3`, ajustar contra `p,u,T5` e comparar orbitas com `(1,2)`.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Refino orbital da assinatura (5,1)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 beta; diagnostico por orbitas, ajuste exato finito e comparacao estrutural por complemento.
* **Hipotese:** A assinatura `(5,1)` deve testar se o complemento bitwise do bloco `(1,2)` preserva a classe linear em `p`, sem `u` e sem `T5`.
* **Predicao:** Os 18 masks devem particionar em orbitas de `S_3`; os complementos das orbitas de `(1,2)` devem ou casar com `(5,1)` ou revelar quebra estrutural; registrar explicitamente se aparece `u`.
* **Implementacao/Teste:** Criado `validacoes/refino_assinatura_51.py`, reutilizando enumeracao no dominio restrito `D`, transformada de Hadamard, orbitas `S_3`, ajuste exato por fracao racional e comparacao por complemento bitwise com `(1,2)`.
* **Arquivos:** `teorias/refino_assinatura_51_v1_beta.md`; `validacoes/refino_assinatura_51.py`; `resultados/refino_assinatura_51.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 11 primos. Foram encontradas 4 orbitas cobrindo 18/18 masks, `ajustes_falhos=[]`, `orbitas_com_T5=[]`, `orbitas_com_u=[1,2]`, `complementos_12_em_51=[True, True, True, True]`.
* **Formula agregada experimental:** `S_(5,1)=12p-108-12u`.
* **Status:** Refino `(5,1)` concluido como beta. Nao promover ate provar as orbitas.
* **Motivo:** O complemento estrutural com `(1,2)` e exato por orbitas, mas a classe aritmetica nao e preservada: `(5,1)` introduz `u`.
* **Red Team:** O ajuste em 11 primos pode ser coincidencia; a contabilidade orbital e a comparacao de complementos sao confiaveis, mas as formulas precisam de prova local ou auditoria independente.
* **Deve repetir?** Sim, depois das provas locais, para consolidar o agregado `(5,1)` em R3.
* **Proximo passo:** Provar O01/O02, reps `95/111`, formula orbital experimental `-12-6u`.
* **Transferencia possivel:** O aparecimento de `u` em complementos de orbitas lineares sugere que o complemento no dominio `D` pode transformar bordas lineares em somas Jacobsthal/quarticas de ordem 4.

### Deteccao de Anomalias

Anomalia significativa: `(5,1)` e complemento bitwise exato de `(1,2)` por orbitas, mas nao preserva a formula. O bloco `(1,2)` era `30p-138`; o bloco `(5,1)` aparece como `12p-108-12u`. Isso indica que complemento estrutural nao implica equivalencia aritmetica no dominio restrito `D`.

### Exploracao Proativa

**Resultado obtido:** a assinatura `(5,1)` foi reduzida a 4 orbitas, duas com `u` e duas lineares.

**3 perguntas que ninguem fez:**

1. A operacao de complemento tem uma formula geral de correcao em termos de bordas removidas do dominio `D`?
2. As orbitas O01/O02 de `(5,1)` sao equivalentes a orbitas corretivas ja vistas com formula `-12-6u`?
3. O par `(1,2)`/`(5,1)` fornece um modelo local para prever quando o complemento introduz `u` sem `T5`?

**Conexao inesperada mais promissora:** provar O01/O02 primeiro.
**Por que pode ser real:** sao exatamente as orbitas onde aparece `u`; fechar essas duas explica a quebra da equivalencia aritmetica com `(1,2)`.
**Teste minimo:** auditoria de reps `95/111` em 14 primos, buscando decomposicao em componentes que usem `J=2u` ou uma borda ja provada.
**Custo estimado:** baixo/medio.

---

## [22 Jul 2026] - Prova das orbitas (5,1) com formula -12-6u

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para as orbitas O01/O02 da assinatura `(5,1)`.
* **Hipotese:** Os representantes `95` e `111` reduzem a uma soma interna linear em `z` ou `z-1`, com componentes `[-2u,-2,-2]`, usando `J(p)=2u` e a soma linear em `a_v`.
* **Predicao:** Cada representante deve valer `-4-2u`; como cada orbita tem tamanho 3, O01/O02 devem valer `-12-6u`.
* **Implementacao/Teste:** Criada a prova `teorias/prova_orbitas_51_menos12_menos6u_v1.md` e a auditoria `validacoes/auditoria_orbitas_51_menos12_menos6u.py`, com saida em `resultados/auditoria_orbitas_51_menos12_menos6u.txt`.
* **Arquivos:** `teorias/prova_orbitas_51_menos12_menos6u_v1.md`; `validacoes/auditoria_orbitas_51_menos12_menos6u.py`; `resultados/auditoria_orbitas_51_menos12_menos6u.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Para os reps `95/111`, as partes sao `[-2u,-2,-2]`; o total e `-4-2u`; as orbitas O01/O02 valem `-12-6u`.
* **Status:** O01/O02 promovidas a R3. O bloco `(5,1)` ainda nao deve ser promovido enquanto O03/O04 nao forem provadas.
* **Motivo:** A demonstracao explica exatamente onde entra `u`: o primeiro componente e `-J(p)=-2u`; os outros dois componentes reduzem a somas lineares em `a_v` iguais a `-2`.
* **Red Team:** A prova cobre somente O01/O02. A inferencia de que O03/O04 tambem sao elementares ainda depende de auditoria dedicada.
* **Deve repetir?** Nao para O01/O02, exceto se a definicao do dominio `D` ou a ordem dos bits mudar.
* **Proximo passo:** Provar O03/O04 da assinatura `(5,1)`, reps `119/123`, formula orbital experimental `6p-42`.
* **Transferencia possivel:** O padrao `[-2u,-2,-2]` explica a quebra do complemento `(1,2)->(5,1)` e deve ser usado para diagnosticar outros complementos que introduzem `u` sem `T5`.

### Deteccao de Anomalias

A anomalia do refino `(5,1)` foi parcialmente explicada: o termo `u` entra apenas nas duas orbitas pequenas O01/O02, por meio do componente `-J(p)=-2u`. Isso confirma que a diferenca entre `(1,2)` e seu complemento `(5,1)` vem de bordas aritmeticas do dominio, nao de `T5`.

### Exploracao Proativa

**Resultado obtido:** as duas orbitas com `u` de `(5,1)` foram fechadas em R3.

**3 perguntas que ninguem fez:**

1. O03/O04 de `(5,1)` sao exatamente o setor complementar sem `J`, com componentes puramente constantes e lineares?
2. O componente `-J(p)` aparece sempre que o complemento adiciona simultaneamente os quatro fatores de vertice `x,x-1,y,y-1`?
3. Ha uma regra combinatoria para prever `u` a partir da paridade de fatores de vertice em torno de uma unica diferenca?

**Conexao inesperada mais promissora:** provar O03/O04 imediatamente.
**Por que pode ser real:** se O03/O04 fecharem como `6p-42`, o bloco `(5,1)` inteiro vira R3 e o mapa v10 deve remover o maior saldo restante.
**Teste minimo:** auditoria de reps `119/123` em 14 primos com decomposicao por soma interna.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Prova das orbitas (5,1) com formula 6p-42

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para as orbitas O03/O04 da assinatura `(5,1)`.
* **Hipotese:** Os representantes `119` e `123` reduzem pela soma interna `sum chi(z(z-1))` no dominio restrito, com componentes `[-2,p-3,-2]`.
* **Predicao:** Cada representante deve valer `p-7`; como cada orbita tem tamanho 6, O03/O04 devem valer `6p-42`.
* **Implementacao/Teste:** Criada a prova `teorias/prova_orbitas_51_6p42_v1.md` e a auditoria `validacoes/auditoria_orbitas_51_6p42.py`, com saida em `resultados/auditoria_orbitas_51_6p42.txt`.
* **Arquivos:** `teorias/prova_orbitas_51_6p42_v1.md`; `validacoes/auditoria_orbitas_51_6p42.py`; `resultados/auditoria_orbitas_51_6p42.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Para os reps `119/123`, as partes sao `[-2,p-3,-2]`; o total e `p-7`; as orbitas O03/O04 valem `6p-42`.
* **Status:** O03/O04 promovidas a R3. Como O01/O02 ja estavam R3, o bloco `(5,1)` esta pronto para consolidacao agregada.
* **Motivo:** A demonstracao usa a soma completa `sum_z chi(z(z-1))=-1` com remocao explicita dos pontos `z=x,y`; nao depende de ajuste finito.
* **Red Team:** A promocao vale para O03/O04. A prova agregada do bloco `(5,1)` ainda deve ser registrada separadamente.
* **Deve repetir?** Nao para O03/O04, exceto se a definicao do dominio `D` ou a ordem dos bits mudar.
* **Proximo passo:** Consolidar as quatro orbitas da assinatura `(5,1)` em prova agregada R3: `2(-12-6u)+2(6p-42)=12p-108-12u`.
* **Transferencia possivel:** O setor linear de `(5,1)` mostra que apenas O01/O02 carregam `u`; isso reforca a triagem por componentes antes de classificar um bloco inteiro como aritmetico.

### Deteccao de Anomalias

Nenhuma anomalia negativa. A anomalia do complemento `(1,2)->(5,1)` ficou localizada: O01/O02 carregam `u`, enquanto O03/O04 sao puramente lineares em `p`.

### Exploracao Proativa

**Resultado obtido:** as quatro orbitas de `(5,1)` agora tem provas locais R3.

**3 perguntas que ninguem fez:**

1. O mapa v10, apos incorporar `(5,1)`, deixa `(2,0)` e `(4,0)` como pares duais de borda pura?
2. A formula `12p-108-12u` de `(5,1)` pode ser prevista diretamente de `(1,2)` mais um operador de complemento com correcao `-18p+30-12u`?
3. O aparecimento de `u` no complemento depende de quatro fatores de vertice ou especificamente de `x(x-1)y(y-1)(x-y)`?

**Conexao inesperada mais promissora:** consolidar `(5,1)` e atualizar v10 antes de atacar `(2,0)/(4,0)`.
**Por que pode ser real:** remover o maior saldo pendente deve deixar a fila dominada por bordas puras, simplificando a proxima etapa.
**Teste minimo:** prova agregada de 18 masks e auditoria de cobertura v10.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Prova agregada da assinatura (5,1)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para o agregado da assinatura `(5,1)`, herdando provas locais R3 das quatro orbitas.
* **Hipotese:** As quatro orbitas provadas de `(5,1)` cobrem exatamente os 18 masks da assinatura e somam `12p-108-12u`.
* **Predicao:** A soma direta dos 18 masks no dominio restrito `D` deve coincidir com `2(-12-6u)+2(6p-42)` para todos os primos testados.
* **Implementacao/Teste:** Criada `validacoes/auditoria_agregada_51.py`, verificando unicidade dos masks, assinatura `(5,1)`, somas orbitais diretas via Hadamard, soma das formulas orbitais e formula agregada.
* **Arquivos:** `teorias/prova_agregada_51_v1.md`; `validacoes/auditoria_agregada_51.py`; `resultados/auditoria_agregada_51.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. A auditoria confirmou `masks_total=18`, `masks_unicos=18`, `unique_ok=True`, `signature_ok=True` e formula agregada `S_(5,1)=12p-108-12u`.
* **Status:** Agregado `(5,1)` promovido a R3.
* **Motivo:** O bloco foi fechado por composicao de provas locais: O01/O02 valem `-12-6u`, O03/O04 valem `6p-42`, e a cobertura dos 18 masks e disjunta.
* **Red Team:** A promocao nao atualiza automaticamente o mapa global; exige v10 separada para evitar dupla contagem com os blocos R3 anteriores. A auditoria controla assinatura e unicidade, mas nao substitui a prova local das orbitas, que ja esta registrada.
* **Deve repetir?** Nao para o agregado `(5,1)`, exceto se a definicao do dominio `D` ou a ordem dos bits mudar.
* **Proximo passo:** Atualizar o mapa global de cobertura incorporando os 18 masks de `(5,1)` e gerar v10; cobertura esperada `459/512`, saldo `53`.
* **Transferencia possivel:** A localizacao do termo `u` em O01/O02 deve ser usada como criterio de triagem ao refinar as bordas puras `(2,0)` e `(4,0)`.

### Deteccao de Anomalias

Nenhuma anomalia negativa. A anomalia positiva do complemento `(1,2)->(5,1)` permanece explicada: o complemento e exato em nivel de orbitas, mas muda a classe aritmetica por introduzir `u` apenas em O01/O02.

### Exploracao Proativa

**Resultado obtido:** a assinatura `(5,1)` foi fechada como bloco R3.

**3 perguntas que ninguem fez:**

1. O saldo v10 de 53 masks ainda contem algum par complemento direto entre `(2,0)` e `(4,0)`?
2. A diferenca `S_(5,1)-S_(1,2)=-18p+30-12u` pode ser escrita como operador de borda do dominio `D`?
3. Existe uma caracterizacao por paridade de fatores de vertice que prediz exatamente quando o complemento bitwise cria termo `u`?

**Conexao inesperada mais promissora:** gerar v10 antes de refinar `(2,0)/(4,0)`.
**Por que pode ser real:** o mapa v10 deve isolar o saldo real apos remover o ultimo bloco complementar grande, evitando trabalhar em masks ja fechados.
**Teste minimo:** auditoria global v10 com cobertura esperada `459/512` e decomposicao das assinaturas pendentes.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Mapa global v10 incorporando a assinatura (5,1)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2/R3 de contabilidade global; R3 apenas para blocos com provas locais e agregadas.
* **Hipotese:** Incorporar os 18 masks R3 da assinatura `(5,1)` ao mapa v9 deve elevar a cobertura de `441/512` para `459/512`, sem sobreposicao e com saldo `53`.
* **Predicao:** A soma direta dos 459 masks cobertos deve coincidir com `15T5 - 24p^2 + 648p - 3078 + 12up - 222u` em todos os primos da auditoria.
* **Implementacao/Teste:** Criada `validacoes/auditoria_mapa_complemento_512_v10.py`, herdando os blocos v9 e adicionando `BLOCK_51_MASKS` a partir da auditoria agregada `(5,1)`.
* **Arquivos:** `teorias/mapa_complemento_512_masks_v10_beta.md`; `validacoes/auditoria_mapa_complemento_512_v10.py`; `resultados/auditoria_mapa_complemento_512_v10.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Controles: `covered_total=459`, `covered_unique=459`, `unresolved_total=53`, `overlap_ok=True`, `block_51_sig_ok=True`, `counts_ok=True`.
* **Status:** Mapa v10 concluido. A cobertura R3 auditada passou de `441/512` para `459/512`.
* **Saldo por assinatura:** `(0,0):1`, `(0,1):3`, `(0,2):3`, `(1,0):6`, `(2,0):15`, `(4,0):15`, `(5,0):6`, `(6,0):1`, `(6,1):3`.
* **Motivo:** O bloco `(5,1)` era disjunto dos blocos v9, sua assinatura foi conferida e sua formula agregada `12p-108-12u` foi somada exatamente a formula v9.
* **Red Team:** O mapa global permanece R2 como mapa; a promocao R3 vale apenas para os blocos fechados. Os 53 masks restantes nao devem ser tratados como provados.
* **Deve repetir?** Nao para v10, exceto se qualquer bloco anterior for retratado ou se a ordem dos bits/domino `D` mudar.
* **Proximo passo:** Refinar as assinaturas de borda pura `(2,0)` e `(4,0)`, 15 masks cada, testando se sao duais por complemento, translacao ou involucao.
* **Transferencia possivel:** A triagem v10 sugere que os maiores saldos restantes sao pares de borda pura; a estrategia de complemento usada em `(1,2)/(5,1)` deve ser testada antes de provas orbitais independentes.

### Deteccao de Anomalias

Nenhuma anomalia negativa. A assinatura `(5,1)` desapareceu do saldo exatamente como previsto. O saldo v10 ficou dominado por `(2,0)` e `(4,0)`, com 15 masks cada, reforcando a suspeita de uma relacao dual entre bordas puras.

### Exploracao Proativa

**Resultado obtido:** mapa v10 com cobertura auditada `459/512`.

**3 perguntas que ninguem fez:**

1. Os blocos `(2,0)` e `(4,0)` sao complementares somente dentro do saldo v10 ou tambem por orbita `S_3`?
2. As assinaturas pequenas `(0,1)/(6,1)` e `(0,2)` podem ser fechadas por constantes de borda antes dos blocos de 15 masks?
3. A formula global coberta ja determina parcialmente o saldo restante por subtracao da soma total dos 512 masks?

**Conexao inesperada mais promissora:** refinar `(2,0)` e `(4,0)` em uma unica auditoria comparativa.
**Por que pode ser real:** os dois blocos tem o mesmo tamanho e representam bordas puras opostas; se houver dualidade, uma unica prova pode fechar ambos.
**Teste minimo:** decompor ambos por orbitas `S_3`, ajustar na base `[p^3,p^2,p,1,u*p,u,T5]` e comparar por complemento/translacao.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Refino comparativo das bordas puras (2,0) e (4,0)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 beta; diagnostico por orbitas, ajuste exato finito e comparacao estrutural por complemento de vertices.
* **Hipotese:** As assinaturas `(2,0)` e `(4,0)`, cada uma com 15 masks no saldo v10, devem ser duais por complemento restrito aos seis bits de vertice.
* **Predicao:** As orbitas de `(2,0)` devem casar com as orbitas de `(4,0)` por `mask xor 63`; o complemento total deve falhar por trocar tambem os bits de diferenca.
* **Implementacao/Teste:** Criada `validacoes/refino_bordas_puras_20_40.py`, decompondo ambas as assinaturas por `S_3`, ajustando formulas na base `[p^3,p^2,p,1,u*p,u,T5]` e comparando complemento de vertices, complemento total e involucao global `t -> 1-t`.
* **Arquivos:** `teorias/refino_bordas_puras_20_40_v1_beta.md`; `validacoes/refino_bordas_puras_20_40.py`; `resultados/refino_bordas_puras_20_40.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 11 primos. Cada assinatura tem 15 masks, 4 orbitas, `ajustes_falhos=[]`, `orbitas_com_u=[]`, `orbitas_com_T5=[]`. O complemento de vertices casa todas as orbitas; o complemento total leva a assinatura `(4,3)` e nao serve para a dualidade de borda pura.
* **Formulas experimentais:** `S_(2,0)=-9p^2+75p-156`; `S_(4,0)=-3p^2+39p-126`; combinado `S_(2,0)+S_(4,0)=-12p^2+114p-282`.
* **Status:** Refino `(2,0)/(4,0)` concluido como beta. Nao promover ate provar as orbitas.
* **Motivo:** A comparacao estrutural reduz o espaco de prova, mas a formula nao e preservada orbitalmente: `(2,0)` O02/O04 sao quadraticas enquanto suas imagens em `(4,0)` O04/O02 sao lineares `3p-21`.
* **Red Team:** O ajuste em 11 primos pode ser coincidencia. A dualidade estrutural por complemento de vertices e exata em masks, mas nao basta para transferir automaticamente formulas por causa das bordas removidas no dominio `D`.
* **Deve repetir?** Sim, depois das provas locais, para consolidar os agregados `(2,0)` e `(4,0)` em R3.
* **Proximo passo:** Provar primeiro a orbita comum O03, que vale `12p-48` em `(2,0)` e `(4,0)`.
* **Transferencia possivel:** A quebra quadratica-linear sob complemento de vertices deve ser comparada com a quebra `(1,2)->(5,1)`, onde o complemento estrutural tambem nao preservou a classe aritmetica.

### Deteccao de Anomalias

Anomalia significativa: o complemento de vertices casa exatamente as orbitas, mas nao preserva a classe da formula. O03 permanece `12p-48` nos dois blocos; O01 permanece quadratica; porem O02/O04 de `(2,0)`, que sao `-3p^2+21p-36`, viram O04/O02 de `(4,0)` com formula linear `3p-21`. Isso aponta para termos corretivos de borda do dominio `D`.

### Exploracao Proativa

**Resultado obtido:** `(2,0)` e `(4,0)` foram refinadas em 4 orbitas cada, com dualidade estrutural por complemento de vertices.

**3 perguntas que ninguem fez:**

1. A diferenca entre a orbita quadratica de `(2,0)` e a linear correspondente de `(4,0)` e exatamente uma contagem de pontos removidos do dominio `D`?
2. A orbita comum `12p-48` e a mesma identidade ja provada em `(1,2)`/`(2,2)` sob outra parametrizacao?
3. O agregado combinado `-12p^2+114p-282` pode ser fechado antes dos dois agregados separados por uma prova de pares complementares?

**Conexao inesperada mais promissora:** provar O03 comum primeiro.
**Por que pode ser real:** O03 tem a mesma formula nos dois blocos e tamanho 6; deve reutilizar a identidade de soma de dois fatores de vertice complementares vista em orbitas `12p-48`.
**Teste minimo:** auditoria dedicada para reps `(2,0) O03=6` e `(4,0) O03=27`, verificando componentes que somem `2p-8` por representante ou equivalente.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Prova das orbitas comuns (2,0)/(4,0) com formula 12p-48

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para as orbitas O03 das assinaturas `(2,0)` e `(4,0)`.
* **Hipotese:** Os representantes `6` e `27` valem `2p-8`; como suas orbitas tem tamanho 6, ambas as orbitas O03 valem `12p-48`.
* **Predicao:** Para `rep=6`, a soma base sobre `(x,y)` deve valer `2`, dando `2(p-4)`. Para `rep=27`, a soma interna em `z` deve produzir componentes `[-2,p-3,p-3]`.
* **Implementacao/Teste:** Criada `validacoes/auditoria_orbitas_20_40_12p48.py`, conferindo decomposicoes internas e soma direta Hadamard das orbitas `[6,9,18,24,33,36]` e `[27,30,39,45,54,57]`.
* **Arquivos:** `teorias/prova_orbitas_20_40_12p48_v1.md`; `validacoes/auditoria_orbitas_20_40_12p48.py`; `resultados/auditoria_orbitas_20_40_12p48.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. `rep6_base=2`, `rep6_total=2p-8`; `rep27_partes=[-2,p-3,p-3]`, `rep27_total=2p-8`; as duas orbitas valem `12p-48`.
* **Status:** O03 de `(2,0)` e O03 de `(4,0)` promovidas a R3.
* **Motivo:** A prova nao depende de ajuste finito: `rep6` reduz a uma contagem livre de `z`, e `rep27` reduz a soma interna `sum_z chi(z)` com remocao explicita de `0,1,x,y`.
* **Red Team:** A transferencia por dualidade nao foi assumida; os dois representantes foram auditados separadamente. A prova cobre apenas O03; as orbitas quadraticas e lineares restantes ainda estao em beta.
* **Deve repetir?** Nao para O03, exceto se o dominio `D` ou a ordem dos bits mudar.
* **Proximo passo:** Provar as orbitas quadraticas puras `(2,0)` O01/O02/O04 e `(4,0)` O01, formula `-3p^2+21p-36`.
* **Transferencia possivel:** A identidade `2p-8` reaparece como bloco linear de borda pura e pode ser comparada com orbitas `12p-48` ja provadas em `(1,2)`, `(2,2)` e `(3,0)`.

### Deteccao de Anomalias

Nenhuma anomalia negativa. A orbita comum realmente preserva a formula sob complemento de vertices, ao contrario das orbitas O02/O04, onde a classe quadratica-linear muda.

### Exploracao Proativa

**Resultado obtido:** O03 comum de `(2,0)/(4,0)` foi fechada em R3.

**3 perguntas que ninguem fez:**

1. As orbitas quadraticas `-3p^2+21p-36` sao simplesmente `-3(p-3)(p-4)`, isto e, contam tres copias negativas da area livre do dominio?
2. As orbitas lineares `3p-21` de `(4,0)` sao bordas degeneradas das quadraticas de `(2,0)` apos complemento de vertices?
3. Ha uma prova agregada mais curta para o par `(2,0)/(4,0)` via decomposicao em area livre + borda, evitando provar cada orbita isoladamente?

**Conexao inesperada mais promissora:** provar as quadraticas puras em lote.
**Por que pode ser real:** quatro orbitas compartilham exatamente a mesma formula `-3p^2+21p-36 = -3(p-3)(p-4)`.
**Teste minimo:** auditoria dedicada dos reps `3/5/10/15`, buscando reducao por contagem de pares livres no dominio.
**Custo estimado:** baixo/medio.

---

## [22 Jul 2026] - Prova das orbitas quadraticas puras (2,0)/(4,0)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para as orbitas quadraticas puras `(2,0)` O01/O02/O04 e `(4,0)` O01.
* **Hipotese:** Os representantes `3`, `5`, `10` e `15` dependem apenas de `(x,y)`, com `z` livre em `p-4` valores; a soma base deve ser `-(p-3)`, logo cada representante vale `-(p-3)(p-4)`.
* **Predicao:** As quatro orbitas de tamanho 3 devem valer `-3(p-3)(p-4)=-3p^2+21p-36`.
* **Implementacao/Teste:** Criada `validacoes/auditoria_orbitas_20_40_quadraticas.py`, verificando soma base, representante direto no dominio `D` e soma orbital Hadamard para reps `3/5/10/15`.
* **Arquivos:** `teorias/prova_orbitas_20_40_quadraticas_v1.md`; `validacoes/auditoria_orbitas_20_40_quadraticas.py`; `resultados/auditoria_orbitas_20_40_quadraticas.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Para todos os reps, `base=-(p-3)`, `rep=-(p-3)(p-4)` e `orbita=-3p^2+21p-36`.
* **Status:** `(2,0)` O01/O02/O04 e `(4,0)` O01 promovidas a R3.
* **Motivo:** A prova reduz os quatro casos a uma mesma contagem: soma em `(x,y)` com diagonal removida e fator livre `p-4` para `z`.
* **Red Team:** Cada representante foi auditado separadamente; a prova nao depende de transferir formula por complemento de vertices. A diagonal `x=y` e as exclusoes `0,1,x,y` foram tratadas explicitamente.
* **Deve repetir?** Nao para essas orbitas, exceto se o dominio `D` ou a ordem dos bits mudar.
* **Proximo passo:** Provar as orbitas lineares restantes `(4,0)` O02/O04, formula `3p-21`.
* **Transferencia possivel:** O mecanismo `-(p-3)(p-4)` confirma que algumas quadraticas do mapa sao apenas area livre com diagonal removida, nao uma identidade aritmetica nova.

### Deteccao de Anomalias

Nenhuma anomalia negativa. A quebra de dualidade permanece concentrada nas orbitas lineares `(4,0)` O02/O04: elas sao imagens estruturais de orbitas quadraticas de `(2,0)`, mas ainda nao tem prova local.

### Exploracao Proativa

**Resultado obtido:** quatro orbitas quadraticas puras foram fechadas em R3.

**3 perguntas que ninguem fez:**

1. As orbitas lineares `3p-21` sao exatamente uma versao com dois vertices fixados por complemento, reduzindo `-(p-3)(p-4)` para `p-7`?
2. A diferenca entre a quadratica de `(2,0)` e a linear correspondente de `(4,0)` pode ser escrita como `-(p-3)(p-4) - (p-7)` por bordas removidas?
3. O par completo `(2,0)/(4,0)` pode ser consolidado por uma matriz de transformacao de complemento de vertices com termo corretivo diagonal?

**Conexao inesperada mais promissora:** provar as duas orbitas lineares `(4,0)` em lote.
**Por que pode ser real:** ambas tem tamanho 3 e formula `3p-21`; cada representante deve valer `p-7`, padrao ja provado em orbitas pequenas.
**Teste minimo:** auditoria dedicada para reps `23/43`, buscando decomposicao por soma interna elementar.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Prova das orbitas lineares (4,0) com formula 3p-21

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para as orbitas lineares `(4,0)` O02/O04.
* **Hipotese:** Os representantes `23` e `43` reduzem por soma interna em `z` ou `z-1` aos componentes `[-2,-2,p-3]`, totalizando `p-7`.
* **Predicao:** Como cada orbita tem tamanho 3, O02/O04 devem valer `3p-21`.
* **Implementacao/Teste:** Criada `validacoes/auditoria_orbitas_40_3p21.py`, conferindo componentes internas, representante e soma orbital Hadamard para `[23,29,53]` e `[43,46,58]`.
* **Arquivos:** `teorias/prova_orbitas_40_3p21_v1.md`; `validacoes/auditoria_orbitas_40_3p21.py`; `resultados/auditoria_orbitas_40_3p21.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Para `rep=23` e `rep=43`, as partes sao `[-2,-2,p-3]`; cada representante vale `p-7`; as orbitas O02/O04 valem `3p-21`.
* **Status:** `(4,0)` O02/O04 promovidas a R3.
* **Motivo:** A prova explica a quebra da dualidade aritmetica: embora essas orbitas sejam complementos de vertices de orbitas quadraticas de `(2,0)`, a soma interna em `z` colapsa para uma contagem linear.
* **Red Team:** A prova nao assume transferencia por complemento; reps `23` e `43` foram auditados separadamente. A promocao vale apenas para O02/O04.
* **Deve repetir?** Nao para essas orbitas, exceto se o dominio `D` ou a ordem dos bits mudar.
* **Proximo passo:** Consolidar os agregados `(2,0)` e `(4,0)` em R3: `S_(2,0)=-9p^2+75p-156` e `S_(4,0)=-3p^2+39p-126`.
* **Transferencia possivel:** O padrao `[-2,-2,p-3]` reforca a familia de orbitas `3p-21` ja vista em `(1,2)`, `(3,0)` e `(3,2)`.

### Deteccao de Anomalias

A anomalia quadratica-linear foi explicada localmente: o complemento de vertices transforma estruturalmente orbitas quadraticas de `(2,0)` em orbitas de `(4,0)`, mas a presenca do fator livre `z` ou `z-1` faz a soma interna colapsar para `p-7`, nao para `-(p-3)(p-4)`.

### Exploracao Proativa

**Resultado obtido:** todas as orbitas locais de `(2,0)` e `(4,0)` agora tem provas R3.

**3 perguntas que ninguem fez:**

1. A matriz de complemento de vertices pode prever automaticamente quando a imagem sera quadratica ou linear?
2. O par agregado `(2,0)/(4,0)` pode ser interpretado como decomposicao area livre + borda colapsada?
3. O saldo v11 apos incorporar os 30 masks deve ficar dominado por assinaturas pequenas que talvez fechem por constantes, antes de qualquer nova identidade aritmetica?

**Conexao inesperada mais promissora:** consolidar `(2,0)/(4,0)` juntos e atualizar v11.
**Por que pode ser real:** os blocos de 15 masks estao agora completamente provados; a atualizacao deve reduzir o saldo global de `53` para `23`.
**Teste minimo:** auditoria agregada dos dois blocos, seguida de mapa v11 se a cobertura for disjunta.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Prova agregada das assinaturas (2,0) e (4,0)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para os agregados `(2,0)` e `(4,0)`, herdando provas locais R3.
* **Hipotese:** As orbitas provadas cobrem exatamente os 15 masks de `(2,0)` e os 15 masks de `(4,0)`, sem sobreposicao, e somam `S_(2,0)=-9p^2+75p-156` e `S_(4,0)=-3p^2+39p-126`.
* **Predicao:** A soma direta dos 30 masks deve coincidir com `-12p^2+114p-282`.
* **Implementacao/Teste:** Criada `validacoes/auditoria_agregada_20_40.py`, verificando unicidade, assinatura, somas orbitais, somas diretas separadas e soma combinada.
* **Arquivos:** `teorias/prova_agregada_20_40_v1.md`; `validacoes/auditoria_agregada_20_40.py`; `resultados/auditoria_agregada_20_40.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Controles: `masks20_unicos=15`, `masks40_unicos=15`, `masks_combinados_unicos=30`, `signature20_ok=True`, `signature40_ok=True`.
* **Formulas agregadas:** `S_(2,0)=-9p^2+75p-156`; `S_(4,0)=-3p^2+39p-126`; combinado `-12p^2+114p-282`.
* **Status:** Blocos `(2,0)` e `(4,0)` promovidos a R3.
* **Motivo:** Todas as orbitas locais ja tinham provas R3; a auditoria agregada controla a contabilidade e a soma direta.
* **Red Team:** A dualidade por complemento de vertices nao foi usada para promover automaticamente formulas; as provas locais cobriram separadamente orbitas comuns, quadraticas e lineares.
* **Deve repetir?** Nao para os agregados, exceto se algum bloco local for retratado ou se o dominio `D`/ordem dos bits mudar.
* **Proximo passo:** Atualizar mapa global v11 incorporando os 30 masks de `(2,0)/(4,0)`. Cobertura esperada: `489/512`, saldo `23`.
* **Transferencia possivel:** O par `(2,0)/(4,0)` fornece um modelo de complemento estrutural com correcao de borda, util para analisar o saldo pequeno restante.

### Deteccao de Anomalias

Nenhuma anomalia negativa. A anomalia quadratica-linear ficou absorvida pelas provas locais: o agregado combinado e puramente quadratico, mas a distribuicao orbital entre `(2,0)` e `(4,0)` nao e simetrica em classe.

### Exploracao Proativa

**Resultado obtido:** os dois maiores saldos v10 foram fechados em R3.

**3 perguntas que ninguem fez:**

1. O saldo v11 de 23 masks e composto apenas por bordas extremas que podem ser fechadas por constantes e orbitas pequenas?
2. A soma total dos 512 masks, menos a cobertura v11, revela uma formula simples para o saldo restante antes de prova local?
3. As assinaturas extremas `(0,0)` e `(6,0)` formam um par de complemento de vertices com formulas triviais distintas?

**Conexao inesperada mais promissora:** gerar v11 imediatamente.
**Por que pode ser real:** remover `(2,0)/(4,0)` deve transformar o problema restante em um saldo pequeno de 23 masks, possivelmente fechavel por casos extremos.
**Teste minimo:** auditoria global v11 com decomposicao do saldo por assinatura.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Mapa global v11 incorporando (2,0)/(4,0)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2/R3 de contabilidade global; R3 apenas para blocos com provas locais e agregadas.
* **Hipotese:** Incorporar os 30 masks R3 de `(2,0)/(4,0)` ao mapa v10 deve elevar a cobertura de `459/512` para `489/512`, sem sobreposicao e com saldo `23`.
* **Predicao:** A soma direta dos 489 masks cobertos deve coincidir com `15T5 - 36p^2 + 762p - 3360 + 12up - 222u` em todos os primos da auditoria.
* **Implementacao/Teste:** Criada `validacoes/auditoria_mapa_complemento_512_v11.py`, herdando os blocos v10 e adicionando `BLOCK_20_MASKS` e `BLOCK_40_MASKS` a partir da auditoria agregada `(2,0)/(4,0)`.
* **Arquivos:** `teorias/mapa_complemento_512_masks_v11_beta.md`; `validacoes/auditoria_mapa_complemento_512_v11.py`; `resultados/auditoria_mapa_complemento_512_v11.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Controles: `covered_total=489`, `covered_unique=489`, `unresolved_total=23`, `overlap_ok=True`, `block_20_sig_ok=True`, `block_40_sig_ok=True`, `counts_ok=True`.
* **Status:** Mapa v11 concluido. A cobertura R3 auditada passou de `459/512` para `489/512`.
* **Saldo por assinatura:** `(0,0):1`, `(0,1):3`, `(0,2):3`, `(1,0):6`, `(5,0):6`, `(6,0):1`, `(6,1):3`.
* **Motivo:** Os blocos `(2,0)/(4,0)` eram disjuntos dos blocos v10, suas assinaturas foram conferidas e a formula combinada `-12p^2+114p-282` foi somada exatamente a formula v10.
* **Red Team:** O mapa global permanece R2 como mapa; a promocao R3 vale apenas para os blocos fechados. Os 23 masks restantes nao devem ser tratados como provados.
* **Deve repetir?** Nao para v11, exceto se qualquer bloco anterior for retratado ou se a ordem dos bits/domino `D` mudar.
* **Proximo passo:** Refinar o saldo extremo restante, priorizando `(1,0)/(5,0)` com 6 masks cada e testando complemento de vertices.
* **Transferencia possivel:** A estrategia de blocos por complemento de vertices pode fechar os pares extremos restantes sem novas identidades aritmeticas.

### Deteccao de Anomalias

Nenhuma anomalia negativa. O saldo v11 ficou pequeno e concentrado em assinaturas extremas, como previsto. A maior massa restante agora e o par `(1,0)/(5,0)`.

### Exploracao Proativa

**Resultado obtido:** mapa v11 com cobertura auditada `489/512`.

**3 perguntas que ninguem fez:**

1. O par `(1,0)/(5,0)` repete a quebra quadratica-linear de `(2,0)/(4,0)` em escala menor?
2. Os blocos unitarios `(0,0)` e `(6,0)` sao suficientes para determinar uma parte constante do saldo por complemento total?
3. O saldo de 23 masks pode ser fechado por uma unica auditoria extrema que inclua todos os casos pequenos?

**Conexao inesperada mais promissora:** refinar `(1,0)/(5,0)` antes dos blocos unitarios.
**Por que pode ser real:** sao os dois maiores blocos restantes, com 6 masks cada, e devem testar novamente a dualidade por complemento de vertices.
**Teste minimo:** decompor `(1,0)` e `(5,0)` por orbitas `S_3`, ajustar na base `[p^3,p^2,p,1,u*p,u,T5]` e comparar complementos.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Refino beta dos extremos (1,0) e (5,0)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 beta. Ajuste exato finito e contabilidade orbital; ainda nao e prova local.
* **Hipotese:** As assinaturas extremas `(1,0)` e `(5,0)`, remanescentes no saldo v11, refinam em orbitas `S_3` pequenas e sao pareadas por complemento restrito aos seis bits de vertice.
* **Predicao:** Cada assinatura deve ter 6 masks cobertos por orbitas, sem termo `T5`, com casamento de orbitas por complemento de vertices.
* **Implementacao/Teste:** Criada e executada `validacoes/refino_extremos_10_50.py`, usando a base `[p^3,p^2,p,1,u*p,u,T5]`, 11 primos e comparacoes por complemento de vertices, complemento total e involucao `1-menos`.
* **Arquivos:** `teorias/refino_extremos_10_50_v1_beta.md`; `validacoes/refino_extremos_10_50.py`; `resultados/refino_extremos_10_50.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 11/11 primos. `(1,0)` tem orbitas `[1,4,16]` e `[2,8,32]`, ambas com formula `-3p^2+21p-36`; agregado `S_(1,0)=-6p^2+42p-72`. `(5,0)` tem orbitas `[31,55,61]` e `[47,59,62]`, ambas com formula `3p-21`; agregado `S_(5,0)=6p-42`. Agregado combinado: `-6p^2+48p-114`.
* **Status:** Promissor. O refino esta pronto para prova local, mas nao promove os blocos a R3.
* **Motivo:** A cobertura e exata para as duas assinaturas, nao houve ajustes falhos, nao apareceu `T5`, e o complemento de vertices casa as duas orbitas de `(1,0)` com as duas orbitas de `(5,0)`.
* **Red Team:** O complemento total envia as orbitas de `(1,0)` para assinatura `(5,3)`, nao para `(5,0)`; portanto a simetria correta e apenas complemento de vertices. A diferenca de classe quadratica-linear e uma anomalia estrutural que exige prova local.
* **Deve repetir?** Sim, como prova dedicada das quatro orbitas; nao repetir como mero ajuste finito.
* **Proximo passo:** Provar localmente `[31,55,61]` e `[47,59,62]` como orbitas lineares `3p-21`, e `[1,4,16]` e `[2,8,32]` como orbitas quadraticas `-3p^2+21p-36`.
* **Transferencia possivel:** Se as provas repetirem os padroes `p-7` e `-(p-3)(p-4)`, estes dois tipos podem virar lemas reutilizaveis para fechar os 11 masks finais.

### Deteccao de Anomalias

O complemento de vertices casa perfeitamente as orbitas, mas nao preserva a classe da formula: `(1,0)` e quadratica, enquanto `(5,0)` e linear. Isso repete a quebra quadratica-linear vista em parte de `(2,0)/(4,0)` e sugere que a prova deve explicar o colapso por soma interna, nao apenas invocar simetria.

### Exploracao Proativa

**Resultado obtido:** os 12 masks extremos de `(1,0)/(5,0)` foram decompostos em quatro orbitas pequenas.

**3 perguntas que ninguem fez:**

1. As formulas `-3p^2+21p-36` e `3p-21` sao apenas as mesmas orbitas ja provadas em `(2,0)/(4,0)` vistas com fatores livres removidos/adicionados?
2. O operador complemento de vertices age como uma transformacao triangular na base de formulas, enviando termos quadraticos para lineares sob uma correcao de borda?
3. A involucao `1-menos` dentro de `(1,0)` pode reduzir a prova quadratica a um unico representante, com o segundo vindo por troca `x <-> x-1`?

**Conexao inesperada mais promissora:** reaproveitar diretamente os lemas locais `-(p-3)(p-4)` e `p-7`.
**Por que pode ser real:** as formulas orbitais coincidem exatamente com classes ja provadas: tamanho 3 vezes `-(p-3)(p-4)` e tamanho 3 vezes `p-7`.
**Teste minimo:** auditoria dedicada de representantes `1/2/31/47`, imprimindo decomposicoes internas comparaveis as provas de `(2,0)/(4,0)`.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Prova local das orbitas extremas (1,0)/(5,0)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 local para as quatro orbitas extremas, condicionado ao mesmo dominio `D` dos mapas v10/v11.
* **Hipotese:** Os representantes `1/2` valem `-(p-3)(p-4)` por contagem direta de variaveis livres, e os representantes `31/47` valem `p-7` por colapso da soma interna em `z`.
* **Predicao:** As orbitas `[1,4,16]` e `[2,8,32]` devem valer `-3p^2+21p-36`; as orbitas `[31,55,61]` e `[47,59,62]` devem valer `3p-21`.
* **Implementacao/Teste:** Criada `validacoes/auditoria_orbitas_10_50_extremos.py`, conferindo decomposicao base dos representantes quadraticos, componentes internos dos representantes lineares, valor direto do representante e soma direta da orbita Hadamard.
* **Arquivos:** `teorias/prova_orbitas_10_50_extremos_v1.md`; `validacoes/auditoria_orbitas_10_50_extremos.py`; `resultados/auditoria_orbitas_10_50_extremos.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`; `teorias/refino_extremos_10_50_v1_beta.md`.
* **Resultado:** `PASSOU` em 14/14 primos. `rep=1/2` tem base `-1` e valor `-(p-3)(p-4)`. `rep=31/47` tem componentes `[p-3,-2,-2]`, total `p-7`, valor direto `p-7` e orbitas `3p-21`.
* **Status:** Quatro orbitas promovidas a R3 local. O mapa global ainda nao foi atualizado.
* **Motivo:** A auditoria conecta a formula orbital a decomposicoes locais simples, nao apenas a ajuste finito.
* **Red Team:** A primeira execucao falhou porque a ordem esperada dos componentes lineares foi escrita como `[-2,-2,p-3]`; o output mostrou `[p-3,-2,-2]`. A soma estava correta, mas a decomposicao documentada estava mal ordenada. Corrigido no script e na prova antes da promocao.
* **Deve repetir?** Nao para as quatro orbitas, exceto se o dominio `D` ou a ordem dos bits mudar.
* **Proximo passo:** Criar auditoria agregada `(1,0)/(5,0)` e, se passar, atualizar mapa global v12 com cobertura esperada `501/512`.
* **Transferencia possivel:** Os lemas `sum_{t != 0,1} chi(t)=-1` e `sum_{z != proibidos} chi(z-a)` podem fechar os blocos unitarios e pequenos restantes.

### Deteccao de Anomalias

A anomalia quadratica-linear foi explicada localmente: orbitas `(1,0)` deixam duas variaveis livres depois de fixar o caractere, gerando `-(p-3)(p-4)`; orbitas `(5,0)` deixam uma soma interna de caractere que colapsa para `[p-3,-2,-2]`, total `p-7`.

### Exploracao Proativa

**Resultado obtido:** quatro orbitas extremas passaram de refino beta para R3 local.

**3 perguntas que ninguem fez:**

1. Os 11 masks finais sao todos redutiveis a somas de caractere com no maximo uma variavel livre?
2. O saldo v12 esperado pode ser calculado antes da auditoria por subtracao da formula total dos 512 masks?
3. Existe uma forma de organizar todos os lemas locais como algebra de exclusao-inclusao sobre o arranjo `A_3`, em vez de provar orbitas uma a uma?

**Conexao inesperada mais promissora:** criar uma biblioteca minima de lemas locais reutilizaveis.
**Por que pode ser real:** as ultimas sessoes repetiram poucos blocos elementares (`-1`, `p-3`, `p-7`, `-(p-3)(p-4)`).
**Teste minimo:** antes de refinar `(0,1)/(0,2)/(6,1)`, escrever a auditoria agregada extrema e observar quais termos do saldo v12 ainda nao caem nesses lemas.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Prova agregada das assinaturas (1,0) e (5,0)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para os agregados `(1,0)` e `(5,0)`, herdando provas locais R3.
* **Hipotese:** As quatro orbitas provadas cobrem exatamente os 6 masks de `(1,0)` e os 6 masks de `(5,0)`, sem sobreposicao, e somam `S_(1,0)=-6p^2+42p-72` e `S_(5,0)=6p-42`.
* **Predicao:** A soma direta dos 12 masks deve coincidir com `-6p^2+48p-114`.
* **Implementacao/Teste:** Criada `validacoes/auditoria_agregada_10_50.py`, verificando unicidade, assinatura, somas orbitais, somas diretas separadas e soma combinada.
* **Arquivos:** `teorias/prova_agregada_10_50_v1.md`; `validacoes/auditoria_agregada_10_50.py`; `resultados/auditoria_agregada_10_50.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Controles: `masks10_unicos=6`, `masks50_unicos=6`, `masks_combinados_unicos=12`, `signature10_ok=True`, `signature50_ok=True`.
* **Formulas agregadas:** `S_(1,0)=-6p^2+42p-72`; `S_(5,0)=6p-42`; combinado `-6p^2+48p-114`.
* **Status:** Blocos `(1,0)` e `(5,0)` promovidos a R3 agregado.
* **Motivo:** Todas as orbitas locais ja tinham provas R3; a auditoria agregada controla a contabilidade e a soma direta.
* **Red Team:** A auditoria agregada nao decide sobre sobreposicao com o mapa v11; isso foi reservado para v12.
* **Deve repetir?** Nao para os agregados, exceto se algum bloco local for retratado ou se o dominio `D`/ordem dos bits mudar.
* **Proximo passo:** Atualizar mapa global v12 incorporando os 12 masks de `(1,0)/(5,0)`. Cobertura esperada: `501/512`, saldo `11`.
* **Transferencia possivel:** O par extremo fornece modelo para fechar blocos pequenos por orbitas de tamanho 3 e blocos unitarios por constantes.

### Deteccao de Anomalias

Nenhuma anomalia negativa. A soma agregada manteve a assimetria quadratica-linear esperada: o termo quadratico vem de `(1,0)`, enquanto `(5,0)` contribui apenas linearmente.

### Exploracao Proativa

**Resultado obtido:** os dois maiores blocos restantes do v11 foram fechados em R3 agregado.

**3 perguntas que ninguem fez:**

1. O saldo v12 de 11 masks coincide exatamente com casos de todas/nenhuma aresta de pares, e portanto pode ter fechamento por somas unitarias?
2. A lista de masks restantes forma uma cadeia por adicionar os bits de pares `64,128,256` ao mask base `0` ou `63`?
3. O fechamento total dos 512 masks pode aparecer antes de qualquer nova identidade envolvendo `T5`, restando apenas contabilidade elementar?

**Conexao inesperada mais promissora:** gerar v12 imediatamente e estudar a estrutura exata dos 11 masks restantes.
**Por que pode ser real:** apos remover blocos extremos, o saldo deve conter apenas assinaturas de vertices `0` ou `6`, com ate dois bits de pares.
**Teste minimo:** auditoria v12 com impressao de `unresolved_masks`.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Mapa global v12 incorporando (1,0)/(5,0)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2/R3 de contabilidade global; R3 apenas para blocos com provas locais e agregadas.
* **Hipotese:** Incorporar os 12 masks R3 de `(1,0)/(5,0)` ao mapa v11 deve elevar a cobertura de `489/512` para `501/512`, sem sobreposicao e com saldo `11`.
* **Predicao:** A soma direta dos 501 masks cobertos deve coincidir com `15T5 - 42p^2 + 810p - 3474 + 12up - 222u` em todos os primos da auditoria.
* **Implementacao/Teste:** Criada `validacoes/auditoria_mapa_complemento_512_v12.py`, herdando os blocos v11 e adicionando `BLOCK_10_MASKS` e `BLOCK_50_MASKS` a partir da auditoria agregada `(1,0)/(5,0)`.
* **Arquivos:** `teorias/mapa_complemento_512_masks_v12_beta.md`; `validacoes/auditoria_mapa_complemento_512_v12.py`; `resultados/auditoria_mapa_complemento_512_v12.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 14/14 primos. Controles: `covered_total=501`, `covered_unique=501`, `unresolved_total=11`, `overlap_ok=True`, `block_10_sig_ok=True`, `block_50_sig_ok=True`, `counts_ok=True`.
* **Status:** Mapa v12 concluido. A cobertura R3 auditada passou de `489/512` para `501/512`.
* **Saldo por assinatura:** `(0,0):1`, `(0,1):3`, `(0,2):3`, `(6,0):1`, `(6,1):3`.
* **Masks restantes:** `[0, 63, 64, 127, 128, 191, 192, 256, 319, 320, 384]`.
* **Motivo:** Os blocos `(1,0)/(5,0)` eram disjuntos dos blocos v11, suas assinaturas foram conferidas e a formula combinada `-6p^2+48p-114` foi somada exatamente a formula v11.
* **Red Team:** O mapa global permanece beta; a promocao R3 vale apenas para os blocos fechados. Os 11 masks restantes nao devem ser tratados como provados.
* **Deve repetir?** Nao para v12, exceto se qualquer bloco anterior for retratado ou se a ordem dos bits/dominio `D` mudar.
* **Proximo passo:** Refinar os blocos pequenos `(0,1)`, `(0,2)` e `(6,1)`, depois fechar os unitarios `(0,0)` e `(6,0)`.
* **Transferencia possivel:** O saldo v12 tem estrutura extrema simples e pode permitir fechamento completo dos 512 masks por lemas elementares.

### Deteccao de Anomalias

Nenhuma anomalia negativa. O saldo v12 ficou exatamente nos extremos de vertices `0` e `6`, com masks de pares isolados ou duplos. Isso sugere que o restante pode ser mais combinatorio que aritmetico.

### Exploracao Proativa

**Resultado obtido:** mapa v12 com cobertura auditada `501/512`.

**3 perguntas que ninguem fez:**

1. Os masks restantes sao fechados por uma formula total complementar sem precisar calcular cada orbita?
2. O par unitario `[0]` e `[63]` determina a diferenca entre vazio e todos os fatores de vertices, antes de olhar os pares?
3. As orbitas restantes de pares `[64,128,256]`, `[192,320,384]` e `[127,191,319]` formam tres classes de uma mesma identidade de grafo completo/complementar?

**Conexao inesperada mais promissora:** refinar todos os 11 masks restantes em uma unica auditoria extrema.
**Por que pode ser real:** o saldo e pequeno, explicito e concentrado em cinco assinaturas.
**Teste minimo:** decompor os 11 masks por orbitas `S_3`, ajustar na base `[p^3,p^2,p,1,u*p,u,T5]` e comparar com lemas elementares.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Refino do saldo v12 de 11 masks e anomalia u

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 experimental. Refino em 11 primos + auditoria independente das formulas em 14 primos; ainda nao e prova local.
* **Hipotese:** Os 11 masks restantes do mapa v12 fechariam por orbitas pequenas sem `u` nem `T5`.
* **Predicao:** As orbitas `[0]`, `[63]`, `[64,128,256]`, `[127,191,319]`, `[192,320,384]` deveriam ajustar por formulas polinomiais elementares.
* **Implementacao/Teste:** Criada `validacoes/refino_saldo_v12_11_masks.py`, decompondo explicitamente o saldo v12, seguida de `validacoes/auditoria_saldo_v12_11_masks_formulas.py` para testar as formulas em 14 primos.
* **Arquivos:** `teorias/refino_saldo_v12_11_masks_v1_beta.md`; `validacoes/refino_saldo_v12_11_masks.py`; `resultados/refino_saldo_v12_11_masks.txt`; `validacoes/auditoria_saldo_v12_11_masks_formulas.py`; `resultados/auditoria_saldo_v12_11_masks_formulas.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Refino estrutural `INCONCLUSIVO`: a cobertura orbital passou, sem `T5`, mas a hipotese sem `u` foi refutada. Auditoria independente das formulas `PASSOU` em 14/14 primos.
* **Formulas orbitais:** `[0] = p^3-9p^2+26p-24`; `[63] = 3p-9`; `[64,128,256] = 6p-24`; `[127,191,319] = -12-6u`; `[192,320,384] = -3p^2+21p-36`.
* **Agregado do saldo v12:** `p^3 - 12p^2 + 56p - 105 - 6u`.
* **Status:** Promissor, mas bloqueado para fechamento R3 ate prova local da orbita com `u`.
* **Motivo:** As formulas foram validadas fora da escala do ajuste, mas a unica orbita aritmetica `[127,191,319]` exige explicacao formal.
* **Red Team:** A previsao "sem `u`" falhou. Nao promover o fechamento completo dos 512 masks enquanto `-12-6u` nao for derivado.
* **Deve repetir?** Nao como ajuste; repetir apenas como prova local independente das cinco orbitas.
* **Proximo passo:** Provar localmente a orbita anomala `(6,1)` `[127,191,319] = -12-6u`; depois provar as quatro orbitas polinomiais restantes.
* **Transferencia possivel:** A presenca de `u` no ultimo saldo sugere que o fechamento total dos 512 masks ainda conserva uma componente quartica, nao apenas contagem combinatoria.

### Deteccao de Anomalias

**Contexto:** refino dos 11 masks finais do mapa v12.

**O que era esperado:** formulas sem `u` nem `T5`, pois o saldo parecia extremo e combinatorio.

**O que foi observado:** a orbita `(6,1)` `[127,191,319]` ajusta exatamente como `-12-6u`.

**Por que isso e estranho:** mesmo apos cobrir 501 masks, a ultima camada ainda guarda uma componente aritmetica quartica. Isso impede tratar o fechamento final como mera contagem de dominio.

**Teste para distinguir artefato de fenomeno:** auditoria independente em 14 primos passou; proximo teste deve derivar `-12-6u` por soma local/Jacobi.

**Nivel:** anomalia significativa.

### Exploracao Proativa

**Resultado obtido:** formulas explicitas para todos os 11 masks finais.

**3 perguntas que ninguem fez:**

1. A orbita `[127,191,319]` e exatamente a sombra residual do termo `J(p)=2u` ja provado em `c_5/T_5`?
2. Somar o mapa v12 com o saldo final elimina parcialmente o termo `u`, ou a formula total dos 512 masks preserva `-6u`?
3. A identidade `-12-6u` pode ser provada por reduzir a soma em tres termos isomorfos a uma soma de Jacobi quartica?

**Conexao inesperada mais promissora:** atacar `[127,191,319]` por Jacobi sums antes das orbitas polinomiais.
**Por que pode ser real:** e a unica orbita com `u`; provar ela provavelmente fecha a unica dificuldade aritmetica restante.
**Teste minimo:** auditoria local para rep `127`, separando a soma por `x-y`, `x-z`, `y-z` e comparando com a identidade interna `J(p)=2u`.
**Custo estimado:** medio.

---

## [22 Jul 2026] - Fechamento local do saldo v12 e auditoria final 512 masks

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para as cinco orbitas do saldo v12 e para a contabilidade global dos 512 masks, condicionado aos blocos R3 anteriores.
* **Hipotese:** A orbita anomala `[127,191,319]` reduz a `-J` mais duas bordas constantes, e as quatro orbitas restantes fecham por contagens polinomiais elementares.
* **Predicao:** `[127,191,319] = -12-6u`; o saldo v12 completo deve ser `p^3-12p^2+56p-105-6u`; a particao final deve cobrir `512/512`.
* **Implementacao/Teste:** Criadas quatro auditorias: `auditoria_orbita_61_u_final.py`, `auditoria_orbitas_polinomiais_saldo_v12.py`, `auditoria_agregada_saldo_v12.py` e `auditoria_mapa_complemento_512_final.py`.
* **Arquivos:** `teorias/prova_orbita_61_u_final_v1.md`; `validacoes/auditoria_orbita_61_u_final.py`; `resultados/auditoria_orbita_61_u_final.txt`; `teorias/prova_orbitas_polinomiais_saldo_v12_v1.md`; `validacoes/auditoria_orbitas_polinomiais_saldo_v12.py`; `resultados/auditoria_orbitas_polinomiais_saldo_v12.txt`; `teorias/prova_agregada_saldo_v12_v1.md`; `validacoes/auditoria_agregada_saldo_v12.py`; `resultados/auditoria_agregada_saldo_v12.txt`; `teorias/mapa_complemento_512_masks_final_v1.md`; `validacoes/auditoria_mapa_complemento_512_final.py`; `resultados/auditoria_mapa_complemento_512_final.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Todas as auditorias passaram em 14/14 primos. A auditoria final verificou `covered_v12=501`, `saldo_v12=11`, `total_masks=512`, `total_unique=512`, `unresolved_total=0`, `partition_ok=True`.
* **Formula final dos 512 masks:** `p^3 - 54p^2 + 866p - 3579 + 12up - 228u + 15T5`.
* **Status:** Fechamento dos 512 masks concluido como R3 de contabilidade global.
* **Motivo:** A soma por particao coincidiu com a soma Hadamard total dos 512 masks e com a formula fechada em todos os primos auditados.
* **Red Team:** Este resultado fecha o mapa bruto de masks, nao a originalidade historica nem a normalizacao final de `c_3(Gamma)`. A dependencia critica e `J(p)=2u`; se ela for retratada, a orbita `[127,191,319]` deve ser rebaixada.
* **Deve repetir?** Sim apenas como red team de normalizacao ou se algum bloco R3 anterior for alterado.
* **Proximo passo:** Criar consolidacao do fechamento `512/512` com arvore de dependencias R3 e depois auditar a normalizacao de `c_3(Gamma)`.
* **Transferencia possivel:** A estrategia de mapa por blocos + saldo residual pode ser transferida para `c_6/W_3`, mas somente apos os gates de tautologia e normalizacao.

### Deteccao de Anomalias

A anomalia `u` final foi explicada: para `rep=127`, a soma em `z` produz `-1 - chi(x(x-1)) - chi(y(y-1))`, entao o representante e `-J-2-2=-4-2u`; a orbita de tamanho 3 vale `-12-6u`.

### Exploracao Proativa

**Resultado obtido:** fechamento auditado dos 512 masks.

**3 perguntas que ninguem fez:**

1. A formula final dos 512 masks pode ser rederivada diretamente por complemento total, sem percorrer a arvore de blocos?
2. Quais blocos do fechamento dependem essencialmente de `J=2u`, e quais sao puramente combinatorios?
3. A aparicao final de `15T5 + 12up - 228u` sugere uma normalizacao natural para separar conteudo modular, quartico e polinomial em `c_3(Gamma)`?

**Conexao inesperada mais promissora:** construir uma arvore de dependencias R3 por tipo de termo (`T5`, `up`, `u`, polinomial).
**Por que pode ser real:** isso deve revelar exatamente quais partes sao novas, quais sao Jacobsthal/Jacobi classicas e quais sao contagem de dominio.
**Teste minimo:** documento de consolidacao com tabela bloco -> formula -> dependencia -> risco.
**Custo estimado:** baixo.

---

## [22 Jul 2026] - Consolidacao do fechamento 512/512

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 local como consolidacao de contabilidade; nao adiciona nova prova computacional.
* **Hipotese:** O fechamento `512/512` precisa de uma arvore explicita de dependencias para impedir promocao indevida para `c_3(Gamma)` antes do red team de normalizacao.
* **Predicao:** A consolidacao deve separar formula final, blocos R3, dependencias aritmeticas criticas, riscos e proximo gate.
* **Implementacao/Teste:** Criado `teorias/consolidacao_fechamento_512_masks_v1.md`.
* **Arquivos:** `teorias/consolidacao_fechamento_512_masks_v1.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Documento lista 14 blocos agregados, formula final `p^3-54p^2+866p-3579+12up-228u+15T5`, dependencias criticas (`J(p)=2u`, momentos lineares `a_v`, bloco `15T5`, contagens elementares) e riscos.
* **Status:** Consolidacao concluida.
* **Motivo:** A cadeia agora esta auditavel bloco a bloco; o proximo passo fica claramente limitado a normalizacao, nao a reabrir os 512 masks.
* **Red Team:** A consolidacao explicita que o fechamento vale para o dominio restrito `D`; nao prova originalidade historica nem normalizacao de `c_3(Gamma)`.
* **Deve repetir?** Sim se algum bloco R3 for retratado ou se o red team de normalizacao alterar o fator de interpretacao.
* **Proximo passo:** Fazer red team de normalizacao `S_512 -> expansao de indicadores -> c_3(Gamma)`, incluindo fator `1/2^9`, orientacao de triplos, dominio `D` e compatibilidade com validacoes pequenas.
* **Transferencia possivel:** O formato de arvore de dependencias deve ser reutilizado antes de qualquer transferencia para `c_6/W_3`.

### Deteccao de Anomalias

Nenhuma anomalia nova. A consolidacao confirma que o risco principal nao e mais computacional; e interpretativo: normalizacao e precedencia.

### Exploracao Proativa

**Resultado obtido:** fechamento `512/512` organizado como arvore de dependencias.

**3 perguntas que ninguem fez:**

1. O termo final `12up-228u` pode ser rastreado por soma de blocos para isolar exatamente quais subestruturas carregam quarticidade?
2. A formula `S_512` talvez seja mais simples quando reescrita em termos da formula ja validada de `c_3/c_4`, antes de dividir por potencias de 2?
3. O red team de normalizacao pode revelar uma versao orientada e outra nao orientada da mesma identidade, como aconteceu no caso `c_5`?

**Conexao inesperada mais promissora:** red team de normalizacao antes de qualquer documento publicavel.
**Por que pode ser real:** o proprio historico do lab mostra erro anterior de normalizacao em `c_5`; repetir esse controle evita promover uma formula correta no dominio errado.
**Teste minimo:** criar auditoria que compare a expansao por indicadores contra contagem direta de `c_3(Gamma)` em 9 primos.
**Custo estimado:** medio.

---

## [23 Jul 2026] - Red team de normalizacao S_512 para c_3(Gamma)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 local, condicionado ao fechamento R3 dos 512 masks.
* **Hipotese:** A soma fechada dos 512 monomios nao conta diretamente `c_3(Gamma)`, mas sim `512` vezes a soma ordenada de indicadores; portanto `S_512/3072 = c_3(Gamma)`.
* **Predicao:** Para primos pequenos, `S_512 = 512*soma_ordenada = 3072*c_3(Gamma)` e `K_5(P_p)=p(p-1)S_512/(40*3072)` deve coincidir com contagem direta quando executada.
* **Implementacao/Teste:** Criado `validacoes/red_team_normalizacao_s512_c3_gamma.py` e salvo o resultado em `resultados/red_team_normalizacao_s512_c3_gamma.txt`.
* **Arquivos:** `red_team/normalizacao_s512_c3_gamma_red_team.md`; `validacoes/red_team_normalizacao_s512_c3_gamma.py`; `resultados/red_team_normalizacao_s512_c3_gamma.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** A validacao passou para `p in [13,17,29,37,41,53,61,73]`. Nos casos nao nulos `p=41,53,61,73`, as alternativas `S_512/512 = c_3(Gamma)`, incidencia `/20`, e uso da soma ordenada como triangulos nao orientados foram refutadas.
* **Formula normalizada:** `c_3(Gamma)=(p^3-54p^2+866p-3579+12up-228u+15T5)/3072`.
* **Formula para cliques:** `K_5(P_p)=p(p-1)(p^3-54p^2+866p-3579+12up-228u+15T5)/122880`.
* **Status:** Normalizacao local aprovada; manter como evidencia computacional, nao como claim de originalidade.
* **Motivo:** As igualdades exatas bateram com a contagem direta de `c_3(Gamma)` e com `K_5` direto em `p=29,37,41,53`; as alternativas erradas falharam nos quatro casos com `c_3(Gamma)>0`.
* **Red Team:** O teste procurou explicitamente erro de fator `6`, erro de incidencia `/20` e confusao entre soma ordenada e triangulos nao orientados. Todos foram distinguidos quando havia casos nao nulos.
* **Deve repetir?** Sim se a formula `S_512` for rederivada por outra convencao de dominio ou se o README for atualizado.
* **Proximo passo:** Buscar precedencia historica direta para a formula normalizada, com prioridade para Evans-Pulham-Sheehan 1981 e depois Katre-Rajwade/Carlitz/Parnami.
* **Transferencia possivel:** O padrao de normalizacao deve virar gate obrigatorio antes de transferir a arquitetura dos 512 masks para `c_6/W_3`.

### Deteccao de Anomalias

Nenhuma anomalia nova. O dado relevante foi interpretativo: para `p=13,17,29,37`, `c_3(Gamma)=0`, entao normalizacoes erradas ficam indistinguiveis; a refutacao so aparece nos casos nao nulos `p=41,53,61,73`.

### Exploracao Proativa

**Resultado obtido:** normalizacao `S_512 -> c_3(Gamma) -> K_5` passou no red team local.

**3 perguntas que ninguem fez:**

1. A formula normalizada pode ser encontrada na literatura como contagem de 5-cliques em Paley ou aparece disfarçada como numero ciclotomico de ordem 4/5?
2. O fator `3072 = 2^9*3!` pode ser usado como assinatura bibliografica para buscar precedencia em expansoes de produtos de nove indicadores quadraticos?
3. Existe uma versao orientada natural de `c_3(Gamma)` na literatura que explique por que o README anterior poderia ter usado fator diferente sem estar numericamente errado em outra convencao?

**Conexao inesperada mais promissora:** buscar precedencia nao por `K_5`, mas por "common neighborhood of an edge" e "triangles in Paley common neighborhood".
**Por que pode ser real:** a formula de `K_5` pode estar escondida como subcontagem local em desenhos/partial difference sets, nao necessariamente como clique count global.
**Teste minimo:** consulta local/OCR por `common neighbourhood`, `common neighborhood`, `cyclotomic numbers`, `Paley`, `five-cliques` nos PDFs ja baixados.
**Custo estimado:** baixo.

---

## [23 Jul 2026] - Metadados de Evans-Pulham-Sheehan 1981 localizados

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico.
* **Hipotese:** A fonte primaria Evans-Pulham-Sheehan 1981 deve ser localizada antes de usar citacoes secundarias sobre `K_4(P_p)` ou possiveis lemas internos.
* **Implementacao/Teste:** Busca externa por DOI/titulo e tentativa de baixar o PDF diretamente para `referencias/`.
* **Arquivos:** `referencias/AUDITORIA_EVANS_PULHAM_SHEEHAN_1981.md`; `referencias/PRECEDENCIA_C5_T5.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Metadados verificados: R. J. Evans, J. R. Pulham, J. Sheehan, "On the number of complete subgraphs contained in certain graphs", Journal of Combinatorial Theory, Series B 30(3), 364-371, 1981, DOI `10.1016/0095-8956(81)90054-X`. O artigo e marcado como open archive na ScienceDirect.
* **Falha tecnica:** O download direto via ScienceDirect `pdfft` falhou; mesmo com permissao de rede, o servidor encerrou a conexao. Nenhum PDF valido foi salvo.
* **Status:** Precedencia bibliografica localizada; leitura interna bloqueada ate obter PDF.
* **Motivo:** A existencia, paginas, journal e escopo geral foram confirmados por metadados externos, mas o conteudo do artigo ainda nao foi auditado.
* **Red Team:** Nao inferir que EPS 1981 contem `K_5`, `c_3(Gamma)`, `T_5` ou `S_512/3072`; o abstract/metadados indicam contagem de completos de ordem 4.
* **Deve repetir?** Sim, com acesso ao PDF.
* **Proximo passo:** Obter PDF por browser/manual ou outro espelho licito; em paralelo, transcrever Katre-Rajwade 1987 a partir dos PNGs locais.
* **Transferencia possivel:** O mesmo formato de auditoria deve ser usado para separar precedencia de `K_4` da possivel originalidade da formula normalizada de `K_5`.

### Deteccao de Anomalias

A anomalia aqui e bibliografica: ScienceDirect marca o artigo como open archive, mas o endpoint direto fechou conexao via PowerShell. Isso e bloqueio de acesso/download, nao evidencia matematica.

### Exploracao Proativa

**Resultado obtido:** fonte primaria EPS 1981 localizada por metadados, ainda sem PDF.

**3 perguntas que ninguem fez:**

1. O termo `4y^2` citado via Dawsey-McCarthy pode ser uma assinatura da mesma normalizacao quartica `u` usada na formula de `S_512`?
2. Se EPS 1981 so cobre `K_4`, qual foi a primeira literatura a cobrir `K_5` de Paley, se existir?
3. Bases bibliograficas de Ramsey multiplicity citam EPS 1981 por outro motivo; essa trilha pode conter extensoes de `K_5` fora da literatura de finite fields?

**Conexao inesperada mais promissora:** procurar `K_5` em literatura de Ramsey multiplicities, nao apenas em Paley/cyclotomic numbers.
**Por que pode ser real:** EPS 1981 circula em referencias de multiplicidade de subgrafos completos, onde formulas para `K_5` podem aparecer com outra notacao.
**Teste minimo:** busca bibliografica por citacoes de EPS contendo `K5`, `K_5`, `five complete`, `5-clique`.
**Custo estimado:** baixo/medio.

---

## [23 Jul 2026] - Katre-Rajwade 1987: normalizacao quartica transcrita e validada

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico/computacional.
* **Hipotese:** As paginas iniciais de Katre-Rajwade 1987 fixam uma normalizacao historica verificavel para os parametros quarticos `s,t`, e o parametro `s` em `q=p^2` coincide com a forma `u=a^2-b^2` usada no lab.
* **Predicao:** No caso `q=p`, as tabelas do Teorema 1 para numeros ciclotomicos de ordem 4 devem bater com contagem direta de `(i,j)=#{x in C_i : x+1 in C_j}` quando o sinal de `t` e fixado por `v^((p-1)/4)=s/t mod p`.
* **Implementacao/Teste:** Atualizada a transcricao seletiva e criada `validacoes/validacao_katre_rajwade_ordem4.py`.
* **Arquivos:** `referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md`; `validacoes/validacao_katre_rajwade_ordem4.py`; `resultados/validacao_katre_rajwade_ordem4.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** A validacao passou para `p = 5,13,17,29,37,41,53,61,73,89,97,101`; diferencas vazias em todos os casos.
* **Status:** Normalizacao quartica historica ancorada localmente no caso primo `q=p`.
* **Motivo:** A contagem direta reproduziu as formulas transcritas dos casos `f` par e `f` impar. A pagina 2 tambem mostra que, para `q=p^2`, `s=s0^2-t0^2`, a mesma estrutura do `u` do lab.
* **Red Team:** Nao promover `J(p)=2u` como consequencia direta de Katre-Rajwade. O teste valida numeros ciclotomicos de ordem 4 em `q=p`; nao transforma a soma interna do lab em `Phi_2` nem toca `T_5`.
* **Deve repetir?** Sim se a transcricao for expandida para `q=p^n` ou se for usada em artigo.
* **Proximo passo:** Fazer OCR/transcricao seletiva de Parnami-Agrawal-Rajwade 1982 e Carlitz 1956, buscando equivalentes de `c_3(Gamma)`, `K_5`, `T_5` ou produtos de indicadores quadraticos.
* **Transferencia possivel:** A rotina de validacao de numeros ciclotomicos pode ser adaptada para auditar qualquer formula historica em `A_ij` antes de usar como precedencia para blocos de `S_512`.

### Deteccao de Anomalias

Nenhuma anomalia matematica. A verificacao confirmou que a convencao correta para a tabela e `x+1`, nao `x-1`; usar `x-1` falha em varios primos e deve ser evitado em fichamentos futuros.

### Exploracao Proativa

**Resultado obtido:** normalizacao quartica classica validada contra contagem direta.

**3 perguntas que ninguem fez:**

1. A formula `s=s0^2-t0^2` em `q=p^2` pode explicar por que blocos do lab carregam `u` mesmo quando a contagem vive em `F_p`?
2. Parnami-Agrawal-Rajwade 1982 talvez ja contenha uma tabela de `A_ij` suficiente para reconhecer parte dos 512 masks sem passar por Legendre.
3. A diferenca entre convencoes `x+1` e `x-1` pode ser a origem de algum erro de sinal nos documentos beta antigos do lab?

**Conexao inesperada mais promissora:** usar a convencao `x+1` como checksum historico ao comparar formulas antigas com masks do lab.
**Por que pode ser real:** a validacao mostrou que a troca para `x-1` muda tabelas, entao uma equivalencia bibliografica pode falhar apenas por orientacao.
**Teste minimo:** criar mapa de conversao entre `(i,j)` historico e os fatores `v`, `v-1` usados em `Gamma`.
**Custo estimado:** medio.

---

## [23 Jul 2026] - Parnami-Agrawal-Rajwade 1982: ponte A_ij/Jacobi validada

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico/computacional.
* **Hipotese:** A referencia Parnami-Agrawal-Rajwade 1982 fornece precedente metodologico direto para recuperar contagens ciclotomicas locais `A_ij` a partir de Jacobi sums `J(i,j)`.
* **Predicao:** A transformada finita `sum_i sum_j zeta^(-(ai+bj)) J(i,j) = l^2 A_ab` deve recuperar exatamente os `A_ab` contados em `F_p`, e as simetrias de `A_ij` devem ser satisfeitas.
* **Implementacao/Teste:** Criada transcricao seletiva das paginas 1-3 e validacao `validacao_parnami_aij_jacobi.py`.
* **Arquivos:** `referencias/TRANSCRICAO_PARNAMI_AGRAWAL_RAJWADE_1982_AIJ_JACOBI.md`; `validacoes/validacao_parnami_aij_jacobi.py`; `resultados/validacao_parnami_aij_jacobi.txt`; `referencias/PRECEDENCIA_C5_T5.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` para `l=3,5,7` em 18 pares `(l,p)`; `transform_failures=0` e `symmetry_failures=0` em todos os casos.
* **Status:** Precedente metodologico confirmado para `A_ij/J(i,j)`.
* **Motivo:** A definicao historica usa contagens simultaneas `chi(v)=zeta^i`, `chi(v+1)=zeta^j`, exatamente o tipo de bloco local que aparece nas expansoes por caracteres; a transformada foi reproduzida computacionalmente.
* **Red Team:** Nao usar como precedencia direta para `K_5`, `c_3(Gamma)`, `S_512/3072` ou `T_5`. A referencia trata contagens de duas condicoes em uma variavel; a formula do lab usa produtos em tres variaveis e momento torcido de Legendre.
* **Deve repetir?** Sim se for feita conversao explicita entre a convencao historica `v+1` e os fatores `v-1` do lab.
* **Proximo passo:** Fazer OCR/transcricao seletiva de Carlitz 1956 e/ou montar mapa de conversao `(i,j)` historico para os fatores `v`, `v-1`, `x-y`, `x-z`, `y-z` dos masks.
* **Transferencia possivel:** A transformada `J -> A` pode ser usada como modelo para decompor subblocos de `S_512` em bases ciclotomicas antes de tentar `c_6/W_3`.

### Deteccao de Anomalias

Nenhuma anomalia nova. A principal cautela permanece a orientacao: Parnami usa `v+1`; o lab frequentemente usa `v-1`. Uma comparacao sem essa mudanca de variavel pode gerar falso sinal ou falso negativo.

### Exploracao Proativa

**Resultado obtido:** ponte historica `A_ij/J(i,j)` validada.

**3 perguntas que ninguem fez:**

1. Os 512 masks podem ser agrupados como produtos iterados de blocos `A_ij`, reduzindo parte da formula sem usar momentos de Legendre?
2. O termo `T_5` aparece exatamente onde a decomposicao por `A_ij` deixa de ser de uma variavel e passa a depender de cross-ratios?
3. O mapa de simetrias de `A_ij` pode prever orbitas de masks antes da computacao Hadamard?

**Conexao inesperada mais promissora:** usar a transformada `J -> A` como linguagem intermediaria para explicar por que certos blocos dos 512 masks sao polinomiais e outros carregam `u` ou `T_5`.
**Por que pode ser real:** a validacao mostra que simetrias ciclotomicas reduzem contagens locais de forma exata; os masks tambem foram fechados por orbitas e simetrias.
**Teste minimo:** escolher um bloco pequeno ja provado, traduzir para uma contagem `A_ij` ou produto de `A_ij`, e verificar se a formula polinomial cai sem varredura Hadamard.
**Custo estimado:** medio.

---

## [23 Jul 2026] - Carlitz 1956: equacao diagonal validada como precedente metodologico

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico/computacional.
* **Hipotese:** Carlitz 1956 oferece precedente historico para colapsar contagens em corpos finitos por classes multiplicativas e ortogonalidade aditiva, mas provavelmente nao contem a formula `K_5/T_5`.
* **Predicao:** O Teorema 1 deve reproduzir contagens diretas pequenas em `GF(p^2)` para a equacao `alpha_1 xi_1^m + ... + alpha_s xi_s^m = alpha`, com `m | p+1`.
* **Implementacao/Teste:** Criada transcricao seletiva do artigo completo e validacao `validacao_carlitz_1956_equacao_diagonal.py`.
* **Arquivos:** `referencias/TRANSCRICAO_CARLITZ_1956_EQUACAO_DIAGONAL.md`; `validacoes/validacao_carlitz_1956_equacao_diagonal.py`; `resultados/validacao_carlitz_1956_equacao_diagonal.txt`; `referencias/PRECEDENCIA_C5_T5.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em todos os casos pequenos testados: `p=3,5,7`, `m=2,3,4`, varios vetores de classes de coeficientes e `alpha=0` ou `alpha in A_k`.
* **Status:** Precedente metodologico confirmado; sem precedencia direta para a formula do lab.
* **Motivo:** As formulas (1.5) e (1.6) bateram exatamente com contagem direta em `GF(p^2)`.
* **Red Team:** Nao confundir a dicotomia de classe `S(alpha)=q(m-1)` ou `-q` com o fechamento `S_512`. Carlitz trata equacao diagonal em `GF(q^2)`, nao cliques de Paley nem momento de Legendre.
* **Deve repetir?** Sim apenas se for necessario usar Carlitz como ferramenta formal em algum bloco futuro.
* **Proximo passo:** Buscar precedencia externa direta para `K_5/c_3(Gamma)` ou construir mapa interno de conversao entre masks e blocos ciclotomicos `A_ij/J`.
* **Transferencia possivel:** O mecanismo de usar caracteres aditivos para impor uma equacao pode inspirar uma derivacao alternativa de alguns blocos polinomiais dos 512 masks, mas isso ainda e R0/R1.

### Deteccao de Anomalias

Nenhuma anomalia nova. O resultado reforca uma conclusao negativa: as referencias ciclotomicas classicas locais explicam ferramentas, nao a formula especifica `S_512/3072`.

### Exploracao Proativa

**Resultado obtido:** Carlitz 1956 fichado e validado como precedente metodologico.

**3 perguntas que ninguem fez:**

1. Algum bloco dos 512 masks pode ser reescrito como equacao diagonal sobre extensao quadratica, permitindo usar Carlitz em vez de Hadamard?
2. A condicao `m | q+1` em Carlitz sugere testar extensoes `F_{p^2}` para explicar termos quarticos `u` que aparecem em contagens sobre `F_p`?
3. A soma aditiva usada por Carlitz pode impor simultaneamente diferencas `x-y`, `x-z`, `y-z` e separar o termo `T_5` como obstrucao nao diagonal?

**Conexao inesperada mais promissora:** tratar as variaveis de diferenca dos masks como restricoes aditivas e ver quais blocos viram equacoes diagonais.
**Por que pode ser real:** o fechamento dos masks ja mostrou varios blocos puramente polinomiais; esses podem ser justamente os que colapsam por ortogonalidade aditiva simples.
**Teste minimo:** escolher uma orbita polinomial final do saldo v12 e tentar derivar por classe multiplicativa + soma aditiva, sem enumerar 512 masks.
**Custo estimado:** medio.

---

## [23 Jul 2026] - Busca externa direta por precedencia de K_5/c_3(Gamma)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico.
* **Hipotese:** Se a formula `K_5(P_p)` ou `c_3(Gamma)=S_512/3072` ja estiver explicita na literatura recente, buscas por `K_5`, `five cliques`, `complete subgraphs of order five`, `common neighborhood Paley` devem localizar ao menos metadados ou citacoes.
* **Implementacao/Teste:** Busca externa e varredura local no corpus `referencias/`.
* **Arquivos:** `referencias/BUSCA_EXTERNA_PRECEDENCIA_K5_C3_2026-07-23.md`; `referencias/PRECEDENCIA_C5_T5.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Nenhum precedente direto encontrado. Dawsey-McCarthy 2020 e Gallo-Videla 2025 reforcam que os resultados explicitamente localizados usam `K_3/K_4`; Yip/literatura de clique number trata `omega(P_p)`, nao `K_5(P_p)`.
* **Status:** Evidencia negativa bibliografica registrada; nao promove originalidade.
* **Motivo:** As ocorrencias externas relevantes nao contem formula de ordem 5; as ocorrencias locais de `k5` em Dawsey-McCarthy sao variaveis auxiliares, nao `K_5(P_p)`.
* **Red Team:** Falso negativo continua possivel: a formula pode estar em notacao ciclotomica, sem palavras Paley/K5, ou em PDF antigo sem OCR.
* **Deve repetir?** Sim apos obter EPS 1981 e apos montar mapa de conversao masks -> `A_ij/J`.
* **Proximo passo:** Buscar citacoes de Evans-Pulham-Sheehan 1981 ou construir mapa interno para procurar precedencia por padroes de residuos/diferencas quadradas.
* **Transferencia possivel:** A busca negativa sugere que `c_6/W_3` nao deve ser iniciado por literatura de `K_5`; primeiro e melhor formalizar a linguagem ciclotomica equivalente.

### Deteccao de Anomalias

Anomalia bibliografica leve: Gallo-Videla 2025 trata cliques de qualquer tamanho em aneis locais por reducao de blow-up, mas as formulas explicitas continuam dependendo de contagens conhecidas apenas para ordens `3,4`. Isso sugere que `K_5` ainda nao esta padronizado na literatura localizada.

### Exploracao Proativa

**Resultado obtido:** busca direta por `K_5/c_3(Gamma)` nao achou precedente.

**3 perguntas que ninguem fez:**

1. A formula do lab pode estar indexada como "cinco pontos com todas as diferencas quadradas" em vez de `K_5(P_p)`?
2. A matriz de numeros ciclotomicos de ordem alta poderia codificar `c_3(Gamma)` sem mencionar grafos?
3. As citacoes de EPS 1981 em Ramsey multiplicity podem conter extensoes nao nomeadas para ordem 5?

**Conexao inesperada mais promissora:** buscar por padroes de residuos de cinco pontos e nao por cliques.
**Por que pode ser real:** `K_5(P_p)` equivale a escolher cinco elementos com diferencas par-a-par quadradas; essa linguagem pode aparecer fora de teoria de grafos.
**Teste minimo:** montar uma lista de termos equivalentes em ingles e notacao ciclotomica, depois rodar busca externa e local.
**Custo estimado:** baixo/medio.

---

## [23 Jul 2026] - Buchaev-Tsfasman 2026 fichado como estado da arte adjacente

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico.
* **Hipotese:** A busca por precedencia de `K_5(P_p)` pode precisar passar por "quadratic residue patterns of length 5", mesmo quando o artigo nao menciona Paley ou cliques.
* **Predicao:** Se a referencia for direta para `K_5`, o texto deve conter cinco pontos arbitrarios, diferencas par-a-par quadraticas, Paley cliques, ou uma normalizacao equivalente por translacao/permutacao.
* **Implementacao/Teste:** Busca externa atual; download de `arXiv:2607.17418`; extracao de texto por `pypdf`; varredura local por termos `length 5`, `Frobenius`, `hyperelliptic`, `Paley`, `clique`, `complete subgraph`, `Jacobi`, `Jacobsthal`.
* **Arquivos:** `referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.pdf`; `referencias/buchaev_tsfasman_2026_quadratic_residue_patterns_length_4_5_arxiv2607.17418.txt`; `referencias/FICHAMENTO_BUCHAEV_TSFASMAN_2026_QR_LENGTH_4_5.md`; `referencias/PRECEDENCIA_C5_T5.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** A referencia cobre palavras consecutivas de comprimento `4` e `5` por tracos de Frobenius de curvas elipticas/hiperelipticas e Sato-Tate generalizado para `l=4`. Nao foi encontrada formula direta para `K_5(P_p)`, `c_3(Gamma)`, `S_512/3072` ou `T_5`.
* **Status:** Precedente adjacente confirmado; precedencia direta nao encontrada.
* **Motivo:** `length 5` no artigo significa `a,a+1,...,a+4`; a formula do lab envolve cinco pontos arbitrarios com todas as diferencas quadraticas, apos fixar uma aresta.
* **Red Team:** Risco alto de confundir "comprimento 5" com "5-clique". O artigo deve ser citado apenas para estado da arte de palavras consecutivas, salvo prova formal de conversao para o problema de cliques.
* **Deve repetir?** Sim apos montar mapa formal `RRRRR` versus `K_5` e apos buscar termos "five points pairwise square differences".
* **Proximo passo:** Criar nota tecnica curta separando estruturalmente palavras consecutivas e `K_5(P_p)`, com os indicadores de Legendre de cada problema.
* **Transferencia possivel:** A decomposicao por tracos de Frobenius pode sugerir uma linguagem geometrica alternativa para partes do termo `T_5`, mas isso ainda e R0 ate existir mapa de variaveis.

### Deteccao de Anomalias

Anomalia bibliografica significativa: em 2026 ja ha formulas explicitas para padroes quadraticos consecutivos de comprimento 5, mas a busca ainda nao mostra formula padronizada para `K_5(P_p)`. Isso reforca que "length 5" e "5-clique" seguem trilhas historicas diferentes.

### Exploracao Proativa

**Resultado obtido:** Buchaev-Tsfasman 2026 baixado, extraido e classificado como adjacente.

**3 perguntas que ninguem fez:**

1. A obstrucao que separa `RRRRR` de `K_5` pode ser descrita por cross-ratios, e isso explicaria a aparicao de `T_5`?
2. As curvas hiperelipticas de `l=5` compartilham fatores de Jacobiana com as curvas que aparecem nos termos `a_v` do lab?
3. A abordagem de Sato-Tate generalizado para palavras consecutivas pode fornecer uma distribuicao nula para testar metricas nao-`T_5` da anomalia mod 7?

**Conexao inesperada mais promissora:** comparar as curvas de erro de `l=5` com a familia `y^2=x(x-1)(x-v)` usada no termo `a_v`.
**Por que pode ser real:** ambos os objetos surgem de produtos de simbolos de Legendre de grau crescente e tracos de Frobenius.
**Teste minimo:** listar as curvas `E_i`/hiperelipticas de Buchaev-Tsfasman e verificar se alguma e isomorfa ou twist de subfamilias `x(x-1)(x-v)` para valores especiais de `v`.
**Custo estimado:** medio.

---

## [23 Jul 2026] - Separacao exata entre RRRRR consecutivo e K_5(P_p)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 computacional/bibliografico.
* **Hipotese:** Padroes consecutivos `RRRRR` de comprimento 5 nao sao equivalentes a `K_5(P_p)` nem a `c_3(Gamma)`.
* **Predicao:** Deve existir primo pequeno com `N_RRRRR` diferente de `K_5(P_p)` e de `c_3(Gamma)`, enquanto a relacao interna `K_5=p(p-1)c_3/40` permanece correta.
* **Implementacao/Teste:** Criado teste direto por Legendre para `N_RRRRR`, `K_5(P_p)` global e `c_3(Gamma)`.
* **Arquivos:** `teorias/mapa_rrrrr_vs_k5_v1_beta.md`; `validacoes/validacao_rrrrr_vs_k5.py`; `resultados/validacao_rrrrr_vs_k5.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Em `p=41`, `N_RRRRR=0`, `K5=205`, `c3(Gamma)=5`; logo "length 5" consecutivo nao e `5`-clique. A normalizacao `K5=p(p-1)c3/40` passou nos 8 primos testados.
* **Status:** Distincao estrutural validada em R1.
* **Motivo:** `RRRRR` e contagem de uma variavel em posicoes fixas; `K_5` e contagem de cinco pontos arbitrarios com dez diferencas quadraticas.
* **Red Team:** O teste nao valida Buchaev-Tsfasman 2026 nem a formula fechada `S_512`; ele apenas impede uma equivalencia bibliografica incorreta.
* **Deve repetir?** Nao para a distincao basica; sim se for necessario comparar formulas especificas por transformacao de variaveis.
* **Proximo passo:** Buscar por "five points pairwise square differences" e por formulacoes ciclotomicas de configuracoes arbitrarias de cinco pontos.
* **Transferencia possivel:** O mesmo protocolo deve ser usado antes de associar qualquer resultado de padroes consecutivos a `c_6/W_3`.

### Deteccao de Anomalias

`p=61` tem `N_RRRRR=2`, mas `c3(Gamma)=20` e `K5=1830`. Isso mostra que ate quando palavras consecutivas existem, a escala do problema e outra.

### Exploracao Proativa

**Resultado obtido:** equivalencia indevida `RRRRR -> K_5` refutada por contagem exata pequena.

**3 perguntas que ninguem fez:**

1. Qual subfamilia de `K_5` corresponde a cinco pontos em progressao aritmetica, e ela tem termo de Frobenius comparavel ao de Buchaev-Tsfasman?
2. A diferenca entre uma variavel e tres variaveis explica exatamente a transicao de curvas isoladas para o momento torcido `T_5`?
3. Existe uma compactacao por cross-ratio que reduza parte de `K_5` a uma familia de padroes consecutivos apos transformacao projetiva?

**Conexao inesperada mais promissora:** estudar `K_5` restrito a progressoes aritmeticas como ponte controlada entre Buchaev-Tsfasman e o lab.
**Por que pode ser real:** uma progressao aritmetica de cinco pontos tem diferencas em `{d,2d,3d,4d}`; isso transforma a condicao de clique em um padrao de quatro Legendre symbols fixos.
**Teste minimo:** contar 5-cliques em progressao aritmetica e comparar com `RRRRR` e com o total `K_5`.
**Custo estimado:** baixo.

---

## [23 Jul 2026] - Segunda camada: intersecoes triplas versus triangulos em Gamma

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico.
* **Hipotese:** A formula de `c_3(Gamma)` poderia aparecer como `triangles in common neighborhood`, `quadruple intersection numbers` ou linguagem de association schemes.
* **Implementacao/Teste:** Busca externa por termos de segunda camada e revisao local de Brouwer-Martin 2021.
* **Arquivos:** `referencias/BUSCA_INTERSECOES_ORDEM4_PALEY_2026-07-23.md`; `referencias/PRECEDENCIA_C5_T5.md`; `referencias/INDEX.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Nao foi encontrada formula direta para triangulos em `Gamma=N(0) cap N(1)`. Brouwer-Martin 2021 cobre intersecoes triplas `[a b c / 1 1 1]`, ou seja, vertices comuns a tres vertices e `K_4` sobre triangulo fixo.
* **Status:** Precedencia adjacente classificada; precedencia direta nao localizada.
* **Motivo:** A formula do lab conta `K_3` dentro de uma intersecao dupla; Brouwer-Martin conta tamanho de uma intersecao tripla. Sao camadas ligadas, mas nao equivalentes.
* **Red Team:** Risco alto de falso precedente se "triple intersection" for confundido com `K_5` por aresta. A diferenca deve aparecer em qualquer README/artigo.
* **Deve repetir?** Sim, com termos `t-vertex condition`, `4-isoregular`, `subconstituent` e `coherent algebra`.
* **Proximo passo:** Criar uma tabela tecnica `SRG -> EPS -> Brouwer-Martin -> lab` e depois retomar a busca estrutural.
* **Transferencia possivel:** Para `c_6/W_3`, a linguagem de camadas de intersecao pode ser mais segura que tentar generalizar diretamente a palavra "clique".

### Deteccao de Anomalias

Anomalia bibliografica leve: a literatura moderna localiza muito bem `K_4` por aresta e `K_4` sobre triangulo, mas a contagem exata de `K_5` por aresta nao aparece nos termos naturais pesquisados.

### Exploracao Proativa

**Resultado obtido:** Brouwer-Martin foi classificado como adjacente, nao direto.

**3 perguntas que ninguem fez:**

1. O termo `T_5` pode ser interpretado como uma falha de `3`-isoregularidade do subconstituente `Gamma`?
2. A soma dos valores `[0,1,x / 1,1,1]` sobre arestas ou triangulos adequados recupera `c_3(Gamma)` com uma correcao simples?
3. Uma algebra coerente refinada pela aresta `{0,1}` teria intersecoes suficientes para derivar os 512 masks sem expansao completa?

**Conexao inesperada mais promissora:** usar subconstituentes/coherent algebra de Paley para formalizar `Gamma` como objeto proprio, nao apenas como conjunto de residuos.
**Por que pode ser real:** EPS e Brouwer-Martin ja operam em camadas de vizinhanca; o lab precisa exatamente de uma camada seguinte.
**Teste minimo:** montar tabela pequena de `|Gamma|`, `e(Gamma)`, `K_3(Gamma)`, e distribuicao de `[0,1,x / 1,1,1]` para primos pequenos.
**Custo estimado:** baixo/medio.

---

## [23 Jul 2026] - Camada estrutural por t-vertex condition e isoregularidade

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico/estrutural.
* **Hipotese:** A formula de `c_3(Gamma)` pode estar escondida na literatura de grafos fortemente regulares como uma contagem de subgrafos de 5 vertices sobre uma aresta fixa, em vez de aparecer como `K_5(P_p)`.
* **Predicao:** Uma referencia direta deveria conter triangulos em `N(a) cap N(b)`, `K_5` contendo aresta fixa, ou uma tabela de `5`-vertex condition aplicavel a grafos de Paley.
* **Implementacao/Teste:** Busca por `t-vertex condition`, `4-isoregular`, `subconstituent`, `coherent algebra`; download e extracao textual de Pech 2014 e Reichard 2014; varredura local por termos estruturais.
* **Arquivos:** `referencias/pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.pdf`; `referencias/pech_2014_highly_regular_strongly_regular_graphs_arxiv1404.7716.txt`; `referencias/reichard_2014_srg_7_vertex_condition_arxiv1401.6816.pdf`; `referencias/reichard_2014_srg_7_vertex_condition_arxiv1401.6816.txt`; `referencias/BUSCA_CAMADA_ESTRUTURAL_REGULARIDADE_SRG_2026-07-23.md`; `teorias/tabela_camadas_srg_eps_brouwer_lab_v1_beta.md`; `referencias/INDEX.md`; `referencias/PRECEDENCIA_C5_T5.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** A linguagem estrutural correta foi localizada: `t`-vertex condition conta subgrafos de ate `t` vertices sobre par fixo, e `k`-isoregularity controla vizinhos comuns de conjuntos pequenos. Isso enquadra `c_3(Gamma)` como invariante local de ordem 5, mas nenhuma formula direta para `K_5(P_p)`, `S_512/3072` ou `T_5` foi encontrada.
* **Status:** Precedencia estrutural adjacente; precedencia direta nao localizada.
* **Motivo:** Pech/Reichard fornecem a taxonomia dos invariantes locais de SRG, mas nao a avaliacao aritmetica especifica de Paley.
* **Red Team:** Nao usar "rank 3 satisfaz todo `t`" como substituto de formula. Mesmo se uma classe de Paley tiver simetria suficiente para constancia por aresta, isso nao calcula o valor `p,u,T_5`.
* **Deve repetir?** Sim para Kovacikova 2018 e Cameron-Goethals-Seidel 1978; nao repetir a busca generica sem novos termos.
* **Proximo passo:** Baixar/fichar Kovacikova 2018 e procurar tabelas de subgrafos induzidos de ordem 5 em SRG; depois decidir se o README pode receber uma secao de precedencia com limitacoes.
* **Transferencia possivel:** Para `c_6/W_3`, a linguagem de `t`-vertex condition sugere que o proximo objeto sera uma contagem local de ordem 6 sobre aresta fixa; isso ajuda a evitar misturar clique number, palavras consecutivas e contagens locais.

### Deteccao de Anomalias

Anomalia bibliografica leve: a literatura estrutural nomeia exatamente a classe de invariantes que contem `c_3(Gamma)`, mas a avaliacao explicita por `T_5` nao apareceu nas buscas por Paley. Isso aumenta a prioridade de buscar em tabelas de subgrafos induzidos e em notacao ciclotomica antiga.

### Exploracao Proativa

**Resultado obtido:** `c_3(Gamma)` foi reclassificado como invariante local de ordem 5 sobre par fixo.

**3 perguntas que ninguem fez:**

1. A parcela `T_5` mede exatamente a falha de uma condicao `5`-vertex universal em uma familia Paley parametrizada por `p`?
2. Existe uma algebra coerente refinada pela aresta `{0,1}` cuja matriz de intersecoes tenha `T_5` como unico autovalor aritmetico nao-SRG?
3. Em analogia com momentos de matrizes aleatorias, `T_5` pode ser visto como cumulante local de terceira ordem do subconstituinte `Gamma`?

**Conexao inesperada mais promissora:** interpretar `T_5` como obstrucao de regularidade local alem de SRG.
**Por que pode ser real:** as camadas conhecidas `|Gamma|` e `e(Gamma)` usam poucos parametros; o primeiro termo Frobenius novo aparece ao contar triangulos em `Gamma`.
**Teste minimo:** calcular para primos pequenos a sequencia `|Gamma|`, `e(Gamma)`, `c_3(Gamma)` e verificar em qual camada surge o primeiro residuo nao explicado por parametros SRG/quarticos.
**Custo estimado:** baixo.

---

## [23 Jul 2026] - Fichamento Kovacikova 2018: subgrafos induzidos em SRG

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico/estrutural.
* **Hipotese:** A tese de Kovacikova poderia conter tabelas de ordem 5 em SRG que expliquem ou antecipem a camada `K_5(P_p)` por aresta.
* **Predicao:** Se houver precedencia direta, o texto deve mencionar Paley, `K_5`, triangulos em vizinhanca comum, ou uma formula especializada para subgrafos de 5 vertices sobre aresta fixa.
* **Implementacao/Teste:** Download de `arXiv:1812.05353`; extracao textual por runtime Python empacotado; buscas locais por `Paley`, `clique`, `K_5`, `complete graph`, `5 vertices`, `edge`, `triangle`, `common neighbors`, `subconstituent` e leitura dos trechos de resultados.
* **Arquivos:** `referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.pdf`; `referencias/kovacikova_2018_induced_subgraphs_srg_arxiv1812.05353.txt`; `referencias/FICHAMENTO_KOVACIKOVA_2018_INDUCED_SUBGRAPHS_SRG.md`; `referencias/INDEX.md`; `referencias/PRECEDENCIA_C5_T5.md`; `teorias/tabela_camadas_srg_eps_brouwer_lab_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Nao houve ocorrencia de `Paley` no texto extraido e nao foi encontrada formula direta para `K_5(P_p)` ou `c_3(Gamma)`. O achado positivo e estrutural: para SRG geral, a camada de ordem 5 tem `60` equacoes, `34` variaveis, rank `31` e `3` variaveis livres; logo contagens de ordem 5 nao sao determinadas apenas por parametros SRG.
* **Status:** Precedencia estrutural adjacente; precedencia direta nao localizada.
* **Motivo:** A tese trabalha com sistemas lineares globais de subgrafos induzidos em SRG, nao com avaliacao aritmetica local de Paley.
* **Red Team:** Nao citar as formulas de ordem 5 do apendice como formula de `K_5(P_p)`. Elas dependem de parametrizacao de tipos de subgrafos induzidos e nao fixam a normalizacao local `Gamma=N(0) cap N(1)`.
* **Deve repetir?** Sim apenas se for feita a traducao dos tres parametros livres de Kovacikova para invariantes especificos de Paley.
* **Proximo passo:** Buscar Cameron-Goethals-Seidel 1978 e, em paralelo, testar se os tres graus livres de ordem 5 podem ser especializados pelos invariantes `u` e `T_5`.
* **Transferencia possivel:** Para `c_6/W_3`, o fato de subgrafos de ordem maior exigirem parametros livres reforca o gate contra tautologias polinomiais em `p`.

### Deteccao de Anomalias

Anomalia bibliografica leve: Kovacikova fornece exatamente a maquinaria de dependencias de subgrafos de ordem 5 em SRG, mas sem mencionar Paley. Isso sugere uma lacuna de linguagem entre a literatura estrutural de SRG e a literatura aritmetica/ciclotomica de Paley.

### Exploracao Proativa

**Resultado obtido:** a ordem 5 em SRG geral foi identificada como camada com 3 variaveis livres.

**3 perguntas que ninguem fez:**

1. Os tres parametros livres de Kovacikova, quando especializados a Paley, colapsam para combinacoes de `p`, `u` e `T_5`?
2. A formula `S_512` pode ser reescrita como uma coordenada explicita no espaco nulo de dimensao 3 da ordem 5 em SRG?
3. O primeiro termo Frobenius `T_5` aparece exatamente quando o sistema linear de SRG deixa de ter solucao unica?

**Conexao inesperada mais promissora:** interpretar `T_5` como coordenada aritmetica de um grau livre estrutural de ordem 5.
**Por que pode ser real:** Kovacikova mostra que parametros SRG nao determinam tudo em ordem 5; o lab fornece uma especializacao Paley com termo Frobenius.
**Teste minimo:** identificar quais tipos de subgrafos de 5 vertices correspondem aos tres parametros livres e calcular esses tres valores em `P_p` para comparar com `u` e `T_5`.
**Custo estimado:** medio.

---

## [23 Jul 2026] - Auditoria Cameron-Goethals-Seidel 1978: subconstituintes

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico/estrutural.
* **Hipotese:** Cameron-Goethals-Seidel 1978 poderia conter uma ponte para `Gamma=N(0) cap N(1)` via subconstituintes fortemente regulares.
* **Predicao:** Uma referencia direta deveria tratar Paley, vizinhanca comum de aresta, triangulos no subgrafo local ou uma formula de `K_5` por aresta.
* **Implementacao/Teste:** Busca externa por titulo, DOI, PDF e metadados; pagina St Andrews salva localmente; comparacao com ScienceDirect e referencias de Kovacikova/Reichard.
* **Arquivos:** `referencias/AUDITORIA_CAMERON_GOETHALS_SEIDEL_1978_SUBCONSTITUINTES.md`; `referencias/cameron_goethals_seidel_1978_st_andrews_metadata.html`; `referencias/INDEX.md`; `referencias/PRECEDENCIA_C5_T5.md`; `teorias/tabela_camadas_srg_eps_brouwer_lab_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Metadados primarios confirmados: Journal of Algebra 55(2), 257-280, DOI `10.1016/0021-8693(78)90220-X`. Nao foi encontrado PDF aberto direto. A referencia e estrutural para subconstituintes, Krein/designs e espectros restritos, mas sem precedencia direta verificada para Paley `K_5/c_3(Gamma)`.
* **Status:** Precedencia estrutural adjacente; leitura completa bloqueada por falta de PDF aberto.
* **Motivo:** `Gamma=N(0) cap N(1)` e uma camada local mais refinada que o primeiro subconstituinte de vertice; o titulo nao basta para inferir formula de triangulos em `Gamma`.
* **Red Team:** Nao citar CGS como prova nem como formula de `K_5`. Sem PDF, usar apenas metadados e contexto estrutural.
* **Deve repetir?** Sim se surgir PDF por biblioteca/reimpressao. Nao repetir busca generica sem novos caminhos.
* **Proximo passo:** Testar computacionalmente se `Gamma` e fortemente regular para primos pequenos; isso decide se a rota "subconstituinte SRG" e promissora ou deve ser tratada apenas como analogia.
* **Transferencia possivel:** Para `c_6/W_3`, subconstituintes e algebras locais podem dar linguagem de obstrucao, mas nao substituem validacao aritmetica.

### Deteccao de Anomalias

Anomalia bibliografica leve: a referencia classica existe exatamente para subconstituintes, mas a rota para `Gamma=N(0) cap N(1)` nao aparece nos metadados. O risco e confundir subconstituinte de vertice com vizinhanca comum de aresta.

### Exploracao Proativa

**Resultado obtido:** CGS 1978 foi localizado como adjacencia estrutural, nao como precedencia direta.

**3 perguntas que ninguem fez:**

1. `Gamma=N(0) cap N(1)` e fortemente regular para algum subconjunto infinito de primos `p == 1 mod 4`?
2. Quando `Gamma` falha em ser SRG, o desvio de regularidade local e medido por `T_5`?
3. O espectro de `Gamma` tem um autovalor residual cuja soma de potencias recupera `c_3(Gamma)` e separa a parte `T_5`?

**Conexao inesperada mais promissora:** testar diretamente a regularidade forte de `Gamma`.
**Por que pode ser real:** `e(Gamma)` e conhecido via EPS; `c_3(Gamma)` e a proxima estatistica que detecta se `Gamma` tem estrutura local controlada.
**Teste minimo:** para primos pequenos, computar grau em `Gamma` e numero de vizinhos comuns dentro de `Gamma` para pares adjacentes/nao-adjacentes.
**Custo estimado:** baixo.

---

## [23 Jul 2026] - Red team computacional: Gamma nao e SRG persistente

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 computacional.
* **Hipotese:** `Gamma=N(0) cap N(1)` poderia ser fortemente regular de modo persistente, explicando `c_3(Gamma)` por parametros de subconstituintes SRG.
* **Predicao:** Para primos pequenos `p == 1 mod 4`, `Gamma` deveria ser regular e ter numeros constantes de vizinhos comuns para pares adjacentes e nao-adjacentes.
* **Implementacao/Teste:** Criada validacao direta por simbolo de Legendre, com lista fixa de 20 primos ate `193`, sem crivo. O script calcula graus em `Gamma`, distribuicoes de vizinhos comuns e triangulos.
* **Arquivos:** `red_team/gamma_srg_red_team.md`; `validacoes/red_team_gamma_srg.py`; `resultados/red_team_gamma_srg.txt`; `teorias/tabela_camadas_srg_eps_brouwer_lab_v1_beta.md`; `referencias/PRECEDENCIA_C5_T5.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` como refutacao. `Gamma` falha ser SRG ja em `p=29`; de `p=37` em diante, nos primos testados, falha ate regularidade. Apenas `p=5,13,17` passaram como casos pequenos/degenerados.
* **Status:** Rota direta "Gamma e SRG" refutada em R1.
* **Motivo:** As distribuicoes de grau e de vizinhos comuns variam dentro de `Gamma`, entao a teoria de subconstituintes fortemente regulares nao pode explicar diretamente `c_3(Gamma)`.
* **Red Team:** O teste nao classifica todos os primos e nao mede ainda a relacao quantitativa da falha com `T_5`; refuta apenas a explicacao direta por regularidade forte de `Gamma`.
* **Deve repetir?** Sim apenas se a definicao de `Gamma` mudar ou se for testada uma subcamada/particao refinada.
* **Proximo passo:** Medir invariantes de irregularidade de `Gamma` e comparar com `u`, `T_5` e os tres parametros livres de Kovacikova.
* **Transferencia possivel:** Para `c_6/W_3`, evitar assumir que subcamadas locais herdam SRG; primeiro testar regularidade/tautologia antes de procurar formula fechada.

### Deteccao de Anomalias

Anomalia significativa: `p=29` mostra um caso em que `Gamma` e regular mas ainda nao e SRG; `p=37` ja quebra regularidade. Isso separa duas falhas diferentes: variacao de vizinhos comuns e variacao de graus.

### Exploracao Proativa

**Resultado obtido:** rota "subconstituinte SRG" refutada para `Gamma`.

**3 perguntas que ninguem fez:**

1. A variancia dos graus de `Gamma` e expressavel por uma soma de Legendre de baixa ordem relacionada a `u`?
2. A distribuicao de vizinhos comuns em pares adjacentes de `Gamma` contem `T_5` como terceiro momento?
3. Existe uma particao ciclotomica de `Gamma` que restaura regularidade forte em blocos, produzindo uma algebra coerente refinada?

**Conexao inesperada mais promissora:** estudar a falha de SRG como sinal, nao como obstaculo.
**Por que pode ser real:** `c_3(Gamma)` e precisamente sensivel a irregularidades de segunda vizinhanca dentro de `Gamma`.
**Teste minimo:** calcular `sum(deg-v)^2`, histogramas de vizinhos comuns e tentar ajuste exato contra `p,u,T_5`.
**Custo estimado:** baixo/medio.

---

## [23 Jul 2026] - Parametros livres de Kovacikova especializados em Paley

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 computacional/experimental.
* **Hipotese:** Os tres parametros livres de ordem 5 de Kovacikova (`K1,4`, `K1,4` com uma aresta extra, `K2,3`) podem especializar-se em Paley por combinacoes de `p`, `u` e `T5`.
* **Predicao:** Ajustes racionais treinados nos primeiros primos devem zerar tambem fora da amostra se a base aritmetica for adequada.
* **Implementacao/Teste:** Criada contagem exata por bitsets de subgrafos induzidos em `P_p`, para 23 primos `p == 1 mod 4` entre `13` e `241`; ajuste racional na base `1,p,...,p^5,u,pu,p^2u,T5,pT5,p^2T5`, treinado em 12 primos e validado nos demais.
* **Arquivos:** `teorias/parametros_kovacikova_paley_v1_beta.md`; `validacoes/validacao_kovacikova_parametros_paley.py`; `resultados/validacao_kovacikova_parametros_paley.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Parametros individuais `K14`, `K14_plus_edge` e `K23` falharam fora da amostra. Combinacoes lineares `K14_plus_edge-6K14`, `K23+2K14` e `K14_plus_edge+3K23` passaram com residuo zero.
* **Status:** Promissor R1; nao promover a formula individual.
* **Motivo:** O resultado sugere que as coordenadas naturais para Paley sao combinacoes lineares dos parametros livres de Kovacikova, nao os parametros brutos.
* **Red Team:** Risco de overfitting ainda existe porque a base e escolhida experimentalmente. A protecao parcial e a validacao fora da amostra; falta derivacao teorica da base e da transformacao linear.
* **Deve repetir?** Sim com base derivada por teoria e com identificacao das coordenadas polinomial, `u` e `T5`.
* **Proximo passo:** Encontrar transformacao linear que isole a coordenada `T5` e comparar com `c_3(Gamma)`.
* **Transferencia possivel:** Para `c_6/W_3`, nao usar parametros brutos de SRG; procurar primeiro coordenadas lineares aritmeticamente naturais.

### Deteccao de Anomalias

Anomalia significativa: os residuos dos tres ajustes individuais foram proporcionais entre si. Isso revelou combinacoes lineares com ajuste exato fora da amostra, apesar de cada parametro bruto falhar.

### Exploracao Proativa

**Resultado obtido:** combinacoes lineares dos parametros livres de ordem 5 carregam `p,u,T5` de modo testavel.

**3 perguntas que ninguem fez:**

1. Existe uma base canônica do espaco livre de ordem 5 em que uma coordenada seja exatamente `T5`?
2. `c_3(Gamma)` e uma dessas coordenadas lineares, ou uma projecao local diferente da mesma algebra?
3. A transformada que separa os parametros de Kovacikova e a mesma transformada de Hadamard dos 512 masks?

**Conexao inesperada mais promissora:** usar a matriz de residuos proporcionais para reconstruir a coordenada ausente.
**Por que pode ser real:** a proporcionalidade `1:6:-2` dos residuos indica que os parametros brutos compartilham uma direcao livre nao capturada pela base.
**Teste minimo:** montar a matriz de tres parametros e buscar uma base linear com uma coordenada puramente polinomial, uma `u` e uma `T5`.
**Custo estimado:** medio.

---

## [23 Jul 2026] - EPS 1981 recuperado e validado para K_4 por aresta

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico/computacional.
* **Hipotese:** Evans-Pulham-Sheehan 1981 deve ser precedencia direta para `K_4(P_p)` por aresta, mas nao para `K_5(P_p)`.
* **Predicao:** O PDF deve conter `R_1={x in R: x-1 in R}` e uma formula para arestas em `H_1`; a contagem direta de arestas em `Gamma` deve bater com `((p-9)^2-4m^2)/64`, usando `p=m^2+n^2` com `n` impar.
* **Implementacao/Teste:** Baixado `Pulham.pdf` do site publico de Ron Evans; extraido texto; criada validacao direta contra 12 primos.
* **Arquivos:** `referencias/evans_publications_ucsd_2026-07-23.html`; `referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.pdf`; `referencias/evans_pulham_sheehan_1981_complete_subgraphs_pulham.txt`; `referencias/FICHAMENTO_EVANS_PULHAM_SHEEHAN_1981_K4.md`; `validacoes/validacao_eps_1981_k4_por_aresta.py`; `resultados/validacao_eps_1981_k4_por_aresta.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 12 primos. A formula EPS conta arestas em `Gamma`, equivalentes a `K_4` contendo a aresta `{0,1}`.
* **Status:** Precedencia direta de `K_4` por aresta confirmada; precedencia de `K_5` nao encontrada.
* **Motivo:** `K_5` exigiria triangulos em `Gamma`, nao apenas arestas em `Gamma`.
* **Red Team:** A primeira tentativa da validacao falhou por usar o componente impar na formula. Corrigido: na convencao `p=m^2+n^2` com `n` impar, a formula usa `m`, o componente par.
* **Deve repetir?** Sim se a formula for citada em artigo; usar a convencao explicitamente.
* **Proximo passo:** Buscar por "triangles in common neighborhood" e "quadruple intersection numbers" de Paley.
* **Transferencia possivel:** EPS fornece baseline historico seguro para normalizar qualquer extensao futura `K_5/K_6`.

### Deteccao de Anomalias

A anomalia tecnica foi a falha inicial da validacao com o componente impar. Ela revela risco real de erro de convencao em `p=a^2+b^2`; o fichamento agora fixa a forma correta.

### Exploracao Proativa

**Resultado obtido:** EPS 1981 saiu de bloqueado para recuperado e validado.

**3 perguntas que ninguem fez:**

1. A passagem de arestas em `Gamma` para triangulos em `Gamma` pode ser vista como o primeiro "quadruple intersection number" nao coberto por EPS/Brouwer-Martin?
2. O termo `T_5` e exatamente a obstrucao que aparece quando a tecnica EPS tenta adicionar uma terceira variavel em `Gamma`?
3. A formula EPS pode ser rederivada como subcaso de uma transformada Hadamard dos 512 masks, dando uma ponte formal entre literatura e lab?

**Conexao inesperada mais promissora:** reescrever EPS em linguagem dos masks para mostrar que o lab generaliza a aresta-em-`Gamma` para triangulo-em-`Gamma`.
**Por que pode ser real:** EPS ja usa `R_1`, o mesmo conjunto `Gamma`; a diferenca e somente a ordem do subgrafo contado dentro de `Gamma`.
**Teste minimo:** criar tabela comparando `|Gamma|`, arestas de `Gamma`, triangulos de `Gamma` e os termos aritmeticos necessarios.
**Custo estimado:** baixo.

---

## [23 Jul 2026] - Busca por pairwise square differences

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico.
* **Hipotese:** A formula `K_5(P_p)` poderia estar indexada como subconjuntos com diferencas par-a-par quadradas, nao como `K_5`.
* **Implementacao/Teste:** Busca externa por `"five points pairwise square differences"`, `"squares such that their differences are also squares"`, `"subsets of GF(q^2) with square differences"`, `"van Lint-MacWilliams"`, `"triple intersection numbers Paley"`.
* **Arquivos:** `referencias/BUSCA_PAIRWISE_SQUARE_DIFFERENCES_2026-07-23.md`; `referencias/brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.pdf`; `referencias/brouwer_martin_2021_triple_intersection_numbers_paley_arxiv2109.03654.txt`; `referencias/PRECEDENCIA_C5_T5.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Foram localizados precedentes de linguagem e estrutura: Blokhuis 1984, van Lint-MacWilliams/Asgarli-Yip 2022, Yip 2024 talk, Brouwer-Martin 2021. Nenhum fornece formula enumerativa para `K_5(P_p)`.
* **Status:** Precedencia estrutural localizada; precedencia direta de formula nao encontrada.
* **Motivo:** Essas fontes tratam cliques maximas, existencia de vizinhos comuns ou `K_4`; a formula do lab conta triangulos em uma vizinhanca comum.
* **Red Team:** A mesma linguagem "all pairwise differences are squares" pode enganar: e necessario distinguir problemas extremais/existenciais de problemas enumerativos.
* **Deve repetir?** Sim com termos de segunda camada: `triangles in common neighborhood`, `quadruple intersection numbers`, `association scheme`.
* **Proximo passo:** Buscar especificamente por intersecoes de ordem 4 em grafos de Paley e por `K_5` como extensao de EPS.
* **Transferencia possivel:** A formulacao por intersection numbers pode ser melhor que a linguagem de cliques para preparar `c_6/W_3`.

---

## [23 Jul 2026] - Transformacao linear Kovacikova-Paley separando u e T5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta.
* **Hipotese:** As combinacoes lineares dos tres parametros livres de ordem 5 de Kovacikova, quando especializadas a Paley, devem admitir coordenadas que isolam os invariantes aritmeticos `u` e `T5`.
* **Predicao:** Apos subtrair polinomios em `p`, duas combinacoes lineares de `A=K14`, `E=K14_plus_edge` e `B=K23` devem recuperar exatamente `u` e `T5`.
* **Implementacao/Teste:** Criada validacao exata por contagem induzida via bitsets, reutilizando os 23 primos `p == 1 mod 4` de `13` a `241`.
* **Arquivos:** `teorias/transformacao_linear_kovacikova_paley_v1_beta.md`; `validacoes/validacao_transformacao_linear_kovacikova_paley.py`; `resultados/validacao_transformacao_linear_kovacikova_paley.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. As coordenadas `U_linear = E + 10A + 8B` e `T5_linear = E + 2A + 4B`, depois de subtrair `P_U(p)` e `P_T(p)`, recuperam exatamente `u` e `T5`.
* **Status:** Promissor R2 beta; nao promover a teorema.
* **Motivo:** A validacao e exata na amostra finita e transforma o sinal R1 anterior em uma coordenatizacao explicita, mas a origem das formulas ainda e regressiva.
* **Red Team:** Risco medio de overfitting residual, porque os polinomios foram derivados de ajustes anteriores; risco medio de nao unicidade, pois outras bases lineares equivalentes podem separar o mesmo plano. A direcao transversal ainda nao foi identificada.
* **Deve repetir?** Sim, com derivacao teorica independente por dupla contagem, numeros ciclotomicos ou transformada de masks.
* **Proximo passo:** Medir se a falha de regularidade forte de `Gamma=N(0) cap N(1)` e expressa por `u`, `T5` ou pela direcao residual proporcional a `(1,6,-2)`.
* **Transferencia possivel:** Para `c_6/W_3`, procurar coordenadas lineares naturais antes de testar parametros brutos de subgrafos.

### Deteccao de Anomalias

A anomalia anterior dos residuos proporcionais foi explicada parcialmente: as combinacoes exatas formam um plano definido por `a+6b-2c=0` nos coeficientes de `aA+bE+cB`. Isso deixa uma direcao residual transversal ainda nao interpretada.

### Exploracao Proativa

**Resultado obtido:** `u` e `T5` foram separados por duas coordenadas lineares de parametros livres de Kovacikova.

**3 perguntas que ninguem fez:**

1. A direcao residual `(1,6,-2)` mede exatamente a irregularidade de `Gamma`, ja que a rota SRG foi refutada?
2. A coordenada `T5_linear` e equivalente a uma projecao de baixa ordem da expansao de 512 masks?
3. Existe uma interpretacao de representacao/associacao onde `E+10A+8B` e `E+2A+4B` sejam idempotentes ou caracteres naturais?

**Conexao inesperada mais promissora:** comparar a direcao residual com variancia de graus e distribuicao de triangulos locais em `Gamma`.
**Por que pode ser real:** a direcao residual e exatamente a obstrucao que impede os parametros brutos de fecharem em `p,u,T5`, e `Gamma` ja foi mostrado nao SRG para a maioria dos primos testados.
**Teste minimo:** calcular grau medio, variancia de graus e contagem local de triangulos de `Gamma` para os mesmos primos, ajustando contra `p,u,T5` e contra o residual dos parametros livres.
**Custo estimado:** baixo.

---

## [23 Jul 2026] - Irregularidade simples de Gamma versus direcao residual de Kovacikova

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1.
* **Hipotese:** A falha de regularidade forte de `Gamma=N(0) cap N(1)` poderia ser explicada por metricas simples de irregularidade, por `u/T5`, ou pela direcao transversal dos parametros de Kovacikova.
* **Predicao:** Variancias de graus, variancias de vizinhos comuns, suportes das distribuicoes ou `transversal_K=K14+6*K14_plus_edge-2*K23` deveriam fechar exatamente na base `p,u,T5` fora da amostra.
* **Implementacao/Teste:** Criada validacao por contagem direta de `Gamma` e ajuste racional treinado nos 12 primeiros primos, validado nos 11 restantes.
* **Arquivos:** `teorias/irregularidade_gamma_kovacikova_v1_beta.md`; `validacoes/validacao_irregularidade_gamma_vs_kovacikova.py`; `resultados/validacao_irregularidade_gamma_vs_kovacikova.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Nenhuma metrica testada fechou exatamente em `p,u,T5` fora da amostra. A coordenada transversal `K14+6E-2B` tambem falhou.
* **Status:** Inconclusivo para uma explicacao positiva; refuta a rota simples de agregados de irregularidade.
* **Motivo:** A obstrucao que torna `Gamma` nao SRG parece mais fina que variancia/suporte de distribuicoes locais simples.
* **Red Team:** O resultado negativo e limitado pela escolha das metricas; nao exclui uma estatistica canônica por distribuicao completa, transformada por caracteres ou dupla contagem.
* **Deve repetir?** Sim, mas apenas com metrica derivada teoricamente; nao repetir a bateria de agregados simples.
* **Proximo passo:** Priorizar busca historica/ciclotomica EPS e, em paralelo, procurar dupla contagem para `T5_linear=E+2A+4B`.
* **Transferencia possivel:** Para `c_6/W_3`, evitar usar irregularidade agregada como proxy de invariante modular sem derivacao formal.

### Deteccao de Anomalias

A coordenada transversal cresce de forma regular mas nao e absorvida pela base `p,u,T5`; isso sugere uma terceira informacao de ordem 5 ou uma parte polinomial/base incompleta ainda nao modelada.

### Exploracao Proativa

**Resultado obtido:** a rota "variancia de `Gamma` explica o residual" falhou na primeira bateria.

**3 perguntas que ninguem fez:**

1. A distribuicao completa de graus de `Gamma`, codificada por momentos superiores, fecha em uma base pequena enquanto a variancia isolada falha?
2. A coordenada transversal e um invariante de cinco vertices sem peso por caracter, enquanto `T5` e a projecao com peso quadratico?
3. A falha de `Gamma` SRG pode ser melhor descrita por algebra de associacao com classes refinadas por `chi(x)`, `chi(x-1)` e nao pelo subgrafo induzido bruto?

**Conexao inesperada mais promissora:** dupla contagem de `T5_linear=E+2A+4B`, pois essa coordenada sobreviveu e separa diretamente o momento vertical.
**Por que pode ser real:** a combinacao tem coeficientes pequenos e cancela a direcao residual que destruiu os parametros brutos.
**Teste minimo:** expressar `E+2A+4B` como soma sobre quintuplas com peso dependente apenas do numero de arestas entre folhas.
**Custo estimado:** medio.

---

## [23 Jul 2026] - Busca EPS/ciclotomica por precedencia equivalente

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico.
* **Hipotese:** A formula `K_5(P_p)`/`c_3(Gamma)` poderia estar escondida em citacoes de EPS 1981, em subgrafos induzidos pelos quadrados `G_2(q)`, ou em linguagem ciclotomica/Jacobi sem os termos `K_5` e `Paley`.
* **Implementacao/Teste:** Busca externa por citacoes de Evans-Pulham-Sheehan, `character sums`, `induced subgraphs of Paley graphs`, `cyclotomic numbers`, `A_ij`, `J(i,j)` e grafos de residuos quarticos.
* **Arquivos:** `referencias/BUSCA_CITACOES_EPS_CICLOTOMICAS_2026-07-23.md`; `referencias/PRECEDENCIA_C5_T5.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Localizados Wage 2006, Atanasov-Budden-Lambert-Murphy-Penland, Budden et al. 2012 e seminario McCarthy 2022 como fontes que refinam a precedencia da camada `K_4`. Nenhuma fonte localizada fornece formula direta para triangulos em `Gamma` ou `K_5(P_p)` por aresta.
* **Status:** Precedencia metodologica forte localizada; precedencia direta de `K_5/c_3(Gamma)` ainda nao encontrada.
* **Motivo:** As fontes reforcam `K_4(P_p) <-> triangulos em G_2(q) <-> 64 somas <-> Jacobi/3F2`, mas a formula do lab exige uma segunda fixacao local: triangulos em `Gamma=N(0) cap N(1)`.
* **Red Team:** Risco medio de falso negativo, pois a formula pode estar escrita como `K_4(G_2(q))` ou em notacao ciclotomica de ordem maior. Risco alto de falso positivo se "triangles" for confundido entre `G_2(q)` e `Gamma`.
* **Deve repetir?** Sim, com foco em `K_4(G_2(q))` e "four cliques in quadratic-residue induced subgraph".
* **Proximo passo:** Atualizar o README autorizado com a formula normalizada e as limitacoes de precedencia; depois atacar dupla contagem de `T5_linear=E+2A+4B`.
* **Transferencia possivel:** Para `c_6/W_3`, usar o padrao historico: primeiro identificar o subgrafo local correto, depois expandir por caracteres; nao confiar apenas no nome global `K_m`.

---

## [23 Jul 2026] - README atualizado com formula normalizada e precedencia

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 documental.
* **Hipotese:** O README precisava refletir o estado atual da pesquisa sem promover a formula `K_5/c_3(Gamma)` acima da evidencia disponivel.
* **Implementacao/Teste:** Editado `README.md` para registrar `S_512`, `c_3(Gamma)=S_512/3072`, `K_5(P_p)=p(p-1)S_512/122880`, os arquivos de auditoria e o limite de precedencia historica.
* **Arquivos:** `README.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** O README agora separa `K_3/K_4` conhecidos, `J=2u` como valor conhecido com rota interna, `K_5/c_3(Gamma)` como formula validada computacionalmente sem precedente direto localizado, e `c_6/W_3` como bloqueado.
* **Status:** Funcionou.
* **Motivo:** A redacao reduz risco de overclaim e torna a normalizacao verificavel logo no topo do lab.
* **Red Team:** A ausencia de precedente direto continua sem provar originalidade; o README declara isso explicitamente.
* **Deve repetir?** Sim quando houver derivacao formal de `T5_linear` ou nova fonte historica direta.
* **Proximo passo:** Derivar por dupla contagem a coordenada `T5_linear=E+2A+4B`.
* **Transferencia possivel:** O mesmo formato de status deve ser usado antes de qualquer promocao futura de `c_6/W_3`.

---

## [23 Jul 2026] - Dupla contagem combinatoria de T5_linear por tipos induzidos

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta.
* **Hipotese:** A coordenada `T5_linear=E+2A+4B` deve ter uma interpretacao combinatoria limpa como soma ponderada sobre tipos induzidos de 5 vertices.
* **Predicao:** Enumerando todos os 5-conjuntos, o peso `2` para `K1,4`, `1` para `K1,4+edge` e `4` para `K2,3` deve coincidir exatamente com a contagem estruturada `E+2A+4B`.
* **Implementacao/Teste:** Criada validacao independente que enumera todos os 5-conjuntos para primos `p == 1 mod 4` ate `53`, classifica tipos por arestas, graus e ausencia de triangulos no caso `K2,3`, e compara com os parametros de Kovacikova ja computados.
* **Arquivos:** `teorias/dupla_contagem_t5_linear_tipos_v1_beta.md`; `validacoes/validacao_dupla_contagem_t5_linear_tipos.py`; `resultados/validacao_dupla_contagem_t5_linear_tipos.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A soma ponderada por tipos induzidos coincide com `E+2A+4B` em todos os primos testados.
* **Status:** Funcionou como primeira dupla contagem; ainda nao e prova da formula com `T5`.
* **Motivo:** A reescrita explica os coeficientes pequenos `1,2,4` sem regressao, mas ainda falta expandir o peso por caracteres quadraticos.
* **Red Team:** A primeira versao falhou porque a sequencia de graus `(2,2,2,3,3)` nao identifica unicamente `K2,3`; foi necessario exigir zero triangulos. Isso fica registrado como risco real de classificacao de tipo induzido por assinatura fraca.
* **Deve repetir?** Sim, ao derivar a forma por caracteres; nao repetir apenas a enumeracao de tipos.
* **Proximo passo:** Escrever `w(P_p[S])` como funcao dos 10 indicadores de aresta e expandir via `(1+chi(x_i-x_j))/2`.
* **Transferencia possivel:** Para `c_6/W_3`, qualquer coordenada linear deve primeiro ser interpretada como peso por tipo induzido antes de receber leitura modular.

---

## [23 Jul 2026] - Expansao por caracteres de T5_linear

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta.
* **Hipotese:** O peso `w(P_p[S])` que representa `T5_linear` pode ser expandido em caracteres quadraticos dos 10 pares de um 5-conjunto e recuperar `T5` apos subtracao polinomial.
* **Predicao:** A transformada de Mobius nos 10 indicadores de aresta, seguida da substituicao `e_ij=(1+chi(x_i-x_j))/2`, deve coincidir com o peso por tipo em todos os `2^10` padroes e recuperar `T5` para os primos testados.
* **Implementacao/Teste:** Criada validacao que constroi a funcao booleana `w`, calcula o polinomio multilinear em indicadores, converte para monomios de caracteres, verifica todos os `2^10` padroes de arestas e soma sobre 5-conjuntos para `p<=53`.
* **Arquivos:** `teorias/expansao_caracteres_t5_linear_v1_beta.md`; `validacoes/validacao_expansao_caracteres_t5_linear.py`; `resultados/validacao_expansao_caracteres_t5_linear.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A expansao tem `191` termos nao nulos em indicadores, `894` termos nao nulos em caracteres, coeficiente constante `5/64`, e recupera `T5` em `p=13,17,29,37,41,53`.
* **Status:** Funcionou como expansao computacional; ainda nao e prova simbolica.
* **Motivo:** A etapa elimina a regressao da construcao do peso e coloca o problema em somas finitas de monomios de caracteres.
* **Red Team:** A existencia da expansao multilinear e tautologica para funcoes booleanas; o conteudo matematico restante e avaliar as somas de caracteres por classes de suporte e mostrar onde aparece `T5`.
* **Deve repetir?** Sim, agrupando os 894 monomios por grafo de suporte e simetrias de `S_5`.
* **Proximo passo:** Identificar classes de suporte que somam para a parte polinomial e classes que geram `p(p-1)T5/512`.
* **Transferencia possivel:** A mesma pipeline de peso por tipo -> Mobius -> caracteres -> agrupamento por suporte deve ser aplicada antes de tentar `c_6/W_3`.

---

## [24 Jul 2026] - Classes de suporte da expansao de T5_linear

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1.
* **Hipotese:** Os `894` monomios de caracteres de `T5_linear` podem ser agrupados por grafo de suporte em 5 vertices, reduzindo o problema a um numero pequeno de classes combinatorias.
* **Predicao:** Agrupar por canonizacao sob `S_5` deve recompor exatamente `T5_linear` nos primos testados.
* **Implementacao/Teste:** Criado agrupamento por todas as permutacoes de `S_5`; contribuições avaliadas por padroes de arestas dos 5-conjuntos para `p=13,17,29,37,41,53`.
* **Arquivos:** `teorias/classes_suporte_t5_linear_v1_beta.md`; `validacoes/analise_classes_suporte_t5_linear.py`; `resultados/analise_classes_suporte_t5_linear.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Os `894` monomios colapsam em `31` classes de suporte nao nulas. A recomposicao por classes bate exatamente com `T5_linear` nos 6 primos testados.
* **Status:** Promissor R1 estrutural.
* **Motivo:** A expansao ficou legivel: o proximo problema nao e mais 894 monomios rotulados, mas 31 classes de suporte.
* **Red Team:** Ainda nao identifica simbolicamente quais classes sao polinomiais e quais geram `T5`; tambem ha risco de cancelamentos internos por classe.
* **Deve repetir?** Sim, com ajuste por classe contra base polinomial e `p(p-1)T5/512`.
* **Proximo passo:** Classificar as 31 contribuicoes por comportamento: zero, polinomial, `T5`, ou residual.
* **Transferencia possivel:** Esta reducao por suporte deve ser usada em qualquer tentativa futura de expandir `c_6/W_3`.

---

## [24 Jul 2026] - Classificacao R1 das 31 classes de suporte de T5_linear

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1.
* **Hipotese:** As 31 classes de suporte devem se separar em classes zero, polinomiais, verticais e residuais contra a base `1,p,...,p^5,p(p-1)T5/512`.
* **Predicao:** A classe ou conjunto de classes que carrega `T5` deve apresentar coeficiente vertical nao nulo; as demais devem zerar ou ajustar polinomialmente.
* **Implementacao/Teste:** Criada validacao com primos `13,17,29,37,41,53,61,73`; ajuste racional em 7 pontos e verificacao no oitavo.
* **Arquivos:** `teorias/classificacao_classes_suporte_t5_linear_v1_beta.md`; `validacoes/classificacao_classes_suporte_t5_linear.py`; `resultados/classificacao_classes_suporte_t5_linear.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `INCONCLUSIVO` para classificacao completa. O mapa obtido foi: `16` classes zero, `10` polinomiais, `1` vertical (`canon=01ef`, coeficiente vertical `1`) e `4` residuais (`00b7`, `00bb`, `00ff`, `03ff`). Os residuais aparecem em pares com valores opostos nos pontos testados.
* **Status:** Promissor como mapa R1, nao como prova.
* **Motivo:** A classe `01ef` isola exatamente a coordenada vertical na base testada; os residuais indicam cancelamento por simetria ainda nao formalizada.
* **Red Team:** Alto risco de overfitting: a base tem 7 termos e apenas 1 ponto fora da amostra. O cancelamento residual precisa de prova ou red team dedicado.
* **Deve repetir?** Sim, provando/cancelando os pares residuais e derivando simbolicamente a classe `01ef`.
* **Proximo passo:** Red-teamar o cancelamento dos pares `(00b7,03ff)` e `(00bb,00ff)`.
* **Transferencia possivel:** A existencia de uma unica classe vertical sugere que, em `c_6/W_3`, o termo modular pode estar concentrado em poucas classes de suporte apos cancelamentos.

---

## [24 Jul 2026] - Red team booleano dos cancelamentos residuais de T5_linear

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 para refutacao da forma forte.
* **Hipotese:** Os pares residuais `(00b7,03ff)` e `(00bb,00ff)` poderiam cancelar como identidades booleanas universais nos 10 pares de um 5-conjunto.
* **Predicao:** A soma de cada par deveria ser zero em todos os `2^10` padroes de arestas.
* **Implementacao/Teste:** Criado red team que avalia as funcoes de classe diretamente em todos os `1024` padroes de arestas, sem usar grafos de Paley.
* **Arquivos:** `red_team/cancelamentos_residuais_t5_linear_red_team.md`; `validacoes/red_team_cancelamentos_residuais_t5_linear.py`; `resultados/red_team_cancelamentos_residuais_t5_linear.txt`; `teorias/classificacao_classes_suporte_t5_linear_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `FALHOU` para a hipotese forte. O par `(00b7,03ff)` falha em `960/1024` padroes; `(00bb,00ff)` falha em `780/1024`.
* **Status:** Refutado como identidade booleana universal; ainda inconclusivo como cancelamento especifico de Paley.
* **Motivo:** O cancelamento observado nos primos testados nao vem apenas da forma booleana da expansao. Se for real, depende da distribuicao aritmetica dos padroes em grafos de Paley.
* **Red Team:** Este e o proprio red team. Ele impede promover os pares residuais como cancelamento formal simples.
* **Deve repetir?** Sim, agora testando o cancelamento diretamente em mais primos Paley ou derivando uma simetria aritmetica.
* **Proximo passo:** Medir os pares residuais na distribuicao de padroes de Paley e procurar uma explicacao por complemento/quadraticidade.
* **Transferencia possivel:** Para `c_6/W_3`, cancelamentos aparentes por classes de suporte devem ser red-teamados primeiro como identidades booleanas e depois como identidades aritmeticas.

---

## [24 Jul 2026] - Cancelamentos residuais especificos da distribuicao Paley

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1.
* **Hipotese:** Embora os pares residuais nao cancelem como identidades booleanas universais, eles podem cancelar especificamente quando somados sobre a distribuicao de padroes dos 5-conjuntos em `P_p`.
* **Predicao:** Para cada primo Paley testado, as somas agregadas `00b7+03ff` e `00bb+00ff` devem ser zero.
* **Implementacao/Teste:** Criada validacao exata que enumera todos os 5-conjuntos, agrupa por padrao de arestas e soma os pares residuais para `p=13,17,29,37,41,53,61,73,89`.
* **Arquivos:** `teorias/cancelamentos_residuais_paley_v1_beta.md`; `validacoes/validacao_cancelamentos_residuais_paley.py`; `resultados/validacao_cancelamentos_residuais_paley.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Ambos os pares residuais somaram zero em todos os primos testados.
* **Status:** Promissor R1; nao e prova.
* **Motivo:** O cancelamento nao e booleano universal, mas parece ser imposto pela distribuicao aritmetica dos padroes em grafos de Paley.
* **Red Team:** O red team anterior refutou a explicacao booleana simples; esta validacao fortalece a hipotese de simetria aritmetica, mas ainda exige derivacao.
* **Deve repetir?** Sim, procurando uma involucao/simetria de caracteres que force o cancelamento.
* **Proximo passo:** Procurar a simetria aritmetica responsavel pelos cancelamentos residuais.
* **Transferencia possivel:** Em `c_6/W_3`, separar cancelamentos universais de cancelamentos especificos da distribuicao Paley pode evitar falsas provas.

---

## [24 Jul 2026] - Identidades lineares por tipos para os residuais de T5_linear

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1.
* **Hipotese:** Os cancelamentos residuais podem ser reescritos como identidades lineares entre contagens induzidas de tipos nao rotulados de 5 vertices em Paley.
* **Predicao:** As combinacoes lineares extraidas das funcoes residuais devem somar zero para os primos Paley testados.
* **Implementacao/Teste:** Criada validacao que canoniza tipos de 5 vertices, extrai coeficientes dos pares residuais por tipo e soma as combinacoes para `p=13,17,29,37,41,53,61,73,89`.
* **Arquivos:** `teorias/identidade_linear_tipos_residuais_paley_v1_beta.md`; `validacoes/identidade_linear_tipos_residuais_paley.py`; `resultados/identidade_linear_tipos_residuais_paley.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Foram obtidas duas identidades: uma com `27` tipos e outra com `23` tipos de coeficiente nao nulo; ambas zeram em todos os primos testados.
* **Status:** Promissor R1; nao e prova.
* **Motivo:** O cancelamento aritmetico agora virou alvo concreto: provar duas identidades lineares entre contagens induzidas de ordem 5.
* **Red Team:** Ainda pode ser consequencia de equacoes gerais de SRG/Kovacikova, nao uma propriedade Paley nova. Deve ser comparado com a literatura estrutural antes de chamar de especial.
* **Deve repetir?** Sim, comparando com equacoes de Kovacikova e, se necessario, derivando por character sums.
* **Proximo passo:** Comparar as duas identidades com as equacoes de subgrafos induzidos de ordem 5 em SRG.
* **Transferencia possivel:** Se essas identidades forem gerais de SRG, elas ajudam a separar o que e estrutural do que e aritmetico em `T5_linear`.

---

## [24 Jul 2026] - Red team SRG das identidades residuais de T5_linear

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1.
* **Hipotese:** As duas identidades lineares residuais `L_00b7_03ff=0` e `L_00bb_00ff=0` poderiam ser consequencias gerais das equacoes de ordem 5 para grafos fortemente regulares, no sentido estrutural de Kovacikova.
* **Predicao:** Se forem identidades universais de SRG, elas devem zerar tambem em SRGs classicos nao-Paley, nao apenas em grafos de Paley.
* **Implementacao/Teste:** Criado red team que reutiliza os coeficientes por tipo extraidos em `identidade_linear_tipos_residuais_paley.py`, conta tipos induzidos canonicos de 5 vertices e avalia as duas combinacoes em `Paley(13)`, `Paley(17)`, `C5`, `Petersen`, `Rook(4,4)` e `Shrikhande`.
* **Arquivos:** `red_team/identidades_residuais_srg_red_team.md`; `validacoes/red_team_identidades_residuais_srg.py`; `resultados/red_team_identidades_residuais_srg.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `REFUTADO_COMO_IDENTIDADE_SRG_GERAL`. Os controles Paley zeraram, mas `Petersen` deu `105/32` e `15/16`, `Rook(4,4)` deu `-39/2` e `-27`, e `Shrikhande` deu `9/2` e `-3`.
* **Status:** Refutado como identidade geral de SRG; promissor como fenomeno especifico de Paley ainda sem prova.
* **Motivo:** Contraexemplos em SRGs padrao excluem a explicacao simples de que os cancelamentos residuais venham apenas das equacoes gerais de subgrafos induzidos de ordem 5.
* **Red Team:** O proprio teste e o red team contra a universalidade SRG. Risco de artefato baixo para a refutacao, pois os mesmos coeficientes passam nos controles Paley e falham em SRGs nao-Paley.
* **Limitacao:** Isso nao prova originalidade nem exclusividade Paley. As identidades ainda podem resultar de equacoes de Kovacikova combinadas com restricoes aritmeticas adicionais de Paley.
* **Deve repetir?** Nao repetir como teste de universalidade SRG geral; repetir apenas se houver uma formulacao estrutural mais restrita, por exemplo SRG auto-complementar quadratico/ciclotomico.
* **Proximo passo:** Derivar simbolicamente a classe vertical `01ef` e buscar uma prova por character sums para os cancelamentos residuais Paley.
* **Transferencia possivel:** Para `c_6/W_3`, qualquer cancelamento por classes de suporte deve ser testado contra estruturas combinatorias gerais antes de ser tratado como aritmetico.

---

## [24 Jul 2026] - Isolamento da classe vertical 01ef

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta.
* **Hipotese:** A unica classe vertical indicada pela classificacao das 31 classes, `01ef`, deve ser exatamente `p(p-1)T5/512` mais uma parte polinomial pequena, possivelmente zero.
* **Predicao:** Isolando apenas os termos cujo suporte canonico e `01ef`, a contribuicao deve coincidir com `p(p-1)T5/512` apos subtracao polinomial; a reducao afim da soma ordenada deve coincidir com `T5(p)`.
* **Implementacao/Teste:** Criadas duas validacoes. A primeira isola os 15 termos rotulados de `01ef`, identifica o suporte como `K5` menos duas arestas disjuntas e ajusta `classe - p(p-1)T5/512` contra polinomio em `p`. A segunda normaliza uma aresta ausente por transformacao afim e testa a soma reduzida `R_01ef(p)` contra `T5(p)`.
* **Arquivos:** `teorias/classe_vertical_01ef_v1_beta.md`; `validacoes/validacao_classe_vertical_01ef.py`; `resultados/validacao_classe_vertical_01ef.txt`; `validacoes/validacao_reducao_afim_01ef_t5.py`; `resultados/validacao_reducao_afim_01ef_t5.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A parte polinomial ajustada foi exatamente zero nos pontos testados; `C_01ef(p)=p(p-1)T5(p)/512` para `p=13..89`. A soma reduzida `R_01ef(p)` coincidiu com `T5(p)` para primos `p=13..137`.
* **Status:** Promissor R2 beta; ainda nao e prova formal.
* **Motivo:** A classe vertical deixou de ser apenas um artefato de regressao global: foi isolada diretamente e reduzida a uma identidade de soma de caracteres em tres variaveis.
* **Red Team:** Risco principal restante: a prova formal precisa contabilizar as diagonais e bordas que separam a soma restrita `x,y,z` distintos da expansao irrestrita de `sum chi(v)a_v^2`; o termo `+p-3` em `T5` provavelmente vem exatamente dessa contabilidade.
* **Limitacao:** A validacao nao prova que a identidade nao seja conhecida em literatura de somas de Legendre; tambem nao prova os cancelamentos residuais.
* **Deve repetir?** Sim, mas apenas para provar o sublema reduzido `R_01ef=T5` ou para ampliar a escala se houver suspeita de erro.
* **Proximo passo:** Provar formalmente `R_01ef(p)=sum_{v != 0,1} chi(v)a_v^2+p-3`, separando diagonais `x=y`, `x=z`, `y=z` e bordas `0,1`.
* **Transferencia possivel:** Para `c_6/W_3`, procurar classes de suporte que sejam complementos de matchings ou estruturas com normalizacao afim similar, pois elas podem concentrar termos verticais.

---

## [25 Jul 2026] - Prova do sublema reduzido R_01ef = T5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para o sublema reduzido.
* **Hipotese:** A igualdade `R_01ef(p)=T5(p)` segue de duas simetrias da familia de Legendre e da contribuicao diagonal `-(p-3)`.
* **Predicao:** A auditoria deve verificar `a_{1-v}=a_v`, `a_{1/v}=chi(v)a_v`, `sum chi(v(1-v))a_v^2=sum chi(v)a_v^2`, diagonal `-(p-3)` e `R_01ef=T5` para primos testados.
* **Implementacao/Teste:** Criada prova `teorias/prova_sublema_01ef_t5_v1.md` e auditoria `validacoes/validacao_bordas_diagonais_01ef_t5.py`. A prova compara a soma restrita com a soma irrestrita `B=sum chi(v(1-v))a_v^2`; os termos de borda zeram e a unica diferenca e a diagonal `x=y`, que vale `(p-3)sum chi(v(1-v))=-(p-3)`.
* **Arquivos:** `teorias/prova_sublema_01ef_t5_v1.md`; `teorias/classe_vertical_01ef_v1_beta.md`; `validacoes/validacao_bordas_diagonais_01ef_t5.py`; `resultados/validacao_bordas_diagonais_01ef_t5.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` para primos `p == 1 mod 4` de `13` a `149`. O sublema reduzido esta formalmente fechado dentro das convencoes do lab.
* **Status:** Funcionou; sublema `R_01ef=T5` promovido a R3.
* **Motivo:** A demonstracao usa apenas mudancas de variavel bijetivas (`v -> 1-v`, `v -> 1/v`, `t -> 1-t`, `t -> t/v`), `chi(-1)=1` e a soma quadratica padrao `sum chi(v(1-v))=-1`.
* **Red Team:** A auditoria separa as simetrias, a diagonal e a igualdade final; nenhuma falha nos primos testados. O risco restante esta fora do sublema: normalizacao combinatoria externa `C_01ef -> ordered_sum/512 -> p(p-1)R_01ef/512`.
* **Limitacao:** Esta prova nao resolve os pares residuais `00b7+03ff` e `00bb+00ff`; tambem nao faz busca de precedencia externa para a identidade de Legendre.
* **Deve repetir?** Nao para o sublema reduzido, salvo se a convencao de `a_v` ou `T5` mudar.
* **Proximo passo:** Auditar como proposicao independente a normalizacao combinatoria externa da classe `01ef`; depois atacar os cancelamentos residuais por character sums.
* **Transferencia possivel:** O mecanismo "soma restrita = soma irrestrita menos diagonal" deve ser usado como template para classes residuais que tambem sejam suportes quase completos.

---

## [25 Jul 2026] - Normalizacao externa da classe 01ef

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 para a normalizacao combinatoria da classe `01ef`.
* **Hipotese:** A classe `01ef`, definida como `K5` menos um matching de tamanho 2 com coeficiente `1/64`, satisfaz `C_01ef=ordered_sum/512=p(p-1)R_01ef/512`.
* **Predicao:** A auditoria deve verificar `64*C_01ef=matching_sum`, `ordered_sum=8*matching_sum`, `ordered_sum=p(p-1)R_01ef` e `p(p-1)R_01ef=p(p-1)T5`.
* **Implementacao/Teste:** Criada prova `teorias/prova_normalizacao_externa_01ef_v1.md` e auditoria `validacoes/auditoria_normalizacao_externa_01ef.py`. A auditoria usa contagens por padroes de arestas para `p=13..89` e soma ordenada direta como controle em `p=13,17`.
* **Arquivos:** `teorias/prova_normalizacao_externa_01ef_v1.md`; `validacoes/auditoria_normalizacao_externa_01ef.py`; `resultados/auditoria_normalizacao_externa_01ef.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A normalizacao externa fechou: cada par `(5-conjunto, matching)` tem 8 rotulacoes na soma ordenada, logo `C_01ef=ordered_sum/(64*8)`. Pela reducao afim e pelo sublema ja provado, `C_01ef=p(p-1)T5/512`.
* **Status:** Funcionou; classe vertical `01ef` fechada em R3 dentro das convencoes do lab.
* **Motivo:** A prova combinatoria explica todos os fatores (`1/64`, `8`, `p(p-1)`) e a auditoria confere a cadeia completa.
* **Red Team:** Risco de fator incorreto baixo: soma ordenada direta bateu nos primos pequenos e a contagem por padroes bateu ate `p=89`. Escopo restrito a `p == 1 mod 4`, onde `chi(-1)=1`.
* **Limitacao:** A prova nao resolve as classes residuais e nao faz busca de precedencia historica para essa decomposicao por suporte.
* **Deve repetir?** Nao para `01ef`, salvo mudanca de convencao de coeficientes ou de orientacao.
* **Proximo passo:** Buscar prova por soma de caracteres para os cancelamentos residuais Paley `00b7+03ff=0` e `00bb+00ff=0`.
* **Transferencia possivel:** O controle de fatores por rotulacoes deve ser obrigatorio para qualquer classe vertical futura em `c_6/W_3`.

---

## [25 Jul 2026] - Diagnostico dos pares residuais por monomios

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1.
* **Hipotese:** Os pares residuais poderiam cancelar por monomios de caracteres individualmente nulos ou por uma combinacao pequena identificavel.
* **Predicao:** Decompor `00b7+03ff` e `00bb+00ff` nos monomios combinados deve revelar se o cancelamento e termo a termo, por suporte simples, ou apenas por uma combinacao linear maior.
* **Implementacao/Teste:** Criada analise `validacoes/analise_monomios_pares_residuais.py`, usando contagens por padroes de arestas para evitar enumerar cada monomio em cada 5-conjunto. Testados primos `13,17,29,37,41,53`.
* **Arquivos:** `teorias/analise_pares_residuais_character_sums_v1_beta.md`; `validacoes/analise_monomios_pares_residuais.py`; `resultados/analise_monomios_pares_residuais.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU_COMO_COMBINACAO`. O par `00b7+03ff` reduziu a 6 monomios: 5 de grau 6 com coeficiente `-1/256` e o monomio completo de grau 10 com coeficiente `5/256`. O par `00bb+00ff` reduziu a 90 monomios: 60 de grau 6 e 30 de grau 8. Nenhum monomio individual zerou em todos os primos testados.
* **Status:** Promissor como diagnostico; nao prova os cancelamentos.
* **Motivo:** A rota "cancelamento termo a termo" foi refutada. O primeiro par residual ficou pequeno o bastante para um ataque formal separado.
* **Red Team:** Anti-invariancia por complemento tambem foi testada rapidamente e falhou; logo a auto-complementaridade simples de Paley nao explica o cancelamento.
* **Limitacao:** A analise foi feita ate `p=53` por custo, enquanto a validacao agregada dos pares ja cobre ate `p=89`. A conclusao e estrutural sobre os monomios da funcao, nao sobre uma nova escala de primos.
* **Deve repetir?** Sim apenas para o par grande quando houver uma proposta de agrupamento melhor; nao repetir termo a termo.
* **Proximo passo:** Provar/auditar o par pequeno como identidade `5*S_K5 = S_K4_total` na normalizacao correta.
* **Transferencia possivel:** Em `c_6/W_3`, se um residual grande aparecer, primeiro reduzir por monomios combinados e atacar o menor par antes da combinacao maior.

---

## [25 Jul 2026] - Par residual pequeno reduzido a identidade S4/S5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta.
* **Hipotese:** O cancelamento do par `00b7+03ff` equivale a identidade global `(p-4)S4_all=5S5_all`, onde `S4_all` e `S5_all` sao somas dos produtos completos de caracteres em 4 e 5 vertices.
* **Predicao:** A soma direta do par pequeno sobre 5-conjuntos deve ser zero exatamente quando `(p-4)S4_all-5S5_all=0`.
* **Implementacao/Teste:** Criada auditoria `validacoes/auditoria_par_residual_pequeno_s4_s5.py`, otimizada com tabela de caracteres e produtos incrementais para 4- e 5-subconjuntos.
* **Arquivos:** `teorias/par_residual_pequeno_s4_s5_v1_beta.md`; `validacoes/auditoria_par_residual_pequeno_s4_s5.py`; `resultados/auditoria_par_residual_pequeno_s4_s5.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` para `p=13,17,29,37,41,53,61,73,89`. Em todos os casos, `pair_sum=0` e `(p-4)S4_all-5S5_all=0`.
* **Status:** Promissor R2 beta; normalizacao do alvo fechada, prova da identidade global ainda pendente.
* **Motivo:** A soma dos cinco monomios `K4` dentro de todos os 5-conjuntos conta cada 4-conjunto exatamente `p-4` vezes; o par pequeno e `(1/256)(5S5_all-(p-4)S4_all)`.
* **Red Team:** A primeira implementacao direta estourou tempo; foi substituida por versao incremental. O resultado ainda e computacional, nao uma prova.
* **Limitacao:** Falta demonstrar `(p-4)S4_all=5S5_all` por discriminantes, soma quartica ou Jacobi/ciclotomia. A escala ficou em `p<=89` por custo.
* **Deve repetir?** Sim, apenas se for necessario ampliar escala ou validar uma prova simbolica.
* **Proximo passo:** Provar a identidade `S4/S5`, preferencialmente por soma de discriminantes de polinomios split squarefree ou por dupla contagem com a soma quartica `sum_z chi(prod_{a in A}(z-a))`.
* **Transferencia possivel:** O formato `S_{n+1}` versus `(p-n)S_n` pode reaparecer em residuais de ordem maior.

---

## [25 Jul 2026] - Reducao afim da identidade S4/S5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta.
* **Hipotese:** A identidade `(p-4)S4_all=5S5_all` deve ser equivalente, por normalizacao afim de dois vertices, a uma identidade menor `R5=(p-4)R4`.
* **Predicao:** As somas afins `R4` e `R5`, obtidas fixando dois vertices em `0` e `1`, devem satisfazer `R5-(p-4)R4=0` para os primos testados.
* **Implementacao/Teste:** Criada validacao `validacoes/validacao_reducao_afim_s4_s5.py`, que calcula diretamente `R4` em duas variaveis e `R5` em tres variaveis, sem recomputar `S4/S5`.
* **Arquivos:** `teorias/reducao_afim_s4_s5_v1_beta.md`; `validacoes/validacao_reducao_afim_s4_s5.py`; `resultados/validacao_reducao_afim_s4_s5.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` para primos `p == 1 mod 4` de `13` a `149`. Em todos os casos, `R5=(p-4)R4`.
* **Status:** Promissor R2 beta; prova formal ainda pendente.
* **Motivo:** A reducao remove fatores combinatorios grandes e transforma o problema em uma identidade de Vandermonde normalizada, mais adequada para prova por soma quartica/Selberg finita.
* **Red Team:** A primeira versao que recomputava `S4/S5` diretamente estourou tempo; a versao final testa apenas a identidade afim. A normalizacao por subconjuntos ja estava coberta pela auditoria anterior.
* **Limitacao:** Ainda falta provar `R5=(p-4)R4`; a validacao nao substitui demonstracao.
* **Deve repetir?** Sim apenas junto com uma prova simbolica ou busca de contraexemplo fora de `p == 1 mod 4`.
* **Proximo passo:** Provar `R5=(p-4)R4`, possivelmente avaliando a soma interna em `w` como traco quartico e usando simetrias em `(u,v)`.
* **Transferencia possivel:** A normalizacao afim deve ser aplicada ao par residual grande antes de qualquer tentativa de prova.

---

## [25 Jul 2026] - Red team de provas locais para R5=(p-4)R4

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1.
* **Hipotese:** A identidade afim `R5=(p-4)R4` poderia seguir de uma prova local simples em `(u,v)`: `Q(u,v)` constante, cancelamento por orbitas anharmonicas, ou uma involucao racional elementar preservando `Q` e trocando o sinal de `K4`.
* **Predicao:** Se uma dessas rotas locais fosse suficiente, a validacao deveria observar `Q(u,v)` constante, somas orbitais nulas, ou cobertura total dos pares por candidatos racionais com sinal oposto.
* **Implementacao/Teste:** Criado red team `red_team/prova_local_r5_r4_red_team.md` e validacao `validacoes/red_team_prova_local_r5_r4.py`, executada para `p=13,17,29`.
* **Arquivos:** `red_team/prova_local_r5_r4_red_team.md`; `validacoes/red_team_prova_local_r5_r4.py`; `resultados/red_team_prova_local_r5_r4.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU_COMO_RED_TEAM_NEGATIVO`. Em `p=13`, por exemplo, `Q` assume `{-7,-3,1,5}`; as orbitas anharmonicas testadas tiveram somas nao nulas; a busca por involucoes racionais simples deixou falhas locais.
* **Status:** Pivotar da rota local simples para prova global.
* **Motivo:** A evidencia enfraquece tres explicacoes locais naturais e preserva como alvo mais plausivel uma identidade global de Vandermonde/Selberg finita ou discriminantes de polinomios split.
* **Red Team:** O proprio teste e negativo: ele nao prova `R5=(p-4)R4`, apenas elimina rotas simples de demonstracao local.
* **Limitacao:** A busca de involucoes nao e exaustiva; uma transformacao racional mais sofisticada ainda pode existir.
* **Deve repetir?** Nao para os mecanismos locais ja testados; repetir apenas se houver uma candidata explicita nova.
* **Proximo passo:** Provar `R5=(p-4)R4` por identidade global de discriminantes/Vandermonde ou Selberg finita.
* **Transferencia possivel:** Antes de atacar o par residual grande `00bb+00ff`, aplicar a mesma triagem: reduzir afimmente, testar rotas locais simples, e so entao procurar uma prova global.

---

## [25 Jul 2026] - Defeito de R5=(p-4)R4 por razao cruzada

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta.
* **Hipotese:** Embora o defeito `D(u,v)=K4(u,v)(Q(u,v)-(p-4))` nao zere ponto a ponto, ele pode zerar quando agregado por classes anharmonicas da razao cruzada do 4-conjunto `{0,1,u,v}`.
* **Predicao:** Para cada classe anharmonica `O`, a soma `sum_{classe(u,v)=O} D(u,v)` deve ser zero.
* **Implementacao/Teste:** Criada validacao `validacoes/analise_defeito_r5_r4_por_razao_cruzada.py`, agrupando pares ordenados `(u,v)` pela orbita anharmonica gerada por `lambda`, `1-lambda`, `1/lambda`, `1-1/lambda`, `1/(1-lambda)`, `lambda/(lambda-1)`.
* **Arquivos:** `teorias/defeito_r5_r4_razao_cruzada_v1_beta.md`; `validacoes/analise_defeito_r5_r4_por_razao_cruzada.py`; `resultados/analise_defeito_r5_r4_por_razao_cruzada.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU_COMO_ESTRUTURA_LOCALIZADA` para primos `p == 1 mod 4` de `13` a `149`. Em todos os casos, `defeito_global=0` e `classes_com_defeito_nao_zero=0`.
* **Status:** Promissor. O alvo de prova foi refinado de uma identidade global cega para uma identidade por classe anharmonica.
* **Motivo:** O red team anterior refutou constancia de `Q` e cancelamento local simples; esta validacao mostra um cancelamento intermediario mais estruturado.
* **Red Team:** A igualdade ainda nao e prova formal. A classificacao por razao cruzada deve ser derivada explicitamente para evitar artefato de agrupamento.
* **Limitacao:** A validacao e finita e cobre apenas `p == 1 mod 4`; nao resolve ainda a prova simbolica nem a precedencia historica.
* **Deve repetir?** Sim, se a formula por representante `lambda` for derivada; nao repetir apenas como varredura numerica sem nova predicao.
* **Proximo passo:** Derivar `D_O` para um representante `lambda` e provar cancelamento sobre as seis transformacoes anharmonicas.
* **Transferencia possivel:** Usar classes de razao cruzada como compressao inicial para o par residual grande `00bb+00ff`, antes de tentar uma Selberg finita de dimensao maior.

---

## [25 Jul 2026] - Parametrizacao por lambda do defeito de R5=(p-4)R4

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta.
* **Hipotese:** A identidade por classe anharmonica pode ser refinada para uma identidade com `lambda` fixo usando a parametrizacao `v_lambda(u)=u/(lambda+(1-lambda)u)`.
* **Predicao:** Para cada `lambda != 0,1`, a soma `sum_u K4(u,v_lambda(u))*(Q(u,v_lambda(u))-(p-4))` deve zerar, e a uniao das lambdas anharmonicas deve cobrir exatamente a classe de razao cruzada.
* **Implementacao/Teste:** Criada validacao `validacoes/parametrizacao_classe_razao_cruzada_r5_r4.py`, resolvendo `lambda=u(1-v)/(v(1-u))` para `v` e verificando cobertura por classe.
* **Arquivos:** `teorias/parametrizacao_classe_razao_cruzada_r5_r4_v1_beta.md`; `validacoes/parametrizacao_classe_razao_cruzada_r5_r4.py`; `resultados/parametrizacao_classe_razao_cruzada_r5_r4.txt`; `teorias/defeito_r5_r4_razao_cruzada_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` para primos `p == 1 mod 4` de `13` a `149`. Cada soma com `lambda` fixo zera; a orbita anharmonica apenas organiza a cobertura da classe.
* **Status:** Promissor. O alvo formal foi reduzido a uma identidade univariada em `lambda`.
* **Motivo:** A substituicao simplifica o peso para `K4(u,v_lambda(u))=chi(lambda(1-lambda)u(u-1)/A_lambda(u))`, com `A_lambda(u)=lambda+(1-lambda)u`.
* **Red Team:** A soma nao zera ponto a ponto em `u`, nem por 4-conjunto individual. A prova ainda precisa controlar a soma dupla em `u,w`.
* **Limitacao:** Validacao finita; escopo `p == 1 mod 4`; sem prova simbolica e sem precedencia historica especifica para essa identidade.
* **Deve repetir?** Sim apenas apos derivar uma transformacao da soma dupla ou um candidato de prova.
* **Proximo passo:** Trocar a ordem das somas `u,w` na identidade com `lambda` fixo e procurar reducao para soma de Jacobi/quadratica conhecida.
* **Transferencia possivel:** A parametrizacao por razao cruzada deve ser tentada no par residual grande antes de qualquer expansao bruta de grau 8.

---

## [25 Jul 2026] - Reducao quartica da soma com lambda fixo

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta.
* **Hipotese:** Ao trocar a ordem das somas `u,w` na identidade com `lambda` fixo, o denominador `A_lambda(u)` deve aparecer ao quadrado e desaparecer sob `chi`, reduzindo o problema a uma soma quartica em `u`.
* **Predicao:** A soma direta `S1(lambda)=sum_u K_lambda(u)Q(u,v_lambda(u))` deve coincidir exatamente com `S1_quartic(lambda)`, e satisfazer `S1_quartic(lambda)=(p-4)S0(lambda)`.
* **Implementacao/Teste:** Criada validacao `validacoes/reducao_soma_dupla_lambda_quartica.py`, conferindo a formula de `K_lambda`, o kernel por `w` e a identidade final para todos `lambda != 0,1`.
* **Arquivos:** `teorias/reducao_soma_dupla_lambda_quartica_v1_beta.md`; `validacoes/reducao_soma_dupla_lambda_quartica.py`; `resultados/reducao_soma_dupla_lambda_quartica.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` para todos `lambda != 0,1` e primos `p == 1 mod 4` de `13` a `113`. O kernel validado e `chi(lambda(1-lambda)w(w-1)u(u-1)(w-u)(wA(u)-u))`, excluindo `A(u)=0`.
* **Status:** Promissor. O alvo foi reduzido a avaliar uma familia de somas quarticas.
* **Motivo:** A reducao remove a composicao racional `v=u/A(u)` e deixa um polinomio quartico explicito em `u`, mais compativel com Jacobi/Legendre/Selberg.
* **Red Team:** Incluir o ponto `A(u)=0` muda a soma; a exclusao e estrutural. A validacao ainda nao avalia a soma quartica em forma fechada.
* **Limitacao:** Escala menor (`p<=113`) por custo de cobrir todos os `lambda` e todos os pares `(u,w)`; continua sem prova simbolica.
* **Deve repetir?** Sim, se surgir uma formula fechada para o kernel quartico ou uma transformacao racional candidata.
* **Proximo passo:** Avaliar `sum_u chi(u(u-1)(w-u)(wA(u)-u))` para `w` fixo e procurar parametrizacao como curva Legendre ou soma de Jacobi.
* **Transferencia possivel:** A tecnica de limpar denominadores quadrados deve ser aplicada ao par residual grande quando ele for parametrizado por invariantes projetivos.

---

## [25 Jul 2026] - Kernel quartico como soma de Legendre

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta.
* **Hipotese:** Para `w` fixo, o kernel quartico em `u` deve ser uma soma de Legendre com quatro raizes lineares, mais a exclusao explicita do ponto `A(u)=0`.
* **Predicao:** Escrevendo `wA(u)-u=beta*u+delta`, a raiz movel `r=-delta/beta` deve reproduzir exatamente o kernel quando `beta != 0`, enquanto `beta=0` deve ser um caso cubico separado.
* **Implementacao/Teste:** Criada validacao `validacoes/analise_kernel_quartico_legendre.py`, checando todos `lambda != 0,1` e todos `w` para primos `p == 1 mod 4` ate `113`.
* **Arquivos:** `teorias/kernel_quartico_legendre_v1_beta.md`; `validacoes/analise_kernel_quartico_legendre.py`; `resultados/analise_kernel_quartico_legendre.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Para `beta=w(1-lambda)-1 != 0`, a quarta raiz e `r=-w*lambda/(w(1-lambda)-1)`. O termo excluido simplifica para `chi(w(1-lambda)+lambda)`. O caso cubico ocorre em `w=1/(1-lambda)`.
* **Status:** Promissor. O kernel foi identificado como familia Legendre/quartica com correcao linear conhecida.
* **Motivo:** A prova restante agora pode ser atacada por razao cruzada das quatro raizes `{0,1,w,r}`, em vez de manipular diretamente a composicao racional original.
* **Red Team:** O termo excluido e frequentemente nao nulo; ignorar essa correcao invalida a identidade. O caso cubico tambem precisa de tratamento separado.
* **Limitacao:** Ainda nao ha avaliacao fechada dos tracos Legendre nem soma em `w`; segue como R2 beta.
* **Deve repetir?** Sim, quando houver uma formula para o parametro Legendre em termos de `lambda,w`.
* **Proximo passo:** Mapear `{0,1,w,r}` para parametro de Legendre por razao cruzada e somar os tracos em `w`, incluindo a correcao `chi(w(1-lambda)+lambda)`.
* **Transferencia possivel:** A separacao "quartica completa + termo excluido + caso cubico" deve ser usada como checklist em futuras reducoes racionais.

---

## [25 Jul 2026] - Parametro Legendre do kernel quartico

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta.
* **Hipotese:** A quartica completa com raizes `{0,1,w,r}` pode ser transformada por Mobius em um traco Legendre, com parametro obtido pela razao cruzada.
* **Predicao:** A soma `sum_u chi(beta*u(u-1)(w-u)(u-r))` deve coincidir com `chi(beta*(w-r))*(L_p(t)-ponto_omitido)`, onde `t=r(1-w)/(r-w)`.
* **Implementacao/Teste:** Criada validacao `validacoes/parametro_legendre_kernel_quartico.py`. A primeira tentativa com fator `chi(beta*w*(w-1)*(w-r))` falhou; o fator correto remove `w(w-1)` por quadrados e inclui o ponto omitido `y0=1-w`.
* **Arquivos:** `teorias/parametro_legendre_kernel_quartico_v1_beta.md`; `validacoes/parametro_legendre_kernel_quartico.py`; `resultados/parametro_legendre_kernel_quartico.txt`; `teorias/kernel_quartico_legendre_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` para todos os casos nao degenerados com `lambda != 0,1`, `w notin {0,1}`, `beta != 0`, em primos `p == 1 mod 4` ate `113`. O parametro simplifica para `t=lambda/(lambda-1)`.
* **Status:** Promissor. A soma quartica foi reduzida a tracos Legendre com parametro anharmonico fixo e correcao de ponto omitido.
* **Motivo:** A dependencia em `w` saiu do parametro Legendre e ficou nos fatores/correcoes; isso torna a soma em `w` plausivelmente atacavel por somas quadraticas.
* **Red Team:** A formula sem ponto omitido e a formula com fator extra `w(w-1)` foram refutadas computacionalmente antes da versao correta passar.
* **Limitacao:** Ainda falta somar em `w`, incluir `w=0,1` e tratar o caso cubico `w=1/(1-lambda)`.
* **Deve repetir?** Sim apenas junto com a soma em `w` ou uma derivacao formal da transformacao de Mobius.
* **Proximo passo:** Somar a expressao reduzida em `w`, incluindo ponto omitido e caso cubico, e comparar com `(p-4)S0(lambda)`.
* **Transferencia possivel:** Em novas identidades racionais, sempre validar fator de Mobius e ponto omitido separadamente antes de interpretar como traco Legendre.

---

## [25 Jul 2026] - Soma em w dos tracos Legendre com lambda fixo

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta.
* **Hipotese:** A soma em `w` da expressao Legendre reduzida deve fechar `S1_quartic(lambda)=(p-4)S0(lambda)`.
* **Predicao:** Devem valer as igualdades auxiliares `S0=chi(lambda)L(t)`, soma dos pontos omitidos `=L(t)`, e a soma direta total deve bater com `(p-4)S0(lambda)`.
* **Implementacao/Teste:** Criada validacao `validacoes/soma_w_legendre_lambda.py`, testando todos `lambda != 0,1` para primos `p == 1 mod 4` ate `149`.
* **Arquivos:** `teorias/soma_w_legendre_lambda_v1_beta.md`; `validacoes/soma_w_legendre_lambda.py`; `resultados/soma_w_legendre_lambda.txt`; `teorias/parametro_legendre_kernel_quartico_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A hipotese intermediaria de que o caso cubico zerava foi refutada: o cubico e geralmente nao nulo, mas cancela exatamente a correcao dos pontos excluidos `A(u)=0` nos valores nao degenerados de `w`.
* **Status:** Promissor. A prova de `S1_quartic(lambda)=(p-4)S0(lambda)` agora esta reduzida a quatro lemas formais.
* **Motivo:** A parte Legendre principal ja da `(p-4)S0`; a unica obstrucao restante e removida pelo cancelamento `C_excl=C_cub`.
* **Red Team:** O teste registrou a falha da versao "cubico=0" antes da correcao. Isso evita promover uma prova com lacuna nos casos degenerados.
* **Limitacao:** Ainda nao e prova formal; falta escrever os lemas e auditar linha a linha.
* **Deve repetir?** Sim apos redigir a prova `v1`, para auditar cada lema contra a validacao.
* **Proximo passo:** Formalizar a prova `v1` de `S1_quartic(lambda)=(p-4)S0(lambda)` e encadear ate `R5=(p-4)R4`.
* **Transferencia possivel:** A metodologia de separar parte principal, pontos omitidos e degenerados deve ser aplicada ao par residual grande antes de qualquer tentativa de prova por Selberg global.

---

## [25 Jul 2026] - Prova candidata de R5=(p-4)R4 via Legendre

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta.
* **Hipotese:** As reducoes computacionais ja obtidas podem ser encadeadas em uma prova formal candidata de `R5=(p-4)R4`.
* **Predicao:** A prova deve decompor a identidade em lemas verificaveis: parametrizacao por `lambda`, reducao de `S0`, troca de ordem para kernel quartico, reducao Legendre, soma dos omitidos e cancelamento `C_excl=C_cub`.
* **Implementacao/Teste:** Criada a nota `teorias/prova_r5_r4_via_legendre_lambda_v1_beta.md`, com os lemas encadeados ate o par residual pequeno `00b7+03ff`.
* **Arquivos:** `teorias/prova_r5_r4_via_legendre_lambda_v1_beta.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** Prova candidata redigida. Ela explica por que `S1_quartic(lambda)=(p-4)S0(lambda)` e como isso implica `R5=(p-4)R4`, `(p-4)S4_all=5S5_all` e o cancelamento do par residual pequeno.
* **Status:** Promissor, mas nao promovido. Pendente red team formal linha a linha.
* **Motivo:** A prova usa pontos excluidos, transformacoes de Mobius e sinais dependentes de `p == 1 mod 4`; esses sao exatamente os locais de maior risco.
* **Red Team:** Pendente. O documento ja lista pontos a auditar: bijetividade da parametrizacao, denominadores, fatores de Mobius, sinais `chi(-1)=1` e normalizacoes finais.
* **Limitacao:** Ainda nao e R3; uma prova candidata sem red team pode conter erro de fator, escopo ou ponto especial.
* **Deve repetir?** Sim, executar red team linha a linha antes de criar versao consolidada.
* **Proximo passo:** Red-teamar `teorias/prova_r5_r4_via_legendre_lambda_v1_beta.md` e, se passar, criar prova consolidada `v1`.
* **Transferencia possivel:** A arquitetura da prova candidata fornece template para atacar o par residual grande via invariantes projetivos.

---

## [25 Jul 2026] - Red team da prova R5=(p-4)R4 via Legendre

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta forte.
* **Hipotese:** A prova candidata `teorias/prova_r5_r4_via_legendre_lambda_v1_beta.md` nao deve conter erro de dominio, fator de Mobius, sinal ou normalizacao nos lemas principais.
* **Predicao:** Uma auditoria independente deve encontrar zero falhas em bijecao `lambda/u`, peso `K_lambda`, reducao Legendre, ponto omitido, cancelamento cubico/excluidos e normalizacao `S4/S5`.
* **Implementacao/Teste:** Criados `validacoes/red_team_prova_r5_r4_legendre.py` e `red_team/prova_r5_r4_legendre_red_team.md`.
* **Arquivos:** `red_team/prova_r5_r4_legendre_red_team.md`; `validacoes/red_team_prova_r5_r4_legendre.py`; `resultados/red_team_prova_r5_r4_legendre.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU_COMO_RED_TEAM`. Nenhuma falha encontrada para `p=13,17,29,37,41,53` nos lemas locais; auditoria direta `S4/S5` coberta ate `p=37` neste red team.
* **Status:** Prova candidata sobreviveu ao red team computacional; ainda pendente prova consolidada `v1` e auditoria final unica antes de R3.
* **Motivo:** O teste cobre exatamente os pontos historicamente perigosos desta prova: pontos excluidos, fator de Mobius, caso cubico e sinais com `chi(-1)=1`.
* **Red Team:** Passou computacionalmente, mas a nota declara que a auditoria nao substitui revisao formal humana.
* **Limitacao:** Escopo computacional menor que algumas validacoes anteriores; a normalizacao final ainda deve ser auditada em um script de fechamento unico.
* **Deve repetir?** Sim, apos criar a prova consolidada `v1`.
* **Proximo passo:** Criar `teorias/prova_r5_r4_via_legendre_lambda_v1.md` e uma auditoria final `R5/R4 -> S5/S4 -> par residual`.
* **Transferencia possivel:** O red team virou checklist reutilizavel para provas com transformacoes de Mobius e pontos omitidos.

---

## [25 Jul 2026] - Fechamento R3 de R5=(p-4)R4 e par residual pequeno

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3.
* **Hipotese:** A prova consolidada via Legendre, combinada com auditoria final, fecha `R5=(p-4)R4` e o par residual pequeno `00b7+03ff=0`.
* **Predicao:** A auditoria unica deve verificar `R5=(p-4)R4`, `24S4=p(p-1)R4`, `120S5=p(p-1)R5`, `(p-4)S4=5S5` e `pair_sum=0`.
* **Implementacao/Teste:** Criada prova consolidada `teorias/prova_r5_r4_via_legendre_lambda_v1.md` e auditoria `validacoes/auditoria_fechamento_r5_r4_par_residual.py`.
* **Arquivos:** `teorias/prova_r5_r4_via_legendre_lambda_v1.md`; `validacoes/auditoria_fechamento_r5_r4_par_residual.py`; `resultados/auditoria_fechamento_r5_r4_par_residual.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A auditoria direta confirmou o fechamento para `p=13,17,29,37,41,53`. A prova formal cobre `p == 1 mod 4`.
* **Status:** Funcionou. Resultado promovido a R3 no escopo `p == 1 mod 4`.
* **Motivo:** Ha prova formal consolidada, red team computacional sem falhas e auditoria final encadeando normalizacoes e par residual.
* **Red Team:** Ja executado em `red_team/prova_r5_r4_legendre_red_team.md`; nenhuma falha computacional encontrada. A auditoria final confirmou a cadeia completa em escala direta limitada por custo.
* **Limitacao:** O resultado nao cobre `p == 3 mod 4`; sinais que usam `chi(-1)=1` sao essenciais. O par residual grande `00bb+00ff` segue aberto.
* **Deve repetir?** Nao para o par pequeno, salvo revisao de normalizacao ou tentativa de generalizar para `p == 3 mod 4`.
* **Proximo passo:** Atacar o par residual grande `00bb+00ff`, primeiro testando se admite parametrizacao projetiva/Legendre semelhante.
* **Transferencia possivel:** O caminho `razao cruzada -> Mobius -> Legendre -> degenerado/excluido` deve ser o primeiro template para residuais maiores.

---

## [25 Jul 2026] - Compressao do par residual grande por brooms e wedges

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1.
* **Hipotese:** O par residual grande `00bb+00ff`, com 60 monomios de grau 6 e 30 de grau 8, pode ter uma descricao simetrica pequena em termos de subestruturas do `K5` rotulado.
* **Predicao:** Os 60 termos de grau 6 devem ser complementos de arvores de 4 arestas com graus `(1,1,1,2,3)` e os 30 termos de grau 8 devem ser complementos de wedges de 2 arestas adjacentes.
* **Implementacao/Teste:** Criada validacao `validacoes/estrutura_par_residual_grande_wedges_arvores.py`, gerando brooms e wedges diretamente e somando a forma compacta `K5*(sum_brooms - 2*sum_wedges)`.
* **Arquivos:** `teorias/estrutura_par_residual_grande_wedges_arvores_v1_beta.md`; `validacoes/estrutura_par_residual_grande_wedges_arvores.py`; `resultados/estrutura_par_residual_grande_wedges_arvores.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU_COMO_COMPRESSAO`. Foram encontrados `60` brooms e `30` wedges; a soma compacta zerou para `p=13,17,29,37`.
* **Status:** Promissor como compressao estrutural; nao e prova do par grande.
* **Motivo:** A forma compacta reduz a busca de prova de 90 monomios soltos para duas familias combinatorias naturais.
* **Red Team:** A escala direta foi limitada por custo; a validacao anterior dos monomios cobria o cancelamento ate `p=53`, mas esta compressao foi testada diretamente ate `p=37`.
* **Limitacao:** Ainda falta parametrizacao projetiva/Legendre ou derivacao por somas de caracteres; nao promover.
* **Deve repetir?** Sim apos normalizacao afim/projetiva, para conferir que a forma compacta preserva fatores.
* **Proximo passo:** Fixar dois vertices em `0,1` e reescrever `K5*(sum_brooms - 2*sum_wedges)` em coordenadas afins dos tres vertices restantes.
* **Transferencia possivel:** A distincao entre complementos de arvores e complementos de wedges pode sugerir uma identidade de derivada/degeneracao de discriminante, similar ao papel do caso cubico no par pequeno.

---

## [25 Jul 2026] - Normalizacao afim do par residual grande compacto

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 beta.
* **Hipotese:** A forma compacta `K5*(sum_brooms - 2*sum_wedges)` do par residual grande preserva a simetria afim e pode ser normalizada fixando dois vertices em `0,1`.
* **Predicao:** A soma nao ordenada `S` e a soma afim ordenada `R` devem satisfazer exatamente `120*S = p(p-1)R`; se o cancelamento observado do par grande persistir, ambas devem zerar nas escalas testadas.
* **Implementacao/Teste:** Executada `validacoes/normalizacao_afim_par_grande_compacto.py`, que compara a soma sobre 5-subconjuntos com a soma sobre triplas ordenadas `(x,y,z)` distintas fora de `{0,1}`.
* **Arquivos:** `teorias/normalizacao_afim_par_grande_compacto_v1_beta.md`; `validacoes/normalizacao_afim_par_grande_compacto.py`; `resultados/normalizacao_afim_par_grande_compacto.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` para `p=13,17,29,37`: `rel=0`, `S=0` e `R=0` em todos os casos.
* **Status:** Promissor como etapa de normalizacao; nao promove o par grande.
* **Motivo:** O teste fecha o fator afim e confirma que o cancelamento sobrevive ao gauge `0,1`, mas ainda nao reduz a soma em `x,y,z`.
* **Red Team:** Risco principal de erro de fator foi coberto pela igualdade `120*S=p(p-1)R`. Continua aberto o risco de cancelamento global sem parametrizacao Legendre.
* **Limitacao:** Escala pequena por custo; nenhuma prova formal e nenhuma reducao projetiva ainda.
* **Deve repetir?** Sim apos expandir/agrupar a soma afim, para conferir que a parametrizacao preserva o mesmo fator.
* **Proximo passo:** Expandir `F(0,1,x,y,z)` por padroes de caracteres e procurar variaveis projetivas que separem a soma.
* **Transferencia possivel:** O mesmo protocolo de normalizacao deve ser usado antes de qualquer tentativa de Selberg global para `c_6/W_3`.

---

## [25 Jul 2026] - Expansao afim do par residual grande compacto

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 beta.
* **Hipotese:** Depois de fixar dois vertices em `0,1`, a forma compacta `K5*(sum_brooms - 2*sum_wedges)` pode ser reescrita exatamente como soma de caracteres dos fatores `x,y,z,1-x,1-y,1-z,x-y,x-z,y-z`.
* **Predicao:** A expansao por suportes deve ter `60` termos de coeficiente `+1`, `30` de coeficiente `-2`, concordar ponto a ponto com a avaliacao direta e preservar a soma afim nula nas escalas pequenas.
* **Implementacao/Teste:** Criada `validacoes/expansao_afim_par_grande_compacto.py`, que construiu a expansao por diferenca simetrica de arestas e comparou contra `compact_value((0,1,x,y,z),p)` em todas as triplas ordenadas testadas.
* **Arquivos:** `teorias/expansao_afim_par_grande_compacto_v1_beta.md`; `validacoes/expansao_afim_par_grande_compacto.py`; `resultados/expansao_afim_par_grande_compacto.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A expansao tem `90` suportes nao nulos, `21` classes sob `S_3`, graus `{5:36, 6:24, 7:24, 8:6}` e coeficientes `{1:60, -2:30}`. Para `p=13,17,29,37`, houve `match=True` ponto a ponto e `affine_sum=0`.
* **Status:** Promissor como reducao estrutural; nao promove o par grande.
* **Motivo:** A etapa transforma a expressao compacta em objeto afim auditado, reduzindo a busca de prova a 21 classes simetricas.
* **Red Team:** O risco de sinal/fator foi mitigado pela comparacao ponto a ponto com a forma compacta direta. Ainda nao ha red team de parametrizacao projetiva.
* **Limitacao:** Escala pequena por custo e nenhuma reducao univariada ainda. As 21 classes podem cancelar globalmente sem mecanismo Legendre simples.
* **Deve repetir?** Sim apos qualquer mudanca de variaveis projetiva, para conferir preservacao de dominio, bordas e sinais.
* **Proximo passo:** Reparametrizar as 21 classes por invariantes projetivos, testando `u=y/x`, `v=z/x` e razoes cruzadas derivadas de `(0,1,x,y,z)`.
* **Transferencia possivel:** A tecnica de "fixar dois vertices -> expandir suportes afins -> agrupar por `S_3`" deve ser reutilizada antes de atacar residuais de `c_6/W_3`.

---

## [25 Jul 2026] - Parametrizacao uv do par residual grande compacto

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 beta.
* **Hipotese:** A mudanca `u=y/x`, `v=z/x` separa a expansao afim do par grande em uma parte externa de `u,v,1-u,1-v,u-v` e uma soma interna em `x` com poucos nucleos.
* **Predicao:** A soma em coordenadas `u,v,x` deve coincidir exatamente com a soma afim direta, zerar nas escalas pequenas e revelar se as fibras `(u,v)` cancelam individualmente.
* **Implementacao/Teste:** Criada `validacoes/parametrizacao_uv_par_grande_compacto.py`, transformando os 90 suportes afins e comparando `uv_sum` com a soma direta.
* **Arquivos:** `teorias/parametrizacao_uv_par_grande_compacto_v1_beta.md`; `validacoes/parametrizacao_uv_par_grande_compacto.py`; `resultados/parametrizacao_uv_par_grande_compacto.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A parametrizacao manteve `90` termos, mas reduziu a parte interna a `15` nucleos em `x`. Para `p=13,17,29,37`, `uv_sum=direct=0`.
* **Status:** Promissor como decomposicao; negativo para prova por fibras simples.
* **Motivo:** As fibras `(u,v)` nao zeram individualmente: para `p=37`, `1046` fibras foram nao nulas e `max_abs_fiber=288`.
* **Red Team:** O dominio proibido `x in {0,1,1/u,1/v}` foi tratado explicitamente e a igualdade com a soma afim direta passou em todos os primos testados.
* **Anomalia Detectada:** A separacao em 15 nucleos e limpa, mas o cancelamento e global. Isso refuta a estrategia mais simples de provar fibra a fibra em `(u,v)`.
* **Limitacao:** Escala pequena por custo; ainda sem agrupamento por razao cruzada ou acao projetiva completa.
* **Deve repetir?** Sim apos definir a acao de `S_3`/anharmonica sobre `(u,v)`.
* **Proximo passo:** Agrupar os valores das fibras por orbitas projetivas de `(u,v)` e testar se esses blocos zeram localmente.
* **Transferencia possivel:** Para `c_6/W_3`, evitar assumir cancelamento por fibra simples apos normalizacao; medir primeiro as orbitas residuais.

---

## [25 Jul 2026] - Red team das orbitas S3 em uv para o par grande

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 red team.
* **Hipotese:** As fibras `(u,v)` da parametrizacao do par grande poderiam cancelar localmente quando agrupadas pelas orbitas `S_3` induzidas pela permutacao dos vertices moveis `(x,y,z)`.
* **Predicao:** Se a estrategia local fosse correta, cada orbita `S_3` teria soma zero.
* **Implementacao/Teste:** Criada `validacoes/orbitas_s3_uv_par_grande.py`, usando as seis transformacoes `(u,v)`, `(v,u)`, `(1/u,v/u)`, `(v/u,1/u)`, `(u/v,1/v)`, `(1/v,u/v)`.
* **Arquivos:** `teorias/orbitas_s3_uv_par_grande_v1_beta.md`; `red_team/orbitas_s3_uv_par_grande_red_team.md`; `validacoes/orbitas_s3_uv_par_grande.py`; `resultados/orbitas_s3_uv_par_grande.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `REFUTOU_ESTRATEGIA_LOCAL_S3`. A soma total zera, mas orbitas `S_3` nao zeram localmente: em `p=37`, `175` de `199` orbitas foram nao nulas, com `max_abs_orbit=1728`.
* **Status:** Pivotar. Nao insistir em prova por fibra `(u,v)` + orbita `S_3`.
* **Motivo:** A maioria das orbitas `S_3` tem soma nao nula nos quatro primos testados; isso e contraevidencia direta para a estrategia local.
* **Red Team:** Conclusao negativa robusta em escala pequena. O teste recompõe a soma global zero, entao a falha nao vem de perder massa entre orbitas.
* **Limitacao:** Nao refuta agrupamentos projetivos maiores, classes anharmonicas ou identidades de soma dupla.
* **Deve repetir?** Nao para `S_3` simples; repetir apenas se a parametrizacao `uv` mudar.
* **Proximo passo:** Testar agrupamentos anharmonicos/razao cruzada maiores, ou trocar a ordem da soma em `x,u,v` para buscar nucleos Legendre.
* **Transferencia possivel:** Em residuais maiores, tratar "orbita de simetria obvia" como hipotese refutavel, nao como explicacao presumida.

---

## [25 Jul 2026] - Red team das classes anharmonicas uv para o par grande

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 red team.
* **Hipotese:** As fibras `(u,v)` poderiam cancelar localmente quando agrupadas pela classe anharmonica de `lambda=cr(0,1;u,v)=u(1-v)/(v(1-u))`.
* **Predicao:** Se a razao cruzada simples fosse a unidade correta, cada classe anharmonica teria soma zero ou reduziria fortemente as classes nao nulas.
* **Implementacao/Teste:** Criada `validacoes/orbitas_anharmonicas_uv_par_grande.py`, agrupando as fibras pela orbita de `lambda,1-lambda,1/lambda,1/(1-lambda),lambda/(lambda-1),(lambda-1)/lambda`.
* **Arquivos:** `teorias/orbitas_anharmonicas_uv_par_grande_v1_beta.md`; `red_team/orbitas_anharmonicas_uv_par_grande_red_team.md`; `validacoes/orbitas_anharmonicas_uv_par_grande.py`; `resultados/orbitas_anharmonicas_uv_par_grande.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `REFUTOU_CLASSE_ANHARMONICA_SIMPLES`. As classes reduziram o numero de blocos (`3,3,5,7` classes para `p=13,17,29,37`), mas permaneceram nao nulas; por exemplo, `p=37` teve `5` classes nao nulas e `max_abs_class=4800`.
* **Status:** Pivotar. Nao insistir em cancelamento local por `cr(0,1;u,v)` simples.
* **Motivo:** A soma global zera apenas apos somar diferentes classes anharmonicas.
* **Red Team:** Conclusao negativa forte em escala pequena; houve um erro mecanico inicial no script (`inv(v)` sem `p`), corrigido antes da saida final salva.
* **Anomalia Detectada:** A razao cruzada simples comprime muito os blocos, mas nao e o invariante final. Isso sugere que o mecanismo pode estar nos nucleos em `x` ou em uma soma dupla.
* **Limitacao:** Nao refuta razoes cruzadas de cinco pontos nem uma troca de ordem da soma.
* **Deve repetir?** Nao para `cr(0,1;u,v)` simples; repetir apenas se o dominio/projecao mudar.
* **Proximo passo:** Decompor a soma pelos 15 nucleos em `x`, buscando nucleos zero, pares cancelantes e residuais reais.
* **Transferencia possivel:** Em etapas futuras, registrar compressoes negativas: reduzir blocos sem zerar ainda e informativo, mas nao deve ser promovido.

---

## [25 Jul 2026] - Decomposicao dos 15 nucleos x do par grande

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 beta.
* **Hipotese:** A soma do par grande em coordenadas `u,v,x` pode ser entendida decompondo os 15 nucleos em `x`, revelando nucleos zero, classes residuais comuns e cancelamentos estruturais.
* **Predicao:** A soma dos nucleos deve recompor o zero global; se houver estrutura, alguns nucleos devem ter vetores de valores iguais ou opostos nos primos testados.
* **Implementacao/Teste:** Criada `validacoes/decomposicao_nucleos_x_par_grande.py`, somando separadamente cada nucleo em `x` para `p=13,17,29,37`.
* **Arquivos:** `teorias/decomposicao_nucleos_x_par_grande_v1_beta.md`; `validacoes/decomposicao_nucleos_x_par_grande.py`; `resultados/decomposicao_nucleos_x_par_grande.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU_COMO_DECOMPOSICAO`. Foram identificados 6 nucleos zero, 8 nucleos com o mesmo vetor `A(p)=(-42,78,-138,198)` e 1 nucleo excepcional com vetor `(336,-624,1104,-1584)=-8A(p)`.
* **Status:** Promissor. Nao prova o par grande, mas reduz o alvo formal a tres subidentidades.
* **Motivo:** A decomposicao mostra que o cancelamento global tem forma experimental `8A-8A=0`, muito mais rigida que uma soma de 15 partes independentes.
* **Red Team:** Ainda precisa ampliar escala. O risco de coincidencia por quatro primos existe, embora a igualdade dos vetores seja estruturalmente sugestiva.
* **Anomalia Detectada:** O nucleo excepcional `1-x*1-ux*1-vx` vale exatamente `-8` vezes a classe residual comum nos quatro primos testados. Isso e mais especifico do que as hipoteses de agrupamento anteriores.
* **Limitacao:** A funcao residual `A(p)` ainda nao foi identificada; pode depender de parametro aritmetico nao isolado.
* **Deve repetir?** Sim, com mais primos e auditoria das igualdades entre nucleos, antes de promover.
* **Proximo passo:** Red-teamar em escala maior `6 zero + 8A - 8A` e tentar provar os nucleos por somas de Legendre em `x`.
* **Transferencia possivel:** A tecnica de decompor por nucleo interno antes de procurar razao cruzada deve ser usada em residuais futuros.

---

## [25 Jul 2026] - Red team ampliado da decomposicao dos nucleos x

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta.
* **Hipotese:** O padrao experimental `6 zero + 8A - 8A` dos nucleos em `x` sobrevive em escala maior e o residual comum satisfaz `A(p)=-6u(p)-12`.
* **Predicao:** Para todos os primos testados, os 6 nucleos zero devem continuar zerando, os 8 nucleos residuais devem ser iguais, o nucleo excepcional deve valer `-8A(p)`, e `A+6u+12=0`.
* **Implementacao/Teste:** Criados `validacoes/red_team_decomposicao_nucleos_x_par_grande.py` e `validacoes/checagem_A_nucleos_x_vs_u.py`. O primeiro recalcula os nucleos ate `p=149`; o segundo compara os valores salvos de `A(p)` com `u(p)`.
* **Arquivos:** `teorias/red_team_decomposicao_nucleos_x_par_grande_v1_beta.md`; `red_team/decomposicao_nucleos_x_par_grande_red_team.md`; `validacoes/red_team_decomposicao_nucleos_x_par_grande.py`; `validacoes/checagem_A_nucleos_x_vs_u.py`; `resultados/red_team_decomposicao_nucleos_x_par_grande.txt`; `resultados/checagem_A_nucleos_x_vs_u.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU_COMO_RED_TEAM` ate `p=149`. A checagem auxiliar confirmou `A(p)=-6u(p)-12`; a suspeita inicial `A=-6u` falhou com residuo constante `-12` e foi corrigida.
* **Status:** Promissor forte, promovido a R2 beta. Ainda nao e R3.
* **Motivo:** A estrutura sobreviveu em 15 primos e agora se conecta ao invariante `u`, reduzindo o alvo formal a identidades de Legendre/Jacobi.
* **Red Team:** Passou em escala maior; risco remanescente e a checagem `A=-6u-12` depender de valores `A` salvos pelo red team, embora o red team principal recalcule os nucleos diretamente.
* **Anomalia Detectada:** O termo constante `-12` em `A=-6u-12` foi descoberto por falha controlada da hipotese `A=-6u`.
* **Limitacao:** Falta prova formal dos 6 zeros, dos 8 nucleos iguais e do nucleo excepcional `48u+96`.
* **Deve repetir?** Sim apenas se a implementacao dos nucleos mudar; proximo trabalho deve ser prova, nao mais escala bruta.
* **Proximo passo:** Escolher um nucleo da classe `A` e reduzi-lo a soma de Legendre/Jacobi que produza `-6u-12`.
* **Transferencia possivel:** A conexao residual com `u` sugere procurar termos lineares em `u` nos residuais de `c_6/W_3` antes de buscar invariantes novos.

---

## [25 Jul 2026] - Reducao do nucleo A pelo kernel x

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta.
* **Hipotese:** Um representante da classe residual comum `A`, o kernel `x`, pode ser reduzido a uma soma dupla elementar em `u,v`, explicando `A(p)=-6u(p)-12`.
* **Predicao:** A soma direta do kernel, a formula com soma interna `sum chi(x)`, a soma dupla expandida e `-6u-12` devem coincidir; as componentes devem ajustar como `S0=Su=Sv=2` e `Suv=2u`.
* **Implementacao/Teste:** Criadas `validacoes/reducao_nucleo_A_kernel_x.py` e `validacoes/componentes_soma_dupla_kernel_x.py`.
* **Arquivos:** `teorias/reducao_nucleo_A_kernel_x_v1_beta.md`; `validacoes/reducao_nucleo_A_kernel_x.py`; `resultados/reducao_nucleo_A_kernel_x.txt`; `validacoes/componentes_soma_dupla_kernel_x.py`; `resultados/componentes_soma_dupla_kernel_x.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Em 15 primos ate `149`, `direct=reduced=expanded=-6u-12`. As componentes ajustaram `S0=2`, `Su=2`, `Sv=2`, `Suv=2u`.
* **Status:** Promissor forte, R2 beta. A prova formal ainda precisa demonstrar as quatro somas duplas.
* **Motivo:** O alvo formal foi reduzido de um nucleo `x` tridimensional para quatro somas duplas muito simples.
* **Red Team:** O teste cobre a reducao interna e a recomposicao numerica. Nao prova as identidades `S0=Su=Sv=2`, `Suv=2u`.
* **Limitacao:** Falta conectar `Suv=2u` diretamente a uma identidade R3 existente ou provar por Jacobi/Legendre.
* **Deve repetir?** Nao em escala bruta; repetir apenas depois de escrever prova candidata.
* **Proximo passo:** Provar formalmente `sum cde=2`, `sum acde=2`, `sum bcde=2`, `sum abcde=2u`.
* **Transferencia possivel:** O mesmo padrao de componentes pode explicar os outros 7 nucleos da classe `A`.

---

## [25 Jul 2026] - Prova beta das quatro somas duplas do kernel x

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta.
* **Hipotese:** As quatro somas duplas que explicam o nucleo `A` satisfazem `S0=Su=Sv=2` por somas quadraticas elementares e `Suv=2u` pelo elo `Q=2u` ja estabelecido no lab.
* **Predicao:** Uma auditoria deve encontrar zero falhas nas somas internas, na remocao de bordas e na identificacao `Suv=Q=2u`.
* **Implementacao/Teste:** Criada prova beta `teorias/prova_somas_duplas_kernel_x_v1_beta.md` e auditoria `validacoes/auditoria_somas_duplas_kernel_x.py`.
* **Arquivos:** `teorias/prova_somas_duplas_kernel_x_v1_beta.md`; `validacoes/auditoria_somas_duplas_kernel_x.py`; `resultados/auditoria_somas_duplas_kernel_x.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 15 primos ate `149`: `inner_fail=0`, `legendre_fail=0`, `S0=Su=Sv=2`, `Suv=Q=2u`.
* **Status:** REVIEW. A prova beta esta escrita, mas precisa de red team textual antes de consolidar.
* **Motivo:** Os lemas 1-4 sao elementares; o lema `Suv=2u` depende explicitamente do elo `Q=2u`, que precisa ser referenciado com cuidado.
* **Red Team:** Pendente. Pontos criticos: bordas removidas, sinal em `v(1-v)(u-v)`, e equivalencia exata entre `Suv` e `Q(p)`.
* **Limitacao:** Esta nota prova apenas o representante kernel `x` da classe `A`, nao ainda os outros 7 nucleos iguais nem o nucleo excepcional.
* **Deve repetir?** Sim apos red team textual.
* **Proximo passo:** Red-teamar `teorias/prova_somas_duplas_kernel_x_v1_beta.md` e, se passar, consolidar como componente formal da prova do par grande.
* **Transferencia possivel:** O uso de `Q=2u` pode reaparecer na prova dos demais nucleos residuais.

---

## [25 Jul 2026] - Red team e consolidacao local do kernel x

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 local.
* **Hipotese:** A prova beta das quatro somas duplas do representante `kernel x` sobrevive a uma revisao formal de bordas, sinais e convencoes, permitindo consolidar `A_x(p)=-6u_p-12`.
* **Predicao:** O red team nao deve encontrar erro na remocao dos pontos `0,1,u`, nem no sinal de `v(1-v)(u-v)`, nem na identificacao exata de `Suv` com a soma R3 `J(p)=2u_p`.
* **Implementacao/Teste:** Criado `red_team/prova_somas_duplas_kernel_x_red_team.md` e consolidada a proposicao local em `teorias/prova_nucleo_A_kernel_x_v1.md`.
* **Arquivos:** `red_team/prova_somas_duplas_kernel_x_red_team.md`; `teorias/prova_nucleo_A_kernel_x_v1.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU_COMO_PROVA_LOCAL`. Os lemas `S0=2`, `Sr=2`, `Ss=2` passam por soma quadratica elementar; `Srs=2u_p` passa por identificacao direta com `J(p)` da prova R3 `teorias/prova_composicao_j_2u_v1.md`.
* **Status:** Validado localmente. Promover apenas o representante `kernel x` para R3 local; manter o par residual grande como R2 beta.
* **Motivo:** A prova agora separa a identidade local `A_x=-6u_p-12` do fechamento global dos 15 nucleos, evitando uma promocao mais forte que a evidencia permite.
* **Red Team:** Pontos criticos revisados: bordas, sinal, convencao `Suv/J/Q`, e escopo `p == 1 mod 4`. Nenhum contraexemplo formal foi encontrado.
* **Limitacao:** Ainda nao prova que os outros sete nucleos residuais sao iguais a `A_x`, que seis nucleos zeram, nem que o nucleo excepcional vale `-8A_x`.
* **Deve repetir?** Nao para o representante `kernel x`; repetir se a normalizacao da decomposicao `u,v,x` mudar.
* **Proximo passo:** Provar as relacoes entre os 15 nucleos por transformacoes de variaveis ou involucoes.
* **Transferencia possivel:** A estrategia de isolar um representante, provar sua soma dupla e depois transportar por simetria deve guiar o fechamento do par grande e futuras orbitas de `c_6/W_3`.

---

## [25 Jul 2026] - Prova dos tres nucleos lineares zero do par grande

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 local.
* **Hipotese:** Os nucleos lineares `1-ux`, `1-vx` e `1-x` zeram por soma interna explicita em `x`, apos remover os pontos proibidos `0,1,1/u,1/v`.
* **Predicao:** Para cada par `(u,v)`, a soma direta em `x` deve coincidir com a formula fechada; ao multiplicar pelos termos externos da expansao, a contribuicao global de cada nucleo deve ser zero.
* **Implementacao/Teste:** Criados `teorias/prova_nucleos_lineares_zero_par_grande_v1.md` e `validacoes/auditoria_nucleos_lineares_zero_par_grande.py`; resultado salvo em `resultados/auditoria_nucleos_lineares_zero_par_grande.txt`.
* **Arquivos:** `teorias/prova_nucleos_lineares_zero_par_grande_v1.md`; `validacoes/auditoria_nucleos_lineares_zero_par_grande.py`; `resultados/auditoria_nucleos_lineares_zero_par_grande.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Em 15 primos `p == 1 mod 4` ate `149`, houve `formula_fail=0` e totais `1-ux=0`, `1-vx=0`, `1-x=0`.
* **Status:** Validado localmente. Tres dos seis nucleos zero estao fechados em R3 local.
* **Motivo:** A prova reduz cada nucleo a uma soma de caractere linear completa, cujo valor e zero, menos contribuicoes de borda explicitamente auditadas.
* **Red Team:** A primeira execucao falhou porque a formula tentativa usava fatores `abe` onde os pontos removidos exigem `be` e `ae`. Corrigido antes da promocao e rerodado com `PASSOU`.
* **Anomalia Detectada:** A falha inicial mostrou que a borda `x=1/v` em `1-ux` produz `chi(1-u/v)=be`, nao `abe`; e a borda `x=1/u` em `1-vx` produz `ae`, nao `abe`.
* **Limitacao:** Ainda nao cobre os tres nucleos quadraticos zero nem as igualdades dos nucleos residuais.
* **Deve repetir?** Nao para os nucleos lineares, salvo mudanca na parametrizacao `u=y/x,v=z/x`.
* **Proximo passo:** Provar os tres nucleos quadraticos zero: `1-ux*1-vx`, `1-x*1-ux`, `1-x*1-vx`.
* **Transferencia possivel:** A disciplina de auditar bordas ponto a ponto deve ser usada nos nucleos quadraticos, onde os termos removidos serao mais propensos a erros de sinal/fator.

---

## [25 Jul 2026] - Prova dos tres nucleos quadraticos zero do par grande

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 local.
* **Hipotese:** Os nucleos quadraticos `1-ux*1-vx`, `1-x*1-ux` e `1-x*1-vx` zeram por soma quadratica completa menos bordas, reduzindo cada total a combinacoes `2 - 4 + 2`.
* **Predicao:** Para cada par `(u,v)`, a soma direta em `x` deve coincidir com as formulas `-(1+ab+cd)`, `-(1+a+de)` e `-(1+b+ce)`; os componentes auxiliares devem valer `2`; os tres totais globais devem ser zero.
* **Implementacao/Teste:** Criados `teorias/prova_nucleos_quadraticos_zero_par_grande_v1.md` e `validacoes/auditoria_nucleos_quadraticos_zero_par_grande.py`; resultado salvo em `resultados/auditoria_nucleos_quadraticos_zero_par_grande.txt`.
* **Arquivos:** `teorias/prova_nucleos_quadraticos_zero_par_grande_v1.md`; `validacoes/auditoria_nucleos_quadraticos_zero_par_grande.py`; `resultados/auditoria_nucleos_quadraticos_zero_par_grande.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Em 15 primos `p == 1 mod 4` ate `149`, houve `formula_fail=0`, `components_ok=True`, e totais zero para os tres nucleos quadraticos.
* **Status:** Validado localmente. Os seis nucleos zero do par grande estao fechados em R3 local.
* **Motivo:** Os tres nucleos quadraticos reduzem a somas auxiliares elementares ou ja fechadas no representante `kernel x`: `sum cde`, `sum bcde`, `sum acde` e variantes lineares/quadraticas com bordas.
* **Red Team:** A primeira versao da auditoria marcou falha porque verificava `Sbd`, que nao entra na decomposicao do terceiro nucleo; corrigido para `Sad` e `Sabd` e rerodado com `PASSOU`.
* **Anomalia Detectada:** O erro auxiliar `Sbd=-(p-3)` mostrou que componentes de borda podem ter dependencia linear em `p` mesmo quando o nucleo total zera. Isso reforca que cada componente precisa estar exatamente alinhado antes de promover.
* **Limitacao:** Ainda nao prova as igualdades dos oito nucleos residuais nem o nucleo excepcional `-8A_x`.
* **Deve repetir?** Nao para os nucleos zero, salvo mudanca na expansao `UV_EXPANSION`.
* **Proximo passo:** Provar que os sete nucleos residuais restantes sao iguais ao representante `kernel x`, cuja prova local ja deu `A_x=-6u_p-12`.
* **Transferencia possivel:** O padrao de reduzir totais a `2-4+2` pode aparecer em diferencas entre nucleos residuais.

---

## [25 Jul 2026] - Prova de tres nucleos residuais de grau 2

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 local.
* **Hipotese:** Os nucleos residuais `x*1-ux`, `x*1-vx` e `x*1-x` pertencem a mesma classe comum do representante `kernel x`, isto e, valem `A_x(p)=-6u_p-12`.
* **Predicao:** As somas internas quadraticas devem coincidir ponto a ponto com `-(a+c+e)`, `-(b+d+e)` e `-(1+c+d)`, e os tres totais globais devem ser iguais a `-6u_p-12`.
* **Implementacao/Teste:** Criados `teorias/prova_nucleos_residuais_grau2_par_grande_v1.md` e `validacoes/auditoria_nucleos_residuais_grau2_par_grande.py`; resultado salvo em `resultados/auditoria_nucleos_residuais_grau2_par_grande.txt`.
* **Arquivos:** `teorias/prova_nucleos_residuais_grau2_par_grande_v1.md`; `validacoes/auditoria_nucleos_residuais_grau2_par_grande.py`; `resultados/auditoria_nucleos_residuais_grau2_par_grande.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Em 15 primos `p == 1 mod 4` ate `149`, houve `formula_fail=0` e os tres nucleos deram exatamente `-6u_p-12`.
* **Status:** Validado localmente. Agora 4 dos 8 nucleos residuais comuns estao fechados: `x`, `x*1-ux`, `x*1-vx`, `x*1-x`.
* **Motivo:** Cada nucleo de grau 2 reduz a uma combinacao de tres somas auxiliares iguais a `2` e uma soma `abcde=2u_p`.
* **Red Team:** Durante a derivacao foi detectado erro potencial de borda: em `x=1/v`, o termo `chi((1/v)(1-u/v))` e `chi(v-u)=e`, sem fator extra `chi(v)`. A auditoria final cobre isso ponto a ponto.
* **Limitacao:** Ainda faltam quatro nucleos residuais de grau 3/4 e o nucleo excepcional.
* **Deve repetir?** Nao para estes tres nucleos, salvo mudanca em `UV_EXPANSION`.
* **Proximo passo:** Provar `x*1-ux*1-vx`, `x*1-x*1-ux`, `x*1-x*1-vx` e `x*1-x*1-ux*1-vx`.
* **Transferencia possivel:** As formulas de borda sem fatores espurios devem ser usadas como checklist nos nucleos de grau 3/4, onde a soma interna completa ja nao e apenas quadratica simples.

---

## [25 Jul 2026] - Diagnostico dos nucleos residuais de grau 3/4

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 diagnostico.
* **Hipotese:** Os quatro nucleos residuais de grau 3/4 poderiam ser transportes fibra a fibra do representante `kernel x` por transformacoes anharmonicas simples em `(u,v)`.
* **Predicao:** Alguma transformacao entre `id`, `swap`, `comp`, `inv`, `1/(1-z)`, `z/(z-1)` ou `(z-1)/z` deveria produzir igualdade ou anti-igualdade fibra a fibra com `kernel x`.
* **Implementacao/Teste:** Criados `teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md` e `validacoes/diagnostico_nucleos_residuais_grau34.py`; resultado salvo em `resultados/diagnostico_nucleos_residuais_grau34.txt`.
* **Arquivos:** `teorias/diagnostico_nucleos_residuais_grau34_v1_beta.md`; `validacoes/diagnostico_nucleos_residuais_grau34.py`; `resultados/diagnostico_nucleos_residuais_grau34.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `INCONCLUSIVO` para prova e negativo para transporte simples. Nenhuma transformacao testada gerou igualdade ou anti-igualdade fibra a fibra nos primos `13,17,29,37`, embora os totais globais continuem iguais a `A_x`.
* **Status:** Rota de simetria local simples refutada. Manter os quatro nucleos como abertos.
* **Motivo:** As discrepancias por fibra sao numerosas; por exemplo, em `p=37`, `x*1-ux*1-vx` teve `mismatch_eq=988` na identidade e `980` mesmo em `z/(z-1)`.
* **Red Team:** O teste nao refuta transformacoes acopladas em `x,u,v` nem fatores externos de caracteres; refuta apenas transporte anharmonico simples aplicado a `(u,v)`.
* **Anomalia Detectada:** A igualdade global com `A_x` sobrevive sem igualdade local de fibras. Isso indica cancelamento agregado de tracos cubicos/quarticos, nao apenas reindexacao simples.
* **Limitacao:** Diagnostico em quatro primos e conjunto finito de transformacoes; nao e prova negativa universal.
* **Deve repetir?** Sim apenas se uma transformacao acoplada candidata for proposta.
* **Proximo passo:** Reduzir diretamente as somas internas cubicas/quarticas dos quatro nucleos e somar contra os termos externos.
* **Transferencia possivel:** Evitar promover simetrias fibra a fibra em `c_6/W_3` sem teste semelhante; igualdade global pode esconder cancelamento agregado.

---

## [25 Jul 2026] - Reducao por tracos dos nucleos residuais grau 3/4

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta.
* **Hipotese:** Os quatro nucleos residuais de grau 3/4 podem ser reduzidos a somas completas em `x` (tracos cubicos/quarticos) mais correcoes de borda, isolando o alvo formal para prova.
* **Predicao:** A igualdade `restrita=completa-borda` deve valer ponto a ponto; os totais restritos devem ser `-6u_p-12`; nos cubicos, a borda agregada deve ser constante `6`.
* **Implementacao/Teste:** Criados `teorias/reducao_tracos_nucleos_residuais_grau34_v1_beta.md` e `validacoes/reducao_tracos_nucleos_residuais_grau34.py`; resultado salvo em `resultados/reducao_tracos_nucleos_residuais_grau34.txt`.
* **Arquivos:** `teorias/reducao_tracos_nucleos_residuais_grau34_v1_beta.md`; `validacoes/reducao_tracos_nucleos_residuais_grau34.py`; `resultados/reducao_tracos_nucleos_residuais_grau34.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 15 primos `p == 1 mod 4` ate `149`. Para os tres nucleos cubicos, `complete=-6u_p-6`, `border=6`, `restricted=-6u_p-12`; para o nucleo quartico, `complete=restricted=-6u_p-12`.
* **Status:** Promissor forte, R2 beta. Nao promover para R3 ate provar os tracos completos.
* **Motivo:** A etapa separa a parte definicional de borda do alvo aritmetico real: provar os totais completos cubicos/quarticos.
* **Red Team:** Risco de tautologia controlado: `restrita=completa-borda` e definicional, mas os totais completos observados (`-6u_p-6` e `-6u_p-12`) sao o conteudo novo a provar.
* **Anomalia Detectada:** A borda agregada dos tres cubicos e sempre `6`, independente de `p`; isso sugere cancelamento de bordas elementar e separa o termo aritmetico inteiro nos tracos completos.
* **Limitacao:** Ainda falta identificar/provar os tracos completos como familias Legendre/Jacobi ou outra estrutura formal.
* **Deve repetir?** Sim se a expressao de `UV_EXPANSION` mudar; caso contrario, o proximo passo deve ser prova dos tracos, nao mais escala.
* **Proximo passo:** Parametrizar os tracos cubicos por uma familia de Legendre e investigar se o quartico se reduz birracionalmente a cubicas.
* **Transferencia possivel:** Em `c_6/W_3`, quando transporte local falhar, decompor imediatamente em traco completo + borda pode isolar o alvo aritmetico.

---

## [25 Jul 2026] - Diagnostico dos tracos completos grau 3/4

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 diagnostico.
* **Hipotese:** Os tracos completos cubicos e quartico isolados em S1-209 podem ter estrutura comum suficiente para guiar a prova formal.
* **Predicao:** Os tres cubicos devem ter total completo `-6u_p-6`; o quartico deve ter total completo `-6u_p-12`; se houver simetria forte, os cubicos poderiam coincidir fibra a fibra.
* **Implementacao/Teste:** Criados `teorias/diagnostico_tracos_completos_grau34_v1_beta.md` e `validacoes/diagnostico_tracos_completos_grau34.py`; resultado salvo em `resultados/diagnostico_tracos_completos_grau34.txt`.
* **Arquivos:** `teorias/diagnostico_tracos_completos_grau34_v1_beta.md`; `validacoes/diagnostico_tracos_completos_grau34.py`; `resultados/diagnostico_tracos_completos_grau34.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU_COMO_DIAGNOSTICO`. Os alvos completos foram confirmados em 15 primos ate `149`; os tres cubicos tem a mesma distribuicao de valores, mas nao sao iguais fibra a fibra.
* **Status:** Diagnostico util, sem promocao de prova.
* **Motivo:** A igualdade dos cubicos e agregada: em `p=149`, por exemplo, ha `18784` mismatches fibra a fibra entre cubicos, embora `diff_sum=0`.
* **Red Team:** Refutada a rota de igualdade direta entre cubicos por fibra. Ainda aberta a possibilidade de bijecao nao trivial, transformacao acoplada em `x,u,v` ou avaliacao por familia Legendre/Jacobi.
* **Anomalia Detectada:** Os tres cubicos tem exatamente a mesma distribuicao de valores de fibra nos primos testados, apesar de nao coincidirem ponto a ponto. Isso sugere uma simetria de distribuicao, nao uma identidade local simples.
* **Limitacao:** Diagnostico numerico; nao prova os tracos completos.
* **Deve repetir?** Nao como escala; repetir somente se uma bijecao de fibras candidata for proposta.
* **Proximo passo:** Reduzir um cubico representante, `x(1-ux)(1-vx)`, a soma Legendre/Jacobi com alvo `-6u_p-6`.
* **Transferencia possivel:** Em orbitas futuras, igualdade de distribuicao deve ser tratada como pista para bijecao, mas nao como prova.

---

## [25 Jul 2026] - Reducao Legendre do cubico representante

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 beta para reducao interna; R1 para agrupamento por `lambda`.
* **Hipotese:** O traco completo do cubico representante `x(1-ux)(1-vx)` reduz por `t=ux` a `chi(u)L(v/u)`, onde `L(lambda)=sum_t chi(t(1-t)(1-lambda t))`.
* **Predicao:** A soma completa direta em `x` deve coincidir ponto a ponto com `chi(u)L(v/u)`, e o total agregado deve permanecer `-6u_p-6`.
* **Implementacao/Teste:** Criados `teorias/diagnostico_traco_cubico_representante_legendre_v1_beta.md` e `validacoes/diagnostico_traco_cubico_representante_legendre.py`; resultado salvo em `resultados/diagnostico_traco_cubico_representante_legendre.txt`.
* **Arquivos:** `teorias/diagnostico_traco_cubico_representante_legendre_v1_beta.md`; `validacoes/diagnostico_traco_cubico_representante_legendre.py`; `resultados/diagnostico_traco_cubico_representante_legendre.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Em 15 primos ate `149`, `failures=0` e o total agregado foi `-6u_p-6`.
* **Status:** Reducao interna validada; falta avaliar simbolicamente os pesos externos `W(lambda)`.
* **Motivo:** A mudanca `t=ux` transforma exatamente `x(1-ux)(1-vx)` em `(t/u)(1-t)(1-(v/u)t)`.
* **Red Team:** A primeira versao da auditoria usava contagem errada por `lambda` (`p-4`). Corrigido para `p-3`, pois para `lambda != 0,1` sao excluidos `u=0`, `u=1` e `u=1/lambda`.
* **Limitacao:** Esta etapa nao prova a soma agregada `sum_lambda W(lambda)L(lambda)=-6u_p-6`; apenas reduz corretamente a soma interna.
* **Deve repetir?** Nao para a reducao interna, salvo mudanca de dominio.
* **Proximo passo:** Calcular e simplificar `W(lambda)=sum_u outer(u,lambda u)chi(u)`.
* **Transferencia possivel:** A mesma parametrizacao Legendre deve ser testada nos outros dois cubicos por mudancas analogas.

---

## [25 Jul 2026] - Pesos W(lambda) do cubico representante

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 local para o cubico representante.
* **Hipotese:** O peso externo do cubico representante simplifica para combinacao linear dos quatro caracteres `1`, `chi(lambda)`, `chi(1-lambda)`, `chi(lambda)chi(1-lambda)`.
* **Predicao:** Deve valer `W(lambda)=-1-chi(lambda)-chi(1-lambda)-3chi(lambda)chi(1-lambda)` e a soma contra `L(lambda)` deve usar os componentes `[2,2,2,2u_p]`.
* **Implementacao/Teste:** Criados `teorias/prova_pesos_W_lambda_cubico_representante_v1.md` e `validacoes/auditoria_pesos_W_lambda_cubico_representante.py`; resultado salvo em `resultados/auditoria_pesos_W_lambda_cubico_representante.txt`.
* **Arquivos:** `teorias/prova_pesos_W_lambda_cubico_representante_v1.md`; `validacoes/auditoria_pesos_W_lambda_cubico_representante.py`; `resultados/auditoria_pesos_W_lambda_cubico_representante.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Em 15 primos ate `149`, `W` direto bateu com a formula fechada, os componentes foram `[2,2,2,2u_p]`, e o total foi `-6u_p-6`.
* **Status:** Cubico representante fechado localmente. Incluindo a borda agregada `6`, o nucleo restrito correspondente vale `-6u_p-12`.
* **Motivo:** A soma agregada reduz exatamente as quatro somas Legendre ja usadas no representante `kernel x`, com o termo aritmetico vindo de `S12=2u_p`.
* **Red Team:** A prova depende do elo R3 `J(p)=2u_p` para o componente `S12`; escopo mantido em `p == 1 mod 4`.
* **Limitacao:** Ainda nao transporta automaticamente para os outros dois cubicos nem resolve o quartico.
* **Deve repetir?** Nao para este representante; repetir a construcao dos pesos para os outros cubicos.
* **Proximo passo:** Transportar ou repetir a prova para `x*1-x*1-ux` e `x*1-x*1-vx`.
* **Transferencia possivel:** O formato `W=-1-a-b-3ab` provavelmente reaparece apos renomear variaveis nos outros cubicos.

---

## [25 Jul 2026] - Pesos W(lambda) dos outros dois cubicos

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 local para os dois cubicos.
* **Hipotese:** Os cubicos `x(1-x)(1-ux)` e `x(1-x)(1-vx)` usam a mesma formula de peso `W(lambda)` do cubico representante, com `lambda=u` e `lambda=v`.
* **Predicao:** As reducoes internas devem dar `L(lambda)`, os pesos externos devem satisfazer `W=-1-chi(lambda)-chi(1-lambda)-3chi(lambda)chi(1-lambda)`, e os totais completos devem ser `-6u_p-6`.
* **Implementacao/Teste:** Criados `teorias/prova_pesos_W_lambda_outros_cubicos_v1.md` e `validacoes/auditoria_pesos_W_lambda_outros_cubicos.py`; resultado salvo em `resultados/auditoria_pesos_W_lambda_outros_cubicos.txt`.
* **Arquivos:** `teorias/prova_pesos_W_lambda_outros_cubicos_v1.md`; `validacoes/auditoria_pesos_W_lambda_outros_cubicos.py`; `resultados/auditoria_pesos_W_lambda_outros_cubicos.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Em 15 primos ate `149`, ambos os cubicos tiveram `inner_fail=0`, `W_fail=0`, componentes `[2,2,2,2u_p]` e total `-6u_p-6`.
* **Status:** Os tres tracos cubicos completos de grau 3 estao fechados localmente.
* **Motivo:** Os dois cubicos restantes sao Legendre diretos em `lambda=u` ou `lambda=v`, e a soma dos termos externos produz a mesma funcao `W(lambda)`.
* **Red Team:** A igualdade usada e agregada por `lambda`; nao afirma igualdade fibra a fibra entre cubicos.
* **Limitacao:** O traco completo quartico `x(1-x)(1-ux)(1-vx)` ainda nao esta provado.
* **Deve repetir?** Nao para os cubicos, salvo mudanca em `UV_EXPANSION`.
* **Proximo passo:** Provar o traco completo quartico, alvo `-6u_p-12`.
* **Transferencia possivel:** A reducao por pesos `W(lambda)` deve ser tentada no quartico apos escolher uma parametrizacao que exponha uma familia de Legendre ou uma decomposicao em cubicos.

---

## [25 Jul 2026] - Traco quartico por pesos W(lambda)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 local para o traco quartico completo.
* **Hipotese:** O traco completo quartico `x(1-x)(1-ux)(1-vx)` pode ser reduzido a uma familia de Legendre por uma razao cruzada adequada, com o mesmo peso agregado `W(lambda)` dos cubicos mais uma correcao elementar.
* **Predicao:** Para `lambda=(u-1)/(u-v)`, deve valer ponto a ponto `I4(u,v)=chi(u-v)L(lambda)-chi(uv)`; o peso deve ser `W=-1-chi(lambda)-chi(1-lambda)-3chi(lambda)chi(1-lambda)`; a correcao agregada deve ser `6`; o total completo deve ser `-6u_p-12`.
* **Implementacao/Teste:** Executada `validacoes/auditoria_traco_quartico_pesos_W_lambda.py`; resultado salvo em `resultados/auditoria_traco_quartico_pesos_W_lambda.txt`; criada nota `teorias/prova_traco_quartico_pesos_W_lambda_v1.md`.
* **Arquivos:** `teorias/prova_traco_quartico_pesos_W_lambda_v1.md`; `validacoes/auditoria_traco_quartico_pesos_W_lambda.py`; `resultados/auditoria_traco_quartico_pesos_W_lambda.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 15 primos `p == 1 mod 4` ate `149`: `inner_fail=0`, `W_fail=0`, componentes `[2,2,2,2u_p]`, correcao `6` e total `-6u_p-12`.
* **Status:** Traco quartico completo fechado localmente. Com os tres cubicos anteriores, os quatro tracos completos de grau `3/4` estao cobertos.
* **Motivo:** A razao cruzada `lambda=(u-1)/(u-v)` separa a quartica em `chi(u-v)L(lambda)` e uma correcao simples `-chi(uv)`, permitindo reutilizar os componentes Legendre ja provados.
* **Red Team:** A prova depende do componente R3 `S12=2u_p`; nao afirma igualdade fibra a fibra com os cubicos; escopo mantido em `p == 1 mod 4`; a auditoria separa identidade interna, pesos, correcao e total.
* **Limitacao:** Ainda nao fecha o par residual grande inteiro, pois falta provar o nucleo excepcional `1-x*1-ux*1-vx=-8A_x`.
* **Deve repetir?** Nao para o traco quartico, salvo mudanca em `UV_EXPANSION` ou no dominio.
* **Proximo passo:** Atacar o nucleo excepcional e explicar formalmente o fator `-8`.
* **Transferencia possivel:** A mesma tecnica de razao cruzada + peso agregado deve ser considerada em `c_6/W_3` para separar familias hiperelipticas/quarticas em componentes Legendre antes de buscar orbitas `3F2`.

## Exploracao Proativa

* **Resultado obtido:** O quarto traco completo de grau `3/4` foi reduzido a Legendre com o mesmo `W(lambda)` dos cubicos e correcao constante `6`.
* **3 perguntas que ninguem fez:**
  1. O nucleo excepcional e realmente novo, ou e a soma dos oito nucleos comuns vista por uma involucao que troca o sinal do peso externo?
  2. O mesmo `W(lambda)` em cubicos e quartico indica uma classe motivica comum em vez de uma coincidencia de razoes cruzadas?
  3. Em linguagem de fisica estatistica, o fator `-8` do excepcional pode ser interpretado como contribuicao de oito orientacoes/arestas de uma mesma celula de cancelamento?
* **Conexao inesperada mais promissora:** A persistencia exata do mesmo `W(lambda)` apos trocar grau 3 por grau 4 sugere que o grau do kernel em `x` nao e a variavel principal; a variavel principal pode ser a medida externa induzida no parametro de Legendre.
* **Por que pode ser real:** O teste separou identidade interna e peso externo; o peso reaparece depois de uma mudanca de parametro diferente, nao por reutilizacao direta do mesmo codigo.
* **Teste minimo para verificar:** Calcular o peso externo do nucleo excepcional sob parametros de razao cruzada analogos e testar se ele e `-8W(lambda)` ou se aparece uma nova correcao.
* **Custo estimado:** baixo.

---

## [26 Jul 2026] - Nucleo excepcional por pesos W(lambda)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 local para o nucleo excepcional.
* **Hipotese:** O nucleo excepcional `(1-x)(1-ux)(1-vx)` e agregado como `-8A_x`, nao por igualdade fibra a fibra, mas por peso Legendre `-8W(lambda)` e uma borda constante.
* **Predicao:** Com `lambda=v(u-1)/(u(v-1))`, a soma completa interna deve ser `chi(u(v-1))L(lambda)`, o peso externo deve ser `W_E(lambda)=-8W(lambda)`, a borda agregada deve ser `-48`, e a soma restrita deve ser `48u_p+96=-8A_x`.
* **Implementacao/Teste:** Criados `teorias/prova_nucleo_excepcional_pesos_W_lambda_v1.md` e `validacoes/auditoria_nucleo_excepcional_pesos_W_lambda.py`; resultado salvo em `resultados/auditoria_nucleo_excepcional_pesos_W_lambda.txt`.
* **Arquivos:** `teorias/prova_nucleo_excepcional_pesos_W_lambda_v1.md`; `validacoes/auditoria_nucleo_excepcional_pesos_W_lambda.py`; `resultados/auditoria_nucleo_excepcional_pesos_W_lambda.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 15 primos `p == 1 mod 4` ate `149`: `inner_fail=0`, `W_fail=0`, `restr_fail=0`, componentes `[2,2,2,2u_p]`, borda `-48`, e restrito `-8A_x`.
* **Status:** Nucleo excepcional fechado localmente. A decomposicao dos 15 nucleos agora tem `6` zeros, `8` copias de `A_x` e `1` copia de `-8A_x`.
* **Motivo:** A mudanca `t=1-x` transforma a cubica sem fator `x` em uma familia de Legendre; a soma externa muda exatamente por fator `-8` em relacao ao peso comum.
* **Red Team:** A prova depende do componente R3 `S12=2u_p`; a borda foi separada explicitamente; a relacao e agregada por `lambda`, nao fibra a fibra.
* **Limitacao:** Ainda falta uma nota de consolidacao que recomponha formalmente o par residual grande inteiro a partir dos 15 nucleos.
* **Deve repetir?** Nao para o nucleo excepcional, salvo mudanca em `UV_EXPANSION` ou no dominio restrito.
* **Proximo passo:** Consolidar `6*0+8A_x-8A_x=0` como fechamento do par residual grande `00bb+00ff`.
* **Transferencia possivel:** Em problemas `c_6/W_3`, um termo excepcional pode ser uma multiplicidade negativa de uma medida externa comum, em vez de uma nova familia aritmetica.

## Exploracao Proativa

* **Resultado obtido:** O nucleo excepcional nao exigiu uma nova soma especial; ele reutiliza a mesma familia Legendre com peso `-8W(lambda)`.
* **3 perguntas que ninguem fez:**
  1. O coeficiente `-8` e a sombra combinatoria das oito copias comuns de `A_x`, ou vem da orientacao dos 12 termos externos do excepcional?
  2. Existe uma algebra de pesos `W` onde os 15 nucleos formam uma relacao linear `6*0+8W-8W=0` antes de somar em `lambda`?
  3. A borda `-48` pode ser prevista diretamente pela topologia do suporte afim, sem passar por avaliacao em primos?
* **Conexao inesperada mais promissora:** O fechamento pode estar no nivel de pesos externos e bordas, antes da avaliacao de Legendre.
* **Por que pode ser real:** Tanto o quartico quanto o excepcional reutilizam `W(lambda)` com fatores simples; a parte aritmetica `S12=2u_p` entra depois.
* **Teste minimo para verificar:** Construir uma auditoria simbolica dos pesos dos 15 nucleos antes de aplicar `L(lambda)`, verificando se a combinacao total zera como funcao de `lambda`.
* **Custo estimado:** baixo.

---

## [26 Jul 2026] - Fechamento do par residual grande

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 local para o fechamento do par residual grande.
* **Hipotese:** O par residual grande `00bb+00ff` fecha porque sua decomposicao em `15` nucleos e exatamente `6` zeros, `8` copias de `A_x` e `1` copia de `-8A_x`.
* **Predicao:** A auditoria final deve recalcular cada nucleo e verificar `6*0+8A_x-8A_x=0` para todos os primos testados.
* **Implementacao/Teste:** Criados `teorias/prova_fechamento_par_residual_grande_v1.md` e `validacoes/auditoria_fechamento_par_residual_grande.py`; resultado salvo em `resultados/auditoria_fechamento_par_residual_grande.txt`.
* **Arquivos:** `teorias/prova_fechamento_par_residual_grande_v1.md`; `validacoes/auditoria_fechamento_par_residual_grande.py`; `resultados/auditoria_fechamento_par_residual_grande.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 15 primos `p == 1 mod 4` ate `149`. Em cada primo, houve `6` nucleos zero, `8` nucleos comuns com valor `A_x=-6u_p-12`, `1` nucleo excepcional com valor `-8A_x`, e soma total `0`.
* **Status:** Par residual grande fechado localmente: `00bb+00ff=0`.
* **Motivo:** A recomposicao final usa apenas blocos ja provados localmente e reaudita os `15` totais a partir de `UV_EXPANSION`, controlando erro de integracao.
* **Red Team:** A primeira versao da auditoria recomputava cada nucleo em varreduras separadas e estourou o limite de tempo; o script foi otimizado para percorrer todos os nucleos no mesmo loop `(u,v,x)`. Isso nao muda o criterio matematico, mas reduz risco operacional de timeout.
* **Limitacao:** O resultado e local ao formalismo normalizado do par grande e ao escopo `p == 1 mod 4`; a cadeia global `S_512` ainda precisa ser reapresentada citando `01ef`, par pequeno e par grande.
* **Deve repetir?** Sim se `UV_EXPANSION` ou a normalizacao afim forem alteradas; caso contrario, repetir apenas como auditoria final antes de promover artefato global.
* **Proximo passo:** Reapresentar a cadeia global do mapa `512` com os dois pares residuais fechados.
* **Transferencia possivel:** A estrategia de fechar blocos por decomposicao em nucleos e recomposicao final deve ser usada antes de qualquer regressao em `c_6/W_3`.

## Exploracao Proativa

* **Resultado obtido:** O par residual grande fecha por uma relacao linear exata entre classes de nucleos.
* **3 perguntas que ninguem fez:**
  1. A relacao `6,8,-8` vem diretamente da combinatoria de brooms/wedges antes da soma de caracteres?
  2. Existe uma base menor de pesos externos onde o par grande zera identicamente antes de inserir `L(lambda)`?
  3. A decomposicao em nucleos `x` e uma instancia de uma resolucao de bordas, semelhante a cancelamentos em complexos celulares?
* **Conexao inesperada mais promissora:** O fechamento ocorreu depois de separar bordas e pesos, nao depois de procurar uma forma modular nova.
* **Por que pode ser real:** As mesmas quatro somas Legendre `[2,2,2,2u_p]` sustentam os nucleos comuns, o quartico e o excepcional.
* **Teste minimo para verificar:** Construir uma tabela de pesos simbolicos por nucleo antes da avaliacao em `u_p`, procurando uma identidade nula puramente combinatoria.
* **Custo estimado:** baixo.

---

## [26 Jul 2026] - Cadeia global 512 com residuais fechados

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 para integracao documental; herda R3 local dos blocos citados.
* **Hipotese:** A cadeia global do mapa `512` pode ser reapresentada citando `01ef`, par residual pequeno e par residual grande sem dependencias ausentes ou resultados sem `PASSOU`.
* **Predicao:** Uma auditoria documental deve encontrar as teorias principais, os resultados aprovados e a auditoria final dos `512` masks com `status_global: PASSOU`.
* **Implementacao/Teste:** Criados `teorias/cadeia_global_512_residuais_fechados_v1.md` e `validacoes/auditoria_cadeia_global_512_residuais_fechados.py`; resultado salvo em `resultados/auditoria_cadeia_global_512_residuais_fechados.txt`.
* **Arquivos:** `teorias/cadeia_global_512_residuais_fechados_v1.md`; `validacoes/auditoria_cadeia_global_512_residuais_fechados.py`; `resultados/auditoria_cadeia_global_512_residuais_fechados.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A auditoria confirmou os artefatos de `01ef`, `00b7+03ff`, `00bb+00ff` e `auditoria_mapa_complemento_512_final.txt`.
* **Status:** Cadeia global reapresentada com os dois pares residuais fechados.
* **Motivo:** A nota separa claramente o que esta provado localmente do que ainda e normalizacao para `c_3(Gamma)`/`K_5(P_p)`.
* **Red Team:** A primeira execucao do auditor falhou porque alguns `.txt` antigos tem bytes nulos intercalados; a leitura foi corrigida para remover `\\x00` antes de procurar marcadores. A falha inicial foi operacional, nao matematica.
* **Limitacao:** A auditoria e documental; nao substitui as provas locais nem resolve precedencia historica.
* **Deve repetir?** Sim antes de qualquer promocao global ou se arquivos de resultados forem regenerados.
* **Proximo passo:** Preparar normalizacao global `S_512 -> c_3(Gamma) -> K_5(P_p)` com fatores combinatorios e dominio.
* **Transferencia possivel:** Para `c_6/W_3`, criar auditoria documental de dependencias antes de consolidar qualquer cadeia longa.

## Exploracao Proativa

* **Resultado obtido:** A cadeia global ficou auditavel como dependencias explicitas, nao apenas narrativa.
* **3 perguntas que ninguem fez:**
  1. A normalizacao `S_512 -> c_3(Gamma)` pode ser provada por um teste de round-trip entre indicadores e masks, sem usar a formula fechada?
  2. O fator final para `K_5(P_p)` pode ser derivado por dupla contagem de incidencias de arestas/triangulos, reduzindo risco de erro combinatorio?
  3. A presenca de bytes nulos em resultados antigos indica que alguns artefatos foram gerados via PowerShell/UTF-16 e precisam de normalizacao padrao antes de comparacoes futuras?
* **Conexao inesperada mais promissora:** A robustez da pesquisa agora depende tanto de prova matematica quanto de higiene de artefatos, porque scripts de auditoria podem falhar por codificacao.
* **Por que pode ser real:** A falha do auditor foi reproduzida e corrigida sem alterar resultados matematicos; isso expõe uma classe concreta de risco operacional.
* **Teste minimo para verificar:** Criar no futuro uma checagem de codificacao para `resultados/*.txt`, apenas reportando arquivos com `\\x00`.
* **Custo estimado:** baixo.

---

## [26 Jul 2026] - Normalizacao global S512 para c3(Gamma) e K5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 local de normalizacao; herda a cadeia R3 local do fechamento `512`.
* **Hipotese:** A normalizacao correta e `c_3(Gamma)=S_512/3072` e `K_5(P_p)=p(p-1)S_512/122880`.
* **Predicao:** Deve valer `ordered=6c_3(Gamma)`, `S_512=512*ordered`, `S_512=3072*c_3(Gamma)`, com divisibilidade por `122880` na formula de `K_5`; fatores errados `/512`, `/20` e uso da soma ordenada como nao orientada devem falhar nos casos nao nulos.
* **Implementacao/Teste:** Criados `teorias/normalizacao_global_s512_c3_gamma_k5_v1.md` e `validacoes/auditoria_normalizacao_global_s512_k5.py`; resultado salvo em `resultados/auditoria_normalizacao_global_s512_k5.txt`.
* **Arquivos:** `teorias/normalizacao_global_s512_c3_gamma_k5_v1.md`; `validacoes/auditoria_normalizacao_global_s512_k5.py`; `resultados/auditoria_normalizacao_global_s512_k5.txt`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 15 primos `p == 1 mod 4` ate `149`. As alternativas erradas foram refutadas em `11` casos nao nulos; `K_5` direto bateu nos primos `29,37,41,53`.
* **Status:** Normalizacao global local validada.
* **Motivo:** A auditoria separa tres fontes de erro comuns: fator `2^9`, fator de ordenacao dos triangulos e fator de incidencia para `K_5`.
* **Red Team:** A normalizacao nao prova originalidade historica; se a cadeia `S_512` for rebaixada, esta nota deve ser rebaixada junto.
* **Limitacao:** Contagem direta de `K_5` nao foi executada em todos os primos por custo; a precedencia historica segue em aberto.
* **Deve repetir?** Sim antes de qualquer artefato global ou mudanca no fator de incidencia.
* **Proximo passo:** Redigir status global tecnico da frente, separando fechado localmente, normalizado, pendente de precedencia e bloqueado para `c_6/W_3`.
* **Transferencia possivel:** Em `c_6/W_3`, exigir uma auditoria de normalizacao antes de procurar invariantes modulares.

## Exploracao Proativa

* **Resultado obtido:** A normalizacao local resistiu a fatores errados e ampliou a checagem ate `p=149`.
* **3 perguntas que ninguem fez:**
  1. A incidencia `/40` pode ser provada em uma nota puramente combinatoria curta, independente de `S_512`?
  2. O fato de `S_512` zerar para `p=13,17,29,37` pode ser usado como conjunto minimo de testes negativos para futuras formulas?
  3. Existe uma normalizacao analoga para `K_6(P_p)` que deve ser fixada antes de qualquer comparacao com `W_3`?
* **Conexao inesperada mais promissora:** O melhor proximo ganho pode ser uma prova curta de dupla contagem do fator `/40`, porque isso reduz risco na passagem para cliques globais.
* **Por que pode ser real:** O red team ja mostrou que `/20` dobra os casos nao nulos; logo a incidencia e ponto sensivel.
* **Teste minimo para verificar:** Escrever uma nota combinatoria isolada contando pares `(aresta, K_5)` em `P_p` e derivar `K_5=p(p-1)c_3(Gamma)/40`.
* **Custo estimado:** baixo.

---

## [26 Jul 2026] - Status global pos-fechamento 512

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 documental.
* **Hipotese:** A frente precisa de um status global que separe resultado local fechado, normalizacao validada, precedencia pendente e bloqueios para `c_6/W_3`, evitando promover originalidade.
* **Predicao:** O documento deve listar os artefatos centrais e apontar a proxima acao tecnica de maior risco residual.
* **Implementacao/Teste:** Criado `STATUS_GLOBAL_POS_512.md`; atualizado `SCHEDULER_PESQUISA.md`.
* **Arquivos:** `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** O status global registra `S_512`, `c_3(Gamma)=S_512/3072`, `K_5=p(p-1)S_512/122880`, blocos fechados, precedencia pendente e bloqueio de `c_6/W_3`.
* **Status:** Concluido como documento de controle. Nao e nova prova.
* **Motivo:** A frente agora tem cadeia local longa; sem uma separacao de status, ha risco de misturar fechamento local com originalidade historica ou desbloqueio indevido de `c_6/W_3`.
* **Red Team:** O documento marca explicitamente que ausencia de precedente direto no corpus local nao prova originalidade.
* **Limitacao:** Status documental; nao audita novamente as provas locais.
* **Deve repetir?** Sim apos qualquer retratacao, nova precedencia encontrada ou promocao global.
* **Proximo passo:** Provar combinatoriamente o fator de incidencia `/40` em `K_5=p(p-1)c_3(Gamma)/40`.
* **Transferencia possivel:** Usar o mesmo formato de status antes de qualquer retomada de `c_6/W_3`.

## Exploracao Proativa

* **Resultado obtido:** O maior risco residual imediato nao e a soma `S_512`, mas o fator combinatorio `/40` que conecta a estrutura local `Gamma` a `K_5`.
* **3 perguntas que ninguem fez:**
  1. O fator `/40` pode ser derivado apenas por transitividade afim, sem mencionar Paley alem da invariancia por quadrados?
  2. Existe um fator analogo para `K_6` que deve ser fixado antes de abrir `c_6/W_3`?
  3. A normalizacao local por aresta pode ser generalizada para outros subgrafos induzidos de Paley via estabilizadores?
* **Conexao inesperada mais promissora:** A prova de incidencia pode virar uma ferramenta reutilizavel para normalizar cliques maiores.
* **Por que pode ser real:** O erro `/20` ja apareceu como alternativa plausivel e foi refutado numericamente; isso indica que a normalizacao combinatoria merece prova isolada.
* **Teste minimo para verificar:** Escrever a dupla contagem de pares `(e,C)` onde `e` e aresta de `P_p` e `C` e `K_5` contendo `e`.
* **Custo estimado:** baixo.

---

## [26 Jul 2026] - Prova de incidencia do fator /40

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 local combinatorio.
* **Hipotese:** O fator `K_5(P_p)=p(p-1)c_3(Gamma)/40` decorre de dupla contagem de incidencias `(aresta,K_5)`, independentemente da formula `S_512`.
* **Predicao:** Deve valer `|E(P_p)|=p(p-1)/4`, cada aresta deve ter `c_3(Gamma)` extensoes para `K_5`, e cada `K_5` deve ser contado `10` vezes.
* **Implementacao/Teste:** Criados `teorias/prova_incidencia_k5_fator_40_v1.md` e `validacoes/auditoria_incidencia_k5_fator_40.py`; resultado salvo em `resultados/auditoria_incidencia_k5_fator_40.txt`; atualizado `STATUS_GLOBAL_POS_512.md`.
* **Arquivos:** `teorias/prova_incidencia_k5_fator_40_v1.md`; `validacoes/auditoria_incidencia_k5_fator_40.py`; `resultados/auditoria_incidencia_k5_fator_40.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` em 15 primos `p == 1 mod 4` ate `149`; uniformidade por aresta testada ate `p=61`; `K_5` direto bateu em `29,37,41,53`; fator `/20` refutado em `11` casos nao nulos.
* **Status:** Fator `/40` fechado localmente por prova combinatoria.
* **Motivo:** A prova conta `I={(e,C): e subset C}` por arestas e por cliques: `|I|=|E|c_3(Gamma)=10K_5`.
* **Red Team:** O erro `/20` corresponde a fator de incidencia incorreto; a prova usa arestas nao orientadas e depende de `p == 1 mod 4`.
* **Limitacao:** Nao define fatores analogos para `K_6+`; nao resolve precedencia historica.
* **Deve repetir?** Nao para `K_5`, salvo mudanca de definicao de `c_3(Gamma)` ou orientacao.
* **Proximo passo:** Atualizar status global e planejar auditoria de precedencia final para `K_5/c_3(Gamma)`.
* **Transferencia possivel:** A mesma dupla contagem deve ser derivada antes de normalizar qualquer `K_6` ou subestrutura condicionada em `c_6/W_3`.

## Exploracao Proativa

* **Resultado obtido:** O fator global de incidencia deixou de ser apenas red-team computacional e virou prova combinatoria isolada.
* **3 perguntas que ninguem fez:**
  1. Para `K_6`, qual e a estrutura local correta apos fixar uma aresta: `c_4` na vizinhanca comum ou uma condicao adicional?
  2. A transitividade afim por diferencas quadradas pode normalizar qualquer clique `K_k` em Paley por uma formula geral?
  3. A prova de incidencia pode ser escrita como lema reutilizavel para grafos de Cayley quadratico-residuais?
* **Conexao inesperada mais promissora:** Existe uma normalizacao geral por aresta para `K_k(P_p)` que pode impedir erros de fator em `c_6`.
* **Por que pode ser real:** Para `K_5`, a prova nao usou propriedades especificas dos tracos, apenas transitividade por arestas e dupla contagem.
* **Teste minimo para verificar:** Formular o caso geral `K_k = |E| c_{k-2}(Gamma_e)/binom(k,2)` quando a contagem local e uniforme.
* **Custo estimado:** baixo.

---

## [26 Jul 2026] - Plano final de auditoria de precedencia K5/c3/T5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 documental/bibliografico.
* **Hipotese:** Antes de qualquer linguagem de novidade, a frente precisa de um plano auditavel que separe precedencia direta, precedencia parcial, fontes incompletas e conclusoes proibidas para `K_5/c_3(Gamma)/T5`.
* **Predicao:** O plano deve apontar fontes negativas diretas, listar fontes de maior risco ainda incompletas e proibir explicitamente concluir originalidade por ausencia de precedente local.
* **Implementacao/Teste:** Criado `referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md`; criado e executado `validacoes/auditoria_plano_precedencia_final_k5_c3_t5.py`; resultado salvo em `resultados/auditoria_plano_precedencia_final_k5_c3_t5.txt`.
* **Arquivos:** `referencias/AUDITORIA_PRECEDENCIA_FINAL_K5_C3_T5_PLANO.md`; `validacoes/auditoria_plano_precedencia_final_k5_c3_t5.py`; `resultados/auditoria_plano_precedencia_final_k5_c3_t5.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A auditoria confirmou 13 arquivos obrigatorios presentes, zero marcadores ausentes e presenca dos alvos `K_5`, `c_3(Gamma)`, `S_512` e `T5` no plano.
* **Status:** Plano documental concluido; proxima tarefa desbloqueada e a transcricao seletiva de Katre-Rajwade 1985 em ordem `5`.
* **Motivo:** Katre-Rajwade 1985 e a fonte incompleta de maior risco para uma formula equivalente em notacao ciclotomica de ordem `5`.
* **Red Team:** A validacao nao executa OCR novo, busca externa nova nem conversao matematica de formulas ciclotomicas; portanto nao resolve originalidade.
* **Limitacao:** O resultado apenas torna a auditoria de precedencia operacional e rastreavel.
* **Deve repetir?** Sim se novas referencias forem adicionadas ou se algum fichamento for promovido/rebaixado.
* **Proximo passo:** Transcrever seletivamente Katre-Rajwade 1985 para ordem `5` e mapear notacao ciclotomica/Jacobi contra `K_5/c_3(Gamma)`.
* **Transferencia possivel:** O mesmo formato de auditoria bibliografica deve ser usado antes de qualquer alegacao futura em `c_6/W_3`.

## Exploracao Proativa

* **Resultado obtido:** A auditoria de precedencia agora tem uma fonte prioritaria e criterios de decisao explicitos.
* **3 perguntas que ninguem fez:**
  1. A formula `S_512` pode aparecer em Katre-Rajwade 1985 sem mencionar cliques, como combinacao de numeros ciclotomicos de ordem `5`?
  2. Existe uma mudanca de base entre masks booleanos dos `512` termos e a base `A_ij/J(i,j)` que torne a equivalencia pesquisavel mecanicamente?
  3. O termo `15T5` pode ser identificado como componente irreducivel de ordem `5`, enquanto o restante fica em ordens `2/4`?
* **Conexao inesperada mais promissora:** Uma tabela de conversao masks -> numeros ciclotomicos pode transformar a busca historica em teste exato, nao leitura manual.
* **Por que pode ser real:** As fontes Rajwade usam justamente a linguagem onde uma formula de Paley pode estar escondida sem a palavra `Paley`.
* **Teste minimo para verificar:** Depois da transcricao seletiva, construir um dicionario de simbolos de ordem `5` e tentar expressar `c_3(Gamma)` nessa base.
* **Custo estimado:** medio.

---

## [26 Jul 2026] - Transcricao seletiva Katre-Rajwade 1985 ordem 5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 documental/bibliografico.
* **Hipotese:** Katre-Rajwade 1985 pode conter uma precedencia indireta para `K_5/c_3(Gamma)` em linguagem de numeros ciclotomicos de ordem `5`, mas e necessario separar ordem ciclotomica de tamanho de clique.
* **Predicao:** A transcricao deve mostrar se a fonte fala de `K_5(P_p)`/triangulos em `Gamma`, ou apenas de numeros `A_ij` e somas de Jacobi `J(i,j)` para classes de quinta potencia.
* **Implementacao/Teste:** Criado `referencias/TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md`; criado e executado `validacoes/auditoria_transcricao_katre_rajwade_1985_ordem5.py`; resultado salvo em `resultados/auditoria_transcricao_katre_rajwade_1985_ordem5.txt`.
* **Arquivos:** `referencias/TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md`; `validacoes/auditoria_transcricao_katre_rajwade_1985_ordem5.py`; `resultados/auditoria_transcricao_katre_rajwade_1985_ordem5.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A auditoria confirmou marcadores de formulas de ordem `5`, distincao `p == 1 mod 5` versus `p == 1 mod 4`, e ausencia de linguagem proibida.
* **Status:** Sem precedente direto identificado nessa leitura seletiva; classificado como adjacencia ciclotomica/Jacobi relevante.
* **Motivo:** O `5` da fonte e ordem multiplicativa das classes ciclotomicas; o `5` de `K_5(P_p)` e tamanho da clique. A fonte nao menciona `K_5`, `c_3(Gamma)`, `S_512` como formula de Paley nem vizinhanca comum de aresta.
* **Red Team:** A conclusao negativa e local a esta leitura seletiva. Como a fonte cita Dickson 1935 para formulas completas de ordem `5`, ainda ha risco de precedencia parcial escondida em tabelas ciclotomicas classicas.
* **Limitacao:** Nao foi feita busca externa nova nem OCR completo de Dickson; a transcricao foi manual/seletiva sobre paginas renderizadas.
* **Deve repetir?** Sim se um OCR melhor ou a fonte de Dickson revelar tabela completa que permita conversao mecanica.
* **Proximo passo:** Buscar e fichar Dickson 1935, especialmente `Cyclotomy, higher congruences, and Waring's problem` e `Cyclotomy and trinomial congruences`.
* **Transferencia possivel:** Em `c_6/W_3`, separar sempre ordem ciclotomica/hipergeometrica de tamanho de clique antes de marcar precedencia.

## Exploracao Proativa

* **Resultado obtido:** A principal confusao terminologica foi isolada: ordem `5` ciclotomica nao implica precedencia direta para `K_5`.
* **3 perguntas que ninguem fez:**
  1. O `T5` do lab e melhor descrito como momento vertical de Legendre do que como objeto de ciclotomia de ordem `5`?
  2. Se restringirmos `p == 1 mod 20`, a formula de Paley pode ser expandida na base `A_ij` de ordem `5` e comparada com Dickson?
  3. Ha uma forma de provar incompatibilidade estrutural entre o espaco gerado por `A_ij` quinticos e o termo `T5(p)` para primos `p == 1 mod 4` mas `p != 1 mod 5`?
* **Conexao inesperada mais promissora:** A comparacao por classes de congruencia pode virar um red team de precedencia: uma formula que exige `p == 1 mod 5` nao pode explicar sozinha a cadeia global em todo `p == 1 mod 4`.
* **Por que pode ser real:** O dominio aritmetico das duas formulacoes e diferente; isso e uma obstrucao objetiva, nao apenas uma diferenca de notacao.
* **Teste minimo para verificar:** Listar primos `p == 1 mod 4` e `p != 1 mod 5` onde `S_512`/`K_5` e nao nulo; esses casos ficam fora do escopo de ciclotomia quintica classica.
* **Custo estimado:** baixo.

---

## [26 Jul 2026] - Busca Dickson 1935 ciclotomia ordem 5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico/documental.
* **Hipotese:** Dickson 1935 e a fonte primaria classica por tras das formulas de ordem `5` citadas por Katre-Rajwade 1985, mas isso deve ser registrado como precedencia ciclotomica parcial ate haver transcricao que conecte a `K_5/c_3(Gamma)`.
* **Predicao:** A busca deve localizar os artigos centrais, paginas/DOIs e classificar explicitamente que metadados nao bastam para precedencia direta.
* **Implementacao/Teste:** Criado `referencias/BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md`; criado e executado `validacoes/auditoria_busca_dickson_1935_cicotomia_ordem5.py`; resultado salvo em `resultados/auditoria_busca_dickson_1935_cicotomia_ordem5.txt`.
* **Arquivos:** `referencias/BUSCA_DICKSON_1935_CICLOTOMIA_ORDEM5.md`; `validacoes/auditoria_busca_dickson_1935_cicotomia_ordem5.py`; `resultados/auditoria_busca_dickson_1935_cicotomia_ordem5.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A auditoria confirmou os artigos `Cyclotomy and Trinomial Congruences`, `Cyclotomy, Higher Congruences, and Waring's Problem`, Parte II e `Cyclotomy When e Is Composite`, com DOIs JSTOR registrados e sem linguagem de precedencia direta.
* **Status:** Dickson 1935 localizado como precedencia parcial para ciclotomia de ordem `5`; ainda nao ha precedencia direta para `K_5/c_3(Gamma)`.
* **Motivo:** As fontes confirmam a cadeia historica de numeros ciclotomicos de ordem `5`, mas nao indicam nos metadados contagem de `K_5(P_p)`, triangulos em `Gamma`, `S_512` ou `T5(p)`.
* **Red Team:** Metadados nao substituem leitura do artigo; a conclusao negativa direta permanece provisoria ate obter PDF/texto ou transcricao.
* **Limitacao:** Nao foi baixado PDF local de Dickson nesta sessao; acesso pode depender de JSTOR/AMS/HathiTrust ou outra fonte externa.
* **Deve repetir?** Sim apos obter texto/PDF para fazer busca interna por formulas e termos.
* **Proximo passo:** Obter PDF/texto ou transcrever seletivamente Dickson 1935, priorizando `Cyclotomy and Trinomial Congruences` e `Cyclotomy, Higher Congruences, and Waring's Problem`.
* **Transferencia possivel:** Em futuras auditorias historicas, separar `fonte primaria localizada` de `precedencia direta convertida`.

## Exploracao Proativa

* **Resultado obtido:** A trilha historica agora tem uma dependência concreta: Dickson 1935, nao uma busca vaga por ciclotomia.
* **3 perguntas que ninguem fez:**
  1. A obstrucao `p == 1 mod 5` pode ser usada como teste rapido para rejeitar equivalencias globais que pretendam cobrir todo `p == 1 mod 4`?
  2. A passagem por ordem composta `e=20` em Dickson pode conectar simultaneamente residuos quadraticos e quinticos, criando risco real de equivalencia parcial?
  3. O termo `T5(p)` pode ser ausente da ciclotomia quintica classica por depender de uma familia eliptica, nao apenas de classes multiplicativas fixas?
* **Conexao inesperada mais promissora:** O artigo `Cyclotomy When e Is Composite` pode ser mais perigoso para precedencia do que o caso puramente quintico, porque `e=20` toca `p == 1 mod 4` e `p == 1 mod 5` ao mesmo tempo.
* **Por que pode ser real:** A formula do lab vive naturalmente em caracteres quadraticos, mas o termo `T5` pode exigir outra camada; ordem composta poderia misturar essas camadas.
* **Teste minimo para verificar:** Ao obter Dickson, buscar explicitamente por ordem `20`, composite `e`, e formulas que combinem quadratic/quintic periods.
* **Custo estimado:** medio.

---

## [26 Jul 2026] - Transcricao parcial Dickson 1935 ordem composta `e=20`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 documental/bibliografico.
* **Hipotese:** O artigo `Cyclotomy When e Is Composite` pode ser a fonte historica mais perigosa para precedencia parcial, porque o caso `e=20` mistura as ordens `4` e `5`.
* **Predicao:** Se houver risco, o texto deve mencionar explicitamente o caso `e=20` e somas/conjugados `R(m,n)`; se fosse precedente direto, deveria tambem mencionar algo convertivel a `K_5/c_3(Gamma)` ou a configuracoes de diferencas quadraticas.
* **Implementacao/Teste:** Criado `referencias/TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md`; criado e executado `validacoes/auditoria_transcricao_dickson_1935_composite_e20.py`; resultado salvo em `resultados/auditoria_transcricao_dickson_1935_composite_e20.txt`.
* **Arquivos:** `referencias/TRANSCRICAO_DICKSON_1935_COMPOSITE_E20.md`; `validacoes/auditoria_transcricao_dickson_1935_composite_e20.py`; `resultados/auditoria_transcricao_dickson_1935_composite_e20.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A auditoria confirmou `e=20`, listas de `R(1,j)`, `R(2,2)`, `R(2,4)`, `R(2,8)`, `R(4,4)`, `R(5,5)`, e a classificacao como adjacencia sem precedencia direta.
* **Status:** Dickson `e=20` transcrito parcialmente como adjacencia de ordem composta; artigos principais `T` e `D` ainda pendentes.
* **Motivo:** `e=20=lcm(4,5)` e a ordem composta natural para comparar camadas quadraticas/quarticas e quinticas.
* **Red Team:** O texto acessivel nao menciona `K_5(P_p)`, `c_3(Gamma)`, vizinhanca comum de aresta, `S_512` ou `T5(p)`; portanto nao pode ser promovido a precedencia direta.
* **Limitacao:** A transcricao veio de texto web acessivel do artigo composto; nao substitui PDF/transcricao dos artigos `T` e `D` de Dickson.
* **Deve repetir?** Sim apos obter os artigos principais ou uma fonte OCR melhor.
* **Proximo passo:** Obter texto de `Cyclotomy and Trinomial Congruences` e `Cyclotomy, Higher Congruences, and Waring's Problem`.
* **Transferencia possivel:** Para `c_6/W_3`, investigar ordens compostas antes de concluir que uma ordem primaria nao contem precedencia.

## Exploracao Proativa

* **Resultado obtido:** A ordem composta `20` foi confirmada como adjacencia relevante, mas nao como precedente direto.
* **3 perguntas que ninguem fez:**
  1. Em `p == 1 mod 20`, a formula `S_512` pode ser projetada no espaco gerado por constantes ciclotomicas de ordem `20`?
  2. O termo `T5(p)` fica invisivel em Dickson porque nao e uma constante ciclotomica fixa, mas um traco de familia eliptica variando com parametro?
  3. Existe uma obstrucao de dimensao: o espaco de constantes `(k,h)` de ordem `20` e grande o bastante para conter `S_512`, mas nao necessariamente com coeficientes naturais?
* **Conexao inesperada mais promissora:** Fazer uma comparacao de espacos em `p == 1 mod 20` pode transformar a pergunta de precedencia em algebra linear computavel.
* **Por que pode ser real:** Dickson formula constantes ciclotomicas por uma base `R(m,n)`; o lab tem uma expansao de caracteres. Ambas sao representacoes lineares sobre classes multiplicativas quando o modulo permite.
* **Teste minimo para verificar:** Para poucos primos `p == 1 mod 20`, calcular constantes ciclotomicas de ordem `20` e tentar ajustar `S_512` como combinacao linear estavel.
* **Custo estimado:** medio.

---

## [26 Jul 2026] - Auditoria de acesso Dickson 1935 artigos T/D

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico/documental.
* **Hipotese:** Os artigos principais `T` e `D` de Dickson 1935 podem ser a fonte necessaria para decidir precedencia ciclotomica, mas sem texto integral nao se deve concluir precedencia direta nem ausencia global.
* **Predicao:** A busca deve confirmar metadados e deixar claro se ha ou nao texto local suficiente para transcricao seletiva.
* **Implementacao/Teste:** Criado `referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md`; criado e executado `validacoes/auditoria_acesso_dickson_1935_t_d.py`; resultado salvo em `resultados/auditoria_acesso_dickson_1935_t_d.txt`.
* **Arquivos:** `referencias/AUDITORIA_ACESSO_DICKSON_1935_T_D.md`; `validacoes/auditoria_acesso_dickson_1935_t_d.py`; `resultados/auditoria_acesso_dickson_1935_t_d.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Metadados de `Cyclotomy and Trinomial Congruences` e `Cyclotomy, Higher Congruences, and Waring's Problem` foram confirmados; texto integral dos artigos `T` e `D` nao foi localizado no lab.
* **Status:** S1-225 marcada como `BLOCKED`, nao como falha matematica.
* **Motivo:** Repetir busca web por metadados nao aumenta rigor; a proxima acao util e obter acesso autorizado ou pivotar para teste algébrico local.
* **Red Team:** A auditoria proibe as duas conclusoes fortes: `Dickson contem precedente direto` e `Dickson nao contem precedente direto`.
* **Limitacao:** Sem PDF/texto integral, a cadeia historica segue parcialmente aberta.
* **Deve repetir?** Sim somente se houver nova fonte textual ou acesso autorizado.
* **Proximo passo:** Testar em `p == 1 mod 20` se `S_512` admite ajuste estavel por constantes ciclotomicas de ordem `20`.
* **Transferencia possivel:** Quando a bibliografia bloquear, criar teste de plausibilidade estrutural antes de insistir em busca textual repetida.

## Exploracao Proativa

* **Resultado obtido:** A frente ganhou um bloqueio bibliografico bem definido e uma rota computacional substituta.
* **3 perguntas que ninguem fez:**
  1. Uma combinacao linear de constantes ciclotomicas de ordem `20` que ajuste `S_512` em poucos primos seria evidência de precedencia possivel ou apenas tautologia de base?
  2. O ajuste deve exigir coeficientes pequenos/racionais estaveis para ser bibliograficamente plausivel?
  3. Se o ajuste falhar mesmo em `p == 1 mod 20`, isso enfraquece a rota Dickson sem precisar do PDF?
* **Conexao inesperada mais promissora:** Precedencia historica pode ser red-teamada por compressibilidade em uma base historica.
* **Por que pode ser real:** Dickson trabalha com constantes ciclotomicas; se a formula do lab for apenas uma reescrita dessa linguagem, deve haver alguma estabilidade na base correspondente.
* **Teste minimo para verificar:** Construir matriz de constantes `(i,j)` de ordem `20` em primos `p == 1 mod 20` e procurar coeficientes independentes de `p` para `S_512`.
* **Custo estimado:** medio.

---

## [26 Jul 2026] - Red team da base ciclotomica de ordem 20 para S512

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 computacional/bibliografico.
* **Hipotese:** Se a formula `S_512` for apenas uma reescrita linear simples de constantes ciclotomicas historicas de ordem `20`, entao em `p == 1 mod 20` deve existir ajuste exato e estavel por orbitas gerador-invariantes de `A_ij`.
* **Predicao:** Os alvos `T5`, `S_512` ou `S_512` mais colunas polinomiais/u devem ajustar exatamente no treino e continuar com zero erro fora da amostra.
* **Implementacao/Teste:** Criados `teorias/red_team_base_ciclotomica_ordem20_s512_v1_beta.md` e `validacoes/auditoria_s512_base_ciclotomica_ordem20.py`; resultado salvo em `resultados/auditoria_s512_base_ciclotomica_ordem20.txt`.
* **Arquivos:** `teorias/red_team_base_ciclotomica_ordem20_s512_v1_beta.md`; `validacoes/auditoria_s512_base_ciclotomica_ordem20.py`; `resultados/auditoria_s512_base_ciclotomica_ordem20.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` como red team; conclusao `REFUTADO_NESTE_MODELO`. Foram usados 43 primos `p == 1 mod 20` ate `2441`, 18 orbitas de ordem `20`, treino 25 e teste 18. Os tres modelos falharam ja no ajuste exato de treino.
* **Status:** Rota linear gerador-invariante por `A_ij` de ordem `20` rebaixada como improvavel.
* **Motivo:** Nem `T5`, nem `S_512`, nem `S_512` com `1,p,p^2,p^3,u,up` foram compressiveis nessa base reduzida.
* **Red Team:** A reducao por orbitas evita o falso positivo de 400 variaveis para poucos primos. A refutacao vale apenas para o modelo linear agregado; nao exclui formulas nao lineares em Jacobi sums nem substitui a leitura textual de Dickson.
* **Limitacao:** Amostra pequena R1; escopo restrito a `p == 1 mod 20`; nao resolve precedencia historica.
* **Deve repetir?** Sim se houver uma base historica mais fiel aos `R(m,n)` de Dickson ou acesso aos artigos `T/D`.
* **Proximo passo:** Revisar se `S_512` pode ser promovido com menos dependencias beta e red team de normalizacao atualizado.
* **Transferencia possivel:** Para `c_6/W_3`, qualquer alegacao de equivalencia com base historica deve passar por treino/teste e reducao de simetrias antes de virar narrativa.

## Exploracao Proativa

* **Resultado obtido:** Uma rota de precedencia linear simples via ciclotomia de ordem `20` foi enfraquecida computacionalmente.
* **3 perguntas que ninguem fez:**
  1. O termo `T5` pode ser detectado por uma base nao linear de produtos de `A_ij`, indicando que a obstrucao e grau, nao linguagem?
  2. A falha de ajuste linear sugere que `T5` vive em uma camada de motivos/Legendre que nao e capturada por constantes ciclotomicas de dois pontos?
  3. Existe uma decomposicao espectral dos `512` masks que separa automaticamente componentes de dois pontos (`A_ij`) e componentes de familia eliptica?
* **Conexao inesperada mais promissora:** A filtragem por grau de interacao pode ser mais informativa que a busca por autores: `A_ij` captura dois pontos; `K_5/c_3` depende de configuracao de cinco pontos.
* **Por que pode ser real:** O teste linear falhou mesmo quando permitiu a parte polinomial/u; o obstaculo restante e o componente `T5`.
* **Teste minimo para verificar:** Construir features de segunda ordem em orbitas `A_ij` e testar se `T5` aparece, com regularizacao forte e validação fora da amostra.
* **Custo estimado:** medio.

---

## [26 Jul 2026] - Auditoria de promocao S512/c3/K5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 documental de promocao; decisao sobre classificacao local.
* **Hipotese:** O pacote atual talvez permitisse promover toda a cadeia `S_512 -> c_3(Gamma) -> K_5` a R3 local, mas isso precisava ser auditado contra os status reais dos artefatos.
* **Predicao:** Se ainda houver normalizacao central rotulada R2, a cadeia nao deve ser promovida como R3 homogenea sem nota `v2`.
* **Implementacao/Teste:** Criados `teorias/auditoria_promocao_s512_c3_k5_v1.md` e `validacoes/auditoria_promocao_s512_c3_k5.py`; resultado salvo em `resultados/auditoria_promocao_s512_c3_k5.txt`. A varredura mecanica de dependencias foi delegada a subagente explorador.
* **Arquivos:** `teorias/auditoria_promocao_s512_c3_k5_v1.md`; `validacoes/auditoria_promocao_s512_c3_k5.py`; `resultados/auditoria_promocao_s512_c3_k5.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Decisao conservadora auditavel: `S_512` bruto R3 local, normalizacao `S_512 -> c_3(Gamma)` R2/R3 mista, incidencia `/40` R3 local.
* **Status:** S1-227 concluida sem superpromocao.
* **Motivo:** A normalizacao antiga ainda se autodeclara R2; embora tenha auditoria e red team positivos, o protocolo de versionamento pede uma normalizacao `v2` antes de declarar R3 homogeneo para a composicao final.
* **Red Team:** A auditoria preserva precedencia historica como aberta e nao autoriza linguagem de originalidade.
* **Limitacao:** Auditoria documental; nao reabre cada prova local dos 512 masks.
* **Deve repetir?** Sim apos criar normalizacao `v2` ou se algum bloco da cadeia for retratado.
* **Proximo passo:** Redigir normalizacao `v2` incorporando `S_512=512*soma_ordenada`, `soma_ordenada=6c_3(Gamma)`, red teams de fatores e incidencia `/40`.
* **Transferencia possivel:** Para `c_6/W_3`, nao promover cadeia composta como R3 se um elo central ainda estiver rotulado R2.

## Exploracao Proativa

* **Resultado obtido:** A frente evitou uma promocao excessiva e isolou exatamente o elo que precisa de versao nova.
* **3 perguntas que ninguem fez:**
  1. A normalizacao `v2` pode ser escrita como lema geral de cliques em grafos de Cayley por incidencia de arestas?
  2. O mesmo padrao de auditoria pode detectar elos R2 escondidos em cadeias longas de `c_6/W_3` antes de gerar artefatos finais?
  3. A separacao entre formula bruta, normalizacao e precedencia deveria virar tabela obrigatoria em toda descoberta de contagem de cliques?
* **Conexao inesperada mais promissora:** A maior fragilidade atual nao e matematica, mas de governanca de status: resultados fortes podem ficar presos por notas antigas com status conservador.
* **Por que pode ser real:** O subagente encontrou que a normalizacao ainda carregava rótulo R2 apesar de provas posteriores; isso e risco de documentacao, nao de calculo.
* **Teste minimo para verificar:** Criar a normalizacao `v2` e auditar se todos os seus elos apontam para artefatos `PASSOU`.
* **Custo estimado:** baixo.

---

## [27 Jul 2026] - Normalizacao v2 de S512/c3/K5

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 local de normalizacao/composicao; precedencia historica fora do escopo.
* **Hipotese:** A cadeia `S_512 -> c_3(Gamma) -> K_5(P_p)` pode ser promovida localmente se a nota `v2` incorporar o fechamento dos `512` masks, o red team de fatores, e a prova independente de incidencia `/40`.
* **Predicao:** A auditoria v2 deve confirmar `ordered=6c_3(Gamma)`, `S_512=512*ordered`, `S_512=3072c_3(Gamma)`, `K_5=p(p-1)S_512/122880`, e refutar `/512`, `/20` e soma ordenada como `c_3` nos casos nao nulos.
* **Implementacao/Teste:** Criados `teorias/normalizacao_global_s512_c3_gamma_k5_v2.md` e `validacoes/auditoria_normalizacao_global_s512_k5_v2.py`; resultado salvo em `resultados/auditoria_normalizacao_global_s512_k5_v2.txt`.
* **Arquivos:** `teorias/normalizacao_global_s512_c3_gamma_k5_v2.md`; `validacoes/auditoria_normalizacao_global_s512_k5_v2.py`; `resultados/auditoria_normalizacao_global_s512_k5_v2.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A auditoria v2 encontrou `bases_PASSOU=3/3`, validou 15 primos `p == 1 mod 4` ate `149`, conferiu contagem direta de `K_5` nos primos pequenos disponiveis, e refutou as tres normalizacoes erradas em `11` casos nao nulos.
* **Status:** `S_512` bruto R3 local, incidencia `/40` R3 local, normalizacao/composicao `S_512 -> c_3(Gamma) -> K_5` agora R3 local.
* **Motivo:** A antiga nota v1 ja tinha a matematica central, mas se autodeclarava R2. A v2 consolida elos posteriores e torna a classificacao coerente com as auditorias.
* **Red Team:** A nota v2 proibe linguagem de originalidade, separa precedencia historica da normalizacao local, e documenta os fatores errados `/512`, `/20` e soma ordenada como riscos explicitamente refutados.
* **Limitacao:** Nao prova precedencia historica nem originalidade; nao desbloqueia `c_6/W_3`; a contagem direta de `K_5` segue limitada a primos pequenos por custo.
* **Deve repetir?** Sim se qualquer artefato-base dos `512` masks, red team de normalizacao ou incidencia `/40` for alterado.
* **Proximo passo:** Buscar por `K_4(G_2(q))` e `four cliques in quadratic-residue induced subgraph` como possivel precedencia historica equivalente a uma normalizacao global de `K_5(P_p)`.
* **Transferencia possivel:** Para `c_6/W_3`, manter separadas formula bruta, normalizacao, incidencia e precedencia antes de qualquer promocao R3.

## Exploracao Proativa

* **Resultado obtido:** A normalizacao/composicao `S_512 -> c_3(Gamma) -> K_5` foi promovida localmente a R3 sem promover originalidade.
* **3 perguntas que ninguem fez:**
  1. Existe uma versao geral de incidencia `K_{r+2}=|E|c_r(Gamma_e)/binom(r+2,2)` em grafos de Cayley quadraticos que antecipe a normalizacao de `c_6`?
  2. A busca historica deve procurar diretamente `K_5(P_p)` ou procurar o objeto isomorfo `K_4(G_2(q))` em subgrafo de vizinhos comuns?
  3. A falha do fator `/20` pode indicar que alguns precedentes historicos contam cliques orientados, exigindo uma tabela de conversao de orientacao antes de comparar formulas?
* **Conexao inesperada mais promissora:** A chave bibliografica pode nao ser `K_5(P_p)`, mas `four cliques in the common-neighbor graph of a quadratic residue edge`.
* **Por que pode ser real:** A prova de incidencia mostra que `K_5(P_p)` e determinado por triangulos em uma vizinhanca comum; uma fonte externa pode formular o mesmo objeto sem mencionar `K_5`.
* **Teste minimo para verificar:** Buscar e fichar ocorrencias de `K_4(G_2(q))`, `four cliques`, `common neighbours`, `quadratic residue graph` e comparar normalizacoes orientadas/nao orientadas.
* **Custo estimado:** medio.

---

## [27 Jul 2026] - Busca estrutural `K_4(G_2(q))` para `K_5(P_q)`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico/computacional.
* **Hipotese:** A literatura pode formular a mesma normalizacao de `K_5(P_q)` como contagem de `K_4` no subgrafo `G_2(q)` induzido pelos quadrados nao nulos.
* **Predicao:** Se a equivalencia estrutural existir, deve haver uma relacao do tipo `K_5(P_q)=q/5 K_4(G_2(q))`; localmente, isso deve implicar `K_4(G_2(p))=(p-1)S_512/24576`.
* **Implementacao/Teste:** Criado `referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md`; criado e executado `validacoes/auditoria_k4_g2q_equivalencia_k5.py`; resultado salvo em `resultados/auditoria_k4_g2q_equivalencia_k5.txt`.
* **Arquivos:** `referencias/BUSCA_K4_G2Q_FOUR_CLIQUES_2026-07-27.md`; `validacoes/auditoria_k4_g2q_equivalencia_k5.py`; `resultados/auditoria_k4_g2q_equivalencia_k5.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A fonte Atanasov-Budden-Huyck-Wage foi localizada como precedencia estrutural para `K_{n+1}(G)=q/(n+1)K_n(G_2)`. A auditoria validou em 15 primos que `K_5(P_p)=p/5*K_4(G_2(p))` e `K_4(G_2(p))=(p-1)S_512/24576`; contagem direta de `K_5` foi conferida em 4 primos.
* **Status:** S1-229 concluida como precedencia estrutural, nao como precedencia direta da formula fechada.
* **Motivo:** A equivalencia mostra que buscar `K_4(G_2(q))` e a rota bibliografica correta para comparar com `K_5(P_q)`.
* **Red Team:** A fonte nao menciona `S_512`, `c_3(Gamma)` ou `T5(p)`; portanto nao autoriza declarar que a formula local foi encontrada na literatura.
* **Limitacao:** Nao foi localizada nesta sessao uma formula fechada externa para `K_4(G_2(q))`.
* **Deve repetir?** Sim, com consulta direcionada por `4-cliques`, `complete subgraphs`, `G_2(q)`, `nonzero squares` e `quadratic residue graph`.
* **Proximo passo:** Buscar formula fechada externa para `K_4(G_2(q))` e comparar normalizacao, orientacao e parametros aritmeticos contra `u_p,T5(p)`.
* **Transferencia possivel:** Para futuras formulas de `c_6/W_3`, procurar primeiro formulacoes equivalentes por subgrafos induzidos antes de procurar apenas a notacao interna do lab.

## Exploracao Proativa

* **Resultado obtido:** A cadeia local ganhou uma descricao externa equivalente: `K_5(P_q)` e `K_4(G_2(q))` sao o mesmo problema apos normalizacao por vertices.
* **3 perguntas que ninguem fez:**
  1. Uma formula de `K_4(G_2(q))` pode estar escondida em artigos sobre subgrafos completos de `G_k(q)` sem qualquer mencao a grafos de Paley completos?
  2. A normalizacao `K_4(G_2)=(p-1)c_3(Gamma)/8` fornece uma via mais curta para provar integridade/divisibilidade de `S_512`?
  3. Para `c_6`, o objeto externo natural seria `K_5(G_2(q))`, nao `K_6(P_q)` diretamente?
* **Conexao inesperada mais promissora:** A busca de precedencia deve trocar o alvo textual de `K_5(P_p)` para `K_4(G_2(q))`, pois esse e o objeto que a literatura ja nomeia.
* **Por que pode ser real:** A equivalencia geral `K_{n+1}(G)=q/(n+1)K_n(G_2)` e exatamente a conversao de ancorar um vertice em `0`.
* **Teste minimo para verificar:** Procurar artigos que computam `K_4(G_2(q))` ou `K_n(G_k(q))` para `n=4,k=2`, e comparar a formula com `(p-1)S_512/24576`.
* **Custo estimado:** medio.

---

## [27 Jul 2026] - Busca de formula externa para `K_4(G_2(q))`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico/documental.
* **Hipotese:** A fonte Atanasov-Budden-Lambert-Murphy-Penland, ou uma formulacao proxima, poderia conter uma formula fechada para `K_4(G_2(q))`, equivalente a `K_5(P_q)`.
* **Predicao:** Se a formula fechada externa estiver nessa fonte, a enumeracao deveria ir alem de `K_3(G_2(q))` e declarar explicitamente `K_4(G_2(q))` ou, pela equivalencia, `K_5(G(q))`.
* **Implementacao/Teste:** Criado `referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md`; criado e executado `validacoes/auditoria_busca_formula_k4_g2q.py`; resultado salvo em `resultados/auditoria_busca_formula_k4_g2q.txt`.
* **Arquivos:** `referencias/BUSCA_FORMULA_K4_G2Q_2026-07-27.md`; `validacoes/auditoria_busca_formula_k4_g2q.py`; `resultados/auditoria_busca_formula_k4_g2q.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` como auditoria documental negativa parcial. A fonte ABLMP enumera `K_3(G_2(q))`, equivalente a `K_4(G(q))`; nao foi localizada ali uma formula para `K_4(G_2(q))`, equivalente a `K_5(G(q))`.
* **Status:** S1-230 concluida sem precedente direto de formula fechada.
* **Motivo:** A diferenca de um nivel de clique e critica: `K_3(G_2)->K_4(G)` e precedencia para o caso quartico, nao para a formula local quintica.
* **Red Team:** A auditoria proibe declarar que a formula externa de `K_4(G_2(q))` foi encontrada; permite apenas dizer que ha precedencia estrutural/metodologica.
* **Limitacao:** Busca web parcial; nao varreu ainda citacoes, MathSciNet/Zentralblatt, nem PDFs derivados.
* **Deve repetir?** Sim, com foco em citacoes de ABLMP e trabalhos que estendam `K_n(G_k(q))`.
* **Proximo passo:** Varrer citacoes e fontes derivadas de Atanasov-Budden-Lambert-Murphy-Penland para `K_4(G_2(q))`.
* **Transferencia possivel:** Para `c_6/W_3`, a diferenca entre `K_r(G_2)` e `K_{r+1}(G)` deve ser rastreada explicitamente para evitar precedencia deslocada por um nivel.

## Exploracao Proativa

* **Resultado obtido:** A busca eliminou uma falsa promocao: ABLMP cobre `K_3(G_2)`/`K_4(G)`, nao `K_4(G_2)`/`K_5(G)`.
* **3 perguntas que ninguem fez:**
  1. A literatura posterior pode ter parado em `K_3(G_2)` porque `K_4(G_2)` ja exige a mesma camada eliptica `T5` observada no lab?
  2. A ausencia de `K_4(G_2)` em ABLMP e um indicador de que o salto `K_4 -> K_5` e exatamente onde entra uma familia eliptica, nao apenas Jacobi sums quarticos?
  3. Uma busca por citacoes de Greene-Stanton/Evans-Pulham-Sheehan pode revelar tentativas nao Paley de calcular o mesmo `3F2` elevado ao proximo nivel?
* **Conexao inesperada mais promissora:** O bloqueio bibliografico pode coincidir com um bloqueio matematico real: `K_4(G_2)` talvez seja o primeiro caso que exige `T5`.
* **Por que pode ser real:** A fonte usa hipergeometricas para triangulos em `G_2`; o proximo nivel adiciona uma variavel e coincide com o objeto `T5` do lab.
* **Teste minimo para verificar:** Buscar citacoes de ABLMP e Greene-Stanton com termos `K_4(G_2)`, `4-cliques`, `G_k(q)` e `hypergeometric finite fields`.
* **Custo estimado:** medio.

---

## [28 Jul 2026] - Varredura de citacoes ABLMP e colisao de notacao `G_2(q)`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico/documental.
* **Hipotese:** Fontes derivadas de ABLMP poderiam conter uma extensao de `K_3(G_2(q))` para `K_4(G_2(q))`, mas ha risco de confundir notacoes de `G_2(q)`.
* **Predicao:** Se uma fonte usa `Γ(2,q)` ou `G_2(q)` para o grafo de Paley completo em `F_q`, entao uma formula para `K_4` nessa fonte nao e precedencia direta para o `G_2(q)` induzido nos quadrados de ABLMP.
* **Implementacao/Teste:** Criado `referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md`; criado e executado `validacoes/auditoria_varredura_citacoes_ablmp_k4_g2q.py`; resultado salvo em `resultados/auditoria_varredura_citacoes_ablmp_k4_g2q.txt`.
* **Arquivos:** `referencias/VARREDURA_CITACOES_ABLMP_K4_G2Q_2026-07-28.md`; `validacoes/auditoria_varredura_citacoes_ablmp_k4_g2q.py`; `resultados/auditoria_varredura_citacoes_ablmp_k4_g2q.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A varredura nao encontrou formula fechada externa para `K_4(G_2(q))` no sentido ABLMP, mas identificou colisao critica: `Γ(2,q)`/`G_2(q)` em Dawsey-McCarthy/Gallo-Videla pode ser o grafo de Paley completo, nao o subgrafo induzido nos quadrados.
* **Status:** S1-231 concluida como busca negativa parcial e red team de notacao.
* **Motivo:** A colisao de notacao e suficiente para impedir promocao indevida de precedencia.
* **Red Team:** Formulas para `K_4(Γ(2,q))` contam `K_4(P_q)`; o lab precisa de `K_4(G_2(q) induzido)`, equivalente a `K_5(P_q)`.
* **Limitacao:** Busca web parcial; falta base formal de citacoes e PDFs completos.
* **Deve repetir?** Sim, com termos sem notacao ambigua.
* **Proximo passo:** Buscar precedencia usando descricoes textuais sem `G_2(q)`: `4-cliques in the subgraph induced by nonzero squares`, `complete subgraphs in the square-induced Paley subgraph`, `cliques in the induced subgraph on quadratic residues`.
* **Transferencia possivel:** Em `c_6/W_3`, qualquer comparacao bibliografica deve primeiro fixar se a notacao externa se refere ao grafo completo, a subgrafo induzido, ou a vizinhanca comum.

## Exploracao Proativa

* **Resultado obtido:** A frente ganhou um red team de notacao que evita um falso positivo de precedencia.
* **3 perguntas que ninguem fez:**
  1. Quantas formulas aparentemente relacionadas a `K_5` sao apenas formulas de `K_4(P_q)` deslocadas por notacao?
  2. A literatura de aneis locais pode conter `K_4` de blow-ups de Paley, mas nunca tocar o subgrafo induzido nos quadrados?
  3. Uma tabela de equivalencias de notacao `G_k`, `Γ(k,q)`, `G_k(q)` reduziria falsos positivos em toda a frente?
* **Conexao inesperada mais promissora:** O melhor proximo termo de busca nao e simbolico; e textual e sem notacao ambigua.
* **Por que pode ser real:** Simbolos como `G_2(q)` mudam de significado entre autores, enquanto "subgraph induced by nonzero squares" fixa o objeto.
* **Teste minimo para verificar:** Rodar busca web por frases textuais e auditar se cada fonte define o conjunto de vertices como `F_q`, `F_q^{*2}` ou vizinhanca comum.
* **Custo estimado:** medio.

---

## [28 Jul 2026] - Busca textual sem notacao ambigua para `K_4(G_2)` induzido

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 bibliografico/documental.
* **Hipotese:** Usar termos textuais sem `G_2(q)` poderia localizar uma formula externa para `K_4` no subgrafo induzido pelos quadrados que as buscas simbolicas perderam por colisao de notacao.
* **Predicao:** Uma fonte relevante deveria mencionar `4-cliques`, `complete subgraphs` ou `cliques` no subgrafo induzido por residuos quadraticos/quadrados nao nulos, nao apenas no grafo de Paley completo.
* **Implementacao/Teste:** Criado `referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md`; criado e executado `validacoes/auditoria_busca_termos_sem_notacao_k4_g2q.py`; resultado salvo em `resultados/auditoria_busca_termos_sem_notacao_k4_g2q.txt`.
* **Arquivos:** `referencias/BUSCA_TERMOS_SEM_NOTACAO_K4_G2Q_2026-07-28.md`; `validacoes/auditoria_busca_termos_sem_notacao_k4_g2q.py`; `resultados/auditoria_busca_termos_sem_notacao_k4_g2q.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` como busca negativa parcial auditada. A busca textual retornou fontes sobre `K_4(P_q)`, clique number, exemplos Ramsey-Paley pequenos e propriedades pseudoaleatorias, mas nao uma formula fechada para `K_4(G_2(q))` induzido nos quadrados.
* **Status:** S1-232 concluida; precedencia direta continua nao encontrada no corpus auditado.
* **Motivo:** Termos sem notacao ambigua reduziram o risco de falso positivo, mas nao revelaram uma fonte direta.
* **Red Team:** A nota explicita que a busca parcial nao prova ausencia historica global e nao prova originalidade.
* **Limitacao:** Busca textual web parcial; nao substitui MathSciNet/Zentralblatt, PDFs sem OCR ou notacao puramente ciclotomica/hipergeometrica.
* **Deve repetir?** Apenas se houver acesso autorizado a bases bibliograficas fechadas ou novas referencias.
* **Proximo passo:** Consolidar a precedencia conservadora de `K_5/c_3/T5`: precedencia estrutural sim, formula fechada direta nao encontrada no corpus auditado, originalidade nao provada.
* **Transferencia possivel:** Para `c_6/W_3`, buscar precedencia por descricao textual do objeto antes de buscar apenas simbolos.

## Exploracao Proativa

* **Resultado obtido:** Tres camadas de busca externa (`K_4(G_2)`, citacoes, termos textuais) nao encontraram formula fechada direta para o objeto equivalente a `K_5(P_q)`.
* **3 perguntas que ninguem fez:**
  1. O pacote de precedencia deve virar uma tabela de "objeto encontrado / objeto alvo / diferenca de nivel" para impedir regressao futura?
  2. A ausencia repetida em buscas textuais indica que a proxima evidencia de precedencia provavelmente sera ciclotomica/hipergeometrica, nao grafica?
  3. Para preparar `c_6`, a busca externa deve mirar `K_5` no subgrafo induzido por quadrados, que seria o analogo de `K_6(P_q)`?
* **Conexao inesperada mais promissora:** A rota grafica externa parece saturada; a rota restante de precedencia e por linguagem de somas de caracteres.
* **Por que pode ser real:** As fontes graficas param em `K_3(G_2)`/`K_4(P_q)`; o proximo nivel parece exigir a camada aritmetica `T5`.
* **Teste minimo para verificar:** Consolidar o dossie de precedencia e marcar buscas grafico-textuais repetidas como baixo rendimento, preservando a rota ciclotomica/hipergeometrica para acesso manual.
* **Custo estimado:** baixo.

---

## [28 Jul 2026] - Consolidacao conservadora de precedencia `K_5/c_3/T5`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 documental no corpus auditado.
* **Hipotese:** A etapa automatica de precedencia ja tem evidencias suficientes para uma consolidacao conservadora: precedencia estrutural sim, formula fechada direta nao encontrada, originalidade nao provada.
* **Predicao:** Uma auditoria documental deve encontrar as bases `PASSOU`, preservar a equivalencia estrutural `K_5(P_q)=q/5 K_4(G_2(q))`, e impedir claims de originalidade ou ausencia historica global.
* **Implementacao/Teste:** Criado `referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md`; criado e executado `validacoes/auditoria_consolidacao_precedencia_k5_c3_t5.py`; resultado salvo em `resultados/auditoria_consolidacao_precedencia_k5_c3_t5.txt`.
* **Arquivos:** `referencias/CONSOLIDACAO_PRECEDENCIA_K5_C3_T5_2026-07-28.md`; `validacoes/auditoria_consolidacao_precedencia_k5_c3_t5.py`; `resultados/auditoria_consolidacao_precedencia_k5_c3_t5.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A auditoria encontrou `7/7` bases com `PASSOU`, `missing_required=[]`, `dangerous_originality_claim=False`, `dangerous_global_absence_claim=False`.
* **Status:** S1-233 concluida; precedencia direta permanece nao encontrada no corpus auditado; originalidade permanece nao provada.
* **Motivo:** Continuar repetindo busca web grafica/textual tem baixo rendimento sem novas fontes; a frente precisa voltar para testes matematicos ou acesso bibliografico manual.
* **Red Team:** A nota explicita risco de falso positivo (`K_4(P_q)` confundido com `K_4(G_2(q))`) e falso negativo (PDF sem OCR, MathSciNet/Zentralblatt, notacao ciclotomica ou hipergeometrica).
* **Limitacao:** R2 documental; nao substitui revisao bibliografica completa em bases fechadas.
* **Deve repetir?** Nao automaticamente. Repetir apenas com nova fonte, acesso autorizado a base bibliografica ou PDF/OCR adicional.
* **Proximo passo:** Definir metrica nao-`T5` para reavaliar a anomalia mod 7, ou preparar os gates de `c_6/W_3`.
* **Transferencia possivel:** Para `c_6/W_3`, criar uma consolidacao de precedencia separando objeto, notacao externa, equivalencia estrutural e formula direta antes de qualquer claim.

## Exploracao Proativa

* **Resultado obtido:** A pesquisa tem agora um dossie de precedencia conservador e auditado.
* **3 perguntas que ninguem fez:**
  1. A anomalia mod 7 deve ser abandonada se nenhuma metrica residual sobreviver fora de `T5`?
  2. O gate de `c_6/W_3` deve exigir uma tabela de normalizacao semelhante a `K_5 -> K_4(G_2)` antes de qualquer experimento?
  3. A rota ciclotomica/hipergeometrica pode ser reativada automaticamente se aparecer uma fonte que calcule momentos de ordem 4 em subgrafos induzidos?
* **Conexao inesperada mais promissora:** A melhor economia agora e parar a busca externa automatica e transformar a anomalia mod 7 em uma hipotese testavel ou descartavel.
* **Por que pode ser real:** O red team anterior ja falhou em `T5`; se uma metrica independente nao existir, mod 7 nao deve guiar `c_6`.
* **Teste minimo para verificar:** Escrever uma metrica residual nao-`T5`, com criterio de morte explicito, e auditar contra shuffle/controles.
* **Custo estimado:** baixo.

---

## [28 Jul 2026] - Metrica nao-`T5` para anomalia mod 7

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 documental/metodologico.
* **Hipotese:** A anomalia mod 7 so pode continuar como motivacao se houver uma metrica independente de `T5` com predicao testavel; reparametrizacoes de `S_512/c_3/K_5/K_4(G_2)` nao contam.
* **Predicao:** Se nao houver metrica independente, a auditoria deve vetar `S_512`, `c_3(Gamma)`, `K_5(P_p)` e `K_4(G_2(p))` como metricas nao-`T5`, pois todas sao equivalentes a `T5` apos controlar `p,u`.
* **Implementacao/Teste:** Criado `red_team/metrica_nao_t5_anomalia_mod7_v1.md`; criado e executado `validacoes/auditoria_metrica_nao_t5_anomalia_mod7.py`; resultado salvo em `resultados/auditoria_metrica_nao_t5_anomalia_mod7.txt`.
* **Arquivos:** `red_team/metrica_nao_t5_anomalia_mod7_v1.md`; `validacoes/auditoria_metrica_nao_t5_anomalia_mod7.py`; `resultados/auditoria_metrica_nao_t5_anomalia_mod7.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A auditoria confirmou: `red_team_T5_falhou=True`, `irregularidade_gamma_inconclusiva=True`, `normalizacao_v2_PASSOU=True`, `k4_g2_equivalencia_PASSOU=True`, `dangerous_global_absence_claim=False`.
* **Status:** S1-234 concluida; nenhuma metrica nao-`T5` admissivel foi fixada.
* **Motivo:** `S_512`, `c_3(Gamma)`, `K_5(P_p)` e `K_4(G_2(p))` carregam a mesma informacao de `T5` depois de descontar `p,u`; usa-las seria tautologico.
* **Red Team:** A decisao abandona a anomalia mod 7 como motivacao ativa, mas nao afirma ausencia global de fenomenos mod 7.
* **Limitacao:** R1 metodologico; uma metrica futura independente pode reabrir a hipotese.
* **Deve repetir?** Nao automaticamente. Repetir apenas se surgir uma metrica independente de `T5` com predicao antes do teste.
* **Proximo passo:** Preparar gates de `c_6/W_3` antes de qualquer regressao/LLL/orbitas.
* **Transferencia possivel:** Para `c_6/W_3`, vetar reparametrizacoes tautologicas antes de medir congruencias.

## Exploracao Proativa

* **Resultado obtido:** A anomalia mod 7 foi removida da fila ativa por falta de metrica independente.
* **3 perguntas que ninguem fez:**
  1. O primeiro gate de `c_6/W_3` deve ser puramente negativo: provar que o candidato nao e polinomio disfarçado em `p`?
  2. A normalizacao de `W_3` deve ser definida antes de qualquer busca de congruencia, para evitar repetir o erro de `T5`?
  3. A coordenada transversal de Kovacikova pode virar uma metrica independente apenas se tiver definicao combinatoria direta e escala propria?
* **Conexao inesperada mais promissora:** O proximo avanco nao e outro teste estatistico; e um protocolo de admissibilidade para candidatos de `c_6/W_3`.
* **Por que pode ser real:** O historico do lab tem retratacao por tautologia em `c_7`; o scheduler ja exige detector antes de regressao.
* **Teste minimo para verificar:** Criar checklist executavel dos gates de `c_6/W_3` e auditar que qualquer tarefa futura aponta para ele.
* **Custo estimado:** baixo.

---

## [28 Jul 2026] - Gates operacionais de `c_6/W_3`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 metodologico.
* **Hipotese:** Antes de qualquer regressao, LLL, orbitas ou narrativa modular para `c_6/W_3`, a frente precisa de gates executaveis que bloqueiem tautologia, sobreajuste e normalizacao herdada indevida.
* **Predicao:** A auditoria deve confirmar que os gates citam tautologia, indices `X_k`, normalizacao propria, contagem bruta independente, baselines aritmeticos e proximo passo limitado a incidencia `/60`.
* **Implementacao/Teste:** Criado `teorias/gates_c6_w3_v1.md`; criado e executado `validacoes/auditoria_gates_c6_w3.py`; resultado salvo em `resultados/auditoria_gates_c6_w3.txt`.
* **Arquivos:** `teorias/gates_c6_w3_v1.md`; `validacoes/auditoria_gates_c6_w3.py`; `resultados/auditoria_gates_c6_w3.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A auditoria confirmou `missing_required=[]`, bases `normalizacao_v2`, `precedencia_conservadora`, `mod7_nao_t5` e `tautologia_w3` como `ok=True`, e `dangerous_w3_positive_claim=False`.
* **Status:** S1-235 concluida; `c_6/W_3` segue bloqueado para claims positivos.
* **Motivo:** O protocolo agora fixa o unico avanco permitido: normalizacao combinatoria por incidencia `/60` ou contagem bruta pequena. `W_3` e formula modular continuam fora de escopo.
* **Red Team:** A nota veta `features >= observacoes`, reuso de newform/LLL como evidencia positiva e uso da anomalia mod 7.
* **Limitacao:** Gate metodologico; nao valida `W_3`, nao prova formula de `K_6`, e nao executa contagem bruta.
* **Deve repetir?** Sim se qualquer dataset/candidato de `c_6/W_3` for alterado antes de regressao.
* **Proximo passo:** Provar/auditar `K_6(P_p)=p(p-1)c_4(Gamma_e)/60` por dupla contagem e contagem direta pequena.
* **Transferencia possivel:** O mesmo checklist deve ser usado para qualquer futura camada `c_k/W_{k-3}` antes de regressao.

## Exploracao Proativa

* **Resultado obtido:** `c_6/W_3` agora tem uma porta de entrada combinatoria clara, nao estatistica.
* **3 perguntas que ninguem fez:**
  1. A incidencia geral `K_m=|E|c_{m-2}(Gamma_e)/binom(m,2)` pode virar lema universal para Paley?
  2. A contagem direta de `c_4(Gamma_e)` em primos pequenos ja separa uma camada nao polinomial antes de falar em `W_3`?
  3. O fator `/60` pode revelar erro de orientacao semelhante ao antigo `/20` vs `/40`?
* **Conexao inesperada mais promissora:** A primeira validacao de `c_6` deve mirar o fator combinatorio, nao o residuo modular.
* **Por que pode ser real:** Foi exatamente a incidencia `/40` que estabilizou `K_5`; repetir essa etapa reduz risco de normalizacao errada.
* **Teste minimo para verificar:** Contar `K_6(P_p)` e `c_4(Gamma_e)` diretamente para primos pequenos e checar `15K_6=|E|c_4(Gamma_e)`.
* **Custo estimado:** baixo/medio.

---

## [28 Jul 2026] - Incidencia combinatoria `/60` para `K_6(P_p)`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R3 local para normalizacao combinatoria.
* **Hipotese:** Para `p == 1 mod 4`, se `Gamma_e` e a vizinhanca comum de uma aresta fixa de `P_p`, entao `K_6(P_p)=p(p-1)c_4(Gamma_e)/60`.
* **Predicao:** A dupla contagem de incidencias `(aresta,K_6)` deve dar `15K_6=|E(P_p)|c_4(Gamma_e)`, com `|E(P_p)|=p(p-1)/4`.
* **Implementacao/Teste:** Criado `teorias/prova_incidencia_k6_fator_60_v1.md`; criado e executado `validacoes/auditoria_incidencia_k6_fator_60.py`; resultado salvo em `resultados/auditoria_incidencia_k6_fator_60.txt`.
* **Arquivos:** `teorias/prova_incidencia_k6_fator_60_v1.md`; `validacoes/auditoria_incidencia_k6_fator_60.py`; `resultados/auditoria_incidencia_k6_fator_60.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A auditoria testou 10 primos, conferiu `K_6` direto em 9, incluiu caso nao nulo `p=97` com `c4_edge=70` e `K6=10864`, e refutou o fator alternativo `/30` no caso nao nulo.
* **Status:** S1-236 concluida; normalizacao `/60` promovida a R3 local.
* **Motivo:** A prova e uma dupla contagem exata e a auditoria cobriu zero cases e um caso nao nulo por contagem direta independente.
* **Red Team:** Riscos de orientacao e contagem ordenada foram controlados por comparar `15K6` contra `|E|c4`; `/30` dobra o caso nao nulo.
* **Limitacao:** Nao valida `W_3`, nao deriva formula fechada para `c_4(Gamma_e)`, nao autoriza regressao/LLL/newform.
* **Deve repetir?** Sim se a definicao de `Gamma_e` ou a convencao de contagem orientada mudar; nao automaticamente para o fator nao orientado atual.
* **Proximo passo:** Mapear qualquer formula futura de `c_6/W_3` para indices `X_k` antes de aplicar orbitas.
* **Transferencia possivel:** A identidade geral candidata `K_m(P_p)=|E(P_p)|c_{m-2}(Gamma_e)/binom(m,2)` pode virar lema universal, desde que cada `m` declare a convencao de contagem.

## Exploracao Proativa

* **Resultado obtido:** O fator `/60` foi fechado independentemente de `W_3`.
* **3 perguntas que ninguem fez:**
  1. O lema de incidencia por arestas pode substituir uma parte da normalizacao de todas as camadas `c_k`?
  2. O primeiro objeto novo de `c_6` e realmente `W_3`, ou a contagem de `c_4(Gamma_e)` ja tem uma decomposicao ciclotomica anterior?
  3. Existe uma assinatura de teoria de representacoes na acao afim sobre pares `(e,K_m)` que antecipe quais orbitas `X_k` sobrevivem?
* **Conexao inesperada mais promissora:** A normalizacao por incidencia sugere tratar `K_6` primeiro como problema de vizinhanca comum de aresta, nao como problema global de 6 vertices.
* **Por que pode ser real:** A transicao `K_5 -> K_4(G_2)` ja mostrou que ancorar em uma aresta reduz uma dimensao sem perder a contagem global.
* **Teste minimo para verificar:** Construir tabela de `c_4(Gamma_e)` para mais primos e separar componentes explicaveis por bases herdadas antes de qualquer `W_3`.
* **Custo estimado:** medio.

---

## [28 Jul 2026] - Contrato `X_k` para entrada futura de `c_6/W_3`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 metodologico.
* **Hipotese:** A infraestrutura de orbitas `3F2` so pode ser usada em `c_6/W_3` se cada termo tiver origem combinatoria em `c_4(Gamma_e)` e quintuplo valido em `X_k`; candidatos antigos de regressao nao devem entrar.
* **Predicao:** Uma auditoria deve reproduzir a tabela `X_k` para `k=2..8`, confirmar que o mapa atual tem `termos_admitidos=0`, e bloquear artefatos antigos de `exploratorio_c6` como evidencia positiva.
* **Implementacao/Teste:** Criado `teorias/contrato_indices_xk_c6_w3_v1.md`; criado e executado `validacoes/auditoria_contrato_indices_xk_c6_w3.py`; resultado salvo em `resultados/auditoria_contrato_indices_xk_c6_w3.txt`.
* **Arquivos:** `teorias/contrato_indices_xk_c6_w3_v1.md`; `validacoes/auditoria_contrato_indices_xk_c6_w3.py`; `resultados/auditoria_contrato_indices_xk_c6_w3.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A auditoria confirmou `X_k` e orbitas esperadas para `k=2..8`, `missing_required=[]`, `dangerous_positive_claim=False`, e `termos_admitidos=0`.
* **Status:** S1-237 concluida; nenhum termo de `c_6/W_3` foi admitido para orbitas.
* **Motivo:** Os candidatos antigos carregam risco de sobreajuste e nao trazem mudanca de variaveis combinatoria a partir de `c_4(Gamma_e)`.
* **Red Team:** O contrato rejeita `exploratorio_c6/c6_paley_modular_report.md`, `generalizacao_ck.md` e `w3_anatomy.md` como mapa positivo; eles ficam apenas como historico de erro.
* **Limitacao:** Nao calcula valores `3F2`, nao valida `W_3`, nao deriva formula modular.
* **Deve repetir?** Sim quando surgir um primeiro termo derivado de `c_4(Gamma_e)` com quintuplo candidato.
* **Proximo passo:** Construir tabela bruta de `c_4(Gamma_e)` e `K_6` normalizado por `/60` em mais primos, sem regressao.
* **Transferencia possivel:** O mesmo contrato pode ser reutilizado para camadas `K_m` futuras: orbitas so entram depois de origem combinatoria, normalizacao e contagem bruta.

## Exploracao Proativa

* **Resultado obtido:** A frente agora tem uma barreira formal entre infraestrutura `3F2` e claims de `W_3`.
* **3 perguntas que ninguem fez:**
  1. A tabela bruta de `c_4(Gamma_e)` revela uma primeira decomposicao por suportes antes de qualquer newform?
  2. Existem termos de borda em `c_4(Gamma_e)` que simulam `3F2` quando medidos por regressao?
  3. O contrato `X_k` pode ser automatizado como validador de YAML para cada termo futuro?
* **Conexao inesperada mais promissora:** Tratar `X_k` como tipo de dado, nao como narrativa, reduz o risco de sobreajuste.
* **Por que pode ser real:** O erro antigo nasceu de features e ajuste; um tipo de dado exige origem, borda e normalizacao antes do valor.
* **Teste minimo para verificar:** Gerar tabela de `c_4(Gamma_e)` e escolher um unico termo bruto para tentar mapear manualmente a `X_k`.
* **Custo estimado:** medio.

---

## [28 Jul 2026] - Tabela bruta de `c_4(Gamma_e)` e `K_6` por `/60`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional.
* **Hipotese:** A normalizacao `/60` permite gerar uma tabela bruta reproduzivel de `c_4(Gamma_e)` e `K_6(P_p)` sem tocar `W_3`.
* **Predicao:** Para cada primo `p == 1 mod 4`, `p(p-1)c_4(Gamma_e)` deve ser divisivel por `60`; checks diretos pequenos de `K_6` devem coincidir com o valor normalizado.
* **Implementacao/Teste:** Criado `teorias/tabela_bruta_c4_gamma_k6_v1.md`; criado e executado `validacoes/tabela_bruta_c4_gamma_k6.py`; resultado salvo em `resultados/tabela_bruta_c4_gamma_k6.txt`; CSV salvo em `resultados/tabela_bruta_c4_gamma_k6.csv`.
* **Arquivos:** `teorias/tabela_bruta_c4_gamma_k6_v1.md`; `validacoes/tabela_bruta_c4_gamma_k6.py`; `resultados/tabela_bruta_c4_gamma_k6.txt`; `resultados/tabela_bruta_c4_gamma_k6.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Foram testados 38 primos `p == 1 mod 4` ate `401`, com 11 contagens diretas de `K_6`, 1 check direto nao nulo, 27 linhas com `c4` nao zero, `primeiro_c4_nao_zero=97`, `max_c4=49840`.
* **Status:** S1-238 concluida; tabela pronta como entrada bruta.
* **Motivo:** A tabela fixa dados combinatorios antes de qualquer decomposicao, reduzindo risco de regressao prematura.
* **Anomalia Detectada:** `c_4(Gamma_e)=0` ate `p=89`, e o primeiro caso nao zero aparece em `p=97`. Isso foi registrado como escala finita/clique threshold, nao como fenomeno modular.
* **Red Team:** O script confere divisibilidade por `/60`, contagem direta em primos pequenos e uniformidade em arestas pequenas; nao usa valores de `exploratorio_c6`.
* **Limitacao:** Nao separa parte polinomial, nao deriva `3F2`, nao valida `W_3`, nao compara newforms.
* **Deve repetir?** Sim se a proxima derivacao exigir mais pontos ou checks diretos adicionais; nao repetir para regressao.
* **Proximo passo:** Escolher um unico termo bruto da expansao de `c_4(Gamma_e)` e derivar sua soma de caracteres com bordas explicitas.
* **Transferencia possivel:** A mesma tabela pode servir como baseline para validar qualquer decomposicao futura de `c_4(Gamma_e)`.

## Exploracao Proativa

* **Resultado obtido:** A camada `K_6` agora tem dataset bruto independente de `W_3`.
* **3 perguntas que ninguem fez:**
  1. A faixa de zeros ate `p=89` e explicavel por limite inferior de clique number em `Gamma_e`, sem aritmetica modular?
  2. A primeira decomposicao deve atacar os termos de borda de `c_4(Gamma_e)` antes dos termos plenamente nao degenerados?
  3. O crescimento de `c_4(Gamma_e)` sugere normalizar por tamanho esperado aleatorio antes de separar parte aritmetica?
* **Conexao inesperada mais promissora:** Comecar pelos termos de borda pode remover muito ruido antes de qualquer `X_k`.
* **Por que pode ser real:** Em `c_3(Gamma)`, bordas e restricoes `chi^2` foram a principal fonte de erros de normalizacao.
* **Teste minimo para verificar:** Expandir um unico fator de indicador de `c_4(Gamma_e)` e auditar somente suas bordas contra contagem direta.
* **Custo estimado:** medio.

---

## [28 Jul 2026] - Primeiro termo bruto de `c_4(Gamma_e)`: termo constante

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional/formal local.
* **Hipotese:** Na escala inteira `M4=24*2^14*c_4(Gamma_e)`, o termo constante da expansao de indicadores e o tamanho do dominio ordenado `D4`.
* **Predicao:** O termo constante deve ser `C0(p)=|D4|=(p-2)(p-3)(p-4)(p-5)`, e a formula deve coincidir com enumeracao direta em primos pequenos.
* **Implementacao/Teste:** Criado `teorias/primeiro_termo_constante_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_primeiro_termo_constante_c4_gamma.py`; resultado salvo em `resultados/auditoria_primeiro_termo_constante_c4_gamma.txt`.
* **Arquivos:** `teorias/primeiro_termo_constante_c4_gamma_v1.md`; `validacoes/auditoria_primeiro_termo_constante_c4_gamma.py`; `resultados/auditoria_primeiro_termo_constante_c4_gamma.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A auditoria leu 38 linhas da tabela bruta, conferiu o dominio diretamente em 7 primos, refutou os dominios errados `p^4` e `(p-2)^4`, e isolou `C0=|D4|`.
* **Status:** S1-239 concluida; primeiro termo bruto fixado.
* **Motivo:** O termo constante fixa bordas e dominio antes dos termos aritmeticos; isso reduz risco de normalizacao errada nos proximos termos.
* **Anomalia Detectada:** Ha linhas com `M4=0` enquanto `C0>0`; isso indica cancelamento forte dos demais termos da expansao, nao fenomeno modular.
* **Red Team:** A auditoria refuta dois dominios errados: sem bordas (`p^4`) e sem diagonais removidas (`(p-2)^4`).
* **Limitacao:** O termo constante e volume combinatorio; nao valida `W_3`, nao calcula `3F2`, nao separa termos nao constantes.
* **Deve repetir?** Nao para o termo constante; repetir apenas se mudar a definicao de dominio ou convencao ordenada/nao ordenada.
* **Proximo passo:** Derivar termos lineares, comecando por `sum_{D4} chi(x1)`, com bordas explicitas.
* **Transferencia possivel:** O mesmo padrao de escala `M_m=m!*2^N*c_m` deve ser usado antes de expandir camadas futuras.

## Exploracao Proativa

* **Resultado obtido:** O dominio ordenado `D4` foi fixado sem ambiguidade.
* **3 perguntas que ninguem fez:**
  1. Os termos lineares somam zero por simetria ou deixam uma borda proporcional a `(p-3)(p-4)(p-5)`?
  2. Os termos de par `chi(x_i-x_j)` sao a primeira fonte real de estrutura de Paley em `c_4(Gamma_e)`?
  3. A escala `M4` revela cancelamentos tao fortes que uma decomposicao por grau de monomio deve preceder qualquer base modular?
* **Conexao inesperada mais promissora:** A proxima informacao util pode vir de grau do monomio, nao de formas modulares.
* **Por que pode ser real:** O termo constante sozinho ja mostra que volume bruto e contagem final podem ter sinais efetivos opostos por cancelamento.
* **Teste minimo para verificar:** Auditar todos os 14 termos lineares e checar se caem em duas classes: vertice ancorado `chi(x_i),chi(x_i-1)` e aresta interna `chi(x_i-x_j)`.
* **Custo estimado:** medio.

---

## [28 Jul 2026] - Termos lineares de `c_4(Gamma_e)`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional/formal local.
* **Hipotese:** Os 14 termos lineares da expansao de `M4=24*2^14*c_4(Gamma_e)` caem em duas classes: termos ancorados e termos internos.
* **Predicao:** Os 8 termos `chi(x_i)` e `chi(x_i-1)` devem valer `-(p-3)(p-4)(p-5)`; os 6 termos `chi(x_i-x_j)` devem valer `2(p-4)(p-5)`.
* **Implementacao/Teste:** Criado `teorias/termos_lineares_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_termos_lineares_c4_gamma.py`; resultado salvo em `resultados/auditoria_termos_lineares_c4_gamma.txt`.
* **Arquivos:** `teorias/termos_lineares_c4_gamma_v1.md`; `validacoes/auditoria_termos_lineares_c4_gamma.py`; `resultados/auditoria_termos_lineares_c4_gamma.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Foram testados 38 primos ate `401`, com enumeracao direta em 7 primos e checks de fibras nos demais. Resultado fechado: `L_anchor=-(p-3)(p-4)(p-5)`, `L_pair=2(p-4)(p-5)`, `L_total=-4(p-4)(p-5)(2p-9)`.
* **Status:** S1-240 concluida; bloco linear fechado.
* **Motivo:** A classificacao linear separa bordas ancoradas de arestas internas e prepara termos quadraticos por tipo de incidencia.
* **Red Team:** A auditoria controla sinal/orientacao em `chi(x_i-x_j)` no escopo `p == 1 mod 4`, e confere diretamente todos os 14 termos em primos pequenos.
* **Limitacao:** Nao cobre termos quadraticos ou superiores, nao valida `W_3`, nao usa `X_k`.
* **Deve repetir?** Nao para termos lineares; repetir se mudar o dominio `D4` ou o escopo `p == 1 mod 4`.
* **Proximo passo:** Classificar termos quadraticos por tipo de incidencia entre fatores.
* **Transferencia possivel:** O padrao de classes por incidencia deve orientar a expansao de termos quadraticos e cubicos.

## Exploracao Proativa

* **Resultado obtido:** O bloco linear inteiro de `M4` foi reduzido a duas formulas elementares.
* **3 perguntas que ninguem fez:**
  1. Quantas classes quadraticas existem sob a simetria de quatro vertices e troca das duas bordas ancoradas?
  2. Os termos quadraticos com fatores compartilhando vertice sao os primeiros a introduzir `u` ou ainda sao puramente polinomiais?
  3. Os termos internos disjuntos `chi(x1-x2)chi(x3-x4)` ja carregam a primeira assinatura tipo cross-ratio?
* **Conexao inesperada mais promissora:** A classificacao por grafo de incidencia dos fatores pode ser mais informativa que a classificacao por grau puro.
* **Por que pode ser real:** Fatores que compartilham variaveis criam somas de Jacobi locais; fatores disjuntos tendem a produtos de fibras.
* **Teste minimo para verificar:** Enumerar todos os pares de fatores, agrupar por tipo de incidencia e auditar um representante por classe.
* **Custo estimado:** medio.

---

## [28 Jul 2026] - Classificacao quadratica de `c_4(Gamma_e)`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Os 91 termos quadraticos da expansao de `M4=24*2^14*c_4(Gamma_e)` se particionam em classes finitas determinadas apenas pela incidencia entre fatores.
* **Predicao:** Sob `S4` nos quatro vertices e troca global `0<->1`, os pares devem cair em 7 classes Q1..Q7 com multiplicidades `4,12,12,24,24,12,3`; valores de soma devem ser constantes dentro de cada classe em primos pequenos.
* **Implementacao/Teste:** Criado `teorias/classificacao_quadratica_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_classificacao_quadratica_c4_gamma.py`; resultado salvo em `resultados/auditoria_classificacao_quadratica_c4_gamma.txt`.
* **Arquivos:** `teorias/classificacao_quadratica_c4_gamma_v1.md`; `validacoes/auditoria_classificacao_quadratica_c4_gamma.py`; `resultados/auditoria_classificacao_quadratica_c4_gamma.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. As classes foram: Q1 ancoras no mesmo vertice, Q2 ancoras distintas no mesmo lado, Q3 ancoras distintas cruzadas, Q4 ancora-aresta incidente, Q5 ancora-aresta disjunta, Q6 arestas adjacentes, Q7 arestas disjuntas.
* **Status:** S1-241 concluida; S1-242 aberta para formulas fechadas de `Q1/Q2/Q3`.
* **Motivo:** A classificacao reduz a expansao quadratica de 91 termos para 7 tipos controlaveis antes de qualquer tentativa de mapear termos para `X_k` ou `W_3`.
* **Anomalia Detectada:** Algumas classes diferentes ja compartilham os mesmos valores nos primos auditados: Q1/Q2/Q4/Q6 e Q3/Q5/Q7. Isso pode indicar formulas comuns por tipo de compartilhamento efetivo, mas ainda pode ser coincidencia de baixo grau; nao foi promovido.
* **Red Team:** A auditoria confere tamanho total, multiplicidades, preservacao de classe por orbita e constancia de valores por classe em `p=5,13,17,29`. O primeiro comando excedeu 120s com enumeracao redundante; o script foi otimizado para precomputar somas por primo.
* **Limitacao:** Nao deriva formulas fechadas, nao cobre todos os graus da expansao, nao valida `W_3`, nao usa `X_k`.
* **Deve repetir?** Sim se as formulas fechadas de S1-242 exigirem primos maiores ou uma prova de que cada classe e uma orbita completa.
* **Proximo passo:** Derivar formulas fechadas para `Q1/Q2/Q3` por fibras em `F_p\{0,1}`.
* **Transferencia possivel:** O mesmo classificador por incidencia deve orientar graus cubico e superior, onde classes com cross-ratio podem ser isoladas antes de procurar conteudo modular.

## Exploracao Proativa

* **Resultado obtido:** Os termos quadraticos de `M4` foram reduzidos a 7 classes auditadas.
* **3 perguntas que ninguem fez:**
  1. As quatro classes Q1/Q2/Q4/Q6 sao a mesma soma por uma identidade local de Jacobi apos remover diagonais?
  2. As tres classes Q3/Q5/Q7 sao a mesma soma por independencia de pares disjuntos no dominio perfurado?
  3. A primeira assinatura verdadeiramente aritmetica de `c_4(Gamma_e)` aparece apenas em grau 3 ou 4, nao em grau 2?
* **Conexao inesperada mais promissora:** Separar classes por valor observado, alem da incidencia, pode revelar quais graus ainda sao puramente polinomiais.
* **Por que pode ser real:** Os valores observados colapsaram em dois grupos numericos, apesar de sete classes combinatorias distintas.
* **Teste minimo para verificar:** Derivar `Q1/Q2/Q3` por fibras e comparar se Q1=Q2 e se Q3 segue a mesma formula das classes disjuntas.
* **Custo estimado:** medio.

---

## [28 Jul 2026] - Formulas quadraticas ancoradas `Q1/Q2/Q3`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional/formal local.
* **Hipotese:** As classes quadraticas apenas ancoradas da expansao de `M4=24*2^14*c_4(Gamma_e)` sao determinadas por somas elementares em `U=F_p\{0,1}`.
* **Predicao:** `Q1=Q2=-(p-3)(p-4)(p-5)` e `Q3=2(p-4)(p-5)`.
* **Implementacao/Teste:** Criado `teorias/formulas_quadraticas_ancoradas_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_formulas_quadraticas_ancoradas_c4_gamma.py`; resultado salvo em `resultados/auditoria_formulas_quadraticas_ancoradas_c4_gamma.txt`.
* **Arquivos:** `teorias/formulas_quadraticas_ancoradas_c4_gamma_v1.md`; `validacoes/auditoria_formulas_quadraticas_ancoradas_c4_gamma.py`; `resultados/auditoria_formulas_quadraticas_ancoradas_c4_gamma.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A auditoria confirmou as tres formulas em 7 primos `p == 1 mod 4` ate `53` por enumeracao direta em `D4`.
* **Status:** S1-242 concluida; S1-243 aberta para `Q4/Q5/Q6/Q7`.
* **Motivo:** O subbloco ancorado mostra que parte do grau 2 ainda e puramente polinomial/borda, sem necessidade de `X_k` ou forma modular.
* **Anomalia Detectada:** Q1 e Q2 sao iguais embora estejam em classes combinatorias diferentes; Q3 coincide numericamente com classes disjuntas observadas em S1-241. Isso sugere colapso adicional por fibras, mas ainda nao autoriza fundir Q4..Q7 sem prova.
* **Red Team:** O teste inclui controles de diagonal: formulas que nao removem `x1=x2` em Q2/Q3 dao base errada `1` em vez de `-(p-3)` e `2`, e foram refutadas em todos os primos testados.
* **Limitacao:** Nao deriva `Q4/Q5/Q6/Q7`, nao cobre graus maiores, nao valida `W_3`, nao mapeia para `X_k`.
* **Deve repetir?** Sim apenas se a definicao de dominio `D4` mudar ou se for necessario ampliar primos apos derivar Q4..Q7.
* **Proximo passo:** Derivar `Q4/Q5/Q6/Q7` por translacao/fibra e auditar se `Q4=Q6=Q1` e `Q5=Q7=Q3`.
* **Transferencia possivel:** A mesma tecnica de remover diagonais explicitamente deve ser aplicada antes de qualquer tentativa de interpretar termos internos como conteudo modular.

## Exploracao Proativa

* **Resultado obtido:** As tres classes quadraticas ancoradas foram fechadas por formulas polinomiais.
* **3 perguntas que ninguem fez:**
  1. Todo grau 2 de `M4` colapsa em apenas duas formulas polinomiais?
  2. O primeiro termo nao polinomial de `c_4(Gamma_e)` aparece somente em grau 3, por um cross-ratio efetivo?
  3. A igualdade Q1=Q2 pode ser vista como uma identidade de energia de dois pontos no dominio perfurado?
* **Conexao inesperada mais promissora:** O grau 2 talvez seja uma camada de borda completa, nao a camada modular.
* **Por que pode ser real:** As tres formulas derivadas usam apenas `sum chi`, `sum chi^2` e uma soma quadratica degenerada controlada.
* **Teste minimo para verificar:** Fechar Q4..Q7 e verificar se todos os sete valores se reduzem a apenas dois polinomios.
* **Custo estimado:** medio.

---

## [28 Jul 2026] - Formulas quadraticas internas `Q4/Q5/Q6/Q7`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional/formal local.
* **Hipotese:** As classes quadraticas com arestas internas da expansao de `M4=24*2^14*c_4(Gamma_e)` ainda colapsam em polinomios elementares apos remover bordas e diagonais.
* **Predicao:** `Q4=Q6=-(p-3)(p-4)(p-5)` e `Q5=Q7=2(p-4)(p-5)`.
* **Implementacao/Teste:** Criado `teorias/formulas_quadraticas_internas_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_formulas_quadraticas_internas_c4_gamma.py`; resultado salvo em `resultados/auditoria_formulas_quadraticas_internas_c4_gamma.txt`.
* **Arquivos:** `teorias/formulas_quadraticas_internas_c4_gamma_v1.md`; `validacoes/auditoria_formulas_quadraticas_internas_c4_gamma.py`; `resultados/auditoria_formulas_quadraticas_internas_c4_gamma.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A auditoria confirmou as quatro formulas em 7 primos `p == 1 mod 4` ate `53` por enumeracao direta em `D4` e por identidades de fibra.
* **Status:** S1-243 concluida; S1-244 aberta para consolidar o bloco quadratico total.
* **Motivo:** Junto com S1-242, todas as 7 classes quadraticas foram fechadas e colapsam em dois polinomios: `Q1=Q2=Q4=Q6` e `Q3=Q5=Q7`.
* **Anomalia Detectada:** O grau 2 inteiro nao exibiu novo conteudo aritmetico; mesmo classes com arestas internas disjuntas (`Q7`) continuam polinomiais. Isso desloca a busca por conteudo modular para grau 3 ou maior.
* **Red Team:** A derivacao de Q7 trata explicitamente a restricao de que `x3,x4` devem evitar `x1,x2`; isso refuta o produto independente ingênuo. A auditoria tambem confere a identidade local `sum_{y in U,y!=x} chi(x-y)=-chi(x)-chi(x-1)`.
* **Limitacao:** Nao consolida ainda a soma quadratica total por multiplicidades, nao cobre graus `>=3`, nao valida `W_3`, nao mapeia para `X_k`.
* **Deve repetir?** Sim se a consolidacao S1-244 expuser divergencia de multiplicidade; nao repetir como evidencia modular.
* **Proximo passo:** Consolidar `4Q1+12Q2+12Q3+24Q4+24Q5+12Q6+3Q7` e auditar contra soma direta dos 91 termos.
* **Transferencia possivel:** A tecnica de bordas removidas por fibra deve ser aplicada como filtro antes de procurar termos hipergeometricos em grau 3+.

## Exploracao Proativa

* **Resultado obtido:** Todas as classes quadraticas de `M4` foram fechadas e sao polinomiais.
* **3 perguntas que ninguem fez:**
  1. O primeiro termo nao polinomial aparece exatamente quando um monomio contem ciclo/cross-ratio em tres ou quatro variaveis?
  2. A parte polinomial de `M4` pode ser removida grau a grau antes de qualquer tentativa de identificar `W_3`?
  3. A camada quadratica total tem cancelamento suficiente para explicar a faixa inicial `c4(Gamma_e)=0` ate `p=89` parcialmente?
* **Conexao inesperada mais promissora:** Usar grau da expansao como filtro de conteudo aritmetico antes de usar bases modulares.
* **Por que pode ser real:** Graus 0, 1 e 2 ate agora sao fechados por somas elementares de Legendre e bordas do dominio.
* **Teste minimo para verificar:** Consolidar o grau 2 total e comparar seu tamanho com `C0+L_total` e com `M4` nos primos da tabela bruta.
* **Custo estimado:** baixo.

---

## [28 Jul 2026] - Bloco quadratico total de `M4`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional/formal local.
* **Hipotese:** O grau 2 total da expansao de `M4=24*2^14*c_4(Gamma_e)` e a soma das sete classes Q1..Q7 por multiplicidade.
* **Predicao:** `B2(p)=4Q1+12Q2+12Q3+24Q4+24Q5+12Q6+3Q7=(p-4)(p-5)(234-52p)`.
* **Implementacao/Teste:** Criado `teorias/bloco_quadratico_total_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_bloco_quadratico_total_c4_gamma.py`; resultado salvo em `resultados/auditoria_bloco_quadratico_total_c4_gamma.txt`.
* **Arquivos:** `teorias/bloco_quadratico_total_c4_gamma_v1.md`; `validacoes/auditoria_bloco_quadratico_total_c4_gamma.py`; `resultados/auditoria_bloco_quadratico_total_c4_gamma.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A auditoria confirmou multiplicidades Q1..Q7, soma direta dos 91 pares e recomposicao por classes em 7 primos `p == 1 mod 4` ate `53`.
* **Status:** S1-244 concluida; S1-245 aberta para comparar `C0+L_total+B2` com `M4` bruto.
* **Motivo:** O grau 2 inteiro agora esta isolado como bloco polinomial fechado, reduzindo risco de procurar conteudo modular onde so ha bordas combinatorias.
* **Anomalia Detectada:** O agregado quadratico e grande e negativo para `p>=13`, apesar de o valor final `M4` ser nao negativo. Isso implica cancelamento relevante por graus superiores.
* **Red Team:** A auditoria usou dois caminhos: soma direta dos 91 pares e recomposicao por multiplicidades. Isso controla erro de formula e erro de contagem de classes.
* **Limitacao:** Nao cobre graus `>=3`, nao compara ainda o prefixo `C0+L_total+B2` com `M4`, nao valida `W_3`, nao mapeia para `X_k`.
* **Deve repetir?** Nao para o bloco quadratico; repetir se mudar dominio, fatores ou se S1-245 detectar incompatibilidade com o prefixo.
* **Proximo passo:** Calcular `C0+L_total+B2` e medir o residuo `M4-(C0+L_total+B2)` na tabela bruta S1-238.
* **Transferencia possivel:** A separacao por grau deve virar gate antes de qualquer busca modular para `c_4(Gamma_e)`.

## Exploracao Proativa

* **Resultado obtido:** O grau 2 total de `M4` foi fechado como polinomio.
* **3 perguntas que ninguem fez:**
  1. O residuo apos grau 2 ja tem sinal sempre positivo nos primos com `c4(Gamma_e)>0`?
  2. O primeiro grau com conteudo aritmetico e detectavel por comparar residuos normalizados, sem expandir todos os monomios?
  3. A faixa inicial de zeros de `c4(Gamma_e)` resulta de cancelamento quase exato entre prefixo polinomial e graus superiores?
* **Conexao inesperada mais promissora:** Medir o residuo por grau pode indicar onde comeca a camada modular antes de derivar formulas de grau 3.
* **Por que pode ser real:** Graus 0, 1 e 2 ja sao polinomiais; o valor final exige cancelamento de alta ordem.
* **Teste minimo para verificar:** Usar a tabela bruta para comparar `M4`, `C0`, `L_total`, `B2` e o residuo restante em todos os 38 primos.
* **Custo estimado:** baixo.

---

## [28 Jul 2026] - Prefixo polinomial `C0+L_total+B2` contra `M4`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** O prefixo conhecido de graus `0,1,2` da expansao de `M4=24*2^14*c_4(Gamma_e)` e `P2=(p-4)(p-5)(p^2-65p+276)`.
* **Predicao:** A tabela bruta S1-238 deve permitir calcular exatamente `R_ge3=M4-P2`, isolando o saldo dos graus `>=3`.
* **Implementacao/Teste:** Criado `teorias/prefixo_polinomial_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_prefixo_polinomial_c4_gamma.py`; resultados salvos em `resultados/auditoria_prefixo_polinomial_c4_gamma.txt` e `resultados/prefixo_polinomial_c4_gamma.csv`.
* **Arquivos:** `teorias/prefixo_polinomial_c4_gamma_v1.md`; `validacoes/auditoria_prefixo_polinomial_c4_gamma.py`; `resultados/auditoria_prefixo_polinomial_c4_gamma.txt`; `resultados/prefixo_polinomial_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Foram processadas 38 linhas da tabela bruta; `P2` foi confirmado por componentes; o primeiro `c4(Gamma_e)` nao nulo continua em `p=97`.
* **Status:** S1-245 concluida; S1-246 aberta para testar fatores simples do residuo `R_ge3`.
* **Motivo:** A comparacao separa a camada polinomial conhecida do saldo que graus `>=3` precisam explicar.
* **Anomalia Detectada:** `R_ge3` nao e sempre divisivel por `(p-4)(p-5)` e muda de sinal. Em `p=97`, `M4=27525120`, `P2=28919280`, `R_ge3=-1394160`; em primos pequenos com `c4=0`, o residuo cancela exatamente o prefixo.
* **Red Team:** A auditoria confere a escala `M4=24*2^14*c4(Gamma_e)` e salva os componentes `C0`, `L_total`, `B2` lado a lado, evitando reinterpretar `c4` com normalizacao errada.
* **Limitacao:** Nao deriva graus `>=3`, nao separa parte polinomial remanescente nos graus altos, nao valida `W_3`, nao mapeia para `X_k`.
* **Deve repetir?** Sim se a tabela bruta for ampliada ou se S1-246 identificar fator simples que exija normalizacao alternativa.
* **Proximo passo:** Testar divisibilidade de `R_ge3` por fatores simples (`p-4`, `p-5`, `p-3`, `p-2`, `p-1`, powers de 2/3, escala de borda) antes de classificar grau 3.
* **Transferencia possivel:** A tecnica de prefixo-residuo deve ser mantida para cada novo grau fechado.

## Exploracao Proativa

* **Resultado obtido:** O saldo de graus `>=3` foi isolado em CSV.
* **3 perguntas que ninguem fez:**
  1. `R_ge3` tem um fator de borda diferente de `(p-4)(p-5)`, talvez apenas depois de subtrair parte cubica polinomial?
  2. A mudanca de sinal do residuo marca a transicao entre cancelamento de borda e surgimento de cliques reais em `Gamma_e`?
  3. O residuo normalizado por `2^k` revela uma granularidade combinatoria que indica o proximo grau a fechar?
* **Conexao inesperada mais promissora:** Testar divisibilidade antes de expandir grau 3 pode indicar a normalizacao correta do proximo bloco.
* **Por que pode ser real:** O residuo falha no fator obvio `(p-4)(p-5)`, entao ha uma restricao de borda mais fina a identificar.
* **Teste minimo para verificar:** Rodar uma auditoria de fatores simples e relatar quais divisibilidades passam em todas as 38 linhas.
* **Custo estimado:** baixo.

---

## [29 Jul 2026] - Fatores simples do residuo `R_ge3`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional local.
* **Hipotese:** O residuo `R_ge3=M4-(C0+L_total+B2)` poderia ter fator simples de borda comum antes de iniciar a classificacao cubica.
* **Predicao:** Se existir fator de borda universal, algum `p-a` ou `(p-a)(p-b)` deve dividir todas as linhas nao nulas do residuo.
* **Implementacao/Teste:** Criado `teorias/fatores_residuo_ge3_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_fatores_residuo_ge3_c4_gamma.py`; resultados salvos em `resultados/auditoria_fatores_residuo_ge3_c4_gamma.txt` e `resultados/fatores_residuo_ge3_c4_gamma.csv`.
* **Arquivos:** `teorias/fatores_residuo_ge3_c4_gamma_v1.md`; `validacoes/auditoria_fatores_residuo_ge3_c4_gamma.py`; `resultados/auditoria_fatores_residuo_ge3_c4_gamma.txt`; `resultados/fatores_residuo_ge3_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` como diagnostico. Nenhum fator de borda `p-a` ou par `(p-a)(p-b)` passou nas 37 linhas com residuo nao nulo. A normalizacao constante maxima detectada pelo gcd dos residuos nao nulos foi `48`.
* **Status:** S1-246 concluida; S1-247 aberta para classificacao cubica por incidencia.
* **Motivo:** O teste evita normalizar o residuo por fator de borda falso antes de expandir grau 3.
* **Anomalia Detectada:** `(p-4)`, `(p-5)` e `(p-4)(p-5)` falham ja em `p=97`, primeira linha com `c4(Gamma_e)>0`. Isso reforca que o saldo de graus `>=3` nao tem uma borda comum simples.
* **Red Team:** A primeira execucao falhou por bug no parser de fatores compostos (`p-1*p-2`); corrigido antes de interpretar os dados. A auditoria separa linhas totais e linhas com residuo nao nulo para nao deixar zeros iniciais mascararem falhas.
* **Limitacao:** Divisibilidade nao deriva grau 3, nao prova ausencia de estrutura, nao valida `W_3`, nao mapeia para `X_k`.
* **Deve repetir?** Sim se a tabela bruta for ampliada; nao repetir para insistir em fator de borda simples na tabela atual.
* **Proximo passo:** Classificar os `binom(14,3)=364` termos cubicos por incidencia sob `S4` e troca global `0<->1`.
* **Transferencia possivel:** O uso de `gcd=48` como controle de escala pode orientar a saida da proxima tabela cubica, mas nao deve ser usado como prova estrutural.

## Exploracao Proativa

* **Resultado obtido:** O residuo `R_ge3` nao tem fator de borda universal simples.
* **3 perguntas que ninguem fez:**
  1. Quantas classes cubicas existem sob a mesma simetria Q1..Q7, e quais ja sao polinomiais?
  2. O gcd constante `48` vem da escala `24*2^14` combinada com simetria de monomios cubicos?
  3. O primeiro bloco nao polinomial pode ser identificado por classes cubicas que formam triangulos de fatores internos?
* **Conexao inesperada mais promissora:** Classificar cubicos por grafo de incidencia dos fatores pode separar classes puramente de borda de classes tipo ciclo.
* **Por que pode ser real:** A ausencia de fator de borda comum sugere mistura de tipos cubicos, nao um unico bloco normalizado.
* **Teste minimo para verificar:** Particionar os 364 triplos de fatores por orbitas e auditar constancia por classe em primos pequenos.
* **Custo estimado:** medio.

---

## [29 Jul 2026] - Classificacao cubica de `M4`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional local.
* **Hipotese:** Os `binom(14,3)=364` termos cubicos da expansao de `M4=24*2^14*c_4(Gamma_e)` se particionam em orbitas sob `S4` e troca global `0<->1`.
* **Predicao:** A auditoria deve obter 364 termos, orbitas completas e valores constantes por orbita em primos pequenos.
* **Implementacao/Teste:** Criado `teorias/classificacao_cubica_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_classificacao_cubica_c4_gamma.py`; resultados salvos em `resultados/auditoria_classificacao_cubica_c4_gamma.txt` e `resultados/classificacao_cubica_c4_gamma.csv`.
* **Arquivos:** `teorias/classificacao_cubica_c4_gamma_v1.md`; `validacoes/auditoria_classificacao_cubica_c4_gamma.py`; `resultados/auditoria_classificacao_cubica_c4_gamma.txt`; `resultados/classificacao_cubica_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Os 364 termos cubicos foram particionados em 18 orbitas. Histograma de tamanhos: `4:2`, `8:1`, `12:7`, `24:5`, `48:3`. A constancia por orbita foi auditada em `p=5,13,17`.
* **Status:** S1-247 concluida; S1-248 aberta para escolher e derivar primeiras classes cubicas maiores por fibra.
* **Motivo:** A classificacao reduz a camada cubica a uma fila de 18 classes, evitando derivar 364 termos individualmente.
* **Anomalia Detectada:** Algumas orbitas cubicas ja repetem valores vistos em grau 2 para `p=13,17` (por exemplo valores `144,312` e `-48,-72` aparecem em varias classes). Isso sugere colapsos polinomiais adicionais, mas nao autoriza fusao de orbitas sem prova.
* **Red Team:** A classificacao usa representante canonico da orbita, nao rotulo manual; a auditoria exige `triple_orbit(rep)==members` e valores constantes por classe.
* **Limitacao:** Nao deriva formulas fechadas, nao consolida o grau 3 total, nao valida `W_3`, nao mapeia para `X_k`.
* **Deve repetir?** Sim se for preciso auditar valores em primos maiores; nao repetir como interpretacao modular.
* **Proximo passo:** Escolher as orbitas de tamanho 48 em `resultados/classificacao_cubica_c4_gamma.csv` e tentar derivar as primeiras formulas por fibra.
* **Transferencia possivel:** O metodo de orbitas canonicas deve ser reaplicado para graus 4+ se o grau 3 fechar sem sinal modular.

## Exploracao Proativa

* **Resultado obtido:** A camada cubica foi reduzida a 18 orbitas.
* **3 perguntas que ninguem fez:**
  1. As tres orbitas de tamanho 48 sao suficientes para explicar a maior parte do residuo `R_ge3`?
  2. Quais orbitas cubicas contem triangulo de fatores internos, e elas sao as primeiras candidatas a conteudo nao polinomial?
  3. O histograma `4,8,12,24,48` indica estabilizadores grandes associados a bordas puramente ancoradas?
* **Conexao inesperada mais promissora:** Usar tamanho da orbita como proxy de impacto antes de buscar formulas.
* **Por que pode ser real:** As classes de tamanho 48 contribuem com 144 dos 364 termos cubicos.
* **Teste minimo para verificar:** Derivar ou pelo menos auditar separadamente as tres classes de tamanho 48 contra valores em mais primos.
* **Custo estimado:** medio.

---

## [29 Jul 2026] - Formulas cubicas das orbitas de tamanho 48

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional/formal local.
* **Hipotese:** As tres orbitas cubicas de tamanho 48 de S1-247 ainda sao termos de borda/fibra e devem colapsar em polinomios simples.
* **Predicao:** Os representantes `C3_07=A10*A20*E13`, `C3_10=A10*A21*E13` e `C3_13=A10*E12*E23` devem ser reproduzidos por somas de fibra com uma variavel livre dando fator `p-5`.
* **Implementacao/Teste:** Criado `teorias/formulas_cubicas_tamanho48_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_formulas_cubicas_tamanho48_c4_gamma.py`; resultado salvo em `resultados/auditoria_formulas_cubicas_tamanho48_c4_gamma.txt`.
* **Arquivos:** `teorias/formulas_cubicas_tamanho48_c4_gamma_v1.md`; `validacoes/auditoria_formulas_cubicas_tamanho48_c4_gamma.py`; `resultados/auditoria_formulas_cubicas_tamanho48_c4_gamma.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Foram testados 7 primos `p == 1 mod 4` ate `53`: `C3_07=(p-5)(p-7)` e `C3_10=C3_13=2(p-4)(p-5)`. A contribuicao agregada das tres orbitas e `48(p-5)(5p-23)`.
* **Status:** S1-248 concluida; S1-249 aberta para derivar orbitas cubicas de tamanho 24 ou consolidar o proximo bloco por impacto.
* **Motivo:** O teste fechou 144 dos 364 termos cubicos como polinomiais de borda, reduzindo o espaco onde poderia existir conteudo aritmetico nao trivial.
* **Anomalia Detectada:** A orbita `C3_07` nao repete o polinomio positivo `2(p-4)(p-5)` das outras duas orbitas de tamanho 48; ela tem borda propria `(p-5)(p-7)`.
* **Red Team:** A primeira versao da hipotese, que supunha as tres orbitas iguais a `2(p-4)(p-5)`, falhou imediatamente em `C3_07`; a formula foi corrigida antes de registrar o resultado como `PASSOU`.
* **Limitacao:** Nao fecha as 15 orbitas cubicas restantes, nao consolida o grau 3 total, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se a tabela for ampliada ou se a consolidacao total do grau 3 exigir primos maiores; nao repetir como evidencia modular.
* **Proximo passo:** Tratar as cinco orbitas de tamanho 24 ou medir qual subgrupo restante tem maior impacto no residuo.
* **Transferencia possivel:** O padrao de fibra com uma variavel livre pode ser aplicado diretamente as classes C3_01/C3_05/C3_12/C3_14/C3_15.

## Exploracao Proativa

* **Resultado obtido:** As tres orbitas cubicas maximas foram fechadas como borda polinomial.
* **3 perguntas que ninguem fez:**
  1. O primeiro conteudo nao polinomial aparece apenas em orbitas com estabilizador maior, nao nas orbitas de tamanho maximo?
  2. A orbita `C3_07` mede uma correcao de borda diferente por envolver duas ancoras em `0` e uma aresta transversal?
  3. O saldo cubico total ainda e completamente polinomial depois das classes de tamanho 24?
* **Conexao inesperada mais promissora:** Usar falhas de igualdade entre orbitas de mesmo tamanho como detector de tipo de borda, antes de procurar modularidade.
* **Por que pode ser real:** `C3_07` tem o mesmo tamanho orbital das outras duas, mas outro polinomio; tamanho nao e invariante suficiente.
* **Teste minimo para verificar:** Derivar as cinco orbitas de tamanho 24 e comparar se seus polinomios caem nas familias ja vistas ou criam novas bordas.
* **Custo estimado:** medio.

---

## [29 Jul 2026] - Formulas cubicas das orbitas de tamanho 24

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional/formal local.
* **Hipotese:** As cinco orbitas cubicas de tamanho 24 de S1-247 ainda sao termos de borda/fibra e devem colapsar em polinomios simples.
* **Predicao:** Os representantes `C3_01`, `C3_05`, `C3_12`, `C3_14` e `C3_15` devem ser reproduzidos por somas reduzidas que removem explicitamente bordas e diagonais de `D4`.
* **Implementacao/Teste:** Criado `teorias/formulas_cubicas_tamanho24_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_formulas_cubicas_tamanho24_c4_gamma.py`; resultado salvo em `resultados/auditoria_formulas_cubicas_tamanho24_c4_gamma.txt`.
* **Arquivos:** `teorias/formulas_cubicas_tamanho24_c4_gamma_v1.md`; `validacoes/auditoria_formulas_cubicas_tamanho24_c4_gamma.py`; `resultados/auditoria_formulas_cubicas_tamanho24_c4_gamma.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Foram testados 7 primos `p == 1 mod 4` ate `53`: `C3_01=2(p-4)(p-5)`, `C3_05=C3_12=C3_15=(p-5)(p-7)`, `C3_14=-6(p-5)`. A contribuicao agregada das cinco orbitas e `24(5p^2-60p+175)`.
* **Status:** S1-249 concluida; S1-250 aberta para tratar orbitas cubicas restantes ou consolidar o subtotal fechado.
* **Motivo:** O teste fechou mais 120 dos 364 termos cubicos como polinomiais de borda; junto com S1-248, 264 termos cubicos ja estao explicados sem conteudo modular.
* **Anomalia Detectada:** `C3_14` e a primeira orbita cubica fechada de grau linear, `-6(p-5)`, enquanto as demais de tamanho 24 sao quadraticas. Isso mostra que impacto orbital e grau do polinomio nao coincidem.
* **Red Team:** A auditoria compara soma direta em `D4` e soma reduzida para cada representante; em `C3_14`, a formula usa a soma de arestas sobre `U\{x1,x2}` para nao tratar os pares como independentes.
* **Limitacao:** As orbitas de tamanho 12/8/4 continuam abertas; o grau 3 total ainda nao esta fechado; nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se a tabela for ampliada ou se o subtotal cubico for consolidado contra a soma direta de todos os termos fechados.
* **Proximo passo:** Consolidar o subtotal das orbitas de tamanho 48+24 ou derivar as orbitas restantes de tamanho 12/8/4.
* **Transferencia possivel:** A reducao por soma local com diagonais removidas deve cobrir as classes restantes de tamanho 12, especialmente as que repetem valores `-48,-72` e `144,312`.

## Exploracao Proativa

* **Resultado obtido:** O bloco cubico fechado subiu de 144 para 264 termos.
* **3 perguntas que ninguem fez:**
  1. O grau 3 inteiro pode ser polinomial, deixando conteudo aritmetico apenas para grau 4?
  2. `C3_14=-6(p-5)` sinaliza cancelamento de duas variaveis internas, e esse mecanismo reaparece nas orbitas pequenas?
  3. O subtotal fechado de 264 termos ja explica a maior parte numerica de `R_ge3` nos primos com `c4` nao zero?
* **Conexao inesperada mais promissora:** Consolidar o subtotal fechado antes de derivar o restante, para medir quanto do residuo de graus altos ainda resta.
* **Por que pode ser real:** Oito orbitas grandes/medias fecharam sem `W_3`; uma consolidacao pode indicar se o primeiro conteudo nao polinomial foi empurrado para orbitas pequenas.
* **Teste minimo para verificar:** Somar as oito orbitas fechadas por multiplicidade e comparar contra soma direta desses membros em `D4`.
* **Custo estimado:** baixo.

---

## [29 Jul 2026] - Subtotal cubico fechado das orbitas 48+24

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional/formal local.
* **Hipotese:** As oito orbitas cubicas fechadas em S1-248/S1-249 somam um subtotal polinomial.
* **Predicao:** O subtotal das tres orbitas de tamanho 48 e das cinco orbitas de tamanho 24 deve ser `24(15p^2-156p+405)`.
* **Implementacao/Teste:** Criado `teorias/subtotal_cubico_fechado_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_subtotal_cubico_fechado_c4_gamma.py`; resultado salvo em `resultados/auditoria_subtotal_cubico_fechado_c4_gamma.txt`.
* **Arquivos:** `teorias/subtotal_cubico_fechado_c4_gamma_v1.md`; `validacoes/auditoria_subtotal_cubico_fechado_c4_gamma.py`; `resultados/auditoria_subtotal_cubico_fechado_c4_gamma.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Foram testados 7 primos `p == 1 mod 4` ate `53`. O bloco de tamanho 48 vale `48(p-5)(5p-23)`, o bloco de tamanho 24 vale `24(5p^2-60p+175)`, e o subtotal fechado vale `24(15p^2-156p+405)`.
* **Status:** S1-250 concluida; S1-251 aberta para derivar orbitas cubicas restantes de tamanho 12.
* **Motivo:** A consolidacao fixa o valor agregado de 264 dos 364 termos cubicos e cria um controle antes de atacar as orbitas menores.
* **Anomalia Detectada:** A primeira tentativa de consolidacao falhou por erro algebrico no subtotal de tamanho 24 (`24(5p^2-81p+320)`); a soma direta refutou a formula e a correcao `24(5p^2-60p+175)` passou.
* **Red Team:** A auditoria recompõe o subtotal por representantes diretos e multiplicidades de orbita, evitando aceitar apenas a soma simbolica das notas anteriores.
* **Limitacao:** Ainda restam 100 termos cubicos em orbitas de tamanho 12/8/4; o grau 3 total nao esta fechado; nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se qualquer formula de classe S1-248/S1-249 for alterada ou se a tabela for ampliada para primos maiores.
* **Proximo passo:** Derivar as sete orbitas de tamanho 12, comecando pelas que repetem valores `144,312` e `-48,-72`.
* **Transferencia possivel:** O protocolo de subtotal deve ser repetido apos fechar as orbitas de tamanho 12 para medir o saldo cubico restante.

## Exploracao Proativa

* **Resultado obtido:** 264/364 termos cubicos estao consolidados como polinomio de grau 2.
* **3 perguntas que ninguem fez:**
  1. As orbitas de tamanho 12 apenas replicam as tres familias ja vistas ou introduzem a primeira dependencia nao polinomial?
  2. O erro inicial no subtotal mostra que a contabilidade por multiplicidade deve virar gate obrigatorio antes de cada novo bloco?
  3. O saldo aberto de 100 termos tem tamanho pequeno o suficiente para derivacao completa por lote, sem escolher orbitas uma a uma?
* **Conexao inesperada mais promissora:** Fechar todas as orbitas de tamanho 12 em lote e consolidar subtotal parcial de 348/364 termos.
* **Por que pode ser real:** As classes de tamanho 12 repetem valores ja observados nas orbitas maiores, sugerindo que ainda sao borda.
* **Teste minimo para verificar:** Criar auditoria para C3_02/C3_03/C3_06/C3_08/C3_09/C3_11/C3_18 por soma direta e fibras.
* **Custo estimado:** medio.

---

## [29 Jul 2026] - Formulas cubicas das orbitas de tamanho 12

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional/formal local.
* **Hipotese:** As sete orbitas cubicas de tamanho 12 de S1-247 ainda sao termos de borda/fibra e devem colapsar em polinomios simples.
* **Predicao:** As classes `C3_02/C3_06` devem repetir `2(p-4)(p-5)`, as classes `C3_03/C3_08/C3_11/C3_18` devem repetir `-6(p-5)`, e `C3_09` deve ser a excecao cubica `-(p-3)(p-4)(p-5)`.
* **Implementacao/Teste:** Criado `teorias/formulas_cubicas_tamanho12_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_formulas_cubicas_tamanho12_c4_gamma.py`; resultado salvo em `resultados/auditoria_formulas_cubicas_tamanho12_c4_gamma.txt`.
* **Arquivos:** `teorias/formulas_cubicas_tamanho12_c4_gamma_v1.md`; `validacoes/auditoria_formulas_cubicas_tamanho12_c4_gamma.py`; `resultados/auditoria_formulas_cubicas_tamanho12_c4_gamma.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Foram testados 7 primos `p == 1 mod 4` ate `53`: `C3_02=C3_06=2(p-4)(p-5)`, `C3_03=C3_08=C3_11=C3_18=-6(p-5)`, `C3_09=-(p-3)(p-4)(p-5)`. A contribuicao agregada das sete orbitas e `-12(p-5)(p^2-11p+52)`.
* **Status:** S1-251 concluida; S1-252 aberta para consolidar o subtotal cubico de 348 termos ou derivar as orbitas finais de tamanho 8/4.
* **Motivo:** O teste fechou mais 84 termos cubicos; agora 348 dos 364 termos estao explicados por polinomios de borda.
* **Anomalia Detectada:** `C3_09` e a primeira classe cubica de tamanho 12 com grau 3, `-(p-3)(p-4)(p-5)`, enquanto as outras seis classes desse tamanho sao de grau 2 ou 1.
* **Red Team:** A primeira versao das reducoes de fibra para `C3_06`, `C3_09` e `C3_18` falhou; a soma direta ja batia com as formulas, mas as reducoes estavam removendo diagonais de modo errado. Corrigido antes do registro final.
* **Limitacao:** Restam as orbitas finais `C3_04` de tamanho 8 e `C3_16/C3_17` de tamanho 4; o grau 3 total ainda nao esta fechado; nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se as formulas restantes forem consolidadas em subtotal ou se a tabela for ampliada.
* **Proximo passo:** Consolidar o subtotal 48+24+12 ou derivar diretamente as tres orbitas finais.
* **Transferencia possivel:** O controle por reducao de fibra corrigida deve ser mantido para as orbitas finais, porque a soma direta sozinha nao detecta erro de decomposicao.

## Exploracao Proativa

* **Resultado obtido:** 348/364 termos cubicos estao fechados por formulas polinomiais.
* **3 perguntas que ninguem fez:**
  1. As tres orbitas finais sao suficientes para fechar o grau 3 inteiro como polinomio?
  2. A classe `C3_09` e uma borda cubica isolada ou parte de uma familia que reaparece em grau 4?
  3. Se o grau 3 fechar sem conteudo aritmetico, o primeiro candidato real para `W_3` deve ser deslocado para grau 4?
* **Conexao inesperada mais promissora:** Atacar as tres orbitas finais diretamente, pois o saldo agora e pequeno.
* **Por que pode ser real:** Restam apenas 16 termos; uma derivacao completa do grau 3 parece viavel sem ferramentas modulares.
* **Teste minimo para verificar:** Auditar `C3_04`, `C3_16` e `C3_17` por soma direta e fibra; depois consolidar o grau 3 total.
* **Custo estimado:** baixo.

---

## [29 Jul 2026] - Orbitas finais e bloco cubico total

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional/formal local.
* **Hipotese:** As tres orbitas finais `C3_04`, `C3_16` e `C3_17` fecham o grau 3 inteiro como polinomio.
* **Predicao:** `C3_04=3(p-3)(p-5)`, `C3_16=C3_17=-6(p-5)`, e o bloco cubico total deve ser `B3=-12p^3+576p^2-5268p+13440`.
* **Implementacao/Teste:** Criado `teorias/orbitas_finais_e_bloco_cubico_total_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_orbitas_finais_e_bloco_cubico_total_c4_gamma.py`; resultado salvo em `resultados/auditoria_orbitas_finais_e_bloco_cubico_total_c4_gamma.txt`.
* **Arquivos:** `teorias/orbitas_finais_e_bloco_cubico_total_c4_gamma_v1.md`; `validacoes/auditoria_orbitas_finais_e_bloco_cubico_total_c4_gamma.py`; `resultados/auditoria_orbitas_finais_e_bloco_cubico_total_c4_gamma.txt`; `teorias/formulas_cubicas_tamanho12_c4_gamma_v1.md`; `validacoes/auditoria_formulas_cubicas_tamanho12_c4_gamma.py`; `resultados/auditoria_formulas_cubicas_tamanho12_c4_gamma.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Foram testados 7 primos `p == 1 mod 4` ate `53`. As orbitas finais valem `C3_04=3(p-3)(p-5)` e `C3_16=C3_17=-6(p-5)`. O subtotal final e `24(p-5)^2`; o grau 3 completo e `B3=-12p^3+576p^2-5268p+13440`.
* **Status:** S1-252 concluida; S1-253 aberta para comparar `C0+L_total+B2+B3` contra `M4` bruto.
* **Motivo:** Todos os 364 termos cubicos agora estao fechados como polinomio; qualquer conteudo nao polinomial em `M4` deve surgir em graus `>=4`.
* **Anomalia Detectada:** O bloco cubico total muda de sinal: por exemplo `B3(29)=52416`, mas `B3(37)=-768` e `B3(53)=-434304`. Isso reforca a necessidade de comparar o novo prefixo contra `M4` antes de interpretar residuo.
* **Red Team:** A primeira formula agregada de S1-251 estava com subtotal errado; a auditoria final forçou a correcao para `S3_12=-12(p-5)(p^2-11p+52)` antes de aceitar `B3`.
* **Limitacao:** Nao fecha graus `4+`, nao valida `X_k` nem `W_3`, nao compara ainda o prefixo atualizado com `M4`.
* **Deve repetir?** Sim se qualquer classe cubica for reparametrizada ou se a tabela bruta for ampliada.
* **Proximo passo:** Recalcular `P3=C0+L_total+B2+B3` e medir `R_ge4=M4-P3` na tabela bruta S1-238.
* **Transferencia possivel:** A estrategia por grau virou gate forte: antes de buscar modulo/forms, fechar o maior bloco polinomial possivel.

## Exploracao Proativa

* **Resultado obtido:** O grau 3 completo de `M4` e polinomial.
* **3 perguntas que ninguem fez:**
  1. O residuo apos grau 3 passa a ter fator de borda que falhava em `R_ge3`?
  2. O primeiro grau com conteudo aritmetico real e exatamente o grau 4, por simetria de quatro variaveis?
  3. A mudanca de sinal de `B3` explica parte da faixa inicial de zeros de `c4(Gamma_e)`?
* **Conexao inesperada mais promissora:** Testar novamente fatores simples no residuo `R_ge4`, pois o fechamento cubico pode revelar uma divisibilidade escondida.
* **Por que pode ser real:** O residuo `R_ge3` misturava grau 3 polinomial com graus superiores; remover `B3` pode limpar o sinal.
* **Teste minimo para verificar:** Criar auditoria de prefixo `P3` e CSV com `M4`, `P3`, `R_ge4` e fatores simples.
* **Custo estimado:** baixo.

---

## [29 Jul 2026] - Prefixo cubico `C0+L+B2+B3` contra `M4`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** O prefixo `P3=C0+L_total+B2+B3` isola o residuo de graus `>=4` na expansao de `M4=24*2^14*c_4(Gamma_e)`.
* **Predicao:** A tabela bruta S1-238 deve permitir calcular exatamente `R_ge4=M4-P3` e verificar se o fechamento cubico revela novo fator de borda.
* **Implementacao/Teste:** Criado `teorias/prefixo_cubico_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_prefixo_cubico_c4_gamma.py`; resultados salvos em `resultados/auditoria_prefixo_cubico_c4_gamma.txt` e `resultados/prefixo_cubico_c4_gamma.csv`. A auditoria de tamanho 24 foi rerodada apos corrigir o subtotal documentado.
* **Arquivos:** `teorias/prefixo_cubico_c4_gamma_v1.md`; `validacoes/auditoria_prefixo_cubico_c4_gamma.py`; `resultados/auditoria_prefixo_cubico_c4_gamma.txt`; `resultados/prefixo_cubico_c4_gamma.csv`; `validacoes/auditoria_formulas_cubicas_tamanho24_c4_gamma.py`; `teorias/formulas_cubicas_tamanho24_c4_gamma_v1.md`; `resultados/auditoria_formulas_cubicas_tamanho24_c4_gamma.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Foram processadas 38 linhas da tabela bruta. O novo residuo `R_ge4` tem gcd `48`, e todas as linhas nao nulas sao divisiveis por `48`, mas nao ha divisibilidade universal por `(p-4)(p-5)`. O primeiro `c4(Gamma_e)` nao nulo continua em `p=97`.
* **Status:** S1-253 concluida; S1-254 aberta para testar fatores finos de `R_ge4` ou classificar os termos quarticos.
* **Motivo:** O grau 3 foi removido do residuo; qualquer busca de estrutura agora deve mirar graus `>=4`, nao o saldo antigo `R_ge3`.
* **Anomalia Detectada:** `R_ge4` ainda muda de sinal. Nas primeiras linhas nao nulas: `p=97` da `R_ge4=4635888`, `p=109` da `-18603456`, `p=137` da `7886448`.
* **Red Team:** O teste confirmou que fechar grau 3 nao restaura fator universal `(p-4)(p-5)`. Isso evita impor uma normalizacao falsa ao proximo bloco.
* **Limitacao:** Nao deriva graus `4+`, nao classifica quarticos, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se a tabela bruta for ampliada ou se qualquer bloco de grau `0..3` for alterado.
* **Proximo passo:** Antes de expandir `binom(14,4)=1001` quarticos, testar fatores simples/normalizacoes finas do `R_ge4`.
* **Transferencia possivel:** O protocolo prefixo-residuo deve ser repetido apos cada grau fechado.

## Exploracao Proativa

* **Resultado obtido:** `R_ge4` foi isolado e ainda nao tem fator de borda universal.
* **3 perguntas que ninguem fez:**
  1. A divisibilidade por `48` e a escala natural permanente dos residuos de graus altos?
  2. O grau 4 total pode ser o primeiro local onde aparece conteudo aritmetico nao polinomial, por envolver todas as quatro variaveis?
  3. A troca de sinal em `R_ge4` antecipa cancelamento completo dos zeros iniciais de `c4(Gamma_e)`?
* **Conexao inesperada mais promissora:** Fazer diagnostico de fatores finos antes da classificacao quartica completa.
* **Por que pode ser real:** A classificacao quartica tem 1001 termos; uma normalizacao errada multiplicaria trabalho improdutivo.
* **Teste minimo para verificar:** Adaptar a auditoria de fatores S1-246 para `residual_ge4` e testar fatores `p-a`, pares de borda e gcds por classe de sinal.
* **Custo estimado:** baixo.

---

## [29 Jul 2026] - Fatores simples do residuo `R_ge4`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional local.
* **Hipotese:** Depois de remover o bloco cubico, `R_ge4=M4-(C0+L_total+B2+B3)` poderia revelar um fator simples de borda antes da classificacao quartica.
* **Predicao:** Se houver fator universal, algum `p-a` ou `(p-a)(p-b)` deve dividir todas as linhas nao nulas de `R_ge4`.
* **Implementacao/Teste:** Criado `teorias/fatores_residuo_ge4_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_fatores_residuo_ge4_c4_gamma.py`; resultados salvos em `resultados/auditoria_fatores_residuo_ge4_c4_gamma.txt` e `resultados/fatores_residuo_ge4_c4_gamma.csv`.
* **Arquivos:** `teorias/fatores_residuo_ge4_c4_gamma_v1.md`; `validacoes/auditoria_fatores_residuo_ge4_c4_gamma.py`; `resultados/auditoria_fatores_residuo_ge4_c4_gamma.txt`; `resultados/fatores_residuo_ge4_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` como diagnostico. Nenhum fator de borda `p-a` ou par `(p-a)(p-b)` passou nas 37 linhas com residuo nao nulo. A normalizacao constante maxima detectada pelo gcd foi `48`; o mesmo gcd apareceu nos residuos positivos, negativos, com `c4=0` e com `c4!=0`.
* **Status:** S1-254 concluida; S1-255 aberta para classificar os `binom(14,4)=1001` termos quarticos por incidencia.
* **Motivo:** O teste evita impor normalizacao falsa ao bloco quartico; a unica escala robusta detectada continua sendo `48`.
* **Anomalia Detectada:** `p-5` divide apenas 17/37 residuos nao nulos e falha ja no primeiro caso com `c4` nao nulo (`p=97`). Logo, mesmo apos remover o grau 3, a borda natural `(p-4)(p-5)` continua falsa.
* **Red Team:** A auditoria separa linhas totais e nao nulas e testa gcd por sinal e por `c4=0/naozero`; zeros iniciais nao podem criar falso fator universal.
* **Limitacao:** Divisibilidade nao deriva grau 4, nao prova ausencia de estrutura, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se a tabela de `R_ge4` for ampliada ou se o prefixo `P3` mudar.
* **Proximo passo:** Classificar os 1001 termos quarticos por orbitas sob `S4` e troca global `0<->1`, auditando constancia em primos pequenos.
* **Transferencia possivel:** Manter gcd `48` como controle de escala, mas nao como prova estrutural.

## Exploracao Proativa

* **Resultado obtido:** `R_ge4` nao tem fator de borda universal simples.
* **3 perguntas que ninguem fez:**
  1. O bloco quartico total pode ser separado em poucas orbitas polinomiais mais uma orbita aritmetica dominante?
  2. O gcd `48` e consequencia apenas da escala `24*2^14` e simetria, ou restringe combinatoriamente graus altos?
  3. As orbitas quarticas que usam todos os seis fatores internos sao as primeiras candidatas a conteudo nao polinomial?
* **Conexao inesperada mais promissora:** Classificar quarticos por orbitas antes de calcular formulas, como no grau 3.
* **Por que pode ser real:** No grau 3, a classificacao orbital reduziu 364 termos a 18 classes e fechou tudo como borda.
* **Teste minimo para verificar:** Particionar os 1001 quarticos em classes canonicas e auditar valores por classe em `p=5,13,17`.
* **Custo estimado:** medio.

---

## [29 Jul 2026] - Classificacao quartica de `M4`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional local.
* **Hipotese:** A acao de `S4` nas quatro variaveis, combinada com a troca global `0<->1` nos fatores ancora, particiona os `binom(14,4)=1001` termos quarticos de `M4` em classes com valores constantes.
* **Predicao:** Cada representante orbital deve gerar uma classe completa, sem perda/duplicacao de termos, e todos os membros da mesma classe devem ter o mesmo valor por soma direta em `p=5,13,17`.
* **Implementacao/Teste:** Criado `teorias/classificacao_quartica_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_classificacao_quartica_c4_gamma.py`; resultados salvos em `resultados/auditoria_classificacao_quartica_c4_gamma.txt` e `resultados/classificacao_quartica_c4_gamma.csv`.
* **Arquivos:** `teorias/classificacao_quartica_c4_gamma_v1.md`; `validacoes/auditoria_classificacao_quartica_c4_gamma.py`; `resultados/auditoria_classificacao_quartica_c4_gamma.txt`; `resultados/classificacao_quartica_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Os 1001 termos foram particionados em 40 orbitas. Histograma de tamanhos: `{2:1, 3:1, 6:2, 8:3, 12:6, 24:17, 48:10}`. A constancia por orbita passou em `p=5,13,17`.
* **Status:** S1-255 concluida; S1-256 aberta para derivar formulas das orbitas quarticas de maior impacto, com prioridade para as 10 orbitas de tamanho 48.
* **Motivo:** A classificacao reduz a camada quartica de 1001 termos para 40 alvos auditaveis, viabilizando derivacao por lote e subtotais antes de qualquer tentativa com `X_k` ou `W_3`.
* **Anomalia Detectada:** O histograma e mais espalhado que no grau 3 e inclui uma orbita de tamanho 3, impossivel no bloco cubico. Isso sinaliza estabilizadores maiores em configuracoes quarticas puramente internas/ancora e pode gerar formulas de baixa dimensao.
* **Red Team:** A auditoria verifica tres falhas potenciais: contagem total, igualdade entre classe canonica e orbita gerada, e constancia de valores por classe. Todos passaram. A constancia em primos pequenos nao e formula fechada.
* **Limitacao:** Nao deriva formulas do grau 4, nao consolida o bloco quartico total, nao explica `R_ge4`, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se a acao de simetria for refinada, se novas tabelas forem usadas, ou antes de promover qualquer formula quartica.
* **Proximo passo:** Atacar as 10 orbitas de tamanho 48, derivando representantes por fibras e consolidando um subtotal parcial contra soma direta.
* **Transferencia possivel:** O protocolo de classificacao orbital deve ser repetido para grau 5 se o grau 4 fechar majoritariamente como borda.

## Exploracao Proativa

* **Resultado obtido:** A camada quartica foi reduzida de 1001 termos para 40 orbitas.
* **3 perguntas que ninguem fez:**
  1. As 10 orbitas de tamanho 48 concentram todo o conteudo nao polinomial, ou apenas o maior volume combinatorio?
  2. A orbita de tamanho 3 vem de um desenho de arestas internas complementar e pode ser avaliada por um invariante de `K4`?
  3. O primeiro candidato real para conteudo modular aparece quando um quartico toca simultaneamente as seis diferencas `Eij`, em vez de apenas ancoras?
* **Conexao inesperada mais promissora:** Separar orbitas por numero de fatores internos `Eij` antes de derivar formulas.
* **Por que pode ser real:** O grau dos fatores internos controla quantas diagonais e restricoes de cross-ratio aparecem; isso pode predizer quais orbitas exigem soma de Legendre nao polinomial.
* **Teste minimo para verificar:** Enriquecer o CSV com estatisticas `num_A`, `num_E`, vertices incidentes e valor observado, depois priorizar as classes com maior `num_E`.
* **Custo estimado:** baixo.

---

## [29 Jul 2026] - Formulas quarticas das orbitas de tamanho 48

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** As dez orbitas quarticas de tamanho `48` de S1-255 ainda sao termos de borda e devem colapsar em poucas formulas polinomiais simples.
* **Predicao:** Tres orbitas devem valer `(p-5)(p-7)`, cinco orbitas devem valer `2(p-4)(p-5)`, duas orbitas devem valer `-6(p-5)`, e o subtotal deve ser `48(p-5)(13p-73)`.
* **Implementacao/Teste:** Criado `teorias/formulas_quarticas_tamanho48_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_formulas_quarticas_tamanho48_c4_gamma.py`; resultado salvo em `resultados/auditoria_formulas_quarticas_tamanho48_c4_gamma.txt`.
* **Arquivos:** `teorias/formulas_quarticas_tamanho48_c4_gamma_v1.md`; `validacoes/auditoria_formulas_quarticas_tamanho48_c4_gamma.py`; `resultados/auditoria_formulas_quarticas_tamanho48_c4_gamma.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Foram fechadas as 10 orbitas de tamanho 48, cobrindo 480 dos 1001 termos quarticos. A constancia orbital passou em `p=5,13,17`; representantes e subtotal passaram em `p=5,13,17,29,37,41,53`.
* **Status:** S1-256 concluida; S1-257 aberta para derivar as 17 orbitas quarticas de tamanho 24 e consolidar subtotal `48+24`.
* **Motivo:** O maior bloco quartico fechou sem conteudo modular, deslocando qualquer hipotese `X_k/W_3` para orbitas menores ou graus superiores.
* **Anomalia Detectada:** Todas as orbitas de tamanho maximo repetiram polinomios de borda ja vistos nos graus anteriores; nenhuma exigiu termo novo. Isso sugere que tamanho orbital alto nao implica complexidade aritmetica.
* **Red Team:** A primeira auditoria tentou recomputar todos os 480 membros ate `p=53` e estourou o limite de 120s. O protocolo foi corrigido: constancia orbital completa apenas em `p=5,13,17`, formulas por representante em 7 primos e subtotal por multiplicidade. Isso preserva o teste essencial sem custo quadratico desnecessario.
* **Limitacao:** Nao fecha as outras 30 orbitas quarticas, nao prova formalmente as formulas por fibras, nao consolida o grau 4 total, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se as formulas forem promovidas para prova formal; nesse caso, substituir ajuste por derivacao de fibras.
* **Proximo passo:** Derivar as orbitas de tamanho 24 e comparar se tambem repetem as mesmas tres familias.
* **Transferencia possivel:** Nas proximas auditorias, separar validacao de constancia orbital e validacao de formula para evitar custo explosivo.

## Exploracao Proativa

* **Resultado obtido:** 480/1001 termos quarticos foram fechados como polinomios de borda.
* **3 perguntas que ninguem fez:**
  1. As orbitas de tamanho 24 sao o primeiro local onde aparecem valores fora das tres familias de borda?
  2. A complexidade aritmetica esta correlacionada com estabilizador grande, e nao com tamanho orbital grande?
  3. A classe de tamanho 3 pode funcionar como "sensor" do nucleo interno `Eij` e antecipar o residuo nao polinomial?
* **Conexao inesperada mais promissora:** Priorizar orbitas por estabilizador/estrutura interna, nao apenas por multiplicidade.
* **Por que pode ser real:** O maior tamanho orbital acabou sendo simples; configuracoes mais simetricas podem concentrar as restricoes geometricas.
* **Teste minimo para verificar:** Depois das orbitas de tamanho 24, auditar separadamente as orbitas de tamanho `3`, `2` e `6`.
* **Custo estimado:** baixo.

---

## [29 Jul 2026] - Formulas quarticas das orbitas de tamanho 24

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** As 17 orbitas quarticas de tamanho `24` ainda colapsam em familias polinomiais de borda, possivelmente com uma excecao cubica.
* **Predicao:** Sete orbitas devem valer `(p-5)(p-7)`, seis orbitas devem valer `2(p-4)(p-5)`, tres orbitas devem valer `-6(p-5)`, uma orbita deve valer `-(p-3)(p-4)(p-5)`, e o subtotal deve ser `-24(p-5)(p^2-26p+127)`.
* **Implementacao/Teste:** Criado `teorias/formulas_quarticas_tamanho24_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_formulas_quarticas_tamanho24_c4_gamma.py`; resultado salvo em `resultados/auditoria_formulas_quarticas_tamanho24_c4_gamma.txt`.
* **Arquivos:** `teorias/formulas_quarticas_tamanho24_c4_gamma_v1.md`; `validacoes/auditoria_formulas_quarticas_tamanho24_c4_gamma.py`; `resultados/auditoria_formulas_quarticas_tamanho24_c4_gamma.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Foram fechadas 17 orbitas de tamanho 24, cobrindo 408 dos 1001 termos quarticos. A constancia orbital passou em `p=5,13,17`; representantes e subtotal passaram em `p=5,13,17,29,37,41,53`. Junto com S1-256, 888/1001 termos quarticos estao fechados.
* **Status:** S1-257 concluida; S1-258 aberta para consolidar o subtotal quartico `48+24`.
* **Motivo:** O bloco de tamanho 24 confirma que a maior parte do grau 4 ainda e borda polinomial; as orbitas menores devem ser atacadas depois de consolidar a contabilidade parcial.
* **Anomalia Detectada:** A classe `A10*A20*E13*E23` e a unica de tamanho 24 com formula cubica `-(p-3)(p-4)(p-5)`, muito maior em modulo que as demais. Isso sugere mais diagonais removidas ou uma configuracao interna mais restritiva, mas ainda e polinomial.
* **Red Team:** A auditoria separa constancia orbital e formula por representante para evitar custo explosivo; o subtotal por multiplicidade passou em 7 primos. A inferencia ainda nao substitui prova por fibra.
* **Limitacao:** Nao fecha as 13 orbitas quarticas restantes, nao prova formalmente as formulas por fibras, nao consolida o grau 4 total, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se o subtotal `48+24` falhar ou se a derivacao formal exigir prova termo a termo.
* **Proximo passo:** Consolidar `S4_48 + S4_24`; depois derivar as orbitas de tamanho 12.
* **Transferencia possivel:** A classe cubica isolada deve ser comparada com `C3_09`, que tambem apareceu como excecao cubica em tamanho menor.

## Exploracao Proativa

* **Resultado obtido:** 888/1001 termos quarticos estao fechados como polinomios de borda.
* **3 perguntas que ninguem fez:**
  1. As excecoes cubicas `C3_09` e `C4_24` compartilham o mesmo desenho de incidencia apos esquecer um fator?
  2. O saldo de 113 termos restantes ainda pode cancelar todo conteudo nao polinomial do grau 4?
  3. As orbitas pequenas sao pequenas por estabilizador grande ou por representar subgrafos internos especiais?
* **Conexao inesperada mais promissora:** Comparar a classe `C4_24` com a excecao cubica `C3_09` antes de procurar `W_3`.
* **Por que pode ser real:** Ambas produzem `-(p-3)(p-4)(p-5)` em camadas diferentes, indicando uma familia de borda cubica recorrente.
* **Teste minimo para verificar:** Criar tabela de incidencia `A/E` e inclusao de fatores para `C3_09` e `C4_24`, buscando relacao por multiplicacao/remocao de fator.
* **Custo estimado:** baixo.

---

## [29 Jul 2026] - Subtotal quartico `48+24`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Os blocos quarticos de tamanho `48` e `24` consolidados em S1-256/S1-257 somam um subtotal polinomial por multiplicidades orbitais.
* **Predicao:** A cobertura deve ser `27` orbitas e `888/1001` termos, com subtotal `S4_48_24=-24(p-5)(p^2-52p+273)`.
* **Implementacao/Teste:** Criado `teorias/subtotal_quartico_48_24_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_subtotal_quartico_48_24_c4_gamma.py`; resultado salvo em `resultados/auditoria_subtotal_quartico_48_24_c4_gamma.txt`. A auditoria S1-256 foi rerodada apos correcao algebrica de `S4_48`.
* **Arquivos:** `teorias/subtotal_quartico_48_24_c4_gamma_v1.md`; `validacoes/auditoria_subtotal_quartico_48_24_c4_gamma.py`; `resultados/auditoria_subtotal_quartico_48_24_c4_gamma.txt`; `validacoes/auditoria_formulas_quarticas_tamanho48_c4_gamma.py`; `resultados/auditoria_formulas_quarticas_tamanho48_c4_gamma.txt`; `teorias/formulas_quarticas_tamanho48_c4_gamma_v1.md`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` apos correcao. Cobertura `27` orbitas, `888` membros. O subtotal validado em `p=5,13,17,29,37,41,53` e `-24(p-5)(p^2-52p+273)`.
* **Status:** S1-258 concluida; S1-259 aberta para derivar as 6 orbitas quarticas de tamanho 12.
* **Motivo:** A consolidacao cria um gate contábil antes de atacar as 13 orbitas restantes e evita carregar erro de sinal/expansao para o grau 4 total.
* **Anomalia Detectada:** A primeira execucao de S1-258 falhou: a forma registrada para `S4_48`, `48(13p^2-158p+485)`, nao batia com a soma direta. A forma correta, confirmada ao rerodar S1-256, e `48(p-5)(13p-73)`.
* **Red Team:** O teste compara tres quantidades por primo: soma direta dos representantes por multiplicidade, soma das formulas individuais e subtotal fechado. A falha inicial demonstrou que esse red team e necessario, nao apenas burocratico.
* **Limitacao:** Ainda restam 13 orbitas quarticas, totalizando 113 termos. O grau 4 total nao esta fechado; `X_k` e `W_3` seguem sem validacao positiva.
* **Deve repetir?** Sim apos fechar orbitas de tamanho 12, e novamente apos fechar todo o grau 4.
* **Proximo passo:** Derivar as 6 orbitas quarticas de tamanho 12 e consolidar `48+24+12`.
* **Transferencia possivel:** Toda consolidação parcial deve recompor por representantes/multiplicidades e nao apenas somar expressoes copiadas.

## Exploracao Proativa

* **Resultado obtido:** 888/1001 termos quarticos estao consolidados por subtotal corrigido.
* **3 perguntas que ninguem fez:**
  1. O saldo de 113 termos restantes pode ser exatamente o primeiro componente nao polinomial?
  2. As orbitas de tamanho 12 repetem a excecao cubica `-(p-3)(p-4)(p-5)` ou introduzem nova familia?
  3. O fator comum `(p-5)` nos subtotais quarticos fechados sobrevive ate o grau 4 total?
* **Conexao inesperada mais promissora:** Usar S1-258 como detector de erro algébrico obrigatorio antes de qualquer interpretacao de residuo.
* **Por que pode ser real:** A primeira tentativa falhou exatamente por erro simbolico em subtotal, nao por erro nos valores orbitais.
* **Teste minimo para verificar:** Repetir a mesma auditoria ao fechar as orbitas de tamanho 12.
* **Custo estimado:** baixo.

---

## [29 Jul 2026] - Formulas quarticas das orbitas de tamanho 12

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** As 6 orbitas quarticas de tamanho `12` ainda colapsam em formulas polinomiais de borda e permitem consolidar a cobertura parcial `48+24+12`.
* **Predicao:** As orbitas devem valer `3(p-3)(p-5)`, `-6(p-5)`, `(p-5)(p-7)`, `-6(p-5)`, `-6(p-5)` e `2(p-4)(p-5)`; o subtotal deve ser `72(p-7)(p-5)`; o acumulado deve ser `-24(p-49)(p-6)(p-5)`.
* **Implementacao/Teste:** Criado `teorias/formulas_quarticas_tamanho12_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_formulas_quarticas_tamanho12_c4_gamma.py`; resultado salvo em `resultados/auditoria_formulas_quarticas_tamanho12_c4_gamma.txt`.
* **Arquivos:** `teorias/formulas_quarticas_tamanho12_c4_gamma_v1.md`; `validacoes/auditoria_formulas_quarticas_tamanho12_c4_gamma.py`; `resultados/auditoria_formulas_quarticas_tamanho12_c4_gamma.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Foram fechadas 6 orbitas de tamanho 12, cobrindo 72 termos. A cobertura acumulada `48+24+12` passou para `960/1001` termos quarticos, com subtotal `-24(p-49)(p-6)(p-5)`.
* **Status:** S1-259 concluida; S1-260 aberta para derivar as 7 orbitas quarticas pequenas restantes (`8,6,3,2`) e consolidar o grau 4 completo.
* **Motivo:** A maior parte do grau 4 continua polinomial. Restam apenas 41 termos; agora e plausivel fechar a camada inteira antes de qualquer comparacao com `R_ge4`.
* **Anomalia Detectada:** Surgiu uma familia nova `3(p-3)(p-5)` em `C4_08`, ainda polinomial. O subtotal acumulado fatorou como `-24(p-49)(p-6)(p-5)`, introduzindo fatores que nao devem ser interpretados como divisibilidade do grau 4 total antes das orbitas restantes.
* **Red Team:** A auditoria recompõe constancia orbital em `p=5,13,17`, formulas de representantes em 7 primos, subtotal `S4_12` e subtotal acumulado `48+24+12`. O custo chegou perto do limite de 120s; a proxima auditoria deve ser mais enxuta.
* **Limitacao:** Ainda restam 7 orbitas quarticas, totalizando 41 termos. Nao fecha o grau 4 completo, nao compara com `R_ge4`, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim ao consolidar o grau 4 completo.
* **Proximo passo:** Derivar orbitas pequenas de tamanhos `8`, `6`, `3` e `2`; depois consolidar `B4`.
* **Transferencia possivel:** A nova familia `3(p-3)(p-5)` deve ser monitorada nas orbitas pequenas para ver se e borda recorrente.

## Exploracao Proativa

* **Resultado obtido:** 960/1001 termos quarticos estao fechados como polinomiais.
* **3 perguntas que ninguem fez:**
  1. Os 41 termos restantes carregam todo o residuo de grau 4 ou cancelam para fechar `B4` como polinomio?
  2. O fator `(p-49)` no subtotal parcial e apenas artefato de corte ou antecipa cancelamento nas orbitas pequenas?
  3. A orbita de tamanho 2 ou 3 corresponde a configuracao interna completa de quatro fatores e pode ser o primeiro candidato real a conteudo nao polinomial?
* **Conexao inesperada mais promissora:** Fechar diretamente todas as orbitas pequenas em uma unica auditoria.
* **Por que pode ser real:** Restam poucos termos e a classificacao completa ja esta disponivel; separar demais aumentaria custo documental sem ganho.
* **Teste minimo para verificar:** Auditar representantes das 7 orbitas restantes e recompor o grau 4 total.
* **Custo estimado:** medio.

---

## [29 Jul 2026] - Bloco quartico total

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** As 7 orbitas quarticas pequenas restantes tambem sao polinomiais, fechando o grau 4 total de `M4` sem `X_k` ou `W_3`.
* **Predicao:** As orbitas pequenas devem somar `S4_small=-3(p-5)(3p^2-33p+112)` e o bloco quartico total deve ser `B4=-33(p-5)(p^2-43p+224)`.
* **Implementacao/Teste:** Criado `teorias/bloco_quartico_total_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_bloco_quartico_total_c4_gamma.py`; resultado salvo em `resultados/auditoria_bloco_quartico_total_c4_gamma.txt`.
* **Arquivos:** `teorias/bloco_quartico_total_c4_gamma_v1.md`; `validacoes/auditoria_bloco_quartico_total_c4_gamma.py`; `resultados/auditoria_bloco_quartico_total_c4_gamma.txt`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. As 40 orbitas quarticas e os `1001/1001` termos foram cobertos. O bloco de grau 4 completo e `B4=-33(p-5)(p^2-43p+224)`.
* **Status:** S1-260 concluida; S1-261 aberta para comparar `P4=C0+L+B2+B3+B4` com `M4` bruto e isolar `R_ge5`.
* **Motivo:** O grau 4 inteiro fechou como polinomio. Qualquer componente aritmetico nao polinomial em `M4` deve ser procurado em graus `>=5`.
* **Anomalia Detectada:** A auditoria completa com 7 primos estourou o limite de 120s. A versao final manteve constancia orbital completa das 7 orbitas pequenas em `p=5,13,17` e validou representantes/bloco total em 6 primos `p=5,13,17,29,37,41`.
* **Red Team:** O teste exige cobertura `1001/1001`, formulas para representantes pequenos, recomposicao do subtotal pequeno e recomposicao de `B4` total. Ainda nao compara com a tabela bruta `M4`.
* **Limitacao:** Nao calcula `R_ge5`, nao testa divisibilidade do novo residuo, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se a tabela bruta for ampliada ou se alguma formula quartica for formalizada por fibra e alterada.
* **Proximo passo:** Calcular `P4` e `R_ge5=M4-P4` contra a tabela bruta S1-238.
* **Transferencia possivel:** O protocolo por grau deve continuar: fechar grau 5 antes de procurar formas modulares.

## Exploracao Proativa

* **Resultado obtido:** Os graus `0..4` de `M4` estao fechados como polinomiais.
* **3 perguntas que ninguem fez:**
  1. O residuo `R_ge5` ainda muda de sinal ou ganha fator estrutural novo?
  2. O primeiro termo nao polinomial so aparece em grau 5 por ser o primeiro grau capaz de carregar momento tipo `T5/W3`?
  3. A divisibilidade por `(p-5)` de `B4` persiste no prefixo total ou cancela contra graus anteriores?
* **Conexao inesperada mais promissora:** Comparar imediatamente `P4` contra `M4`, antes de derivar grau 5, para medir o tamanho e os fatores de `R_ge5`.
* **Por que pode ser real:** A comparacao por prefixo ja revelou erro/fator falso em etapas anteriores; ela deve guiar a proxima camada.
* **Teste minimo para verificar:** Adaptar a auditoria de prefixo cubico para incluir `B4` e produzir CSV `prefixo_quartico_c4_gamma.csv`.
* **Custo estimado:** baixo.

---

## [29 Jul 2026] - Prefixo quartico `C0+L+B2+B3+B4` contra `M4`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** O prefixo `P4=C0+L_total+B2+B3+B4` remove todo o grau 4 de `M4`, isolando um residuo de graus `>=5`.
* **Predicao:** A tabela bruta deve permitir calcular `R_ge5=M4-P4`; se o fechamento quartico removeu uma camada real, o perfil de divisibilidade pode mudar em relacao a `R_ge4`.
* **Implementacao/Teste:** Criado `teorias/prefixo_quartico_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_prefixo_quartico_c4_gamma.py`; resultados salvos em `resultados/auditoria_prefixo_quartico_c4_gamma.txt` e `resultados/prefixo_quartico_c4_gamma.csv`.
* **Arquivos:** `teorias/prefixo_quartico_c4_gamma_v1.md`; `validacoes/auditoria_prefixo_quartico_c4_gamma.py`; `resultados/auditoria_prefixo_quartico_c4_gamma.txt`; `resultados/prefixo_quartico_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Foram processadas 38 linhas. `R_ge5` tem gcd nao nulo `24`, nao e universalmente divisivel por `48`, por `p-5` nem por `(p-4)(p-5)`, e ainda muda de sinal.
* **Status:** S1-261 concluida; S1-262 aberta para testar fatores finos de `R_ge5`.
* **Motivo:** Graus `0..4` estao fechados como polinomiais; a proxima decisao deve usar o novo residuo, nao `R_ge4`.
* **Anomalia Detectada:** Remover `B4` reduziu a normalizacao constante robusta de `48` para `24`. Isso mostra que o gcd `48` de `R_ge4` era parcialmente sustentado pela camada quartica, nao um invariante permanente do residuo alto.
* **Red Team:** A auditoria recompõe `P4` componente a componente, salva CSV e testa divisibilidade por `48`, `p-5` e `(p-4)(p-5)`. Nenhum desses fatores e universal.
* **Limitacao:** Nao deriva grau 5, nao testa todos os fatores finos, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se `B4` for alterado ou se a tabela bruta for ampliada.
* **Proximo passo:** Adaptar a auditoria de fatores para `R_ge5`, separando residuos por sinal, `c4=0` e `c4!=0`.
* **Transferencia possivel:** O protocolo prefixo-residuo continua util como detector de normalizacoes falsas antes de classificacoes grandes.

## Exploracao Proativa

* **Resultado obtido:** `R_ge5` foi isolado e perdeu a divisibilidade universal por `48`.
* **3 perguntas que ninguem fez:**
  1. A queda de gcd `48 -> 24` sinaliza uma paridade nova em graus impares?
  2. O grau 5 pode ser a primeira camada com termo tipo `T5`, por simetria combinatoria do numero de fatores?
  3. A ausencia de fator `p-5` em `R_ge5` invalida a estrategia de remover bordas antes da classificacao de grau 5?
* **Conexao inesperada mais promissora:** Testar gcd por paridade de sinal e por `c4=0/naozero`, porque a queda para `24` pode vir de uma subpopulacao.
* **Por que pode ser real:** O comportamento mudou exatamente ao remover a camada quartica completa, nao por ajuste parcial.
* **Teste minimo para verificar:** Rodar auditoria de fatores finos de `R_ge5`.
* **Custo estimado:** baixo.

---

## [29 Jul 2026] - Fatores simples do residuo `R_ge5`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional local.
* **Hipotese:** Depois de remover os graus `0..4`, `R_ge5` poderia revelar um fator simples de borda ou uma normalizacao constante mais fina.
* **Predicao:** Se houver estrutura de borda, algum `p-a` ou par `(p-a)(p-b)` deve dividir todas as linhas nao nulas; se a queda `48 -> 24` for localizada, os gcds por sinal ou por `c4=0/naozero` devem diferir.
* **Implementacao/Teste:** Criado `teorias/fatores_residuo_ge5_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_fatores_residuo_ge5_c4_gamma.py`; resultados salvos em `resultados/auditoria_fatores_residuo_ge5_c4_gamma.txt` e `resultados/fatores_residuo_ge5_c4_gamma.csv`.
* **Arquivos:** `teorias/fatores_residuo_ge5_c4_gamma_v1.md`; `validacoes/auditoria_fatores_residuo_ge5_c4_gamma.py`; `resultados/auditoria_fatores_residuo_ge5_c4_gamma.txt`; `resultados/fatores_residuo_ge5_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` como diagnostico. O gcd global, por sinal e por `c4=0/naozero` e `24`. Nenhum fator de borda `p-a` ou par `(p-a)(p-b)` passou nas 37 linhas nao nulas. `48` passa em apenas 21/37 linhas nao nulas.
* **Status:** S1-262 concluida; S1-263 aberta para classificar os `binom(14,5)=2002` termos quinticos por orbitas.
* **Motivo:** Nao ha normalizacao de borda segura para aplicar antes de atacar grau 5; classificar por orbitas e o proximo gate combinatorio.
* **Anomalia Detectada:** A queda para gcd `24` e uniforme em todos os subgrupos testados, nao uma mistura de sinais ou de linhas `c4=0`. Isso sugere mudanca estrutural real no residuo apos remover `B4`.
* **Red Team:** A auditoria separa linhas totais e nao nulas; zeros iniciais nao podem criar falso fator universal. Tambem testa subpopulacoes por sinal e por `c4`.
* **Limitacao:** Divisibilidade nao deriva grau 5, nao prova ausencia de estrutura aritmetica, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se `R_ge5` mudar apos revisao do prefixo ou se a tabela bruta for ampliada.
* **Proximo passo:** Classificar os termos quinticos por `S4` e troca global `0<->1`, auditando constancia orbital em primos pequenos.
* **Transferencia possivel:** A mesma sequencia grau -> prefixo -> fatores deve continuar apos fechar grau 5.

## Exploracao Proativa

* **Resultado obtido:** `R_ge5` nao tem fator de borda universal e tem escala constante `24`.
* **3 perguntas que ninguem fez:**
  1. O grau 5 e o primeiro que pode carregar exatamente a estrutura `T5`, por ter cinco fatores de caracteres?
  2. A escala `24` indica que o fator `2` perdido ao remover `B4` corresponde a uma paridade de grau impar?
  3. As orbitas quinticas pequenas, e nao as grandes, serao as primeiras a exibir conteudo nao polinomial?
* **Conexao inesperada mais promissora:** Classificar grau 5 inteiro antes de escolher representantes, para ver se ha poucas orbitas de alta multiplicidade.
* **Por que pode ser real:** Nos graus 3 e 4, a classificacao orbital reduziu drasticamente o problema e evitou falsas normalizacoes.
* **Teste minimo para verificar:** Particionar os 2002 quínticos em orbitas e auditar valores por classe em `p=5,13,17`.
* **Custo estimado:** medio.

---

## [29 Jul 2026] - Classificacao quintica de `M4`

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional local.
* **Hipotese:** A acao de `S4` nas quatro variaveis, combinada com a troca global `0<->1` nos fatores ancora, particiona os `binom(14,5)=2002` termos quinticos de `M4` em classes com valores constantes.
* **Predicao:** Cada representante orbital deve gerar uma classe completa, sem perda/duplicacao de termos, e todos os membros da mesma classe devem ter o mesmo valor por soma direta em `p=5,13`.
* **Implementacao/Teste:** Criado `teorias/classificacao_quintica_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_classificacao_quintica_c4_gamma.py`; resultados salvos em `resultados/auditoria_classificacao_quintica_c4_gamma.txt` e `resultados/classificacao_quintica_c4_gamma.csv`.
* **Arquivos:** `teorias/classificacao_quintica_c4_gamma_v1.md`; `validacoes/auditoria_classificacao_quintica_c4_gamma.py`; `resultados/auditoria_classificacao_quintica_c4_gamma.txt`; `resultados/classificacao_quintica_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Os 2002 termos foram particionados em 68 orbitas. Histograma de tamanhos: `{4:2, 6:3, 8:1, 12:4, 24:36, 48:22}`. A constancia por orbita passou em `p=5,13`.
* **Status:** S1-263 concluida; S1-264 aberta para derivar formulas das 22 orbitas quinticas de tamanho 48.
* **Motivo:** A classificacao reduz a camada de grau 5 de 2002 termos para 68 alvos auditaveis, viabilizando derivacao por blocos.
* **Anomalia Detectada:** Diferente do grau 4, o grau 5 nao tem orbitas de tamanho 2 ou 3; o histograma concentra 58 das 68 orbitas em tamanhos 24 e 48. Isso sugere menos estabilizadores extremos e mais volume em classes grandes.
* **Red Team:** A auditoria verifica contagem total, igualdade entre classe canonica e orbita gerada, e constancia de valores por classe. O teste de constancia foi limitado a `p=5,13` para custo; formulas exigem nova auditoria em mais primos.
* **Limitacao:** Nao deriva formulas de grau 5, nao consolida `B5`, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se a acao de simetria for refinada ou se a classificacao for usada para prova formal.
* **Proximo passo:** Derivar as 22 orbitas de tamanho 48 por representantes em varios primos e consolidar subtotal parcial.
* **Transferencia possivel:** A estrategia de atacar primeiro orbitas de tamanho maximo continua aplicavel, mas deve ser monitorada porque em grau 4 tamanho maximo foi simples.

## Exploracao Proativa

* **Resultado obtido:** Grau 5 foi reduzido de 2002 termos para 68 orbitas.
* **3 perguntas que ninguem fez:**
  1. As 22 orbitas de tamanho 48 ainda sao todas polinomiais, como no grau 4, ou aparece a primeira familia nao polinomial?
  2. A ausencia de orbitas de tamanho 2/3 em grau 5 reduz a chance de um nucleo interno excepcional?
  3. Os valores em `p=13` ja mostram novos valores `-112` e `16`; eles correspondem a polinomios de borda ou a familias novas?
* **Conexao inesperada mais promissora:** Priorizar familias por valor observado em `p=13`, nao apenas por tamanho.
* **Por que pode ser real:** `-112` e `16` nao apareceram como valores dominantes nos blocos quárticos fechados e podem sinalizar novas familias de grau 5.
* **Teste minimo para verificar:** Calcular representantes das orbitas de tamanho 48 em `p=17,29,37,41` e interpolar familias candidatas.
* **Custo estimado:** medio.

---

## [29 Jul 2026] - Diagnostico das orbitas quinticas de tamanho 48

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional local.
* **Hipotese:** As 22 orbitas quinticas de tamanho `48` poderiam repetir as familias de borda que fecharam as orbitas cubicas e quarticas de maior impacto.
* **Predicao:** Ao avaliar representantes em `p=13,17,29,37,41`, cada orbita deveria encaixar em uma formula de borda conhecida ou se separar em familia remanescente testavel.
* **Implementacao/Teste:** Criado `teorias/diagnostico_quinticas_tamanho48_c4_gamma_v1.md`; criado e executado `validacoes/diagnostico_quinticas_tamanho48_c4_gamma.py`; resultados salvos em `resultados/auditoria_diagnostico_quinticas_tamanho48_c4_gamma.txt` e `resultados/diagnostico_quinticas_tamanho48_c4_gamma.csv`.
* **Arquivos:** `teorias/diagnostico_quinticas_tamanho48_c4_gamma_v1.md`; `validacoes/diagnostico_quinticas_tamanho48_c4_gamma.py`; `resultados/auditoria_diagnostico_quinticas_tamanho48_c4_gamma.txt`; `resultados/diagnostico_quinticas_tamanho48_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` como diagnostico. Das 22 orbitas, 6 seguem `(p-5)(p-7)`, 6 seguem `-6(p-5)` e 10 nao encaixam nas familias de borda testadas. O subtotal das 12 orbitas fechadas e `288(p-5)(p-13)`.
* **Status:** S1-264 ficou em `REVIEW`; S1-265 foi aberta para ajustar as 10 orbitas remanescentes contra `u_p`, `T5` e invariantes de grau 5.
* **Motivo:** Consolidar uma formula total de tamanho 48 agora misturaria evidencia positiva com duas familias ainda nao explicadas.
* **Anomalia Detectada:** Duas familias remanescentes aparecem ja no tamanho maximo: 8 orbitas com vetor `(-16,-72,-48,-192,-120)` e 2 orbitas com vetor `(-112,312,-1104,2112,-792)`.
* **Red Team:** Cinco primos e representantes nao provam nao-polinomialidade; a conclusao permitida e apenas que as formulas de borda auditadas nao explicam essas 10 orbitas.
* **Limitacao:** Nao fecha `B5`, nao prova formulas das familias novas, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se a classificacao quintica mudar ou se uma formula candidata para as familias novas for proposta.
* **Proximo passo:** Calcular `u_p`, `T5` e candidatos de grau 5 para os mesmos primos e ajustar as duas familias remanescentes com controle contra escolha por proximidade.
* **Transferencia possivel:** O grau 5 pode ser o primeiro ponto onde o residuo deixa de ser apenas borda; esse gate deve ser reaplicado antes de qualquer tentativa de `c_6/W_3`.

## Exploracao Proativa

* **Resultado obtido:** As orbitas quinticas de tamanho 48 se dividem em 12 orbitas de borda e 10 orbitas remanescentes.
* **3 perguntas que ninguem fez:**
  1. A familia de 2 orbitas e o primeiro suporte visivel de um termo tipo `T5` dentro de `M4`?
  2. A familia de 8 orbitas pode ser uma correcao por `u_p` que cancela apenas apos somar tamanhos menores?
  3. A separacao `6+6+8+2` tem interpretacao por estabilizadores de configuracoes de 5 fatores, e nao apenas por valores numericos?
* **Conexao inesperada mais promissora:** Testar as duas familias remanescentes contra `u_p` e `T5` antes de expandir para as orbitas de tamanho 24.
* **Por que pode ser real:** No grau 4, tamanho 48 era totalmente explicado por borda; a mudanca ocorre exatamente no primeiro grau impar remanescente.
* **Teste minimo para verificar:** Construir uma tabela `p,u_p,T5,familia_A,familia_B` e resolver ajuste linear/racional com holdout.
* **Custo estimado:** medio.

---

## [29 Jul 2026] - Ajuste das orbitas quinticas remanescentes de tamanho 48

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** As 10 orbitas quinticas de tamanho `48` que nao fecharam por borda em S1-264 poderiam depender de `u_p`, `T5` ou outro invariante de grau 5.
* **Predicao:** Um ajuste contra `p,u_p,T5` nos primos `13,17,29,37,41` deve reproduzir tambem um primo de holdout, sem escolher constante por proximidade.
* **Implementacao/Teste:** Criado `teorias/ajuste_quinticas_tamanho48_remanescentes_c4_gamma_v1.md`; criado e executado `validacoes/ajuste_quinticas_tamanho48_remanescentes_c4_gamma.py`; resultados salvos em `resultados/auditoria_ajuste_quinticas_tamanho48_remanescentes_c4_gamma.txt` e `resultados/ajuste_quinticas_tamanho48_remanescentes_c4_gamma.csv`.
* **Arquivos:** `teorias/ajuste_quinticas_tamanho48_remanescentes_c4_gamma_v1.md`; `validacoes/ajuste_quinticas_tamanho48_remanescentes_c4_gamma.py`; `resultados/auditoria_ajuste_quinticas_tamanho48_remanescentes_c4_gamma.txt`; `resultados/ajuste_quinticas_tamanho48_remanescentes_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. As 8 orbitas da familia A seguem `2u_p-4p+26`; as 2 orbitas da familia B seguem `-2(p-5)(u_p+2)`. O coeficiente observado de `T5` e zero nas duas formulas candidatas. O holdout `p=53` passou.
* **Status:** S1-265 concluida; S1-266 aberta para consolidar `S5_48`.
* **Motivo:** A anomalia de S1-264 nao exige `T5` nos dados atuais; ela e explicada experimentalmente por `u_p`.
* **Anomalia Detectada:** A expectativa de termo tipo `T5` nas orbitas remanescentes falhou; o primeiro conteudo nao-borda de tamanho 48 parece quartico (`u_p`), nao quintico (`T5`).
* **Red Team:** O ajuste ainda nao e prova formal; cinco primos de treino e um holdout nao excluem falha em primo maior. Tambem nao sustenta qualquer inferencia positiva sobre `W_3`.
* **Limitacao:** Nao fecha `B5` total, nao prova as formulas por fibras, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim apos consolidar `S5_48`, ou se um holdout maior for computacionalmente viavel.
* **Proximo passo:** Auditar o subtotal candidato `S5_48=96(3p^2-74p+319-2u_p(p-9))` contra as 22 orbitas de tamanho `48`.
* **Transferencia possivel:** Antes de procurar `T5` nas orbitas de tamanho `24`, testar primeiro a decomposicao por borda + `u_p`, porque tamanho `48` ja seguiu esse padrao.

## Exploracao Proativa

* **Resultado obtido:** As 10 orbitas remanescentes de tamanho 48 foram explicadas experimentalmente por `u_p`, com coeficiente `T5` zero.
* **3 perguntas que ninguem fez:**
  1. O termo `T5` pode estar concentrado apenas em orbitas menores, onde ha estabilizadores mais rigidos?
  2. A combinacao `u_p(p-9)` no subtotal de tamanho 48 tem uma interpretacao por remover nove bordas efetivas?
  3. O grau 5 esta estratificado em camadas: borda pura -> `u_p` -> `T5`, ordenadas por tamanho orbital?
* **Conexao inesperada mais promissora:** Consolidar `S5_48` antes de atacar tamanho 24, para saber se o bloco maximo inteiro e apenas `p,u_p`.
* **Por que pode ser real:** As 22 orbitas de tamanho maximo agora se explicam sem `T5`, apesar de conterem cinco fatores.
* **Teste minimo para verificar:** Somar as 22 orbitas de tamanho 48 por representante e comparar com `96(3p^2-74p+319-2u_p(p-9))`.
* **Custo estimado:** baixo/medio.

---

## [29 Jul 2026] - Subtotal quintico das orbitas de tamanho 48

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** As 22 orbitas quinticas de tamanho `48`, combinando borda e familias em `u_p`, devem somar uma formula agregada simples em `p,u_p`.
* **Predicao:** A soma direta dos 22 representantes, multiplicada por `48`, deve coincidir com `96(3p^2-74p+319-2u_p(p-9))` em varios primos, incluindo `p=53`.
* **Implementacao/Teste:** Criado `teorias/subtotal_quintico_tamanho48_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_subtotal_quintico_tamanho48_c4_gamma.py`; resultados salvos em `resultados/auditoria_subtotal_quintico_tamanho48_c4_gamma.txt` e `resultados/subtotal_quintico_tamanho48_c4_gamma.csv`.
* **Arquivos:** `teorias/subtotal_quintico_tamanho48_c4_gamma_v1.md`; `validacoes/auditoria_subtotal_quintico_tamanho48_c4_gamma.py`; `resultados/auditoria_subtotal_quintico_tamanho48_c4_gamma.txt`; `resultados/subtotal_quintico_tamanho48_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. O subtotal direto bateu exatamente em `p=13,17,29,37,41,53`. Formula consolidada: `S5_48=96(3p^2-74p+319-2u_p(p-9))`.
* **Status:** S1-266 concluida; S1-267 aberta para derivar formulas das 36 orbitas quinticas de tamanho `24`.
* **Motivo:** O bloco de tamanho maximo do grau 5 esta agora isolado como R2 local, evitando misturar seu termo `u_p` com orbitas menores.
* **Anomalia Detectada:** O bloco maximo de grau 5 contem `u_p` mas nenhum `T5` observado, apesar de estar no primeiro grau com cinco fatores.
* **Red Team:** A auditoria usa soma direta de representantes e um holdout, mas ainda nao substitui prova por fibras; tambem nao fecha grau 5 total.
* **Limitacao:** Nao prova simbolicamente `S5_48`, nao trata orbitas de tamanho `24` ou menores, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se alguma formula individual de S1-264/S1-265 for revisada ou se for exigido holdout maior.
* **Proximo passo:** Atacar as 36 orbitas quinticas de tamanho `24`, testando primeiro familias de borda e `u_p`, antes de admitir termo `T5`.
* **Transferencia possivel:** O protocolo `borda -> u_p -> T5` deve orientar o grau 5 restante.

## Exploracao Proativa

* **Resultado obtido:** `S5_48` foi isolado como formula em `p,u_p`, sem `T5`.
* **3 perguntas que ninguem fez:**
  1. As orbitas de tamanho 24 serao o primeiro suporte de `T5` ou apenas duplicarao o padrao `u_p`?
  2. O fator `p-9` no termo `u_p` do subtotal indica nove exclusoes efetivas no dominio de quatro variaveis?
  3. A contribuicao `u_p` pode cancelar ao somar tamanho 48+24, deslocando `T5` para orbitas pequenas?
* **Conexao inesperada mais promissora:** Medir histograma de familias nas orbitas tamanho 24 antes de formular subtotais.
* **Por que pode ser real:** Em grau 4, o subtotal mudou qualitativamente ao adicionar tamanho 24; o mesmo pode acontecer no grau 5.
* **Teste minimo para verificar:** Avaliar representantes das 36 orbitas tamanho 24 em `p=13,17,29,37,41` e classificar contra borda, `u_p` e `T5`.
* **Custo estimado:** medio.

---

## [29 Jul 2026] - Formulas quinticas das orbitas de tamanho 24

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** As 36 orbitas quinticas de tamanho `24` poderiam ser explicadas por familias de borda e `u_p`, antes de exigir termo `T5`.
* **Predicao:** As formulas ajustadas em `p=13,17,29,37,41` devem passar no holdout `p=53`, e o subtotal com multiplicidade `24` deve fechar exatamente.
* **Implementacao/Teste:** Criado `teorias/formulas_quinticas_tamanho24_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_quinticas_tamanho24_c4_gamma.py`; resultados salvos em `resultados/auditoria_quinticas_tamanho24_c4_gamma.txt` e `resultados/formulas_quinticas_tamanho24_c4_gamma.csv`.
* **Arquivos:** `teorias/formulas_quinticas_tamanho24_c4_gamma_v1.md`; `validacoes/auditoria_quinticas_tamanho24_c4_gamma.py`; `resultados/auditoria_quinticas_tamanho24_c4_gamma.txt`; `resultados/formulas_quinticas_tamanho24_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Histograma: 9 orbitas `(p-5)(p-7)`, 15 orbitas `-6(p-5)`, 2 orbitas `2(p-4)(p-5)`, 1 orbita `3(p-3)(p-5)`, 2 orbitas `2u_p-4p+26`, 2 orbitas `-2(p-5)(u_p+2)`, 5 orbitas `4u_p-2p+22`. Subtotal `S5_24=96(4p^2-pu_p-71p+11u_p+273)`.
* **Status:** S1-267 concluida; S1-268 aberta para consolidar `S5_48_24`.
* **Motivo:** A camada tamanho 24 reforca o padrao `borda + u_p` e ainda nao exige `T5`.
* **Anomalia Detectada:** Mesmo com 58 orbitas nos tamanhos 48 e 24, o coeficiente observado de `T5` permanece zero; se `T5` aparece no grau 5, deve estar em orbitas menores ou em cancelamento mais sutil.
* **Red Team:** A validacao e por ajuste exato com holdout, nao prova formal. O uso de `u_p` e consistente com resultados anteriores, mas ainda precisa de derivacao por fibras para R3.
* **Limitacao:** Nao fecha grau 5 total, nao prova simbolicamente as formulas, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim com holdout maior se a execucao ficar viavel, ou se formulas individuais forem usadas em prova formal.
* **Proximo passo:** Auditar `S5_48_24=96(7p^2-145p+592-3p u_p+29u_p)` contra os 58 representantes de tamanho `48+24`.
* **Transferencia possivel:** Nas orbitas menores, testar `u_p` antes de `T5` para evitar superinterpretação por grau.

## Exploracao Proativa

* **Resultado obtido:** Tamanho 24 tambem fechou por borda e `u_p`, sem `T5`.
* **3 perguntas que ninguem fez:**
  1. O suporte `T5`, se existir no grau 5 de `M4`, esta concentrado nas 10 orbitas pequenas restantes?
  2. A soma `48+24` pode cancelar parte de `u_p` e revelar uma forma mais simples antes de `T5`?
  3. O padrao de familias `u_p` em tamanhos altos e reflexo de uma reducao quartica embutida, nao de uma estrutura genuinamente quintica?
* **Conexao inesperada mais promissora:** Consolidar `48+24` e medir o residuo antes de derivar tamanho 12.
* **Por que pode ser real:** No grau 4, os subtotais acumulados mudaram de forma apos cada tamanho orbital; aqui a acumulacao pode indicar onde `T5` entra.
* **Teste minimo para verificar:** Auditar o subtotal acumulado `S5_48_24` por soma direta dos representantes.
* **Custo estimado:** baixo/medio.

---

## [29 Jul 2026] - Subtotal quintico acumulado 48+24

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Os subtotais quinticos de tamanho `48` e `24` devem combinar em uma formula acumulada em `p,u_p`, ainda sem `T5`.
* **Predicao:** A soma direta dos 58 representantes, com multiplicidades orbitais, deve coincidir com `96(7p^2-145p+592-3p u_p+29u_p)` em `p=13,17,29,37,41,53`.
* **Implementacao/Teste:** Criado `teorias/subtotal_quintico_48_24_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_subtotal_quintico_48_24_c4_gamma.py`; resultados salvos em `resultados/auditoria_subtotal_quintico_48_24_c4_gamma.txt` e `resultados/subtotal_quintico_48_24_c4_gamma.csv`.
* **Arquivos:** `teorias/subtotal_quintico_48_24_c4_gamma_v1.md`; `validacoes/auditoria_subtotal_quintico_48_24_c4_gamma.py`; `resultados/auditoria_subtotal_quintico_48_24_c4_gamma.txt`; `resultados/subtotal_quintico_48_24_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A cobertura acumulada e `1920/2002` termos quinticos, com formula `S5_48_24=96(7p^2-145p+592-3p u_p+29u_p)`.
* **Status:** S1-268 concluida; S1-269 aberta para derivar orbitas quinticas de tamanho `12`.
* **Motivo:** O subtotal acumulado confirma que os tamanhos altos do grau 5 ainda estao em `borda + u_p`, sem evidencia positiva de `T5`.
* **Anomalia Detectada:** Mesmo cobrindo a maior parte dos termos quinticos, `T5` segue ausente; se aparecer, esta concentrado nos `82` termos restantes ou cancela no grau 5.
* **Red Team:** A auditoria quase atingiu o limite de 120s e usa formulas R2 herdadas; nao substitui prova por fibras nem fecha o grau 5 total.
* **Limitacao:** Restam `82/2002` termos quinticos em orbitas de tamanho `12`, `8`, `6` e `4`; nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se algum bloco individual for revisado ou se a validacao for otimizada para incluir holdout maior.
* **Proximo passo:** Derivar orbitas quinticas de tamanho `12` e verificar se nelas aparece o primeiro termo `T5`.
* **Transferencia possivel:** Usar o filtro `borda -> u_p -> T5` nas orbitas menores, com atencao a cancelamentos por estabilizadores.

## Exploracao Proativa

* **Resultado obtido:** `1920/2002` termos quinticos estao explicados experimentalmente por `p,u_p`.
* **3 perguntas que ninguem fez:**
  1. Os `82` termos restantes sao exatamente o suporte responsavel por `T5`, ou `T5` nao aparece em `M4` grau 5?
  2. O coeficiente de `u_p` acumulado, `-3p+29`, antecipa cancelamento total apos as orbitas pequenas?
  3. As orbitas pequenas correspondem a estabilizadores que podem produzir termos excepcionais analogos aos blocos pequenos quarticos?
* **Conexao inesperada mais promissora:** Antes de consolidar `B5`, testar se as orbitas pequenas cancelam o termo `u_p` ou introduzem `T5`.
* **Por que pode ser real:** Nos graus anteriores, orbitas pequenas carregaram correcoes qualitativamente diferentes.
* **Teste minimo para verificar:** Classificar os representantes de tamanho `12` contra borda, `u_p`, `T5` e formulas pequenas ja observadas.
* **Custo estimado:** medio.

---

## [30 Jul 2026] - Formulas quinticas das orbitas de tamanho 12

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** As 4 orbitas quinticas de tamanho `12` podem fechar em familias de borda e `u_p`, sem necessidade de `T5`.
* **Predicao:** Os representantes devem encaixar em formulas ja observadas e o subtotal com multiplicidade `12` deve fechar em `24(p^2-14p+4u_p+57)` para `p=13,17,29,37,41,53`.
* **Implementacao/Teste:** Criado `teorias/formulas_quinticas_tamanho12_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_quinticas_tamanho12_c4_gamma.py`; resultados salvos em `resultados/auditoria_quinticas_tamanho12_c4_gamma.txt` e `resultados/formulas_quinticas_tamanho12_c4_gamma.csv`.
* **Arquivos:** `teorias/formulas_quinticas_tamanho12_c4_gamma_v1.md`; `validacoes/auditoria_quinticas_tamanho12_c4_gamma.py`; `resultados/auditoria_quinticas_tamanho12_c4_gamma.txt`; `resultados/formulas_quinticas_tamanho12_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Histograma: 1 orbita `2(p-4)(p-5)`, 1 orbita `-6(p-5)`, 2 orbitas `4u_p-2p+22`. Subtotal `S5_12=24(p^2-14p+4u_p+57)`.
* **Status:** S1-269 concluida; S1-270 aberta para consolidar `S5_48_24_12`.
* **Motivo:** A camada tamanho 12 mantem o padrao `borda + u_p`; ainda nao ha evidencia positiva de `T5` no grau 5.
* **Anomalia Detectada:** Mesmo nas primeiras orbitas menores, `T5` segue ausente; restam apenas orbitas de tamanho `8`, `6` e `4` para carregar ou cancelar esse tipo de termo.
* **Red Team:** A validacao e exata em seis primos, mas segue R2 por falta de prova simbolica por fibras.
* **Limitacao:** Nao fecha grau 5 total, nao prova as formulas, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se o bloco acumulado falhar ou se for necessario holdout maior.
* **Proximo passo:** Auditar `S5_48_24_12=24(29p^2-12p u_p-594p+120u_p+2425)` contra os representantes de tamanho `48+24+12`.
* **Transferencia possivel:** Nas orbitas `8/6/4`, manter o filtro `borda + u_p` como baseline e registrar `T5` apenas se for inevitavel.

## Exploracao Proativa

* **Resultado obtido:** `1968/2002` termos quinticos agora estao cobertos por formulas experimentais sem `T5`.
* **3 perguntas que ninguem fez:**
  1. As orbitas finais `8/6/4` podem cancelar totalmente o termo `u_p` acumulado?
  2. Se `T5` nao aparecer em grau 5 de `M4`, o primeiro termo genuinamente quintico pode estar no residuo de grau 6?
  3. As orbitas pequenas finais sao artefatos de estabilizadores de borda que impedem qualquer termo novo?
* **Conexao inesperada mais promissora:** Consolidar `48+24+12` e depois tratar todas as orbitas pequenas restantes juntas, porque sao apenas `34` termos.
* **Por que pode ser real:** O volume principal do grau 5 ja esta resolvido e nao mostra `T5`; o restante pode ser correcao de borda.
* **Teste minimo para verificar:** Auditar subtotal acumulado e classificar orbitas `8/6/4` contra as mesmas familias.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Subtotal quintico acumulado 48+24+12

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** As camadas quinticas de tamanho `48`, `24` e `12` devem combinar em uma formula acumulada em `p,u_p`, sem `T5`.
* **Predicao:** A soma direta dos representantes deve coincidir com `24(29p^2-12p u_p-594p+120u_p+2425)`; se `p=53` exceder custo, a composicao dos subtotais ja auditados deve coincidir.
* **Implementacao/Teste:** Criado `teorias/subtotal_quintico_48_24_12_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_subtotal_quintico_48_24_12_c4_gamma.py`; resultados salvos em `resultados/auditoria_subtotal_quintico_48_24_12_c4_gamma.txt` e `resultados/subtotal_quintico_48_24_12_c4_gamma.csv`.
* **Arquivos:** `teorias/subtotal_quintico_48_24_12_c4_gamma_v1.md`; `validacoes/auditoria_subtotal_quintico_48_24_12_c4_gamma.py`; `resultados/auditoria_subtotal_quintico_48_24_12_c4_gamma.txt`; `resultados/subtotal_quintico_48_24_12_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Cobertura acumulada `1968/2002` termos. Formula `S5_48_24_12=24(29p^2-12p u_p-594p+120u_p+2425)`. Soma direta dos 62 representantes em `p=13,17,29,37,41`; `p=53` por composicao de subtotais previamente auditados.
* **Status:** S1-270 concluida; S1-271 aberta para derivar as orbitas pequenas restantes de tamanho `8`, `6` e `4`.
* **Motivo:** A execucao direta completa incluindo `p=53` excedeu 120s; a versao final registra a composicao em vez de apresentar `p=53` como nova soma direta.
* **Anomalia Detectada:** Com `1968/2002` termos cobertos, `T5` continua ausente; o grau 5 pode ser inteiramente `p,u_p` ou concentrar `T5` nos 34 termos finais.
* **Red Team:** A linha `p=53` e composicional. O resultado nao e R3 e nao substitui prova por fibras.
* **Limitacao:** Restam `34/2002` termos quinticos em orbitas `8`, `6` e `4`; nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se a auditoria for otimizada para soma direta completa em `p=53` ou holdout maior.
* **Proximo passo:** Derivar as orbitas pequenas `8/6/4` e consolidar `B5` se fecharem.
* **Transferencia possivel:** A disciplina de marcar composicao versus soma direta deve ser mantida nos proximos subtotais para evitar falsa robustez.

## Exploracao Proativa

* **Resultado obtido:** Quase todo o grau 5 esta explicado por `p,u_p`, ainda sem `T5`.
* **3 perguntas que ninguem fez:**
  1. As 6 orbitas pequenas finais sao suficientes para cancelar o termo `u_p` acumulado?
  2. Se `B5` final nao tiver `T5`, isso indica que `R_ge5` vinha de `u_p` e nao de momento quintico?
  3. O primeiro suporte de `T5` pode estar no grau 6, alinhado com a proxima camada de cliques?
* **Conexao inesperada mais promissora:** Tratar `8/6/4` juntas, porque sao apenas 6 orbitas e podem fechar `B5` numa unica auditoria.
* **Por que pode ser real:** O custo marginal e baixo e a decisao sobre `T5` depende exatamente das orbitas restantes.
* **Teste minimo para verificar:** Classificar e ajustar as 6 orbitas finais contra borda, `u_p` e `T5`.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Orbitas pequenas finais e bloco quintico total

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** As 6 orbitas finais de tamanhos `8`, `6` e `4` fecham em borda e `u_p`; se isso ocorrer, o bloco quintico total `B5` fica consolidado experimentalmente sem `T5`.
* **Predicao:** As orbitas pequenas devem encaixar em `2u_p(p-4)(p-5)`, `4u_p-2p+22` ou `-6(p-5)`, e o subtotal pequeno deve fechar em `12(p^2u_p-9p u_p-10p+24u_p+62)`.
* **Implementacao/Teste:** Criado `teorias/orbitas_pequenas_e_bloco_quintico_total_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_orbitas_pequenas_e_bloco_quintico_total_c4_gamma.py`; resultados salvos em `resultados/auditoria_orbitas_pequenas_e_bloco_quintico_total_c4_gamma.txt` e `resultados/orbitas_pequenas_e_bloco_quintico_total_c4_gamma.csv`.
* **Arquivos:** `teorias/orbitas_pequenas_e_bloco_quintico_total_c4_gamma_v1.md`; `validacoes/auditoria_orbitas_pequenas_e_bloco_quintico_total_c4_gamma.py`; `resultados/auditoria_orbitas_pequenas_e_bloco_quintico_total_c4_gamma.txt`; `resultados/orbitas_pequenas_e_bloco_quintico_total_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. Histograma final: 1 orbita `2u_p(p-4)(p-5)`, 2 orbitas `4u_p-2p+22`, 3 orbitas `-6(p-5)`. Bloco quintico total: `B5=12(p^2u_p+58p^2-33p u_p-1198p+264u_p+4912)`.
* **Status:** S1-271 concluida; S1-272 aberta para comparar o prefixo `P5` contra `M4` bruto.
* **Motivo:** Todos os `2002` termos quinticos foram cobertos por formulas experimentais em `p,u_p`; `T5` nao apareceu no grau 5 de `M4`.
* **Anomalia Detectada:** A expectativa de que o primeiro grau com cinco fatores carregaria `T5` falhou. O conteudo aritmetico observado e quartico (`u_p`), nao quintico (`T5`).
* **Red Team:** `B5` total e composicional a partir de subtotais R2; nao e prova simbolica nem soma direta unica dos `2002` termos.
* **Limitacao:** Nao valida `X_k` nem `W_3`; a prova por fibras das formulas individuais ainda falta.
* **Deve repetir?** Sim se `P5` falhar contra `M4` bruto ou se uma prova R3 for preparada.
* **Proximo passo:** Calcular `P5=C0+L+B2+B3+B4+B5`, comparar com `M4` bruto e medir `R_ge6`.
* **Transferencia possivel:** O resultado sugere que o primeiro termo `T5` pode surgir apenas em grau 6 ou em outra normalizacao, entao `c_6/W_3` continua bloqueado ate `R_ge6` ser medido.

## Exploracao Proativa

* **Resultado obtido:** O bloco quintico total fechou em `p,u_p`, sem `T5`.
* **3 perguntas que ninguem fez:**
  1. `R_ge6` sera o primeiro residuo a exigir `T5` ou ainda ficara em invariantes quarticos?
  2. A ausencia de `T5` em grau 5 indica cancelamento estrutural por simetria de quatro variaveis em `c4(Gamma)`?
  3. O termo `p^2u_p-33p u_p+264u_p` de `B5` pode ser derivado por uma contagem de degeneracoes quarticas?
* **Conexao inesperada mais promissora:** Medir `R_ge6` imediatamente, antes de qualquer tentativa de `X_k`.
* **Por que pode ser real:** A aparicao esperada de `T5` foi refutada dentro do bloco de grau 5; o proximo grau e o candidato natural.
* **Teste minimo para verificar:** Comparar `P5` com a tabela bruta `M4` e testar gcd/fatores de `R_ge6`.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Prefixo quintico P5 contra M4 bruto

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Depois de remover `C0+L+B2+B3+B4+B5` de `M4`, o residuo `R_ge6` deve medir somente contribuicoes de grau `>=6` na expansao de inclusao-exclusao.
* **Predicao:** `R_ge6=M4-P5` deve ser integral na escala usada, ter divisibilidade basica robusta e nao deve ser interpretado como `W_3` sem passar pelos gates de `c_6/W_3`.
* **Implementacao/Teste:** Criado `teorias/prefixo_quintico_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_prefixo_quintico_c4_gamma.py`; resultados salvos em `resultados/auditoria_prefixo_quintico_c4_gamma.txt` e `resultados/prefixo_quintico_c4_gamma.csv`.
* **Arquivos:** `teorias/prefixo_quintico_c4_gamma_v1.md`; `validacoes/auditoria_prefixo_quintico_c4_gamma.py`; `resultados/auditoria_prefixo_quintico_c4_gamma.txt`; `resultados/prefixo_quintico_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `component_ok=True`; `gcd_residual_ge6_naozero=24`; `residual_ge6_div_24=True`; `residual_ge6_div_48=False`; `residual_ge6_div_p5=False`; `residual_ge6_div_p4p5=False`; `linhas_residual_ge6_naozero=37`; `linhas_c4_zero=11`; `linhas_c4_naozero=27`; `primeiro_residual_ge6_naozero=13`; `primeiro_c4_naozero=97`.
* **Status:** S1-272 concluida; S1-273 aberta para testar fatores finos de `R_ge6`.
* **Motivo:** A comparacao com `M4` bruto confirma a contabilidade do prefixo ate grau 5 e produz um residuo reproduzivel para a proxima camada.
* **Anomalia Detectada:** `R_ge6` ja e nao zero em `p=13`, mesmo quando `M4=0` e `c4=0` ate `p=97`. Isso indica que o residuo pos-quintico contem cancelamentos e termos de borda da expansao, nao evidencia positiva isolada para `c4` ou `W_3`.
* **Red Team:** O resultado depende do `B5` composicional R2 e da tabela bruta local. O teste nao deriva graus `>=6`, nao classifica orbitas sexticas, nao valida `X_k` e nao valida `W_3`.
* **Limitacao:** A auditoria mede divisibilidades globais simples; ainda falta separar `R_ge6` por classes `c4=0/naozero`, sinal e fatores finos.
* **Deve repetir?** Sim se a tabela bruta for ampliada ou se uma prova R3 do bloco `B5` substituir a composicao atual.
* **Proximo passo:** Testar fatores finos de `R_ge6`, incluindo divisibilidade por `p-a`, pares `(p-a)(p-b)` e comportamento separado nas linhas com `c4=0` e `c4>0`.
* **Transferencia possivel:** O protocolo de prefixos graduados deve ser usado em `c_6/W_3`: antes de buscar um invariante novo, remover camadas baixas e auditar o residuo com gates de borda.

## Exploracao Proativa

* **Resultado obtido:** `P5` foi comparado contra `M4` bruto e deixou `R_ge6` nao trivial com gcd basico `24`.
* **3 perguntas que ninguem fez:**
  1. A parte de `R_ge6` nas linhas `c4=0` e puramente compensacao de borda ou ja carrega uma assinatura aritmetica independente?
  2. A falha de divisibilidade por `p-5` apos grau 5 indica que os fatores de borda so aparecem orbit-by-orbit, nao no agregado?
  3. O primeiro suporte efetivo de um invariante tipo `W_3` pode estar escondido no contraste `R_ge6(c4>0)-R_ge6(c4=0)` em vez do residuo bruto?
* **Conexao inesperada mais promissora:** Separar o residuo por estratos `c4=0` e `c4>0` antes de classificar termos sexticos.
* **Por que pode ser real:** A tabela mostra `R_ge6` antes de `c4` aparecer, logo o residuo bruto mistura cancelamento estrutural e sinal de interesse.
* **Teste minimo para verificar:** Rodar uma auditoria de fatores por estrato e exigir que qualquer candidato a invariante novo desapareca ou seja explicado no estrato `c4=0`.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Fatores finos do residuo R_ge6

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional local.
* **Hipotese:** Se `R_ge6` contem uma borda simples remanescente, entao algum fator `p-a`, par `(p-a)(p-b)` ou normalizacao constante deve dividir todas as linhas nao nulas globalmente ou em um estrato robusto.
* **Predicao:** A divisibilidade deve sobreviver por sinal e por estrato `c4=0/naozero`; fatores observados em poucos pontos devem ser classificados como fracos.
* **Implementacao/Teste:** Criado `teorias/fatores_residuo_ge6_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_fatores_residuo_ge6_c4_gamma.py`; resultados salvos em `resultados/auditoria_fatores_residuo_ge6_c4_gamma.txt` e `resultados/fatores_residuo_ge6_c4_gamma.csv`.
* **Arquivos:** `teorias/fatores_residuo_ge6_c4_gamma_v1.md`; `validacoes/auditoria_fatores_residuo_ge6_c4_gamma.py`; `resultados/auditoria_fatores_residuo_ge6_c4_gamma.txt`; `resultados/fatores_residuo_ge6_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `gcd_residuos_naozero=24`; gcd por `all`, `c4_zero`, `c4_nonzero`, positivo e negativo tambem `24`; excecao: `c4_zero_negative` com gcd `72` em apenas 5 linhas nao nulas. Fatores globais robustos: `2^1`, `2^2`, `2^3`, `3^1`, `24`. `48` falha em `p=17`. Nenhum fator de borda `p-a` ou par `(p-a)(p-b)` sobrevive em todas as linhas nao nulas.
* **Status:** S1-273 concluida; S1-274 aberta para separar a parte de `R_ge6` explicavel por `c4=0` antes de classificar grau 6.
* **Motivo:** O teste remove a possibilidade de tratar `p-5` ou outro fator de borda simples como explicacao global do residuo pos-quintico.
* **Anomalia Detectada:** `p-5` passa em `14/37` linhas nao nulas globalmente, mas falha em `p=61`; no estrato `c4_nonzero`, falha ja em `p=97`. O subestrato `c4_zero_negative` tem gcd `72`, mas a amostra tem exatamente 5 linhas nao nulas e nao justifica promocao.
* **Red Team:** A auditoria impede promocao por coincidencia em estrato pequeno. A divisibilidade por `24` pode vir da normalizacao combinatoria, nao de uma estrutura aritmetica nova.
* **Limitacao:** Nao deriva termos sexticos, nao separa explicitamente compensacao de borda em `c4=0`, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se a tabela bruta for ampliada; a estabilidade do subestrato `c4_zero_negative` precisa de mais dados antes de qualquer interpretacao.
* **Proximo passo:** Criar diagnostico S1-274 para separar `R_ge6` em `c4=0` e `c4>0`, medindo se ha uma componente de borda subtraivel antes da classificacao dos `binom(14,6)` termos.
* **Transferencia possivel:** Para `c_6/W_3`, qualquer candidato novo deve ser testado primeiro contra o estrato nulo e contra fatores aparentes de baixa amostra.

## Exploracao Proativa

* **Resultado obtido:** `R_ge6` nao possui fator de borda simples robusto; sobra apenas normalizacao constante `24`.
* **3 perguntas que ninguem fez:**
  1. O estrato `c4=0` determina uma funcao corretiva que deve ser removida antes de procurar invariantes em `c4>0`?
  2. A falha de `p-5` em `c4_nonzero` no primeiro ponto `p=97` indica que a geometria de borda muda exatamente quando aparecem cliques de tamanho 4?
  3. A assimetria pequena do gcd `72` no estrato `c4_zero_negative` e ruído de baixa amostra ou sinal de uma classe sextica degenerada?
* **Conexao inesperada mais promissora:** tratar `c4=0` como controle negativo interno para qualquer residuo de grau alto.
* **Por que pode ser real:** `R_ge6` aparece antes de `c4`; logo uma parte dele deve ser independente da existencia de cliques `4`.
* **Teste minimo para verificar:** Ajustar/subtrair uma componente por estrato `c4=0` e verificar se o residuo restante em `c4>0` ganha fator ou padrao novo.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Diagnostico do estrato c4=0 em R_ge6

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1 diagnostico computacional.
* **Hipotese:** O estrato `c4=0` poderia fornecer uma correcao simples em `p,u_p` para `R_ge6`, permitindo remover compensacao de borda antes de classificar grau 6.
* **Predicao:** Uma correcao robusta deveria ser descrita por modelos baixos em `1,p,u_p,p^2,pu_p,u_p^2` e passar holdout leave-one-out nas 10 linhas nao nulas do estrato `c4=0`.
* **Implementacao/Teste:** Criado `teorias/diagnostico_estrato_c4_zero_residuo_ge6_v1.md`; criado e executado `validacoes/diagnostico_estrato_c4_zero_residuo_ge6.py`; resultados salvos em `resultados/auditoria_diagnostico_estrato_c4_zero_residuo_ge6.txt` e `resultados/diagnostico_estrato_c4_zero_residuo_ge6.csv`.
* **Arquivos:** `teorias/diagnostico_estrato_c4_zero_residuo_ge6_v1.md`; `validacoes/diagnostico_estrato_c4_zero_residuo_ge6.py`; `resultados/auditoria_diagnostico_estrato_c4_zero_residuo_ge6.txt`; `resultados/diagnostico_estrato_c4_zero_residuo_ge6.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` como diagnostico negativo. `linhas_c4_zero_naozero=10`; sinais `c4_zero={'+':5,'-':5}`; modelos constante, linear e quadratico falharam em consistencia exata e leave-one-out `0/10`. Nao ha correcao simples robusta em `1,p,u,p2,pu,u2`.
* **Status:** S1-274 concluida; S1-275 aberta para classificar os `binom(14,6)=3003` termos sexticos por orbitas.
* **Motivo:** Subtrair uma funcao aprendida em apenas 10 pontos de `c4=0` seria interpolacao fraca; o holdout nao apoia a rota.
* **Anomalia Detectada:** O controle `c4=0` e sign-changing na mesma proporcao `5/5`, mas nao se organiza em modelo baixo de `p,u_p`; isso sugere que a compensacao vem de orbitas sexticas heterogeneas, nao de uma correcao agregada simples.
* **Red Team:** Modelos acima de grau 2 foram evitados para nao interpolar 10 pontos e produzir falso positivo sem mecanismo.
* **Limitacao:** O teste nao deriva termos sexticos e nao exclui decomposicoes por orbitas; apenas refuta a subtracao agregada simples no estrato `c4=0`.
* **Deve repetir?** Sim se a tabela bruta ganhar mais linhas `c4=0`; com a tabela atual, a decisao e seguir para classificacao sextica.
* **Proximo passo:** Classificar os termos sexticos de `M4` por orbitas sob `S4` e troca global `0<->1`, sem `X_k` ou `W_3`.
* **Transferencia possivel:** Em etapas futuras, controles negativos devem passar holdout antes de virar correcao subtraida.

## Exploracao Proativa

* **Resultado obtido:** A rota de correcao simples por `c4=0` foi enfraquecida.
* **3 perguntas que ninguem fez:**
  1. As orbitas sexticas que contribuem quando `c4=0` sao exatamente as orbitas com hiperarestas degeneradas de quatro variaveis?
  2. A simetria global `0<->1` reduz grau 6 o bastante para revelar uma primeira familia que depende de `c4` explicitamente?
  3. A ausencia de modelo baixo em `p,u_p` no controle nulo indica que o proximo invariante precisa de dados orbitais, nao de estatistica agregada?
* **Conexao inesperada mais promissora:** Classificar orbitas sexticas antes de qualquer novo ajuste aritmetico.
* **Por que pode ser real:** O residuo mistura sinais e falha em modelos agregados; orbitas foram o metodo que fechou graus 3, 4 e 5.
* **Teste minimo para verificar:** Particionar os 3003 termos sexticos e auditar constancia por orbita em `p=5,13`.
* **Custo estimado:** medio.

---

## [30 Jul 2026] - Classificacao orbital dos termos sexticos de M4

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional.
* **Hipotese:** Os `binom(14,6)=3003` termos sexticos de `M4` se particionam em orbitas sob `S4` e troca global `0<->1`, com valor constante por orbita em primos pequenos.
* **Predicao:** A auditoria deve obter `3003` termos, orbitas completas e constancia por classe em `p=5,13`.
* **Implementacao/Teste:** Criado `teorias/classificacao_sextica_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_classificacao_sextica_c4_gamma.py`; resultados salvos em `resultados/auditoria_classificacao_sextica_c4_gamma.txt` e `resultados/classificacao_sextica_c4_gamma.csv`.
* **Arquivos:** `teorias/classificacao_sextica_c4_gamma_v1.md`; `validacoes/auditoria_classificacao_sextica_c4_gamma.py`; `resultados/auditoria_classificacao_sextica_c4_gamma.txt`; `resultados/classificacao_sextica_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `total_sexticos=3003`; `classes=96`; `size_hist={1:1,4:1,6:3,8:2,12:11,24:38,48:40}`; `total_ok=True`; `orbit_ok=True`; `value_ok=True`.
* **Status:** S1-275 concluida; S1-276 aberta para diagnosticar as 40 orbitas sexticas de tamanho `48`.
* **Motivo:** A classificacao sextica e o proximo passo inevitavel apos a falha da correcao simples por `c4=0`.
* **Anomalia Detectada:** Ha uma orbita fixa de tamanho `1` em grau 6, ausente como classe dominante nos graus maiores anteriores; isso pode ser altamente degenerado e deve ser separado dos blocos de tamanho `48`.
* **Red Team:** Constancia em `p=5,13` nao prova formula global. A tabela de orbitas e mapa de trabalho, nao validacao de `X_k` ou `W_3`.
* **Limitacao:** Nao deriva formulas sexticas, nao consolida `B6`, nao mede holdout em primos maiores e nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se a acao de grupo ou o conjunto de 14 fatores mudar; repetir com `p=17` se surgir inconsistência em formulas por orbita.
* **Proximo passo:** Diagnosticar orbitas sexticas de tamanho `48` contra familias de borda e `u_p`, com holdout antes de qualquer subtotal.
* **Transferencia possivel:** A abordagem orbital que fechou graus `3`, `4` e `5` permanece a rota mais controlada para grau `6`.

## Exploracao Proativa

* **Resultado obtido:** O grau `6` foi reduzido de `3003` termos para `96` orbitas.
* **3 perguntas que ninguem fez:**
  1. A orbita sextica de tamanho `1` e o complemento exato de algum termo baixo, funcionando como pivô de simetria?
  2. As 40 orbitas de tamanho `48` se dividem nos mesmos vetores de valor do grau 5 ou introduzem uma primeira familia nova?
  3. O subtotal das orbitas maximais ja carrega toda a falha do ajuste `c4=0`?
* **Conexao inesperada mais promissora:** Comecar pelas orbitas de tamanho `48`, porque elas cobrem `1920/3003` termos e dominam o residuo.
* **Por que pode ser real:** Nos graus 4 e 5, os blocos de maior tamanho determinaram rapidamente as familias principais.
* **Teste minimo para verificar:** Calcular valores das 40 orbitas de tamanho `48` em `p=13,17,29,37,41,53` e agrupar por vetor.
* **Custo estimado:** medio.

---

## [30 Jul 2026] - Diagnostico das orbitas sexticas de tamanho 48

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional local.
* **Hipotese:** As 40 orbitas sexticas de tamanho `48` podem ser diagnosticadas por vetores de valores e parte delas deve encaixar em familias baseline de borda e `u_p`.
* **Predicao:** Qualquer familia baseline que encaixe no treino `p=13,17,29,37,41` deve passar no holdout `p=53`; orbitas sem baseline devem permanecer marcadas como diagnostico, sem promover novo invariante.
* **Implementacao/Teste:** Criado `teorias/diagnostico_sexticas_tamanho48_c4_gamma_v1.md`; criado e executado `validacoes/diagnostico_sexticas_tamanho48_c4_gamma.py`; resultados salvos em `resultados/auditoria_diagnostico_sexticas_tamanho48_c4_gamma.txt` e `resultados/diagnostico_sexticas_tamanho48_c4_gamma.csv`.
* **Arquivos:** `teorias/diagnostico_sexticas_tamanho48_c4_gamma_v1.md`; `validacoes/diagnostico_sexticas_tamanho48_c4_gamma.py`; `resultados/auditoria_diagnostico_sexticas_tamanho48_c4_gamma.txt`; `resultados/diagnostico_sexticas_tamanho48_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `orbitas_tamanho48=40`; `familias_por_vetor_treino=5`; histograma baseline: `9` orbitas `(p-5)(p-7)`, `14` orbitas `-6(p-5)`, `13` orbitas `2u_p-4p+26`, `2` orbitas `-2(p-5)(u_p+2)`, `2` orbitas `4u_p-2p+22`; `SEM_AJUSTE_BASELINE=0`; `holdout_failures=[]`.
* **Status:** S1-276 concluida; S1-277 aberta para consolidar `S6_48=48(9p^2-4p u_p-256p+54u_p+1157)`.
* **Motivo:** As orbitas maximais de grau 6 nao introduziram familia nova; elas reciclam as familias do grau 5.
* **Anomalia Detectada:** A expectativa de que grau 6 comecaria a expor termo novo falhou no bloco dominante de tamanho `48`; as 40 orbitas ficaram inteiramente em borda e `u_p`.
* **Red Team:** O holdout `p=53` passou, mas isso ainda e ajuste experimental por representantes. Nao e prova simbolica e nao valida `X_k` ou `W_3`.
* **Limitacao:** A execucao com `p=53` ficou perto do limite de tempo; proximas auditorias maiores podem precisar consolidar subtotais ou otimizar o loop antes de ampliar primos.
* **Deve repetir?** Sim se algum subtotal falhar ou se for preparada prova R3 por orbitas.
* **Proximo passo:** Auditar o subtotal das 40 orbitas de tamanho `48` contra a formula agregada derivada das familias baseline.
* **Transferencia possivel:** A ausencia de familia nova no maior bloco sextico sugere priorizar blocos menores antes de discutir `W_3`.

## Exploracao Proativa

* **Resultado obtido:** O bloco sextico dominante `48` fecha em familias conhecidas.
* **3 perguntas que ninguem fez:**
  1. O primeiro termo novo de grau 6 pode estar concentrado nas orbitas pequenas, nao nas maximais?
  2. O reaparecimento exato das familias de grau 5 indica uma estabilidade por complemento entre graus `5` e `6`?
  3. O subtotal `S6_48` cancela parte de `R_ge6` em `c4=0` de modo mensuravel?
* **Conexao inesperada mais promissora:** Comparar `S6_48` com `R_ge6` antes de atacar tamanho `24`.
* **Por que pode ser real:** O bloco cobre `1920/3003` termos sexticos e pode explicar a maior parte do residuo pos-quintico.
* **Teste minimo para verificar:** Consolidar `S6_48` e medir `R_ge7_parcial = R_ge6 - S6_48`.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Subtotal sextico das orbitas de tamanho 48

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** As 40 orbitas sexticas de tamanho `48` somam `S6_48=48(9p^2-4p u_p-256p+54u_p+1157)`.
* **Predicao:** A soma dos representantes da S1-276 multiplicada por `48` deve coincidir com a formula em `p=13,17,29,37,41,53`; o residuo parcial `R_ge6-S6_48` deve ser registrado sem interpretacao como `W_3`.
* **Implementacao/Teste:** Criado `teorias/subtotal_sextico_tamanho48_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_subtotal_sextico_tamanho48_c4_gamma.py`; resultados salvos em `resultados/auditoria_subtotal_sextico_tamanho48_c4_gamma.txt` e `resultados/subtotal_sextico_tamanho48_c4_gamma.csv`.
* **Arquivos:** `teorias/subtotal_sextico_tamanho48_c4_gamma_v1.md`; `validacoes/auditoria_subtotal_sextico_tamanho48_c4_gamma.py`; `resultados/auditoria_subtotal_sextico_tamanho48_c4_gamma.txt`; `resultados/subtotal_sextico_tamanho48_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A formula `S6_48=48(9p^2-4p u_p-256p+54u_p+1157)` bateu com diff `0` em todos os primos auditados. `R_ge7_parcial` ficou nao trivial, com gcd `24` e sinais `[-1,1]`.
* **Status:** S1-277 concluida; S1-278 aberta para diagnosticar as 38 orbitas sexticas de tamanho `24`.
* **Motivo:** O maior bloco sextico foi consolidado antes de avançar para orbitas menores, reduzindo risco de misturar familias.
* **Anomalia Detectada:** Mesmo apos remover `S6_48`, o residuo parcial continua com sinais mistos e gcd `24`; o bloco dominante nao explica sozinho a anomalia `R_ge6` em `c4=0`.
* **Red Team:** A auditoria usa valores de representantes da S1-276, nao soma direta nova dos 1920 termos em cada primo. Isso e suficiente para R2 operacional, mas nao prova simbolica.
* **Limitacao:** Nao fecha grau `6` total, nao valida `X_k` nem `W_3`, e ainda nao mede orbitas de tamanho `24`, `12`, `8`, `6`, `4`, `1`.
* **Deve repetir?** Sim se o diagnostico S1-276 for refeito com primos adicionais ou se uma prova R3 por orbitas for escrita.
* **Proximo passo:** Diagnosticar as orbitas sexticas de tamanho `24` contra as mesmas familias baseline.
* **Transferencia possivel:** A consolidacao por bloco de maior multiplicidade deve ser aplicada ao tamanho `24` antes de qualquer tentativa de formula global para grau `6`.

## Exploracao Proativa

* **Resultado obtido:** O subtotal `S6_48` foi fechado em `p,u_p`.
* **3 perguntas que ninguem fez:**
  1. As orbitas de tamanho `24` carregam o primeiro termo que nao fecha nas familias baseline?
  2. O residuo parcial muda de sinal porque os blocos menores sao corretivos, e nao termos principais?
  3. A orbita sextica de tamanho `1` pode cancelar uma parte fixa do erro deixado pelos blocos grandes?
* **Conexao inesperada mais promissora:** Medir os blocos por tamanho em ordem decrescente e observar quando o gcd ou o padrao de sinais muda.
* **Por que pode ser real:** O bloco `48` manteve gcd `24`; a primeira mudanca estrutural deve aparecer quando um bloco menor for removido.
* **Teste minimo para verificar:** Repetir o diagnostico para tamanho `24` e comparar o novo residuo parcial acumulado.
* **Custo estimado:** medio.

---

## [30 Jul 2026] - Diagnostico das orbitas sexticas de tamanho 24

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional local.
* **Hipotese:** As 38 orbitas sexticas de tamanho `24` podem ser diagnosticadas por vetores de valores e devem ser testadas contra familias baseline antes de qualquer subtotal.
* **Predicao:** Qualquer familia baseline que encaixe no treino `p=13,17,29,37,41` deve passar no holdout `p=53`; orbitas sem baseline devem permanecer sem ajuste, sem promover `X_k` ou `W_3`.
* **Implementacao/Teste:** Criado `teorias/diagnostico_sexticas_tamanho24_c4_gamma_v1.md`; criado e executado `validacoes/diagnostico_sexticas_tamanho24_c4_gamma.py`; resultados salvos em `resultados/auditoria_diagnostico_sexticas_tamanho24_c4_gamma.txt` e `resultados/diagnostico_sexticas_tamanho24_c4_gamma.csv`.
* **Arquivos:** `teorias/diagnostico_sexticas_tamanho24_c4_gamma_v1.md`; `validacoes/diagnostico_sexticas_tamanho24_c4_gamma.py`; `resultados/auditoria_diagnostico_sexticas_tamanho24_c4_gamma.txt`; `resultados/diagnostico_sexticas_tamanho24_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `orbitas_tamanho24=38`; `familias_por_vetor_treino=6`; histograma baseline: `12` orbitas `(p-5)(p-7)`, `12` orbitas `-6(p-5)`, `3` orbitas `2(p-4)(p-5)`, `1` orbita `2u_p-4p+26`, `5` orbitas `-2(p-5)(u_p+2)`, `5` orbitas `4u_p-2p+22`; `SEM_AJUSTE_BASELINE=0`; `holdout_failures=[]`.
* **Status:** S1-278 concluida; S1-279 aberta para consolidar `S6_24=24(18p^2-10p u_p-304p+72u_p+1136)`.
* **Motivo:** O bloco de tamanho `24` tambem recicla familias conhecidas; nao ha motivo para introduzir invariante novo.
* **Anomalia Detectada:** Nenhuma familia nova apareceu nos dois maiores blocos sexticos (`48` e `24`). Isso enfraquece a expectativa de que o grau `6` maximal carregue `W_3`.
* **Red Team:** A execucao com `p=53` ficou perto do limite de tempo, e os resultados seguem R1/R2 por representantes. Nao ha prova simbolica.
* **Limitacao:** Nao consolida subtotal, nao fecha os tamanhos `12/8/6/4/1`, nao valida `X_k` nem `W_3`.
* **Deve repetir?** Sim se um primo holdout maior for necessario ou se o subtotal S1-279 falhar.
* **Proximo passo:** Auditar o subtotal das orbitas sexticas de tamanho `24`.
* **Transferencia possivel:** O padrao de familias baseline deve ser testado nos blocos menores antes de qualquer tentativa de `W_3`.

## Exploracao Proativa

* **Resultado obtido:** As orbitas sexticas de tamanho `24` fecharam em baseline.
* **3 perguntas que ninguem fez:**
  1. O primeiro bloco sextico nao-baseline pode estar restrito a orbitas com estabilizador grande?
  2. A repeticao das familias `u_p` em tamanhos `48` e `24` indica que grau `6` ainda e controlado por invariantes quarticos?
  3. O subtotal acumulado `48+24` ja explica a maior parte de `R_ge6` nas linhas `c4=0`?
* **Conexao inesperada mais promissora:** Medir o residuo parcial acumulado apos `S6_48+S6_24`.
* **Por que pode ser real:** Os dois maiores blocos cobrem `2832/3003` termos sexticos.
* **Teste minimo para verificar:** Consolidar `S6_24` e calcular `R_ge7_parcial_48_24`.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Subtotal sextico das orbitas de tamanho 24

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** As 38 orbitas sexticas de tamanho `24` somam `S6_24=24(18p^2-10p u_p-304p+72u_p+1136)`.
* **Predicao:** A soma dos representantes da S1-278 multiplicada por `24` deve coincidir com a formula em `p=13,17,29,37,41,53`; o residuo parcial acumulado `R_ge6-S6_48-S6_24` deve ser registrado sem interpretacao como `W_3`.
* **Implementacao/Teste:** Criado `teorias/subtotal_sextico_tamanho24_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_subtotal_sextico_tamanho24_c4_gamma.py`; resultados salvos em `resultados/auditoria_subtotal_sextico_tamanho24_c4_gamma.txt` e `resultados/subtotal_sextico_tamanho24_c4_gamma.csv`.
* **Arquivos:** `teorias/subtotal_sextico_tamanho24_c4_gamma_v1.md`; `validacoes/auditoria_subtotal_sextico_tamanho24_c4_gamma.py`; `resultados/auditoria_subtotal_sextico_tamanho24_c4_gamma.txt`; `resultados/subtotal_sextico_tamanho24_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A formula `S6_24=24(18p^2-10p u_p-304p+72u_p+1136)` bateu com diff `0` em todos os primos auditados. `R_ge7_parcial_48_24` ficou nao trivial, com gcd `24` e sinais `[-1,1]`.
* **Status:** S1-279 concluida; S1-280 aberta para consolidar `S6_48_24=24(36p^2-18p u_p-816p+180u_p+4600)`.
* **Motivo:** Os blocos `48` e `24` cobrem `2832/3003` termos sexticos; consolidar o acumulado controla o maior volume antes dos blocos menores.
* **Anomalia Detectada:** Mesmo apos remover `2832` termos sexticos, o residuo acumulado continua com gcd `24` e sinais mistos. Ainda nao ha isolamento de estrutura nova.
* **Red Team:** A auditoria usa valores de representantes da S1-278, nao prova simbolica. Nao valida `X_k` nem `W_3`.
* **Limitacao:** Nao fecha grau `6` total e ainda restam orbitas de tamanho `12/8/6/4/1`.
* **Deve repetir?** Sim se o diagnostico S1-278 for ampliado ou se o subtotal acumulado falhar.
* **Proximo passo:** Consolidar o subtotal acumulado `48+24` e depois diagnosticar orbitas sexticas de tamanho `12`.
* **Transferencia possivel:** A metodologia de acumulados graduais deve ser mantida para detectar em qual tamanho orbital surge uma familia nao-baseline.

## Exploracao Proativa

* **Resultado obtido:** `S6_24` fechou em `p,u_p`, e os dois maiores blocos sexticos ainda nao introduzem invariante novo.
* **3 perguntas que ninguem fez:**
  1. O primeiro termo nao-baseline pode estar exatamente no complemento de `171` termos restantes?
  2. O residuo acumulado apos `48+24` tem alguma relacao de sinal com a orbita fixa de tamanho `1`?
  3. O padrao `p,u_p` em `2832/3003` termos indica que `W_3` so poderia entrar por estabilizadores grandes?
* **Conexao inesperada mais promissora:** Priorizar tamanho `12`, porque ele e o maior bloco restante e pode revelar se os estabilizadores grandes mudam a familia.
* **Por que pode ser real:** As orbitas grandes reciclam baseline; uma familia nova, se existir, deve estar concentrada no complemento pequeno.
* **Teste minimo para verificar:** Consolidar `48+24` e diagnosticar as 11 orbitas de tamanho `12`.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Subtotal sextico acumulado 48+24

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local composicional.
* **Hipotese:** Os subtotais `S6_48` e `S6_24` combinam em uma formula acumulada em `p,u_p`.
* **Predicao:** A composicao deve coincidir com a soma dos CSVs auditados e o residuo parcial acumulado deve ser registrado sem interpretacao como `W_3`.
* **Implementacao/Teste:** Criado `teorias/subtotal_sextico_48_24_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_subtotal_sextico_48_24_c4_gamma.py`; resultados salvos em `resultados/auditoria_subtotal_sextico_48_24_c4_gamma.txt` e `resultados/subtotal_sextico_48_24_c4_gamma.csv`.
* **Arquivos:** `teorias/subtotal_sextico_48_24_c4_gamma_v1.md`; `validacoes/auditoria_subtotal_sextico_48_24_c4_gamma.py`; `resultados/auditoria_subtotal_sextico_48_24_c4_gamma.txt`; `resultados/subtotal_sextico_48_24_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` apos correcao. A formula planejada `24(36p^2-18p u_p-816p+180u_p+4600)` falhou com diff constante `-27600`. A soma correta e `S6_48_24=24(36p^2-18p u_p-816p+180u_p+3450)`, com diff `0` em `p=13,17,29,37,41,53`. O residuo `R_ge7_parcial_48_24` permaneceu nao trivial, com gcd `24` e sinais `[-1,1]`.
* **Status:** S1-280 concluida; S1-281 aberta para diagnosticar as 11 orbitas sexticas de tamanho `12`.
* **Motivo:** A auditoria detectou e corrigiu erro de aritmetica agregada antes de propagar a formula no scheduler.
* **Anomalia Detectada:** O erro `+4600` parecia plausivel mas produzia diff constante; isso confirma a utilidade de auditar tambem somas composicionais simples.
* **Red Team:** Resultado e composicional, herdando limites de S1-277 e S1-279. Nao e prova simbolica e nao valida `X_k` nem `W_3`.
* **Limitacao:** Nao fecha grau `6` total; restam orbitas de tamanho `12/8/6/4/1`.
* **Deve repetir?** Nao para a soma aritmetica atual; repetir se `S6_48` ou `S6_24` forem revisados.
* **Proximo passo:** Diagnosticar as orbitas sexticas de tamanho `12` contra familias baseline.
* **Transferencia possivel:** Toda consolidacao acumulada deve ter auditoria propria, mesmo quando parece algebraicamente trivial.

## Exploracao Proativa

* **Resultado obtido:** O acumulado `48+24` foi corrigido e validado.
* **3 perguntas que ninguem fez:**
  1. O erro constante revela que as formulas de subtotais devem ser derivadas por soma simbólica automática antes de entrar no scheduler?
  2. O residuo apos `2832/3003` termos ainda com gcd `24` indica que a normalizacao constante persiste ate os estabilizadores grandes?
  3. As 11 orbitas de tamanho `12` sao suficientes para alterar o padrao de sinais do residuo acumulado?
* **Conexao inesperada mais promissora:** Automatizar a composicao dos subtotais antes de registrar novas formulas acumuladas.
* **Por que pode ser real:** Um erro de constante sobreviveu no planejamento e so foi pego pela auditoria.
* **Teste minimo para verificar:** No proximo acumulado, gerar a formula a partir dos CSVs e comparar com a forma digitada.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Diagnostico das orbitas sexticas de tamanho 12

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional local.
* **Hipotese:** As 11 orbitas sexticas de tamanho `12` devem ser testadas contra familias baseline antes de qualquer subtotal acumulado.
* **Predicao:** Qualquer familia baseline que encaixe no treino `p=13,17,29,37,41` deve passar no holdout `p=53`; orbitas sem baseline devem permanecer sem ajuste, sem promover `X_k` ou `W_3`.
* **Implementacao/Teste:** Criado `teorias/diagnostico_sexticas_tamanho12_c4_gamma_v1.md`; criado e executado `validacoes/diagnostico_sexticas_tamanho12_c4_gamma.py`; resultados salvos em `resultados/auditoria_diagnostico_sexticas_tamanho12_c4_gamma.txt` e `resultados/diagnostico_sexticas_tamanho12_c4_gamma.csv`.
* **Arquivos:** `teorias/diagnostico_sexticas_tamanho12_c4_gamma_v1.md`; `validacoes/diagnostico_sexticas_tamanho12_c4_gamma.py`; `resultados/auditoria_diagnostico_sexticas_tamanho12_c4_gamma.txt`; `resultados/diagnostico_sexticas_tamanho12_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `orbitas_tamanho12=11`; `familias_por_vetor_treino=5`; histograma baseline: `3` orbitas `(p-5)(p-7)`, `4` orbitas `-6(p-5)`, `1` orbita `2(p-4)(p-5)`, `2` orbitas `3(p-3)(p-5)`, `1` orbita `4u_p-2p+22`; `SEM_AJUSTE_BASELINE=0`; `holdout_failures=[]`.
* **Status:** S1-281 concluida; S1-282 aberta para consolidar `S6_48_24_12=12(83p^2-36p u_p-1760p+364u_p+7277)`.
* **Motivo:** O bloco de tamanho `12` tambem recicla familias conhecidas; a proxima etapa segura e consolidar o acumulado.
* **Anomalia Detectada:** Nenhuma familia nova apareceu em `48`, `24` ou `12`; se grau `6` contiver estrutura nova, ela esta confinada nas orbitas pequenas `8/6/4/1`.
* **Red Team:** Resultado e por representantes e holdout local. Nao prova as formulas orbitais e nao valida `X_k` nem `W_3`.
* **Limitacao:** Nao consolida subtotal acumulado e nao fecha orbitas pequenas restantes.
* **Deve repetir?** Sim se o subtotal S1-282 falhar ou se um holdout maior for requerido.
* **Proximo passo:** Consolidar `S6_48_24_12` e depois diagnosticar as orbitas pequenas.
* **Transferencia possivel:** A busca por `W_3` deve ficar bloqueada ate testar explicitamente se as orbitas pequenas escapam das familias baseline.

## Exploracao Proativa

* **Resultado obtido:** Os tres maiores tamanhos sexticos (`48`, `24`, `12`) fecharam em familias baseline.
* **3 perguntas que ninguem fez:**
  1. A concentracao de possivel novidade em apenas `39/3003` termos restantes torna `W_3` improvavel no grau 6 bruto?
  2. As orbitas pequenas sao complementos de orbitas grandes ja resolvidas, permitindo fechamento sem novo invariante?
  3. O subtotal acumulado `48+24+12` ja muda o sinal dominante do residuo em todos os primos de treino?
* **Conexao inesperada mais promissora:** Tratar as orbitas pequenas juntas, nao por tamanho isolado, se o acumulado `48+24+12` passar.
* **Por que pode ser real:** Restam poucas orbitas e os tres blocos grandes nao exigiram ajuste novo.
* **Teste minimo para verificar:** Auditar o acumulado e depois diagnosticar `8/6/4/1` em uma unica rodada.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Subtotal sextico acumulado 48+24+12

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local composicional.
* **Hipotese:** Os subtotais sexticos de tamanho `48`, `24` e `12` combinam em `S6_48_24_12=12(83p^2-36p u_p-1760p+364u_p+7277)`.
* **Predicao:** A composicao deve coincidir com a soma dos CSVs auditados e o residuo parcial acumulado deve ser registrado sem interpretacao como `W_3`.
* **Implementacao/Teste:** Criado `teorias/subtotal_sextico_48_24_12_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_subtotal_sextico_48_24_12_c4_gamma.py`; resultados salvos em `resultados/auditoria_subtotal_sextico_48_24_12_c4_gamma.txt` e `resultados/subtotal_sextico_48_24_12_c4_gamma.csv`.
* **Arquivos:** `teorias/subtotal_sextico_48_24_12_c4_gamma_v1.md`; `validacoes/auditoria_subtotal_sextico_48_24_12_c4_gamma.py`; `resultados/auditoria_subtotal_sextico_48_24_12_c4_gamma.txt`; `resultados/subtotal_sextico_48_24_12_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. A formula `S6_48_24_12=12(83p^2-36p u_p-1760p+364u_p+7277)` bateu com diff `0` em `p=13,17,29,37,41,53`. A cobertura acumulada e `2964/3003` termos sexticos. O residuo `R_ge7_parcial_48_24_12` permaneceu nao trivial, com gcd `24` e sinais `[-1,1]`.
* **Status:** S1-282 concluida; S1-283 aberta para diagnosticar as 7 orbitas sexticas pequenas de tamanho `8/6/4/1`.
* **Motivo:** Os tres maiores blocos foram consolidados sem familia nova; resta testar diretamente o complemento pequeno.
* **Anomalia Detectada:** Mesmo cobrindo `2964/3003` termos, o residuo parcial ainda nao perde a normalizacao gcd `24`; a novidade, se existir, esta confinada a apenas `39` termos restantes.
* **Red Team:** Resultado composicional, sem prova simbolica. Nao valida `X_k` nem `W_3`.
* **Limitacao:** Nao fecha `B6`; restam 7 orbitas pequenas, totalizando `39` termos.
* **Deve repetir?** Sim se qualquer subtotal anterior for revisado ou se o diagnostico das orbitas pequenas falhar.
* **Proximo passo:** Diagnosticar conjuntamente as orbitas pequenas `8/6/4/1` e preparar `B6` somente se todas fecharem.
* **Transferencia possivel:** O protocolo de "maiores blocos primeiro, complemento pequeno depois" deve ser usado antes de qualquer claim positivo em `c_6/W_3`.

## Exploracao Proativa

* **Resultado obtido:** `2964/3003` termos sexticos fecharam em baseline `p,u_p`.
* **3 perguntas que ninguem fez:**
  1. As 7 orbitas pequenas restantes sao suficientes para cancelar todos os sinais mistos do residuo parcial?
  2. A orbita fixa de tamanho `1` e uma identidade de borda pura, analoga a termos polinomiais retratados em R-13?
  3. Se `B6` total tambem fechar em `p,u_p`, o primeiro candidato a `W_3` deve ser empurrado para outra normalizacao, nao para o grau `6` bruto?
* **Conexao inesperada mais promissora:** Diagnosticar as 7 orbitas restantes em lote, porque o custo e baixo e decide se `B6` fecha.
* **Por que pode ser real:** Nenhum dos blocos grandes exigiu familia nova; o complemento e pequeno o bastante para teste completo.
* **Teste minimo para verificar:** Calcular valores das orbitas `8/6/4/1` em `p=13,17,29,37,41,53` e testar baseline.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Diagnostico das orbitas sexticas pequenas

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional local.
* **Hipotese:** As 7 orbitas sexticas pequenas de tamanhos `8/6/4/1` devem ser testadas contra familias baseline; se todas passarem, o bloco sextico total `B6` pode ser consolidado experimentalmente.
* **Predicao:** Qualquer familia baseline que encaixe no treino `p=13,17,29,37,41` deve passar no holdout `p=53`; uma orbita `SEM_AJUSTE_BASELINE` bloquearia `B6`.
* **Implementacao/Teste:** Criado `teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md`; criado e executado `validacoes/diagnostico_sexticas_pequenas_c4_gamma.py`; resultados salvos em `resultados/auditoria_diagnostico_sexticas_pequenas_c4_gamma.txt` e `resultados/diagnostico_sexticas_pequenas_c4_gamma.csv`.
* **Arquivos:** `teorias/diagnostico_sexticas_pequenas_c4_gamma_v1.md`; `validacoes/diagnostico_sexticas_pequenas_c4_gamma.py`; `resultados/auditoria_diagnostico_sexticas_pequenas_c4_gamma.txt`; `resultados/diagnostico_sexticas_pequenas_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `orbitas_pequenas=7`; `termos_cobertos=39`; histograma de tamanhos `{1:1,4:1,6:3,8:2}`. Familias baseline: `1` orbita `-6(p-5)`, `1` orbita `2(p-4)(p-5)`, `2` orbitas `2u_p(p-4)(p-5)`, `2` orbitas `3(p-3)(p-5)`, `1` orbita `4u_p-2p+22`; `SEM_AJUSTE_BASELINE=0`; `holdout_failures=[]`.
* **Status:** S1-283 concluida; S1-284 aberta para consolidar `B6=6(3p^2u_p+174p^2-99p u_p-3594p+792u_p+14736)`.
* **Motivo:** Todas as orbitas sexticas, incluindo as pequenas, fecharam em familias baseline. Nao apareceu familia nova no grau `6`.
* **Anomalia Detectada:** A orbita fixa de tamanho `1` tambem fechou em `2u_p(p-4)(p-5)`, nao em um polinomio puro. Isso reduz o risco de uma identidade tautologica pura como em R-13, mas ainda exige auditoria de `B6`.
* **Red Team:** O resultado e por representantes e holdout local. Nao prova formulas orbitais e nao valida `X_k` nem `W_3`.
* **Limitacao:** Ainda nao consolida `B6` nem mede `R_ge7`; a conclusao e apenas que a consolidacao total esta desbloqueada.
* **Deve repetir?** Sim se `B6` falhar ou se for exigido holdout maior.
* **Proximo passo:** Auditar `B6` total e depois testar fatores finos de `R_ge7`.
* **Transferencia possivel:** A ausencia de familia nova em todo grau `6` sugere que `W_3` nao deve ser buscado antes de isolar o residuo pos-sextico.

## Exploracao Proativa

* **Resultado obtido:** Todos os blocos sexticos fecharam em baseline `p,u_p`.
* **3 perguntas que ninguem fez:**
  1. `B6` total cancela o termo `p^2u_p` contra partes anteriores do prefixo ou ele sobrevive em `P6`?
  2. `R_ge7` tera algum fator de borda que nao aparecia em `R_ge6`?
  3. A ausencia de familia nova ate grau `6` indica que a estrutura de `W_3` pode estar na normalizacao externa de `c_6`, nao nos graus internos de `M4`?
* **Conexao inesperada mais promissora:** Medir `R_ge7` imediatamente apos `B6`, antes de classificar grau `7`.
* **Por que pode ser real:** O grau `6` bruto inteiro ficou em `p,u_p`, entao o primeiro sinal novo, se houver, deve estar no residuo seguinte.
* **Teste minimo para verificar:** Consolidar `B6`, calcular `P6`, medir `R_ge7` e rodar fatores finos.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Bloco sextico total B6 e residuo R_ge7

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local composicional.
* **Hipotese:** O bloco sextico total fecha em `B6=6(3p^2u_p+174p^2-99p u_p-3594p+792u_p+14736)` e permite medir `R_ge7=M4-P6`.
* **Predicao:** A soma do acumulado `48+24+12` com as 7 orbitas pequenas deve coincidir com a formula de `B6`; `R_ge7` deve ser registrado sem interpretacao como `X_k` ou `W_3`.
* **Implementacao/Teste:** Criado `teorias/bloco_sextico_total_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_bloco_sextico_total_c4_gamma.py`; resultados salvos em `resultados/auditoria_bloco_sextico_total_c4_gamma.txt` e `resultados/bloco_sextico_total_c4_gamma.csv`.
* **Arquivos:** `teorias/bloco_sextico_total_c4_gamma_v1.md`; `validacoes/auditoria_bloco_sextico_total_c4_gamma.py`; `resultados/auditoria_bloco_sextico_total_c4_gamma.txt`; `resultados/bloco_sextico_total_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `B6` bateu com diff `0` em `p=13,17,29,37,41,53`. `R_ge7` ficou nao nulo em todas as 6 linhas auditadas, com `gcd_R_ge7_naozero=96` e sinais `[-1,1]`.
* **Status:** S1-284 concluida; S1-285 aberta para testar fatores finos de `R_ge7`.
* **Motivo:** O grau `6` bruto inteiro fechou em `p,u_p`; nenhum bloco sextico exigiu familia nova.
* **Anomalia Detectada:** O gcd do residuo subiu de `24` em `R_ge6` para `96` em `R_ge7` nas linhas auditadas. Isso pode ser normalizacao combinatoria ou sinal de cancelamento pos-sextico; ainda nao e evidencia de `W_3`.
* **Red Team:** Resultado composicional; nao ha prova simbolica das orbitas e a amostra de `R_ge7` usa apenas os primos dos subtotais sexticos. Nao validar `X_k` nem `W_3`.
* **Limitacao:** `R_ge7` so foi medido em `p=13,17,29,37,41,53`; ainda falta varredura de fatores finos e possivelmente ampliar linhas.
* **Deve repetir?** Sim se fatores finos de `R_ge7` sugerirem padrao sensivel a amostra ou se for exigido holdout maior.
* **Proximo passo:** Testar divisibilidades globais/por sinal de `R_ge7`, incluindo `p-a`, pares `(p-a)(p-b)` e potencias.
* **Transferencia possivel:** O fechamento de `B6` em `p,u_p` reforca que qualquer rota para `c_6/W_3` precisa passar primeiro pelo residuo pos-sextico e pelos gates semanticos.

## Exploracao Proativa

* **Resultado obtido:** O grau `6` inteiro fechou em `p,u_p`; `R_ge7` tem gcd `96`.
* **3 perguntas que ninguem fez:**
  1. O salto de gcd `24` para `96` apos remover `B6` e uma assinatura de paridade da camada de grau `7`?
  2. `R_ge7/96` possui fator de borda em `p=13,17,29,37,41,53` que estava mascarado em `R_ge6`?
  3. A ausencia de família nova em `B6` desloca a busca por `W_3` para a incidencia externa, nao para a expansao interna?
* **Conexao inesperada mais promissora:** Testar fatores de `R_ge7` antes de classificar termos de grau `7`.
* **Por que pode ser real:** O salto de gcd e uma mudanca objetiva no residuo apos fechar todo grau `6`.
* **Teste minimo para verificar:** Rodar auditoria de fatores finos de `R_ge7` com a tabela atual e marcar qualquer fator por amostra pequena como fraco.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Fatores finos do residuo R_ge7

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local; amostra curta.
* **Hipotese:** Se `R_ge7` ainda contem uma obstrucao de borda simples, entao os valores nao nulos devem compartilhar, alem do gcd global, algum fator `p-a`, par `(p-a)(p-b)` ou potencia universal pequena.
* **Predicao:** A auditoria deve reproduzir `gcd=96`, separar fatores por sinal, testar `p-a`, pares e potencias, e nao promover `X_k` nem `W_3`.
* **Implementacao/Teste:** Criado `teorias/fatores_finos_R_ge7_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_fatores_finos_R_ge7.py`; resultados salvos em `resultados/auditoria_fatores_finos_R_ge7.txt` e `resultados/fatores_finos_R_ge7.csv`.
* **Arquivos:** `teorias/fatores_finos_R_ge7_c4_gamma_v1.md`; `validacoes/auditoria_fatores_finos_R_ge7.py`; `resultados/auditoria_fatores_finos_R_ge7.txt`; `resultados/fatores_finos_R_ge7.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` como gate local. `gcd_global=96`; no range de borda `0..14`, o unico fator linear universal foi `p-5`; no range amplo `[-20,80]`, tambem aparecem `p-33,p-49,p-77`, tratados como aliases frageis de seis pontos; nenhum par `(p-a)(p-b)` universal; `gcd(R_ge7/(p-5))=8`.
* **Status:** S1-285 concluida; S1-286 aberta para reparametrizar `R_ge7/(p-5)`.
* **Motivo:** O fator `p-5` e informacao estrutural suficiente para bloquear uma classificacao imediata de grau `7`; primeiro deve ser explicado como borda, normalizacao ou artefato.
* **Anomalia Detectada:** O salto `gcd=96` veio acompanhado de fator `p-5`, mas a divisao por `p-5` reduz o gcd para `8`, nao para uma normalizacao grande. Isso sugere que parte do residuo e borda e parte ainda e irregular.
* **Red Team:** A amostra tem apenas seis primos. Os fatores `p-33,p-49,p-77` nao devem ser promovidos; fatores por sinal tambem nao sao robustos. `X_k` e `W_3` continuam sem validacao.
* **Limitacao:** Nao prova fator assintotico e nao testa novos primos alem da tabela sextica.
* **Deve repetir?** Sim se `R_ge7/(p-5)` sugerir padrao sensivel a amostra ou se novos pontos forem gerados.
* **Proximo passo:** Reparametrizar `R_ge7/(p-5)` e decidir se ele deve ser subtraido como borda antes da classificacao de grau `7`.
* **Transferencia possivel:** Aplicar o mesmo gate de fator de borda a residuos futuros antes de chamar qualquer componente residual de modular ou hipergeometrica.

## Exploracao Proativa

* **Resultado obtido:** `R_ge7` tem fator `p-5` na amostra auditada.
* **3 perguntas que ninguem fez:**
  1. O fator `p-5` vem de uma contagem de degeneracoes onde uma variavel coincide com uma das cinco bordas fixas?
  2. `R_ge7/(p-5)` ainda mistura sinais por causa de orbitas de grau `7` ou por cancelamento com grau `8+`?
  3. A aparicao de aliases `p-33,p-49,p-77` e uma assinatura de congruencia escondida ou apenas sobreajuste de seis pontos?
* **Conexao inesperada mais promissora:** Tratar `p-5` como uma borda combinatoria candidata antes de expandir grau `7`.
* **Por que pode ser real:** `p-5` e o unico fator linear pequeno e semanticamente natural; os demais fatores lineares estao longe da borda e devem ser vistos como frageis.
* **Teste minimo para verificar:** Dividir por `p-5`, tentar ajustar em `p,u_p` e verificar se a formula respeita holdout ou exige novos primos.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Reparametrizacao de R_ge7/(p-5)

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local; amostra curta.
* **Hipotese:** Se `p-5` e uma borda combinatoria real do residuo `R_ge7`, entao `E7=R_ge7/(8(p-5))` deve apresentar uma forma simples em `p,u_p`, ou falhar de modo claro em ajustes de baixa complexidade.
* **Predicao:** A auditoria deve confirmar `p-5`, testar `(p-5)^2`, medir o gcd residual e rodar ajustes exatos com leave-one-out em bases pequenas.
* **Implementacao/Teste:** Criado `teorias/reparametrizacao_R_ge7_pmenos5_v1.md`; criado e executado `validacoes/auditoria_reparametrizacao_R_ge7_pmenos5.py`; resultados salvos em `resultados/auditoria_reparametrizacao_R_ge7_pmenos5.txt` e `resultados/reparametrizacao_R_ge7_pmenos5.csv`.
* **Arquivos:** `teorias/reparametrizacao_R_ge7_pmenos5_v1.md`; `validacoes/auditoria_reparametrizacao_R_ge7_pmenos5.py`; `resultados/auditoria_reparametrizacao_R_ge7_pmenos5.txt`; `resultados/reparametrizacao_R_ge7_pmenos5.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` como gate local. `R_ge7/(p-5)` tem gcd `8`; `E7=R_ge7/(8(p-5))` tem gcd `1`; `(p-5)^2` nao divide todos os residuos; `quadratica_sem_u2=[1,p,u,p^2,pu]` falhou em `6/6` leave-one-out; `quadratica_total=[1,p,u,p^2,pu,u^2]` interpola os seis pontos, mas foi classificada como sobreajuste sem poder preditivo.
* **Status:** S1-286 concluida; S1-287 aberta para classificar orbitas de grau `7`.
* **Motivo:** O fator `p-5` e real na amostra, mas so como borda parcial. Nao ha formula simples subtraivel antes da classificacao por orbitas.
* **Anomalia Detectada:** A remocao de `p-5` destrói a normalizacao forte: `E7` tem gcd `1` e sinais mistos. Isso sugere mistura de componentes de grau superior ou cancelamento ainda nao isolado.
* **Red Team:** A amostra tem apenas seis primos. A quadratica total tem seis coeficientes para seis pontos e nao foi promovida. `X_k` e `W_3` continuam sem validacao.
* **Limitacao:** Nao prova que `p-5` persiste fora da amostra e nao fecha grau `7`.
* **Deve repetir?** Sim se a classificacao de grau `7` gerar formula candidata ou se novos primos forem adicionados.
* **Proximo passo:** Classificar grau `7` por orbitas sob `S4` e troca global `0<->1`, usando `R_ge7/(p-5)` apenas como diagnostico.
* **Transferencia possivel:** Antes de subtrair qualquer fator de borda futuro, exigir LOO ou holdout; interpolacao exata com dimensao igual ao numero de pontos nao vale como evidencia.

## Exploracao Proativa

* **Resultado obtido:** `p-5` e uma borda parcial, nao uma formula subtraivel em baixa complexidade.
* **3 perguntas que ninguem fez:**
  1. As orbitas de grau `7` que carregam `p-5` sao exatamente aquelas com uma variavel presa a uma das cinco exclusoes?
  2. A perda de gcd em `E7` indica que o residuo pos-sextico mistura duas camadas com normalizacoes incompativeis?
  3. O fator `p-5` pode ser previsto diretamente pelo numero de vertices disponiveis apos fixar a configuracao `c_4(Gamma)`?
* **Conexao inesperada mais promissora:** Usar `p-5` para etiquetar orbitas de grau `7` em vez de tentar subtrair um polinomio global.
* **Por que pode ser real:** O fator apareceu de forma natural no range de borda, mas falhou como formula simples depois da normalizacao.
* **Teste minimo para verificar:** Na classificacao de grau `7`, marcar por orbita se o valor e divisivel por `p-5` em todos os primos.
* **Custo estimado:** medio.

---

## [30 Jul 2026] - Classificacao orbital dos termos de grau 7

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional local.
* **Hipotese:** Os `binom(14,7)=3432` termos de grau `7` se particionam em orbitas sob `S4` e troca global `0<->1`, com valores constantes por classe nos primos pequenos auditados.
* **Predicao:** A auditoria deve obter `3432` termos, orbitas completas, constancia em `p=5,13`, histograma de tamanhos e etiqueta local de divisibilidade por `p-5`.
* **Implementacao/Teste:** Criado `teorias/classificacao_setima_c4_gamma_v1.md`; criado e executado `validacoes/auditoria_classificacao_setima_c4_gamma.py`; resultados salvos em `resultados/auditoria_classificacao_setima_c4_gamma.txt` e `resultados/classificacao_setima_c4_gamma.csv`.
* **Arquivos:** `teorias/classificacao_setima_c4_gamma_v1.md`; `validacoes/auditoria_classificacao_setima_c4_gamma.py`; `resultados/auditoria_classificacao_setima_c4_gamma.txt`; `resultados/classificacao_setima_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `total_setimos=3432`; `classes=108`; histograma `{8:6,12:18,24:36,48:48}`; `total_ok=True`; `orbit_ok=True`; `value_ok=True`; em `p=13`, `108/108` classes tiveram valor divisivel por `p-5`.
* **Status:** S1-287 concluida; S1-288 aberta para diagnosticar as orbitas setimas de tamanho `48`.
* **Motivo:** A classificacao fornece o mapa minimo para estudar o residuo pos-sextico sem tentar ajustar `R_ge7` globalmente por seis pontos.
* **Anomalia Detectada:** A etiqueta `p-5` apareceu em todas as `108` classes em `p=13`, nao apenas no agregado `R_ge7`. Isso sugere que o fator pode ser orbital, mas ainda precisa de holdout.
* **Red Team:** A constancia foi auditada so em `p=5,13`; a divisibilidade por `p-5` usa apenas `p=13` de modo informativo. Nao validar `X_k` nem `W_3`.
* **Limitacao:** Nao deriva formulas orbitais de grau `7`, nao consolida subtotal e nao prova fator `p-5` para todos os primos.
* **Deve repetir?** Sim se diagnosticos por tamanho indicarem familia nova ou se for exigido holdout maior.
* **Proximo passo:** Diagnosticar as `48` orbitas de tamanho `48` contra familias baseline e fator `p-5`.
* **Transferencia possivel:** A divisibilidade orbital por `p-5` deve ser testada por tamanho antes de qualquer interpretacao modular.

## Exploracao Proativa

* **Resultado obtido:** Grau `7` tem `108` orbitas e todas passam no diagnostico local `p-5` em `p=13`.
* **3 perguntas que ninguem fez:**
  1. O fator `p-5` e comum a cada orbita de grau `7`, ou apenas aos valores pequenos por coincidencia em `p=13`?
  2. A ausencia de orbitas de tamanho `1,4,6` no grau `7` reduz o risco de identidades tautologicas puras como R-13?
  3. O histograma `{8,12,24,48}` indica que a camada `7` e mais regular que a sextica, apesar do residuo global ter gcd menor apos normalizar?
* **Conexao inesperada mais promissora:** Diagnosticar primeiro as orbitas de tamanho `48`, porque elas representam quase metade das classes.
* **Por que pode ser real:** O fator `p-5` apareceu em todas as classes no primeiro primo nao degenerado testado.
* **Teste minimo para verificar:** Rodar valores das orbitas tamanho `48` em `p=13,17,29,37,41,53` e testar familias com holdout.
* **Custo estimado:** medio.

---

## [30 Jul 2026] - Diagnostico das orbitas setimas de tamanho 48

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional local.
* **Hipotese:** Se a camada setima ainda e majoritariamente borda combinatoria, entao as orbitas de tamanho `48` devem encaixar em familias baseline e preservar o fator `p-5` com holdout.
* **Predicao:** Avaliar representantes em `p=13,17,29,37,41,53`; qualquer familia baseline detectada no treino deve passar em `p=53`; orbitas sem baseline ficam registradas sem promover `X_k` ou `W_3`.
* **Implementacao/Teste:** Criado `teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md`; criado `validacoes/diagnostico_setimas_tamanho48_c4_gamma.py`; a primeira execucao por soma direta expirou em `30s` e `120s`, entao a auditoria foi otimizada por mascaras de bits dos 14 fatores, preservando soma exata; resultados salvos em `resultados/auditoria_diagnostico_setimas_tamanho48_c4_gamma.txt` e `resultados/diagnostico_setimas_tamanho48_c4_gamma.csv`.
* **Arquivos:** `teorias/diagnostico_setimas_tamanho48_c4_gamma_v1.md`; `validacoes/diagnostico_setimas_tamanho48_c4_gamma.py`; `resultados/auditoria_diagnostico_setimas_tamanho48_c4_gamma.txt`; `resultados/diagnostico_setimas_tamanho48_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `orbitas_tamanho48=48`; `familias_por_vetor_treino=9`; histograma baseline: `1` `(p-5)(p-7)`, `1` `-2(p-5)(u+2)`, `6` `-6(p-5)`, `16` `2u-4p+26`, `10` `4u-2p+22`, `14` `SEM_AJUSTE_BASELINE`; `holdout_failures=[]`. O teste de fator deu `40/48` falhas para divisibilidade por `p-5` em todos os seis primos.
* **Status:** S1-288 concluida; S1-289 aberta para diagnosticar orbitas setimas de tamanho `24`.
* **Motivo:** O bloco tamanho `48` tem baseline parcial, mas refuta a hipotese de fator orbital universal `p-5`.
* **Anomalia Detectada:** Apesar de `108/108` classes terem valor divisivel por `p-5` em `p=13`, `40/48` orbitas tamanho `48` falham esse fator em outros primos. Isso transforma `p-5` em cancelamento agregado/local, nao fator orbital geral.
* **Red Team:** As `14` orbitas `SEM_AJUSTE_BASELINE` nao sao nova familia provada. O baseline e conservador e nao inclui interpolacao. `X_k` e `W_3` continuam sem validacao.
* **Limitacao:** Nao diagnostica tamanhos `24/12/8`, nao consolida subtotal setimo e nao prova formulas orbitais.
* **Deve repetir?** Sim se uma familia candidata for proposta para as `14` sem baseline ou se novos holdouts forem adicionados.
* **Proximo passo:** Diagnosticar orbitas setimas de tamanho `24` com o mesmo protocolo.
* **Transferencia possivel:** O diagnostico mostra que fator detectado no agregado deve ser red-teamado por orbita antes de guiar subtracoes globais.

## Exploracao Proativa

* **Resultado obtido:** Tamanho `48` setimo tem `14/48` orbitas sem baseline e refuta fator orbital universal `p-5`.
* **3 perguntas que ninguem fez:**
  1. As `14` orbitas sem baseline compartilham os vetores que falham `p-5`, ou o fenomeno esta espalhado?
  2. O cancelamento agregado por `p-5` vem da soma entre pares de orbitas tamanho `48` com valores opostos modulo `p-5`?
  3. Os blocos tamanho `24/12/8` compensam exatamente as falhas de `p-5` das orbitas tamanho `48`?
* **Conexao inesperada mais promissora:** Procurar pareamento de residuos modulo `p-5` entre orbitas antes de ajustar nova familia.
* **Por que pode ser real:** O fator `p-5` falha na maioria das orbitas individuais mas sobreviveu no residuo agregado.
* **Teste minimo para verificar:** Calcular os residuos modulo `p-5` por familia e por tamanho apos diagnosticar `24`.
* **Custo estimado:** medio.

---

## [30 Jul 2026] - Diagnostico das orbitas setimas de tamanho 24

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional local.
* **Hipotese:** Se a falha orbital do fator `p-5` observada em tamanho `48` e compensada por outros tamanhos, entao as orbitas de tamanho `24` devem mostrar perfil distinto de familias baseline e residuos modulo `p-5`.
* **Predicao:** Avaliar representantes em `p=13,17,29,37,41,53`; familias baseline detectadas no treino devem passar em `p=53`; orbitas sem baseline ficam registradas sem promover `X_k` ou `W_3`.
* **Implementacao/Teste:** Criado `teorias/diagnostico_setimas_tamanho24_c4_gamma_v1.md`; criado e executado `validacoes/diagnostico_setimas_tamanho24_c4_gamma.py`; resultados salvos em `resultados/auditoria_diagnostico_setimas_tamanho24_c4_gamma.txt` e `resultados/diagnostico_setimas_tamanho24_c4_gamma.csv`.
* **Arquivos:** `teorias/diagnostico_setimas_tamanho24_c4_gamma_v1.md`; `validacoes/diagnostico_setimas_tamanho24_c4_gamma.py`; `resultados/auditoria_diagnostico_setimas_tamanho24_c4_gamma.txt`; `resultados/diagnostico_setimas_tamanho24_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `orbitas_tamanho24=36`; `familias_por_vetor_treino=9`; histograma baseline: `1` `(p-5)(p-7)`, `1` `-2(p-5)(u+2)`, `9` `-6(p-5)`, `13` `4u-2p+22`, `12` `SEM_AJUSTE_BASELINE`; `holdout_failures=[]`. O teste de fator deu `23/36` falhas para divisibilidade por `p-5` em todos os seis primos.
* **Status:** S1-289 concluida; S1-290 aberta para diagnosticar orbitas setimas de tamanho `12`.
* **Motivo:** O bloco tamanho `24` reforca que `p-5` nao e fator orbital universal e mantem baseline apenas parcial.
* **Anomalia Detectada:** Tamanho `24` tem menos falhas de `p-5` que tamanho `48`, mas ainda falha em maioria das classes. A compensacao do fator agregado pode depender de soma entre tamanhos.
* **Red Team:** As `12` orbitas `SEM_AJUSTE_BASELINE` nao sao nova familia provada. O baseline e conservador e sem interpolacao. `X_k` e `W_3` continuam sem validacao.
* **Limitacao:** Nao diagnostica tamanhos `12/8`, nao consolida subtotal setimo e nao prova formulas orbitais.
* **Deve repetir?** Sim se uma familia candidata for proposta para as `12` sem baseline ou se novos holdouts forem adicionados.
* **Proximo passo:** Diagnosticar orbitas setimas de tamanho `12` com o mesmo protocolo.
* **Transferencia possivel:** Comparar residuos modulo `p-5` por tamanho antes de tentar um subtotal setimo.

## Exploracao Proativa

* **Resultado obtido:** Tamanho `24` setimo tem `12/36` sem baseline e `23/36` falhas de `p-5`.
* **3 perguntas que ninguem fez:**
  1. As falhas de `p-5` dos tamanhos `48` e `24` se cancelam por vetores de treino iguais?
  2. As orbitas `SEM_AJUSTE_BASELINE` sao todas de valores que envolvem `u_p` de forma nao linear, ou ha subfamilias de borda nao listadas?
  3. O tamanho `12` pode concentrar as correcoes que tornam o agregado `R_ge7` divisivel por `p-5`?
* **Conexao inesperada mais promissora:** Fazer uma auditoria posterior de residuos modulo `p-5` por tamanho, nao por familia baseline.
* **Por que pode ser real:** O fator `p-5` falha orbitalmente mas apareceu no agregado, entao deve haver cancelamento transversal.
* **Teste minimo para verificar:** Apos tamanho `12/8`, somar residuos modulo `p-5` por tamanho e por vetor de treino.
* **Custo estimado:** medio.

---

## [30 Jul 2026] - Diagnostico das orbitas setimas de tamanho 12

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional local.
* **Hipotese:** Se os tamanhos menores carregam parte do cancelamento agregado que preserva `p-5` em `R_ge7`, entao o bloco tamanho `12` deve apresentar perfil de divisibilidade por `p-5` diferente dos tamanhos `48/24`.
* **Predicao:** Avaliar representantes em `p=13,17,29,37,41,53`; familias baseline detectadas no treino devem passar em `p=53`; orbitas sem baseline ficam registradas sem promover `X_k` ou `W_3`.
* **Implementacao/Teste:** Criado `teorias/diagnostico_setimas_tamanho12_c4_gamma_v1.md`; criado e executado `validacoes/diagnostico_setimas_tamanho12_c4_gamma.py`; resultados salvos em `resultados/auditoria_diagnostico_setimas_tamanho12_c4_gamma.txt` e `resultados/diagnostico_setimas_tamanho12_c4_gamma.csv`.
* **Arquivos:** `teorias/diagnostico_setimas_tamanho12_c4_gamma_v1.md`; `validacoes/diagnostico_setimas_tamanho12_c4_gamma.py`; `resultados/auditoria_diagnostico_setimas_tamanho12_c4_gamma.txt`; `resultados/diagnostico_setimas_tamanho12_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `orbitas_tamanho12=18`; `familias_por_vetor_treino=6`; histograma baseline: `2` `(p-5)(p-7)`, `2` `-2(p-5)(u+2)`, `2` `-6(p-5)`, `6` `4u-2p+22`, `6` `SEM_AJUSTE_BASELINE`; `holdout_failures=[]`. O teste de fator deu `12/18` falhas para divisibilidade por `p-5` em todos os seis primos.
* **Status:** S1-290 concluida; S1-291 aberta para diagnosticar orbitas setimas de tamanho `8`.
* **Motivo:** O tamanho `12` mantem o padrao dos tamanhos grandes: baseline parcial e fator `p-5` nao orbital geral.
* **Anomalia Detectada:** Mesmo em tamanho menor, a maioria das classes falha `p-5`; a explicacao do fator agregado provavelmente exige cancelamento entre orbitas/tamanhos.
* **Red Team:** As `6` orbitas `SEM_AJUSTE_BASELINE` nao sao nova familia provada. O baseline e conservador e sem interpolacao. `X_k` e `W_3` continuam sem validacao.
* **Limitacao:** Nao diagnostica tamanho `8`, nao consolida subtotal setimo e nao prova formulas orbitais.
* **Deve repetir?** Sim se uma familia candidata for proposta para as `6` sem baseline ou se novos holdouts forem adicionados.
* **Proximo passo:** Diagnosticar orbitas setimas de tamanho `8`.
* **Transferencia possivel:** Usar tabela por tamanho para auditar cancelamento modulo `p-5` antes de qualquer subtotal setimo.

## Exploracao Proativa

* **Resultado obtido:** Tamanho `12` setimo tem `6/18` sem baseline e `12/18` falhas de `p-5`.
* **3 perguntas que ninguem fez:**
  1. O tamanho `8` e pequeno o bastante para fechar totalmente em baseline, ou concentra as excecoes?
  2. As orbitas sem baseline dos tamanhos `48/24/12` pertencem aos mesmos vetores de treino, sugerindo uma familia faltante comum?
  3. O cancelamento agregado por `p-5` ocorre entre classes com mesmo representante complementar sob troca global?
* **Conexao inesperada mais promissora:** Depois do tamanho `8`, cruzar `SEM_AJUSTE_BASELINE` por vetor de treino em todos os tamanhos.
* **Por que pode ser real:** Os mesmos tipos de vetores reaparecem em tamanhos diferentes.
* **Teste minimo para verificar:** Consolidar os CSVs setimos por tamanho e agrupar por vetor de treino.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Diagnostico das orbitas setimas de tamanho 8

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 computacional local.
* **Hipotese:** Se os tamanhos pequenos concentram o cancelamento que preserva `p-5` no agregado `R_ge7`, entao as orbitas de tamanho `8` devem ter perfil mais regular de baseline e divisibilidade por `p-5` do que os tamanhos grandes.
* **Predicao:** Avaliar os seis representantes em `p=13,17,29,37,41,53`, testar familias baseline conservadoras, registrar `SEM_AJUSTE_BASELINE` e medir falhas de `p-5`.
* **Implementacao/Teste:** Criado `teorias/diagnostico_setimas_tamanho8_c4_gamma_v1.md`; criado e executado `validacoes/diagnostico_setimas_tamanho8_c4_gamma.py`; resultados salvos em `resultados/auditoria_diagnostico_setimas_tamanho8_c4_gamma.txt` e `resultados/diagnostico_setimas_tamanho8_c4_gamma.csv`.
* **Arquivos:** `teorias/diagnostico_setimas_tamanho8_c4_gamma_v1.md`; `validacoes/diagnostico_setimas_tamanho8_c4_gamma.py`; `resultados/auditoria_diagnostico_setimas_tamanho8_c4_gamma.txt`; `resultados/diagnostico_setimas_tamanho8_c4_gamma.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `orbitas_tamanho8=6`; `familias_por_vetor_treino=3`; histograma baseline: `2` `-6(p-5)`, `1` `3(p-3)(p-5)`, `3` `SEM_AJUSTE_BASELINE`; `holdout_failures=[]`. O teste de fator deu `3/6` falhas para divisibilidade por `p-5` em todos os seis primos.
* **Status:** S1-291 concluida; S1-292 aberta para consolidar diagnostico setimo por tamanhos.
* **Motivo:** O tamanho `8` fecha a varredura por tamanhos e mostra que mesmo o menor bloco nao elimina as excecoes sem baseline.
* **Anomalia Detectada:** O tamanho `8` tem exatamente metade das orbitas sem baseline e metade falhando `p-5`, repetindo o padrao qualitativo dos tamanhos maiores.
* **Red Team:** As `3` orbitas `SEM_AJUSTE_BASELINE` nao sao nova familia provada. `X_k` e `W_3` continuam sem validacao.
* **Limitacao:** Nao consolida subtotal setimo nem explica as familias sem baseline.
* **Deve repetir?** Sim se uma familia candidata for proposta para as `3` sem baseline ou se novos holdouts forem adicionados.
* **Proximo passo:** Consolidar diagnosticos setimos por tamanhos `48/24/12/8`.
* **Transferencia possivel:** A consolidacao deve procurar vetores recorrentes de `SEM_AJUSTE_BASELINE` antes de criar novas formulas.

## Exploracao Proativa

* **Resultado obtido:** Todos os tamanhos setimos foram diagnosticados; o menor bloco ainda tem baseline parcial.
* **3 perguntas que ninguem fez:**
  1. Os vetores `(-48,312,-912,2112,-600)` aparecem como sem-baseline em todos os tamanhos e talvez sejam uma unica familia faltante?
  2. O cancelamento de `p-5` no agregado ocorre porque as classes sem baseline compartilham residuos opostos modulo `p-5`?
  3. A frequencia de sem-baseline por tamanho segue proporcao estavel ou depende do estabilizador orbital?
* **Conexao inesperada mais promissora:** Consolidar por vetor de treino, nao apenas por tamanho.
* **Por que pode ser real:** Os mesmos vetores reapareceram nos logs de `48/24/12/8`.
* **Teste minimo para verificar:** Agregar todos os CSVs setimos e contar vetores recorrentes entre classes sem baseline.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Consolidacao do diagnostico setimo por tamanhos

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Se as orbitas sem baseline dos diferentes tamanhos compartilham vetores de treino recorrentes, entao existe uma familia faltante comum a ser investigada antes de qualquer subtotal setimo.
* **Predicao:** A consolidacao deve mostrar total por tamanho, baseline vs `SEM_AJUSTE_BASELINE`, falhas de `p-5`, vetores recorrentes e recomendacao operacional.
* **Implementacao/Teste:** Criado `teorias/consolidacao_diagnostico_setimo_por_tamanhos_v1.md`; criado e executado `validacoes/consolidacao_diagnostico_setimo_por_tamanhos.py`; resultados salvos em `resultados/auditoria_consolidacao_diagnostico_setimo_por_tamanhos.txt` e `resultados/consolidacao_diagnostico_setimo_por_tamanhos.csv`.
* **Arquivos:** `teorias/consolidacao_diagnostico_setimo_por_tamanhos_v1.md`; `validacoes/consolidacao_diagnostico_setimo_por_tamanhos.py`; `resultados/auditoria_consolidacao_diagnostico_setimo_por_tamanhos.txt`; `resultados/consolidacao_diagnostico_setimo_por_tamanhos.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `total_orbitas=108`; tamanhos ok `{48:True,24:True,12:True,8:True}`; familias globais: `4` `(p-5)(p-7)`, `4` `-2(p-5)(u+2)`, `19` `-6(p-5)`, `16` `2u-4p+26`, `1` `3(p-3)(p-5)`, `29` `4u-2p+22`, `35` `SEM_AJUSTE_BASELINE`; `falhas_p_minus_5=78`; `recurrent_sem_vectors=5`.
* **Status:** S1-292 concluida; S1-293 aberta para auditar vetores recorrentes `SEM_AJUSTE_BASELINE`.
* **Motivo:** O vetor sem-baseline dominante `(-48,312,-912,2112,-600)` aparece em `11` classes e todos os tamanhos, sugerindo familia faltante comum ou cancelamento transversal.
* **Anomalia Detectada:** Ha mais orbitas falhando `p-5` (`78`) do que orbitas sem baseline (`35`), entao o problema de `p-5` nao coincide simplesmente com ausencia de baseline.
* **Red Team:** Vetores recorrentes nao provam familia estrutural. Subtotal setimo deve aguardar auditoria dos vetores e residuos modulo `p-5`. `X_k` e `W_3` continuam sem validacao.
* **Limitacao:** Nao ajusta as familias faltantes e nao calcula subtotal setimo.
* **Deve repetir?** Sim se novos holdouts forem adicionados ou se uma familia candidata for proposta.
* **Proximo passo:** Auditar vetores recorrentes `SEM_AJUSTE_BASELINE`, comecando por `(-48,312,-912,2112,-600)`.
* **Transferencia possivel:** A consolidacao por vetor deve virar gate antes de qualquer subtotal em graus maiores.

## Exploracao Proativa

* **Resultado obtido:** `35` orbitas setimas sem baseline se comprimem em `5` vetores recorrentes.
* **3 perguntas que ninguem fez:**
  1. O vetor dominante e uma familia baseline faltante expressavel como combinacao linear das familias ja vistas?
  2. Os residuos modulo `p-5` dos vetores recorrentes cancelam exatamente por multiplicidade/tamanho?
  3. As classes do vetor dominante compartilham uma assinatura combinatoria simples no representante?
* **Conexao inesperada mais promissora:** Procurar familia faltante por vetor recorrente, nao por orbita individual.
* **Por que pode ser real:** Um mesmo vetor aparece em todos os tamanhos, o que reduz a chance de ser coincidencia isolada.
* **Teste minimo para verificar:** Ajustar o vetor dominante contra uma base conservadora ampliada e fazer holdout/LOO antes de aceitar qualquer formula.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Auditoria do vetor dominante sem baseline do grau 7

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Se o fator `p-5` sobrevive no agregado apesar de falhar por orbita individual, entao o peso orbital das classes recorrentes pode restaurar a divisibilidade por `p-5` na contribuicao total do vetor dominante.
* **Predicao:** O vetor `(-48,312,-912,2112,-600)` deve aparecer nas `11` classes apontadas pela consolidacao; a auditoria deve medir distribuicao por tamanho, residuos modulo `p-5`, contribuicao ponderada e LOO sem promover interpolacao.
* **Implementacao/Teste:** Criado `teorias/auditoria_vetor_dominante_sem_baseline_grau7_v1.md`; criado e executado `validacoes/auditoria_vetor_dominante_sem_baseline_grau7.py`; resultados salvos em `resultados/auditoria_vetor_dominante_sem_baseline_grau7.txt` e `resultados/vetor_dominante_sem_baseline_grau7.csv`.
* **Arquivos:** `teorias/auditoria_vetor_dominante_sem_baseline_grau7_v1.md`; `validacoes/auditoria_vetor_dominante_sem_baseline_grau7.py`; `resultados/auditoria_vetor_dominante_sem_baseline_grau7.txt`; `resultados/vetor_dominante_sem_baseline_grau7.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `classes_encontradas=11`; `size_counts={48:1,24:3,12:4,8:3}`; `total_weight=192`; valor individual falha `p-5` em `p=41`, mas a contribuicao ponderada por tamanho orbital e divisivel por `p-5` em `p=13,17,29,37,41,53`.
* **Status:** S1-293 concluida; S1-294 aberta para auditar os demais vetores recorrentes `SEM_AJUSTE_BASELINE`.
* **Motivo:** A ponderacao orbital recuperou o fator agregado `p-5` para o vetor dominante, mas isso e apenas evidencia local de cancelamento por multiplicidade.
* **Anomalia Detectada:** O mesmo vetor falha individualmente em `p=41` (`valor=-600`, residuo `12 mod 36`) e ainda assim a soma ponderada por peso orbital fica divisivel por `p-5`; isso sugere cancelamento transversal, nao fator orbital individual.
* **Red Team:** O ajuste LOO dos valores ponderados normalizados falhou em `6/6`; logo nenhuma formula foi promovida. A amostra usa apenas seis primos e um vetor. `X_k` e `W_3` continuam bloqueados.
* **Limitacao:** Nao cobre os outros `4` vetores recorrentes, nao calcula subtotal setimo e nao prova familia estrutural.
* **Deve repetir?** Sim para os demais vetores recorrentes e com novos holdouts se forem adicionados.
* **Proximo passo:** Auditar os demais vetores recorrentes `SEM_AJUSTE_BASELINE` para testar se a restauracao ponderada de `p-5` e geral.
* **Transferencia possivel:** Usar ponderacao por tamanho orbital como gate antes de tentar subtracao global em grau `7` e graus superiores.

## Exploracao Proativa

* **Resultado obtido:** O vetor dominante sem baseline restaura `p-5` apenas depois de ponderar por tamanho orbital.
* **3 perguntas que ninguem fez:**
  1. Os outros vetores recorrentes tambem restauram `p-5` por peso orbital ou o vetor dominante e excepcional?
  2. O peso total `192` carrega uma razao combinatoria independente, talvez ligada aos estabilizadores das orbitas?
  3. A falha isolada em `p=41` marca dependencia de `u_p` que some apenas no agregado ponderado?
* **Conexao inesperada mais promissora:** Tratar `p-5` como propriedade de uma soma ponderada de orbitas recorrentes, nao de orbitas individuais.
* **Por que pode ser real:** A mesma assinatura aparece em todos os tamanhos e o peso orbital total removeu o residuo em todos os primos testados.
* **Teste minimo para verificar:** Agregar os demais vetores recorrentes por peso orbital e medir divisibilidade modulo `p-5` antes de qualquer ajuste.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Auditoria dos vetores recorrentes sem baseline do grau 7

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Se a divisibilidade por `p-5` e restaurada por cancelamento/multiplicidade orbital, entao os vetores recorrentes sem baseline devem apresentar contribuicoes ponderadas divisiveis por `p-5` em mais casos do que os valores individuais.
* **Predicao:** Reconstruir os `5` vetores recorrentes, medir classes, tamanhos, pesos, residuos individuais e residuos ponderados modulo `p-5`.
* **Implementacao/Teste:** Criado `teorias/auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md`; criado e executado `validacoes/auditoria_vetores_recorrentes_sem_baseline_grau7.py`; resultados salvos em `resultados/auditoria_vetores_recorrentes_sem_baseline_grau7.txt` e `resultados/vetores_recorrentes_sem_baseline_grau7.csv`.
* **Arquivos:** `teorias/auditoria_vetores_recorrentes_sem_baseline_grau7_v1.md`; `validacoes/auditoria_vetores_recorrentes_sem_baseline_grau7.py`; `resultados/auditoria_vetores_recorrentes_sem_baseline_grau7.txt`; `resultados/vetores_recorrentes_sem_baseline_grau7.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `sem_baseline_total=35`; `vetores_recorrentes=5`; `peso_total_recorrente=1056`; restauracao ponderada nao e geral: `2/5` vetores fecham `p-5` em todos os seis primos, `3/5` falham em `p=41`. O agregado ponderado sem-baseline tambem falha em `p=41`, com residuo `24 mod 36`.
* **Status:** S1-294 concluida; S1-295 aberta para isolar a falha ponderada `p=41`.
* **Motivo:** A S1-293 mostrou um caso positivo, mas a S1-294 refutou a generalizacao para todos os vetores recorrentes.
* **Anomalia Detectada:** As falhas ponderadas concentram-se em `p=41`; para `p=13,17,29,37,53`, o agregado sem-baseline fica divisivel por `p-5`. Isso sugere um erro/cancelamento faltante especifico de `u_41=9` ou das orbitas que deveriam compensar o residuo.
* **Red Team:** Residuo ponderado zero nao prova formula; residuo nao zero em `p=41` derruba a hipotese de restauracao geral. `X_k` e `W_3` continuam bloqueados.
* **Limitacao:** Apenas seis primos; nao testa cancelamento com orbitas baseline e nao calcula subtotal setimo.
* **Deve repetir?** Sim apos isolar o bloco/familia que cancela ou amplifica o residuo em `p=41`.
* **Proximo passo:** Auditar residuos modulo `p-5` por familia baseline e por tamanho para localizar o cancelamento transversal.
* **Transferencia possivel:** Em graus superiores, exigir auditoria de agregado por familia antes de aceitar fator global aparente.

## Exploracao Proativa

* **Resultado obtido:** A ponderacao orbital dos vetores sem-baseline falha apenas em `p=41`.
* **3 perguntas que ninguem fez:**
  1. Existe uma familia baseline com residuo complementar `12 mod 36` ou `-24 mod 36` em `p=41` que fecha o agregado?
  2. A falha em `p=41` depende de `u_p=9` e desaparece ao separar os primos por classe do parametro `u_p mod (p-5)`?
  3. O residuo `24 mod 36` e assinatura de estabilizador orbital ausente, nao de valor aritmetico?
* **Conexao inesperada mais promissora:** Tratar `p=41` como caso de red team local para descobrir o pareamento transversal exato.
* **Por que pode ser real:** A falha e concentrada e reproduzida em tres vetores distintos, enquanto os outros cinco primos fecham no agregado.
* **Teste minimo para verificar:** Somar residuos ponderados modulo `p-5` por familia baseline/tamanho em `p=41` e procurar complemento exato do residuo `24`.
* **Custo estimado:** baixo.

---

## [30 Jul 2026] - Isolamento da falha p=41 dos sem-baseline do grau 7

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Se o fator `p-5` e propriedade do agregado setimo, entao o residuo `24 mod 36` dos sem-baseline em `p=41` deve ser compensado por residuos ponderados das orbitas baseline ou por algum agrupamento transversal.
* **Predicao:** O teste deve reproduzir as `108` orbitas, medir agregados baseline/sem-baseline/total e localizar complemento `12 mod 36` em `p=41`, se existir.
* **Implementacao/Teste:** Criado `teorias/auditoria_falha_p41_sem_baseline_grau7_v1.md`; criado e executado `validacoes/auditoria_falha_p41_sem_baseline_grau7.py`; resultados salvos em `resultados/auditoria_falha_p41_sem_baseline_grau7.txt` e `resultados/falha_p41_por_familia_grau7.csv`.
* **Arquivos:** `teorias/auditoria_falha_p41_sem_baseline_grau7_v1.md`; `validacoes/auditoria_falha_p41_sem_baseline_grau7.py`; `resultados/auditoria_falha_p41_sem_baseline_grau7.txt`; `resultados/falha_p41_por_familia_grau7.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `total_orbitas=108`; `sem_baseline_orbitas=35`; `baseline_orbitas=73`; em `p=41`, sem-baseline tem residuo `24 mod 36`, baseline tem residuo `0 mod 36`, e o total grau `7` tambem falha com residuo `24 mod 36`.
* **Status:** S1-295 concluida; S1-296 aberta para red team direto do dado `p=41`.
* **Motivo:** A hipotese de cancelamento baseline imediato foi refutada: nenhuma familia baseline fornece complemento `12 mod 36`.
* **Anomalia Detectada:** A falha fica concentrada em `p=41`; nos primos `13,17,29,37,53`, baseline, sem-baseline e total fecham modulo `p-5`. Isso torna `p=41` um caso de red team obrigatorio antes de qualquer explicacao estrutural.
* **Red Team:** Fechamento modulo `p-5` nos demais primos pode ser coincidencia local. A falha do total grau `7` em `p=41` impede subtotal setimo. `X_k` e `W_3` continuam bloqueados.
* **Limitacao:** Usa CSVs diagnosticos; ainda nao recompila/recalcula diretamente os valores de `p=41` a partir da definicao.
* **Deve repetir?** Sim apos recomputacao direta de `p=41` e comparacao contra os CSVs.
* **Proximo passo:** Recomputar as classes sem-baseline responsaveis pelo residuo `24 mod 36` em `p=41` para distinguir artefato de dado, erro de agrupamento ou fenomeno real.
* **Transferencia possivel:** Transformar casos de falha isolada em gate de red team antes de promover qualquer fator global em graus superiores.

## Exploracao Proativa

* **Resultado obtido:** O baseline nao cancela a falha `p=41`; o grau `7` total ainda falha nesse ponto.
* **3 perguntas que ninguem fez:**
  1. O valor `p=41,u=9` ativa uma degenerescencia especifica dos representantes sem-baseline?
  2. A classificacao por troca global `0<->1` preserva pesos corretamente em `p=41` para as classes sem-baseline?
  3. Existe uma camada de grau `8+` que cancela exatamente o residuo setimo em `p=41`, tornando o fator `p-5` apenas propriedade de `R_ge7` e nao de grau `7` isolado?
* **Conexao inesperada mais promissora:** Ver a falha como fronteira entre subtotal de grau fixo e cauda `>=7`, nao como erro aritmetico imediato.
* **Por que pode ser real:** O residuo `R_ge7` previamente tinha fator `p-5`, mas o grau `7` isolado nao; isso sugere cancelamento entre graus.
* **Teste minimo para verificar:** Antes de graus `8+`, recomputar diretamente `p=41` para eliminar artefato nos CSVs.
* **Custo estimado:** baixo/medio.

---

## [31 Jul 2026] - Red team direto do dado p=41 nos sem-baseline setimos

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Se a falha `p=41` for artefato de geracao dos CSVs ou de agrupamento orbital, entao a recomputacao direta dos representantes sem-baseline deve divergir dos valores salvos ou dos tamanhos orbitais esperados.
* **Predicao:** Recomputar `valor_p41` diretamente por produto dos sete fatores em `D_4`, comparar contra CSVs, verificar sanity de Legendre e reproduzir o residuo ponderado `24 mod 36`.
* **Implementacao/Teste:** Criado `teorias/red_team_p41_orbitas_setimas_sem_baseline_v1.md`; criado e executado `validacoes/red_team_p41_orbitas_setimas_sem_baseline.py`; resultados salvos em `resultados/red_team_p41_orbitas_setimas_sem_baseline.txt` e `resultados/red_team_p41_orbitas_setimas_sem_baseline.csv`.
* **Arquivos:** `teorias/red_team_p41_orbitas_setimas_sem_baseline_v1.md`; `validacoes/red_team_p41_orbitas_setimas_sem_baseline.py`; `resultados/red_team_p41_orbitas_setimas_sem_baseline.txt`; `resultados/red_team_p41_orbitas_setimas_sem_baseline.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `classes_sem_baseline=35`; `chi_sanity_ok=True`; `mismatches_csv=[]`; `orbit_size_mismatches=[]`; `weighted_total_p41=8448`; `weighted_residue_mod36=24`.
* **Status:** S1-296 concluida; S1-297 aberta para auditar constancia orbital em `p=41`.
* **Motivo:** A falha `p=41` foi reproduzida por recomputacao direta dos representantes. Nao e erro simples de CSV nem de tamanho orbital dos representantes.
* **Anomalia Detectada:** O residuo `24 mod 36` persiste mesmo apos red team direto. As classes contribuintes nao nulas concentram-se em tamanhos `48`, `24`, `12` e `8`, com residuos individuais ponderados `12` ou `24`.
* **Red Team:** O teste ainda nao recomputa todos os membros de cada orbita; portanto resta a possibilidade de erro de constancia orbital em `p=41`. `X_k`, `W_3` e subtotal setimo continuam bloqueados.
* **Limitacao:** Recalcula representantes, nao todos os membros orbitais. Ainda depende das definicoes locais de fatores.
* **Deve repetir?** Sim se a auditoria por membros orbitais apontar divergencia.
* **Proximo passo:** Recomputar membros das orbitas sem-baseline em `p=41` para testar constancia por classe; se passar, testar cancelamento com grau `8+`.
* **Transferencia possivel:** Para graus superiores, incluir red team de representante e membro orbital antes de interpretar fator agregado.

## Exploracao Proativa

* **Resultado obtido:** A falha `p=41` sobreviveu a recomputacao direta dos representantes sem-baseline.
* **3 perguntas que ninguem fez:**
  1. Alguma orbita sem-baseline deixa de ser constante em `p=41`, apesar de ter sido constante em `p=5,13`?
  2. O residuo setimo `24 mod 36` e exatamente cancelado pelo primeiro bloco de grau `8`?
  3. Os contribuintes de residuo `12/24` compartilham uma assinatura de estabilizador que separa as classes `48/24/12/8`?
* **Conexao inesperada mais promissora:** A falha pode ser propriedade de corte por grau, nao de erro local do grau `7`.
* **Por que pode ser real:** O residuo `R_ge7` anterior era divisivel por `p-5`, mas o subtotal do grau `7` nao fecha em `p=41`.
* **Teste minimo para verificar:** Auditar constancia orbital em `p=41`; depois comparar `grau7 + grau8` modulo `p-5`.
* **Custo estimado:** medio.

---

## [01 Aug 2026] - Constancia orbital p=41 dos sem-baseline setimos

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Se a falha `p=41` for artefato de constancia orbital, entao ao recomputar todos os membros das `35` orbitas sem-baseline algum membro tera valor diferente do representante salvo.
* **Predicao:** Reconstituir todos os membros sob `S4` e troca global, recomputar valores em `p=41`, verificar constancia por classe e reproduzir `8448 mod 36 = 24`.
* **Implementacao/Teste:** Criado `teorias/auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md`; criado e executado `validacoes/auditoria_constancia_orbital_p41_sem_baseline_grau7.py`; resultados salvos em `resultados/auditoria_constancia_orbital_p41_sem_baseline_grau7.txt` e `resultados/constancia_orbital_p41_sem_baseline_grau7.csv`.
* **Arquivos:** `teorias/auditoria_constancia_orbital_p41_sem_baseline_grau7_v1.md`; `validacoes/auditoria_constancia_orbital_p41_sem_baseline_grau7.py`; `resultados/auditoria_constancia_orbital_p41_sem_baseline_grau7.txt`; `resultados/constancia_orbital_p41_sem_baseline_grau7.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `classes_sem_baseline=35`; `membros_orbitais_total=1056`; `pattern_count=16327`; `unique_masks_avaliados=1056`; `orbit_size_mismatches=[]`; `csv_mismatches=[]`; `constancia_failures=[]`; `weighted_total_p41=8448`; `weighted_residue_mod36=24`.
* **Status:** S1-297 concluida; S1-298 aberta para testar cancelamento com grau `8+`.
* **Motivo:** A falha `p=41` foi reproduzida apos auditar todos os membros orbitais sem-baseline. Nao e erro de representante, CSV, tamanho orbital ou constancia em `p=41`.
* **Anomalia Detectada:** O grau `7` isolado permanece com residuo `24 mod 36`, apesar de o residuo `R_ge7` anterior ter fator `p-5`. Isso aponta para cancelamento entre graus ou para uma definicao de subtotal que ainda esta incompleta.
* **Red Team:** A auditoria cobre apenas `p=41` e apenas sem-baseline. Ela nao prova formula geral nem autoriza subtotal setimo. `X_k` e `W_3` continuam bloqueados.
* **Limitacao:** Nao mede grau `8+` e nao explica teoricamente o residuo.
* **Deve repetir?** Sim se a auditoria de grau `8+` apontar cancelamento parcial ou divergencia.
* **Proximo passo:** Testar se grau `8` ou cauda `>=8` cancela exatamente `24 mod 36` em `p=41`.
* **Transferencia possivel:** Usar auditoria de constancia por membro como gate obrigatorio antes de aceitar qualquer decomposicao por orbitas em graus superiores.

## Exploracao Proativa

* **Resultado obtido:** A falha `p=41` sobreviveu ao teste por todos os membros orbitais sem-baseline.
* **3 perguntas que ninguem fez:**
  1. O primeiro grau par seguinte (`8`) carrega exatamente o complemento `12 mod 36` ou `-24 mod 36`?
  2. O cancelamento `grau7 + grau8+` reflete uma simetria de complementaridade entre monomios de graus consecutivos?
  3. A decomposicao correta talvez nao seja por grau, mas por pares `d` e `14-d` via complemento dos fatores?
* **Conexao inesperada mais promissora:** Testar dualidade por complemento de fatores entre grau `7` e grau `8`.
* **Por que pode ser real:** Ha `14` fatores totais; monomios de grau `7` ficam exatamente no meio e seus complementos tambem tem grau `7`, enquanto grau `8+` pode participar no residuo de cauda.
* **Teste minimo para verificar:** Computar grau `8` em `p=41` modulo `36` antes de qualquer formula.
* **Custo estimado:** medio.

---

## [01 Aug 2026] - Cancelamento do residuo p=41 por grau 8+

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Se a falha do grau `7` for apenas um corte artificial por grau, entao a cauda `8+` deve carregar o complemento modulo `p-5`, cancelando o residuo `24 mod 36`.
* **Predicao:** Em `p=41`, recomputar diretamente os totais por grau dos `14` fatores, reproduzir `grau7` com residuo `24`, medir `grau8` e cauda `8..14`, e testar `grau7+grau8` e `grau7+cauda`.
* **Implementacao/Teste:** Criado `teorias/auditoria_cancelamento_grau8_cauda_p41_v1.md`; criado e executado `validacoes/auditoria_cancelamento_grau8_cauda_p41.py`; resultados salvos em `resultados/auditoria_cancelamento_grau8_cauda_p41.txt` e `resultados/cancelamento_por_grau_p41.csv`.
* **Arquivos:** `teorias/auditoria_cancelamento_grau8_cauda_p41_v1.md`; `validacoes/auditoria_cancelamento_grau8_cauda_p41.py`; `resultados/auditoria_cancelamento_grau8_cauda_p41.txt`; `resultados/cancelamento_por_grau_p41.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `grau7=-147648`, residuo `24 mod 36`; `grau8=-129192`, residuo `12 mod 36`; `grau7+grau8=-276840`, residuo `0`; `cauda8_14=-437856`, residuo `12`; `grau7+cauda8_14=-585504`, residuo `0`.
* **Status:** S1-298 concluida; S1-299 aberta para repetir a auditoria em mais primos.
* **Motivo:** O grau `8` isolado ja fornece o complemento modular do grau `7` em `p=41`, indicando que a falha setima era corte por grau nesse primo.
* **Anomalia Detectada:** Graus `8`, `9` e `10` tambem falham individualmente modulo `36`, enquanto `11..14` fecham. O cancelamento local nao e exclusivo do par `7/8`, mas `7+8` ja fecha.
* **Red Team:** Evidencia em um unico primo nao prova padrao geral. O fechamento modulo `p-5` nao valida formula fechada, `X_k` ou `W_3`.
* **Limitacao:** Apenas `p=41`; nao separa interpretacao estrutural, apenas comportamento modular por grau.
* **Deve repetir?** Sim, em `p=13,17,29,37,41,53`.
* **Proximo passo:** Repetir os totais por grau e agregados `7+8`, `8..14`, `7+8..14` nos seis primos auditados.
* **Transferencia possivel:** Usar decomposicao por grau como teste de corte artificial antes de diagnosticar novas familias orbitais.

## Exploracao Proativa

* **Resultado obtido:** Em `p=41`, `grau8` cancela exatamente o residuo modulo `p-5` do grau `7`.
* **3 perguntas que ninguem fez:**
  1. O par `grau7/grau8` fecha modulo `p-5` em todos os primos ou apenas em `p=41`?
  2. Os graus `9` e `10`, que tambem falham em `p=41`, formam outro par de cancelamento?
  3. A soma total dos graus positivos fechando modulo `p-5` vem de uma identidade elementar dos `14` fatores em `D_4`?
* **Conexao inesperada mais promissora:** Procurar pareamento por graus adjacentes `7+8`, `9+10`, em vez de tentar fechar grau isolado.
* **Por que pode ser real:** Os residuos nao nulos aparecem em graus consecutivos e somam zero modulo `36`.
* **Teste minimo para verificar:** Rodar a mesma decomposicao por grau nos seis primos ja auditados.
* **Custo estimado:** medio.

---

## [01 Aug 2026] - Cancelamento grau7+grau8 em seis primos

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Se o residuo setimo e um corte artificial por grau, entao `grau7+grau8` ou `grau7+cauda8_14` deve ser divisivel por `p-5` em todos os primos auditados.
* **Predicao:** Medir diretamente os graus `7` e `8` em `p=13,17,29,37,41,53` sem CSVs e verificar os agregados modulo `p-5`.
* **Implementacao/Teste:** Criado `teorias/auditoria_cancelamento_grau7_grau8_multi_primos_v1.md`; criado e executado `validacoes/auditoria_cancelamento_grau7_grau8_multi_primos.py`; resultados salvos em `resultados/auditoria_cancelamento_grau7_grau8_multi_primos.txt` e `resultados/cancelamento_grau7_grau8_multi_primos.csv`.
* **Arquivos:** `teorias/auditoria_cancelamento_grau7_grau8_multi_primos_v1.md`; `validacoes/auditoria_cancelamento_grau7_grau8_multi_primos.py`; `resultados/auditoria_cancelamento_grau7_grau8_multi_primos.txt`; `resultados/cancelamento_grau7_grau8_multi_primos.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `sanity_all=True`; `grau7_plus_8_all=True`; `grau7_plus_cauda8_14_all=True`; `todos_graus_positivos_all=True`. Em `p=41`, `grau7_res=24`, `grau8_res=12`, `grau7+grau8_res=0`; nos demais primos, `grau7` e `grau8` ja fecham isoladamente.
* **Status:** S1-299 concluida; S1-300 aberta para buscar explicacao elementar do fechamento `grau7+grau8`.
* **Motivo:** O fechamento `grau7+grau8` sobrevive aos seis primos auditados, mas ainda e apenas divisibilidade modular experimental.
* **Anomalia Detectada:** `p=41` e o unico primo da amostra em que `grau7` e `grau8` falham individualmente, mas a soma fecha. Isso torna `p=41` um caso diagnostico para entender o mecanismo.
* **Red Team:** Seis primos pequenos nao provam lei geral. A soma por grau pode ser identidade elementar dos sinais, nao objeto modular novo. `X_k` e `W_3` continuam bloqueados.
* **Limitacao:** Nao fornece prova nem interpretacao estrutural; nao testa primos maiores.
* **Deve repetir?** Sim apos formular explicacao elementar, idealmente em primos maiores.
* **Proximo passo:** Investigar simetria por complemento/pares de grau ou identidade elementar que explique `grau7+grau8`.
* **Transferencia possivel:** Usar pareamento por graus adjacentes como red team antes de diagnosticar familias orbitais isoladas.

## Exploracao Proativa

* **Resultado obtido:** `grau7+grau8` fecha modulo `p-5` nos seis primos auditados.
* **3 perguntas que ninguem fez:**
  1. O fechamento vem de uma identidade para os polinomios elementares `e_7+e_8` dos `14` sinais?
  2. O caso excepcional `p=41` corresponde a uma distribuicao de padroes de zeros diferente, mas preservando `e_7+e_8`?
  3. Existe pareamento involutivo entre subconjuntos de tamanho `7` e `8` que preserve produto com sinal oposto modulo `p-5`?
* **Conexao inesperada mais promissora:** Provar uma identidade combinatoria para `e_7+e_8` condicionada ao dominio `D_4`.
* **Por que pode ser real:** O teste nao depende de CSVs e o fechamento persiste nos seis primos.
* **Teste minimo para verificar:** Expressar `e_7+e_8` por contagens de padroes `(zeros, negativos)` e procurar congruencia modulo `p-5`.
* **Custo estimado:** medio.

---

## [01 Aug 2026] - Explicacao elementar parcial de e7+e8 por padroes

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Se o fechamento `grau7+grau8` e elementar, entao a contribuicao de `e_7+e_8` deve ser explicavel por coeficientes combinatorios dos padroes `(zeros, negativos)`, sem usar orbitas, familias baseline, `X_k` ou `W_3`.
* **Predicao:** Agrupar `D_4` por `(zeros, negativos)`, calcular `K_{z,n}=e_7+e_8` e verificar se o fechamento ocorre padrao a padrao ou por cancelamento entre padroes.
* **Implementacao/Teste:** Criado `teorias/explicacao_elementar_e7_e8_por_padroes_v1.md`; criado e executado `validacoes/explicacao_elementar_e7_e8_por_padroes.py`; resultados salvos em `resultados/explicacao_elementar_e7_e8_por_padroes.txt` e `resultados/e7_e8_por_padroes.csv`.
* **Arquivos:** `teorias/explicacao_elementar_e7_e8_por_padroes_v1.md`; `validacoes/explicacao_elementar_e7_e8_por_padroes.py`; `resultados/explicacao_elementar_e7_e8_por_padroes.txt`; `resultados/e7_e8_por_padroes.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `e7e8_all=True`; `patternwise_all=False`; `p=13,17,29` fecham padrao a padrao; `p=37,41,53` exigem cancelamento entre padroes.
* **Status:** S1-300 concluida; S1-301 aberta para tentar provar/refutar a congruencia das contagens de padroes.
* **Motivo:** O fechamento foi reduzido a dados elementares de sinais, mas ainda nao a uma prova.
* **Anomalia Detectada:** A fronteira entre fechamento padrao-a-padrao e cancelamento entre padroes aparece na amostra a partir de `p=37`, nao apenas no caso excepcional `p=41`.
* **Red Team:** Cancelamento entre padroes pode ser coincidencia nos seis primos. Fechamento modular nao valida formula, `X_k` ou `W_3`.
* **Limitacao:** Nao prova congruencia geral das contagens `(zeros, negativos)` modulo `p-5`.
* **Deve repetir?** Sim apos formular identidade de contagens ou testar primos maiores.
* **Proximo passo:** Analisar `e7_e8_por_padroes.csv` e tentar explicar os cancelamentos em `p=37,41,53`.
* **Transferencia possivel:** Usar padroes `(zeros, negativos)` como camada de compressao antes de orbitas em graus superiores.

## Exploracao Proativa

* **Resultado obtido:** `e_7+e_8` fecha nos seis primos por padroes elementares, mas parte da amostra exige cancelamento entre padroes.
* **3 perguntas que ninguem fez:**
  1. Os padroes com residuos nao nulos em `p=37,41,53` formam pares por `n -> 14-n`?
  2. A contagem de padroes e polinomial em `p` modulo `p-5`, com avaliacao em `p=5` controlando o residuo?
  3. O coeficiente `K_{z,n}` tem fator combinatorio comum que explica por que apenas alguns padroes importam?
* **Conexao inesperada mais promissora:** Procurar uma involucao entre padroes residuais, nao entre orbitas.
* **Por que pode ser real:** O mecanismo ja foi comprimido de `3432` monomios para poucos padroes `(z,n)`.
* **Teste minimo para verificar:** Agrupar os residuos nao nulos por pares candidatos e testar soma zero modulo `p-5`.
* **Custo estimado:** baixo/medio.

---

## [02 Aug 2026] - Red team das congruencias de contagens de padroes e7+e8

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Se o cancelamento entre padroes tem explicacao elementar simples, entao os residuos nao nulos devem se organizar por uma involucao em `n`, como `n -> 14-n`, `n -> 15-n` ou pareamento adjacente.
* **Predicao:** Ler `e7_e8_por_padroes.csv`, isolar residuos nao nulos, testar involucoes candidatas e buscar particoes pequenas de soma zero modulo `p-5`.
* **Implementacao/Teste:** Criado `teorias/auditoria_congruencia_contagens_padroes_e7_e8_v1.md`; criado e executado `validacoes/auditoria_congruencia_contagens_padroes_e7_e8.py`; resultados salvos em `resultados/auditoria_congruencia_contagens_padroes_e7_e8.txt` e `resultados/congruencia_contagens_padroes_e7_e8.csv`.
* **Arquivos:** `teorias/auditoria_congruencia_contagens_padroes_e7_e8_v1.md`; `validacoes/auditoria_congruencia_contagens_padroes_e7_e8.py`; `resultados/auditoria_congruencia_contagens_padroes_e7_e8.txt`; `resultados/congruencia_contagens_padroes_e7_e8.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`. `all_total_residue_zero=True`; `simple_all=False`; `p=13,17,29` fecham padrao a padrao; `p=41` fecha por `n -> 15-n`; `p=37` e `p=53` exigem agrupamentos pequenos nao canonicos.
* **Status:** S1-301 concluida; S1-302 aberta para ampliar primos no red team de `e7+e8` por padroes.
* **Motivo:** O teste refutou uma explicacao por involucao simples uniforme, mas preservou o fechamento residual total.
* **Anomalia Detectada:** `p=37` precisa de quatro pares residuais pequenos, `p=53` de dois pares, e `p=41` de uma involucao simples; o mecanismo muda com o primo.
* **Red Team:** Particoes pequenas nao sao prova canonica. Seis primos ainda sao amostra curta. `X_k` e `W_3` continuam bloqueados.
* **Limitacao:** Nao testa primos maiores e nao deriva formulas para contagens de padroes.
* **Deve repetir?** Sim, ampliando primos e depois tentando congruencia das contagens por formulas em `p`.
* **Proximo passo:** Repetir auditoria por padroes em primos maiores antes de buscar prova.
* **Transferencia possivel:** Em futuras decomposicoes por grau, testar involucoes de padroes antes de orbitas ou familias.

## Exploracao Proativa

* **Resultado obtido:** Involucoes simples nao explicam globalmente o cancelamento de `e7+e8`.
* **3 perguntas que ninguem fez:**
  1. O tipo de agrupamento residual depende apenas de `p mod 16` ou de outra classe congruencial?
  2. As contagens de padroes residuais sao valores de polinomios em `p` com fatores ocultos `p-5`?
  3. Os agrupamentos pequenos de `p=37/53` persistem em primos maiores ou sao artefatos de baixa escala?
* **Conexao inesperada mais promissora:** Separar a pesquisa por classes congruenciais do primo antes de tentar uma prova unica.
* **Por que pode ser real:** O mecanismo residual muda entre `p=37,41,53`, apesar de todos fecharem no agregado.
* **Teste minimo para verificar:** Ampliar para mais primos e registrar classificacao residual por primo.
* **Custo estimado:** medio.

---

## [02 Aug 2026] - Red team em primo maior refuta fechamento uniforme de e7+e8

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local, pendente de contra-auditoria.
* **Hipotese:** Se o fechamento `e7+e8` modulo `p-5` por padroes `(zeros, negativos)` nao era artefato dos seis primos iniciais, entao ele deveria sobreviver no primeiro primo maior planejado, `p=61`.
* **Predicao:** Recomputando diretamente `D4` em `p=61`, esperamos `d4_ok=True` e `e7+e8_res=0 mod 56`.
* **Implementacao/Teste:** Criado `teorias/red_team_e7_e8_padroes_primos_maiores_v1.md` e `validacoes/red_team_e7_e8_padroes_primos_maiores.py`. A primeira execucao completa foi feita com `--primes 61`; a tentativa inicial com `61,73,89` foi encerrada por custo alto antes de produzir saida, e o script foi ajustado para aceitar execucao incremental.
* **Arquivos:** `teorias/red_team_e7_e8_padroes_primos_maiores_v1.md`; `validacoes/red_team_e7_e8_padroes_primos_maiores.py`; `resultados/red_team_e7_e8_padroes_primos_maiores.txt`; `resultados/red_team_e7_e8_padroes_primos_maiores.csv`; `resultados/red_team_e7_e8_padroes_primos_maiores_resumo.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `FALHOU` para a hipotese forte. Em `p=61`, `d4_ok=True`, `e7_res=40`, `e8_res=0`, logo `e7+e8_res=40 mod 56`. Houve `9` padroes residuais nao nulos e a classificacao foi `cancelamento_global_sem_pareamento`.
* **Status:** S1-302 concluida como red team refutatorio; S1-303 aberta como P0 para contra-auditar `p=61`.
* **Motivo:** Um unico contraexemplo com sanity aprovado basta para bloquear a tentativa de prova de fechamento uniforme, mas por contrariar a tendencia dos seis primos anteriores precisa de contra-auditoria independente antes de virar interpretacao matematica.
* **Anomalia Detectada:** `p=61` e o primeiro primo maior testado e quebra o fechamento agregado que parecia robusto em `13,17,29,37,41,53`. Isso sugere efeito de baixa escala, dependencia congruencial ainda nao modelada ou erro de implementacao a ser descartado.
* **Red Team:** A execucao usa o mesmo modelo de fatores/padroes das auditorias anteriores; portanto o proximo passo deve recomputar `grau7`, `grau8` e `cauda8_14` por caminho independente, nao apenas reler o CSV.
* **Limitacao:** `73/89` nao foram executados nesta sessao por custo; o resultado ja e suficiente para bloquear a hipotese uniforme, mas nao classifica a familia de excecoes.
* **Deve repetir?** Sim, primeiro como contra-auditoria de `p=61`; so depois decidir se vale rodar `73/89`.
* **Proximo passo:** Criar S1-303 para recomputar `p=61` independentemente, comparar soma direta por graus contra soma por padroes e verificar se `grau7+cauda8_14` tambem falha.
* **Transferencia possivel:** Em novas decomposicoes por grau, qualquer padrao observado em poucos primos deve receber um primeiro holdout maior antes de virar alvo de prova.

## Exploracao Proativa

* **Resultado obtido:** O fechamento uniforme `e7+e8 mod (p-5)` foi refutado experimentalmente em `p=61`.
* **3 perguntas que ninguem fez:**
  1. A falha depende de `p mod 8`, `p mod 16` ou de uma classe de representacao `p=a^2+b^2`?
  2. O fechamento observado nos seis primos iniciais era consequencia de zeros de baixa escala em `c4(Gamma_e)` ou de uma coincidencia de borda?
  3. A quantidade correta a parear nao e `e7+e8`, mas `e7+cauda8_14` ou a soma positiva total?
* **Conexao inesperada mais promissora:** Trocar a hipotese de fechamento uniforme por uma classificacao de excecoes por recortes de grau e classes congruenciais.
* **Por que pode ser real:** `p=61` preserva sanity de dominio e quebra especificamente o agregado `e7+e8`, sugerindo que o recorte por grau pode ser artificial.
* **Teste minimo para verificar:** Contra-auditar `p=61` por soma direta dos graus `7`, `8` e cauda `8..14`.
* **Custo estimado:** medio.

---

## [02 Aug 2026] - Contra-auditoria confirma o contraexemplo p=61 para e7+e8

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Se a falha `e7+e8_res=40 mod 56` em `p=61` e real, entao uma recomputacao direta dos coeficientes elementares de `prod_i(1+s_i t)` deve confirmar o residuo sem depender do CSV de padroes.
* **Predicao:** `D4` deve ter cardinalidade correta, a soma direta por coeficientes deve coincidir com a soma por padroes, e `grau7_plus_8_res` deve permanecer `40 mod 56`.
* **Implementacao/Teste:** Criado e executado `validacoes/contra_auditoria_p61_e7_e8.py`; criado `teorias/contra_auditoria_p61_e7_e8_v1.md`; resultados salvos em `resultados/contra_auditoria_p61_e7_e8.txt` e `resultados/contra_auditoria_p61_e7_e8_padroes.csv`.
* **Arquivos:** `teorias/contra_auditoria_p61_e7_e8_v1.md`; `validacoes/contra_auditoria_p61_e7_e8.py`; `resultados/contra_auditoria_p61_e7_e8.txt`; `resultados/contra_auditoria_p61_e7_e8_padroes.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` como contra-auditoria. `d4_count=10923024`, `expected_d4=10923024`, `d4_ok=True`, `direct_pattern_match=True`, `previous_csv_mismatches=[]`. Confirmado: `grau7_res=40`, `grau8_res=0`, `e7+e8_res=40 mod 56`.
* **Status:** S1-303 concluida; S1-304 aberta para classificar excecoes e agregados corretos.
* **Motivo:** A falha de `p=61` nao e artefato da agregacao por padroes nem erro simples de cardinalidade.
* **Anomalia Detectada:** A soma de todos os graus positivos fecha `0 mod 56`, enquanto `e7+e8` falha `40 mod 56` e `e7+cauda8_14` falha `24 mod 56`. O recorte por grau e artificial; a massa total ainda preserva divisibilidade.
* **Red Team:** A contra-auditoria ainda usa os mesmos 14 fatores estruturais de `c4(Gamma_e)`, entao nao valida formula nova. Ela apenas confirma o contraexemplo dentro do modelo atual.
* **Limitacao:** Apenas `p=61`; nao classifica se `73/89` falham do mesmo modo nem se a soma positiva total fecha em escala maior.
* **Deve repetir?** Sim, incrementalmente em `p=73/89`, salvando progresso por primo.
* **Proximo passo:** Medir em `73/89` os agregados `e7+e8`, `e7+cauda8_14`, caudas alternativas e soma positiva total para separar lei real de artefato de recorte.
* **Transferencia possivel:** O pacote de contra-auditoria deve virar gate para qualquer padrao observado em poucos primos antes de tentar prova.

## Exploracao Proativa

* **Resultado obtido:** O contraexemplo `p=61` foi confirmado, mas a soma positiva total ainda fecha.
* **3 perguntas que ninguem fez:**
  1. A identidade elementar verdadeira e para `sum_{d>=1} e_d`, equivalente a avaliar `prod(1+s_i)-1`, e nao para `e7+e8`?
  2. A falha de `e7+e8` em `p=61` aparece porque certos pontos de `D4` tem muitos zeros, deslocando massa para graus diferentes?
  3. Existe uma filtragem por numero de zeros que restaura fechamento de blocos de graus adjacentes?
* **Conexao inesperada mais promissora:** Trocar o alvo de prova para avaliacoes globais do polinomio elementar, antes de decompor por graus.
* **Por que pode ser real:** `todos_graus_positivos_res=0` em `p=61`, apesar de `e7+e8` falhar; isso sugere uma identidade de produto mais estavel que o recorte central.
* **Teste minimo para verificar:** Rodar `p=73/89` com acumulacao de todos os graus e por estratos de zeros.
* **Custo estimado:** medio/alto.

---

## [02 Aug 2026] - Classificacao de agregados em p=73 e p=89

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Se `p=61` refutou apenas o recorte artificial `e7+e8`, entao algum agregado mais natural, especialmente a soma de todos os graus positivos, pode continuar fechando modulo `p-5` em primos maiores.
* **Predicao:** Em `p=73/89`, medir `e7+e8`, `e7+cauda_m_14`, caudas `m..14` e `sum_{d>=1} e_d`; se a hipotese do produto global estiver correta, `all_positive_res=0` deve persistir mesmo com `e7+e8` falhando.
* **Implementacao/Teste:** Criado `validacoes/classificacao_excecoes_agregados_e7.py` e `teorias/classificacao_excecoes_agregados_e7_v1.md`; executado de forma consolidada com `--primes 73 89`.
* **Arquivos:** `teorias/classificacao_excecoes_agregados_e7_v1.md`; `validacoes/classificacao_excecoes_agregados_e7.py`; `resultados/classificacao_excecoes_agregados_e7.txt`; `resultados/classificacao_excecoes_agregados_e7.csv`; `resultados/classificacao_excecoes_agregados_e7_padroes.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` como classificacao. Em `p=73`, `d4_ok=True`, `e7_res=44`, `e8_res=64`, `e7+e8_res=40 mod 68`, `all_positive_res=0`. Em `p=89`, `d4_ok=True`, `e7_res=60`, `e8_res=0`, `e7+e8_res=60 mod 84`, `all_positive_res=0`.
* **Status:** S1-304 concluida; S1-305 aberta para explicar a soma positiva total por produto de sinais.
* **Motivo:** O recorte `e7+e8` falha nos tres primos maiores auditados (`61,73,89`), enquanto `sum_{d>=1} e_d` fecha nos tres.
* **Anomalia Detectada:** A falha de `e7+e8` em `p=73` repete o mesmo residuo numerico `40` observado em `p=61`, apesar do modulo mudar de `56` para `68`; em `p=89` o residuo passa a `60 mod 84`. Isso sugere dependencia aritmetica mais fina, mas nao autoriza formula.
* **Red Team:** A soma positiva total pode ser identidade elementar do produto `prod_i(1+s_i)-1`, sem conteudo modular. Portanto o proximo passo deve provar/contra-auditar essa identidade por estratos, nao promover resultado modular.
* **Limitacao:** Ainda nao ha prova; os testes cobrem tres primos maiores e usam a mesma definicao dos 14 fatores.
* **Deve repetir?** Sim se for necessario testar mais primos, mas antes vale explicar a identidade do produto global.
* **Proximo passo:** S1-305: estratificar `prod_i(1+s_i)-1` por `(zeros, negativos)` em `p=61,73,89` e verificar por que a soma fecha modulo `p-5`.
* **Transferencia possivel:** Em decomposicoes futuras, testar primeiro avaliacoes globais do polinomio elementar antes de escolher recortes centrais por grau.

## Exploracao Proativa

* **Resultado obtido:** `sum_{d>=1} e_d` fecha em `p=61,73,89`, enquanto `e7+e8` falha.
* **3 perguntas que ninguem fez:**
  1. O fechamento de `prod_i(1+s_i)-1` vem de muitos pontos com algum fator zero, tornando o produto nulo e deixando apenas uma contagem complementar?
  2. A parte sem zeros do produto depende apenas da paridade de negativos e pode ser contada por uma identidade de residuos quadraticos?
  3. Existe uma relacao simples entre esse produto global e a propria funcao indicadora de `D4`/cliques, explicando o fechamento sem modularidade?
* **Conexao inesperada mais promissora:** Interpretar `sum_{d>=1} e_d` como avaliacao do polinomio gerador de sinais, nao como soma de graus.
* **Por que pode ser real:** A avaliacao global sobreviveu a todos os holdouts maiores enquanto os recortes por grau falharam.
* **Teste minimo para verificar:** Medir contribuicoes do produto global por `zeros=0` versus `zeros>0` e por paridade de `negs`.
* **Custo estimado:** baixo/medio.

---

## [02 Aug 2026] - Soma positiva total explicada como identidade de dominio

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Se `sum_{d>=1} e_d` fecha em `p=61,73,89`, entao a avaliacao global `prod_i(1+s_i)-1` deve explicar o fechamento por estratos `(zeros, negativos)`.
* **Predicao:** Em cada padrao, se `negs>0`, a contribuicao e `-1`; se `negs=0`, a contribuicao e `2^(14-zeros)-1`. A soma estratificada deve reproduzir `all_positive_res=0`.
* **Implementacao/Teste:** Criado e executado `validacoes/explicacao_soma_positiva_produto_sinais.py`; criado `teorias/explicacao_soma_positiva_produto_sinais_v1.md`; resultados salvos em `resultados/explicacao_soma_positiva_produto_sinais.txt` e `resultados/explicacao_soma_positiva_produto_sinais.csv`.
* **Arquivos:** `teorias/explicacao_soma_positiva_produto_sinais_v1.md`; `validacoes/explicacao_soma_positiva_produto_sinais.py`; `resultados/explicacao_soma_positiva_produto_sinais.txt`; `resultados/explicacao_soma_positiva_produto_sinais.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU`, mas como explicacao tautologica. Em `p=61,73,89`, todos os padroes observados tem `zeros=0` e `negs>0`; portanto `prod_i(1+s_i)-1=-1` em cada tupla e `sum_{d>=1}e_d=-|D4|=-(p-2)(p-3)(p-4)(p-5)`.
* **Status:** S1-305 concluida; S1-306 aberta para testar a primeira escala com `c4(Gamma_e)>0`.
* **Motivo:** O fechamento da soma positiva total nesses primos e consequencia direta do dominio e da ausencia de tuplas all-positive, nao evidencia modular.
* **Anomalia Detectada:** A ausencia de padroes `negs=0` em `p=61,73,89` e coerente com a anomalia de escala finita ja registrada: o primeiro `c4(Gamma_e)>0` aparece em `p=97`.
* **Red Team:** A etapa reusa CSVs de padroes ja auditados e nao reenumera `D4`, mas a conclusao e algebrica ponto a ponto sobre padroes. Nao valida `X_k`, `W_3` nem formula nova.
* **Limitacao:** Nao testa o regime com tuplas all-positive; portanto nao decide se o produto global ainda fecha quando `c4(Gamma_e)>0`.
* **Deve repetir?** Sim em `p=97`, preferindo usar contagens/incidencia existentes para evitar enumeracao pesada.
* **Proximo passo:** S1-306: calcular `sum_{d>=1}e_d = 2^14*N_all_positive - |D4|` em `p=97`, relacionando `N_all_positive` a `c4(Gamma_e)` ordenado.
* **Transferencia possivel:** Toda soma global que fecha enquanto uma estrutura alvo e vazia deve ser classificada como identidade de dominio antes de ser tratada como sinal aritmetico.

## Exploracao Proativa

* **Resultado obtido:** O agregado `sum_{d>=1}e_d` fechou por `-|D4|` nos primos sem tuplas all-positive.
* **3 perguntas que ninguem fez:**
  1. Em `p=97`, o termo `2^14*N_all_positive` quebra o fechamento ou tambem carrega fator `p-5`?
  2. `N_all_positive` e exatamente `24*c4(Gamma_e)` para a vizinhanca da aresta fixa?
  3. A divisibilidade de `2^14*N_all_positive - |D4|` por `p-5` reduz a uma divisibilidade ja conhecida de `c4(Gamma_e)`?
* **Conexao inesperada mais promissora:** Usar o primeiro caso `c4(Gamma_e)>0` como separador entre identidade vazia e fenomeno real.
* **Por que pode ser real:** Enquanto `N_all_positive=0`, tudo fecha por fator de dominio; quando `N_all_positive>0`, a pergunta deixa de ser tautologica.
* **Teste minimo para verificar:** Usar a tabela `c4(Gamma_e)` em `p=97` para calcular o produto global sem reenumerar `D4`.
* **Custo estimado:** baixo.

---

## [02 Aug 2026] - Produto global falha na primeira escala com c4 nao zero

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local.
* **Hipotese:** Se a soma positiva total fosse um agregado estavel, entao `2^14*N_all_positive-|D4|` deveria continuar divisivel por `p-5` no primeiro caso com `c4(Gamma_e)>0`.
* **Predicao:** Em `p=97`, usando `c4(Gamma_e)=70` da tabela bruta ja auditada, `N_all_positive=24*c4=1680`; calcular o residuo de `2^14*N_all_positive-|D4|` modulo `92`.
* **Implementacao/Teste:** Criado e executado `validacoes/produto_global_primeiro_c4_nao_zero.py`; criado `teorias/produto_global_primeiro_c4_nao_zero_v1.md`; resultados salvos em `resultados/produto_global_primeiro_c4_nao_zero.txt` e `resultados/produto_global_primeiro_c4_nao_zero.csv`.
* **Arquivos:** `teorias/produto_global_primeiro_c4_nao_zero_v1.md`; `validacoes/produto_global_primeiro_c4_nao_zero.py`; `resultados/produto_global_primeiro_c4_nao_zero.txt`; `resultados/produto_global_primeiro_c4_nao_zero.csv`; `STATUS_GLOBAL_POS_512.md`; `SCHEDULER_PESQUISA.md`; `LOG.md`.
* **Resultado:** `PASSOU` como teste de pivot. Em `p=97`, `domain_res=0`, mas `all_positive_term_res=8` e `product_res=8 mod 92`. O produto global falha quando `c4(Gamma_e)>0`.
* **Status:** S1-306 concluida; S1-307 aberta para consolidar o pivot e definir novo criterio estrutural.
* **Motivo:** O fechamento da soma positiva total em `61,73,89` era consequencia de `c4=0`; quando aparece massa all-positive, o residuo deixa de zerar.
* **Anomalia Detectada:** `N_all_positive=1680` em `p=97` introduz exatamente o residuo `8 mod 92`; isso separa claramente faixa vazia de faixa nao vazia.
* **Red Team:** A etapa usa `c4=70` da tabela bruta ja auditada e a relacao ordenada `N_all_positive=24*c4`; nao reenumera `D4`. A conclusao e suficiente para pivotar a rota, nao para provar formula nova.
* **Limitacao:** Testa apenas o primeiro caso nao vazio; nao classifica todos os `p>=97`.
* **Deve repetir?** Nao para sustentar a rota atual: um contraexemplo basta para abandonar a hipotese de fechamento universal do produto global.
* **Proximo passo:** Consolidar pivot: `e7+e8` falha em `61/73/89`; produto global so fecha por `c4=0` e falha em `97`; proximo criterio deve sobreviver a `p=97`.
* **Transferencia possivel:** Em qualquer futura soma agregada, testar imediatamente a primeira escala nao vazia antes de procurar prova.

## Exploracao Proativa

* **Resultado obtido:** O produto global falhou no primeiro caso `c4(Gamma_e)>0`.
* **3 perguntas que ninguem fez:**
  1. Existe um agregado corrigido `sum_{d>=1}e_d - 2^14*24*c4(Gamma_e)` que so remove a massa all-positive e volta ao fator de dominio?
  2. Esse agregado corrigido e apenas `-|D4|`, portanto tautologico demais para ser util?
  3. O proximo sinal real deve ser procurado nos residuos depois de subtrair explicitamente estruturas vazias/all-positive?
* **Conexao inesperada mais promissora:** Usar subtracoes de estruturas triviais como pre-processamento antes de procurar residuos aritmeticos.
* **Por que pode ser real:** A falha em `p=97` isola exatamente a contribuicao de `c4(Gamma_e)`, nao um ruído difuso.
* **Teste minimo para verificar:** Consolidar uma nota de pivot e definir quais quantidades passam por `p=97` sem serem tautologicas.
* **Custo estimado:** baixo.

---

## [02 Aug 2026] - Pivot consolidado apos falha de e7+e8 e produto global

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 operacional/pivot.
* **Hipotese:** Se `e7+e8` falha nos holdouts maiores e `sum_{d>=1}e_d` falha no primeiro caso `c4(Gamma_e)>0`, entao a rota atual deve ser encerrada antes de preparar novos agregados como `X_k` ou `W_3`.
* **Predicao:** A consolidacao deve separar explicitamente tres fatos: `e7+e8` e refutado, `sum_{d>=1}e_d` era tautologico quando `c4=0`, e qualquer candidato futuro precisa sobreviver ao gate `p=61,73,89,97`.
* **Implementacao/Teste:** Criada a nota `teorias/pivot_e7_produto_global_pos_p97_v1.md`; `SCHEDULER_PESQUISA.md` e `STATUS_GLOBAL_POS_512.md` foram atualizados para marcar S1-307 como concluida e abrir S1-308.
* **Arquivos:** `teorias/pivot_e7_produto_global_pos_p97_v1.md`; `SCHEDULER_PESQUISA.md`; `STATUS_GLOBAL_POS_512.md`; `LOG.md`.
* **Resultado:** `PASSOU` como decisao de pesquisa. A rota `e7+e8` permanece refutada por `p=61,73,89`; a rota do produto global/soma positiva total fica classificada como identidade de dominio em `c4=0` e falsa em `p=97`.
* **Status:** S1-307 concluida; S1-308 pronta para auditar somente agregados corrigidos por partes triviais.
* **Motivo:** A evidencia atual mostra que os fechamentos anteriores nao sustentam uma formula modular nova. O proximo passo precisa remover explicitamente as contribuicoes triviais `|D4|` e massa all-positive antes de procurar residuo aritmetico.
* **Anomalia Detectada:** O mesmo agregado que fecha em `61,73,89` quebra em `p=97` exatamente quando aparece `c4(Gamma_e)>0`; isso indica dependencia estrutural de vazio/all-positive, nao estabilidade modular.
* **Red Team:** Um contraexemplo em `p=97` basta para matar o fechamento universal do produto global. As validacoes independentes anteriores tambem confirmam que a falha de `e7+e8` nao vem de erro de CSV/orbita em `p=61`.
* **Limitacao:** A decisao nao produz formula substituta; ela apenas evita promover rotas refutadas ou tautologicas.
* **Deve repetir?** Nao para `e7+e8` nem para `sum_{d>=1}e_d` como formulacoes universais. Sim para aplicar o gate `61/73/89/97` a qualquer candidato corrigido.
* **Proximo passo:** S1-308: testar agregados que subtraem explicitamente `|D4|` e massa all-positive; se o resto for identicamente zero, registrar como pivot, nao como descoberta.
* **Transferencia possivel:** Em futuras frentes de cliques, testar primeiro as faixas onde a estrutura alvo deixa de ser vazia; fechamentos em regime vazio devem ser tratados como possiveis identidades de dominio.

## Exploracao Proativa

* **Resultado obtido:** O pivot bloqueia duas rotas que pareciam promissoras, mas que nao sobrevivem ao gate de holdouts.
* **3 perguntas que ninguem fez:**
  1. Existe um agregado minimo que permanece depois de projetar fora simultaneamente a parte de dominio `|D4|` e a parte all-positive?
  2. A massa all-positive `24*c4(Gamma_e)` e o unico termo de borda, ou existem outros estratos raros que aparecem depois de `p=97`?
  3. A decomposicao correta pode ser formulada como inclusao-exclusao sobre estratos de sinal, em vez de graus elementares isolados?
* **Conexao inesperada mais promissora:** Tratar a busca por formula como problema de remocao de componentes triviais antes de medir congruencia.
* **Por que pode ser real:** O contraexemplo `p=97` isolou uma contribuicao especifica, nao uma divergencia difusa.
* **Teste minimo para verificar:** Rodar S1-308 com candidatos corrigidos e exigir sobrevivencia simultanea em `61,73,89,97`.
* **Custo estimado:** baixo.

---

## [02 Aug 2026] - Agregados corrigidos por partes triviais nao deixam residuo novo

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 operacional/pivot.
* **Hipotese:** Se houver sinal modular depois da falha do produto global, entao remover explicitamente `|D4|` e massa all-positive deve deixar algum residuo nao trivial no gate `p=61,73,89,97`.
* **Predicao:** `sum_positive+|D4|` deve falhar se a massa all-positive for o termo responsavel por `p=97`; `sum_positive+|D4|-2^14*N_all_positive` deve ser rejeitado se zerar por identidade; `sum_positive-2^14*N_all_positive` deve ser rejeitado se restar apenas `-|D4|`.
* **Implementacao/Teste:** Criado e executado `validacoes/auditoria_agregados_corrigidos_triviais.py`; criada a nota `teorias/auditoria_agregados_corrigidos_triviais_v1.md`; resultado salvo em `resultados/auditoria_agregados_corrigidos_triviais.txt`.
* **Arquivos:** `teorias/auditoria_agregados_corrigidos_triviais_v1.md`; `validacoes/auditoria_agregados_corrigidos_triviais.py`; `resultados/auditoria_agregados_corrigidos_triviais.txt`; `SCHEDULER_PESQUISA.md`; `STATUS_GLOBAL_POS_512.md`; `LOG.md`.
* **Resultado:** `PIVOT`. No gate, `sum_positive+|D4|` tem residuos `0,0,0,8` e falha em `p=97`; `sum_positive+|D4|-2^14*N_all_positive` zera como identidade ponto a ponto; `sum_positive-2^14*N_all_positive` fecha por reduzir a `-|D4|`.
* **Status:** S1-308 marcada como `PIVOT`; S1-309 aberta para mapear estratos/graus nao globais.
* **Motivo:** As correcoes globais obvias nao produzem residuo aritmetico novo. Elas sao refutadas por `p=97` ou colapsam para identidade de dominio.
* **Anomalia Detectada:** O unico residuo nao zero dos candidatos globais e o mesmo `8 mod 92` da massa all-positive em `p=97`; nao aparece novo padrao residual.
* **Red Team:** O teste foi desenhado para matar a hipotese se a correcao fosse tautologica. Esse criterio foi atingido para dois candidatos e o terceiro foi refutado no gate.
* **Limitacao:** A auditoria cobre apenas agregados globais derivados de `sum_positive`; nao exclui estratos por grau ou combinacoes nao globais.
* **Deve repetir?** Nao para essas tres correcoes globais. Sim para candidatos novos, desde que declarem antes a parte trivial removida.
* **Proximo passo:** S1-309: construir candidatos por estrato/grau que nao sejam combinacoes de `|D4|` e massa all-positive, mantendo `X_k/W_3` bloqueados.
* **Transferencia possivel:** Em qualquer futura normalizacao, verificar se ela apenas subtrai uma identidade conhecida antes de interpretar fechamento modular.

## Exploracao Proativa

* **Resultado obtido:** As normalizacoes globais obvias foram classificadas como refutadas ou tautologicas.
* **3 perguntas que ninguem fez:**
  1. Quais graus individuais carregam a primeira contribuicao all-positive quando `c4(Gamma_e)>0`?
  2. Existem estratos de sinais com residuo estavel depois de excluir simultaneamente `negs=0` e o fator de dominio?
  3. A decomposicao por suporte de zeros/negativos cria um complexo de inclusao-exclusao cujo Euler caracteristico explica os fechamentos triviais?
* **Conexao inesperada mais promissora:** Procurar a estrutura no residuo por estrato, nao na soma global.
* **Por que pode ser real:** O teste isolou a massa all-positive como termo de borda; estratos intermediarios ainda nao foram auditados contra `p=97`.
* **Teste minimo para verificar:** Listar candidatos por grau/estrato com residuos em `61,73,89,97` e classificar cada um por dependencia de `|D4|`/`c4`.
* **Custo estimado:** medio.

---

## [02 Aug 2026] - Mapa inicial de estratos nao globais falha antes do gate completo

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R1/R2 operacional.
* **Hipotese:** Se houver candidato residual nao global, algum agrupamento simples por estratos `(zeros,negs)` de `e7+e8` pode sobreviver em `p=61,73,89` e depois ser testado em `p=97`.
* **Predicao:** Agrupamentos por estrato individual, paridade, metade, complemento `n <-> 15-n` ou faixa central devem produzir pelo menos um fechamento preliminar em `61/73/89` para justificar promocao a candidato.
* **Implementacao/Teste:** Criado e executado `validacoes/mapa_estratos_nao_globais_s1_309.py`; criada a nota `teorias/mapa_estratos_nao_globais_s1_309_v1.md`; resultados salvos em `resultados/mapa_estratos_nao_globais_s1_309.txt` e `resultados/mapa_estratos_nao_globais_s1_309.csv`.
* **Arquivos:** `teorias/mapa_estratos_nao_globais_s1_309_v1.md`; `validacoes/mapa_estratos_nao_globais_s1_309.py`; `resultados/mapa_estratos_nao_globais_s1_309.txt`; `resultados/mapa_estratos_nao_globais_s1_309.csv`; `SCHEDULER_PESQUISA.md`; `STATUS_GLOBAL_POS_512.md`; `LOG.md`.
* **Resultado:** `BLOQUEADO_P97_GRANULAR` com evidência negativa local: cinco agrupamentos testados, `27` linhas de resumo, `0` fechamentos em `61/73/89`, `27` falhas. Alem disso, `p=97` ainda nao tem decomposicao por estratos.
* **Status:** S1-309 marcada como `BLOCKED`; S1-310 aberta para gerar a tabela granular de `p=97`.
* **Motivo:** Nao existe candidato simples que sobreviva nem aos tres primos granulares atuais. Mesmo se surgisse candidato mais fino, o gate exige `p=97` granular.
* **Anomalia Detectada:** Nenhum agrupamento complementar simples reproduz o fechamento observado nos seis primos pequenos; isso reforca que `e7+e8` era falso positivo de escala e agrupamento, nao simetria robusta.
* **Red Team:** O teste evita selecionar candidato por conveniencia: todos os agrupamentos predefinidos falharam antes de qualquer ajuste.
* **Limitacao:** A auditoria usa apenas `e7+e8` por padroes e nao inclui caudas `8..14` nem graus individuais em `p=97`.
* **Deve repetir?** Sim, depois de gerar `p=97` granular e se forem propostos agrupamentos nao ajustados aos dados.
* **Proximo passo:** S1-310: construir tabela granular `p=97` com sanity `D4` e contribuicoes `e7/e8/e7+e8`.
* **Transferencia possivel:** Antes de buscar qualquer formula por estrato, exigir uma tabela completa no primeiro caso nao vazio evita repetir o erro do produto global.

## Exploracao Proativa

* **Resultado obtido:** Estratos simples falharam em `61/73/89` e o gate completo ainda carece de `p=97` granular.
* **3 perguntas que ninguem fez:**
  1. O primeiro estrato all-positive em `p=97` altera apenas graus altos ou tambem contamina `e7/e8`?
  2. A falha de todos os agrupamentos simples indica que o proximo candidato deve depender de orbitas, nao apenas de `negs`?
  3. A tabela `p=97` pode revelar um estrato raro que nao existe em `61/73/89`, funcionando como teste de morte para toda rota por sinais?
* **Conexao inesperada mais promissora:** Usar `p=97` como detector de nascimento de estratos, nao apenas como contraexemplo numérico.
* **Por que pode ser real:** A massa all-positive aparece primeiro em `p=97`; a distribuicao fina nesse ponto deve separar borda de fenomeno.
* **Teste minimo para verificar:** Enumerar `p=97` por `(zeros,negs)` com coeficientes `e7/e8`.
* **Custo estimado:** medio/alto.

---

## [02 Aug 2026] - Tabela granular p97 e fechamento negativo dos estratos simples

* **Frente:** Sato-Tate Vertical & Espectro de Cliques
* **Nivel de rigor:** R2 computacional local para a tabela `p=97`; R1/R2 negativo para agrupamentos simples por `negs`.
* **Hipotese:** Se a rota por estratos simples for real, entao a tabela granular `p=97` deve completar o gate e algum agrupamento por `(zeros,negs)` deve fechar em `p=61,73,89,97`.
* **Predicao:** A enumeracao `p=97` deve satisfazer `D4=(p-2)(p-3)(p-4)(p-5)` e reproduzir o residuo global `8 mod 92`; depois, o mapa de estratos deve encontrar ou refutar candidatos simples.
* **Implementacao/Teste:** Criado `validacoes/granular_p97_estratos_sinais.cpp`, compilado para `validacoes/granular_p97_estratos_sinais.exe` e executado; criada `teorias/granular_p97_estratos_sinais_v1.md`; `validacoes/mapa_estratos_nao_globais_s1_309.py` foi atualizado para incluir `p=97` e reexecutado.
* **Arquivos:** `teorias/granular_p97_estratos_sinais_v1.md`; `validacoes/granular_p97_estratos_sinais.cpp`; `validacoes/granular_p97_estratos_sinais.exe`; `resultados/granular_p97_estratos_sinais.txt`; `resultados/granular_p97_estratos_sinais.csv`; `validacoes/mapa_estratos_nao_globais_s1_309.py`; `resultados/mapa_estratos_nao_globais_s1_309.txt`; `resultados/mapa_estratos_nao_globais_s1_309.csv`; `teorias/mapa_estratos_nao_globais_s1_309_v1.md`; `SCHEDULER_PESQUISA.md`; `STATUS_GLOBAL_POS_512.md`; `LOG.md`.
* **Resultado:** `PASSOU` para a tabela `p=97`: `d4_ok=True`, `pattern_count=15`, `N_all_positive=1680`, `grau7_res=68`, `grau8_res=48`, `e7+e8_res=24`, `sum_positive_res=8`, `produto_formula_res=8`. Reexecucao do mapa: `PASSOU_NEGATIVO`, com `29/29` agrupamentos simples falhando no gate completo.
* **Status:** S1-310 concluida; S1-309 promovida de bloqueio para resultado negativo; S1-311 aberta para graus/caudas.
* **Motivo:** O primeiro caso nao vazio confirma a massa all-positive, mas nao salva `e7+e8` nem qualquer agrupamento simples por `negs`.
* **Anomalia Detectada:** O estrato novo `negs=0` aparece em `p=97` com `count=1680` e `e7+e8_res=64 mod 92`; ele nao existe em `61/73/89` e funciona como teste de morte para a rota por sinais simples.
* **Red Team:** O resultado evita ajuste posterior: os agrupamentos foram predefinidos antes de `p=97` granular entrar no mapa. Todos falharam no gate completo.
* **Limitacao:** Ainda nao foram testadas caudas `8..14` no gate completo nem orbitas; a tabela `p=97` atual contem `e7/e8/e7+e8`, nao todos os graus por estrato.
* **Deve repetir?** Nao para agrupamentos simples por `negs`. Sim para graus/caudas ou orbitas, com declaracao previa do candidato.
* **Proximo passo:** S1-311: testar graus individuais e caudas `8..14` em `p=61,73,89,97`; se falharem, pivotar para orbitas.
* **Transferencia possivel:** O primeiro caso nao vazio deve virar gate obrigatorio antes de qualquer normalizacao por sinais em outras frentes de cliques.

## Exploracao Proativa

* **Resultado obtido:** `p=97` granular matou a rota por contagem simples de negativos.
* **3 perguntas que ninguem fez:**
  1. A cauda `8..14` em `p=97` falha no mesmo residuo que `e7+e8` ou revela cancelamento parcial independente?
  2. O nascimento de `negs=0` sugere que a decomposicao correta deve separar all-positive antes de agrupar por grau?
  3. As orbitas que geram `negs=0` em `p=97` sao geometricamente identificaveis como os `24*c4(Gamma_e)` ordenados?
* **Conexao inesperada mais promissora:** Relacionar estrato `negs=0` diretamente as orbitas all-positive, antes de qualquer formula modular.
* **Por que pode ser real:** `count=1680=24*70` bate exatamente a incidencia esperada de `c4(Gamma_e)`.
* **Teste minimo para verificar:** Mapear os representantes/orbitas do estrato `negs=0` em `p=97` e comparar com a tabela `c4(Gamma_e)`.
* **Custo estimado:** medio.
