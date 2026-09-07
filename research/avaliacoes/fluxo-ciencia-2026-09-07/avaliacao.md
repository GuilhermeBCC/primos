---
id: research.avaliacoes.fluxo-ciencia-2026-09-07
tipo_documento: avaliacao.auditoria
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Avaliação arquitetural: o fluxo está produzindo pesquisa?

## Escopo e conclusão

Avaliação solicitada por Guilherme Farias Lima, feita no papel de arquiteto. Não é parecer de mérito sobre as próprias medições, nem autorização para integração científica. Não muda normas, prioridades ou tarefas.

**O fluxo produz investigação científica, mas não garante sua continuidade.** A evidência sustenta um sistema dominado por detecção e processamento de problemas internos, com classificação insuficiente para medir o produto científico, geração de trabalho superior ao encerramento recente e direção dos labs dependente de a fila anterior permitir. Não sustenta afirmar que nada científico foi feito, que toda revisão é desperdício ou que a zeladoria sozinha explica o problema.

O problema principal é de **seleção, continuidade e medida do trabalho**. Preservar a separação de executor, crítico e integrador é compatível com mudar esses três pontos.

## Método e reprodução

**M1 — censo operacional:** `node research/avaliacoes/fluxo-ciencia-2026-09-07/medir.js`. Saída preservada em `medidas.json`, captura iniciada em **2026-09-07T21:25:34.326Z**. Lê tarefas com `listTasks` e `readTask`, eventos, oportunidades, revisões e labs; chama `retrospectiva.medir` e `planejar.planejar` sem reservar ou emitir trabalho. Inclui hashes dos documentos de tarefas, eventos, oportunidades, pareceres e telemetria lidos.

**M2 — análise do snapshot:** `node research/avaliacoes/fluxo-ciencia-2026-09-07/analisar.js`. Saída preservada em `resumo.json`. Todos os números operacionais abaixo vêm de M1/M2, salvo fonte expressamente diferente. A reprodução de M2 independe de a fila continuar mudando.

**M3 — conferência semântica:** leitura dirigida por `Get-Content` dos arquivos nomeados em cada achado; objetivos também constam em M1. Para a entrega matemática T-148 foram lidas as seções 0, 4–5 e 13, o inventário de seções e a lista de artefatos. Para T-108, seções 1–2; para T-109, seção 0. Não foi feita uma nova revisão integral desses experimentos.

**M4 — verificação da camada:** `npm run research:preflight`, executado nesta avaliação. Resultado: falhou por `research/evidencias/brain/C-020/evidencia.md`, hipótese confirmada no escopo sem R3/R4. Também avisou de divergência de digest no histórico de propriedade e em RC-T-159-r3. O erro C-020 já está registrado em OP-661, localizado por `rg -n '^# OP-.*preflight' research/oportunidades -g '*.md' -g '!*.log.md'`.

Limites de reprodução: M1 é uma leitura sequencial em repositório com trabalho concorrente, não uma transação congelada. Sua data marca o início da captura. Uma nova execução mede outro estado; os hashes permitem comparar os documentos capturados, mas não preservam cada versão de todas as dependências de código. `Infinity` do teto foi serializado como `null` pelo JSON: **não significa teto zero**. A constante foi conferida com `Get-Content research/ferramentas/planejar.js`.

## Medidas

### Estoque e entrada

| Quantidade exata | Resultado | Fonte |
|---|---:|---|
| Tarefas no censo | 172 | M2, `totais.tarefas` |
| Concluídas / falharam / canceladas | 80 / 10 / 28 | M2, `totais.estados` |
| Não terminais | 54, diferença entre total e terminais | M2, mesmos campos |
| Criadas / bloqueadas / contexto pendente | 28 / 15 / 6 | M2, `totais.estados` |
| Tarefas vivas sem transição há mais de 72 horas | 25 | M2, `paradas_72h` |
| Oportunidades de defeito / registro / pesquisa | 562 / 70 / 28 | M2, `totais.oportunidades` |
| Total de oportunidades | 660, soma das classes | M2, mesmo campo |
| Oportunidades aceitas / em tarefa / abertas | 132 / 29 / 79 | M2, `totais.oportunidades_estados` |
| Candidatas da triagem: defeito / pesquisa / registro | 152 / 10 / 16 | M2, `planejamento.candidatas` |
| Posição da primeira candidata de pesquisa | 153ª | M2, `planejamento.primeira_pesquisa_posicao` |

