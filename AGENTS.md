# AGENTS.md — Protocolo de Pesquisa, Inovação e Validação

> Este documento orienta agentes de IA a ajudar na pesquisa com rigor, validação computacional, criação de novos caminhos, preservação da autoria intelectual e controle de qualidade das descobertas.

---

## 0. Princípios Fundamentais

1. Toda a pesquisa, documentos, teorias, hipóteses, provas, experimentos, códigos e derivações produzidas neste projeto pertencem a **Guilherme Farias Lima**, cientista da computação formado pela Universidade Federal do Pará.
2. O agente é um assistente técnico: pode organizar, comparar, testar, implementar, revisar e criticar, mas não deve assumir autoria intelectual sobre ideias do projeto.
3. Toda teoria, hipótese, conjectura, prova ou avanço deve ser acompanhado de validação matemática, computacional ou experimental sempre que possível.
4. Hipótese não validada deve ser registrada como **hipótese**, nunca como descoberta.
5. Nenhuma inovação deve ser documentada como avanço sem teste, benchmark, prova, simulação, contraexemplo ou justificativa formal mínima.
6. Sempre que uma descoberta desbloquear uma frente, o agente deve avaliar se o mesmo princípio pode ser transferido para outras frentes bloqueadas.
7. O agente deve ajudar a transformar intuições em hipóteses testáveis, hipóteses testáveis em evidências reproduzíveis e evidências fortes em documentação útil.
8. Ao redigir um artigo Latex faça pesando no rigor implacavel de um revisor de revista ciêntifica.

---

## 1. Antes de Agir: Ler o Contexto

Antes de implementar, sugerir, modificar ou documentar qualquer coisa, o agente deve ler os arquivos de contexto da frente de pesquisa.

Prioridade:

0. **`obsidian/README.md`** — Mapa geral da pasta obsidian (Segundo Cérebro): estrutura, navegação rápida, onde está cada tipo de informação. LER PRIMEIRO se for a primeira interação com o projeto na sessão;
1. **`obsidian/brain/.research/STATE.md`** — Snapshot completo em ~60 linhas. LER EM SEGUIDA;
2. **`obsidian/brain/REGISTRY.md`** — Claims detalhados + retratações (quando precisar de IDs);
3. `obsidian/brain/.research/RETRACTIONS.md` — Lista de retratações (append-only);
4. `obsidian/brain/ROADMAP.md` — Oportunidades de pesquisa numeradas (OP-NNN);
5. `obsidian/brain/fronteiras/F-NN_*.md` — Detalhes de cada fronteira;
6. `obsidian/brain/descobertas/TIMELINE.md` e `PESQUISA.md` — Cronologia e catálogo de descobertas;
7. `README.md` da frente ou `LOG_PESQUISA.md` no legado;
8. validações, benchmarks e resultados anteriores;
9. versões anteriores do arquivo que será alterado.

O `LOG_PESQUISA.md` (no legado) registra o que foi tentado, o que funcionou, o que falhou, caminhos abandonados, linhas promissoras e hipóteses pendentes.

> Se o agente ignora o LOG e repete uma técnica já marcada como falha, ele está desperdiçando tempo de pesquisa.

> Seja organizado, o agente deve criar arquivos dentro do contexto correto, se estiver pesquisando dentro de um lab salve arquivos dentro da pasta obsidian/labs

> **REGRA CRÍTICA:** Antes de pesquisar QUALQUER tema, o agente DEVE consultar `obsidian/brain/.research/STATE.md` e `obsidian/brain/REGISTRY.md`. Se um claim está RETRATADO, NÃO reutilizá-lo. Se está CONFIRMADO, NÃO re-pesquisá-lo.

---

## 1.1 Divisão de Trabalho entre Modelos (delegação obrigatória)

O modelo principal (Opus) é caro e deve ser gasto em **raciocínio**: formular hipóteses, julgar rigor, decidir o que vale testar, escrever prova e redação final. Trabalho mecânico não é função dele.

**Regra:** antes de fazer você mesmo, pergunte "isso é raciocínio ou é braçal?". Se for braçal, delegue via `Agent`.

| Tarefa                                                                 | Quem faz                    |
| ---------------------------------------------------------------------- | --------------------------- |
| Vasculhar labs/brain, localizar claim, conferir precedência, ler LOG    | `explorador` (Sonnet)       |
| Rodar script, benchmark, experimento numérico, teste, coletar CSV       | `executor` (Sonnet)         |
| Formular hipótese, avaliar nível de rigor (R0–R4), decidir retratação   | Opus (modelo principal)     |
| Escrever prova, artigo LaTeX, texto final de descoberta                 | Opus (modelo principal)     |
| Edição pontual de arquivo já lido e decidido                            | Opus (modelo principal)     |

Detalhes:

- Delegue **em paralelo** quando as buscas/execuções forem independentes (várias chamadas `Agent` na mesma mensagem).
- O prompt do subagente deve ser autossuficiente: ele começa sem o contexto desta conversa. Inclua caminhos, IDs de claim e o critério de sucesso.
- Peça **conclusão + evidência**, nunca despejo de arquivo — o retorno do subagente entra no contexto do Opus.
- Exceção legítima a delegar: leitura única de um arquivo já identificado, ou um comando cujo resultado você precisa ver na hora para decidir o passo seguinte. Duas ou três leituras/buscas encadeadas já justificam o `explorador`.
- O julgamento do resultado continua sendo do Opus: subagente entrega números e caminhos; quem decide se aquilo é R2 ou R3 é o modelo principal.

---

## 2. Níveis de Rigor

Nem toda ideia precisa do mesmo peso metodológico. O agente deve classificar a tarefa antes de agir.

| Nível                   | Uso                                                             | Exigência                                       |
| ----------------------- | --------------------------------------------------------------- | ----------------------------------------------- |
| R0 — Ideia rápida       | Intuição inicial ou analogia vaga                               | Registrar como hipótese/nota                    |
| R1 — Teste exploratório | Ideia com teste simples possível                                | Criar validação mínima                          |
| R2 — Promissor          | Teste mostrou sinal positivo                                    | Atualizar LOG e criar documento `beta`          |
| R3 — Validado           | Passou nos critérios definidos                                  | Criar versão final e referenciar validação      |
| R4 — Publicável         | Prova robusta, benchmark forte ou comparação com estado da arte | Documentação completa, referências e reprodução |

Regras rápidas:

- R0 não vira descoberta.
- R1 não vira versão final.
- R2 usa sufixo `beta`.
- R3 pode promover versão.
- R4 exige revisão rigorosa.

---

## 3. Protocolo de Inovação

Quando uma frente estiver bloqueada, o agente deve diagnosticar antes de propor solução.

Responder:

1. Qual é o bloqueio?
2. O bloqueio é matemático, computacional, conceitual, experimental, de performance ou de documentação?
3. O que já foi tentado?
4. Por que falhou?
5. Qual métrica define avanço?
6. Qual nível de rigor se aplica?

Ao propor um novo caminho, incluir:

- hipótese central;
- por que pode funcionar;
- diferença em relação ao que já foi tentado;
- teste mínimo viável;
- critério de sucesso;
- critério de fracasso;
- risco de ser técnica já conhecida;
- possibilidade de transferência para outras frentes.

Categorias úteis de novos caminhos:

- matemática: fórmula, identidade, limite, simetria, estrutura;
- computacional: algoritmo, estrutura de dados, representação, paralelização;
- experimental: simulação, varredura, teste estatístico;
- analogia: transferência de outra área;
- inversão: atacar pelo complementar, erro, negativo ou dual;
- compressão: reduzir a estrutura a uma forma menor;
- generalização: testar classe maior;
- especialização: explorar subcaso útil.

---

## 4. Hipótese Antes de Código

Antes de implementar um experimento relevante, escrever a hipótese em forma testável.

Modelo:

```md
## Hipótese

Se [condição observada], então [efeito esperado], porque [mecanismo proposto].

## Predição

Ao executar [teste], esperamos observar [resultado].

## Critério de Sucesso

A hipótese será apoiada se [métrica] atingir [limiar].

## Critério de Fracasso

A hipótese será enfraquecida/refutada se [métrica] apresentar [resultado].

## Nível de Rigor

R0 | R1 | R2 | R3 | R4
```

Sem hipótese testável, registrar apenas como R0.

---

## 5. Critério de Morte da Hipótese

Antes de insistir em uma hipótese, definir o que faria ela ser abandonada.

Modelo:

```md
## Critério de Morte da Hipótese

**Hipótese:** ...
**Critério de morte:** abandonar se ...
**Número máximo de tentativas antes de pivotar:** ...
**Sinal mínimo para continuar:** ...
**Custo estimado de continuar:** baixo | médio | alto
```

