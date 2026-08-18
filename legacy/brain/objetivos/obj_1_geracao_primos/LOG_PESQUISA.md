# LOG_PESQUISA — Objetivo 1: Geração de Primos

## 2026-05-15 — Pivot GPU por hiperplanos

**Frente:** Objetivo 1 / geração de primos / GPU WebGPU  
**Nível de rigor:** R1  
**Hipótese:** Se a marcação de compostos for expressa como projeção de
hiperplanos `t = -rW^-1 mod q` e executada em GPU, então pode haver ganho
contra os motores CPU e, eventualmente, contra `primesieve`, desde que o
pipeline mantenha bitmap e popcount na GPU.
**Predição:** A fórmula deve reproduzir `pi(10^6)` e `pi(10^7)` antes de
qualquer benchmark. O ganho de performance deve aparecer apenas em tempo
end-to-end, não em kernel isolado.
**Critério de Sucesso:** validar ground truth obrigatório; vencer o melhor
motor CPU local em `10^9`; depois comparar best-of-5 contra `primesieve` em
`10^10+`, incluindo limpeza, marcação, popcount e transferência.
**Critério de Fracasso:** abandonar atomics puros se `10^9` não vencer CPU
local ou se transferência/geração de `Strike[]` dominar o tempo.
**Implementação/Teste:** foram criados um plano de pesquisa, um kernel WGSL
R1 e um validador da fórmula de hiperplanos. O ambiente atual não possui
`gcc`, `clang` nem `node`; a validação executável foi feita em Python.
**Arquivos:**
- `analises/plano_gpu_hiperplanos_v1.md`
- `codigos/webgpu_hiperplanos/hiperplano_sieve_v1.wgsl`
- `codigos/webgpu_hiperplanos/NOTAS_IMPLEMENTACAO.md`
- `validacoes/validar_hiperplano_gpu_v1.py`
- `LOG_PESQUISA.md`
**Resultado:** O validador passou em 4 casos:
- `limit=10^6, W=30`: `pi=78498`, PASSOU, 290.386 strikes, 0.060s
- `limit=10^6, W=210`: `pi=78498`, PASSOU, 216.268 strikes, 0.051s
- `limit=10^7, W=30`: `pi=664579`, PASSOU, 3.337.972 strikes, 0.682s
- `limit=10^7, W=210`: `pi=664579`, PASSOU, 2.534.604 strikes, 0.572s
**Status:** 🔁 Promissor
**Motivo:** a matemática da rotação dos hiperplanos reproduziu valores
tabelados de `pi(x)`. A vantagem contra `primesieve` ainda depende de
desempenho real de memória/atomics em WebGPU.
**Deve repetir?** Sim, após implementar `clear_mask` e `popcount_reduce`.
**Próximo passo:** criar o harness WebGPU com três passes (`clear_mask`,
`hiperplano_sieve_v1`, `popcount_reduce`) e medir tempo end-to-end.
**Transferência possível:** usar `Q_dense` como versão operacional da
assinatura parcial de hiperplanos: primos pequenos viram padrão denso; primos
médios/grandes viram strikes paralelos.

---

## 2026-05-15 — Correção de rumo: vitória por limite assintótico

**Frente:** Objetivo 1 / geração de primos / limite assintótico  
**Nível de rigor:** R1  
**Hipótese:** vencer `primesieve` só conta como avanço científico se o trabalho
deixar de seguir `O(N log log N)`. A fórmula de hiperplanos, isoladamente,
é equivalente ao crivo com roda; ela precisa ser combinada com eliminação
única, roda dinâmica ou modelo Atkin-Bernstein para gerar ganho assintótico.
**Predição:** se o algoritmo ainda soma `N/p` sobre primos `p`, então o termo
`N log log N` reaparece e a frente não é assintoticamente nova.
**Critério de Sucesso:** medir `work(N)/(N log log N) -> 0` em 5 escalas,
mantendo corretude contra `pi(N)` tabelado e contabilizando custo de saída.
**Critério de Fracasso:** abandonar a hipótese se o melhor ajuste do trabalho
continuar sendo `N log log N`, ou se o "certificado único" exigir fatorar cada
número por tentativa.
**Implementação/Teste:** foi criado o documento teórico
`analises/plano_limite_assintotico_v1.md`. Nenhum novo benchmark foi executado.
**Arquivos:**
- `analises/plano_limite_assintotico_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** a frente GPU foi rebaixada para implementação possível, não
critério de vitória. O novo alvo é aproximar `O(N/log log N)` ou o limite de
saída `Ω(N/log N)`.
**Status:** 🔁 Promissor
**Motivo:** a correção evita uma vitória apenas por hardware e força a pesquisa
a enfrentar o limite assintótico real.
**Deve repetir?** Sim, com medidor independente de hardware.
**Próximo passo:** implementar `validar_work_assintotico_v1.py` comparando
hiperplanos fixos, certificado único e modelo Atkin-style.
**Transferência possível:** usar a linguagem de hiperplanos para reinterpretar
Atkin-Bernstein ou rodas dinâmicas, mas só se a soma `sum 1/p` desaparecer do
núcleo do algoritmo.

---

## 2026-05-15 — Mapa de possibilidades para reduzir interações

**Frente:** Objetivo 1 / geração de primos / desenho de hipóteses  
**Nível de rigor:** R0/R1  
**Hipótese/Objetivo:** enumerar onde, em essência, o projeto pode ganhar do
`primesieve` por redução real de interações, não por hardware.
**Implementação/Teste:** foi criado um mapa de sete possibilidades:
eliminação única por menor hiperplano, roda dinâmica, Atkin-Bernstein
primorial, assinatura parcial para pular blocos, saída comprimida, contagem
primeiro e inclusion-exclusion agrupada.
**Arquivos:**
- `analises/mapa_possibilidades_para_superar_primesieve_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** a prioridade recomendada ficou:
1. Atkin-Bernstein primorial;
2. menor hiperplano por composto;
3. roda dinâmica;
4. assinatura parcial para pular blocos.
**Status:** 🔁 Promissor
**Motivo:** o mapa transforma intuições em hipóteses com mecanismo de redução
de interações, risco e critério de morte.
**Deve repetir?** Sim, depois de medir work em `validar_possibilidades_assintoticas_v1.py`.
**Próximo passo:** implementar medidor independente de hardware para comparar
work de hiperplanos fixos, eliminação única ideal, Atkin-style toggles e
blocos puláveis.
**Transferência possível:** usar o mesmo mapa para decidir se uma ideia nova é
assintótica ou apenas otimização de constante.

---

## 2026-05-15 — Validador R1 de possibilidades assintóticas

**Frente:** Objetivo 1 / geração de primos / medição de interações  
**Nível de rigor:** R1  
**Hipótese:** antes de implementar um novo motor, medir work independente de
hardware para descobrir quais possibilidades realmente reduzem interações.
**Predição:** hiperplanos fixos devem continuar parecidos com o regime
`N log log N`; eliminação única ideal deve remover o fator `log log N`, mas
ainda não é algoritmo; assinatura parcial só serve se pular blocos em taxa
não desprezível.
**Critério de Sucesso:** o validador deve bater `pi(N)` tabelado e imprimir
ratios contra `N log log N` e `N/log log N`.
**Critério de Fracasso:** se o validador não bater ground truth, nenhuma
interpretação de work é válida.
**Implementação/Teste:** criado
`validacoes/validar_possibilidades_assintoticas_v1.py` e executado com
`W=210`, `Q_partial=223`, `block_t=256`, `N=10^5,10^6,10^7`.
**Arquivos:**
- `validacoes/validar_possibilidades_assintoticas_v1.py`
- `LOG_PESQUISA.md`
**Resultado:** passou no ground truth:
- `N=10^5`: `pi=9592`, hiperplanos fixos `17299` strikes,
  dono único ideal `13268`, assinatura parcial `0/2` blocos pulados.
- `N=10^6`: `pi=78498`, hiperplanos fixos `216272` strikes,
  dono único ideal `150076`, assinatura parcial `0/19` blocos pulados.
- `N=10^7`: `pi=664579`, hiperplanos fixos `2534659` strikes,
  dono único ideal `1621137`, assinatura parcial `0/187` blocos pulados.
**Status:** 🔁 Promissor, com uma rota enfraquecida
**Motivo:** o medidor confirma que há grande diferença entre o crivo por
strikes repetidos e o limite ideal de eliminar cada composto uma vez. A
assinatura parcial com `q<=223` não mostrou blocos totalmente puláveis nas
três escalas testadas, portanto não deve ser priorizada antes de nova
formulação.
**Deve repetir?** Sim, para `N=10^8` e com variação de `Q_partial` e
`block_t`, mas sem promover além de R1 até existir algoritmo real.
**Próximo passo:** transformar a rota "dono único ideal" em hipótese
algorítmica concreta: descobrir se o menor hiperplano/fator pode ser
determinado sem fatorar candidatos nem reintroduzir a soma `sum N/p`.
**Transferência possível:** usar o mesmo medidor para qualquer novo desenho de
crivo antes de otimizar código.

---

## 2026-05-15 — Menor hiperplano como crivo linear

**Frente:** Objetivo 1 / geração de primos / dono único  
**Nível de rigor:** R1  
**Hipótese:** se cada composto for atribuído ao menor hiperplano, então cada
composto deve ser marcado uma única vez. Em coordenadas de roda, esse dono
deve satisfazer `t == -r * W^-1 (mod q)`.
**Predição:** as marcas lineares devem ser exatamente `N - pi(N) - 1`; as
marcas coprimas a `W=210` devem coincidir com o modelo "dono único ideal";
as falhas de certificado de hiperplano devem ser zero.
**Critério de Sucesso:** passar no ground truth e zerar falhas de certificado
para `N=10^5,10^6,10^7`.
**Critério de Fracasso:** se qualquer composto tiver dono ambíguo, contagem
errada ou falha na congruência do hiperplano, a interpretação geométrica deve
ser corrigida antes de continuar.
**Implementação/Teste:** criados o documento de hipótese e o validador
`validar_menor_hiperplano_linear_v1.py`.
**Arquivos:**
- `analises/hipotese_menor_hiperplano_linear_v1.md`
- `validacoes/validar_menor_hiperplano_linear_v1.py`
- `LOG_PESQUISA.md`
**Resultado:** passou:
- `N=10^5`: `pi=9592`, marcas lineares `90407`, dono único em `W=210`
  `13268`, strikes fixos `17299`, falhas `0`.
- `N=10^6`: `pi=78498`, marcas lineares `921501`, dono único em `W=210`
  `150076`, strikes fixos `216272`, falhas `0`.
- `N=10^7`: `pi=664579`, marcas lineares `9335420`, dono único em `W=210`
  `1621137`, strikes fixos `2534659`, falhas `0`.
**Status:** 🔁 Promissor, mas com red team relevante
**Motivo:** a equivalência matemática está validada em R1, mas a implementação
densa é essencialmente o crivo linear de Euler. Isso não deve ser documentado
como algoritmo novo nem como vitória prática contra `primesieve`.
**Deve repetir?** Sim, mas apenas se a próxima tentativa for segmentada ou
primorial. Repetir a versão densa só aumenta escala, não muda a conclusão.
**Próximo passo:** tentar uma formulação segmentada que preserve dono único
sem vetor `lpf[1..N]`; se ela visitar todos os strikes e apenas ignorar
duplicatas, a rota deve pivotar para Atkin-Bernstein primorial.
**Transferência possível:** usar o certificado de menor hiperplano como
invariante de corretude para qualquer motor futuro, inclusive Atkin/CRT.

---

## 2026-05-15 — Red Team da segmentação ingênua com dono único

**Frente:** Objetivo 1 / geração de primos / red team de dono único  
**Nível de rigor:** R1  
**Hipótese:** marcar somente se o composto ainda não possui dono pode reduzir
escritas, mas não reduz interações se o algoritmo ainda visita todos os
múltiplos de todos os primos.
**Predição:** `unique_writes` deve ser `N - pi(N) - 1`, mas `visits` deve ser
igual ao número bruto de strikes de Eratóstenes.
**Critério de Sucesso:** o red team passa se confirmar corretude e acionar
`criterio_morte_naive_owner=SIM`.
**Critério de Fracasso:** se `visits` ficar menor que os strikes brutos, a
segmentação ingênua teria algum mecanismo oculto de redução e precisaria ser
reanalisada.
**Implementação/Teste:** criado e executado
`validacoes/validar_segmentado_owner_naive_v1.py`.
**Arquivos:**
- `validacoes/validar_segmentado_owner_naive_v1.py`
- `analises/hipotese_menor_hiperplano_linear_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou como red team:
- `N=10^5`: `visits=193078`, `raw=193078`, `unique_writes=90407`,
  duplicatas `102671`.
- `N=10^6`: `visits=2122048`, `raw=2122048`, `unique_writes=921501`,
  duplicatas `1200547`.
- `N=10^7`: `visits=22850051`, `raw=22850051`, `unique_writes=9335420`,
  duplicatas `13514631`.
**Status:** 🔀 Pivotar
**Motivo:** a técnica economiza writes, mas mantém o custo estrutural de
Eratóstenes. Não satisfaz a exigência de vitória por limite assintótico.
**Deve repetir?** Não nesta forma. Repetir só se houver regra que gere
diretamente pares `(p, i)` com `p=lpf(p*i)` sem visitar os pares duplicados.
**Próximo passo:** priorizar Atkin-Bernstein primorial ou uma geração de
números `p`-rough por classe CRT; não investir em `if-unset` segmentado.
**Transferência possível:** usar este teste como filtro para descartar
qualquer proposta que reduza apenas writes e não visitas.

---

## 2026-05-15 — Baseline Atkin e filtro primorial de resíduos

**Frente:** Objetivo 1 / geração de primos / Atkin-Bernstein primorial  
**Nível de rigor:** R1  
**Hipótese:** Atkin clássico remove a soma `sum N/p` e serve como baseline
correto; uma versão primorial só será promissora se reduzir pares `(x,y)` ou
classes CRT avaliadas, não apenas toggles.
**Predição:** o baseline Atkin deve bater `pi(N)`; a densidade de classes
CRT deve cair ao crescer o módulo, mas uma queda apenas constante não basta
para reivindicar ganho Atkin-Bernstein.
**Critério de Sucesso:** passar ground truth em `N=10^5,10^6,10^7` e medir
densidade relativa para `W=12,60,420,4620`.
**Critério de Fracasso:** se o baseline falhar em `pi(N)` ou se a filtragem
CRT não reduzir classes, a frente deve ser reavaliada antes de implementar
C++.
**Implementação/Teste:** criados e executados:
- `validacoes/validar_atkin_baseline_v1.py`
- `validacoes/validar_atkin_residuos_primorial_v1.py`
**Arquivos:**
- `analises/plano_atkin_bernstein_primorial_v1.md`
- `validacoes/validar_atkin_baseline_v1.py`
- `validacoes/validar_atkin_residuos_primorial_v1.py`
- `LOG_PESQUISA.md`
**Resultado:** baseline Atkin passou:
- `N=10^5`: `pi=9592`, `work_xy_plus_square=108896`,
  strikes brutos `193078`.
- `N=10^6`: `pi=78498`, `work_xy_plus_square=1090937`,
  strikes brutos `2122048`.
- `N=10^7`: `pi=664579`, `work_xy_plus_square=10909046`,
  strikes brutos `22850051`.

Filtro primorial de resíduos:
- `W=12`: densidade `0.314815`, relativa `1.000000`.
- `W=60`: densidade `0.254815`, relativa `0.809412`.
- `W=420`: densidade `0.236553`, relativa `0.751405`.
- `W=4620`: densidade `0.217327`, relativa `0.690334`.
**Status:** 🔁 Promissor fraco
**Motivo:** Atkin clássico é uma base correta e já troca o regime de strikes
por pares quadráticos. Porém o filtro primorial simples mostrou queda
moderada, parecendo ganho de constante. Ainda não há evidência de
`O(N/log log N)` operacional.
**Deve repetir?** Sim, com uma enumeração direta de classes sobreviventes em
vez de testar todos os pares e descartar.
**Próximo passo:** gerar tabelas compactas de classes sobreviventes por forma
e medir se é possível iterar somente essas classes no domínio real sem perder
a paridade dos toggles.
**Transferência possível:** o certificado de hiperplano pode ser usado na fase
de remoção por quadrados ou na organização CRT das classes, mas não deve ser
tratado como substituto da teoria de Atkin-Bernstein.

---

## 2026-05-15 — Enumeração direta de classes Atkin/CRT

**Frente:** Objetivo 1 / geração de primos / Atkin CRT  
**Nível de rigor:** R1  
**Hipótese:** iterar diretamente as classes `(x mod W, y mod W)` sobreviventes
das formas de Atkin reduz pares avaliados sem testar todo o domínio `(x,y)`.
**Predição:** a contagem `pi(N)` deve bater ground truth e
`generated_form_instances` deve ficar abaixo de `baseline_form_tests`.
**Critério de Sucesso:** passar em `N=10^5,10^6,10^7` para `W=60` e `W=420`.
**Critério de Fracasso:** se a contagem divergir, a filtragem CRT perdeu
paridade; se a razão de trabalho estabilizar em constante, ainda não há
evidência assintótica forte.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_crt_classes_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_crt_classes_v1.py`
- `analises/plano_atkin_bernstein_primorial_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou em todos os casos.
- `W=60, N=10^5`: `pi=9592`, generated `60502`,
  baseline form tests `102945`, work `65542`.
- `W=60, N=10^6`: `pi=78498`, generated `604889`,
  baseline form tests `1034032`, work `655826`.
- `W=60, N=10^7`: `pi=664579`, generated `6043784`,
  baseline form tests `10355487`, work `6554586`.
- `W=420, N=10^5`: `pi=9592`, generated `55321`,
  baseline form tests `102945`, work `58321`.
- `W=420, N=10^6`: `pi=78498`, generated `553389`,
  baseline form tests `1034032`, work `583918`.
- `W=420, N=10^7`: `pi=664579`, generated `5528663`,
  baseline form tests `10355487`, work `5835384`.
**Status:** 🔁 Promissor fraco
**Motivo:** a técnica é correta e reduz trabalho por constante relevante
(`W=420` fica perto de 53% dos testes de forma), mas a razão estabiliza. Isso
não sustenta ainda uma afirmação de ganho assintótico contra `primesieve`.
**Deve repetir?** Sim, mas agora medindo `W` crescente com custo de tabela e
sem permitir que `W^2` domine o domínio.
**Próximo passo:** pesquisar geração fatorada das classes sobreviventes, para
evitar construir ou percorrer tabela quadrática de resíduos. Se não houver
representação subquadrática, pivotar para implementação fiel de
Atkin-Bernstein ou considerar a frente como otimização de constante.
**Transferência possível:** a tabela CRT pode orientar rodas para formas
quadráticas e filtros de quadrados, mas não resolve sozinha a barreira
assintótica.

---

## 2026-05-15 — Transferência dos domínios primoriais amplos para Atkin/CRT

**Frente:** Objetivo 1 / geração de primos / Atkin CRT fatorado  
**Nível de rigor:** R1  
**Hipótese:** os resultados de `dominios_primoriais_amplos` sugerem que a
enumeração Atkin/CRT não deve abrir uma tabela global `W^2`. O caminho mais
promissor é usar domínio-base equilibrado, lupa local e restrições fatoradas.
**Predição:** as classes sobreviventes de Atkin devem poder ser contadas como
produto de restrições locais CRT. Para `W` pequeno, essa contagem deve
coincidir com brute force; para `W` grande, a densidade deve cair como produto
tipo Mertens.
**Critério de Sucesso:** coincidir com brute force em `W=12,60,420,4620` e
medir densidade para `W` maiores sem varrer `W^2`.
**Critério de Fracasso:** se a contagem fatorada divergir do brute force ou
se a densidade estabilizar em constante positiva, a rota não sustenta ganho
assintótico.
**Implementação/Teste:** criados e executados:
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `validacoes/validar_atkin_crt_fatorado_densidade_v1.py`
**Arquivos:**
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `validacoes/validar_atkin_crt_fatorado_densidade_v1.py`
- `LOG_PESQUISA.md`
**Resultado:** passou. A contagem fatorada coincidiu com brute force em:
- `W=12`: densidade relativa `1.000000`.
- `W=60`: densidade relativa `0.809412`.
- `W=420`: densidade relativa `0.751405`.
- `W=4620`: densidade relativa `0.690334`.

Para módulos maiores, sem brute force:
- `W=60060`: densidade relativa `0.588213`.
- `W=1021020`: densidade relativa `0.558573`.
- `W=19399380`: densidade relativa `0.546573`.
- `W=446185740`: densidade relativa `0.526220`.
- `W=12939386460`: densidade relativa `0.510958`.
- `W=401120980260`: densidade relativa `0.504571`.

Em `W=4620`, a contagem fatorada levou cerca de `0.000165s`; o brute force
`W^2` levou cerca de `8.736s`.
**Status:** 🔁 Promissor
**Motivo:** esta é a primeira validação da rota Atkin/CRT que mostra uma
queda de densidade compatível com produto local, sem construir tabela `W^2`.
Ainda não é algoritmo de geração, porque falta produzir toggles reais sem
materializar as classes.
**Deve repetir?** Sim, com um gerador incremental de toggles por restrições
locais.
**Próximo passo:** implementar protótipo de gerador filtrado que aplica
restrições locais sucessivas aos pares `(x,y)` em blocos, medindo se o número
de instâncias realmente acompanha a densidade fatorada.
**Transferência possível:** aplicar a mesma regra "base equilibrada + lupa
local + fatoração CRT" a filtros de quadrados e hiperplanos parciais.

---

## 2026-05-15 — Gerador incremental Atkin/CRT e versão adaptativa

**Frente:** Objetivo 1 / geração de primos / Atkin CRT fatorado  
**Nível de rigor:** R1  
**Hipótese:** depois da contagem fatorada, é possível gerar toggles reais por
restrições locais. Quando o próximo módulo ultrapassar `sqrt(N)`, a regra
correta deve trocar refinamento CRT por materialização local e filtros
diretos.
**Predição:** a contagem `pi(N)` deve bater ground truth; a versão adaptativa
deve reduzir `operations_checked` contra o incremental ingênuo; as instâncias
geradas devem cair ao aumentar `max_prime`.
**Critério de Sucesso:** passar ground truth em `10^5`, `10^6` e pelo menos
um teste em `10^7`; reduzir o custo oculto da transição `active_W*p>sqrt(N)`.
**Critério de Fracasso:** se a filtragem adaptativa perder paridade de Atkin
ou se `operations_checked` continuar explosivo sem redução, a rota deve
pivotar para outro gerador.
**Implementação/Teste:** criados e executados:
- `validacoes/validar_atkin_crt_incremental_gerador_v1.py`
- `validacoes/validar_atkin_crt_incremental_adaptativo_v1.py`
**Arquivos:**
- `validacoes/validar_atkin_crt_incremental_gerador_v1.py`
- `validacoes/validar_atkin_crt_incremental_adaptativo_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** todos os casos executados bateram ground truth.

Comparação crítica em `N=10^6, max_prime=13`:
- incremental ingênuo: `operations_checked=14567169`,
  `generated_form_instances=445543`.
- adaptativo: `operations_checked=1757787`,
  `generated_form_instances=445543`.

Escala `N=10^7` com adaptativo:
- `max_prime=7`: generated `5528663`, baseline tests `10355487`,
  operations `128072`, `pi=664579`.
- `max_prime=11`: generated `5223798`, baseline tests `10355487`,
  operations `11185398`, `pi=664579`.
- `max_prime=13`: generated `4451110`, baseline tests `10355487`,
  operations `16409196`, `pi=664579`.
**Status:** 🔁 Promissor, com gargalo identificado
**Motivo:** a geração real preserva corretude e reduz instâncias emitidas.
Mas, para filtros mais profundos, `operations_checked` ainda pode superar o
baseline. Portanto o avanço é estrutural, não ainda uma vitória operacional.
**Deve repetir?** Sim, mas a próxima versão deve evitar testar todos os pares
materializados nos filtros locais.
**Próximo passo:** implementar filtro por linha `x`: para cada primo local
`p`, calcular os poucos resíduos `y mod p` proibidos por `F(x,y)=0 mod p` e
aplicar máscara/skip, em vez de testar par a par.
**Transferência possível:** o mesmo filtro por linha pode ser usado para
hiperplanos parciais em roda e para remoção por quadrados.

---

## 2026-05-15 — Filtro Atkin/CRT por linha x

**Frente:** Objetivo 1 / geração de primos / Atkin CRT fatorado  
**Nível de rigor:** R1  
**Hipótese:** para cada primo local `p`, a restrição `F(x,y)=0 mod p` pode ser
aplicada por linha `x`, removendo apenas os resíduos `y mod p` proibidos, em
vez de testar todos os pares ativos `(x,y)`.
**Predição:** a contagem `pi(N)` deve permanecer correta e
`line_candidate_checks` deve ficar abaixo de `pairwise_filter_equivalent`.
**Critério de Sucesso:** passar ground truth em `10^5`, `10^6`, `10^7` e
obter razão `line_checks / pairwise < 1`.
**Critério de Fracasso:** se a linha perder paridade de Atkin ou se os checks
por linha não forem menores que o equivalente par-a-par, a hipótese não
reduz o gargalo.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_crt_filtro_linha_x_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_crt_filtro_linha_x_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou em todos os casos.
- `N=10^5, max_prime=13`: `pi=9592`,
  `line_candidate_checks=72640`, `pairwise=168100`,
  razão `0.432124`, generated `44532`.