Oportunidade não é tarefa, nem hora trabalhada. Essas contagens mostram a composição da demanda registrada; não medem diretamente a fração do orçamento consumida por manutenção. Também não classificam semanticamente todas as oportunidades: usam a tipagem gravada.

### Entrada e saída por janela

Fonte: M2, `periodos`. Datas no fuso do projeto; a última janela é parcial. “Terminal” inclui cancelamento e falha, portanto não significa resultado científico. São tarefas atualmente terminais cujo último evento cai na janela, não todos os eventos terminais que já ocorreram.

| Janela | Tarefas criadas | Tarefas terminais | Diferença | Devoluções registradas |
|---|---:|---:|---:|---:|
| 10–16/ago | 58 | 43 | +15 | 0 |
| 17–23/ago | 43 | 15 | +28 | 2 |
| 24–30/ago | 23 | 45 | −22 | 20 |
| 31/ago–06/set | 39 | 11 | +28 | 14 |
| 07/set até a captura | 9 | 4 | +5 | 10 |

Desde 31/ago: **48 entradas para 15 terminais**, diferença de **33** (M2, `desde_31ago`). Isso demonstra desequilíbrio recente entre entrada e saída. Não demonstra sozinho que retirar o teto causou o desequilíbrio: não há controle de composição, disponibilidade de atores ou complexidade.

### Onde o tempo de calendário se acumula

Fonte: M2, `espera`, produzido por `retrospectiva.medirVazao`.

| Estado | Horas somadas de residência |
|---|---:|
| bloqueada | 6257,3 |
| contexto_pendente | 4339,7 |
| criada | 3965,0 |
| em_conformidade | 1790,5 |
| montando_contexto | 258,4 |
| executando | 66,8 |

São somas cumulativas entre registros, com tarefas podendo coexistir. **Não são horas de CPU, horas dos agentes ou uma estimativa de custo financeiro.** Não autorizam dizer que somente uma pequena porcentagem do esforço foi ciência: parte do trabalho pode ocorrer antes da transição que o declara. Sustentam localizar estoque e espera, não produtividade por pessoa.

## Achados

### A — O indicador central mistura produtos diferentes

M2 registra **83** tarefas de classe `pesquisa`; **76** delas não têm lab. A origem reconhecida pelo extrator do pulso é `defeito` em **10**, `registro` em **1**, `pesquisa` em **1** e não reconhecida em **71**. “Não reconhecida” não significa sem proveniência: a regex exige uma redação específica. A correção da OP-114 cobre o canal de origem que consegue reconhecer; não resolve a classificação semântica de toda tarefa.

Lendo os objetivos registrados em M1, há contraexemplos concretos ao uso da classe como produto científico: T-129 conta dossiês, T-132 trata de promoção documental, T-136 decide armazenamento de origens, T-137 corrige uma seção, T-140 acrescenta uma camada de triagem por embedding, T-142 dimensiona o passivo documental, T-144 decide destino de código ausente e T-145 estende uma ferramenta de auditoria. Todos estão rotulados `pesquisa` no snapshot. Isso não implica inutilidade; implica que não se pode contá-los como perguntas matemáticas respondidas.

**Consequência:** não é defensável publicar uma taxa histórica de produção científica a partir dessas classes. Esta avaliação não inventa uma porcentagem “verdadeira” sem classificar o corpus de entregas. Ela demonstra que o contador atual não identifica o produto pedido.

### B — Há pesquisa real, mas conclusão operacional não fecha a pergunta

O pulso atual conta **3 hipóteses testadas desde 03/set**: T-108, T-109 e T-148 (M2, `pulso`). A leitura dirigida diferencia:

| Tarefa | O que a entrega investiga | Resultado declarado / limite da avaliação |
|---|---|---|
| T-108 | Existência de mutantes de baixa divergência no comparador de carries | Negativo pelo critério de morte; é validação de instrumento com conteúdo aritmético. A leitura das seções 1–2 mostra que a tabela anterior já permitia antecipar o negativo. Isso tem valor de reprodução, mas não equivale a uma pergunta totalmente nova. |
| T-109 | Cegueira do comparador de suporte a famílias de mutações | Validação sistemática de instrumento; a seção 0 declara enumeração e verificações. Não é simples conserto de texto. |
| T-148 | Robustez da assinatura espectral do erro de contagem de números livres de potências | Investigação matemática com reprodução, controles e ressalvas; o front matter e a seção 13 dizem `inconclusivo`, embora a tarefa seja `concluida`. |

