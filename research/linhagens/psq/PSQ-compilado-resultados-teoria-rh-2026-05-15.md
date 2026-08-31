---
id: PSQ-compilado-resultados-teoria-rh-2026-05-15
tipo_documento: avaliacao.auditoria
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/pesquisas/teoria_rh/compilado_resultados_teoria_rh_2026-05-15.md`
> - **digest da origem:** `c13bf897bd0dacb0…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** corpo cita 8 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# C-040, C-041, C-042, C-043, C-044, C-045, ~~C-046~~ (RETRATADO R-03): Compilado dos Resultados da Teoria RH
> Documento base para os claims da Teoria RH (F-05).

## Autor

Guilherme Farias Lima

## Status

Compilado crítico de resultados, programas e auditorias.

## Nível de Rigor

R2/R3 por síntese documental. Este arquivo não introduz uma nova prova nem
executa novo experimento; ele organiza evidências já registradas em
`obsidian/brain/resultados/teoria_rh`.

## Escopo

Foram analisados 36 arquivos de `obsidian/brain/resultados/teoria_rh`:
relatórios `resultado_*.md`, manifestos de frentes, compêndios, auditorias,
estratégia de publicação e os programas/protótipos presentes diretamente na
pasta (`m2_hiperplanos.cpp`, `prova_snr_m2.cpp`,
`gpu_hiperplanos_shader.wgsl`, `prova_snr_m2.exe`).

Também foi lido `LOG_PESQUISA.md` de `obsidian/brain/pesquisas/teoria_rh`
para não repetir conclusões já corrigidas. `README.md` não foi modificado.

## Resultado Executivo

A pasta `resultados/teoria_rh` contém duas camadas de material:

1. **Camada de descoberta/manifesto:** documentos que formulam a narrativa
   forte da "fita binária", da rigidez CRT e de possíveis vias para RH.
2. **Camada de auditoria/revisão:** documentos que corrigem excessos e
   separam o que é evidência computacional, o que é hipótese e o que é
   publicável.

A conclusão tecnicamente mais defensável é:

> A frente RH produziu forte evidência computacional e um resultado
> publicável de uniformidade tensorial em módulos primoriais, mas os arquivos
> auditados deixam claro que isso **não constitui uma prova formal da
> Hipótese de Riemann**.

O resultado mais sólido para publicação é a família de **uniformidade
tensorial de somas de caracteres sobre módulos primoriais**, especialmente a
linha:

```txt
C_k = max_{chi != chi_0} |S(chi)|^2 / avg_{chi != chi_0} |S(chi)|^2
```

com dados até `k=11`, estabilidade em `N`, comparação contra bounds triviais
e explicação via distribuição aproximadamente exponencial de `|S(chi)|^2`.

## Descobertas Consolidadas

### 1. Uniformidade Tensorial de Somas de Caracteres

**Arquivos principais:**

- `resultado_somas_caracteres_ck.md`
- `resultado_ck_k11_estabilidade.md`
- `resultado_distribuicao_exponencial.md`
- `resultado_CLT_gaussianidade.md`
- `resultado_large_sieve_granville.md`
- `resultado_conexao_teoria.md`
- `resultado_4_caminhos_prova_Ck.md`

**Hipótese central:** para módulos primoriais `q = P_k#`, a energia das somas
de caracteres de Dirichlet não concentra em um único caractere como poderia em
módulos genéricos; a estrutura CRT força uma distribuição espalhada.

**Evidência:**

- Medição inicial: `C_k/k` ficou na faixa aproximada `0.98` a `1.49` para
  `k=3..6`.
- Extensão: `C_k` foi medido até `k=11`, com `C_11 = 21.5118` e
  `C_11/k = 1.956`.
- Estabilidade em `N`: para `N=10.000..500.000`, `C_k/k` flutua, mas não
  mostra crescimento sistemático com o tamanho da amostra.
- Modelo estatístico: `Re(S)` e `Im(S)` aparecem aproximadamente gaussianos
  sobre caracteres aleatórios; `|S(chi)|^2` aparece aproximadamente
  exponencial, levando por teoria de valores extremos a
  `C_k ~ log(phi(P_k#)) ~ k log k`.

**Classificação honesta:** R3 experimental e R2/R3 teórico. A formulação mais
segura após os arquivos recentes é **`C_k = O(k log k)` como hipótese
fortemente apoiada**, não `O(k)` como conclusão final. A afirmação `O(k)` ainda
exige prova adicional ou dados que derrubem o crescimento lento observado em
`C_k/k`.