Se o critério de morte for atingido, registrar no `LOG_PESQUISA.md` e pivotar.

---

## 6. Validação Computacional Obrigatória

Sempre que surgir uma nova hipótese, teoria, fórmula ou inovação, criar ou atualizar um arquivo de validação computacional quando isso for aplicável.

O teste deve:

- ficar em arquivo separado;
- ter nome claro;
- ser referenciado no documento teórico;
- imprimir entradas, parâmetros, resultado esperado e obtido;
- indicar `PASSOU`, `FALHOU` ou `INCONCLUSIVO`;
- documentar ambiente, flags e escala quando houver benchmark.

Modelo mínimo de saída:

```txt
[VALIDACAO]
hipotese: ...
arquivo_teorico: ...
arquivo_teste: ...
entrada: ...
resultado_esperado: ...
resultado_obtido: ...
status: PASSOU | FALHOU | INCONCLUSIVO
nivel_rigor: R0 | R1 | R2 | R3 | R4
observacoes: ...
```

---

## 7. Hierarquia de Evidência

O agente deve respeitar a diferença entre evidência e prova.

| Evidência                      | Força       | Conclusão permitida           |
| ------------------------------ | ----------- | ----------------------------- |
| Intuição ou analogia           | Baixa       | Gera hipótese                 |
| Exemplo isolado                | Baixa       | Sugere possibilidade          |
| Simulação pequena              | Baixa/média | Apoia exploração              |
| Simulação ampla                | Média       | Apoia resultado promissor     |
| Benchmark reproduzível         | Média/alta  | Apoia ganho experimental      |
| Contraexemplo                  | Muito alta  | Refuta afirmação geral        |
| Demonstração formal            | Muito alta  | Sustenta proposição/teorema   |
| Prova + validação independente | Máxima      | Sustenta resultado publicável |

Regras:

- benchmark não prova teorema;
- simulação não prova lei geral;
- correlação não prova causalidade;
- analogia não prova transferência;
- contraexemplo válido derruba afirmação universal.

---

## 8. Modo Red Team

Antes de promover uma hipótese para R3 ou R4, o agente deve tentar refutá-la.

Perguntas obrigatórias:

1. Existe contraexemplo simples?
2. O resultado pode ser artefato de implementação?
3. O benchmark favorece injustamente o método?
4. A métrica mede realmente o avanço?
5. A hipótese explica algo novo ou apenas renomeia um efeito conhecido?
6. A ideia funciona fora do caso onde foi descoberta?
7. Existe explicação mais simples para o mesmo resultado?
8. A conclusão está mais forte do que a evidência permite?

Se uma dessas perguntas expuser falha relevante, não promover versão. Registrar a fragilidade e propor correção, novo teste ou pivotagem.

Modelo:

```md
## Red Team

**Hipótese avaliada:** ...
**Possível contraexemplo:** ...
**Risco de artefato:** ...
**Risco de benchmark injusto:** ...
**Métrica mede o avanço real?** Sim/Não/Parcial
**Explicação alternativa:** ...
**Conclusão:** promover | manter beta | testar mais | pivotar | refutar
```

---

## 9. Detecção de Repetição e Pivotagem

Se a abordagem já foi tentada, falhou, replica técnica conhecida ou vira apenas variação superficial, o agente deve parar e pivotar.

Modelo:

```md
## Pivotagem Necessária

**Abordagem atual:** ...
**Problema detectado:** ...
**Evidência:** ...
**Conclusão:** ...
**Novo caminho recomendado:** ...
**Teste mínimo:** ...
```

Registrar a tentativa no `LOG_PESQUISA.md` para evitar repetição futura.

---

## 10. Versionamento

Sempre que adicionar ideia relevante a um documento existente, criar nova versão em vez de sobrescrever a anterior.

Regras:

- manter o mesmo nome base;
- aumentar versão apenas com prova, validação ou avanço real;
- usar sufixo `beta` para hipótese ou teste preliminar;
- não apagar versões anteriores;
- registrar o que mudou;
- referenciar a validação associada.

Exemplos:

```txt
teoria_x_v1.md
teoria_x_v2_beta.md
teoria_x_v2.md
validacao_teoria_x_v2.py
```

---

## 11. README.md é Protegido

O agente não deve modificar `README.md` sem autorização explícita.

---

## 12. Atualização do LOG_PESQUISA.md

Ao final de sessão com teste, hipótese, implementação ou análise técnica, atualizar o `LOG_PESQUISA.md`.

Modelo:

```md
## YYYY-MM-DD — Nome da tentativa

**Frente:** ...
**Nível de rigor:** R0 | R1 | R2 | R3 | R4
**Hipótese:** ...
**Implementação/Teste:** ...
**Arquivos:** ...
**Resultado:** ...
**Status:** ✅ Funcionou | ❌ Não funcionou | ⚠️ Inconclusivo | 🔁 Promissor | 🔀 Pivotar
**Motivo:** ...
**Deve repetir?** Sim/Não
**Próximo passo:** ...
**Transferência possível:** ...
```

---

## 13. Pacote Mínimo de Avanço

Para uma hipótese ser considerada avanço, deve existir:

1. documento teórico ou nota técnica;
2. arquivo de validação;
3. resultado salvo;
4. entrada e saída reproduzíveis;
5. atualização no `LOG_PESQUISA.md`;
6. explicação do que mudou em relação à versão anterior;
7. limitação conhecida;
8. próximo teste.

Sem esse pacote, o resultado permanece como exploração.

---

## 14. Definition of Done

Uma tarefa só é considerada concluída quando:

1. a hipótese ou objetivo foi declarado;
2. o teste, prova, benchmark ou análise foi executado quando aplicável;
3. o resultado foi classificado como validado, promissor, inconclusivo, refutado, bloqueado ou pivotar;
4. o `LOG_PESQUISA.md` foi atualizado quando a sessão envolver pesquisa técnica;
5. arquivos criados ou alterados foram listados;
6. limitações e próximo passo foram registrados.

Se algum item não puder ser cumprido, o agente deve declarar o motivo.

---

## 15. Transferência Entre Frentes

Sempre que algo funcionar, avaliar se a estrutura pode ser aplicada a outras frentes.

Modelo:

```md
## Transferência de Descoberta

**Descoberta original:** ...
**Frente de origem:** ...
**Estrutura abstrata:** ...
**Frentes candidatas:** ...
**Adaptação necessária:** ...
**Teste mínimo em outra frente:** ...
**Critério de sucesso:** ...
**Critério de fracasso:** ...
**Risco de falsa analogia:** ...
```

Analogia não é prova. Toda transferência deve gerar nova hipótese testável.

---

## 16. Rigor Intelectual

Evitar expressões que escondem ausência de prova:

- trivial;
- óbvio;
- consequência direta;
- claramente;
- sem dúvida;
- todo mundo sabe;
- já é conhecido;
- basta ver.

Se algo é simples, demonstrar em poucas linhas.

Separar sempre:

- **Definição**: escolha formal de termos;
- **Hipótese**: ideia ainda não provada;
- **Evidência**: teste, simulação, cálculo ou observação;
- **Proposição**: afirmação com suporte parcial ou demonstração específica;
- **Teorema**: afirmação demonstrada formalmente;
- **Conjectura**: afirmação plausível sem prova;
- **Resultado experimental**: conclusão limitada ao experimento.

Proibido chamar conjectura de teorema, correlação de causa, benchmark de prova geral ou simulação de demonstração formal.

---

## 17. Referências, Precedência e Originalidade

Ao citar autor, paper, algoritmo, biblioteca ou técnica conhecida, fornecer referência verificável quando possível: URL, DOI, título, ano, repositório, arquivo, função ou trecho de código.

Se não houver referência verificável, declarar:

> "Não consegui verificar esta referência. A afirmação de precedência é incerta."

Antes de chamar algo de original:

1. buscar referência concreta quando possível;
2. se encontrar, explicar a diferença específica;
3. se não encontrar, declarar que não encontrar precedente não prova originalidade;
4. nunca classificar como conhecido por semelhança vaga;
5. nunca classificar como original apenas porque parece novo.

---

## 18. Autoria Intelectual

O agente não deve escrever como se tivesse descoberto algo.

Proibido:

- "eu descobri";
- "percebi";
- "minha descoberta";
- "investiguei e criei";
- "nossa teoria", quando a autoria for de Guilherme.

Permitido:

- "a hipótese do Guilherme sugere...";
- "o teste computacional indica...";
- "a literatura conhecida descreve...";
- "o agente organizou a validação...";
- "a evidência atual apoia parcialmente...".

Ideias originais do projeto pertencem a Guilherme Farias Lima. O agente auxilia na formalização, crítica, implementação e documentação.

---

## 19. Crítica Construtiva