- `N=10^6, max_prime=13`: `pi=78498`,
  `line_candidate_checks=555742`, `pairwise=1076326`,
  razão `0.516332`, generated `445543`.
- `N=10^7, max_prime=11`: `pi=664579`,
  `line_candidate_checks=1859191`, `pairwise=5528663`,
  razão `0.336282`, generated `5223798`.
- `N=10^7, max_prime=13`: `pi=664579`,
  `line_candidate_checks=5555953`, `pairwise=10752461`,
  razão `0.516715`, generated `4451110`.
**Status:** 🔁 Promissor
**Motivo:** o teste confirma a ideia estrutural: o filtro por linha reduz
checagens locais e preserva corretude. O tempo Python ainda não melhora
proporcionalmente porque a representação `dict[x] -> set(y)` é pesada.
**Deve repetir?** Sim, com representação por bitset/máscara de linha.
**Próximo passo:** trocar sets por bitsets compactos e máscaras
precomputadas por `(forma, p, x mod p)`, medindo operações `AND/popcount`
contra `line_candidate_checks`.
**Transferência possível:** o mesmo desenho por máscara pode ser usado para
filtrar hiperplanos e para quadrados proibidos por classe.

---

## 2026-05-15 — Bitsets por linha x para filtros Atkin/CRT

**Frente:** Objetivo 1 / geração de primos / Atkin CRT fatorado  
**Nível de rigor:** R1  
**Hipótese:** substituir `dict[x] -> set(y)` por `dict[x] -> bitset(y)` permite
aplicar filtros locais por máscaras, reduzindo o custo de filtragem a
operações por linha.
**Predição:** a contagem `pi(N)` deve permanecer correta e
`mask_row_ops / pairwise_filter_equivalent` deve ser muito menor que 1.
**Critério de Sucesso:** passar ground truth em `10^5`, `10^6`, `10^7` e
obter redução grande de operações locais.
**Critério de Fracasso:** se a máscara perder paridade de Atkin ou se o
número de operações de máscara não reduzir o filtro par-a-par, a representação
não resolve o gargalo.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_crt_bitset_linha_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_crt_bitset_linha_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou em todos os casos.
- `N=10^5, max_prime=13`: `pi=9592`, `mask_row_ops=2366`,
  `pairwise=168100`, razão `0.014075`, generated `44532`.
- `N=10^6, max_prime=13`: `pi=78498`, `mask_row_ops=4997`,
  `pairwise=1076326`, razão `0.004643`, generated `445543`.
- `N=10^7, max_prime=11`: `pi=664579`, `mask_row_ops=7904`,
  `pairwise=5528663`, razão `0.001430`, generated `5223798`.
- `N=10^7, max_prime=13`: `pi=664579`, `mask_row_ops=15807`,
  `pairwise=10752461`, razão `0.001470`, generated `4451110`.
**Status:** 🔁 Promissor
**Motivo:** o gargalo de filtros locais caiu de milhões de testes para
milhares de operações de máscara, preservando corretude. O gargalo restante
é materializar/enumerar os toggles vivos.
**Deve repetir?** Sim, com contagem por `popcount` sem enumerar cada `y`
individualmente.
**Próximo passo:** criar um validador que conte toggles por linha usando
`bit_count()` e só materialize quando necessário para aplicar a remoção por
quadrados. Isso separa geração/listagem de contagem/bitmap comprimido.
**Transferência possível:** a mesma arquitetura de bitsets por linha pode
servir para filtros de hiperplanos e para máscaras de quadrados.

---

## 2026-05-15 — Popcount de linha com máscara de fronteira

**Frente:** Objetivo 1 / geração de primos / Atkin CRT popcount  
**Nível de rigor:** R1  
**Hipótese:** é possível contar toggles Atkin/CRT por `popcount` das linhas,
sem emitir lista de primos. Para isso, é necessário aplicar uma máscara de
fronteira por forma, pois o popcount bruto inclui pares cujo `n` fica fora de
`[1,N]`.
**Predição:** após a máscara de fronteira,
`bounded_line_popcount == toggle_events_applied`; a contagem final deve bater
`pi(N)` usando popcount do bitmap de primalidade e `list_emitted=false`.
**Critério de Sucesso:** passar ground truth em `10^5`, `10^6`, `10^7` para
`max_prime=7,11,13` e manter igualdade entre popcount limitado e toggles
aplicados.
**Critério de Fracasso:** se o popcount limitado divergir dos toggles
aplicados ou se a contagem final divergir de `pi(N)`, a máscara de fronteira
está incorreta.
**Implementação/Teste:** criados e executados:
- `validacoes/validar_atkin_crt_popcount_linha_v1.py`
- `validacoes/validar_atkin_crt_popcount_bound_linha_v1.py`
**Arquivos:**
- `validacoes/validar_atkin_crt_popcount_linha_v1.py`
- `validacoes/validar_atkin_crt_popcount_bound_linha_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou. A primeira versão mostrou que o popcount bruto inclui
eventos fora da janela. A versão com fronteira corrigiu isso.

Casos principais:
- `N=10^5, max_prime=13`: `pi=9592`, raw `44532`, bounded `17926`,
  applied `17926`, final candidates `9586`, base primes `6`.
- `N=10^6, max_prime=13`: `pi=78498`, raw `445543`, bounded `179363`,
  applied `179363`, final candidates `78492`, base primes `6`.
- `N=10^7, max_prime=13`: `pi=664579`, raw `4451110`, bounded `1794348`,
  applied `1794348`, final candidates `664573`, base primes `6`.

Em `N=10^7, max_prime=13`, foram removidos `2656762` eventos fora da
fronteira `n<=N`.
**Status:** 🔁 Promissor
**Motivo:** agora o pipeline separa corretamente contagem de trabalho por
popcount, paridade no domínio `n` e contagem final por bitmap. Nenhuma lista
explícita de primos foi emitida.
**Deve repetir?** Sim, com bitmap de paridade em palavras/blocos e remoção de
quadrados por máscara.
**Próximo passo:** implementar bitmap final em blocos de palavras, aplicando
toggles e clear de quadrados sem converter para lista. Depois medir se o
tempo passa a ser dominado por número de palavras, não por número de pares.
**Transferência possível:** o mesmo esquema de popcount limitado por fronteira
pode ser usado em janelas segmentadas e em geração comprimida.

---

## 2026-05-15 — Bitmap final em palavras de 64 bits

**Frente:** Objetivo 1 / geração de primos / Atkin CRT bitmap  
**Nível de rigor:** R1  
**Hipótese:** depois dos filtros CRT e da máscara de fronteira, é possível
aplicar toggles e remoção por quadrados diretamente em um bitmap de palavras,
contando o resultado por `popcount`, sem emitir lista de primos.
**Predição:** `bounded_line_popcount == toggle_xor_ops`; a contagem final
`base_prime_count + final_bitmap_popcount` deve bater `pi(N)`.
**Critério de Sucesso:** passar ground truth em `10^5`, `10^6`, `10^7` para
`max_prime=7,11,13` usando `list_emitted=false`.
**Critério de Fracasso:** se o bitmap por palavras divergir do ground truth
ou se os toggles aplicados divergirem do popcount limitado, a representação
está incorreta.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_crt_bitmap_palavras_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_crt_bitmap_palavras_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou.
- `N=10^5, max_prime=13`: `pi=9592`, palavras `1563`,
  bounded/toggles `17926`, final bitmap `9586`, base primes `6`.
- `N=10^6, max_prime=13`: `pi=78498`, palavras `15626`,
  bounded/toggles `179363`, final bitmap `78492`, base primes `6`.
- `N=10^7, max_prime=13`: `pi=664579`, palavras `156251`,
  bounded/toggles `1794348`, final bitmap `664573`, base primes `6`.
**Status:** 🔁 Promissor
**Motivo:** o pipeline agora conta por bitmap de palavras e popcount final,
sem converter para lista de primos. Em `N=10^7`, os toggles tocaram
`156247` de `156251` palavras, mostrando que o próximo gargalo é segmentação
e localidade, não representação do bit.
**Deve repetir?** Sim, com bitmap segmentado em blocos de palavras.
**Próximo passo:** implementar versão segmentada: para cada bloco `[A,B]`,
aplicar apenas toggles cujo `n` cai no bloco, limpar quadrados locais e somar
popcount do bloco.
**Transferência possível:** o mesmo bitmap por palavras pode ser usado como
backend de geração comprimida ou listagem final sob demanda.

---

## 2026-05-15 — Bitmap segmentado por blocos de palavras

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** o bitmap final pode ser processado por blocos independentes de
palavras: aplicar toggles locais, limpar quadrados locais, somar `popcount` e
descartar o bloco, sem emitir lista de primos.
**Predição:** a soma dos popcounts dos blocos mais os primos da base deve
bater `pi(N)` para os tamanhos testados.
**Critério de Sucesso:** passar ground truth em `10^5`, `10^6`, `10^7` com
`max_prime=13` e `block_words=4096,16384`.
**Critério de Fracasso:** se qualquer tamanho de bloco divergir de `pi(N)`,
a segmentação perdeu toggles, limpou bits errados ou errou fronteiras.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_crt_bitmap_segmentado_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_crt_bitmap_segmentado_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou.
- `N=10^5, block_words=4096`: `pi=9592`, blocos `1`,
  max words `1563`, toggles `17926`, final bitmap `9586`, base `6`.
- `N=10^6, block_words=4096`: `pi=78498`, blocos `4`,
  max words `4096`, toggles `179363`, max toggles/bloco `47058`,
  final bitmap `78492`, base `6`.
- `N=10^7, block_words=4096`: `pi=664579`, blocos `39`,
  max words `4096`, toggles `1794348`, max toggles/bloco `47093`,
  final bitmap `664573`, base `6`.
- `N=10^7, block_words=16384`: `pi=664579`, blocos `10`,
  max words `16384`, toggles `1794348`, max toggles/bloco `188223`,
  final bitmap `664573`, base `6`.
**Status:** 🔁 Promissor
**Motivo:** a contagem segmentada preserva corretude e reduz o pico de memória
do bitmap para o tamanho do bloco. A lista explícita não foi emitida.
**Limitação:** a limpeza por quadrados usa todos os primos até `sqrt(N)` por
bloco, preservando independência mas aumentando `square_clear_visits`
(`910802` em `N=10^7`).
**Deve repetir?** Sim, com agenda de quadrados por bloco.
**Próximo passo:** precomputar `q^2` e primeiro múltiplo por bloco, evitando
divisões repetidas e medindo se a limpeza de quadrados deixa de dominar.
**Transferência possível:** a arquitetura de bloco pode ser usada para C++,
WebAssembly ou backend GPU, mas o critério de avanço continua sendo work
assintótico, não hardware.

---

## 2026-05-15 — Agenda de quadrados por bloco

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** manter uma agenda monotônica por `q^2`, com o próximo múltiplo
ativo em blocos crescentes, evita recalcular o primeiro múltiplo de cada
quadrado por divisão em todo bloco.
**Predição:** a contagem `pi(N)` deve permanecer correta; a estimativa de
divisões deve cair de `blocks * square_count` para `square_count`.
**Critério de Sucesso:** passar ground truth em `10^5`, `10^6`, `10^7` com
`max_prime=13`, medir `saved_divisions_vs_naive > 0` quando houver mais de um
bloco e manter `list_emitted=false`.
**Critério de Fracasso:** se a agenda perder múltiplos entre blocos, limpar
bits errados ou divergir de `pi(N)`, a hipótese falha.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_crt_agenda_quadrados_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_crt_agenda_quadrados_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou.
- `N=10^5, block_words=4096`: `pi=9592`, blocos `1`,
  `square_count=63`, `saved_divisions_vs_naive=0`,
  `square_clear_visits=9040`.
- `N=10^6, block_words=4096`: `pi=78498`, blocos `4`,
  `square_count=166`, `naive_divisions_estimate=664`,
  `division_initializations=166`, `saved_divisions_vs_naive=498`,
  `square_clear_visits=90937`.
- `N=10^7, block_words=4096`: `pi=664579`, blocos `39`,
  `square_count=444`, `naive_divisions_estimate=17316`,
  `division_initializations=444`, `saved_divisions_vs_naive=16872`,
  `square_clear_visits=910802`.
- `N=10^7, block_words=16384`: `pi=664579`, blocos `10`,
  `square_count=444`, `saved_divisions_vs_naive=3996`,
  `square_clear_visits=910802`.
**Status:** 🔁 Promissor
**Motivo:** a agenda preserva corretude e remove divisões repetidas por bloco.
O ganho medido é estrutural no custo de inicialização dos múltiplos, mas ainda
não reduz o número de múltiplos de quadrados visitados.
**Limitação:** `square_clear_visits` permaneceu em `910802` para `N=10^7`;
logo o gargalo seguinte não é divisão, é decidir quais múltiplos precisam ser
tocados.
**Deve repetir?** Sim, com filtro de bases quadradas e separação entre
quadrados densos e esparsos.
**Próximo passo:** reduzir `square_clear_visits` filtrando `q` cuja base não
sobrevive ao bitmap de primos menores, ou criando máscaras/progressões por
classe para quadrados pequenos.
**Transferência possível:** a agenda monotônica pode ser usada em qualquer
backend segmentado, inclusive C++/WASM/GPU, mas a frente continua buscando
redução de trabalho, não apenas otimização de hardware.

---

## 2026-05-15 — Quadrados filtrados por cobertura CRT

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** se um primo `p` já foi usado no filtro CRT local, então nenhum
candidato divisível por `p` deve chegar ao bitmap segmentado. Portanto,
múltiplos de `p^2` podem ser pulados na etapa de limpeza por quadrados.
**Predição:** a contagem `pi(N)` deve permanecer correta e
`square_clear_visits` deve cair, pois visitas a múltiplos de `5^2`, `7^2`,
`11^2` e `13^2` são redundantes quando `max_prime=13`.
**Critério de Sucesso:** passar ground truth em `10^5`, `10^6`, `10^7`,
reduzir `square_clear_visits` contra a agenda anterior e manter
`cleared_square_bits` igual nos casos comparáveis.
**Critério de Fracasso:** se pular quadrados cobertos pelo CRT alterar
`pi(N)` ou reduzir bits efetivamente limpos, a cobertura local não é segura.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_crt_quadrados_filtrados_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_crt_quadrados_filtrados_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou.
- `N=10^5, block_words=4096`: `pi=9592`,
  `baseline_square_visits_estimate=9040`,
  `filtered_square_visits=1583`, `saved_square_visits=7457`,
  razão salva `0.824889`.
- `N=10^6, block_words=4096`: `pi=78498`,
  `baseline_square_visits_estimate=90937`,
  `filtered_square_visits=16348`, `saved_square_visits=74589`,
  razão salva `0.820227`.
- `N=10^7, block_words=4096`: `pi=664579`,
  `baseline_square_visits_estimate=910802`,
  `filtered_square_visits=164906`, `saved_square_visits=745896`,
  razão salva `0.818944`, `cleared_square_bits=20819`.
- `N=10^7, block_words=16384`: `pi=664579`,
  `filtered_square_visits=164906`, `saved_square_visits=745896`,
  `cleared_square_bits=20819`.
**Status:** 🔁 Promissor
**Motivo:** a redução de visits é grande e preserva corretude. O teste
mostra que a maior parte do custo anterior vinha de quadrados de primos já
cobertos pelo filtro CRT local, especialmente `5^2` e `7^2`.
**Limitação:** este ganho depende de escolher `max_prime` no filtro CRT. Ele
reduz trabalho constante/prático para a base local usada, mas ainda não prova
melhora assintótica geral. Após a filtragem, o custo restante está concentrado
nos quadrados densos.
**Deve repetir?** Sim, variando `max_prime` e testando máscara periódica para
quadrados densos.
**Próximo passo:** para `q^2 <= block_bits`, trocar visita múltiplo-a-múltiplo
por máscaras periódicas por resíduo/classe do bloco; manter agenda direta
para quadrados esparsos.
**Transferência possível:** a mesma ideia vale para qualquer domínio
primorial: se uma classe local já exclui divisibilidade por `p`, a limpeza por
`p^2` é redundante nessa camada.

---

## 2026-05-15 — Quadrados densos por classes periódicas de co-fator

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** para um quadrado ativo `q^2` coprimo ao domínio CRT `W`, um
múltiplo `n=q^2*m` só pode sobreviver aos filtros locais se o co-fator `m`
estiver em classe reduzida módulo `W`. Assim, para quadrados densos
`q^2 <= block_bits`, podemos visitar apenas `gcd(m,W)=1`; quadrados esparsos
continuam com agenda direta.
**Predição:** `dense_square_visits` deve cair aproximadamente por fator
`phi(W)/W`, preservando `pi(N)` e `cleared_square_bits`.
**Critério de Sucesso:** passar ground truth em `10^5`, `10^6`, `10^7`,
reduzir `dense_square_visits` contra o clear filtrado anterior e manter
`list_emitted=false`.
**Critério de Fracasso:** se pular co-fatores fora das classes reduzidas
alterar `pi(N)` ou reduzir `cleared_square_bits`, a hipótese de cobertura por
classe está errada.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_crt_quadrados_densos_classes_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_crt_quadrados_densos_classes_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou.
- `N=10^5, block_words=4096`: `pi=9592`,
  `filtered_square_visits_baseline=1583`,
  `dense_class_visits=317`, `total_square_visits=317`,
  razão salva `0.799747`.
- `N=10^6, block_words=4096`: `pi=78498`,
  `filtered_square_visits_baseline=16348`,
  `dense_direct_visits_estimate=16239`,
  `dense_class_visits=3096`, `sparse_direct_visits=109`,
  `total_square_visits=3205`, razão salva `0.803952`.
- `N=10^7, block_words=4096`: `pi=664579`,
  `filtered_square_visits_baseline=164906`,
  `dense_direct_visits_estimate=162768`,
  `dense_class_visits=31262`, `sparse_direct_visits=2138`,
  `total_square_visits=33400`, `saved_total_visits=131506`,
  razão salva `0.797460`, `cleared_square_bits=20819`.
- `N=10^7, block_words=16384`: `pi=664579`,
  `total_square_visits=32196`, `saved_total_visits=132710`,
  razão salva `0.804762`, `cleared_square_bits=20819`.
**Status:** 🔁 Promissor
**Motivo:** a redução bate a predição de classe: com `W=60060`,
`phi(W)/W=0.191808`, então espera-se remover cerca de 80% das visitas densas.
A contagem permaneceu correta e os bits limpos permaneceram iguais.
**Limitação:** a validação ainda materializa a lista plana de `11520` resíduos
reduzidos de `W=60060`. Para crescer `W`, isso precisa virar roda de gaps
fatorada, não tabela proporcional ao primorial.
**Deve repetir?** Sim, com roda de gaps fatorada e variação de `max_prime`.
**Próximo passo:** substituir a lista plana de resíduos por uma roda de gaps
do domínio primorial, preservando os mesmos `total_square_visits` e reduzindo
memória/overhead de classe.
**Transferência possível:** qualquer etapa que percorra múltiplos `a*m` com
`gcd(a,W)=1` pode herdar o mesmo skip por classes reduzidas de `m`.

---

## 2026-05-16 — Roda fatorada para classes de co-fator

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** a lista plana de resíduos reduzidos módulo `W` pode ser
substituída por uma roda fatorada: uma roda semente pequena gera candidatos e
os fatores locais restantes filtram os candidatos, preservando exatamente a
condição `gcd(m,W)=1`.
**Predição:** a contagem `pi(N)` e `total_square_visits` devem coincidir com a
referência plana, enquanto `factorized_storage_units` deve ficar muito menor
que `flat_residue_storage_units`.
**Critério de Sucesso:** passar ground truth em `10^5`, `10^6`, `10^7`;
obter `visits_match_flat_reference=true`; reduzir armazenamento contra
`phi(W)`; manter `list_emitted=false`.
**Critério de Fracasso:** se a roda fatorada visitar conjunto diferente de
co-fatores, alterar `pi(N)` ou exigir armazenamento proporcional a `phi(W)`,
a hipótese falha.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_crt_quadrados_roda_fatorada_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_crt_quadrados_roda_fatorada_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou.
- `N=10^6, max_prime=13, block_words=4096`: `pi=78498`,
  `flat_residue_storage_units=11520`,
  `factorized_storage_units=19`,
  `total_square_visits=3205`,
  `expected_total_square_visits_from_flat=3205`,
  `visits_match_flat_reference=true`.
- `N=10^7, max_prime=13, block_words=4096`: `pi=664579`,
  `flat_residue_storage_units=11520`,
  `factorized_storage_units=19`,
  `memory_reduction_ratio=0.998351`,
  `dense_factorized_visits=31262`,
  `sparse_direct_visits=2138`,
  `total_square_visits=33400`,
  `expected_total_square_visits_from_flat=33400`,
  `cleared_square_bits=20819`.
- Controle extra `N=10^6, max_prime=17, block_words=4096`: `pi=78498`,
  `filter_W=1021020`,
  `flat_residue_storage_units=184320`,
  `factorized_storage_units=20`,
  `memory_reduction_ratio=0.999891`,
  `total_square_visits=2395`,
  `expected_total_square_visits_from_flat=2395`,
  `visits_match_flat_reference=true`.
**Status:** 🔁 Promissor
**Motivo:** a roda fatorada preserva o conjunto de co-fatores visitados e a
corretude, mas evita materializar a lista plana de resíduos reduzidos. O
controle com `max_prime=17` mostra que o armazenamento plano cresce para
`184320`, enquanto a representação fatorada segue com `20` unidades.
**Limitação:** a versão atual usa roda semente de `30` e checagens locais para
os fatores restantes. Isso reduz memória, mas ainda gera candidatos
intermediários rejeitados (`12181` em `N=10^7`, `max_prime=13`).
**Deve repetir?** Sim, com roda hierárquica de gaps.
**Próximo passo:** compor os fatores restantes em níveis de gaps
(`30 -> 210 -> 2310 -> 30030 -> ...`) para reduzir
`seed_candidate_checks` sem voltar à tabela plana proporcional a `phi(W)`.
**Transferência possível:** a mesma roda fatorada pode substituir qualquer
lista plana de classes reduzidas nas frentes de domínios primoriais amplos.

---

## 2026-05-16 — Roda hierárquica de gaps

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** compor a roda de co-fatores em níveis
`30 -> 210 -> 2310 -> 30030 -> ...` reduz candidatos intermediários rejeitados
sem exigir a roda completa proporcional a `phi(W)`.
**Predição:** rodas semente maiores devem reduzir `seed_candidate_checks` e
`rejected_by_local_filters`, mantendo `pi(N)` e
`visits_match_flat_reference=true`. O melhor ponto deve depender do orçamento
de armazenamento.
**Critério de Sucesso:** passar ground truth em `10^6` e `10^7`, manter
`total_square_visits` igual à referência plana e encontrar pelo menos um ponto
sub-plano com menos candidatos intermediários que a roda semente `30`.
**Critério de Fracasso:** se uma roda intermediária alterar o conjunto de
co-fatores visitados, divergir de `pi(N)` ou só melhorar usando a roda completa
plana, a hipótese falha.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_crt_roda_hierarquica_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_crt_roda_hierarquica_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou.
- `N=10^7, max_prime=13, block_words=4096`:
  - `seed_limit=5`: storage `19`, checks `43443`, rejected `12181`,
    visits `33400`.
  - `seed_limit=7`: storage `98`, checks `37231`, rejected `5969`,
    visits `33400`.
  - `seed_limit=11`: storage `961`, checks `33851`, rejected `2589`,
    visits `33400`.
  - `seed_limit=13`: storage `11520`, checks `31262`, rejected `0`,
    visits `33400`, `full_flat_equivalent=true`.
- Melhor ponto sub-plano para `max_prime=13`: `seed_limit=11`,
  `seed_wheel_modulus=2310`, `factorized_storage_units=961`,
  `seed_candidate_checks=33851`, `rejected_by_local_filters=2589`.
- Controle `N=10^6, max_prime=17`:
  - `seed_limit=13`: storage `11521`, checks `2480`, rejected `194`,
    visits `2395`, `full_flat_equivalent=false`.
  - `seed_limit=17`: storage `184320`, checks `2286`, rejected `0`,
    `full_flat_equivalent=true`.
**Status:** 🔁 Promissor
**Motivo:** a hierarquia preserva corretude e permite escolher um ponto de
compromisso entre memória e checagens intermediárias. Para `max_prime=13`, a
roda `2310` reduz rejeições de `12181` para `2589` sem usar a tabela plena.
Para `max_prime=17`, a roda `30030` ainda é sub-plana contra `184320`.
**Limitação:** o teste escolhe por métrica de operações, não por tempo real em
C++/cache. O orçamento ótimo da roda precisa ser medido no backend final.
**Deve repetir?** Sim, depois de atacar o gargalo de toggles.
**Próximo passo:** aplicar a mesma lógica de classe/fatoração aos toggles,
porque agora o clear de quadrados é pequeno frente a `total_toggle_ops`.
**Transferência possível:** a regra "maior roda semente que cabe no cache"
pode virar política geral para domínios primoriais amplos.

---

## 2026-05-16 — Toggles agregados por palavra de bitmap

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** os eventos de toggle podem ser acumulados por palavra de bitmap
dentro de cada bloco, aplicando um único XOR por palavra tocada, sem alterar a
paridade final.
**Predição:** `pi(N)` deve permanecer correto; `toggle_word_xor_ops` deve ser
muito menor que `toggle_events_generated`; `square_visits` deve continuar
batendo a referência da roda fatorada.
**Critério de Sucesso:** passar ground truth em `10^6` e `10^7`, reduzir
operações de escrita XOR no bitmap e manter `list_emitted=false`.
**Critério de Fracasso:** se a agregação por palavra perder colisões de
paridade ou alterar `pi(N)`, a hipótese falha.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_crt_toggles_por_palavra_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_crt_toggles_por_palavra_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou.
- `N=10^6, max_prime=13, block_words=4096`: `pi=78498`,
  `toggle_events_generated=179363`, `toggle_word_xor_ops=15605`,
  redução `0.912998`, `square_visits=3205`,
  `square_visits_match_reference=true`.
- `N=10^7, max_prime=13, block_words=4096`: `pi=664579`,
  `toggle_events_generated=1794348`, `toggle_word_xor_ops=155595`,
  redução `0.913286`, `zero_word_masks_after_parity=652`,
  `square_visits=33400`, `square_visits_match_reference=true`,
  `cleared_square_bits=20819`.
**Status:** 🔁 Promissor
**Motivo:** a aplicação no bitmap caiu cerca de 91,3% em operações de XOR por
palavra, preservando corretude e a etapa otimizada de quadrados.
**Limitação:** os eventos matemáticos `(x,y)` ainda são enumerados. Este passo
reduz escrita/aplicação no bitmap, não ainda o número de eventos gerados.
**Deve repetir?** Sim, com tentativa de reduzir `toggle_events_generated`.
**Próximo passo:** pré-computar ou compor máscaras por classe de `y^2`/word e
agrupar linhas `x` com mesmo padrão CRT para que o custo se aproxime de
palavras tocadas, não de pares `(x,y)`.
**Transferência possível:** qualquer backend segmentado com bitmap pode usar
acúmulo por palavra antes de aplicar XOR global.

---

## 2026-05-16 — Potencial de classes para reduzir toggles

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** se muitas linhas `x` compartilham a mesma assinatura
`(forma, x mod active_W, y_mask CRT)`, então templates de linha poderiam
reduzir `toggle_events_generated`.
**Predição:** a razão de reutilização de assinaturas linha-bloco deveria ser
alta para justificar cache por classe de `x`.
**Critério de Sucesso:** encontrar reutilização significativa de assinaturas
linha-bloco e grande fração de eventos em assinaturas repetidas.
**Critério de Fracasso:** se a reutilização linha-bloco for baixa, cache
simples por assinatura de linha não deve ser priorizado.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_crt_potencial_toggles_classes_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_crt_potencial_toggles_classes_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou como análise estrutural, mas enfraqueceu a hipótese.
- `N=10^6`: `row_signature_reuse_ratio=0.027622`,
  `row_block_reuse_ratio=0.000000`,
  `ratio_events_in_repeated_row_signatures=0.070226`.
- `N=10^7`: `row_signature_reuse_ratio=0.123497`,
  `row_block_reuse_ratio=0.006763`,
  `ratio_events_in_repeated_row_signatures=0.318114`.
**Status:** ⚠️ Inconclusivo / 🔀 Pivotar
**Motivo:** há alguma repetição por assinatura de linha em `10^7`, mas a
reutilização por linha-bloco é muito baixa. Um cache simples por classe de
`x` provavelmente não reduz o gargalo principal.
**Deve repetir?** Não no formato simples.
**Próximo passo:** testar compressão no domínio residual de `n`, não por
assinatura de linha.
**Transferência possível:** a métrica de reutilização pode ser reaplicada em
outras tentativas de cache por classe.

---

## 2026-05-16 — Intervalos de palavra para toggles

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** em vez de enumerar cada `(x,y)`, varrer intervalos de palavra de
`n` por linha poderia reduzir o trabalho para número de palavras tocadas.
**Predição:** `word_interval_checks` e `nonempty_word_intervals` deveriam ser
menores que `baseline_toggle_events`.
**Critério de Sucesso:** preservar `pi(N)` e obter
`word_interval_checks / baseline_toggle_events < 1`.
**Critério de Fracasso:** se os intervalos de palavra forem mais numerosos
que os eventos, a varredura ingênua por palavra deve ser abandonada.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_crt_toggles_intervalos_palavra_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_crt_toggles_intervalos_palavra_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou em corretude para `N=10^6` e `N=10^7`, mas falhou como
redução de trabalho.
- `N=10^6`: `pi=78498`,
  `baseline_toggle_events=179363`,
  `word_interval_checks=9275035`,
  `nonempty_word_intervals=178354`,
  `exact_y_visits_for_mask_build=179363`,
  `final_word_xor_ops=15605`,
  `interval_check_ratio=51.710972`,
  `nonempty_interval_ratio=0.994375`,
  `square_visits=3205`.
- `N=10^7`: `pi=664579`,
  `baseline_toggle_events=1794348`,
  `word_interval_checks=276816042`,
  `nonempty_word_intervals=1791131`,
  `exact_y_visits_for_mask_build=1794348`,
  `final_word_xor_ops=155595`,
  `interval_check_ratio=154.271101`,
  `nonempty_interval_ratio=0.998207`,
  `square_visits=33400`.
**Status:** ❌ Não funcionou / 🔀 Pivotar
**Motivo:** a varredura ingênua de palavras gerou `51.7x` mais checks que a
enumeração direta de eventos em `10^6` e `154.3x` em `10^7`. Além disso, os
intervalos não vazios ficaram quase 1:1 com os eventos.
**Deve repetir?** Não neste formato.
**Próximo passo:** atacar toggles no domínio residual de `n mod M`, medindo
paridade por classe antes de expandir para posições concretas do bloco.
**Transferência possível:** o resultado negativo evita repetir varredura
palavra-a-palavra em outras frentes.

---

## 2026-05-16 — Toggles por resíduo n mod M

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** paritizar eventos por classe `n mod M` pode revelar uma camada
residual útil antes de expandir para posições concretas do bloco.
**Predição:** módulos intermediários devem reduzir classes tocadas contra
`toggle_events_generated`; o controle `M=block_bits` deve preservar a paridade
exata dentro do bloco.
**Critério de Sucesso:** observar compressão em `M < block_bits`, medir a
perda posicional e confirmar que `M=block_bits` recupera a paridade exata do
bitmap antes de quadrados.
**Critério de Fracasso:** se classes residuais forem quase tão numerosas
quanto eventos em todos os módulos, o caminho residual deve ser abandonado.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_crt_toggles_residuo_n_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_crt_toggles_residuo_n_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou como análise estrutural.
- `N=10^6`: `toggle_events_generated=179363`.
  - `M=60060`: `touched_residue_classes=45494`,
    `odd_residue_classes_after_parity=22919`,
    `touched_ratio_over_events=0.253642`.
  - `M=262144`: `touched_residue_classes=126055`,
    `odd_residue_classes_after_parity=81065`,
    `exact_within_block=true`.
- `N=10^7`: `toggle_events_generated=1794348`.
  - `M=60060`: `touched_residue_classes=435331`,
    `odd_residue_classes_after_parity=220692`,
    `touched_ratio_over_events=0.242612`,
    `odd_ratio_over_events=0.122993`,
    `exact_within_block=false`.
  - `M=262144`: `touched_residue_classes=1172204`,
    `odd_residue_classes_after_parity=685392`,
    `touched_ratio_over_events=0.653276`,
    `odd_ratio_over_events=0.381973`,
    `exact_within_block=true`.
**Status:** 🔁 Promissor parcial
**Motivo:** `M=60060` mostra compressão residual relevante, mas perde posição.
`M=block_bits` recupera a paridade exata dentro do bloco e confirma o limite
observado: `1794348` eventos viram `685392` bits ímpares antes do clear de
quadrados.
**Limitação:** apenas `n mod M` não reconstrói o bitmap quando `M < block_bits`.
É necessário adicionar uma coordenada de offset/progressão.
**Deve repetir?** Sim, com `classe residual + progressão de offsets`.
**Próximo passo:** testar representação híbrida `(n mod M_residual, offset ou
superbloco)` que preserve os `685392` bits ímpares em `10^7`, mas use menos
operações que os `1794348` eventos.
**Transferência possível:** a análise residual pode orientar outras frentes
que precisem separar compressão modular de reconstrução posicional.

---

## 2026-05-16 — Representação híbrida n mod M + lane

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** a posição concreta de `n` dentro do bloco pode ser preservada
por `(n mod M, lane)`, onde `lane` identifica qual ocorrência daquela classe
residual aparece no bloco. Assim, a paridade pode ser acumulada em máscaras de
lanes por classe residual, sem usar o bitmap inteiro como estrutura primária.
**Predição:** a contagem `pi(N)` deve permanecer correta; os `685392` bits
ímpares de `N=10^7` devem ser preservados; o número de máscaras residuais
não nulas deve ser menor que `toggle_events_generated`.
**Critério de Sucesso:** passar ground truth em `10^6` e `10^7`, manter
`square_visits_match_reference=true`, preservar `odd_position_bits` e reduzir
`class_mask_ratio_over_events`.
**Critério de Fracasso:** se `(residue,lane)` não reconstruir o bitmap ou
alterar `pi(N)`, a representação híbrida falha.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_crt_toggles_hibrido_residuo_lane_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_crt_toggles_hibrido_residuo_lane_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou.
- `N=10^6, M=60060`: `pi=78498`,
  `toggle_events_generated=179363`,
  `nonzero_class_masks_after_parity=41160`,
  `odd_position_bits_after_parity=81065`,
  `class_mask_ratio_over_events=0.229479`,
  `max_lanes_per_class=5`.
- `N=10^7, M=60060`: `pi=664579`,
  `toggle_events_generated=1794348`,
  `touched_residue_classes=435331`,
  `nonzero_class_masks_after_parity=376848`,
  `odd_position_bits_after_parity=685392`,
  `class_mask_ratio_over_events=0.210019`,
  `max_lanes_per_class=5`,
  `square_visits=33400`,
  `cleared_square_bits=20819`.
- Controle `N=10^6, M=2310`: `pi=78498`,
  `nonzero_class_masks_after_parity=1920`,
  `odd_position_bits_after_parity=81065`,
  `class_mask_ratio_over_events=0.010705`,
  `max_lanes_per_class=114`.
**Status:** 🔁 Promissor
**Motivo:** a estrutura híbrida preserva corretude e reduz a camada primária
de paridade de eventos para máscaras residuais. Em `N=10^7`, `M=60060` troca
`1794348` eventos por `376848` máscaras não nulas, mantendo os mesmos
`685392` bits ímpares antes dos quadrados.
**Limitação:** o teste ainda enumera `(x,y)` para montar as máscaras. O ganho
atual é de representação e alvo algorítmico, não ainda de geração.
**Deve repetir?** Sim, gerando `lane_mask` diretamente por classe residual.
**Próximo passo:** resolver `F(x,y)=r mod M` por forma/classe e acumular
`lane_mask` sem visitar cada par `(x,y)` individualmente.
**Transferência possível:** a ideia de classe residual + lane pode substituir
bitmaps densos em outras frentes segmentadas.

---

## 2026-05-16 — Lane mask direto por raiz quadrada com oráculo

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** dado `(forma,x,residue,lane)`, é possível reconstruir `n` e
resolver `F(x,y)=n` por raiz quadrada inteira, evitando visitar o `y`
enumerado originalmente.
**Predição:** se as máscaras de lane por classe tiverem compressão real mesmo
com `x` fixo, `direct_lane_bit_checks` deve ser menor que
`oracle_toggle_events`.
**Critério de Sucesso:** preservar `pi(N)`, obter
`direct_rejected_solutions=0` e reduzir `direct_lane_bit_checks`.
**Critério de Fracasso:** se a chave `(forma,x,residue,lane)` voltar a ficar
1:1 com os eventos originais, a hipótese não reduz geração de toggles.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_crt_lane_mask_direto_oraculo_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_crt_lane_mask_direto_oraculo_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou em corretude, mas falhou como redução de eventos.
- `N=10^6, M=60060`: `pi=78498`,
  `oracle_toggle_events=179363`,
  `oracle_lane_mask_keys=174593`,
  `direct_lane_bit_checks=179363`,
  `direct_rejected_solutions=0`,
  `direct_check_ratio_over_events=1.000000`.
- `N=10^7, M=60060`: `pi=664579`,
  `oracle_toggle_events=1794348`,
  `oracle_lane_mask_keys=1764049`,
  `direct_lane_bit_checks=1794348`,
  `direct_rejected_solutions=0`,
  `direct_check_ratio_over_events=1.000000`.
- Controle `N=10^6, M=2310`: `oracle_lane_mask_keys=122774`, mas
  `direct_lane_bit_checks=179363`; as máscaras são maiores, porém os bits de
  lane continuam 1:1 com os eventos.
**Status:** ❌ Não funcionou / 🔀 Pivotar
**Motivo:** a compressão residual desaparece quando `x` entra na chave para
permitir resolver `F(x,y)=n`. A reconstrução é correta, mas não reduz o número
de checks.
**Deve repetir?** Não neste formato.
**Próximo passo:** mudar a perspectiva para o alvo `n`: calcular a paridade
do número de representações Atkin de cada candidato `n` por classe residual,
em vez de reconstruir representações separadas por `x`.
**Transferência possível:** o resultado negativo evita insistir em lane masks
por `(forma,x,residue)` nas demais frentes.

---

## 2026-05-16 — Paridade Atkin por alvo n via divisores mod 12

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** a paridade das representações Atkin pode ser calculada por alvo
`n`, usando contagens de divisores por classe módulo `12`, sem reconstruir
representações `(x,y)`.
**Predição:** a contagem `pi(N)` deve permanecer correta; se a abordagem for
promissora, o modelo de operações deve ficar abaixo de
`baseline_toggle_events`.
**Critério de Sucesso:** passar ground truth, obter
`odd_targets_before_square_clear` compatível com o bitmap Atkin/CRT e reduzir
o work model contra eventos.
**Critério de Fracasso:** se a fórmula exigir SPF/fatoração por candidato e o
work model exceder a enumeração Atkin/CRT, a abordagem não serve como gerador
principal.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_paridade_por_alvo_n_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_paridade_por_alvo_n_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou em corretude, mas falhou como redução de trabalho.
- `N=10^5, max_prime=13`: `pi=9592`,
  `baseline_toggle_events=17926`,
  `candidate_n_checks=19180`,
  `factorization_steps=29392`,
  `divisor_dp_states=78527`,
  `odd_targets_before_square_clear=9862`,
  `total_model_ratio_over_events=7.090204`.
- `N=10^6, max_prime=13`: `pi=78498`,
  `baseline_toggle_events=179363`,
  `candidate_n_checks=191807`,
  `factorization_steps=323561`,
  `divisor_dp_states=917666`,
  `odd_targets_before_square_clear=81065`,
  `total_model_ratio_over_events=7.989574`.
- Controle `N=10^6, max_prime=17`: `pi=78498`,
  `baseline_toggle_events=168524`,
  `candidate_n_checks=180523`,
  `factorization_steps=296093`,
  `divisor_dp_states=817219`,
  `odd_targets_before_square_clear=80536`,
  `total_model_ratio_over_events=7.677452`.
**Status:** ✅ Correto / ❌ Não promissor neste formato
**Motivo:** a fórmula por alvo é válida e útil como verificador independente,
mas o uso de SPF/fatoração por candidato desloca o custo para uma etapa de
crivo/fatoração e fica cerca de `8x` acima dos eventos Atkin/CRT em `10^6`.
**Deve repetir?** Sim, mas não com fatoração por candidato.
**Próximo passo:** calcular as funções de divisor por recorrência ou sieve
multiplicativo em classes residuais, sem SPF completo por candidato, e medir
contra `baseline_toggle_events`.
**Transferência possível:** as fórmulas de divisor podem servir como red team
independente para qualquer backend Atkin/CRT.

---

## 2026-05-16 — Paridade Atkin por sieve multiplicativo denso

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** as funções de divisor usadas para calcular a paridade Atkin por
alvo `n` podem ser obtidas por recorrência/sieve multiplicativo, evitando
fatorar cada candidato separadamente.
**Predição:** a contagem `pi(N)` deve permanecer correta; se a abordagem for
promissora, o custo de recorrência deve cair abaixo da enumeração de eventos
Atkin/CRT.
**Critério de Sucesso:** passar ground truth, preservar
`odd_targets_before_square_clear` e obter `total_model_ratio_over_events < 1`.
**Critério de Fracasso:** se a recorrência exigir arrays densos para todo
`n <= N` e o custo ficar acima de `baseline_toggle_events`, manter apenas como
verificador e pivotar para domínio reduzido.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_paridade_sieve_multiplicativo_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_paridade_sieve_multiplicativo_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou em corretude e removeu fatoração por candidato, mas
falhou como redução de trabalho em formato denso.
- `N=10^5, max_prime=13`: `pi=9592`,
  `baseline_toggle_events=17926`,
  `spf_mark_writes=90407`,
  `multiplicative_recurrence_items=99999`,
  `character_term_ops=299997`,
  `candidate_n_checks=19180`,
  `odd_targets_before_square_clear=9862`,
  `total_model_ratio_over_events=28.427033`.
- `N=10^6, max_prime=13`: `pi=78498`,
  `baseline_toggle_events=179363`,
  `spf_mark_writes=921501`,
  `multiplicative_recurrence_items=999999`,
  `character_term_ops=2999997`,
  `candidate_n_checks=191807`,
  `odd_targets_before_square_clear=81065`,
  `total_model_ratio_over_events=28.508132`.
- Controle `N=10^6, max_prime=17`: `pi=78498`,
  `baseline_toggle_events=168524`,
  `spf_mark_writes=921501`,
  `multiplicative_recurrence_items=999999`,
  `character_term_ops=2999997`,
  `candidate_n_checks=180523`,
  `odd_targets_before_square_clear=80536`,
  `total_model_ratio_over_events=30.274738`.
**Status:** ✅ Correto / ❌ Não promissor neste formato / 🔀 Pivotar
**Motivo:** a recorrência substitui fatoração por candidato, mas continua
calculando três somas de caracteres para todos os inteiros até `N`. Esse
custo denso cresce proporcional a `N`, enquanto o domínio Atkin/CRT já havia
removido grande parte dos alvos.
**Deve repetir?** Não como arrays densos sobre todo `n <= N`.
**Próximo passo:** calcular as mesmas funções apenas no domínio
reduzido/candidato, ou segmentar por roda primorial para que
`recurrence_items` seja proporcional aos candidatos vivos, não a `N`.
**Transferência possível:** as recorrências multiplicativas seguem úteis como
verificador independente e como componente para um futuro sieve residual em
classes primoriais.

---

## 2026-05-16 — Paridade Atkin por sieve residual de divisores

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** as funções de divisor da paridade Atkin podem ser calculadas no
domínio residual primorial, acumulando caracteres por pares `n = d*m` com
`gcd(d,W)=gcd(m,W)=1`, sem fatorar cada candidato e sem calcular arrays densos
para todo `n`.
**Predição:** a contagem `pi(N)` deve permanecer correta; se a abordagem for
promissora, `residual_divisor_pair_visits` deve ficar abaixo de
`baseline_toggle_events`.
**Critério de Sucesso:** passar ground truth, preservar
`odd_targets_before_square_clear` e obter visitas agregadas por classe abaixo
da enumeração Atkin/CRT.
**Critério de Fracasso:** se a rota correta ainda exigir visitar todos os pares
divisor-cofator reduzidos `d*m <= N` e esse número exceder os eventos Atkin,
ela não serve como gerador principal.
**Implementação/Teste:** criado e executado
`validacoes/validar_atkin_paridade_sieve_residual_v1.py`.
**Arquivos:**
- `validacoes/validar_atkin_paridade_sieve_residual_v1.py`
- `analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `LOG_PESQUISA.md`
**Resultado:** passou em corretude, eliminou fatoração por candidato e reduziu
o custo contra o sieve multiplicativo denso, mas ainda falhou contra a
enumeração Atkin/CRT.
- `N=10^5, max_prime=13`: `pi=9592`,
  `reduced_value_count=19181`,
  `baseline_toggle_events=17926`,
  `residual_divisor_pair_visits=60735`,
  `character_term_ops=182205`,
  `candidate_n_checks=19180`,
  `odd_targets_before_square_clear=9862`,
  `total_model_ratio_over_events=14.622336`.