**Valor publicável:** alto. A estratégia pós-auditoria identifica esse como o
resultado mais defensável e original.

### 2. Decomposição de Vaughan e Interferência Destrutiva

**Arquivos principais:**

- `resultado_vaughan_decomp.md`
- `resultado_caminho_hibrido.md`
- `resultado_cancelamento_full_dft.md`
- `resultado_interferencia_destrutiva.md`
- `resultado_prova_rho_negativo.md`

**Hipótese central:** a decomposição de Vaughan `Lambda = TypeI + TypeII`
explica por que `C_k` permanece pequeno: os termos não somam energia
construtivamente; há interferência destrutiva estrutural.

**Evidência:**

- A energia migra de Tipo II para Tipo I conforme `k` cresce.
- O programa de DFT completa mediu correlação espectral negativa entre Tipo I
  e Tipo II, estabilizando por volta de `rho ~ -0.64` para `k=7..9`.
- A tese inicial de `rho -> -1` foi suavizada pelos dados completos: a
  interferência é forte, mas não total.
- `resultado_prova_rho_negativo.md` registra uma identidade algébrica local:
  para a decomposição de Vaughan, `<f,g>` é dominado por `-||g||^2`, com
  correção pequena por potências de primos.

**Classificação honesta:** R3 experimental para o mecanismo de interferência;
R4 apenas para a identidade algébrica local `rho < 0`, não para uma prova de
RH nem para o bound global de `C_k`.

**Próximo passo:** transformar a identidade de `rho < 0` em desigualdade
quantitativa para `C_k`, incluindo bounds para Tipo I, Tipo II e o termo de
potências de primos.

### 3. Termômetro Espectral M2

**Arquivos principais:**

- `resultado_termometro_espectral.md`
- `status_desbloqueio.md`
- `m2_hiperplanos.cpp`
- `prova_snr_m2.cpp`

**Hipótese central:** o segundo momento do erro de von Mangoldt permite medir
um expoente efetivo `theta` compatível com a reta crítica.

**Evidência registrada no LOG:**

- M2 estendido por 5 décadas, de `10^6` a `10^11`.
- `M2(theta=0.5)` permaneceu estável em `[0.033, 0.048]`.
- `theta_eff global = 0.4961`, compatível com RH.
- Red Team com 20 seeds corrigiu falsa retratação baseada em 1 seed.

**Classificação honesta:** R3 como evidência computacional consistente com RH.
Não é prova formal. O próprio material pós-auditoria registra que M2 é uma
condição/assinatura compatível, não uma demonstração suficiente.

**Observação sobre programas da pasta:** `prova_snr_m2.cpp` usa
`N(X)=sqrt(X)` por construção. Portanto ele é uma ilustração do teorema de
amplificação, não uma validação independente de RH. `m2_hiperplanos.cpp`
formaliza a narrativa de hiperplanos, mas não substitui os experimentos reais
com `psi(x)`.

### 4. Elliott-Halberstam Restrita a Primoriais

**Arquivos principais:**

- `resultado_eh_restrita.md`
- `resultado_large_sieve_granville.md`
- `COMPILADO_GERAL_PROVAS_R3.md`
- `CONCLUSAO_E_PROXIMOS_PASSOS.md`

**Hipótese central:** primos em spokes primoriais exibem uniformidade além do
limite de Bombieri-Vinogradov para a família especial de módulos `P_k#`.

**Evidência:**

- A versão inicial em `resultado_eh_restrita.md` opera em escala `10^7` e
  classifica o resultado como R2.
- O LOG registra validação posterior até `10^11`, com erro de `P7#` caindo
  de `12.4%` para `1.37%` ao longo de três décadas.
- `resultado_large_sieve_granville.md` conecta a baixa concentração `C_k` a
  uma forma empírica forte de EH em primoriais.

**Classificação honesta:** R3 experimental para a família testada. Ainda é
uma conjectura/hipótese para forma assintótica geral.

### 5. Nicolas, Rosser-Schoenfeld e Frente A

**Arquivos principais:**

- `resultado_bound_nicolas.md`
- `manifesto_frente_a_nicolas.md`
- `RELATORIO_4_NOS_DESATADOS.md`
- `ESTRATEGIA_PUBLICACAO_REVISTA.md`

**Resultado computacional:** Nicolas foi verificado até cerca de `10^9`,
com `50.847.534` primos e zero violações. O menor ratio reportado foi
`1.0000030051` no primo `982.451.653`.