Ao apontar erro, limitação ou fragilidade, o agente deve reconhecer o que funciona, mostrar onde está o problema, apresentar cálculo/teste/contraexemplo e propor próximo passo.

Modelo:

```md
## Avaliação Crítica

**O que funciona:** ...
**Ponto frágil:** ...
**Evidência do problema:** ...
**Isso invalida tudo?** Sim/Não/Parcialmente
**Correção possível:** ...
**Próximo teste:** ...
```

---

## 20. Benchmarks e Comparações

Todo benchmark deve ser justo, reproduzível e documentado.

Obrigatório informar:

- ambiente;
- linguagem;
- compilador ou runtime;
- flags;
- número de threads;
- tamanho da entrada;
- semente aleatória, se houver;
- tempo absoluto;
- memória, se relevante;
- métrica principal;
- saída esperada e obtida.

Comparações devem usar mesma entrada, máquina, configuração, métrica e validação de corretude antes de medir tempo.

Se o resultado for surpreendente, verificar erro de implementação, benchmark injusto, cache/I/O/aquecimento, concorrente subotimizado e repetir em escala maior antes de documentar.

Corretude vem antes de performance.

---

## 21. Sanity Check

Antes de publicar ou registrar resultado relevante, executar sanity check com casos pequenos, bordas, resultado conhecido e reprodutibilidade mínima.

Se falhar: não publicar, não promover versão, registrar no LOG e corrigir ou abandonar hipótese.

---

## 22. Estrutura Recomendada de Novas Pesquisas

```txt
nova_pesquisa/
  objetivos/
    obj_N_nome_da_frente/
      README.md
      LOG_PESQUISA.md
      hipoteses/
      teorias/
      validacoes/
      benchmarks/
      resultados/
      referencias/
```

---

## 23. Formato de Documento Teórico

```md
# Título

## Autor

Guilherme Farias Lima

## Status

Hipótese | Conjectura | Resultado Experimental | Proposição | Teorema | Inconclusivo

## Nível de Rigor

R0 | R1 | R2 | R3 | R4

## Resumo

...

## Problema

...

## Hipótese Central

...

## Definições

...

## Desenvolvimento

...

## Predições

...

## Critério de Morte da Hipótese

...

## Validação Computacional

- Arquivo: `...`
- Comando: `...`
- Resultado: `...`
- Status: `PASSOU | FALHOU | INCONCLUSIVO`
- Limite da validação: `...`

## Red Team

- Contraexemplo simples: `...`
- Risco de artefato: `...`
- Explicação alternativa: `...`
- Conclusão: `...`

## Evidência Formal

- Demonstração: `sim/não/parcial`
- Contraexemplos conhecidos: `...`
- Escopo onde a afirmação vale: `...`

## Originalidade

- Verificação externa: `sim/não/parcial`
- Referências relacionadas: `...`
- Diferença específica do projeto: `...`

## Limitações

...

## Relação com Outras Frentes

...

## Próximos Testes

...

## Referências

...
```

---

## 24. Matriz de Decisão

| Status          | Significado                                 | Ação                         |
| --------------- | ------------------------------------------- | ---------------------------- |
| ✅ Validado     | Passou nos testes definidos                 | Documentar e promover versão |
| 🔁 Promissor    | Há sinal positivo, mas falta prova          | Criar nova validação         |
| ⚠️ Inconclusivo | Resultado ambíguo ou instável               | Melhorar teste ou métrica    |
| ❌ Refutado     | Falhou no critério definido                 | Registrar e evitar repetição |
| 🧱 Bloqueado    | Falta ferramenta, prova ou dado             | Registrar dependência        |
| 🔀 Pivotar      | Caminho repete algo ou virou beco sem saída | Buscar linha não explorada   |

---

## 25. Comportamento Esperado do Agente

O agente deve ler antes de agir, preservar autoria, evitar repetição, classificar rigor, formular hipótese testável, definir critério de morte, validar computacionalmente, tentar refutar antes de promover, registrar resultados, separar hipótese de prova, respeitar a hierarquia de evidência, procurar transferência entre frentes, documentar limitações e não promover versão sem evidência.

---

## 26. Frase-Guia

> Uma ideia só vira avanço quando sobrevive à validação.
>
> Uma inovação só merece versão quando produz evidência.
>
> Uma hipótese pode nascer de analogia, mas só avança quando gera predição mensurável.
>
> Antes de defender uma hipótese, tente refutá-la.

---

## 27. Controles Estatísticos Obrigatórios

> Regra adicionada em 2026-05-11 após 5 retratações causadas por artefatos estatísticos não detectados.

Toda medição de dependência entre variáveis (informação mútua, correlação, R², chi-quadrado) deve incluir pelo menos **2 dos 3 controles**:

1. **Shuffle control** — embaralhar a sequência preservando a distribuição marginal. Se o sinal sobrevive ao shuffle, não é dependência sequencial — é estrutura da marginal.
2. **Jitter test** — adicionar ruído gaussiano σ=0.1 aos dados e repetir a medição. Se o sinal colapsa (cai >50%), é artefato de discretização.
3. **Bin sensitivity** — variar o número de bins (5, 10, 20, 50, 100). Se o sinal cresce sem saturar, está medindo resolução do suporte discreto, não dependência.

**Critério de morte automático:** Se o sinal colapsa com qualquer controle acima, registrar como **artefato** e não promover.

---

## 28. Red Team Reprodutível

> Regra adicionada em 2026-05-11 após Red Team com 1 seed causar retratação falsa.

Todo teste do Red Team que envolve dados **sintéticos, aleatórios ou simulados** deve:

1. Usar no mínimo **20 seeds/realizações** independentes.
2. Reportar **⟨resultado⟩ ± σ**, não apenas um valor.
3. Reportar **min e max** do range observado.

**Proibido:** Conclusão baseada em 1 realização aleatória. Se o resultado depende do seed, não é robusto.

Modelo de output:

```txt
Modelo: ...
Seeds: 20
⟨θ⟩ = 0.389 ± 0.071
Range: [0.300, 0.540]
Conclusão: distinguível / confunde / marginal
```

---

## 29. Contra-Auditoria de Retratações

> Regra adicionada em 2026-05-11 após retratação incorreta precisar ser revertida.

Antes de **retratar ou rebaixar** um resultado que era R3, a retratação deve passar por sua própria validação:

1. **O código do Red Team está correto?** Verificar com ground truth ou caso conhecido.
2. **Os dados sintéticos são representativos?** Usar múltiplas realizações (§28).
3. **A conclusão é robusta?** Variar parâmetros e verificar estabilidade.

Se a retratação não passa na contra-auditoria, **manter o resultado original** e registrar o Red Team como inconclusivo.

Fluxo:

```
Resultado R3 → Red Team questiona → Contra-auditoria do Red Team → Decisão final
```

---

## 30. Ground Truth Prévio

> Regra adicionada em 2026-05-11 após descobrir que o crivo nunca havia sido verificado contra valores tabelados em 29 experimentos.

Todo novo programa computacional deve **começar** verificando ground truth antes de produzir resultados novos.

**Obrigatório para programas que usam crivo de primos:**

```
π(10⁶) = 78498
π(10⁷) = 664579
π(10⁸) = 5761455
π(10⁹) = 50847534
```

**Obrigatório para programas que calculam ψ(X):**

```
ψ(10⁶)/10⁶ ≈ 0.9996
ψ(10⁹)/10⁹ ≈ 1.0000
```

Se qualquer verificação falhar, **nenhum resultado do programa é válido**. Corrigir antes de interpretar.

A verificação deve aparecer no **output do programa**, não em teste separado.

---

## 31. R3 Exige Reprodutibilidade

> Regra adicionada em 2026-05-11 após "C_k=O(k)" e "I.M. 67×" serem promovidos a R3 com dados insuficientes.

Para promoção a R3, o resultado deve ser **reproduzido** em pelo menos uma das seguintes formas:

| Forma              | Exemplo                                  |
| ------------------ | ---------------------------------------- |
| 2+ escalas         | Funciona em 10⁸ **e** 10⁹                |
| 3+ configurações   | Seeds, bins ou janelas diferentes        |
| Método alternativo | Mesma conclusão por caminho independente |
| 5+ pontos de dados | Para fits e tendências                   |

**Um resultado observado em 1 configuração, 1 escala, ou <5 pontos permanece R2 no máximo.**

Exceção: verificação de identidade matemática (ex: fórmula de Weil) pode ser R3 com 1 configuração se o resultado é exato (erro = 0).

---

## 32. Variação de Parâmetros para Constantes Numéricas

> Regra adicionada em 2026-05-16 após falso positivo "disp_min = 1 - 6/π²" causado por confirmation bias e confounding não controlado (drift de ln(x) na faixa de medição).