- `N=10^6, max_prime=13`: `pi=78498`,
  `reduced_value_count=191808`,
  `baseline_toggle_events=179363`,
  `residual_divisor_pair_visits=692228`,
  `character_term_ops=2076684`,
  `candidate_n_checks=191807`,
  `odd_targets_before_square_clear=81065`,
  `total_model_ratio_over_events=16.506855`.
- Controle `N=10^6, max_prime=17`: `pi=78498`,
  `reduced_value_count=180524`,
  `baseline_toggle_events=168524`,
  `residual_divisor_pair_visits=624761`,
  `character_term_ops=1874283`,
  `candidate_n_checks=180523`,
  `odd_targets_before_square_clear=80536`,
  `total_model_ratio_over_events=15.900210`.
**Status:** ✅ Correto / ❌ Não promissor neste formato / 🔀 Pivotar
**Motivo:** o cálculo residual evita fatoração e evita o array denso para todos
os inteiros, mas troca o problema por uma soma sobre pares `d*m`. Em `10^6`,
somente esses pares já ficam cerca de `3.7x` a `3.9x` acima dos eventos
Atkin/CRT; com os três caracteres, o modelo total fica cerca de `16x` acima.
**Deve repetir?** Não como enumeração completa de pares divisor-cofator.
**Próximo passo:** procurar agregação por blocos/classes que some divisores em
lote, sem visitar cada par `d*m` e sem voltar a enumerar cada representação
Atkin `(x,y)`.
**Transferência possível:** o método residual é um verificador independente e
um limite inferior prático para qualquer tentativa baseada em somas de
divisores; se não houver agregação de pares, não deve superar o backend atual.

---

## 2026-05-23 — Paridade Atkin por transformada de caracteres CRT

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** as somas de divisores usadas na paridade Atkin podem ser
agregadas por caracteres do grupo `(Z/MZ)*`, trocando a enumeração direta de
pares `d*m` por convoluções em classes residuais CRT.
**Predição:** a agregação espectral deve reproduzir exatamente os vetores por
classe residual obtidos pela enumeração direta de pares divisor-cofator.
**Critério de Sucesso:** obter `max_abs_diff=0` para `F4`, `F12a` e `F12b`
em mais de um módulo `M`; registrar custo relativo contra `direct_pair_visits`.
**Critério de Fracasso:** se a transformada não reconstruir os vetores
agregados, a rota espectral não pode ser usada para compactar a etapa de
divisores.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_caracteres_crt_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_caracteres_crt_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** passou como identidade matemática em todos os casos testados.
- `N=1000, M=60`: `max_abs_diff=0`,
  `direct_pair_visits=733`,
  `spectral_d_items=266`,
  `quotient_bands=30`,
  `aggregate_ratio_over_pairs=65.847203`.
- `N=1000, M=420`: `max_abs_diff=0`,
  `direct_pair_visits=574`,
  `spectral_d_items=228`,
  `quotient_bands=28`,
  `aggregate_ratio_over_pairs=2716.494774`.
- `N=10000, M=60`: `max_abs_diff=0`,
  `direct_pair_visits=9000`,
  `spectral_d_items=2666`,
  `quotient_bands=99`,
  `aggregate_ratio_over_pairs=17.896222`.
- `N=10000, M=420`: `max_abs_diff=0`,
  `direct_pair_visits=6944`,
  `spectral_d_items=2285`,
  `quotient_bands=90`,
  `aggregate_ratio_over_pairs=721.988047`.
- Controle `N=100000, M=60`: `max_abs_diff=0`,
  `direct_pair_visits=106350`,
  `spectral_d_items=26666`,
  `quotient_bands=317`,
  `aggregate_ratio_over_pairs=5.019897`.
**Status:** ✅ Identidade validada / ❌ Transformada densa não promissora ainda
**Motivo:** a convolução por caracteres CRT reconstrói exatamente as somas por
classe residual, confirmando que a agregação existe. Porém, a implementação
densa sobre todos os caracteres de `(Z/MZ)*` ainda custa mais que a enumeração
direta em módulos pequenos e não preserva lane/posição do bitmap.
**Deve repetir?** Sim, mas apenas em versão esparsa/parcial ou com estado
`(resíduo, lane)` por bloco.
**Próximo passo:** testar uma transformada por bloco que preserve
`resíduo + lane`, ou uma versão parcial que use somente os caracteres
necessários para as três funções Atkin, evitando a tabela completa de
caracteres.
**Transferência possível:** a identidade pode ser aplicada a outras somas
convolutivas em domínio primorial, desde que o resultado agregado por classe
seja suficiente ou seja estendido para preservar posição.

---