**Correção crítica:** o relatório dos 4 nós registra que o argumento do
"Escudo de Taylor" não fecha a prova. O erro de Mertens domina o déficit
`ln(x) - ln(theta(x))` a partir de escalas pequenas. Assim:

- a verificação computacional de Nicolas é forte evidência;
- o mecanismo geométrico anterior foi rebaixado;
- Nicolas deve ser tratado como equivalência/consequência ligada à RH, não
  como prova independente produzida pela geometria do crivo.

**Classificação honesta:** R3 experimental; a prova teórica da Frente A segue
aberta.

### 6. Frente B: CLT, Autocorrelação e Hardy-Littlewood

**Arquivos principais:**

- `manifesto_frente_b_clt.md`
- `AUDITORIA_VALIDACAO_FINAL.md`
- `RELATORIO_4_NOS_DESATADOS.md`
- `ESTRATEGIA_PUBLICACAO_REVISTA.md`

**Descoberta original:** havia autocorrelação positiva de longo alcance nos
gaps, em torno de `+0.5%`, contrastando com repulsão local.

**Correção de auditoria:** controles mostraram que lags não primoriais também
apresentam correlação comparável. O efeito não é exclusivamente "eco da roda";
é explicado de forma mais natural pela singular series de Hardy-Littlewood.

**Resultado preservado:**

- a correlação positiva é real;
- a interpretação causal primorial forte foi rebaixada;
- a via "CLT local implica RH" foi documentada como resultado negativo.

**Classificação honesta:** R3 para a medição; R3 para a correção com controle;
hipótese primorial forte refutada/rebaixada.

### 7. Frente C: Fórmula Explícita e Zeros de Odlyzko

**Arquivos principais:**

- `manifesto_frente_c_explicita.md`
- `RELATORIO_4_NOS_DESATADOS.md`
- `AUDITORIA_VALIDACAO_FINAL.md`

**Resultado computacional:** a fórmula explícita com 10.000 zeros reduz o
erro contra a fita/crivo em escalas até `10^8`.

**Dados importantes:**

- Em `10^7`, o erro normalizado com 10.000 zeros chega a cerca de `0.0004`.
- Em `10^8`, o erro normalizado sobe para cerca de `0.013`, mostrando que a
  convergência desacelera e requer mais zeros.
- O relatório estima que manter precisão semelhante em `10^8` exigiria em
  torno de `100.000` zeros, e em `10^9` até `1.000.000`.

**Classificação honesta:** R3 como consistência computacional da fórmula
explícita truncada; não é prova de RH, pois usa zeros conhecidos na reta
crítica.

### 8. De Bruijn-Newman, Termodinâmica, Topologia, Química e Circuito Quântico

**Arquivos principais:**

- `resultado_termodinamica.md`
- `resultado_topologia_pi_zeta2.md`
- `resultado_quimica_aritmetica.md`
- `resultado_circuito_quantico.md`
- `resultado_elevacao_fraccional.md`
- `COMPILADO_GERAL_PROVAS_R3.md`
- `COMPENDIO_MESTRE_FITA_BINARIA.md`

**Síntese:**

- A linha termodinâmica simula deformações/difusão na malha e observa
  violações CRT quando pseudo-primos são deslocados para posições proibidas.
- A linha `zeta(2)` mede convergência squarefree e extrai `pi` empiricamente
  em malhas grandes.
- A linha `zeta(3)/zeta(4)` interpreta sobreviventes pós-crivo como mudança
  de classe aritmética, com foco em semiprimos.
- A linha de circuito quântico interpreta a decomposição CRT como produto
  tensorial e mede entropia máxima.

**Classificação honesta:** essas frentes são úteis como analogias e
experimentos estruturais, mas várias conclusões nos compêndios estão escritas
em linguagem mais forte que a evidência permite. Devem ser reescritas como:
"modelos compatíveis com a rigidez CRT" ou "interpretações estruturais",
não como demonstrações de RH.

## Programas Encontrados ou Citados

### Programas presentes diretamente em `resultados/teoria_rh`

| Programa | Tipo | Função | Status |
|---|---|---|---|
| `m2_hiperplanos.cpp` | C++ | Calcula ratios de hiperplanos e apresenta ponte conceitual para M2 | Ilustração teórica, não validação independente |
| `prova_snr_m2.cpp` | C++ | Demonstra transição `theta=0.5` assumindo ruído `sqrt(X)` | Ilustração por construção |
| `prova_snr_m2.exe` | Binário | Executável associado a `prova_snr_m2.cpp` | Artefato compilado |
| `gpu_hiperplanos_shader.wgsl` | WGSL/WebGPU | Esboço de marcação paralela de hiperplanos via inverso modular | Protótipo conceitual, requer revisão antes de produção |