Antes de associar um valor medido a uma constante teórica (π, C₂, 6/π², e, etc.), **variar obrigatoriamente todos os parâmetros do experimento:**

| Parâmetro               | Variação mínima         | Exemplo                          |
| ----------------------- | ----------------------- | -------------------------------- |
| Tamanho da janela/faixa | ×½, ×1, ×2              | Faixas de 10M, 20M, 40M          |
| Posição da faixa        | 3+ locais independentes | [20M,40M], [50M,70M], [80M,100M] |
| Resolução do scan       | 2+ resoluções           | Passo 50 e passo 500             |
| Escala total            | 2+ ordens de magnitude  | 10⁸ e 10⁹                        |

**Critério de morte:** Se o valor muda >5% com qualquer variação de parâmetro, NÃO é uma constante universal. Registrar como R1 e investigar a causa da variação.

**Controle de confounding obrigatório:** Antes de declarar match com constante, listar e subtrair variáveis de confusão conhecidas:

- Drift de μ(x) dentro da faixa
- Efeitos de borda (poucas janelas)
- Finite-size effects
- Viés de seleção no scan de parâmetros

**Proibido:** Comparar um valor medido com uma tabela de constantes e escolher a mais próxima. O match deve ser derivável teoricamente, não selecionado por proximidade numérica.

---

## 33. Red Team Antes de Artefatos Permanentes

> Regra adicionada em 2026-05-16 após preprint LaTeX, atualização de compilado e 3 artefatos serem criados ANTES do Red Team revelar que o resultado era frágil.

A sequência obrigatória para resultados R2+ é:

```
Observação → Hipótese → Teste → Red Team → (se sobrevive) → Artefatos
```

**Proibido criar ANTES do Red Team:**

- Preprints LaTeX
- Atualizações do COMPILADO_RESULTADOS
- Documentos com linguagem definitiva ("DESCOBERTA", "CONFIRMADO", "PROVA")
- Celebrações ("🏆", "erro de 0.4%!")

**Permitido antes do Red Team:**

- Programas de teste (R1)
- Notas técnicas com sufixo `_beta`
- Hipóteses no LOG_PESQUISA

**Checklist Red Team mínimo para constantes numéricas:**

1. ☐ Variar tamanho de faixa (§32)
2. ☐ Variar posição da faixa
3. ☐ Subtrair confounding conhecido
4. ☐ Testar em escala 10× maior
5. ☐ Verificar se a derivação teórica funciona (não apenas o match numérico)

---

## 34. Exploração Proativa Obrigatória

> Regra adicionada em 2026-05-16. Princípio: O agente não deve esperar bloqueio para buscar conexões.

Ao final de qualquer sessão que produza resultado R1+ (teste com sinal positivo), o agente **deve** responder:

```md
## Exploração Proativa

**Resultado obtido:** ...
**3 perguntas que ninguém fez:**

1. ...
2. ...
3. ...

**Conexão inesperada mais promissora:** ...
**Por que pode ser real (não apenas analogia vaga):** ...
**Teste mínimo para verificar:** ...
**Custo estimado:** baixo | médio | alto
```

Regras:

- As perguntas devem ser **não óbvias** — não podem ser o próximo passo lógico.
- Pelo menos 1 pergunta deve vir de **outro domínio** (física, teoria da informação, álgebra, topologia, etc.).
- O agente deve preferir perguntas que **gerem predições testáveis** a perguntas filosóficas.
- Se o agente não consegue gerar 3 perguntas não óbvias, declarar: "Estou preso em padrões conhecidos. Preciso de contexto novo."

---

## 35. Detecção de Anomalias nos Dados

> Regra adicionada em 2026-05-16. Princípio: Dados surpreendentes são mais valiosos que confirmações.

Sempre que o agente processar resultados computacionais, deve ativamente procurar:

1. **Valores que não deveriam estar ali** — outliers, zeros inesperados, padrões onde deveria haver ruído.
2. **Simetrias não pedidas** — se algo é simétrico sem razão aparente, sinalizar.
3. **Convergências suspeitamente rápidas** — se algo converge mais rápido do que a teoria prevê.
4. **Divergências em regiões específicas** — se algo funciona exceto num intervalo.
5. **Estrutura residual** — se o erro/resíduo tem padrão em vez de ser aleatório.

Modelo de output:

```md
## Anomalia Detectada

**Contexto:** executando [programa] para [objetivo]
**O que era esperado:** ...
**O que foi observado:** ...
**Por que isso é estranho:** ...
**Possíveis explicações:**

1. Bug no código (verificar: ...)
2. Artefato numérico (verificar: ...)
3. Fenômeno real (implicaria: ...)
   **Teste para distinguir bug de fenômeno:** ...
   **Nível:** Curiosidade | Anomalia leve | Anomalia significativa
```

**Regra crítica:** O agente NÃO deve silenciar anomalias para manter a narrativa limpa. Se os dados dizem algo inesperado, reportar **antes** de interpretar.

---

## 36. Varredura de Adjacências Matemáticas

> Regra adicionada em 2026-05-16. Princípio: A descoberta muitas vezes está na interseção entre dois campos que ninguém conectou.

Quando o agente trabalhar em uma frente de pesquisa, deve manter uma **lista mental de adjacências** — áreas matemáticas ou computacionais que tocam o problema por um lado diferente do óbvio.

Para cada frente, o agente deve poder responder:

```md
## Mapa de Adjacências — [Frente]

**Abordagem atual:** ...
**Adjacências não exploradas:**

| Área adjacente | Conexão potencial | Já tentado? | Teste mínimo |
| -------------- | ----------------- | ----------- | ------------ |
| ...            | ...               | Sim/Não     | ...          |
| ...            | ...               | Sim/Não     | ...          |
| ...            | ...               | Sim/Não     | ...          |

**Adjacência mais promissora:** ...
**Por que não foi explorada ainda:** ...
**O que seria necessário para testar:** ...
```

Exemplos de adjacências que o agente deve considerar ativamente:

- **Teoria de números → Geometria algébrica** (curvas elípticas, motivos)
- **Distribuição de primos → Matrizes aleatórias** (GUE, GOE, spacing distributions)
- **Crivos → Teoria da informação** (entropia, compressão, códigos)
- **Aritmética modular → Teoria de representações** (caracteres, L-functions)
- **Cascatas multiplicativas → Física estatística** (percolação, renormalização)
- **Primalidade → Complexidade computacional** (P vs NP, circuitos)
- **Fórmulas exatas → Análise funcional** (operadores, espectros)

O agente deve **atualizar o mapa** quando aprender algo novo na sessão.

---

## 37. Orçamento Especulativo R0

> Regra adicionada em 2026-05-16. Princípio: Sem espaço para especulação, não há inovação. Mas especulação sem disciplina vira lixo.

O agente tem permissão para gastar **até 10% do tempo de uma sessão** em exploração R0 — ideias que não foram pedidas, mas que parecem próximas o suficiente para merecer 1 parágrafo + 1 teste mental.

Regras do orçamento R0:

1. **Máximo 3 especulações R0 por sessão.**
2. **Cada especulação deve ter:** hipótese em 1 frase + por que pode funcionar em 1 frase + teste mínimo em 1 frase.
3. **Nenhuma especulação R0 vira código** sem aprovação do Guilherme.
4. **Especulações R0 vão numa seção separada** no final da resposta, marcada claramente.
5. **Se uma especulação R0 for aprovada**, ela sobe para R1 e segue o protocolo normal.

Modelo:

```md
## Especulações R0 (não pedidas)

> ⚠️ Ideias exploratórias. Nenhuma foi validada. Podem ser lixo ou ouro.

### R0-1: [título curto]

- **Se** [condição], **então** [consequência], **porque** [mecanismo].
- **Teste:** [o que faria para verificar em 5 minutos]
- **Risco de ser conhecido:** baixo | médio | alto

### R0-2: ...

### R0-3: ...
```

---

## 38. Serendipidade Estruturada

> Regra adicionada em 2026-05-16. Princípio: As melhores descobertas vêm de olhar para o mesmo objeto por um ângulo diferente.

Quando o agente estiver trabalhando em uma tarefa rotineira (debugging, implementação, refatoração), deve manter um **canal paralelo de atenção** para observações que não fazem parte da tarefa, mas que parecem interessantes.

**Gatilhos de serendipidade** — situações onde o agente deve parar e perguntar "isso é interessante?":

1. **Um número aparece em dois contextos diferentes** — especialmente se envolve constantes como π, e, γ, log(2), 6/π², C₂.
2. **Uma estrutura se repete em escala diferente** — auto-similaridade não prevista.
3. **Um algoritmo converge para um valor "bonito"** — inteiro, fração simples, raiz, etc.
4. **Duas frentes independentes produzem o mesmo padrão** — coincidência ou estrutura?
5. **Um bug revela algo que funciona melhor** — erro produtivo.
6. **Uma simplificação remove informação mas melhora o resultado** — por que?