## 2026-05-23 — Transformada produto/FFT no grupo CRT

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** a transformada de caracteres CRT pode ser calculada no grupo
produto `(Z/MZ)* ~= C_2 x C_2 x C_4 x C_6 x ...`, reduzindo o custo denso
`phi(M)^2` por banda para aproximadamente `phi(M) * sum(ordens locais)`.
**Predição:** a versão produto deve preservar `max_abs_diff=0` contra a
enumeração direta `d*m`, e o ganho contra a transformada densa deve crescer
com `M`.
**Critério de Sucesso:** reconstruir exatamente `F4`, `F12a` e `F12b`, obter
`fft_speedup_model > 1` contra a densa e medir se `fft_ratio_over_pairs` cai
abaixo de `1`.
**Critério de Fracasso:** se a FFT produto perder exatidão ou continuar mais
cara que a enumeração direta de pares por larga margem, a rota exige nova
compressão de bandas/lane antes de ser candidata a gerador.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_caracteres_fft_crt_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_caracteres_fft_crt_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** passou em exatidão e reduziu o custo da transformada densa, mas
ainda não venceu a enumeração direta de pares.
- `N=10000, M=60`: `max_abs_diff=0`,
  `direct_pair_visits=9000`,
  `dense_ops_per_convolution=528`,
  `fft_ops_per_convolution=400`,
  `fft_speedup_model=1.320000`,
  `fft_ratio_over_pairs=13.672222`.
- `N=10000, M=420`: `max_abs_diff=0`,
  `direct_pair_visits=6944`,
  `dense_ops_per_convolution=18528`,
  `fft_ops_per_convolution=4128`,
  `fft_speedup_model=4.488372`,
  `fft_ratio_over_pairs=162.080213`.
- `N=10000, M=4620`: `max_abs_diff=0`,
  `direct_pair_visits=5939`,
  `dense_ops_per_convolution=1844160`,
  `fft_ops_per_convolution=70080`,
  `fft_speedup_model=26.315068`,
  `fft_ratio_over_pairs=3058.642364`.
**Status:** ✅ Identidade preservada / 🔁 Promissor como componente / ❌ Não
competitivo como convolução completa por banda
**Motivo:** a fatoração do grupo remove o custo `phi(M)^2`, mas a arquitetura
ainda faz três convoluções completas para muitas bandas `q=floor(N/d)`. Em
módulos grandes, a FFT ganha da densa, mas continua acima da enumeração direta
de pares nessa escala.
**Deve repetir?** Sim, somente com compressão de bandas, cache de espectros
`count_vector_upto(q)` ou estado `(resíduo,lane)` por bloco.
**Próximo passo:** testar reaproveitamento/agrupamento de bandas `q` e uma
versão por bloco que preserve lane antes da expansão final do bitmap.
**Transferência possível:** qualquer futura transformada CRT deve usar a
estrutura produto; a matriz densa fica abandonada como implementação.

---

## 2026-05-23 — Bandas híbridas com reuso de espectro CRT

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** o custo da rota de caracteres CRT pode cair se o espectro de
`count_vector_upto(q)` for reutilizado para `F4`, `F12a` e `F12b`, e se cada
banda `q=floor(N/d)` escolher dinamicamente entre enumeração direta `d*m` e
FFT CRT produto.
**Predição:** a identidade deve continuar exata (`max_abs_diff=0`) e o
modelo híbrido deve ficar abaixo de `direct_pair_visits` em pelo menos alguns
regimes.
**Critério de Sucesso:** preservar exatidão, obter
`hybrid_ratio_over_pairs < 1` e identificar em quais módulos/escalas a FFT é
selecionada.
**Critério de Fracasso:** se nenhuma banda justificar FFT ou se o híbrido
ficar sempre `>= direct_pair_visits`, a compressão de bandas não ajuda.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_caracteres_bandas_hibridas_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_caracteres_bandas_hibridas_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** passou em exatidão e produziu o primeiro ganho real da rota de
caracteres contra enumeração direta de pares, ainda limitado a classes
residuais.
- `N=10^4, M=60`: `max_abs_diff=0`,
  `direct_pair_visits=9000`,
  `hybrid_ops_model=6890`,
  `hybrid_ratio_over_pairs=0.765556`,
  `fft_bands_selected=2`.
- `N=10^5, M=60`: `max_abs_diff=0`,
  `direct_pair_visits=106350`,
  `hybrid_ops_model=56314`,
  `hybrid_ratio_over_pairs=0.529516`,
  `fft_bands_selected=12`.
- `N=10^6, M=60`: `max_abs_diff=0`,
  `direct_pair_visits=1227336`,
  `hybrid_ops_model=415126`,
  `hybrid_ratio_over_pairs=0.338233`,
  `fft_bands_selected=150`.
- `N=10^5, M=420`: `max_abs_diff=0`,
  `direct_pair_visits=81524`,
  `hybrid_ops_model=66631`,
  `hybrid_ratio_over_pairs=0.817318`,
  `fft_bands_selected=2`.
- `N=10^6, M=420`: `max_abs_diff=0`,
  `direct_pair_visits=935626`,
  `hybrid_ops_model=547384`,
  `hybrid_ratio_over_pairs=0.585046`,
  `fft_bands_selected=10`.
- Controle `N=10^5, M=4620`: `max_abs_diff=0`,
  `direct_pair_visits=69436`,
  `hybrid_ops_model=69436`,
  `hybrid_ratio_over_pairs=1.000000`,
  `fft_bands_selected=0`.
**Status:** 🔁 Promissor parcial
**Motivo:** a seleção híbrida mostra ganho mensurável e melhora com `N` em
`M=60` e `M=420`, mas ainda não preserva lane/posição do bitmap. Em módulo
grande, a FFT por banda continua cara demais e o seletor retorna à enumeração
direta.
**Deve repetir?** Sim, integrando `resíduo + lane` por bloco ou comparando
contra `baseline_toggle_events` em pipeline completo de paridade.
**Próximo passo:** criar uma versão por bloco que acumule máscaras
`(resíduo,lane)` usando o seletor híbrido, depois aplicar square-clear e
verificar `pi(N)`.
**Transferência possível:** o seletor por banda pode ser usado em outras
convoluções multiplicativas onde há bandas densas e esparsas misturadas.

---

## 2026-05-23 — Híbrido de caracteres com `(resíduo,lane)` por bloco

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** expandindo o módulo para `K=M_base*lane_factor` e processando
blocos alinhados de tamanho `K`, a rota de caracteres CRT pode preservar
posição, pois `n mod K` identifica `(n mod M_base, lane)` dentro do bloco.
**Predição:** a contagem `pi(N)` e `odd_targets_before_square_clear` devem
fechar corretamente; se o híbrido for promissor, algumas bandas devem acionar
FFT e `hybrid_ratio_over_baseline_events` deve cair abaixo de `1`.
**Critério de Sucesso:** passar ground truth, preservar a paridade por alvo
antes de square-clear e obter custo modelado abaixo de `baseline_toggle_events`.
**Critério de Fracasso:** se preservar lane tornar todas as bandas esparsas e
o seletor nunca escolher FFT, a rota volta à enumeração de pares `d*m`.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_caracteres_lane_bloco_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_caracteres_lane_bloco_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** passou em corretude, mas não produziu ganho de trabalho.
- `N=10^5, M_base=60, lane_factor=5`: `pi=9592`,
  `odd_targets_before_square_clear=10493`,
  `baseline_toggle_events=24465`,
  `block_direct_pair_visits=106350`,
  `hybrid_ops_model=106350`,
  `hybrid_ratio_over_baseline_events=4.347026`,
  `fft_bands_selected=0`.
- `N=10^5, M_base=420, lane_factor=5`: `pi=9592`,
  `odd_targets_before_square_clear=10144`,
  `baseline_toggle_events=22192`,
  `block_direct_pair_visits=81524`,
  `hybrid_ops_model=81524`,
  `hybrid_ratio_over_baseline_events=3.673576`,
  `fft_bands_selected=0`.
- `N=10^6, M_base=60, lane_factor=5`: `pi=78498`,
  `odd_targets_before_square_clear=85624`,
  `baseline_toggle_events=244932`,
  `block_direct_pair_visits=1227336`,
  `hybrid_ops_model=1227336`,
  `hybrid_ratio_over_baseline_events=5.010925`,
  `fft_bands_selected=0`.
- `N=10^6, M_base=420, lane_factor=5`: `pi=78498`,
  `odd_targets_before_square_clear=83039`,
  `baseline_toggle_events=222183`,
  `block_direct_pair_visits=935626`,
  `hybrid_ops_model=935626`,
  `hybrid_ratio_over_baseline_events=4.211060`,
  `fft_bands_selected=0`.
- Controle `N=10^5, M_base=60, lane_factor=25`: `pi=9592`,
  `odd_targets_before_square_clear=10493`,
  `hybrid_ratio_over_baseline_events=4.347026`,
  `fft_bands_selected=0`.
**Status:** ✅ Correto / ❌ Não promissor neste formato / 🔀 Pivotar
**Motivo:** a expansão `K=M*lane_factor` valida a preservação de posição e
fecha `pi(N)`, mas a informação de lane torna as bandas pequenas/esparsas.
Com isso, a FFT deixa de compensar e o método retorna à enumeração residual
de pares `d*m`, ficando cerca de `3.7x` a `5.0x` acima dos eventos Atkin/CRT.
**Deve repetir?** Não como FFT por lane em blocos pequenos alinhados.
**Próximo passo:** separar divisores densos e esparsos: divisores pequenos
devem virar máscaras periódicas por bloco; divisores grandes continuam por
enumeração direta.
**Transferência possível:** a validação prova que qualquer compressão que
preserve posição precisa lidar explicitamente com esparsidade; classe residual
isolada é insuficiente.

---

## 2026-05-23 — Divisores densos/esparsos por máscaras periódicas

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** tratar divisores pequenos como máscaras periódicas por palavra
e divisores grandes por enumeração direta pode reduzir o trabalho de paridade
sem perder a posição exata dos candidatos.
**Predição:** `pi(N)` deve bater o ground truth; `odd_targets_before_square_clear`
deve ser preservado; se a rota for promissora, o custo modelado deve cair
abaixo de `baseline_toggle_events`.
**Critério de Sucesso:** `pi(N)` correto e
`optimistic_ratio_over_events < 1` em pelo menos uma configuração relevante.
**Critério de Fracasso:** se `candidate_n_checks` somado ao custo de máscaras
e pares esparsos permanecer acima do baseline, a rota alvo-a-alvo deve ser
abandonada.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_divisores_densos_esparsos_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_divisores_densos_esparsos_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** passou em corretude, mas não produziu ganho de trabalho.
- `N=10^5, max_prime=13`: `pi=9592`,
  `baseline_toggle_events=17926`,
  `direct_pair_visits=60735`,
  `odd_targets_before_square_clear=9862`,
  melhor `optimistic_ratio_over_events=3.457938`,
  melhor `character_ratio_over_events=8.233906`.
- `N=10^6, max_prime=13`: `pi=78498`,
  `baseline_toggle_events=179363`,
  `direct_pair_visits=692228`,
  `candidate_n_checks=191807`,
  `odd_targets_before_square_clear=81065`,
  melhor `optimistic_ratio_over_events=3.928503`,
  melhor `character_ratio_over_events=9.646750`.
- Controle `N=10^6, max_prime=5`: `pi=78498`,
  `baseline_toggle_events=244932`,
  `direct_pair_visits=1227336`,
  `candidate_n_checks=266665`,
  melhor `optimistic_ratio_over_events=4.895787`,
  melhor `character_ratio_over_events=12.509901`.
- Controle `N=10^6, max_prime=7`: `pi=78498`,
  `baseline_toggle_events=222183`,
  `direct_pair_visits=935626`,
  `candidate_n_checks=228570`,
  melhor `optimistic_ratio_over_events=4.212717`,
  melhor `character_ratio_over_events=10.580656`.
**Status:** ✅ Correto / ❌ Não promissor neste formato / 🔀 Pivotar
**Motivo:** mesmo no modelo otimista, o custo fica `3.46x` a `4.90x`
acima dos eventos Atkin/CRT. O bloqueio principal é estrutural:
em `N=10^6, max_prime=13`, apenas `candidate_n_checks=191807` já fica acima
de `baseline_toggle_events=179363`, antes de contabilizar divisores densos
ou esparsos.
**Deve repetir?** Não como rota que testa cada candidato individualmente.
**Próximo passo:** trocar a varredura candidato-a-candidato por acumuladores
bit-sliced mod 4 para `F4`, `F12a` e `F12b`, aplicando máscaras periódicas por
palavra e obtendo `odd_targets_before_square_clear` por `popcount`, sem
`candidate_n_checks` individual.
**Transferência possível:** o diagnóstico vale para outras rotas residuais:
se o método precisa visitar cada alvo antes de contar, ele provavelmente
perde para os eventos diretos de Atkin. A próxima compressão precisa operar
em palavras/blocos.

---

## 2026-05-23 — Acumuladores mod 4 bit-sliced com popcount por palavra

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** representar `F4`, `F12a` e `F12b` módulo 4 como dois bitsets
por função permite extrair a paridade Atkin por palavra e contar alvos por
`popcount`, eliminando `candidate_n_checks`.
**Predição:** `pi(N)` e `odd_targets_before_square_clear` devem bater os
validadores anteriores; `candidate_n_checks` deve cair para zero; se a rota
for suficiente, `total_model_ratio_over_events` deve ficar abaixo de `1`.
**Critério de Sucesso:** corretude preservada e
`residual_pair_visits + word_eval_ops < baseline_toggle_events`.
**Critério de Fracasso:** se `word_eval_ops` ficar pequeno, mas
`residual_pair_visits` continuar acima do baseline, o gargalo real passa a
ser a alimentação dos acumuladores.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_bitsliced_popcount_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_bitsliced_popcount_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** passou em corretude e removeu a varredura de candidatos, mas
não reduziu o custo total abaixo do baseline.
- `N=10^5, max_prime=13`: `pi=9592`,
  `baseline_toggle_events=17926`,
  `residual_pair_visits=60735`,
  `candidate_n_checks=0`,
  `word_eval_ops=1563`,
  `odd_targets_before_square_clear=9862`,
  `total_model_ratio_over_events=3.475287`.
- `N=10^6, max_prime=13`: `pi=78498`,
  `baseline_toggle_events=179363`,
  `residual_pair_visits=692228`,
  `candidate_n_checks=0`,
  `word_eval_ops=15625`,
  `odd_targets_before_square_clear=81065`,
  `total_model_ratio_over_events=3.946483`.
- Controle `N=10^6, max_prime=5`: `pi=78498`,
  `baseline_toggle_events=244932`,
  `residual_pair_visits=1227336`,
  `candidate_n_checks=0`,
  `word_eval_ops=15625`,
  `odd_targets_before_square_clear=85624`,
  `total_model_ratio_over_events=5.074719`.
- Controle `N=10^6, max_prime=7`: `pi=78498`,
  `baseline_toggle_events=222183`,
  `residual_pair_visits=935626`,
  `candidate_n_checks=0`,
  `word_eval_ops=15625`,
  `odd_targets_before_square_clear=83039`,
  `total_model_ratio_over_events=4.281385`.
**Status:** ✅ Correto / 🔁 Parcial / 🔀 Pivotar
**Motivo:** a extração final por palavra é barata (`0.063x` a `0.087x` do
baseline nas escalas testadas), mas a enumeração residual `d*m` ainda custa
`3.86x` a `5.01x` do baseline em `N=10^6`. O ganho local confirma a estrutura,
mas não basta para competir.
**Deve repetir?** Sim, mas apenas combinado com updates por máscara para
divisores densos.
**Próximo passo:** implementar `add_mask` bit-sliced: divisores densos aplicam
máscaras periódicas por palavra diretamente nos acumuladores; divisores
esparsos seguem com update pontual; a etapa final permanece `popcount`.
**Transferência possível:** a técnica de acumulador `(lo,hi)` serve para
qualquer soma modular pequena em bitmap, inclusive outros filtros por caracteres
CRT onde o resultado final é apenas paridade/popcount.

---

## 2026-05-23 — Bit-sliced com `add_mask` denso/esparso

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** combinar acumuladores mod 4 bit-sliced com `add_mask` para
divisores densos deve reduzir a alimentação dos acumuladores em relação ao
update pontual de todo par `d*m`.
**Predição:** a corretude deve permanecer; `candidate_n_checks=0`; o custo
modelado deve melhorar em relação ao bit-sliced pontual e, se promissor, cair
abaixo do baseline.
**Critério de Sucesso:** `pi(N)` correto,
`odd_targets_before_square_clear` preservado e
`dense_mask_word_ops + sparse_pair_visits + word_eval_ops < baseline_toggle_events`.
**Critério de Fracasso:** se máscaras por divisor apenas trocarem pares por
palavras quase na mesma quantidade, a granularidade "um divisor, uma máscara"
deve ser abandonada.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_bitsliced_dense_mask_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_bitsliced_dense_mask_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** passou em corretude e melhorou o bit-sliced pontual, mas ainda
ficou acima do baseline.
- `N=10^5, max_prime=13`: `pi=9592`,
  `baseline_toggle_events=17926`,
  `direct_pair_visits=60735`,
  `candidate_n_checks=0`,
  `word_eval_ops=1563`,
  melhor `optimistic_ratio_over_events=2.475176`,
  melhor `character_ratio_over_events=7.251144`,
  `odd_targets_before_square_clear=9862`.
- `N=10^6, max_prime=13`: `pi=78498`,
  `baseline_toggle_events=179363`,
  `direct_pair_visits=692228`,
  `candidate_n_checks=0`,
  `word_eval_ops=15625`,
  melhor `optimistic_ratio_over_events=2.946238`,
  melhor `character_ratio_over_events=8.664485`,
  `odd_targets_before_square_clear=81065`.
- Controle `N=10^6, max_prime=5, dense_threshold=32`: `pi=78498`,
  `dense_mask_word_ops=113763`,
  `sparse_pair_visits=818707`,
  `optimistic_ratio_over_events=3.870850`,
  `odd_targets_before_square_clear=85624`.
- Controle `N=10^6, max_prime=7, dense_threshold=32`: `pi=78498`,
  `dense_mask_word_ops=89399`,
  `sparse_pair_visits=618025`,
  `optimistic_ratio_over_events=3.254295`,
  `odd_targets_before_square_clear=83039`.
**Status:** ✅ Correto / 🔁 Melhora parcial / 🔀 Pivotar
**Motivo:** a combinação reduz `N=10^6, max_prime=13` de `3.946x` para
`2.946x` no modelo otimista, mas permanece longe de `1x`. O plateau dos
thresholds indica que, exceto para divisores muito pequenos, uma máscara por
divisor ainda toca quase tantas palavras quanto os pares que substitui.
**Deve repetir?** Não com granularidade de uma máscara por divisor.
**Próximo passo:** agrupar divisores por classe CRT/caractere e por progressão
comum, buscando aplicar muitas contribuições de `d` como uma família periódica
única antes de expandir para palavras.
**Transferência possível:** o mesmo diagnóstico vale para square-clear e
outros filtros: trocar eventos por máscaras só compensa quando a máscara
representa uma família inteira, não um único gerador esparso.

---

## 2026-05-23 — Agrupamento por banda `q` e assinaturas de caracteres

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** agrupar divisores por `q=floor(N/d)` e pela assinatura
`(chi4, chi12a, chi12b)` permite acumular várias contribuições em uma máscara
temporária mod 4 antes de aplicar aos acumuladores globais.
**Predição:** a corretude deve permanecer; `grouped_word_payloads` deve ficar
muito abaixo de `direct_pair_visits`; se a agregação for suficiente,
`optimistic_ratio_over_events < 1`.
**Critério de Sucesso:** `pi(N)` correto e modelo pós-agregação abaixo de
`baseline_toggle_events` em pelo menos `N=10^6`.
**Critério de Fracasso:** se o payload pós-agregação permanecer acima do
baseline e piorar com escala, a agregação por banda/assinatura não deve ser
tratada como rota principal.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_agrupamento_bandas_caracteres_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_agrupamento_bandas_caracteres_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** passou em corretude e melhorou a rota `add_mask`, mas não
bateu o baseline.
- `N=10^5, max_prime=13`: `pi=9592`,
  `baseline_toggle_events=17926`,
  `direct_pair_visits=60735`,
  `group_count=536`,
  `grouped_word_payloads=30202`,
  `word_eval_ops=1563`,
  `optimistic_ratio_over_events=1.772007`,
  `payload_ratio_over_pairs=0.497275`.
- `N=10^6, max_prime=13`: `pi=78498`,
  `baseline_toggle_events=179363`,
  `direct_pair_visits=692228`,
  `group_count=1690`,
  `grouped_word_payloads=384545`,
  `word_eval_ops=15625`,
  `optimistic_ratio_over_events=2.231062`,
  `payload_ratio_over_pairs=0.555518`.
- `N=10^7, max_prime=13`: `pi=664579`,
  `baseline_toggle_events=1794348`,
  `direct_pair_visits=7769367`,
  `group_count=5356`,
  `grouped_word_payloads=4685488`,
  `word_eval_ops=156250`,
  `optimistic_ratio_over_events=2.698327`,
  `payload_ratio_over_pairs=0.603072`.
**Status:** ✅ Correto / 🔁 Melhora parcial / 🔀 Pivotar
**Motivo:** a agregação corta cerca de `40%` a `50%` dos payloads contra pares
diretos, mas permanece `1.77x`, `2.23x` e `2.70x` acima do baseline nas escalas
testadas. A tendência não apoia competitividade assintótica nesta forma.
**Deve repetir?** Não como agregação pós-pares por banda/assinatura.
**Próximo passo:** tentar gerar payloads por contagem de intervalos/progressões
sem construir a máscara temporária enumerando `d*m`.
**Transferência possível:** a medição mostra que compactação por grupos só
ajuda se acontecer antes do produto; compactar depois dos pares reduz constante,
mas não remove o gargalo.

---

## 2026-05-23 — Agrupamento por banda `q` pura com cancelamento interno

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** agrupar apenas por `q=floor(N/d)`, sem separar assinaturas,
permite que contribuições positivas e negativas dos caracteres se cancelem
antes de virar payload de palavra.
**Predição:** se houver cancelamento real de suporte, `signed_word_payloads`
deve cair abaixo do agrupamento por `q + assinatura`.
**Critério de Sucesso:** corretude preservada e payload assinado menor que
o melhor agrupamento por assinatura.
**Critério de Fracasso:** se manter três acumuladores assinados aumentar o
payload, descartar `q` puro.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_agrupamento_bandas_q_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_agrupamento_bandas_q_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** passou em corretude, mas piorou o custo modelado.
- `N=10^5, max_prime=13`: `pi=9592`,
  `baseline_toggle_events=17926`,
  `direct_pair_visits=60735`,
  `q_group_count=266`,
  `signed_word_payloads=75468`,
  `word_eval_ops=1563`,
  `model_ratio_over_events=4.297166`,
  `payload_ratio_over_pairs=1.242578`.
- `N=10^6, max_prime=13`: `pi=78498`,
  `baseline_toggle_events=179363`,
  `direct_pair_visits=692228`,
  `q_group_count=849`,
  `signed_word_payloads=1003029`,
  `word_eval_ops=15625`,
  `model_ratio_over_events=5.679287`,
  `payload_ratio_over_pairs=1.448986`.
**Status:** ✅ Correto / ❌ Não promissor / 🔀 Pivotar
**Motivo:** o cancelamento interno não reduz o suporte de palavras. Como os
três acumuladores precisam ser carregados separadamente, o payload assinado
fica maior que o número de pares diretos.
**Deve repetir?** Não como agrupamento `q` puro.
**Próximo passo:** abandonar cancelamento por suporte e testar geração por
contagem aritmética de progressões/intervalos.
**Transferência possível:** para outros filtros com múltiplos caracteres,
cancelar sinais antes de preservar lane pode aumentar o payload se cada
caractere ainda precisar de acumulador próprio.

---

## 2026-05-23 — Máscaras por progressão de divisor

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** cada divisor `d` pode gerar uma família de máscaras por palavra
para a progressão `d*m`; se essas máscaras forem produzidas por aritmética de
intervalos, o custo cai de produtos `d*m` para palavras tocadas por `d`.
**Predição:** a corretude deve permanecer; `progression_word_ops` deve ser
muito menor que `direct_pair_visits`; se a rota for promissora,
`progression_word_ops + word_eval_ops < baseline_toggle_events`.
**Critério de Sucesso:** `pi(N)` correto, `candidate_n_checks=0` e custo
modelado abaixo do baseline.
**Critério de Fracasso:** se uma progressão por divisor reduzir apenas uma
constante pequena, abandonar a granularidade por `d`.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_mascaras_progressao_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_mascaras_progressao_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** passou em corretude, mas ficou no mesmo patamar do `add_mask`
amplo.
- `N=10^5, max_prime=13`: `pi=9592`,
  `baseline_toggle_events=17926`,
  `direct_pair_visits=60735`,
  `divisor_count=19181`,
  `progression_word_ops=42807`,
  `word_eval_ops=1563`,
  `optimistic_ratio_over_events=2.475176`,
  `word_ops_ratio_over_pairs=0.704816`.