Fontes de leitura: `Get-Content research/tarefas/T-108/outbox/resultado.md`, idem T-109 e T-148; seções descritas em M3. Não reexecutei esses experimentos nem atestei originalidade matemática. Os resultados numéricos científicos desses relatórios não são promovidos por esta avaliação.

O contraexemplo T-148 é particularmente útil: houve produção de evidência e redução parcial de incerteza, mas a pergunta não recebeu veredito fechado. `medirPulso`, lido em `research/ferramentas/retrospectiva.js`, aceita tarefa `concluida` sem consultar `estado_execucao` da entrega. Assim, a mesma saída “hipótese testada” reúne reprodução, validação de instrumento e resultado inconclusivo.

**Ajuste necessário à minha resposta anterior:** exigir apenas “pergunta respondida” também esconderia progresso parcial legítimo. Devem aparecer separadamente experimento executado, incerteza reduzida, pergunta encerrada e originalidade estabelecida.

### C — A proteção à pesquisa é condicional e indireta

M1 executou `congelamentoPesquisaAtivo`: **false**. O congelamento OP-378 **não explica a situação atual**. A leitura do histórico da OP-378 registra seu encerramento em 26/ago; o efeito atual foi medido, não inferido desse histórico.

M2 mediu a regra do vazio **desligada**, alimentada pelos pulsos armazenados de 03/set e 07/set, com **0 e 1**. Isso difere do pulso recalculado em M1, que já conta **3**: um é o sinal persistido consumido pelo planejador, outro é uma nova medição. Não são números concorrentes do mesmo instante.

A primeira candidata de pesquisa está na posição **153**, atrás de **152 defeitos**. Essa posição é de triagem, **não equivale a 152 rodadas de espera**: o planejador pode processar mais de uma candidata por rodada. Mesmo assim demonstra que a ordenação normal coloca a demanda científica depois do passivo selecionado.

Lendo `despertar.js` nas faixas de zeladoria, estados, bloqueadas, labs órfãos e planejamento, a geração de direção científica só é considerada depois das filas anteriores. A política da zeladoria, lida em `FLUXO.md`, exige drenagem prioritária. Isso demonstra possibilidade estrutural de privação; o censo não identifica quantas rodadas efetivamente foram consumidas por essa faixa. Não há aqui ensaio causal que isole zeladoria de bloqueios, revisões ou falta de atores.

O teto padrão está em `Infinity`, por decisão documentada no comentário de `planejar.js`; portanto falta de vagas sob o teto padrão **não explica a situação atual**. O risco atual é admitir trabalho sem garantir capacidade para executá-lo.

### D — A ligação entre tarefas e programa científico está incompleta

Dos **9 labs abertos**, **7** não possuem tarefa viva vinculada. Nos outros, a tarefa viva é T-129, de contagem de dossiês, ou T-149, investigação do expoente de amplitude, ainda `criada` e com somente o evento de criação. Fonte: M2, `labs_abertos` e `casos`.

O indicador oficial “labs com atividade” marca **3 de 18**. A leitura de `medirPulso` explica que basta uma tarefa não terminal vinculada; não exige execução recente. Por isso lab com tarefa apenas criada ou bloqueada pode parecer ativo. Além disso, pesquisas sem campo `lab` ficam invisíveis a essa ligação; T-148 é um exemplo, embora a entrega trate de objeto relacionado ao lab unificação, cujo `lab.md` foi lido nesta avaliação.

Há um segundo ponto cego: **as 10 tarefas `falhou` não têm lab**, enquanto o contador oficial informa **0 falhas não absorvidas**. Fonte: M2, `falhas`; leitura de `retrospectiva.js`, filtro que retorna falso quando `!f.lab`. O zero significa que nenhuma falha vinculada exigiu absorção; **não prova que todo resultado negativo alimentou uma próxima decisão científica**. Também não prova que nada foi reaproveitado: propostas e referências entre tarefas podem transmitir conhecimento por outro caminho.

### E — A revisão contém valor, mas a reentrega acumula custo

Há **46 transições para `devolvida` em 26 tarefas**. T-148 registra **52 eventos, 8 entregas e 7 devoluções**; T-109, **29 eventos, 3 entregas e 2 devoluções**. T-108 chegou ao resultado negativo com **1 entrega e nenhuma devolução**. Fonte: M2, `totais` e `casos`.