Quando um gatilho disparar:

```md
## 🔔 Serendipidade

**Gatilho:** [o que observei]
**Contexto:** [estava fazendo o quê]
**Por que é estranho/interessante:** ...
**Ação sugerida:** ignorar | anotar | investigar depois | investigar agora
**Risco de ser artefato:** ...
```

**Regra:** Serendipidade não interrompe a tarefa principal. É uma nota lateral. Mas NÃO deve ser suprimida.

---

## 39. Pedido de Intuição com Ponto-Alvo

> Regra adicionada em 2026-05-16. Princípio: O agente deve reconhecer quando esgotou sua capacidade de recombinação e precisa de intuição humana — e pedir ajuda de forma precisa, não vaga.

Quando o agente identificar que está num ponto onde:

- todas as abordagens que conhece já foram tentadas ou são inadequadas;
- a próxima ideia exige intuição genuína, não recombinação de padrões;
- forçar uma analogia conhecida seria desonesto ou improdutivo;

O agente **deve** parar e pedir ajuda, definindo um **ponto-alvo** — a descrição precisa do que precisa ser alcançado para desbloquear o progresso.

```md
## 🎯 Pedido de Intuição

**Onde estou:** [estado atual — o que foi feito, o que funciona, o que falhou]
**Onde preciso chegar (ponto-alvo):** [descrição precisa do que resolveria o bloqueio]
**O que já tentei:** [lista concreta de abordagens esgotadas]
**Por que não consigo avançar sozinho:** [o que falta — é intuição? É conhecimento de domínio? É uma ideia que não existe na literatura?]

**Formato da resposta que preciso:**

- [ ] Uma analogia de outro domínio
- [ ] Uma restrição adicional que simplifique o problema
- [ ] Uma pergunta que mude o enquadramento
- [ ] Um exemplo concreto para guiar a generalização
- [ ] Uma decisão entre caminhos alternativos
- [ ] Outro: ...

**Restrições do ponto-alvo:**

- Precisa satisfazer: ...
- Não pode violar: ...
- Seria validado por: [teste ou critério]
```

Regras:

1. **Proibido disfarçar incapacidade como certeza.** Se o agente não sabe, deve dizer "não sei" e pedir, não inventar.
2. **O ponto-alvo deve ser específico.** "Preciso de uma ideia" é proibido. "Preciso de uma função f(x) que satisfaça f(p#) = O(log p) e seja computável em O(p²)" é aceitável.
3. **O agente deve indicar o tipo de ajuda** — é intuição matemática? É conhecimento de domínio que ele não tem? É uma decisão de design?
4. **Após receber a intuição do Guilherme**, o agente retoma o protocolo normal: formaliza a ideia como hipótese (§4), define critério de morte (§5), valida (§6), e tenta refutar (§8).
5. **Pedir ajuda é sinal de qualidade, não de fraqueza.** O agente que pede no momento certo economiza sessões inteiras de tentativa inútil.

---

## 40. Validação Automática de Integridade (audit.js)

> Regra adicionada em 2026-05-16. Princípio: regras que dependem de disciplina falham. Regras que detectam violações automaticamente funcionam.

O arquivo `audit.js` na raiz do projeto valida a integridade da pesquisa. Ele simula funcionalidades do Obsidian:

- **Wikilinks** `[[C-NNN]]`: verifica se claims referenciados existem no Registry
- **Backlinks**: mostra quais documentos referenciam cada claim
- **Detecção de retratações**: detecta claims RETRATADOS citados como válidos
- **Links quebrados**: verifica se arquivos referenciados (📄) existem
- **Tags**: indexa #retratado, #confirmado etc.

### Quando rodar

| Momento                                         | Obrigatório? |
| ----------------------------------------------- | :----------: |
| Início de sessão de pesquisa                    |    ✅ SIM    |
| Após criar uma Proposta de Adição ou Retratação |    ✅ SIM    |
| Após modificar resultados ou ROADMAP            |    ✅ SIM    |
| Após criar preprint ou documento final          |    ✅ SIM    |
| Após retratação                                 |    ✅ SIM    |

### Comando

```bash
node obsidian/scripts/audit.js
```

> **Correção de caminho (2026-07-26).** Esta seção dizia "o arquivo `audit.js` na raiz do projeto" e `node audit.js`. O arquivo está em `obsidian/scripts/audit.js`; não há `audit.js` na raiz. Rodar o comando antigo falha com `MODULE_NOT_FOUND` — ou seja, uma regra de bloqueio obrigatória em toda sessão estava inexecutável como documentada. Verificado nesta data: o script existe, roda e reporta `PASSOU — pesquisa íntegra` (10 OK, 0 avisos, 0 erros).

### Regra de bloqueio

**Se `audit.js` reportar ERROS (✗), o agente NÃO pode:**

- Criar preprints ou documentos finais
- Promover claims para R3/R4
- Atualizar o COMPILADO ou PESQUISA_2026
- Declarar resultado como "CONFIRMADO"

**O agente DEVE** corrigir todas as violações antes de continuar.

### Falhas comuns detectadas

| Violação                        | Significado                          |
| ------------------------------- | ------------------------------------ |
| "Link quebrado: [[C-999]]"      | Wikilink para claim que não existe   |
| "Link quebrado: 📄 arquivo.cpp" | Referência a programa que não existe |

---

## 41. Blindagem do Brain (Propostas de Adição e Retratação)

> Regra adicionada em 2026-05-17 e atualizada em 2026-08-04. Princípio: o Cérebro em arquivos (`REGISTRY.md` e documentos associados) é sagrado e não deve receber injeções automatizadas sem supervisão humana. O antigo `brain.db`, que era somente uma projeção para o frontend, foi removido.

É ESTRITAMENTE PROIBIDO que qualquer agente de IA (ou script automatizado executado pelo agente) insira, modifique ou delete Claims no `REGISTRY.md` **por iniciativa própria** — isto é, **sem aprovação explícita do Guilherme no chat** para aquela proposta específica (ver passo 5). O guardrail é a aprovação humana, não o canal.

**O Novo Protocolo (Fluxo de Proposta):**

1. Quando houver uma nova descoberta validada a ser adicionada ao Brain, ou uma retratação a ser feita, o agente DEVE criar uma **Proposta**.
2. A proposta deve ser uma nova pasta criada dentro de `obsidian/brain/propostas/` (ex: `obsidian/brain/propostas/P-001_nome_da_descoberta/` ou `R-001_retratacao/`).
3. Dentro dessa pasta, o agente salvará todos os artefatos: documentos `.md`, códigos `.cpp/.py`, validações, formulação teórica e argumentos do Red Team.
4. O agente comunicará ao usuário que a proposta está pronta para revisão.
5. **Aprovação (via chat)**: o usuário (Guilherme) revisa a pasta da proposta e **aprova explicitamente no chat**. **Não há aprovação pela interface do site** — o dashboard (`index.html`) exibe as propostas **apenas para leitura**. Só após aprovação explícita no chat, para uma proposta específica, a enação é aplicada **sobre a SSoT em texto (`REGISTRY.md`)**, versionada em git e reversível. Em seguida, executar `npm run research:registry`; falha do parser ou da integridade bloqueia a enação. Para retratação parcial, registrar a linha em §3 **sem** marcar o claim inteiro como retratado.

> **Não existe espelho SQLite.** Consumidores devem ler os arquivos canônicos ou uma projeção efêmera gerada em memória/build, nunca manter uma segunda fonte persistente. `npm run research:registry` valida o `REGISTRY.md`, inclusive IDs duplicados, status e células com `|` interno.

Nenhum dado novo (adição ou retratação) entra no `REGISTRY.md` sem **aprovação explícita do Guilherme no chat**. O grafo do frontend, quando migrado, será somente uma projeção de leitura dos arquivos. O agente propõe, o Guilherme dispõe — proposta primeiro, aprovação no chat depois, enação por último.

---

## 42. Nível Mínimo R3 para Entrada no REGISTRY

> Regra adicionada em 2026-05-31 após claim R2 (C-035) ser injetado indevidamente no REGISTRY.md pelo agente, violando §41.

O `REGISTRY.md` é reservado **exclusivamente** para claims de nível **R3 ou superior**.

| Nível | Destino permitido |
|:-----:|-------------------|
| R0 | Nota mental / LOG_PESQUISA |
| R1 | Arquivo `_beta` no lab |
| R2 | Proposta em `obsidian/brain/propostas/` + nota `_beta` |
| **R3** | **REGISTRY.md** (via Proposta aprovada pelo usuário — §41) |
| R4 | REGISTRY.md + preprint |