- `N=10^6, max_prime=13`: `pi=78498`,
  `baseline_toggle_events=179363`,
  `direct_pair_visits=692228`,
  `divisor_count=191808`,
  `progression_word_ops=512821`,
  `word_eval_ops=15625`,
  `optimistic_ratio_over_events=2.946238`,
  `word_ops_ratio_over_pairs=0.740827`.
**Status:** ✅ Correto / ❌ Não promissor neste formato / 🔀 Pivotar
**Motivo:** trocar pares por palavras tocadas por cada divisor reduz apenas
`26%` a `30%` do volume. O resultado não rompe o patamar de `2x` e confirma
que uma máscara por `d` ainda é granularidade fina demais.
**Deve repetir?** Não como progressão independente por divisor.
**Próximo passo:** testar sombras periódicas por classe/família de divisores,
medindo `false_positive` e `shadow_word_payloads` contra payload real.
**Transferência possível:** a métrica "palavras tocadas por gerador" deve ser
usada nos próximos testes para detectar rapidamente quando uma máscara não
compacta uma família grande o suficiente.

---

## 2026-05-23 — Sombras periódicas por classe CRT

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** uma família de divisores agrupada por banda `q`, assinatura e
resíduos CRT pode ser representada por uma sombra de words/lanes atingíveis
antes de materializar pares `d*m`.
**Predição:** a sombra deve cobrir todo suporte real
(`uncovered_actual_words=0`) e ter poucos falsos positivos; se for útil como
gerador, `residue_shadow_payloads` deve ficar próximo de
`actual_word_payloads` e abaixo do baseline.
**Critério de Sucesso:** `uncovered_actual_words=0`,
`residue_fp_ratio_over_actual < 0.25` e
`residue_shadow_ratio_over_baseline < 1`.
**Critério de Fracasso:** se a sombra por resíduo CRT explodir falsos
positivos com a escala, descartar esta definição de sombra.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_sombras_periodicas_classes_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_sombras_periodicas_classes_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** a sombra cobre o suporte real, mas gera falsos positivos demais.
- `N=10^5, max_prime=13`: `baseline_toggle_events=17926`,
  `group_count=536`,
  `direct_pair_visits=60735`,
  `actual_word_payloads=30202`,
  `residue_shadow_payloads=44965`,
  `uncovered_actual_words=0`,
  `residue_false_positive_words=14763`,
  `residue_fp_ratio_over_actual=0.488809`,
  `residue_shadow_ratio_over_baseline=2.508368`.
- `N=10^6, max_prime=13`: `baseline_toggle_events=179363`,
  `group_count=1690`,
  `direct_pair_visits=692228`,
  `actual_word_payloads=384545`,
  `residue_shadow_payloads=3553684`,
  `uncovered_actual_words=0`,
  `residue_false_positive_words=3169139`,
  `residue_fp_ratio_over_actual=8.241270`,
  `residue_shadow_ratio_over_baseline=19.812804`.
**Status:** ✅ Cobertura correta / ❌ Não promissor como gerador / 🔀 Pivotar
**Motivo:** o filtro de resíduos CRT sem lane/bloco é permissivo demais. Em
`N=10^6`, a sombra tem mais de `3.55M` payloads contra `384K` reais e quase
`20x` o baseline. A explosão de falsos positivos piora com a escala.
**Deve repetir?** Não nesta forma.
**Próximo passo:** ou restringir sombras por lane/bloco antes do teste de
resíduo, ou pivotar para o agregador tipo `S2(d)` exato por módulo finito.
**Transferência possível:** em outras frentes de bacias CRT, cobertura total
não basta; é obrigatório medir falsos positivos contra suporte real antes de
usar sombras como gerador.

---

## 2026-05-23 — Agregador dual por cofactor

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** uma forma operacional de agregador tipo `S2` pode inverter o
produto: para cada grupo `(q, assinatura)` e cofactor `m`, aplicar uma máscara
para toda a família de divisores `D_q`, em vez de gerar uma máscara por divisor
`d`.
**Predição:** se a agregação por família funcionar, `dual_word_ops` deve cair
abaixo de `progression_word_ops` e o modelo deve se aproximar do baseline.
**Critério de Sucesso:** `pi(N)` correto, `candidate_n_checks=0` e
`dual_word_ops + word_eval_ops < baseline_toggle_events`.
**Critério de Fracasso:** se `D_q*m` se espalhar por muitas palavras para a
maioria dos cofatores, a granularidade `(grupo,m)` deve ser descartada.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_agregador_dual_cofator_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_agregador_dual_cofator_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** passou em corretude, mas piorou o custo modelado.
- `N=10^5, max_prime=13`: `pi=9592`,
  `baseline_toggle_events=17926`,
  `direct_pair_visits=60735`,
  `group_count=536`,
  `cofactor_progressions=39632`,
  `dual_word_ops=48130`,
  `word_eval_ops=1563`,
  `optimistic_ratio_over_events=2.772119`,
  `word_ops_ratio_over_pairs=0.792459`.
- `N=10^6, max_prime=13`: `pi=78498`,
  `baseline_toggle_events=179363`,
  `direct_pair_visits=692228`,
  `group_count=1690`,
  `cofactor_progressions=436983`,
  `dual_word_ops=563952`,
  `word_eval_ops=15625`,
  `optimistic_ratio_over_events=3.231307`,
  `word_ops_ratio_over_pairs=0.814691`.
**Status:** ✅ Correto / ❌ Não promissor neste formato / 🔀 Pivotar
**Motivo:** a família `D_q*m` toca muitas palavras por cofactor. A inversão
fica pior que o agrupamento por banda/assinatura (`2.231x`) e pior que
progressão por divisor (`2.946x`) em `N=10^6`.
**Deve repetir?** Não como máscara por `(grupo,m)`.
**Próximo passo:** se insistir no item `S2`, ele precisa atuar em classes
modulares dos dois lados, com controle de falsos positivos por lane/bloco, não
em cofator individual.
**Transferência possível:** o teste mostra que agregar uma família antes do
produto só ajuda se a família permanecer localizada; uma família grande que
se espalha por words aumenta o custo.

---

## 2026-05-23 — Agregador `S2` por classes finitas

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** um agregador tipo `S2` finito pode particionar produtos por
classes modulares dos dois lados, usando células
`(d mod C, m mod C, word)` com multiplicidade módulo 4, reduzindo eventos antes
de materializar máscaras.
**Predição:** se classes finitas compactarem estrutura, `finite_cell_payloads`
deve ficar abaixo do agrupamento por banda/assinatura (`class_mod=1`) ou pelo
menos abaixo do baseline.
**Critério de Sucesso:** `pi(N)` correto,
`cell_ratio_over_grouped < 1` e `model_ratio_over_events < 1`.
**Critério de Fracasso:** se aumentar `C` aumentar payload, então o refinamento
modular dos dois lados deve ser abandonado sem uma identidade adicional.
**Implementação/Teste:** criado, corrigido e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_agregador_s2_classes_finitas_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_agregador_s2_classes_finitas_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** passou em corretude, mas mostrou que refinar classes aumenta
payload.
- `N=10^5, max_prime=13, class_mod=1`: `pi=9592`,
  `model_ratio_over_events=1.772007`,
  `cell_ratio_over_grouped=1.000000`.
- `N=10^5, max_prime=13, class_mod=4`: `pi=9592`,
  `model_ratio_over_events=1.876492`,
  `cell_ratio_over_grouped=1.062016`.
- `N=10^5, max_prime=13, class_mod=16`: `pi=9592`,
  `model_ratio_over_events=2.921009`,
  `cell_ratio_over_grouped=1.681975`.
- `N=10^5, max_prime=13, class_mod=64`: `pi=9592`,
  `model_ratio_over_events=3.475287`,
  `cell_ratio_over_grouped=2.010960`.
- `N=10^6, max_prime=13, class_mod=1`: `pi=78498`,
  `finite_cell_payloads=384545`,
  `model_ratio_over_events=2.231062`,
  `cell_ratio_over_grouped=1.000000`.
- `N=10^6, max_prime=13, class_mod=4`: `pi=78498`,
  `finite_cell_payloads=403394`,
  `model_ratio_over_events=2.336151`,
  `cell_ratio_over_grouped=1.049016`.
- `N=10^6, max_prime=13, class_mod=16`: `pi=78498`,
  `finite_cell_payloads=591928`,
  `model_ratio_over_events=3.387282`,
  `cell_ratio_over_grouped=1.539294`.
**Status:** ✅ Correto / ❌ Não promissor / 🧱 Bloqueado
**Motivo:** `class_mod=1` é o melhor caso e apenas reproduz o agrupamento por
banda/assinatura. Qualquer refinamento modular aumenta o payload. Isso indica
que particionar produtos por classes finitas não é compressão; é uma
decomposição mais cara da mesma máscara.
**Deve repetir?** Não sem uma identidade aritmética nova para multiplicidade
por word.
**Próximo passo:** pausar rotas baseadas em particionar `d*m`. O próximo avanço
precisa de uma identidade que calcule multiplicidade módulo 4 por word/lane
diretamente, ou de uma representação diferente da paridade Atkin que não passe
por produtos divisor-cofator.
**Transferência possível:** para outras frentes, refinamento modular só ajuda
se reduzir payload; se `class_mod=1` for ótimo, o problema já está no limite da
agregação por suporte.

---

## 2026-05-23 — Agregador `S2` com classes dos dois lados e restrição bloco/lane

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** classes modulares dos dois lados só são úteis quando combinadas
com restrição local `(block, lane)`. A sombra finita
`(d mod C, m mod C, block, n mod C)` pode compactar o suporte real de produtos
antes de materializar `d*m`.
**Predição:** deve haver `uncovered_actual_cells=0`; se a rota for promissora,
`shadow_ratio_over_baseline < 1` e falsos positivos baixos.
**Critério de Sucesso:** cobertura total, falso positivo baixo e payload de
sombra abaixo do baseline em pelo menos duas escalas.
**Critério de Fracasso:** se a sombra por bloco/lane ainda explodir falsos
positivos ou ficar acima do baseline, descartar `S2` finito como suporte.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_s2_classes_bloco_lane_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_s2_classes_bloco_lane_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** primeiro sinal positivo do item `S2`, ainda diagnóstico.
- `N=10^5, max_prime=13, block_words=4096, C=64`:
  `uncovered_actual_cells=0`,
  `actual_cells=11196`,
  `shadow_cells=11196`,
  `false_positive_ratio_over_actual=0.000000`,
  `shadow_ratio_over_baseline=0.624568`.
- `N=10^6, max_prime=13, C=64, block_words=4096`:
  `uncovered_actual_cells=0`,
  `actual_cells=127405`,
  `shadow_cells=202348`,
  `false_positive_ratio_over_actual=0.588227`,
  `shadow_ratio_over_baseline=1.128148`.
- `N=10^6, max_prime=13, C=64, block_words=8192`:
  `uncovered_actual_cells=0`,
  `actual_cells=88146`,
  `shadow_cells=101654`,
  `false_positive_ratio_over_actual=0.153246`,
  `shadow_ratio_over_baseline=0.566750`.
- `N=10^6, max_prime=13, C=64, block_words=16384`:
  `uncovered_actual_cells=0`,
  `actual_cells=51307`,
  `shadow_cells=51307`,
  `false_positive_ratio_over_actual=0.000000`,
  `shadow_ratio_over_baseline=0.286051`.
- `N=10^7, max_prime=13, block_words=65536, C=64`:
  `uncovered_actual_cells=0`,
  `actual_cells=474915`,
  `shadow_cells=508672`,
  `false_positive_ratio_over_actual=0.071080`,
  `shadow_ratio_over_baseline=0.283486`.
- `N=10^7, max_prime=13, block_words=65536, C=32`:
  `uncovered_actual_cells=0`,
  `actual_cells=249834`,
  `shadow_cells=254336`,
  `false_positive_ratio_over_actual=0.018020`,
  `shadow_ratio_over_baseline=0.141743`.
- `N=10^7, max_prime=13, block_words=65536, C=16`:
  `uncovered_actual_cells=0`,
  `actual_cells=126007`,
  `shadow_cells=127168`,
  `false_positive_ratio_over_actual=0.009214`,
  `shadow_ratio_over_baseline=0.070871`.
- `N=10^7, max_prime=13, block_words=65536, C=8`:
  `uncovered_actual_cells=0`,
  `actual_cells=63085`,
  `shadow_cells=63584`,
  `false_positive_ratio_over_actual=0.007910`,
  `shadow_ratio_over_baseline=0.035436`.
**Status:** 🔁 Promissor diagnóstico / 🧱 Falta multiplicidade
**Motivo:** a restrição bloco/lane transforma a sombra: diferente da sombra
CRT global, ela cobre o suporte real com falsos positivos baixos e payload
abaixo do baseline em `N=10^5`, `10^6` e `10^7`. Porém o teste mede suporte,
não reconstrói multiplicidade módulo 4 nem `pi(N)`.
**Deve repetir?** Sim, agora tentando elevar de suporte para multiplicidade.
**Próximo passo:** calcular multiplicidade módulo 4 dentro de células
`(block, n mod C)` sem enumerar todos os produtos, começando por `C=8,16,32`
e blocos grandes.
**Transferência possível:** a regra "classes globais falham, classes com
bloco/lane funcionam como suporte" pode transferir para bacias CRT e square-clear.

---

## 2026-05-24 — Multiplicidade módulo 4 dentro das células `S2`

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** a célula compacta `(block, n mod C)` carrega multiplicidade
módulo 4 suficiente para reconstruir paridade sem expandir todos os produtos
`d*m`.
**Predição:** se a célula for suficiente, a esparsidade interna será baixa e
o agregado módulo 4 da célula representará os `n` internos com baixo erro.
**Critério de Sucesso:** `sparse_extra_ratio_over_occupied < 0.25` e
`aggregate_mod4_mismatch_ratio < 0.05`.
**Critério de Fracasso:** se células grandes compactarem suporte mas perderem
posição interna, a rota precisa de uma segunda coordenada interna.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_s2_multiplicidade_celulas_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_s2_multiplicidade_celulas_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** a hipótese falhou como gerador direto.
- `N=10^5, max_prime=13, C=64, block_words=1`:
  `group_cells=60735`,
  `sparse_extra_ratio=0.000000`,
  `aggregate_mod4_mismatch_ratio=0.000000`.
  Célula exata, mas payload acima de `baseline_toggle_events=17926`.
- `N=10^5, max_prime=13, C=64, block_words=2`:
  `group_cells=58267`,
  `sparse_extra_ratio=0.175764`,
  `aggregate_mod4_mismatch_ratio=0.081271`.
  Quase preserva suporte, mas ainda acima do baseline e acima do limite de erro.
- `N=10^5, max_prime=13, C=64, block_words=8`:
  `group_cells=40893`,
  `sparse_extra_ratio=1.177229`,
  `aggregate_mod4_mismatch_ratio=0.501589`.
- `N=10^5, max_prime=13, C=64, block_words=4096`:
  `group_cells=11196`,
  `sparse_extra_ratio=109.495645`,
  `aggregate_mod4_mismatch_ratio=0.702264`.
- `N=10^5, max_prime=13, block_words=65536, C=8`:
  `group_cells=2000`,
  `sparse_extra_ratio=156.907302`,
  `aggregate_mod4_mismatch_ratio=0.790994`.
- `N=10^5, max_prime=13, block_words=65536, C=16`:
  `group_cells=3994`,
  `sparse_extra_ratio=156.670355`,
  `aggregate_mod4_mismatch_ratio=0.803326`.
- `N=10^5, max_prime=13, block_words=65536, C=32`:
  `group_cells=7457`,
  `sparse_extra_ratio=146.188870`,
  `aggregate_mod4_mismatch_ratio=0.683247`.
**Status:** ❌ Não promissor como multiplicidade direta / 🔀 Pivotar
**Motivo:** há tradeoff rígido. Células pequenas preservam multiplicidade, mas
o payload volta acima do baseline. Células grandes compactam suporte, mas ficam
extremamente esparsas internamente e perdem posição.
**Deve repetir?** Não como multiplicidade única por célula `(block, n mod C)`.
**Próximo passo:** adicionar uma segunda coordenada interna barata dentro da
célula, por exemplo `floor((n - block_start)/C) mod R`, subword/mini-bloco ou
progressão por inverso modular.
**Transferência possível:** suporte compacto não implica paridade compacta. Em
qualquer frente CRT, medir esparsidade interna antes de promover sombras como
geradores.

---

## 2026-05-24 — Segunda coordenada interna nas células `S2`

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** adicionar uma coordenada interna barata
`inner=floor((n-block_start)/C) mod R` à célula `(block, n mod C)` recupera
multiplicidade módulo 4 sem voltar ao payload exato de eventos.
**Predição:** deve existir um `R` com baixa esparsidade, baixo erro de
agregado módulo 4 e `cell_ratio_over_baseline < 1`.
**Critério de Sucesso:** `sparse_extra_ratio<0.25`,
`aggregate_mod4_mismatch_ratio<0.05` e `cell_ratio_over_baseline<1`.
**Critério de Fracasso:** se a multiplicidade só for recuperada quando a célula
vira posição/evento exato, a coordenada interna linear deve ser abandonada.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_s2_celula_coordenada_interna_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_s2_celula_coordenada_interna_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** falhou como rota de multiplicidade compacta.
- `N=10^5, max_prime=13, C=64, block_words=4096, R=2`:
  `sparse_extra_ratio=73.486902`,
  `aggregate_mod4_mismatch_ratio=0.642760`,
  `cell_ratio_over_baseline=0.842073`.
- `N=10^5, max_prime=13, C=64, block_words=4096, R=4`:
  `sparse_extra_ratio=46.058994`,
  `aggregate_mod4_mismatch_ratio=0.558311`,
  `cell_ratio_over_baseline=1.063929`.
- `N=10^5, max_prime=13, C=64, block_words=4096, R=32`:
  `sparse_extra_ratio=9.120573`,
  `aggregate_mod4_mismatch_ratio=0.423627`,
  `cell_ratio_over_baseline=1.823831`.
- `N=10^5, max_prime=13, C=64, block_words=4096, R=128`:
  `sparse_extra_ratio=2.429588`,
  `aggregate_mod4_mismatch_ratio=0.266123`,
  `cell_ratio_over_baseline=2.403213`.
- Controle `N=10^5, max_prime=13, C=64, block_words=2, R=2`:
  `sparse_extra_ratio=0.000000`,
  `aggregate_mod4_mismatch_ratio=0.000000`,
  `cell_ratio_over_baseline=3.388096`.
**Status:** ❌ Não promissor / 🔀 Pivotar
**Motivo:** a segunda coordenada reduz esparsidade apenas aumentando o payload.
Quando recupera multiplicidade perfeita, a célula equivale a posição/evento
exato e custa `3.388x` do baseline.
**Deve repetir?** Não com coordenada interna linear simples.
**Próximo passo:** testar identidade local por inverso/divisor: dado `n` no
suporte compacto, contar apenas os divisores `d` da família que dividem `n`,
com restrições de classe, sem enumerar todos os pares `d*m`.
**Transferência possível:** subdivisão regular de célula pode parecer
promissora no suporte, mas falha se não medir multiplicidade antes.

---

## 2026-05-24 — Divisor local/inverso sobre suporte `S2`

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** se uma rota `S2` fornece suporte compacto, a multiplicidade
módulo 4 pode ser reconstruída por posição `n` contando apenas divisores locais
`d | n`, com `d` e `n/d` no domínio reduzido, abaixo do custo de enumerar pares.
**Predição:** mesmo excluindo o custo de localizar o suporte, o modelo-oráculo
deve ficar abaixo de `baseline_toggle_events`.
**Critério de Sucesso:** `oracle_model_ratio_over_events < 1` em pelo menos
duas escalas e corretude `pi(N)` preservada.
**Critério de Fracasso:** `divisor_items_ratio_over_pairs ~= 1` ou
`oracle_model_ratio_over_events > 1` em escala crescente.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_s2_divisor_inverso_local_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_s2_divisor_inverso_local_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** a identidade local é correta, mas falha como compressão.
- `N=10^5, max_prime=13`:
  `pi_obtido=9592`,
  `baseline_toggle_events=17926`,
  `direct_pair_visits_for_support=60735`,
  `support_positions=19181`,
  `divisor_enum_items=60735`,
  `oracle_model_ratio_over_events=3.475287`,
  `full_with_support_generation_ratio=6.863383`.
- `N=10^6, max_prime=13`:
  `pi_obtido=78498`,
  `baseline_toggle_events=179363`,
  `direct_pair_visits_for_support=692228`,
  `support_positions=191808`,
  `divisor_enum_items=692228`,
  `oracle_model_ratio_over_events=3.946483`,
  `full_with_support_generation_ratio=7.805852`.
- `N=10^7, max_prime=13`:
  `pi_obtido=664579`,
  `baseline_toggle_events=1794348`,
  `direct_pair_visits_for_support=7769367`,
  `support_positions=1918081`,
  `divisor_enum_items=7769367`,
  `oracle_model_ratio_over_events=4.416990`,
  `full_with_support_generation_ratio=8.746901`.
**Status:** ❌ Não funcionou / 🔀 Pivotar
**Motivo:** a reconstrução por divisores é o dual exato da enumeração de pares:
`divisor_enum_items` ficou igual a `direct_pair_visits_for_support` nas três
escalas. Além disso, como `d=1` pertence ao domínio reduzido, todo candidato
reduzido `n` tem representação trivial `1*n`; logo `support_positions` coincide
com `reduced_value_count`. O suporte compacto de células não é filtro
posicional.
**Deve repetir?** Não como enumeração local de divisores individuais.
**Próximo passo:** abandonar suporte `S2` como filtro posicional. Se a frente
continuar, ela precisa calcular multiplicidade em agregado por classes sem
enumerar divisores, ou voltar para geração direta de toggles por máscaras de
progressão/lane nas formas quadráticas.
**Transferência possível:** em outras frentes CRT, distinguir suporte de célula
de suporte posicional antes de tratar uma sombra compacta como ganho real.

---

## 2026-05-24 — Recorrência multiplicativa em roda Euler

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** depois da falha da enumeração local de divisores, calcular as
funções de caracteres por recorrência multiplicativa apenas no domínio reduzido
da roda, usando Euler/SPF, pode ficar abaixo do baseline de eventos Atkin/CRT.
**Predição:** se a granularidade "um candidato reduzido uma vez" for suficiente,
`total_model_ratio_over_events < 1`; se só o número de candidatos ficar perto
do baseline, mas o custo por candidato for alto, a rota deve ser controle, não
motor principal.
**Critério de Sucesso:** corretude `pi(N)` em duas escalas e
`total_model_ratio_over_events < 1`.
**Critério de Fracasso:** `total_model_ratio_over_events > 1` mesmo quando
`reduced_candidate_ratio_over_events` estiver próximo de 1.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_euler_wheel_recurrence_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_euler_wheel_recurrence_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** correto, mas não competitivo.
- `N=10^5, max_prime=13`:
  `pi_obtido=9592`,
  `reduced_value_count=19181`,
  `baseline_toggle_events=17926`,
  `euler_product_marks=9594`,
  `total_model_ratio_over_events=5.884972`,
  `reduced_candidate_ratio_over_events=1.070010`.
- `N=10^6, max_prime=13`:
  `pi_obtido=78498`,
  `reduced_value_count=191808`,
  `baseline_toggle_events=179363`,
  `euler_product_marks=113315`,
  `total_model_ratio_over_events=5.978658`,
  `reduced_candidate_ratio_over_events=1.069384`.
- `N=10^7, max_prime=13`:
  `pi_obtido=664579`,
  `reduced_value_count=1918081`,
  `baseline_toggle_events=1794348`,
  `euler_product_marks=1253507`,
  `total_model_ratio_over_events=6.043369`,
  `reduced_candidate_ratio_over_events=1.068957`.
- `N=10^6, max_prime=23`:
  `pi_obtido=78498`,
  `reduced_value_count=163586`,
  `baseline_toggle_events=159809`,
  `euler_product_marks=85096`,
  `total_model_ratio_over_events=5.650627`,
  `reduced_candidate_ratio_over_events=1.023634`.
- `N=10^7, max_prime=23`:
  `pi_obtido=664579`,
  `reduced_value_count=1635877`,
  `baseline_toggle_events=1598568`,
  `euler_product_marks=971306`,
  `total_model_ratio_over_events=5.724302`,
  `reduced_candidate_ratio_over_events=1.023339`.
**Status:** ❌ Não funcionou como motor / 🔁 Útil como controle
**Motivo:** uma visita por candidato reduzido quase empata o baseline
(`1.02x` a `1.07x`), mas SPF/recorrência/caracteres por candidato elevam o
modelo para `5.65x` a `6.04x`. A técnica também é conhecida como crivo linear
restrito à roda, então não deve ser tratada como original.
**Deve repetir?** Não como motor escalar por candidato. Repetir apenas se a
recorrência for bit-paralela por palavra ou usada como verificador.
**Próximo passo:** voltar para máscaras por word/lane nas formas quadráticas:
produzir `lane_mask` de paridade por bloco e classe residual sem visitar cada
candidato `n` e sem SPF por candidato.
**Transferência possível:** em outras frentes, "uma visita por candidato" pode
ser um controle inferior útil; se a computação por candidato exige várias
operações escalares, provavelmente não vence um bitmap/máscara bem estruturado.

---

