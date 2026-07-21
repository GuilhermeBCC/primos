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