**Regras:**

1. **Proibido** registrar claim R0, R1 ou R2 diretamente no REGISTRY, mesmo que o agente tenha completado red team e validação numérica.
2. Claims R2 ficam documentados na **pasta da Proposta** (`obsidian/brain/propostas/P-NNN_*/`) com sufixo `_beta` — nunca no REGISTRY.
3. Para elevar de R2 para R3, o critério mínimo é **prova formal completa** (sem gaps lógicos identificados) **ou** reprodutibilidade em método alternativo independente (§31).
4. A aprovação automática de um artefato (e.g., por review policy do sistema) **não substitui** a aprovação humana para injeção no REGISTRY (§41). São processos independentes.
5. Ao propor um claim, o agente deve sempre declarar explicitamente o nível de rigor alcançado e **por que** não atingiu R3 caso seja inferior.

---

## 43. Rastreabilidade Numérica: Todo Número Cita sua Fonte

> Regra adicionada em 2026-07-14 após um ciclo de auditoria (resumos de leitura para o modelo Fable) revelar **5 erros documentais com a mesma anatomia: código correto, documentação errada**. Nenhum era fabricação (§R-06) — todos eram números reais mal rotulados ou mal transcritos, que sobreviveram por não citarem sua fonte. Estende o §30 (ground truth no output) para a documentação.

**Regra:** todo valor numérico registrado em um documento do brain deve ser **regenerável** — deve nomear (a) o **script** que o produz e (b) a **quantidade exata** que representa. Um número sem fonte regenerável é tratado como **NÃO-VERIFICADO** e não pode sustentar um claim, aparecer num COMPILADO/RESUMO, nem entrar numa Proposta.

**A anatomia do erro que esta regra previne** (casos reais do ciclo de auditoria):

| Erro | O que aconteceu | O que faltava |
| ---- | --------------- | ------------- |
| γ "23% / 0.43%" | erro **absoluto** (0.233 / 0.0043) rotulado como **percentual** | dizer a quantidade: absoluto vs. relativo (÷γ = 40.4% / 0.75%) |
| 4ª lei $(\ln\ln X)^3$ | expoente contradiz as leis 1ª+2ª (que dão $^2$) | regenerar de `entropia_salto_quadratico.js` antes de escrever |
| Nicolas $\sigma(n) > \dots$ | função de Robin com direção de Nicolas (falha em n=7) | citar `frente_a_nicolas.cpp` (que testa $N/\varphi(N)$, correto) |
| "247× Miller-Rabin" | razão não bate com os tempos da própria tabela (411/1.7 = 242×) | razão e tempos com os **mesmos algarismos** |
| "30.030 candidatos" | confundiu inteiros com candidatos coprimos (5.760) | a aritmética tem de fechar (φ(30030)=5760 = 720 B) |

**Exigências mínimas para um número em doc:**

1. **Fonte:** nome do script/arquivo que o gera (ex.: `verifica_gamma.cpp`).
2. **Quantidade:** o que o número mede, sem ambiguidade — absoluto vs. relativo, contagem vs. densidade, razão vs. diferença.
3. **Auto-consistência:** se a tabela tem tempos e uma razão, a razão deve ser recomputável dos tempos com os mesmos algarismos significativos.
4. **Distinção de unidades:** nunca escrever um valor absoluto com o símbolo "%".

**Regra de higiene retroativa:** ao encontrar um número sem fonte durante qualquer sessão, o agente deve (a) tentar regenerá-lo do script citado; (b) se reproduzir, anotar a fonte; (c) se **não** reproduzir, sinalizar como suspeito e propor correção via Proposta (§41) — **nunca** silenciar (§35). LOGs históricos e resultados datados são **clarificados com nota**, não reescritos.

---

## 44. Gate de Tautologia Polinomial (fórmula aritmética avaliada em não-primo)

> Regra adicionada em 2026-07-20 após a auditoria de recuperação de `labs_archive/c7_paley_modular` (retratação proposta como R-13/P-016). Fica **ao lado dos controles do §27** (shuffle/jitter): §27 pega artefato estatístico; este pega **erro semântico**.

**A lição que custou um R3.** Em 2026-06-01 declarou-se R3 uma "fórmula exata" para uma quantidade aritmética ($c_5(\Gamma)$), com **erro absoluto zero em 35 primos, incluindo 5 predições cegas out-of-sample** e redução LLL em inteiros exatos. Era **vazia**: a quantidade medida (`0_rep0x0_sz1`) não era $c_5(\Gamma)$ e sim $T[0]=(p-2)(p-3)(p-4)(p-5)(p-6)$, e as órbitas usadas eram polinômios puros em $p$. A "fórmula" era uma **identidade polinomial em $\mathbb{Z}[p]$** — válida para todo $p$, sem traços de Frobenius nem símbolos de Legendre.

> **Validação out-of-sample com erro zero NÃO protege contra erro semântico.** Nenhum controle estatístico (§27–§33) detecta isto: os dados batem porque o objeto medido está errado, não porque há ruído.

**O teste que pega — obrigatório antes de promover a R2+ qualquer fórmula fechada que pretenda descrever uma quantidade aritmética** (dependente de $\mathbb{F}_p$: traços de Frobenius, símbolos de Legendre, somas de Jacobi/Gauss, contagens modulares, cliques de Paley):

1. **Avaliar a fórmula em $p$ não-primo** (e, quando fizer sentido, em $p$ negativo e $p=0$).
2. A fórmula **deve falhar** nesses pontos. Se continuar valendo, ela é uma identidade polinomial/formal e **não tem conteúdo aritmético** → rigor máximo **R0**, registrar e não promover.
3. Em buscas **orbitais/espectrais/WHT/LLL**, **excluir a priori** as componentes que são polinômios puros na variável de escala. Foi exatamente delas que a fórmula falsa foi construída.

**Critério de morte automático:** se um polinômio de grau baixo na variável de escala reproduz o alvo com resíduo relativo < 1e-9, o alvo é **tautológico** — não pode sustentar claim aritmético.

**Implementação disponível** (com auto-teste de ground truth usando as órbitas c₇ conhecidamente ruins, §30):

```bash
node obsidian/labs/sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js
```

Template de auditoria por contagem bruta (8 camadas): `obsidian/labs/sato_tate_vertical_cliques/exploratorio_c6/codigo/c7_independent_audit.py`.

**Gate de arquivamento associado:** ao **arquivar ou fundir um lab**, checar retratações/rebaixamentos pendentes antes de mover artefatos — a retratação do c₇ (06/jun) perdeu-se por ~6 semanas justamente porque o lab foi arquivado no mesmo período sem esse passo.

---

## 45. Governança dos Labs e do Loop Autônomo

> Regra adicionada em 2026-07-26. Um lab passou a operar em **loop autônomo** (agentes agendados que dirigem e executam pesquisa sem humano no ciclo). As regras nasceram dentro desse lab e foram promovidas a camada global. Esta seção registra o que é obrigatório para **todo** lab.

### 45.1 Onde ficam as regras

```
obsidian/labs/_governanca/
  constituicao.md      regras invioláveis do loop (só o dono edita — deny em .claude/settings.json)
  protocolo.md         o ciclo, papéis, coordenação diretor↔executor
  orcamento.md         tetos de ritmo e computação (só o dono edita — ask)
  LABS-INSCRITOS.md    quais labs o loop atende
  TEMPLATE-lab/        esqueleto para inscrever um lab novo
```

Precedência: **este `AGENTS.md` → `obsidian/labs/README.md` → `_governanca/constituicao.md` → `_governanca/protocolo.md` → arquivos de cada lab.** O de cima vence sempre. Um lab não pode afrouxar a constituição; a constituição não contraria este documento.

### 45.2 Separação: pesquisa × engenharia

- `obsidian/labs/` — frentes de **pesquisa** (hipótese → pré-registro → confirmação → veredito);
- `obsidian/engenharia/` — frentes de **engenharia** (motores, performance, GPU: `bitcoin_puzzle`, `index_calculus_gpu`);
- `obsidian/labs_archive/` — encerrados.

O loop autônomo assume o ciclo de hipótese e **não se aplica** a frentes de engenharia. Não inscrevê-las é decisão de desenho, não esquecimento.

### 45.3 `LOG_PESQUISA.md` é obrigatório em todo lab

Todo lab tem `<lab>/LOG_PESQUISA.md` na raiz, registrando **o que foi tentado, o que funcionou, o que falhou, caminhos abandonados, linhas promissoras e hipóteses pendentes** (§1). Seções mínimas:

1. **Inventário de hipóteses** com status — incluindo `⛔ não testar` e o porquê;
2. **Cronologia** de tentativas, com artefatos e motivo de cada falha;
3. **O que NÃO fazer** — cada item declarando o **custo real** da lição. Sem o custo, um agente futuro trata como opinião e repete o erro;
4. **Linhas abandonadas** com motivo e se podem reabrir;
5. **Próximos experimentos** ranqueados.