## 2026-05-25 — Lane mask por bitsets das formas quadráticas

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** a paridade Atkin por bloco pode ser gerada por máscaras densas
dos conjuntos quadráticos, sem visitar cada par `(x,y)`, sem divisores e sem
SPF:
`4x^2+y^2` e `3x^2+y^2` como shifts do bitset `{y^2}`, e `3x^2-y^2` como
reverso de janela do bitset `{y^2:y<x}`.
**Predição:** a contagem `pi(N)` e `odd_targets_before_square_clear` devem
coincidir com os validadores anteriores; para ser promissor, o modelo de
palavras deve ficar abaixo do baseline de eventos.
**Critério de Sucesso:** `pi(N)` correto em três escalas,
`quadratic_mask_applications << baseline_toggle_events` e
`word_model_ratio_over_events < 1`.
**Critério de Fracasso:** corretude preservada, mas custo por máscara densa
faz `word_model_ratio_over_events > 1` de forma estável.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_quadratic_bitset_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_quadratic_bitset_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** correto, mas não competitivo com máscaras densas.
- `N=10^5, max_prime=13, block_words=4096`:
  `pi_obtido=9592`,
  `baseline_toggle_events=17926`,
  `quadratic_mask_applications=562`,
  `quadratic_word_ops_model=2301952`,
  `odd_targets_before_square_clear=9862`,
  `mask_app_ratio_over_events=0.031351`,
  `word_model_ratio_over_events=128.675722`.
- `N=10^6, max_prime=13, block_words=4096`:
  `pi_obtido=78498`,
  `baseline_toggle_events=179363`,
  `quadratic_mask_applications=4338`,
  `quadratic_word_ops_model=17768448`,
  `odd_targets_before_square_clear=81065`,
  `mask_app_ratio_over_events=0.024186`,
  `word_model_ratio_over_events=99.325535`.
- `N=10^7, max_prime=13, block_words=4096`:
  `pi_obtido=664579`,
  `baseline_toggle_events=1794348`,
  `quadratic_mask_applications=103878`,
  `quadratic_word_ops_model=425484288`,
  `odd_targets_before_square_clear=685392`,
  `mask_app_ratio_over_events=0.057892`,
  `word_model_ratio_over_events=237.385970`.
- Variação `N=10^6`:
  `block_words=64` deu `word_model_ratio_over_events=70.997374`;
  `256` deu `73.456209`;
  `1024` deu `81.673021`;
  `4096` deu `99.325535`.
**Status:** ❌ Não funcionou como motor / 🔁 Identidade útil
**Motivo:** a identidade de máscaras é correta e reduz o número de unidades
matemáticas (`quadratic_mask_applications`) muito abaixo dos eventos. Porém
cada aplicação toca muitas palavras do bloco. O custo denso por máscara supera
o baseline por uma a duas ordens de grandeza.
**Deve repetir?** Não como shift denso de bloco inteiro.
**Próximo passo:** transformar `{y^2}` em máscara esparsa/fatorada por lanes:
aplicar apenas chunks/palavras com suporte ou usar convolução/transformada em
chunks pequenos reutilizáveis, preservando a identidade sem tocar todo o bloco
por `x`.
**Transferência possível:** em outras frentes, medir separadamente quantidade
de máscaras e custo de aplicação. Poucas máscaras densas podem ser piores que
muitos eventos escalares.

---

## 2026-05-25 — Chunks esparsos/fatorados de `{y²}`

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** transformar `{y²}` em chunks esparsos e aplicar apenas onde há
suporte pode preservar a identidade quadrática sem tocar todo o bloco por `x`.
Uma versão fatorada por `row_mask` CRT deve evitar também aplicar quadrados que
seriam removidos pelo filtro primorial.
**Predição:** chunks crus devem melhorar contra o shift denso, mas ainda ficar
acima do baseline; chunks por `row_mask` CRT podem aproximar ou ficar abaixo de
`baseline_toggle_events`.
**Critério de Sucesso:** `pi(N)` correto, `word_model_ratio_over_events < 1`
em `10^6` e `10^7`, e `storage_ratio_over_events < 1` para sustentar ganho
estrutural.
**Critério de Fracasso:** se a razão tende a `1` e o armazenamento fica acima
do baseline, a técnica é apenas troca de representação, não ganho assintótico.
**Implementação/Teste:** criados e executados:
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_quadratic_chunks_v1.py`
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1.py`
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_quadratic_chunks_v1.py`
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** a versão crua melhorou muito contra shift denso, mas não
competiu; a versão CRT ficou ligeiramente abaixo dos eventos, porém com
armazenamento alto.
- Chunks crus, `N=10^6, max_prime=13, chunk_words=1`:
  `pi_obtido=78498`,
  `sparse_chunk_applications=1009406`,
  `baseline_toggle_events=179363`,
  `word_model_ratio_over_events=5.889085`.
- Chunks CRT, `N=10^5, max_prime=13, chunk_words=1`:
  `pi_obtido=9592`,
  `row_chunk_storage=43807`,
  `row_chunk_applications=17543`,
  `baseline_toggle_events=17926`,
  `word_model_ratio_over_events=0.978634`,
  `storage_ratio_over_events=2.443769`.
- Chunks CRT, `N=10^6, max_prime=13, chunk_words=1`:
  `pi_obtido=78498`,
  `row_chunk_storage=443239`,
  `row_chunk_applications=178141`,
  `baseline_toggle_events=179363`,
  `word_model_ratio_over_events=0.993187`,
  `storage_ratio_over_events=2.471184`.
- Chunks CRT, `N=10^7, max_prime=13, chunk_words=1`:
  `pi_obtido=664579`,
  `row_chunk_storage=4443809`,
  `row_chunk_applications=1790531`,
  `baseline_toggle_events=1794348`,
  `word_model_ratio_over_events=0.997873`,
  `storage_ratio_over_events=2.476559`.
- Chunks CRT, `N=10^7, max_prime=23, chunk_words=1`:
  `pi_obtido=664579`,
  `row_chunk_storage=3960043`,
  `row_chunk_applications=1595506`,
  `baseline_toggle_events=1598568`,
  `word_model_ratio_over_events=0.998085`,
  `storage_ratio_over_events=2.477244`.
- Variação `N=10^7, max_prime=13`:
  `chunk_words=2` deu `word_model_ratio_over_events=1.989934`;
  `4` deu `3.963581`;
  `8` deu `7.851538`.
**Status:** 🔁 Promissor fraco / 🧱 Bloqueado por armazenamento e margem
**Motivo:** a fatoração por `row_mask` CRT é a primeira rota desta fase que
preserva corretude e fica abaixo do número de eventos em três escalas, mas a
margem encolhe com `N` e o armazenamento fica em `~2.47x` os eventos. Isso
sugere compressão local por colisões de quadrados na mesma palavra, não ganho
assintótico.
**Deve repetir?** Sim, apenas com compressão adicional por periodicidade em
`x mod active_modulus` ou por agenda de classes; não repetir a lista plana
por `(forma,x)`.
**Próximo passo:** agrupar linhas com mesmo `row_mask` e mesma classe de shift
quadrático, aplicando chunks por agenda de classes de `x` em vez de uma lista
por `x`.
**Transferência possível:** a distinção entre suporte cru e suporte filtrado
pela roda é transferível para square-clear e bacias CRT; aplicar a roda antes
da máscara é essencial.

---

## 2026-05-25 — Agenda por classes periódicas de `x`

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** agrupar linhas por
`(forma, x mod active_modulus, shift_quadratico mod chunk_bits, chunks)` e
acumular contribuições numa agenda de máscaras de palavra pode reduzir
armazenamento e aplicações contra a lista plana `(forma,x)`.
**Predição:** se a periodicidade for explorável nas escalas atuais,
`class_storage_ratio_over_events < 1` e `agenda_input_ratio_over_events <= 0.8`.
**Critério de Sucesso:** `pi(N)` correto em `10^6` e `10^7`,
`agenda_input_ratio_over_events <= 0.8`, `class_storage_ratio_over_events < 1`.
**Critério de Fracasso:** se a classe efetiva exigir
`x mod lcm(active_modulus, chunk_bits)` maior que `sqrt(N)`, a maioria dos `x`
continua única e a compressão não aparece.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_agenda_classes_x_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_agenda_classes_x_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** correto, mas a compressão de classes é insuficiente.
- `N=10^5, max_prime=13, chunk_words=1`:
  `pi_obtido=9592`,
  `flat_row_chunk_storage=43807`,
  `class_group_count=767`,
  `class_chunk_storage=42214`,
  `agenda_chunk_inputs=17543`,
  `agenda_word_xor_ops=17664`,
  `agenda_nonzero_word_masks=1563`,
  `class_storage_ratio_over_flat=0.963636`,
  `class_storage_ratio_over_events=2.354903`,
  `agenda_input_ratio_over_events=0.978634`,
  `nonzero_word_ratio_over_events=0.087192`.
- `N=10^6, max_prime=13, chunk_words=1`:
  `pi_obtido=78498`,
  `flat_row_chunk_storage=443239`,
  `class_group_count=2470`,
  `class_chunk_storage=436832`,
  `agenda_chunk_inputs=178141`,
  `agenda_word_xor_ops=178545`,
  `agenda_nonzero_word_masks=15605`,
  `class_storage_ratio_over_flat=0.985545`,
  `class_storage_ratio_over_events=2.435463`,
  `agenda_input_ratio_over_events=0.993187`,
  `nonzero_word_ratio_over_events=0.087002`.
- `N=10^7, max_prime=13, chunk_words=1`:
  `pi_obtido=664579`,
  `flat_row_chunk_storage=4443809`,
  `class_group_count=7436`,
  `class_chunk_storage=4096190`,
  `agenda_chunk_inputs=1790531`,
  `agenda_word_xor_ops=1791734`,
  `agenda_nonzero_word_masks=155595`,
  `class_storage_ratio_over_flat=0.921775`,
  `class_storage_ratio_over_events=2.282829`,
  `agenda_input_ratio_over_events=0.997873`,
  `agenda_word_xor_ratio_over_events=0.998543`,
  `nonzero_word_ratio_over_events=0.086714`.
**Status:** ⚠️ Inconclusivo como ponte / 🔀 Pivotar granularidade
**Motivo:** a etapa final de word masks é compacta (`~8.7%` dos eventos), mas
os inputs da agenda continuam colados no baseline. O período efetivo é
`lcm(active_modulus, chunk_bits)`. Para `N=10^7`, `active_modulus=420`,
`chunk_bits=64`, então `L=6720`, enquanto `sqrt(N)=3162`; quase não há repetição
real de classe de shift.
**Deve repetir?** Não como agrupamento simples com lista explícita de `x`.
**Próximo passo:** substituir a lista de `x` por progressões quadráticas:
para cada classe `x0 mod L`, representar `x=x0+kL` e aplicar destinos
`base(x)+chunk_start` por recorrência de segunda diferença em words/lanes.
**Transferência possível:** sempre que uma classe depende de duas periodicidades,
medir `lcm` contra a escala efetiva antes de esperar compressão.

---

## 2026-05-25 — Progressões quadráticas `x=x0+kL`

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** substituir a lista explícita de `x` por runs
`x=x0+kL`, com `L=lcm(active_modulus, chunk_bits)`, e aplicar `c*x^2` por
recorrência de segunda diferença pode reduzir a agenda antes dos chunks.
**Predição:** se houver runs longos, `multi_term_ratio` deve crescer e
`progression_input_ratio_over_events` deve cair abaixo do modelo por lista.
**Critério de Sucesso:** `pi(N)` correto, `multi_term_ratio > 0.3` e
`progression_input_ratio_over_events <= 0.8`.
**Critério de Fracasso:** se a recorrência apenas comprimir a descrição dos `x`,
mas cada termo continuar aplicando seus chunks, a razão de inputs ficará
próxima de `1`.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_progressao_quadratica_x_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_progressao_quadratica_x_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** correto, mas não reduz inputs de chunks.
- `N=10^5, max_prime=13, chunk_words=1`:
  `pi_obtido=9592`,
  `root=316`,
  `effective_period_lcm=960`,
  `progression_group_count=788`,
  `singleton_run_count=788`,
  `multi_term_progression_terms=0`,
  `progression_input_ratio_over_events=0.978634`,
  `storage_ratio_over_events=2.443769`.
- `N=10^6, max_prime=13, chunk_words=1`:
  `pi_obtido=78498`,
  `root=1000`,
  `effective_period_lcm=6720`,
  `progression_group_count=2498`,
  `singleton_run_count=2498`,
  `multi_term_progression_terms=0`,
  `progression_input_ratio_over_events=0.993187`,
  `storage_ratio_over_events=2.471184`.
- `N=10^7, max_prime=13, chunk_words=1`:
  `pi_obtido=664579`,
  `root=3162`,
  `effective_period_lcm=6720`,
  `progression_group_count=7903`,
  `singleton_run_count=7903`,
  `multi_term_progression_terms=0`,
  `progression_input_ratio_over_events=0.997873`,
  `progression_word_xor_ratio_over_events=0.998543`,
  `nonzero_word_ratio_over_events=0.086714`,
  `storage_ratio_over_events=2.476559`.
- Controle `N=10^7, max_prime=5, chunk_words=1`:
  `pi_obtido=664579`,
  `root=3162`,
  `effective_period_lcm=960`,
  `progression_group_count=4601`,
  `singleton_run_count=3161`,
  `progression_terms=7904`,
  `multi_term_progression_terms=4743`,
  `multi_term_ratio=0.600076`,
  `progression_input_ratio_over_events=0.996889`,
  `progression_word_xor_ratio_over_events=0.997906`,
  `nonzero_word_ratio_over_events=0.063558`,
  `storage_ratio_over_events=1.200239`.
**Status:** ❌ Não funcionou como redução de inputs / 🔁 Correto como gerador
por recorrência
**Motivo:** a recorrência de segunda diferença funciona e preserva `pi(N)`.
Mas, mesmo quando existem runs multi-termo (`max_prime=5`), cada termo ainda
aplica seus chunks. Portanto a descrição dos `x` compacta, mas o trabalho
principal não.
**Deve repetir?** Não nesta granularidade.
**Próximo passo:** aplicar a recorrência no nível dos destinos de word/chunk:
para cada progressão e chunk fixo, estudar a sequência quadrática de `word_idx`
atingidos e tentar acumular por diferenças em words, pulando termos fora do
bloco.
**Transferência possível:** progressão que comprime índice não implica
compressão de trabalho; é preciso medir os inputs gerados pela progressão.

---

## 2026-05-25 — Recorrência no nível de `word_idx`

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** aplicar a recorrência de segunda diferença diretamente nos
destinos globais `word_idx` por `(progressão, chunk)` pode pular termos fora
do domínio e reduzir a agenda antes de materializar o bitmap por bloco.
**Predição:** se a sequência quadrática de destinos for compressível,
`scheduled_ratio_over_events <= 0.8`, `range_query_ratio_over_events < 1` e
`word_xor_ratio_over_events` deve ficar bem abaixo do baseline.
**Critério de Sucesso:** `pi(N)` correto, `scheduled_ratio_over_events <= 0.8`
em `10^7`, `range_query_ratio_over_events < 1` e manutenção do bitmap em
palavras sem emitir lista de primos.
**Critério de Fracasso:** se a recorrência apenas trocar a ordem da agenda e
os termos agendados continuarem próximos de `baseline_toggle_events`, a rota
não reduz o limite estrutural.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_progressao_wordidx_v1.py`.
A agenda foi invertida: cada `(progressão, chunk)` calcula a faixa global de
`k` que cruza `[0,N]`, gera `word_idx` por segunda diferença e acumula XOR em
word masks por bloco.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_progressao_wordidx_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** correto em todas as escalas testadas, mas não reduziu a agenda
principal.
- `N=10^5, max_prime=13`:
  `pi_obtido=9592`,
  `baseline_toggle_events=17926`,
  `range_queries=43807`,
  `scheduled_chunk_terms=17540`,
  `destination_word_xor_ops=17664`,
  `destination_nonzero_word_masks=1563`,
  `range_query_ratio_over_events=2.443769`,
  `scheduled_ratio_over_events=0.978467`.
- `N=10^6, max_prime=13`:
  `pi_obtido=78498`,
  `baseline_toggle_events=179363`,
  `range_queries=443239`,
  `scheduled_chunk_terms=178129`,
  `destination_word_xor_ops=178545`,
  `destination_nonzero_word_masks=15605`,
  `range_query_ratio_over_events=2.471184`,
  `scheduled_ratio_over_events=0.993120`.
- `N=10^7, max_prime=13`:
  `pi_obtido=664579`,
  `baseline_toggle_events=1794348`,
  `range_queries=4443809`,
  `empty_range_queries=2653375`,
  `range_pruned_chunk_terms=2653375`,
  `scheduled_chunk_terms=1790434`,
  `destination_word_xor_ops=1791734`,
  `destination_nonzero_word_masks=155595`,
  `range_query_ratio_over_events=2.476559`,
  `scheduled_ratio_over_events=0.997819`,
  `word_xor_ratio_over_events=0.998543`,
  `nonzero_word_ratio_over_events=0.086714`.
- `N=10^7, max_prime=23`:
  `pi_obtido=664579`,
  `baseline_toggle_events=1598568`,
  `range_queries=3960043`,
  `scheduled_chunk_terms=1595422`,
  `destination_word_xor_ops=1596477`,
  `range_query_ratio_over_events=2.477244`,
  `scheduled_ratio_over_events=0.998032`.
- Controle `N=10^7, max_prime=5`:
  `pi_obtido=664579`,
  `progression_chunk_storage=2941040`,
  `implicit_chunk_terms=6029565`,
  `scheduled_chunk_terms=2442615`,
  `range_query_ratio_over_events=1.200239`,
  `scheduled_ratio_over_events=0.996832`,
  `nonzero_word_ratio_over_events=0.063558`.
**Status:** ❌ Não funcionou como redução assintótica / 🔁 Útil como
diagnóstico de granularidade
**Motivo:** a recorrência em `word_idx` remove a dependência do bloco e poda
aproximadamente `59,7%` dos termos implícitos, mas a poda exige consultar
todos os chunks armazenados (`~2.47x` o baseline em `max_prime=13`) e os
termos agendados continuam praticamente iguais aos eventos Atkin. O dado mais
promissor permanece após XOR: apenas `~8,7%` dos eventos viram word masks
finais.
**Deve repetir?** Não como iteração termo-a-termo por `(progressão, chunk)`.
**Próximo passo:** calcular paridade diretamente por palavra destino:
para cada intervalo de 64 lanes, contar pré-imagens quadráticas de
`c*(x0+kL)^2 + y²` usando limites quadráticos/floor-sqrt ou resíduos locais,
produzindo `lane_mask` sem emitir cada `scheduled_chunk_term`.
**Transferência possível:** em outras frentes, a métrica importante é separar
`range_queries`, termos agendados e máscaras finais; compressão só no último
nível não garante ganho se a agenda anterior continua granular demais.

## Exploração Proativa

**Resultado obtido:** a agenda global por `word_idx` é correta, mas os termos
agendados continuam `~1x` o baseline; a única compactação forte está na
camada final de word masks.

**3 perguntas que ninguém fez:**

1. A paridade de representações por palavra pode ser computada como contagem
   de pontos de uma parábola em intervalos curtos, usando apenas diferenças de
   `floor(sqrt(.))` por lane?
2. A sequência de `word_idx` por progressão tem distribuição com baixa
   entropia condicional quando vista modulo pequenos produtos CRT, permitindo
   uma tabela de transições em vez de eventos?
3. Do ponto de vista de teoria da informação, o limite real é a entropia dos
   `155595` word masks finais, não os `1790434` eventos; existe um código
   aritmético/transformada que preserve XOR diretamente nesse alfabeto?

**Conexão inesperada mais promissora:** contar pré-imagens de uma sequência
quadrática dentro de intervalos de 64 posições, análogo a uma consulta de
alcance em curva discreta.
**Por que pode ser real (não apenas analogia vaga):** a saída final já mostra
suporte de palavras `~0.087x` do baseline; se a lane mask de cada palavra for
obtida por contagem/paridade agregada, esse suporte vira a unidade de trabalho.
**Teste mínimo para verificar:** implementar um protótipo lento por palavra
destino que, para uma pequena escala, resolva as desigualdades quadráticas de
`k` por forma/chunk e compare a lane mask agregada contra o bitmap Atkin.
**Custo estimado:** médio.

---

## 2026-05-25 — Consultas de paridade por palavra destino

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** se a unidade de trabalho for
`(progressão, chunk, word_idx destino)`, então a `lane_mask` de uma palavra
pode ser reconstruída por desigualdades quadráticas, abrindo caminho para
paridade agregada sem emitir cada termo Atkin.
**Predição:** o protótipo deve reproduzir `pi(N)`. Para ser promissor como
algoritmo, `word_query_ratio_over_events` deveria se aproximar de
`destination_nonzero_word_masks/baseline`, idealmente `<=0.15` em `10^7`.
**Critério de Sucesso:** `pi(N)` correto, `word_query_ratio_over_events <=0.15`
em `10^7`, e `word_preimage_terms` menor que `baseline_toggle_events`.
**Critério de Fracasso:** se as consultas por palavra coincidirem com a agenda
termo-a-termo, a identidade é correta, mas a versão ingênua não reduz a
granularidade.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_word_parity_queries_v1.py`.
O protótipo calcula quais `k` podem atingir cada palavra por desigualdade
quadrática e monta a `lane_mask` por enumeração residual das pré-imagens dentro
da palavra.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_word_parity_queries_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** correto, mas a unidade de consulta por palavra não comprimiu o
trabalho antes do XOR.
- `N=10^5, max_prime=13`:
  `pi_obtido=9592`,
  `baseline_toggle_events=17926`,
  `word_range_queries=17664`,
  `word_preimage_terms=17664`,
  `destination_nonzero_word_masks=1563`,
  `word_query_ratio_over_events=0.985384`,
  `nonzero_word_ratio_over_events=0.087192`.
- `N=10^6, max_prime=13`:
  `pi_obtido=78498`,
  `baseline_toggle_events=179363`,
  `word_range_queries=178545`,
  `word_preimage_terms=178545`,
  `destination_nonzero_word_masks=15605`,
  `word_query_ratio_over_events=0.995439`,
  `nonzero_word_ratio_over_events=0.087002`.
- `N=10^7, max_prime=13`:
  `pi_obtido=664579`,
  `baseline_toggle_events=1794348`,
  `word_range_queries=1791734`,
  `word_preimage_terms=1791734`,
  `word_query_xor_ops=1791734`,
  `destination_nonzero_word_masks=155595`,
  `word_query_ratio_over_events=0.998543`,
  `nonzero_word_ratio_over_events=0.086714`.
- Controle `N=10^5, max_prime=5`:
  `pi_obtido=9592`,
  `baseline_toggle_events=24465`,
  `word_range_queries=23958`,
  `word_preimage_terms=23958`,
  `destination_nonzero_word_masks=1563`,
  `word_query_ratio_over_events=0.979277`,
  `nonzero_word_ratio_over_events=0.063887`.
- Red team operacional `N=10^6, max_prime=5`:
  `pi_obtido=78498`,
  `baseline_toggle_events=244932`,
  `word_range_queries=183758337`,
  `nonempty_word_queries=243314`,
  `word_preimage_terms=243314`,
  `destination_nonzero_word_masks=15614`,
  `word_query_ratio_over_events=750.242259`,
  `nonempty_word_query_ratio_over_events=0.993394`,
  `nonzero_word_ratio_over_events=0.063748`.
  A versão ingênua varre palavras atravessadas por progressões multi-termo e
  fica muito pior que a agenda termo-a-termo.
**Status:** ❌ Não funcionou como redução operacional / 🔁 Identidade correta
para próxima fórmula
**Motivo:** a paridade por palavra reconstrói o bitmap e preserva `pi(N)`.
Porém, sem fórmula fechada para a `lane_mask`, a consulta por palavra apenas
repete a granularidade da agenda termo-a-termo. Em `max_prime=13`, os runs são
singleton até `10^7`, então não há pré-imagens a agregar.
**Deve repetir?** Não como varredura de palavras e enumeração de `k`.
**Próximo passo:** tentar uma função fechada de paridade por lane:
`P(word,lane,classe) = paridade de soluções quadráticas restritas por
row_mask CRT`, usando resíduos quadráticos/floor-sqrt antes de integrar ao
crivo completo.
**Transferência possível:** a técnica é útil como verificador local para
qualquer fórmula futura de lane mask: a fórmula precisa bater bit a bit contra
este protótipo em palavras escolhidas antes de ser promovida.

---

## 2026-05-26 — Fórmula inversa local para `lane_mask`

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** a `lane_mask` de uma palavra pode ser calculada sem iterar `k`,
invertendo as formas Atkin por lane: para cada `n = 64*word + lane` e `y²`
vivo no chunk, resolver `x²=(n-y²)/4`, `x²=(n-y²)/3` ou `x²=(n+y²)/3`, e
checar se `x` pertence à progressão `x=x0+kL`.
**Predição:** a fórmula deve bater bit a bit contra a agenda de palavra e
reproduzir `pi(N)`. Para ser promissora como motor, precisaria reduzir
`inverse_y_square_ratio_over_events` para abaixo de `1`.
**Critério de Sucesso:** `pi(N)` correto, `reference_mismatches=0` em
amostras, `inverse_y_square_ratio_over_events < 1` e
`inverse_sqrt_ratio_over_events < 0.2`.
**Critério de Fracasso:** se a fórmula for exata, mas trocar cada evento por
dezenas de checagens de lane/y², ela vira apenas oráculo de validação local.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_formula_inversa_v1.py`.
O teste reconstrói o bitmap por palavra, usa ground truth `pi(N)` e, em
`10^5`, compara bit a bit contra a agenda anterior.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_formula_inversa_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** a fórmula é exata, mas operacionalmente pior que a agenda.
- `N=10^5, max_prime=13`:
  `pi_obtido=9592`,
  `reference_mismatches=0`,
  `baseline_toggle_events=17926`,
  `inverse_word_queries=17664`,
  `inverse_y_square_checks=1164457`,
  `inverse_progression_residue_survivors=17926`,
  `inverse_sqrt_checks=17926`,
  `inverse_hits=17926`,
  `destination_nonzero_word_masks=1563`,
  `inverse_y_square_ratio_over_events=64.959110`,
  `inverse_sqrt_ratio_over_events=1.000000`,
  `inverse_hit_ratio_over_events=1.000000`.