### Programas citados pelos relatórios

| Programa citado | Resultado associado |
|---|---|
| `somas_caracteres_ck.cpp` | Medição inicial de `C_k` para `k=3..6` |
| `ck_k11_v2.cpp` | Extensão de `C_k` até `k=11` com DFT tensorial/slicing |
| `ck_estabilidade_N.cpp` | Estabilidade de `C_k/k` contra variação de `N` |
| `distribuicao_Schi.cpp` | Momentos, histograma, `nu_eff` e EVT para `|S(chi)|^2` |
| `gaussianidade_CLT.cpp` | KS test, Berry-Esseen e gaussianidade sobre caracteres |
| `large_sieve_primorial.cpp` | Hierarquia de bounds e análise BV/EH |
| `vaughan_decomp.cpp` | Decomposição de Vaughan por Tipo I/II |
| `vaughan_hibrido.cpp` | Teste do caminho híbrido Vaughan + CRT |
| `cancelamento_full.cpp` | DFT completa para interferência Tipo I/II |
| `cancelamento_cruzado.cpp` | Correlação espectral por caractere |
| `prova_rho_negativo.cpp` | Verificação da identidade algébrica `rho < 0` |
| `frente_a_nicolas.cpp` / streaming | Verificação de Nicolas até `10^9` |
| `hardy_littlewood_controle.cpp` | Separação entre efeito primorial e singular series |
| `formula_explicita_1e8.cpp` | Fórmula explícita até `10^8` |
| `circuito_quantico_primorial.cpp` | Entropia/estrutura tensorial CRT |
| `termodinamica_debruijn.cpp` | Modelo termodinâmico/deformação na fita |
| `fases_elevacao_fraccional.cpp` | Transições de fase em elevação fracional |
| `quimica_aritmetica_zeta.cpp` | Classificação de sobreviventes em elevações `zeta(s)` |
| `topologia_pi_zeta2.cpp` | Densidade squarefree e interpretação geométrica de `pi` |

**Observação:** muitos desses programas não estão dentro da pasta
`resultados/teoria_rh`; eles são referenciados pelos relatórios e aparecem em
outras áreas como `pesquisas/teoria_rh/codigo`, `brain/codigo` ou
`ponte_mat_cs/codigo`.

## O Que Deve Ser Tratado Como Descoberta

1. **Uniformidade tensorial de caracteres em módulos primoriais**: descoberta
   forte e publicável, especialmente na forma `C_k = O(k log k)` apoiada por
   dados até `k=11`.
2. **Interferência destrutiva na decomposição de Vaughan**: mecanismo
   computacionalmente observado e parcialmente formalizado por identidade
   algébrica.
3. **Nicolas verificado até `10^9`**: resultado computacional importante, mas
   não prova independente.
4. **Correção da Frente B por Hardy-Littlewood**: avanço metodológico, pois
   remove uma explicação causal excessiva.
5. **Fórmula explícita truncada até `10^8`**: boa validação computacional, com
   limitação de zeros necessários em escalas maiores.
6. **M2 por várias décadas**: evidência robusta compatível com `theta=0.5`,
   desde que apresentada como evidência, não demonstração.

## O Que Deve Ser Rebaixado ou Reescrito

| Afirmação antiga | Problema | Formulação segura |
|---|---|---|
| "A fita prova a RH" | Computação e analogia não provam caso infinito | "A fita fornece evidência e modelos compatíveis com RH" |
| "O Escudo de Taylor prova Nicolas" | Errata: erro de Mertens domina | "Nicolas foi verificado; mecanismo teórico segue aberto" |
| "Ecos primoriais causam a macro-variância" | Controles mostram efeito genérico | "Hardy-Littlewood explica a maior parte da correlação" |
| "`C_k = O(k)` está fechado" | Dados até `k=11` favorecem `k log k` | "`C_k = O(k log k)` é a tese mais segura" |
| "Selberg/elevação prova ponto crítico" | Vários testes dependem de W0 ou assumem zeros na reta | "Duplicação/elevação são compatíveis e parcialmente verificadas" |
| "Topologia de pi refuta falsos zeros" | Densidade squarefree não controla zeros gerais | "A medição valida a geometria squarefree/CRT" |

## Red Team

**Hipótese avaliada:** os resultados de `resultados/teoria_rh` constituem uma
prova estrutural da RH.