Lendo as erratas e a seção 13 de T-148, algumas revisões corrigiram matéria relevante: atribuição de independência que não existia, interpretação do critério e universais que os nulos não sustentavam. Outras correções tratam de fidelidade de transcrição, hashes e redação. Não é legítimo concluir que todas as voltas foram burocráticas ou dispensáveis.

O que se pode concluir: uma entrega científica pode consumir repetidos ciclos de redação e julgamento. Falta nesta avaliação um experimento que compare a mesma entrega sob revisão consolidada com o protocolo atual; logo não há estimativa demonstrada de economia ao simplificar.

### F — O fluxo consegue transformar estudo do instrumento em frente contínua

Lendo os objetivos de T-112 a T-125 e T-162 a T-169 em M1, há uma sequência de estudos de janela, arredondamento, quantis, seeds e seleção do indicador de espera. T-168 e T-169 são `pesquisa`, embora nasçam dessa investigação da telemetria do fluxo. Há perguntas estatísticas testáveis ali; o problema é sua distância do objeto de teoria dos números e a ausência, nesses objetivos, de uma decisão científica nominal que dependa do próximo refinamento.

Isso sustenta uma hipótese de causa: **um sistema que abre novas tarefas a cada limitação encontrada consegue fazer pesquisa metodologicamente cuidadosa sobre si mesmo indefinidamente**. A validade local da tarefa não garante prioridade global. Critério de morte por tarefa não substitui um critério de encerramento da frente de manutenção.

### G — Consertos anteriores melhoraram partes, sem demonstrar recuperação sustentada

O pulso armazenado de 07/set-8 compara com 03/set e registra queda de **34 para 23 alvos com parecer bloqueante** e de **17 para 15 tarefas bloqueadas**. Fonte: `Get-Content research/projecoes/retrospectiva-2026-09-07-8.md`, seção Encerrados, gerador `retrospectiva.js`. São números históricos publicados, não uma reconstrução independente de cada fechamento.

No snapshot M2 há **24 pareceres bloqueantes abertos**, enquanto M1 registra **23 alvos**: pareceres e alvos são quantidades diferentes. Misturá-las apagaria justamente a melhora que se pretende avaliar.

A correção do canal de classe é documentada nas OP-114 e OP-212, lidas com `Get-Content`; a classificação atual ainda contém os contraexemplos do achado A. A emissão da retrospectiva segue uma pendência registrada em OP-569 (`aceita` no censo). O efeito que importa — produção científica sustentada — não pode ser estabelecido comparando somente essas quedas: a entrada recente continua maior que a saída e a ligação aos labs continua incompleta.

## Explicações rivais e o que não caiu

- **“Não há ideias científicas.”** Não explica tudo: há oportunidades de pesquisa elegíveis e T-149 criada, além da produção T-148. A qualidade de todas as candidatas não foi revisada; existência não equivale a prontidão.
- **“Os consertos são todos desnecessários.”** Refutado como universal pela leitura de correções substantivas de T-148. A confiabilidade das medições realmente depende de certos consertos.
- **“A montagem é o gargalo dominante.”** Não é o que a residência acumulada indica. A maior espera está em bloqueada, contexto pendente e criada; isso não mede o custo cognitivo do bundle.
- **“Mais atores resolveriam.”** É uma possibilidade não testada. Aumentar atendimento pode diminuir estoque, mas não corrige sozinho a composição da demanda, os rótulos ou o encadeamento científico.
- **“O sistema não funciona.”** Forte demais. Há rastreabilidade, resultados negativos, reexecuções relatadas e revisão capaz de corrigir conclusões. A falha demonstrada é converter essas capacidades em programa científico contínuo.

## Propostas proporcionais à evidência

1. **Dar capacidade explícita a uma frente científica existente**, incluindo sua execução e revisão. A frente deve nomear a pergunta matemática, o experimento que separa alternativas e a decisão seguinte em cada desfecho. O denominador deve ser ordens efetivamente atendidas; não títulos com classe pesquisa. Minha sugestão anterior de proporção 2:1 era uma escolha de desenho, **não uma razão derivada dos dados**.
2. **Limitar a interrupção ao impedimento demonstrado da tarefa escolhida.** Um defeito que invalida o resultado exige solução ou reescopo. Um refinamento de telemetria pode aguardar. Isso requer nomear consumidor e comando que falha, aproveitando a proveniência já exigida; não pede nova comissão nem novo catálogo de normas.
3. **Encerrar a frente de manutenção por suficiência operacional.** Antes de uma nova tarefa sobre o instrumento, explicitar qual decisão muda com o resultado. Se o refinamento não muda a decisão, registrá-lo sem convertê-lo automaticamente em execução prioritária. Aplicar primeiro à sequência de calibração do indicador de espera.
4. **Corrigir a leitura do produto usando os artefatos existentes.** Separar manutenção, migração, validação de instrumento e investigação matemática; mostrar resultado negativo, parcial/inconclusivo e pergunta encerrada. O primeiro passo pode ser uma classificação explícita da frente piloto, sem migrar retrospectivamente toda a árvore.
5. **Fechar o encadeamento da frente piloto.** Vincular cada entrega à pergunta e ao lab, e escolher o próximo teste a partir do resultado, inclusive quando negativo. Campo ausente deve aparecer como cobertura desconhecida; não como zero falhas de absorção.