- `N=10^6, max_prime=13`:
  `pi_obtido=78498`,
  `baseline_toggle_events=179363`,
  `inverse_word_queries=178545`,
  `inverse_y_square_checks=11537664`,
  `inverse_progression_residue_survivors=179363`,
  `inverse_sqrt_checks=179363`,
  `inverse_hits=179363`,
  `destination_nonzero_word_masks=15605`,
  `inverse_y_square_ratio_over_events=64.325775`,
  `inverse_sqrt_ratio_over_events=1.000000`.
- `N=10^7, max_prime=13`:
  `pi_obtido=664579`,
  `baseline_toggle_events=1794348`,
  `inverse_word_queries=1791734`,
  `inverse_y_square_checks=115021248`,
  `inverse_progression_residue_survivors=1794348`,
  `inverse_sqrt_checks=1794348`,
  `inverse_hits=1794348`,
  `destination_nonzero_word_masks=155595`,
  `inverse_word_query_ratio_over_events=0.998543`,
  `inverse_y_square_ratio_over_events=64.101974`,
  `inverse_sqrt_ratio_over_events=1.000000`,
  `nonzero_word_ratio_over_events=0.086714`.
- Controle `N=10^5, max_prime=5`:
  `pi_obtido=9592`,
  `baseline_toggle_events=24465`,
  `inverse_y_square_checks=1604011`,
  `inverse_progression_residue_survivors=24465`,
  `inverse_sqrt_checks=24465`,
  `inverse_hits=24465`,
  `inverse_y_square_ratio_over_events=65.563499`.
**Status:** ❌ Não funcionou como motor / 🔁 Oráculo local correto
**Motivo:** a fórmula elimina a enumeração de `k` e o filtro
`x² ≡ x0² (mod L)` derruba `isqrt` para `1x` o baseline, mas ainda introduz
varredura de `64` lanes por palavra e checagem de `y²` por lane. O valor
`inverse_hits/baseline=1` é um bom controle de corretude, mas também mostra
que ainda estamos recuperando evento por evento.
**Deve repetir?** Não nessa forma escalar lane/y².
**Próximo passo:** substituir a inversão escalar por congruência direta de
lanes, pré-computando onde `n ≡ y² + c*x0² (mod cL)` ou
`n ≡ c*x0² - y² (mod cL)`.
**Transferência possível:** a fórmula inversa serve como oráculo bit a bit
para validar qualquer futura tabela modular, transformada CRT ou compressão de
lane masks.

## Exploração Proativa

**Resultado obtido:** existe fórmula inversa exata por lane; o filtro
`x² ≡ x0² (mod L)` reduz `isqrt` para `1x` o baseline, mas a versão escalar
ainda custa `~64x` checagens de `y²` por evento.

**3 perguntas que ninguém fez:**

1. A condição "quociente é quadrado" pode ser substituída por uma cascata de
   resíduos quadráticos pequenos que zere quase todos os lanes antes de
   `isqrt`?
2. A igualdade `inverse_hits = baseline_toggle_events` permite construir um
   checksum algébrico por bloco para detectar erro sem materializar todos os
   eventos?
3. Visto como problema de circuitos, existe uma rede booleana pequena para
   calcular `is_square((n±y²)/c)` em 64 lanes usando apenas masks modulares?

**Conexão inesperada mais promissora:** congruência direta por `cL`, porque
ela remove a varredura de 64 lanes sem alterar a semântica dos eventos.
**Por que pode ser real (não apenas analogia vaga):** a congruência é
derivada diretamente de `x=x0 mod L`, não é heurística estatística.
**Teste mínimo para verificar:** medir se a congruência direta reduz
`candidate_lanes/baseline` abaixo de `1`.
**Custo estimado:** baixo/médio.

---

## 2026-05-26 — Congruência direta de lanes

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** combinando `x=x0 mod L` com as formas Atkin, os lanes candidatos
podem ser gerados diretamente por congruência modular:
`n ≡ y² + c*x0² (mod cL)` nas formas aditivas e
`n ≡ c*x0² - y² (mod cL)` na forma subtrativa, removendo a varredura de
`64` lanes da fórmula inversa.
**Predição:** o teste deve preservar `pi(N)` e zerar `reference_mismatches`.
Para ser ganho assintótico, `candidate_lane_ratio_over_events` deveria cair
abaixo de `1`.
**Critério de Sucesso:** `pi(N)` correto, `reference_mismatches=0`,
`y_offset_query_ratio_over_events < 0.5` e
`candidate_lane_ratio_over_events < 0.5`.
**Critério de Fracasso:** se os candidatos gerados por congruência forem
exatamente os eventos Atkin, a transformação é uma forma normal exata, mas não
reduz a granularidade.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_congruencia_direta_v1.py`.
O teste calcula lanes por aritmética modular, reconstrói o bitmap e compara
`pi(N)` com ground truth.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_congruencia_direta_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** correto e muito melhor que a varredura de lanes, mas ainda
equivalente ao baseline de eventos.
- `N=10^5, max_prime=13`:
  `pi_obtido=9592`,
  `reference_mismatches=0`,
  `baseline_toggle_events=17926`,
  `word_queries=17664`,
  `y_offset_queries=18199`,
  `candidate_lanes=17926`,
  `sqrt_checks=17926`,
  `hits=17926`,
  `y_offset_query_ratio_over_events=1.015229`,
  `candidate_lane_ratio_over_events=1.000000`,
  `nonzero_word_ratio_over_events=0.087192`.
- `N=10^6, max_prime=13`:
  `pi_obtido=78498`,
  `baseline_toggle_events=179363`,
  `word_queries=178545`,
  `y_offset_queries=180276`,
  `candidate_lanes=179363`,
  `sqrt_checks=179363`,
  `hits=179363`,
  `y_offset_query_ratio_over_events=1.005090`,
  `candidate_lane_ratio_over_events=1.000000`,
  `nonzero_word_ratio_over_events=0.087002`.
- `N=10^7, max_prime=13`:
  `pi_obtido=664579`,
  `baseline_toggle_events=1794348`,
  `word_queries=1791734`,
  `y_offset_queries=1797207`,
  `candidate_lanes=1794348`,
  `sqrt_checks=1794348`,
  `hits=1794348`,
  `y_offset_query_ratio_over_events=1.001593`,
  `candidate_lane_ratio_over_events=1.000000`,
  `nonzero_word_ratio_over_events=0.086714`.
- Controle `N=10^5, max_prime=5`:
  `pi_obtido=9592`,
  `baseline_toggle_events=24465`,
  `y_offset_queries=25068`,
  `candidate_lanes=24465`,
  `candidate_lane_ratio_over_events=1.000000`.
**Status:** ❌ Não funcionou como redução assintótica / ✅ Forma normal exata
dos eventos
**Motivo:** a congruência direta remove o custo artificial de varrer lanes e
recupera os eventos Atkin de modo limpo, mas `candidate_lanes` e `hits` ficam
exatamente iguais ao baseline. A etapa final de word masks continua compacta
(`~0.087x`), mas a geração anterior permanece 1:1.
**Deve repetir?** Não como evento por `y²` individual.
**Próximo passo:** tentar agregação de muitos `y²` por classe antes de gerar
lanes: para cada word, fazer XOR das classes `y²` que caem nos mesmos lanes
por congruência, sem visitar cada `y²` separadamente.
**Transferência possível:** esta congruência é uma forma canônica dos eventos
Atkin/CRT e pode servir como base para uma transformada CRT por classes de
`y²`.

---

## 2026-05-26 — Entropia e periodicidade dos `word masks`

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** a camada final compacta de `word masks` antes do `square_clear`
pode ter baixa diversidade ou periodicidade CRT explorável, permitindo trocar
eventos por tabela/transformada de masks.
**Predição:** se houver estrutura útil, `unique_nonzero_masks` deve ser muito
menor que `nonzero_word_count` e a predição por `word_idx mod P` deve ter
`majority_accuracy > 0.8` para algum período curto.
**Critério de Sucesso:** `pi(N)` correto, `majority_accuracy > 0.8` para
períodos curtos (`64`, `105`, `420`) ou
`unique_nonzero_ratio_over_nonzero_words < 0.1`.
**Critério de Fracasso:** se quase todos os masks forem distintos, ou se a
periodicidade curta tiver baixa acurácia, a compactação final não vira
gerador por tabela simples.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_wordmask_entropy_v1.py`.
O teste reconstrói os masks antes do `square_clear`, mede entropia, diversidade
e predição por períodos de word index.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_wordmask_entropy_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** correto, mas sem periodicidade ou dicionário simples útil.
- `N=10^5, max_prime=13`:
  `pi_obtido=9592`,
  `word_count=1563`,
  `nonzero_word_count=1563`,
  `unique_nonzero_masks=1559`,
  `unique_nonzero_ratio_over_nonzero_words=0.997441`,
  `period=64 majority_accuracy=0.040947`,
  `period=105 majority_accuracy=0.067179`,
  `period=420 majority_accuracy=0.268714`.
- `N=10^6, max_prime=13`:
  `pi_obtido=78498`,
  `word_count=15626`,
  `nonzero_word_count=15605`,
  `unique_nonzero_masks=14320`,
  `unique_nonzero_ratio_over_nonzero_words=0.917655`,
  `period=64 majority_accuracy=0.005440`,
  `period=105 majority_accuracy=0.011007`,
  `period=420 majority_accuracy=0.028606`.
- `N=10^7, max_prime=13`:
  `pi_obtido=664579`,
  `word_count=156251`,
  `nonzero_word_count=155595`,
  `unique_nonzero_masks=80599`,
  `mask_entropy_bits=15.475665`,
  `nonzero_mask_entropy_bits=15.501552`,
  `unique_nonzero_ratio_over_nonzero_words=0.518005`,
  `period=64 majority_accuracy=0.004250`,
  `period=105 majority_accuracy=0.005062`,
  `period=420 majority_accuracy=0.008371`,
  `period=15015 majority_accuracy=0.098591`.
- Controle `N=10^5, max_prime=5`:
  `pi_obtido=9592`,
  `unique_nonzero_masks=1561`,
  `unique_nonzero_ratio_over_nonzero_words=0.998720`.
**Status:** ❌ Não funcionou como compressão por tabela / 🔁 Diagnóstico
importante
**Motivo:** a compactação final por word existe (`nonzero_word_ratio` perto de
`0.087` dos eventos), mas os masks têm diversidade alta e baixa periodicidade.
Em `10^7`, períodos curtos predizem menos de `1%` corretamente por maioria.
Logo, o ganho final não é reutilizável por tabela simples.
**Deve repetir?** Não para períodos curtos fixos nem dicionário simples.
**Próximo passo:** se a rota Atkin/CRT continuar, a única tentativa coerente é
uma transformada CRT que calcule XOR antes dos eventos. Caso contrário,
classificar a frente Atkin/CRT como bloqueada por granularidade de eventos.
**Transferência possível:** sempre medir entropia da camada compactada antes de
assumir que ela pode substituir a geração; compactação pós-XOR não implica
custo menor para produzir o XOR.

---

## 2026-05-26 — Escopos de cancelamento XOR

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** antes de tentar uma transformada CRT, é preciso localizar em qual
escopo os eventos Atkin cancelam por XOR: local `(progressão, chunk, word)`,
por `(forma, word)` ou global por `word`.
**Predição:** se houver cancelamento local relevante, uma transformada por
classe/chunk pode funcionar. Se o cancelamento ocorrer só por `(forma, word)`,
a transformada precisa preservar a dimensão da forma e agregar muitas classes.
**Critério de Sucesso:** `pi(N)` correto e identificação de um escopo com
`cancellation_rate > 0.5` antes do bitmap final.
**Critério de Fracasso:** se só houver cancelamento depois de misturar formas
globalmente, a transformada teria que ser ampla demais para ser prática.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_xor_cancellation_scopes_v1.py`.
O teste separa eventos brutos, máscaras locais, máscaras por `(forma, word)` e
máscaras globais por word.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_xor_cancellation_scopes_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** correto, com sinal útil: o cancelamento ocorre no escopo
`(forma, word)`.
- `N=10^5, max_prime=13`:
  `pi_obtido=9592`,
  `baseline_toggle_events=17926`,
  `local_query_popcount_sum=17926`,
  `form_word_popcount_sum=9862`,
  `global_word_popcount_sum=9862`,
  `local_cancellation_rate=0.000000`,
  `form_scope_cancellation_rate=0.449849`,
  `global_scope_cancellation_rate=0.000000`.
- `N=10^6, max_prime=13`:
  `pi_obtido=78498`,
  `baseline_toggle_events=179363`,
  `local_query_popcount_sum=179363`,
  `form_word_popcount_sum=81065`,
  `global_word_popcount_sum=81065`,
  `local_cancellation_rate=0.000000`,
  `form_scope_cancellation_rate=0.548039`,
  `global_scope_cancellation_rate=0.000000`.
- `N=10^7, max_prime=13`:
  `pi_obtido=664579`,
  `baseline_toggle_events=1794348`,
  `local_query_count=1791734`,
  `local_query_popcount_sum=1794348`,
  `form_word_nonzero_count=372990`,
  `form_word_popcount_sum=685392`,
  `global_word_nonzero_count=155595`,
  `global_word_popcount_sum=685392`,
  `local_cancellation_rate=0.000000`,
  `form_scope_cancellation_rate=0.618027`,
  `global_scope_cancellation_rate=0.000000`.
- Controle `N=10^5, max_prime=5`:
  `pi_obtido=9592`,
  `baseline_toggle_events=24465`,
  `form_word_popcount_sum=10493`,
  `form_scope_cancellation_rate=0.571102`.
**Status:** 🔁 Promissor como diagnóstico / ainda não é algoritmo
**Motivo:** depois de várias rotas negativas, apareceu um escopo certo:
nenhum cancelamento ocorre localmente por chunk, mas `44%` a `62%` dos eventos
cancelam dentro de `(forma, word)`. Não há cancelamento adicional entre formas,
logo a forma deve ser preservada na agregação.
**Deve repetir?** Sim, uma vez com tentativa de calcular diretamente
`lane_mask(form, word)` sem emitir eventos.
**Próximo passo:** protótipo de transformada/contagem por `(forma, word)`:
para cada forma e word, somar XOR de todas as classes `x/y²` compatíveis por
CRT, validando contra `form_word_popcount_sum` e `pi(N)`.
**Transferência possível:** a metodologia de escopos deve ser usada em outras
frentes antes de escolher granularidade de compressão.

---

## 2026-05-26 — Entropia por `(forma, word)`

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** como o cancelamento ocorre em `(forma, word)`, as máscaras nesse
escopo podem ter diversidade baixa o suficiente para uma transformada ou
dicionário por forma.
**Predição:** se o escopo for promissor, o custo ideal
`form_word_nonzero_count/baseline` deve ficar perto de `0.2`, e
`unique_form_word_masks/form_word_nonzero_count` deve cair com a escala.
**Critério de Sucesso:** `pi(N)` correto,
`ideal_form_word_query_ratio_over_events <= 0.25` e
`unique_form_word_ratio_over_nonzero <= 0.1` em `10^6+`.
**Critério de Fracasso:** se os masks por `(forma, word)` forem quase únicos,
o cancelamento no escopo correto não será reutilizável.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form_word_entropy_v1.py`.
O teste reconstrói masks por `(forma, word)`, mede diversidade por forma e
calcula o limite ideal de um oráculo nesse escopo.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form_word_entropy_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** há sinal positivo no escopo correto, especialmente nas formas
2 e 3.
- `N=10^5, max_prime=13`:
  `pi_obtido=9592`,
  `baseline_toggle_events=17926`,
  `form_word_nonzero_count=4284`,
  `unique_form_word_masks=1022`,
  `ideal_form_word_query_ratio_over_events=0.238982`,
  `unique_form_word_ratio_over_nonzero=0.238562`,
  `form1_unique_masks=903`,
  `form2_unique_masks=110`,
  `form3_unique_masks=114`.
- `N=10^6, max_prime=13`:
  `pi_obtido=78498`,
  `baseline_toggle_events=179363`,
  `form_word_nonzero_count=40086`,
  `unique_form_word_masks=2214`,
  `ideal_form_word_query_ratio_over_events=0.223491`,
  `unique_form_word_ratio_over_nonzero=0.055231`,
  `form1_unique_masks=2094`,
  `form2_unique_masks=120`,
  `form3_unique_masks=118`.
- `N=10^7, max_prime=13`:
  `pi_obtido=664579`,
  `baseline_toggle_events=1794348`,
  `form_word_nonzero_count=372990`,
  `unique_form_word_masks=3044`,
  `form_word_popcount_sum=685392`,
  `global_word_nonzero_count=155595`,
  `ideal_form_word_query_ratio_over_events=0.207869`,
  `unique_form_word_ratio_over_nonzero=0.008161`,
  `form_word_popcount_ratio_over_events=0.381973`,
  `form1_nonzero=145330`,
  `form2_nonzero=113871`,
  `form3_nonzero=113789`,
  `form1_unique_masks=2924`,
  `form2_unique_masks=120`,
  `form3_unique_masks=120`.
- Controle `N=10^5, max_prime=5`:
  `pi_obtido=9592`,
  `ideal_form_word_query_ratio_over_events=0.177478`,
  `unique_form_word_ratio_over_nonzero=0.249655`,
  `form1_unique_masks=964`,
  `form2_unique_masks=116`,
  `form3_unique_masks=116`.
**Status:** 🔁 Promissor R1
**Motivo:** pela primeira vez a rota mostra um alvo de compressão antes do
bitmap final: um oráculo por `(forma, word)` teria custo ideal de `0.208x` dos
eventos em `10^7`. Além disso, formas 2 e 3 têm somente `~120` masks distintos;
a forma 1 concentra quase toda a diversidade.
**Deve repetir?** Sim, separando formas.
**Próximo passo:** descobrir uma chave mínima para os `~120` masks das formas
2 e 3: testar dependência por `word_idx mod P`, classe de bloco, classe CRT de
`x`, ou combinação pequena. Em paralelo, tratar forma 1 como subproblema
separado.
**Transferência possível:** quando um escopo é promissor, decompor por
subfamília antes de declarar bloqueio; a mistura global escondia o sinal das
formas 2/3.

---

## 2026-05-26 — Chaves para masks das formas 2 e 3

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** como as formas 2 e 3 possuem somente `~120` masks distintos no
escopo `(forma, word)`, talvez uma chave simples de destino selecione o mask
correto sem enumerar todos os eventos Atkin.
**Predição:** se a hipótese for útil, alguma chave por `word_idx mod P`,
bloco, banda ou fase `sqrt((64w)/3)` deve atingir acurácia `>=0.99` com
`key_ratio_over_samples <= 0.25`.
**Critério de Sucesso:** `pi(N)` correto em `10^6` e `10^7`, acurácia
`>=0.99` nas formas 2 e 3, e custo de chave `<=25%` das amostras não nulas.
**Critério de Fracasso:** se as chaves exatas forem quase injetivas
(`key_ratio ~= 1`) e as chaves compactas ficarem longe de `0.99`, a baixa
entropia dos masks não é indexável por coordenadas simples de destino.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_mask_keys_v1.py`.
O teste valida `pi(N)`, mede chaves por word/bloco/banda e adiciona uma
segunda coordenada barata por fase de `floor(sqrt((64w+63)/3))`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_mask_keys_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** correto em `pi(N)`, mas a hipótese de chave simples ficou fraca.
- `N=10^5`: `pi_obtido=9592`; melhor chave compacta form2
  `wmod21_band16`, acurácia `0.318248`; form3 `0.326277`.
- `N=10^6`: `pi_obtido=78498`; melhor chave compacta form2
  `wmod105_sqrt3lo16`, acurácia `0.316802`; form3
  `wmod210_sqrt3hi8`, acurácia `0.315966`.
- `N=10^7`: `pi_obtido=664579`; `form2_unique_masks=120`,
  `form3_unique_masks=120`; melhor chave exata `wmod15015_band16`,
  acurácia `1.0`, mas `key_ratio=1.0`; melhor chave quase exata
  `wmod15015_sqrt3lo420`, acurácia `0.993659`, mas
  `key_ratio=0.992483`; melhor chave compacta form2
  `wmod420_sqrt3lo60`, acurácia `0.389186`, `key_ratio=0.219608`;
  form3 `wmod420_sqrt3hi60`, acurácia `0.389291`,
  `key_ratio=0.219722`.
**Status:** ⚠️ Inconclusivo com sinal negativo para chave simples
**Motivo:** a compressão por `(forma, word)` continua real, mas as chaves
simples de destino não explicam qual mask aparece. Quando a acurácia sobe para
`~1`, a chave vira quase uma identidade da amostra e não reduz granularidade.
**Deve repetir?** Não para chaves baseadas apenas em `word_idx`, bloco, banda
ou fase `sqrt` do destino.
**Próximo passo:** adicionar coordenada de pré-imagem: assinatura/fibra do
conjunto de `x` em `x=x0+kL` que contribui para a word, ou uma transformada
curta por fibras `x/y²` antes de reduzir para `lane_mask`.
**Transferência possível:** em qualquer rota de compressão, medir
`key_ratio_over_samples`; acurácia sem custo de chave pode aprovar
memorização disfarçada.

---

## 2026-05-26 — Coordenada de pré-imagem qpair64 para formas 2/3

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** se a coordenada de destino não explica os masks das formas 2/3,
então a assinatura de pré-imagem `(x² mod 64, y² mod 64)` pode determinar o
`lane_mask`, porque nas formas 2/3 a lane satisfaz `3x² ± y² mod 64`.
**Predição:** a dobra modular `qpair64 -> lane_mask` deve ter
`qpair64_fold_mismatches=0`, `pi(N)` deve bater ground truth e o
`key_ratio_over_samples` deve cair com a escala.
**Critério de Sucesso:** `pi(N)` correto em `10^5`, `10^6` e `10^7`;
`qpair64_fold_mismatches=0`; acurácia `1.0` nas formas 2 e 3; e
`key_ratio <= 0.25` em `10^7`.
**Critério de Fracasso:** se `qpair64` não dobrar exatamente para o mask, ou
se `key_ratio` permanecer perto de `1`, a assinatura de pré-imagem seria só
uma enumeração disfarçada.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_preimage_keys_v1.py`.
O teste constrói assinaturas enumeradas de pré-imagem, valida a identidade
`qpair64 -> lane_mask`, reconstrói o bitmap completo incluindo a forma 1 e
confere `pi(N)`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_preimage_keys_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
- `brain/ROADMAP.md`
**Resultado:** a rota de pré-imagem passou como identidade R1, mas ainda não é
algoritmo competitivo.
- `N=10^5`: `pi_obtido=9592`, `qpair64_fold_mismatches=0`;
  form2 `accuracy=1.0`, `key_ratio=0.464964`; form3 `accuracy=1.0`,
  `key_ratio=0.735766`.
- `N=10^6`: `pi_obtido=78498`, `qpair64_fold_mismatches=0`;
  form2 `accuracy=1.0`, `key_ratio=0.131449`; form3 `accuracy=1.0`,
  `key_ratio=0.423283`.
- `N=10^7`: `pi_obtido=664579`, `qpair64_fold_mismatches=0`,
  `preimage_hit_count=870021`; form2 `accuracy=1.0`, `key_count=2881`,
  `key_ratio=0.025301`; form3 `accuracy=1.0`, `key_count=21947`,
  `key_ratio=0.192875`.
**Status:** 🔁 Promissor R1
**Motivo:** diferentemente das chaves de destino, `qpair64` é exato e fica
compacto em `10^7`. O teste identifica o objeto matemático correto para uma
transformada: paridade de pré-imagens por classes `(x² mod 64, y² mod 64)`.
A limitação é que a assinatura ainda foi gerada enumerando hits.
**Deve repetir?** Sim, mas só se o próximo teste gerar `qpair64` por agregação
CRT/intervalos, não por enumeração de pré-imagens.
**Próximo passo:** implementar um validador que gere `qpair64` diretamente por
classes CRT e intervalos de `k`, comparando contra a assinatura enumerada.
Tratar a forma 3 separadamente, pois ela tem `~7,6x` mais assinaturas que a
forma 2 em `10^7` (`21947` vs `2881`).
**Transferência possível:** o mesmo princípio pode ser testado na forma 1 com
assinatura `(x² mod 64, y² mod 64)`, mas a diversidade da forma 1 exige
primeiro medir se a assinatura também compacta.