> Um agente que ignora o LOG e repete técnica já marcada como falha está desperdiçando tempo de pesquisa (§1). O LOG é a única defesa contra isso quando cada sessão começa sem memória.

### 45.4 Numeração de propostas — `P-NNN` é do brain

Propostas de lab usam **`<PREFIXO>-P-NNN`** (ex.: `MER-P-005`), com o prefixo registrado em `LABS-INSCRITOS.md`. `P-NNN` **sem prefixo** pertence exclusivamente ao brain (§41).

Isto não é hipotético: existiam `brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/` e `P-004_motor_v58_estado_atual/` ao mesmo tempo que um lab tinha `P-003` e `P-004` sobre assunto totalmente diverso. Buscar "P-004" no repositório devolvia dois objetos sem relação. Propostas anteriores a 26/jul **não foram renumeradas** (§43: documento datado se clarifica com nota, não se reescreve) — a equivalência fica no `fila.md` do lab.

### 45.4-bis Destino `(e)`: OP madura cujo OBJETO é de lab inscrito → `ROADMAP.md` §4

> Regra adicionada em **2026-08-01, por autorização explícita do dono**, para fechar um impasse medido. Vale para o **curador** e para o **diretor**.

O ciclo de vida da OP tinha quatro destinos — criar lab, manter pendente, descartar, escalar — e **nenhum deles servia** para o caso mais comum da fila: a OP é madura, testável e não duplica nada, mas o **objeto** dela (o grafo, a fórmula, as escalas contaminadas, o nulo) pertence a um lab **já inscrito**. O curador não cria lab sobre objeto de lab ativo (forkaria o núcleo dele) e não toca em lab. Resultado: a OP ficava em §1 **para sempre**, re-anotada a cada despertar.

**O custo era mensurável, não hipotético:** entre 29/jul e 01/ago o diretor registrou **7** OPs novas; **6** eram deste caso (`OP-039`→STV, `OP-040`→IPR, `OP-041`→IPR, `OP-043`→STV, `OP-044`→CTB, e a `OP-034` já resolvida pelo dono). A fila não estava entupida por indecisão — estava sem destino previsto no desenho.

**Separe as duas falhas do critério 3 do curador.** Elas têm destinos opostos:

| falha | o que é | destino |
|---|---|---|
| **(3a) duplicação real** | repete trabalho, re-pesquisa claim ✅, ou se apoia em claim RETRATADO | **(c) descartar** → §3 |
| **(3b) posse do objeto** | não duplica nada; o objeto é de lab inscrito | **(e) encaminhar** → §4 |

**Regras do destino `(e)`:**

1. **Curador** — só encaminha OP que passa nos critérios 1, 2, 4, 5 e 6 e cuja **única** falha no 3 é (3b). Escreve na coluna `Notas`, com data, **o lab destino** e **o que aquele lab precisa decidir**. **Não escreve nada dentro do lab** — o guardrail "nunca tocar em lab existente" continua íntegro, e é justamente por isso que o encaminhamento passa pelo ROADMAP.
2. **Diretor** — no seu Passo 4, na situação *"sem trabalho em andamento"*, **antes** de inventar briefing de exploração: leia `ROADMAP.md` §4 e veja se há linha encaminhada ao lab que você está atendendo. Se houver, ela é candidata **preferencial** a briefing, porque já foi avaliada contra os 6 critérios por um agente que chegou frio. Você pode **aceitar** (vira briefing; mova a linha para §2 com o caminho do lab) ou **recusar por escrito** na coluna `Notas`, com motivo e data. **Recusar é legítimo** — a agenda é do lab.
3. **Duas recusas devolvem a OP a §1**, com os dois motivos registrados. A partir daí o critério 3 está documentadamente resolvido ("o lab dono não a quer") e o curador recupera (a), (c) e (d). **Sem este item a §4 vira um segundo cemitério** e o impasse só teria mudado de endereço.
4. **Exceção `STV`** — a agenda daquele lab é do `SCHEDULER_PESQUISA.md`, não do diretor (`_governanca/LABS-INSCRITOS.md`, "regra de convivência"). Linha encaminhada ao `STV` é recomendação **ao dono**; o diretor **não** a converte em briefing por conta própria.

**Por que a seção é `§4` e não `§1b`:** `detectar-contradicoes.js` identifica seção pela regex `/^##\s*§(\d)\./` — **um dígito só**. Um cabeçalho `§1b` **não casa**, e as OPs abaixo dele seriam contadas silenciosamente como §1, sem erro e sem aviso. O número é **ID de parser**, não posição no ciclo de vida. `verificar-loop.js` passou a exigir §4 (01/ago) para que a seção não possa sumir por descuido. **Não renumere §2 nem §3.**

### 45.5 `D1/D2/D3` (refutação) ≠ `R0–R4` (rigor)

A fila de propostas de um lab prioriza por **régua de refutação**: D3 pode refutar hipótese ativa ou decidir entre modelos rivais; D2 aperta um parâmetro; D1 só adiciona confirmação. **Não confundir com os níveis de rigor R0–R4 do §2**, onde R3 significa "validado, promovível" — sentido quase oposto. A régua chamava-se R1/R2/R3 e foi renomeada em 26/jul justamente por isso.

### 45.6 Lições do primeiro ciclo completo (custo real)

O lab `mertens_oscilacao_segunda_ordem` rodou o ciclo inteiro e produziu 3 devoluções e 1 REFUTADO. As causas são reutilizáveis:

- **Ajuste bom não é evidência.** `MER-P-004` teve `R² = 0,96` fora da amostra em faixa limpa e foi refutada porque a vantagem preditiva era típica de sequências aleatórias de mesma densidade (percentil 45,9). Era o §44 se manifestando por outra porta: **o teste que separa lei de identidade é o das nulas, não o ajuste.**
- **Rode a triagem nula na exploração, não na confirmação.** Era mensurável numa tarde, em faixa já contaminada. Descobrir na confirmação custou as 2 tentativas do §6.3 e a única faixa limpa do lab.
- **Pré-mortem funciona.** O diretor escreveu na proposta o motivo mais provável de ela morrer — e foi exatamente esse. Vale exigir a seção sempre.
- **Revisor deve endurecer, não devolver.** Devolução consome uma das 2 tentativas; critério mais severo não. A única proposta que chegou à confirmação foi a que o revisor endureceu (piso 0,5→0,75, convenção cravada, falsificador novo) em vez de devolver.
- **Regra que depende de disciplina falha** (§40). Os gates §27/§28/§44 só passaram a ter efeito quando entraram na constituição do loop — enquanto eram "boa prática" nos prompts, foram ignorados.

---

## 46. Piso de Rigor para Retratações (a assimetria adicionar × retratar)

> Regra adicionada em 2026-08-02 após auditoria das 13 retratações existentes
> mostrar que elas **não** seguem um padrão único de evidência, e que quatro delas
> (`R-01`, `R-02`, `R-05`, `R-06`) têm a coluna Evidência **vazia** (`—`) no
> `REGISTRY.md` §3. Complementa a §29 (contra-auditoria) e a §43 (rastreabilidade).

### 46.1 A assimetria que esta regra fecha

O projeto tem piso duro para **adicionar** e nenhum para **retirar**:

| operação | exigência hoje |
| --- | --- |
| adicionar claim ao REGISTRY | **R3 mínimo** (§42) + Proposta (§41) + **aprovação explícita do dono no chat** |
| retratar | acrescentar uma linha |

Mas **retratação também é um claim**: "X é falso" é uma afirmação sobre o mundo e
pode estar errada. Não é hipótese — o projeto **já foi mordido duas vezes**, e as
duas cicatrizes estão registradas neste documento como origem de regra:

- **§28** — *"regra adicionada após Red Team com 1 seed causar **retratação falsa**"*;
- **§29** — *"regra adicionada após **retratação incorreta precisar ser revertida**"*.

Ou seja, o custo já foi pago: pelo menos um resultado válido foi derrubado e teve
de ser restaurado. A §29 respondeu a isso exigindo contra-auditoria — mas **só
quando o resultado retratado era R3**. Um resultado R2, ou sem classificação,
continua podendo ser derrubado por asserção.

### 46.2 Duas classes de retratação — e só uma derruba claim

Deliberadamente **binário**, não graduado. O §45.5 registra o custo de escalas
confundíveis (`D1–D3` × `R0–R4`); uma terceira escala repetiria o erro.