Essas são propostas ao dono, não alterações executadas. A avaliação não recomenda abolir o julgamento independente ou promover claims para melhorar um painel.

## Como avaliar se a mudança funcionou

Usar uma frente e os mesmos registros já disponíveis. Declarar antes do piloto: pergunta, capacidade de atendimento, limite de esforço, controles, desfechos possíveis e o que interrompe a execução. Medir ordens atendidas, chegada à primeira evidência, devoluções e a decisão científica produzida. Comparar com a linha de base sem tratar duração de calendário como esforço.

O piloto melhora o processo se consegue produzir evidência examinável e uma decisão científica compatível com ela, dentro do limite declarado. Resultado negativo ou parcial pode contar como aprendizado; não deve se transformar automaticamente em “pergunta encerrada”. Se apenas cresce o número de tarefas, de relatórios ou de hipóteses rotuladas, o problema permanece.

## Não aplicado, encerrados e limites finais

Nenhuma política foi alterada nesta avaliação. OP-569 continua como pendência já registrada; OP-114 e OP-212 são precedentes das correções de classe; OP-343 é precedente da dificuldade de medir atividade de lab. A melhora parcial em bloqueios foi reconhecida acima, sem atribuição causal automática.

Não foi revalidado o conjunto de teoremas ou claims do acervo. Não foram medidos tokens, custo financeiro, disponibilidade dos atores, execução fora dos eventos ou cobertura integral dos despachos. A coleta dos objetivos e a leitura dos títulos foram censitárias; a leitura humana dos objetivos e das entregas foi dirigida e identificada. Por isso este relatório oferece um diagnóstico operacional completo no escopo declarado e hipóteses causais delimitadas, **não uma contagem definitiva de descobertas científicas nem uma prova causal de qual mudança maximiza a pesquisa**.

O preflight impede declarar a camada global validada. Os arquivos desta avaliação ficam como rascunho para exame; não foram integrados como decisão canônica.

Verificação final: M2 foi reexecutado e seu JSON comparado estruturalmente ao `resumo.json` preservado, com igualdade exata. Um cruzamento por `node -e` do snapshot comparou `status` de cada tarefa ao destino da última transição, usando `criada` na ausência de transição: as 172 conferiram. O preflight foi repetido após criar os cabeçalhos e históricos; manteve o mesmo erro C-020 e os mesmos avisos, sem apontar erro nos artefatos desta avaliação. Isso valida a consistência dessas agregações, não equivale a revisão independente de suas interpretações.

## Errata de 2026-09-07 — residência atribuída à captura errada

A revisão adversarial da proposta encontrou uma diferença entre a tabela de residência acima e M2. Conferência por `node research/avaliacoes/fluxo-ciencia-2026-09-07/analisar.js` e leitura JSON de `medidas.json` e `resumo.json` confirmou: ambos os arquivos preservados concordam. A tabela do texto usou uma execução preliminar, mas atribuiu seus números ao snapshot posterior. A atribuição foi errada; não há evidência de alteração do snapshot.

Os valores de M2 para os estados afetados são: `bloqueada` **6257,7 h**, `contexto_pendente` **4339,9 h**, `criada` **3965,6 h**, `montando_contexto` **258,5 h**. Os outros valores da tabela conferem. O comando de conferência é `node -e "const fs=require('fs');const a=JSON.parse(fs.readFileSync('research/avaliacoes/fluxo-ciencia-2026-09-07/resumo.json','utf8').replace(/^\uFEFF/,''));console.log(a.espera.map(x=>x.estado+': '+x.horas).join('\n'));"`. São horas de residência somadas, com as mesmas limitações já declaradas. A ordem dos estados e o diagnóstico não mudam. A tabela original foi preservada como registro datado, corrigida por esta nota.