## Exploração Proativa

**Resultado obtido:** `qpair64` é uma coordenada exata e compacta para
formas 2/3 em `10^7`.

**3 perguntas que ninguém fez:**

1. A assimetria forma 2 vs forma 3 desaparece se normalizarmos a forma 3 por
   `y² -> -y² mod 64`, ou ela vem das bordas de `3x² - y²`?
2. A assinatura `qpair64` pode ser calculada como uma convolução booleana curta
   entre classes de `x²` e classes de `y²` por word?
3. A matriz `qpair64 -> lane_mask` tem posto baixo sobre `F₂`, permitindo
   reduzir a assinatura antes da dobra sem perder exatidão?

**Conexão inesperada mais promissora:** álgebra linear sobre `F₂`.
**Por que pode ser real (não apenas analogia vaga):** a dobra de `qpair64`
para `lane_mask` é uma transformação linear exata sobre bits de paridade.
**Teste mínimo para verificar:** construir a matriz `64x4096` da dobra e medir
posto, núcleo e quais projeções preservam os `120` masks observados.
**Custo estimado:** baixo.

---

## 2026-05-26 — Base 65 e subespaco observado dos masks reais

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R3 para a restricao estrutural base-12; R1/R2 para
utilidade algoritmica  
**Hipótese:** embora a transformacao geral `qpair64 -> lane_mask` das formas
2+3 tenha rank `65`, os masks reais do backend Atkin/CRT podem ocupar um
subespaco menor depois das regras base-12 do Atkin.
**Predição:** os ranks locais e por word devem ficar abaixo de `65`; se a
restricao base-12 dominar, apenas lanes `3 mod 4` devem aparecer nas formas 2
e 3, produzindo rank `16+16=32`.
**Critério de Sucesso:** `pi(N)` correto em `10^5`, `10^6`, `10^7`; base de
65 bits construida; rank observado medido; e lanes ativos identificados.
**Critério de Fracasso:** rank observado instavel entre escalas, divergencia em
`pi(N)`, ou aparicao de lanes fora de `3 mod 4` nas formas 2/3.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_qpair64_base65_observada_v1.py`.
O teste mede dois escopos: `local` antes do XOR por word e `word` apos acumular
as contribuicoes das formas 2+3 por word.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_qpair64_base65_observada_v1.py`
- `objetivos/obj_1_geracao_primos/analises/claims_atkin_crt_qpair64_v1.md`
- `brain/REGISTRY.md`
- `brain/ROADMAP.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:**
- base geral formas 2+3: `base65_rank=65`
- `N=10^5`: `pi_obtido=9592`, `local_rank=32`, `word_rank=32`
- `N=10^6`: `pi_obtido=78498`, `local_rank=32`, `word_rank=32`
- `N=10^7`: `pi_obtido=664579`, `local_rank=32`, `word_rank=32`
- em todas as escalas: `local_rank_form2=16`, `local_rank_form3=16`,
  `word_rank_form2=16`, `word_rank_form3=16`
- lanes ativos em todos os casos:
  `F2/F3: 3,7,11,15,19,23,27,31,35,39,43,47,51,55,59,63`
**Status:** ✅ Validado como claim C-071 / 🔁 utilidade algoritmica ainda
pendente
**Motivo:** as regras base-12 do Atkin impõem `F2 n mod 12 = 7` e
`F3 n mod 12 = 11`; ambos implicam `n mod 4 = 3`. Portanto, na word de 64
bits sobram exatamente 16 lanes por forma, e o teste confirma que esses 32
graus aparecem nas três escalas.
**Deve repetir?** Sim, se mudarmos o tamanho da word ou a codificacao das
formas; não para a word de 64 bits com Atkin base-12.
**Próximo passo:** abandonar `qpair64`/base65 como alvo direto e gerar
diretamente os 32 lanes `3 mod 4` das formas 2+3 por classes CRT ou por masks
periodicas de `y²`.
**Transferência possível:** sempre aplicar as congruencias globais do algoritmo
antes de medir rank; o rank modular bruto pode superestimar a dimensao real do
backend.

## Exploração Proativa

**Resultado obtido:** os masks reais das formas 2+3 vivem em subespaco de rank
`32`, não `65`.

**3 perguntas que ninguém fez:**

1. Dentro dos 16 lanes `3 mod 4` por forma, ha uma decomposicao por `n mod 12`
   ou `n mod 60` que permita gerar masks por nibbles/bytes fixos?
2. O mesmo colapso acontece para a forma 1, separando seus lanes `1 mod 4`
   contra `5 mod 12`, ou a forma 1 preserva mais graus por causa de duas
   classes base-12?
3. Se os 32 lanes sao coordenadas finais, e possivel trocar a representacao de
   word de 64 bits por uma word compacta de 16 bits por forma, evitando
   mascaras vazias de antemao?

**Conexão inesperada mais promissora:** codificacao compacta por lanes
`3 mod 4`.
**Por que pode ser real (não apenas analogia vaga):** a restricao vem da regra
exata base-12 do Atkin, nao de estatistica; tres escalas confirmaram rank e
corretude de `pi(N)`.
**Teste mínimo para verificar:** implementar uma variante que armazene formas
2/3 como dois bitsets de 16 lanes por word e compare eventos, `pi(N)` e custo
de materializacao contra o backend de 64 bits.
**Custo estimado:** medio.

---

## 2026-05-26 — Gerador direto de 32 lanes compactos para formas 2+3

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R2 para representação compacta; R1 para custo
algoritmico  
**Hipótese:** abandonar `qpair64`/base65 como estrutura primaria e armazenar
as formas 2+3 diretamente como dois masks compactos de 16 bits por word,
representando apenas lanes `3 mod 4`.
**Predição:** a codificacao compacta deve reconstruir exatamente os masks
cheios, manter `pi(N)` correto em `10^5`, `10^6`, `10^7`, e reduzir o
armazenamento das formas 2+3; mas pode nao reduzir ainda a granularidade de
checks.
**Critério de Sucesso:** `compact_mismatches=0`,
`forbidden_lane_mismatches=0`, `pi(N)` correto e `storage_ratio < 0.5`.
**Critério de Fracasso:** qualquer lane fora de `3 mod 4`, divergencia contra
a referencia cheia, ou erro em `pi(N)`.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_32lanes_compacto_v1.py`.
O teste usa dois `u16` por word para formas 2+3, expande para 64 bits apenas
para compor com a forma 1 e aplicar `square_clear`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_32lanes_compacto_v1.py`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:**
- `N=10^5`: `pi_obtido=9592`, `compact_mismatches=0`,
  `forbidden_lane_mismatches=0`, `storage_ratio=0.442793`,
  `lane_check_ratio_over_hits=1.000000`
- `N=10^6`: `pi_obtido=78498`, `compact_mismatches=0`,
  `forbidden_lane_mismatches=0`, `storage_ratio=0.415561`,
  `lane_check_ratio_over_hits=1.000000`
- `N=10^7`: `pi_obtido=664579`, `compact_mismatches=0`,
  `forbidden_lane_mismatches=0`, `storage_ratio=0.391507`,
  `lane_check_ratio_over_hits=1.000000`
**Status:** 🔁 Promissor como representação / ⚠️ sem ganho operacional ainda
**Motivo:** a estrutura primaria foi reduzida corretamente para 32 lanes, mas
o gerador ainda visita um candidato por hit. A economia atual e de
representacao/armazenamento, nao de numero de interacoes.
**Deve repetir?** Sim, mas apenas com cache por classe/período ou masks
periodicas; repetir a versao direta sem mudar o gerador nao trara ganho.
**Próximo passo:** medir se os masks compactos podem ser reutilizados por
chave periodica `(forma, x0 mod 64, chunk_mask mod periodo, word_idx mod P)`;
se a taxa de reutilizacao for alta e exata, trocar checks por lookup XOR.
**Transferência possível:** a mesma codificacao por lanes permitidos pode ser
aplicada a forma 1, separando suas classes base-12, antes de materializar a
word cheia de 64 bits.

## Exploração Proativa

**Resultado obtido:** representacao compacta de 32 lanes validada, mas custo
continua em granularidade de hit.

**3 perguntas que ninguém fez:**

1. O `storage_ratio` converge para uma constante perto de `3/8` ou apenas
   reflete a escala `10^7`?
2. Os `3047` masks compactos por word em `10^7` sao gerados por quantas classes
   periodicas reais se removermos `word_idx` absoluto?
3. A forma 1 pode ser comprimida de modo semelhante usando classes `1 mod 12`
   e `5 mod 12`, permitindo um backend totalmente compactado antes do
   `square_clear`?

**Conexão inesperada mais promissora:** lookup periodico de masks compactos.
**Por que pode ser real (não apenas analogia vaga):** depois de C-071, o alvo
e um espaco finito de 32 bits; se a dependência por word for periodica modulo
um periodo pequeno, lookup substitui parte dos checks.
**Teste mínimo para verificar:** adicionar contador de chaves periodicas dos
masks compactos e medir `unique_keys/events`, `cache_hit_rate` e mismatches.
**Custo estimado:** baixo.

---

## 2026-05-26 — Posto e núcleo da transformação qpair64

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R3 para algebra linear finita; R1 para utilidade
algoritmica  
**Hipótese:** a transformacao `qpair64 -> lane_mask` possui posto bem menor
que o dominio de 4096 bits e, no dominio realmente atingivel por residuos
quadraticos modulo 64, pode fornecer uma projecao linear exata menor.
**Predição:** no dominio `12x12` dos residuos quadraticos modulo 64, o posto
deve ser igual ao numero de lanes independentes atingiveis por cada forma; para
formas 2+3 combinadas, o posto deve ficar abaixo de `43+33=76` se houver
dependencias entre as duas dobras.
**Critério de Sucesso:** medir rank/nullity por eliminacao gaussiana sobre
`F_2`; encontrar projecao exata menor que 144 bits no dominio restrito; e
registrar explicitamente que isso nao implica ganho de performance.
**Critério de Fracasso:** rank igual ao dominio restrito (`144`) ou ausencia de
qualquer reducao linear exata.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_qpair64_rank_kernel_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_qpair64_rank_kernel_v1.py`
- `objetivos/obj_1_geracao_primos/analises/claims_atkin_crt_qpair64_v1.md`
- `brain/REGISTRY.md`
- `brain/ROADMAP.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:**
- residuos quadraticos modulo 64: `12`
- dominio restrito: `144` pares `(x² mod 64, y² mod 64)`
- forma 1: `rank=25`, `nullity=119`
- forma 2: `rank=43`, `nullity=101`
- forma 3: `rank=33`, `nullity=111`
- formas 2+3: `rank=65`, `nullity=79`
- formas 1+2+3: `rank=79`, `nullity=65`
**Status:** ✅ Validado como claim C-070 / 🔁 utilidade algoritmica ainda
promissora mas nao demonstrada
**Motivo:** existe uma projecao linear exata menor que `qpair64`: para formas
2+3, `65` bits sao suficientes e necessarios no dominio quadratico modulo 64.
O ponto fraco e que essa projecao equivale a uma base independente da imagem
`lane_mask`; ela reduz representacao, mas nao resolve como gerar a imagem sem
eventos individuais.
**Deve repetir?** Sim, mas agora em masks observados por blocos reais, para
testar se o subespaco efetivamente usado e menor que o rank geral `65`.
**Próximo passo:** construir a base de 65 bits para formas 2+3, analisar sua
estrutura por classes de `x²/y²`, e medir o rank dos masks observados em
`N=10^5`, `10^6`, `10^7`.
**Transferência possível:** qualquer forma quadratica modular pode passar pelo
mesmo diagnostico: dominio de residuos quadraticos, rank da dobra e kernel
antes de tentar agregacao.

## Exploração Proativa

**Resultado obtido:** a transformacao `qpair64 -> lane_mask` tem rank `65`
para formas 2+3 no dominio quadratico modulo 64.

**3 perguntas que ninguém fez:**

1. Os masks que aparecem em blocos reais ocupam todo o subespaco de rank `65`,
   ou apenas uma variedade linear menor induzida pelos limites `n <= N`?
2. A dependencia que reduz `43+33` para `65` vem de uma simetria explicita
   entre `3x²+y²` e `3x²-y²`, e pode ser escrita como uma relacao fechada?
3. Se trocarmos modulo 64 por modulo `2^k`, o rank cresce linearmente,
   quadraticamente ou estabiliza em uma fracao previsivel?

**Conexão inesperada mais promissora:** crescimento 2-adico do rank.
**Por que pode ser real (não apenas analogia vaga):** Atkin modulo palavra e
totalmente controlado por residuos quadraticos modulo `2^k`; medir a sequencia
de ranks para `k=4..10` pode revelar lei estrutural, nao apenas dado de 64 bits.
**Teste mínimo para verificar:** generalizar o validador para `word_bits=16,
32,64,128,256` e medir ranks das formas 2+3.
**Custo estimado:** baixo.

---

## 2026-05-26 — Agregação qpair64 por intervalos de k/y²

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** se `qpair64` é o objeto certo, então é possível gerá-lo por
intervalos de `y²` para cada termo `x=x0+kL`, aplicando
`qpair64 ^= y_residue_mask << ((x² mod 64) * 64)` sem enumerar cada hit
individual.
**Predição:** a assinatura agregada deve coincidir com a assinatura enumerada
(`qpair_mismatches=0`), reconstruir `pi(N)` corretamente e reduzir o número
de operações abaixo de `75%` dos hits.
**Critério de Sucesso:** `pi(N)` correto, `qpair_mismatches=0`,
`fold_mismatches=0` e `total_interval_xor_ratio_over_hits <= 0.75`.
**Critério de Fracasso:** se a razão ficar próxima de `1`, a agregação por
um intervalo para cada `k` é granular demais e precisa subir para classes
CRT/famílias de `k`.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_qpair64_agregado_k_v1.py`.
O teste compara assinatura agregada contra referência enumerada e reconstrói
o bitmap final com a forma 1 incluída.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_qpair64_agregado_k_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** correto, mas sem redução operacional relevante.
- `N=10^5`: `pi_obtido=9592`, `qpair_mismatches=0`,
  `fold_mismatches=0`, `reference_hits=8707`,
  `interval_xors=8586`, ratio `0.986103`.
- `N=10^6`: `pi_obtido=78498`, `qpair_mismatches=0`,
  `fold_mismatches=0`, `reference_hits=87003`,
  `interval_xors=86624`, ratio `0.995644`.
- `N=10^7`: `pi_obtido=664579`, `qpair_mismatches=0`,
  `fold_mismatches=0`, `reference_hits=870021`,
  `interval_xors=868809`, ratio `0.998607`.
- Controle `N=10^6` com chunks maiores:
  `chunk_words=2` ratio `0.994931`,
  `chunk_words=4` ratio `0.994035`,
  `chunk_words=8` ratio `0.993885`.
**Status:** ⚠️ Inconclusivo / correto mas fraco
**Motivo:** a geração por intervalo valida a identidade agregada, mas quase
todo intervalo contém apenas um hit útil. A economia cai com a escala testada,
então esta granularidade não é o caminho assintótico.
**Deve repetir?** Não como `um intervalo por k`.
**Próximo passo:** subir a agregação para classes CRT/famílias de `k`: contar
paridade de `k` por classe `x² mod 64` em faixas quadráticas e combinar com
`y_residue_mask`, evitando criar um intervalo separado para cada `k`.
**Transferência possível:** o mesmo teste de granularidade deve acompanhar
qualquer nova assinatura; identidade exata não basta se o custo de gerar a
assinatura permanece no nível dos hits.

---

## 2026-05-26 — Classes CRT/famílias de k por faixa quadrática

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** subir a agregação de “um intervalo por `k`” para famílias de
`k`: para cada `y²` vivo e word destino, contar diretamente a paridade dos
`k` em `x=x0+kL` que satisfazem a faixa quadrática das formas 2/3.
**Predição:** se existirem famílias reais de `k` por word, então
`nonzero_k_ranges/reference_hits` deve cair abaixo de `1`, preservando
`qpair_mismatches=0` e `pi(N)` correto.
**Critério de Sucesso:** `pi(N)` correto, `qpair_mismatches=0`,
`fold_mismatches=0` e `total_y_check_ratio_over_hits <= 0.75`.
**Critério de Fracasso:** se cada faixa não vazia contiver exatamente um `k`,
a agregação intra-word por famílias de `k` não reduz granularidade.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_qpair64_classes_k_v1.py`.
O teste inverte a desigualdade quadrática em `k`, compara contra a referência
enumerada e reconstrói `pi(N)`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_qpair64_classes_k_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** correto, mas refuta a compressão intra-word por famílias de
`k`.
- `N=10^5`: `pi_obtido=9592`, `qpair_mismatches=0`,
  `fold_mismatches=0`, `reference_hits=8707`,
  `y_class_checks=8856`, `nonzero_k_ranges=8707`, ratio `1.000000`.
- `N=10^6`: `pi_obtido=78498`, `qpair_mismatches=0`,
  `fold_mismatches=0`, `reference_hits=87003`,
  `y_class_checks=87528`, `nonzero_k_ranges=87003`, ratio `1.000000`.
- `N=10^7`: `pi_obtido=664579`, `qpair_mismatches=0`,
  `fold_mismatches=0`, `reference_hits=870021`,
  `y_class_checks=871695`, `nonzero_k_ranges=870021`, ratio `1.000000`.
- Controle `N=10^6`:
  `chunk_words=2` `y_check_ratio=1.037550`,
  `chunk_words=4` `1.080503`,
  `chunk_words=8` `1.234417`; em todos,
  `nonzero_range_ratio=1.000000`.
**Status:** ❌ Não funcionou como compressão / 🔁 Diagnóstico útil
**Motivo:** a inversão é correta, mas cada faixa não vazia tem exatamente um
`k`. Pela estrutura `L=lcm(active_modulus, chunk_bits) >= 64`, o salto
`Δ(3x²)=6xL+3L²` é muito maior que a largura de uma word. Logo, famílias de
`k` não aparecem quando o destino já foi fixado em 64 lanes.
**Deve repetir?** Não para destino fixo em uma word.
**Próximo passo:** agregar em bandas de várias words ou antes de fixar a word:
contar paridade de `k` por classe `x² mod 64` em uma faixa de destino mais
larga, depois projetar para `lane_mask` por word.
**Transferência possível:** este bloqueio é geométrico: qualquer tentativa
baseada em famílias de `k` precisa escolher uma janela de destino larga o
suficiente para conter múltiplos termos da parábola.

---

## 2026-05-26 — Bandas multi-word para famílias de k

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R1  
**Hipótese:** se uma word de 64 lanes é estreita demais para conter múltiplos
`k`, então bandas de várias words poderiam permitir compressão por famílias
`(forma, grupo, chunk, y², banda)`.
**Predição:** ao aumentar `band_words`, deve aparecer `multi_k_ranges > 0` e
`nonzero_k_ranges/reference_hits < 1`, mantendo `pi(N)` correto.
**Critério de Sucesso:** `pi(N)` correto, `hit_count_mismatch=0` e
`total_nonzero_range_ratio_over_hits <= 0.75`.
**Critério de Fracasso:** se mesmo uma banda cobrindo o intervalo inteiro não
produzir `multi_k_ranges`, a compressão por famílias de `k` está bloqueada
na escala atual.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_qpair64_bandas_multiword_v1.py`.
O teste mantém referência por word para validar `pi(N)` e mede famílias de
`k` por bandas multi-word.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_qpair64_bandas_multiword_v1.py`
- `objetivos/obj_1_geracao_primos/analises/insights_dominios_primoriais_para_atkin_crt_v1.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:** refutado para `max_prime=13`.
- `N=10^5`: `pi_obtido=9592`; para `band_words=64,256,1024`,
  `total_multi_k_ranges=0` e ratio `1.000000`.
- `N=10^6`: `pi_obtido=78498`; para `band_words=16384` e `200000`,
  `total_reference_hits=87003`, `total_band_hits_by_count=87003`,
  `total_multi_k_ranges=0`, ratio `1.000000`.
- `N=10^7`: `pi_obtido=664579`; para `band_words=16384` e `200000`,
  `total_reference_hits=870021`, `total_band_hits_by_count=870021`,
  `total_multi_k_ranges=0`, ratio `1.000000`.
- Controle `N=10^6, max_prime=5`: `pi_obtido=78498`; para
  `band_words=16384` e `200000`, `total_reference_hits=133374`,
  `total_band_hits_by_count=133374`, `total_multi_k_ranges=0`,
  ratio `1.000000`.
**Status:** ❌ Não funcionou
**Motivo:** com `max_prime=13`, o período da progressão é `L=6720`; o salto
mínimo `3L²=135475200` é maior que `10^7`. Portanto, mesmo a banda do
intervalo inteiro não contém dois termos `k` da mesma família.
O controle `max_prime=5` confirma o mecanismo: `L=960` e `3L²=2764800`, ainda
maior que `10^6`.
**Deve repetir?** Não nessa escala/domínio.
**Próximo passo:** preservar `qpair64` como assinatura exata, mas procurar
compressão por outra direção: famílias de `y²`, transformada linear sobre
`F₂`, ou projeção menor de `qpair64` que preserve os `120` masks observados.
**Transferência possível:** sempre comparar a escala `N` com o salto mínimo
da progressão antes de propor famílias por parâmetro quadrático.

---

## 2026-05-26 — Primeiros claims formais Atkin/CRT qpair64

**Frente:** Objetivo 1 / geração de primos / Atkin CRT segmentado  
**Nível de rigor:** R3  
**Hipótese:** a frente já possui dois resultados estreitos que podem virar
claims formais sem reivindicar performance: (1) `qpair64` e uma forma normal
exata para dobrar pre-imagens em `lane_mask`; (2) a rota de familias de `k`
tem uma barreira quadratica simples em bandas estreitas.
**Predição:** a validacao por residuos modulo 64 deve produzir
`qpair_unit_mismatches=0` e `qpair_linearity_mismatches=0`; a barreira deve
confirmar `N+1 < 3L^2` nos casos `L=960` e `L=6720`.
**Critério de Sucesso:** mismatches zero e prova/validacao da barreira
`B < 3L^2` para formas 2/3.
**Critério de Fracasso:** qualquer divergencia na dobra `qpair64 -> lane_mask`
ou algum caso onde dois termos consecutivos `k` caibam em banda menor que
`3L^2`.
**Implementação/Teste:** criado e executado
`codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_claims_qpair64_r3_v1.py`.
**Arquivos:**
- `codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_claims_qpair64_r3_v1.py`
- `objetivos/obj_1_geracao_primos/analises/claims_atkin_crt_qpair64_v1.md`
- `brain/REGISTRY.md`
- `brain/ROADMAP.md`
- `objetivos/obj_1_geracao_primos/LOG_PESQUISA.md`
**Resultado:**
- `qpair_unit_mismatches=0`
- `qpair_linearity_mismatches=0`
- `reachable_lanes_por_forma={1:25, 2:43, 3:33}`
- `N=10^6, L=960`: `width=1000001 < min_delta_form23=2764800`
- `N=10^7, L=6720`: `width=10000001 < min_delta_form23=135475200`
**Status:** ✅ Validado como claims estreitos C-068 e C-069
**Motivo:** C-068 segue da congruencia polinomial modulo 64 e da paridade
XOR; C-069 segue da diferenca
`F(x0+(k+1)L,y)-F(x0+kL,y)=3(2xL+L^2) >= 3L^2`.
**Deve repetir?** Não para a identidade modulo 64; repetir apenas se mudarmos
o tamanho da word ou a forma quadratica.
**Próximo passo:** atacar a projeção/álgebra linear de `qpair64`, buscando uma
representação menor que preserve `lane_mask` sem cair na rota bloqueada de
familias de `k`.
**Transferência possível:** o criterio de salto minimo deve ser usado como
filtro antes de propor compressao por familias em outras frentes quadraticas.

## Exploração Proativa

**Resultado obtido:** C-068 e C-069 promovidos como claims estreitos.

**3 perguntas que ninguém fez:**

1. A imagem atingivel de `qpair64 -> lane_mask` tem posto menor quando
   restringida aos residuos quadraticos reais, permitindo uma assinatura menor
   que 4096 bits?
2. A diferenca entre `reachable_lanes` das formas 2 e 3 (`43` vs `33`) indica
   uma simetria exploravel por normalizacao `y^2 -> -y^2`, ou e apenas efeito
   do dominio de residuos modulo 64?
3. A barreira `3L^2` sugere escolher dinamicamente `L` menor por subfamilias
   locais, desde que o filtro CRT continue correto?

**Conexão inesperada mais promissora:** algebra linear sobre `F_2` restrita
ao suporte de residuos quadraticos.
**Por que pode ser real (não apenas analogia vaga):** C-068 transforma o
problema de dobra em uma aplicacao linear finita, com imagem e nucleo
mensuraveis exatamente.
**Teste mínimo para verificar:** construir a matriz de dobra restrita aos
residuos quadraticos modulo 64, medir posto/nucleo por forma e testar se ha
projecao menor que preserve todos os masks observados.
**Custo estimado:** baixo.