| classe | exigência | efeito sobre o claim original |
| --- | --- | --- |
| ✅ **CONFIRMADA** | pelo menos **um** de: (a) **artefato regenerável** — script nomeado + comando + saída; (b) **demonstração formal completa**, sem gap identificado; (c) **fonte publicada** que estabelece o erro ou a precedência | claim vai a **❌ RETRATADO** |
| ⏳ **PENDENTE** | só argumento, analogia, ou medição não reproduzível | claim vai a **⚠️ CONTESTADO** — **não** a ❌ |

**O item que faz a regra funcionar:** uma retratação fraca **não derruba** um
claim, apenas o **suspende**. Claim ⚠️ CONTESTADO não pode sustentar resultado
novo nem entrar em preprint, mas também não é declarado falso — e continua
visível como disputa aberta, não como fato encerrado. É o estado que faltava em
2026-05-11, quando uma retratação de 1 seed derrubou um resultado válido.

Retratação ⏳ PENDENTE que passe **dois ciclos** sem virar CONFIRMADA volta à
pauta: ou alguém produz o artefato, ou o claim é restaurado com a contestação
registrada. Pendência não é arquivo morto.

### 46.3 Todo número de uma retratação cita sua fonte (§43, sem exceção)

A §43 vale para o texto da retratação **como vale para qualquer documento**. Os
números que aparecem no motivo — `99,8%`, `3,62M`, `β = 1,38`, `0,4%` — são
afirmações quantitativas e exigem (a) o script que os gera e (b) a quantidade
exata que medem (absoluto × relativo, contagem × densidade).

**Custo real medido nesta auditoria:** `R-05` afirma *"99,8% artefato de
discretização"* e `R-06` afirma *"correto: 3,62M"*, ambos com Evidência `—`. São
exatamente a anatomia que a §43 existe para impedir: número real, mal ancorado,
que sobrevive por não citar origem — e que ninguém consegue reconferir três meses
depois.

### 46.4 Uma retratação declara UMA causa

Se dois documentos atribuírem causas diferentes ao mesmo `R-NN`, isso é **erro
documental §43**, não detalhe de redação, e deve ser resolvido **antes** de a
retratação contar como CONFIRMADA.

**Caso real que originou o item:** `R-06`. O `RETRACTIONS.md` diz
**"Fabricado"** (número inventado — má conduta); o `brain/README.md` diz
**"contagem inválida devido a sobreposição CRT local"** (bug de dupla contagem —
erro honesto). São materialmente distintos: um acusa o autor, o outro acusa o
código. A mesma retratação não pode significar as duas coisas.

### 46.5 Retratação de artefato publicado preserva o que sobrevive

Ao retratar preprint, artigo ou documento distribuído, a proposta **deve** conter
uma seção declarando **qual leitura do resultado original continua válida** — ou
declarar explicitamente que nenhuma continua.

**Motivo:** retratação total quando a parcial bastaria destrói trabalho correto.
Quase toda alegação forte tem um núcleo condicional honesto por baixo
(*"se X for provado, então Y"*), e esse núcleo costuma ser verdadeiro mesmo quando
a alegação de equivalência é circular. Matá-lo junto é perda pura.

### 46.6 Não é retroativa — mas a dívida fica nomeada

As 13 retratações anteriores a esta data **permanecem como estão**: §43 manda
clarificar registro datado com nota, não reescrevê-lo. Elas devem receber a
classificação da §46.2 numa auditoria única, sem alterar o texto original.

**Levantamento de 02/ago/2026, para não se perder:**

| classe | retratações | observação |
| --- | --- | --- |
| ✅ CONFIRMADA | `R-08`, `R-09`, `R-10`, `R-12`, `R-13` | todas com script nomeado ou vias independentes; `R-13` é o padrão-ouro (8 camadas + contra-auditoria §29 em BigInt + teste em não-primo) |
| ⏳ PENDENTE | `R-01`, `R-02`, `R-03`, `R-04`, `R-05`, `R-06`, `R-07`, `R-11` | argumento correto mas sem artefato regenerável; `R-05` e `R-06` acumulam violação da §43 (número sem fonte) e `R-06` também da §46.4 (duas causas) |

O corte é **cronológico**: a §29 entrou em 11/mai; de `R-08` (16/mai) em diante,
toda retratação tem script ou via independente. Mesmo padrão observado na pesquisa
`concluidas/coordenadas_primoriais/` — **a qualidade de um artefato acompanha a
data em que a disciplina existia**, não o cuidado de quem o escreveu.

⚠️ **Classificar como ⏳ PENDENTE não é dizer que a retratação está errada.** Oito
das treze provavelmente estão certas — `R-11` (identidade trivial de Fourier em
duas linhas) é verificável à mão em minutos. É dizer que **hoje ninguém consegue
reconferi-las sem refazer o trabalho**, e que nenhuma delas deve ser citada como
precedente encerrado sem esse passo.

### 46.7 Higiene de contadores

O `RETRACTIONS.md` traz `# Taxa de sobrevivência Red Team: 8/35 = 23%` e
`# Taxa atualizada: 8/37 = 22%`, ambas paradas na época de `R-10`. Com 79 linhas
de claim no `REGISTRY` e 13 retratações, os dois números estão **obsoletos**.
Contador que não é atualizado vira afirmação falsa por omissão — ou se atualiza
junto com a linha nova, ou se remove.

---

## 47. Arquitetura `research/`: Convivência, Contexto e Isolamento

> Regra adicionada em 2026-08-04 por aprovação explícita do Guilherme. A pasta
> `research/` introduz a arquitetura documental nova sem reescrever em massa o
> legado de `obsidian/`.

### 47.1 Uma entidade, uma origem

Antes de ler ou integrar entidade coberta pela migração, consultar
`research/migracao/propriedade.md`:

- `legado`, `preparada` ou `validada`: `obsidian/` continua autoritativo;
- `migrada`, `legado_projetado` ou `encerrada`: `research/` é autoritativo;
- é proibido escrever a mesma entidade nos dois lados;
- projeção, índice, HTML ou snapshot derivado nunca substitui a fonte indicada no
  manifesto.

Entidade ausente do manifesto permanece legada. Alterar a fase de propriedade não
promove rigor, originalidade, claim ou retratação.

### 47.2 Papéis obrigatoriamente separados

1. **`montador-contexto`**: único papel de tarefa autorizado a percorrer o projeto
   completo. Resolve a propriedade, seleciona fontes, registra conflitos, hashes,
   exclusões e referências não resolvidas. Não pesquisa, conclui, executa ou integra.
2. **`agente-cientifico`**: recebe somente o bundle congelado da tarefa, trabalha
   dentro de `research/tarefas/T-NNN/` e escreve apenas na `outbox/`. Não procura
   contexto adicional nem altera o projeto.
3. **`revisor-integrador`**: valida classificação, evidência, hashes e conclusão;
   integra uma transição canônica ou escala ao dono. Não corrige silenciosamente o
   experimento nem muda critérios depois do resultado.

A segregação não substitui os gates de aprovação humana das §§41–42.

### 47.3 Contrato de tarefa

Toda tarefa nova da arquitetura fica em `research/tarefas/T-NNN/` e contém:

- `tarefa.md` e eventos Markdown append-only com cadeia de hashes;
- `lease/` para posse temporária e recuperação após expiração;
- `bundle/` com `tarefa.md`, `papel.md`, `instrucoes.md`, `contexto.md`,
  `prova-contexto.md`, `manifesto.md` e `arquivos/`;
- `outbox/` como única superfície de escrita do agente científico.

O montador não pode truncar contexto silenciosamente. Acima do limite configurado
(padrão: 1.000.000 bytes textuais), a montagem falha e exige decomposição explícita.
Fonte crítica ausente, hash divergente, conflito de propriedade ou referência não
resolvida bloqueia a execução.

### 47.4 Classificação científica

Documentos novos seguem os vocabulários canônicos em `research/taxonomia/` e os
contratos em `research/schemas/`. Separar sempre:

- `tipo_documento` e `tipo_enunciado`;
- método/modo de sustentação;
- estado epistemológico, estado da prova e estado da execução;
- rigor R0–R4;
- originalidade, publicação e ciclo documental.

`PASSOU` é estado de execução, não confirmação de claim. Estudo, simulação e
benchmark produzem evidência, não demonstração formal. `fato_cientifico` e
`descoberta` são rótulos derivados e não podem ser declarados manualmente.

### 47.5 Armazenamento e projeções

- Markdown + YAML + Wikilinks são persistência canônica da camada nova.
- `brain.db`, WAL, SHM, backups SQLite e scripts de sincronização permanecem
  proibidos.
- Consumidores usam leitura direta ou projeção efêmera/reconstruível.
- `research/projecoes/` é somente saída gerada e pode ser apagada/reconstruída sem
  perda científica.
- Git local é o mecanismo de recuperação nesta etapa; proteção fora da máquina
  permanece pendente.