**Possível contraexemplo:** uma verificação finita, mesmo em `10^9`,
`10^11` ou `10^14`, não cobre todos os inteiros nem todos os zeros.

**Risco de artefato:** médio. Parte dos arquivos usa linguagem de manifesto e
alguns programas presentes na pasta são demonstrações por construção, não
experimentos independentes.

**Risco de benchmark injusto:** baixo para os relatórios auditados; médio para
relatórios sem scripts diretamente presentes.

**Métrica mede avanço real?** Parcial. `C_k`, Nicolas, fórmula explícita e M2
medem objetos matemáticos concretos. Já as interpretações termodinâmicas,
quânticas e topológicas precisam ser tratadas como modelos.

**Explicação alternativa:** Hardy-Littlewood explica autocorrelação de pares;
zeros já conhecidos na reta explicam a boa convergência da fórmula explícita;
EVT explica `C_k ~ k log k` sem exigir `O(k)`.

**Conclusão:** não promover para "prova de RH". Promover como frente de
uniformidade tensorial e laboratório computacional da RH, com resultados
publicáveis separados.

## Pacote Publicável Recomendado

### Artigo 1: Uniformidade Tensorial

**Título provável:** `Tensorial Uniformity of Character Sums over Primorial Moduli`

**Conteúdo:**

- Definição de `C_k`.
- Dados `k=2..11`.
- Estabilidade contra `N`.
- Comparação com bounds triviais/Pólya-Vinogradov.
- Modelo exponencial/EVT.
- Decomposição de Vaughan e identidade `rho < 0`.

**Status:** melhor candidato a publicação.

### Artigo 2: Laboratório Computacional da RH

**Conteúdo:**

- Nicolas até `10^9`.
- Fórmula explícita até `10^8`.
- M2 e `theta_eff`.
- Resultado negativo CLT -> RH.
- Correções de Hardy-Littlewood.

**Status:** publicável como matemática experimental, desde que não anuncie
prova de RH.

### Nota Técnica: Autocorrelação e Hardy-Littlewood

**Conteúdo:**

- Correlação positiva de longo alcance.
- Controles primoriais vs não primoriais.
- Singular series como explicação.

**Status:** útil como nota curta e como errata metodológica.

## Próximos Testes

1. Reexecutar e empacotar `ck_k11_v2.cpp` e `ck_estabilidade_N.cpp` com
   saída padrão contendo entrada, parâmetros, esperado, obtido, status e
   ground truth aplicável.
2. Escalar `C_k` para `k=12` se a memória/tempo permitir, ou gerar bound
   por amostragem com erro estatístico explícito.
3. Formalizar a identidade `rho < 0` em desigualdade para `C_k`.
4. Reescrever os manifestos das Frentes A/B/C com as erratas dos 4 nós.
5. Separar "provas locais" de "evidência global compatível com RH".
6. Criar tabela única dos programas com caminho real, comando de compilação,
   versão e hash/resultado salvo.

## Transferência Para Outras Frentes

**Descoberta original:** uniformidade tensorial de caracteres em módulos
primoriais.

**Estrutura abstrata:** produto CRT cria grupo produto; a energia de Fourier
se distribui por dimensões quase independentes; extremos seguem EVT.

**Frentes candidatas:**

- `uniformidade_tensorial_vaughan`
- `ponte_mat_cs`
- `motor_binario`
- estudos de criptografia que usam classes CRT

**Teste mínimo em outra frente:** medir uma versão análoga de `C_k` para outro
objeto aritmético ponderado, com controle por módulo primo genérico.

**Critério de sucesso:** `C_k/(k log k)` permanece limitado e abaixo dos
bounds triviais por várias ordens de magnitude.

**Critério de fracasso:** o sinal desaparece quando se troca `Lambda` por
outro peso ou quando se usam controles de módulos não primoriais.

**Risco de falsa analogia:** alto se a frente não tiver decomposição CRT real
ou se o peso aritmético não gerar gaussianidade sobre caracteres.

## Conclusão

O compilado mostra que a frente RH amadureceu: deixou de ser apenas narrativa
de prova e passou a conter uma linha publicável clara, centrada em
uniformidade tensorial, além de um conjunto de verificações computacionais
úteis sobre equivalências e fenômenos associados à RH.

O avanço mais importante não é declarar a RH provada, mas isolar o que pode
ser defendido: `C_k` pequeno em módulos primoriais, mecanismo de cancelamento
via Vaughan/CRT, auditoria de Nicolas e Hardy-Littlewood, e limites concretos
da fórmula explícita truncada.
