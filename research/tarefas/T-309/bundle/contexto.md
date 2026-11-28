---
id: bundle:5ddc9576-4647-4d2e-b84b-f48324cf314b:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:5ddc9576-4647-4d2e-b84b-f48324cf314b
---

# Contexto — T-309

## research/MANIFESTO.md

---
id: research.manifesto
tipo_documento: governanca.constituicao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-29
---

# Manifesto da Arquitetura Documental de Pesquisa

**Autor intelectual:** Guilherme Farias Lima  
**Status:** implementação inicial ativa com convivência controlada  
**Escopo:** camada `research/`; nao altera nem reinterpreta artefatos historicos

## 1. Finalidade

Esta arquitetura transforma pesquisa em uma cadeia auditavel:

```text
pergunta -> contexto congelado -> tarefa -> execucao -> evidencia -> revisao
         -> integracao -> projecoes
```

O objetivo nao e aumentar a quantidade de documentos. E garantir que cada afirmacao
tenha natureza, escopo, evidencia, estado e responsabilidade inequivocos.

## 2. Principios invariantes

1. Toda ideia, hipotese, prova, experimento, resultado e derivacao pertence a
   **Guilherme Farias Lima**.
2. Documento historico e imutavel no sentido epistemico: pode receber anotacao ou
   relacao posterior, mas seu estado passado nao e reescrito como se nunca tivesse
   existido.
3. Tipo de artefato, tipo de afirmacao, rigor, resultado de teste, estado de claim,
   originalidade, maturidade editorial e estado operacional sao dimensoes distintas.
4. `PASSOU` significa que um teste passou. Nao significa que uma hipotese foi provada,
   que um claim foi confirmado ou que um artigo e publicavel.
5. `R4` significa evidencia formal ou independentemente estabelecida no escopo
   declarado. Publicabilidade e originalidade sao julgadas em eixos separados.
6. Nenhum agente cientifico recompõe contexto por conta propria. Ele recebe um
   **bundle imutavel** montado e verificavel.
7. Nenhuma superficie autoritativa admite dual-write. Ha um escritor por transicao;
   vistas humanas sao projecoes, nunca uma segunda fonte de verdade.
8. Integracao e ato diferente de producao. Quem produz evidencia nao a integra sozinho
   ao registro canonico.
9. Ausencia de precedente nao prova originalidade. Evidencia numerica nao prova uma
   afirmacao universal. Prova correta de resultado conhecido nao cria novidade.
10. Conflito nao e resolvido por precedencia silenciosa: ele vira objeto explicito,
    bloqueante e rastreavel.

## 3. As cinco camadas

| camada | conteudo | regra |
|---|---|---|
| normativa | taxonomias, schemas, governanca | versionada e citada pelo bundle |
| contexto | fontes selecionadas + hashes + conflitos | imutavel por tarefa |
| trabalho | tarefa, execucao, outputs e evidencias | isolada por escopo |
| integracao | decisao revisada + evento canonico | escritor unico |
| projecao | estado resumido, filas, indices, dashboards | sempre regeneravel |

## 4. Fontes e projecoes

Uma informacao nasce uma vez na superficie canonica de sua classe. Qualquer repeticao
e referencia ou projecao.

- eventos de ciclo de vida sao append-only;
- conteudo cientifico tem identidade estavel e revisoes explicitas;
- bundles sao imutaveis e identificados por digest;
- outputs brutos nunca sao sobrescritos;
- resumos nunca vencem o registro canonico;
- uma projecao divergente e defeito, nao fonte concorrente.

O contrato detalhado esta em `research/governanca/FONTES-E-ESCRITA.md`.

## 5. Unidade epistemica

A unidade minima nao e o arquivo, mas a afirmacao qualificada:

```yaml
id: A-<namespace>-<numero>
tipo_enunciado: hipotese_experimental
escopo: ...
rigor: R1
estado_epistemico: apoiado
modo_sustentacao: [evidencia_computacional]
```

Um arquivo pode conter varias afirmacoes, cada uma com estado diferente. Retratacao
parcial deve atingir uma clausula, nunca derrubar por conveniencia o documento inteiro.

## 6. Contrato dos papeis

- **agente-cientifico:** na etapa 0 seleciona e congela o contexto; da etapa 1 em diante
  executa apenas a tarefa do bundle que congelou; nao integra nem promove. O papel
  `montador-contexto`, que fazia a etapa 0 ate 2026-08-25, foi aposentado nele;
- **revisor-critico:** ataca o merito da entrega e mede a distancia entre o medido e o
  concluido; nao integra, nao promove e nao propoe a tese substituta;
- **revisor-integrador:** valida proveniencia, semantica e conformidade; e o unico que
  autoriza a transicao para a superficie canonica correspondente.

Merito e conformidade sao eixos independentes: uma entrega impecavel no procedimento pode
nao sustentar a propria conclusao, e e por isso que os dois revisores nao sao o mesmo papel.

Antes desses quatro ha tres que decidem **o que perseguir**, e que `DEC-004` criou ao tirar o
dono do gate: **planejador** converte oportunidade em tarefa e recusa por padrao; **curador**
abre lab quando a oportunidade nao cabe em tarefa; **diretor** dirige lab que existe, decompoe
tarefa bloqueada e absorve falha. Nenhum dos tres executa, julga, classifica ou promove.
Contrato completo em [[research/governanca/PAPEIS.md]].

O dono conserva todas as decisoes que as normas superiores reservam a Guilherme.

## 7. Criterio de conclusao arquitetural

Uma entrega so esta integrada quando:

1. o bundle de origem e identificavel e integro;
2. os artefatos satisfazem o schema de sua classe;
3. toda evidencia aponta para inputs, comando/metodo, outputs e escopo;
4. o revisor registra decisao e ressalvas;
5. uma unica transicao canonica e anexada;
6. projecoes podem ser reconstruidas sem interpretar prosa livre.

## 8. Compatibilidade historica

Esta camada nao renumera `C-NNN`, `R-NN`, `P-NNN`, `OP-NNN`, `B-NNN`, `N-NNN` ou
`T-NNN`. IDs locais recebem apenas namespace qualificador. Termos legados permanecem
citaveis, com aliases e classificacao registradas em `research/migracao/`.

## 9. Comandos operacionais

```text
npm run research:validate
npm run research:project
npm run research:task -- create --root research/tarefas ...
npm run research:context -- assemble --task-dir research/tarefas/T-NNN --entities <IDs>
npm run research:migrate -- prepare-claim --claim C-NNN ...
```

`research:context -- assemble` resolve propriedade, inclui automaticamente o núcleo do
brain, papel, normas e schemas, segue Wikilinks de arquivo e congela tudo no bundle. A
montagem falha se alguma referência selecionada não puder ser resolvida.

## research/taxonomia/documentos.md

---
id: research.taxonomia.documentos.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-10
---

# Tipos canônicos de documento

**Autor intelectual:** Guilherme Farias Lima

Esta é a fonte canônica do campo `tipo_documento`. Os valores são hierárquicos,
escritos em português e devem ser usados exatamente como aparecem abaixo. Nome de
pasta, extensão ou título não substitui a classificação.

## Governança

| Valor | Função |
|---|---|
| `governanca.norma` | regra normativa versionada |
| `governanca.constituicao` | princípios superiores da arquitetura |
| `governanca.protocolo` | procedimento obrigatório |
| `governanca.papel` | atribuições e limites de um papel |
| `governanca.template` | estrutura reutilizável sem conteúdo científico próprio |
| `governanca.decisao` | decisão autorizada e sua justificativa |

## Operação

| Valor | Função |
|---|---|
| `operacao.tarefa` | projeção operacional de uma tarefa |
| `operacao.briefing` | contrato de passagem entre papéis |
| `operacao.fila` | projeção derivada de itens aguardando ação |
| `operacao.estado` | projeção derivada do estado global |
| `operacao.roadmap` | oportunidades e prioridades |
| `operacao.log` | memória curada de tentativas e decisões |
| `operacao.diario` | cronologia de sessão ou ciclo |
| `operacao.manifesto_contexto` | contexto congelado e imutável entregue ao executor |
| `operacao.evento` | extensão operacional: evento imutável da máquina de estados |
| `operacao.lease` | extensão operacional: concessão temporária de escritor único |
| `operacao.historico_arquivo` | histórico append-only de mudanças de um arquivo, com motivo |

`operacao.evento` e `operacao.lease` são extensões estritamente operacionais. Não
classificam evidência, afirmação ou resultado científico.

## Investigação

| Valor | Função |
|---|---|
| `investigacao.pergunta` | pergunta de pesquisa delimitada |
| `investigacao.objetivo` | objetivo mensurável |
| `investigacao.hipoteses` | conjunto de hipóteses e critérios de morte |
| `investigacao.conjectura` | conjectura matemática formal |
| `investigacao.tese_argumentativa` | tese sustentada por argumentos e fontes |
| `investigacao.proposta` | proposta ainda não integrada |
| `investigacao.pre_registro` | hipóteses, métricas e critérios congelados antes do teste |
| `investigacao.plano_estudo` | desenho planejado de estudo |
| `investigacao.oportunidade` | item detectado e ainda não decidido, com tipo e critério de morte |

## Formal

| Valor | Função |
|---|---|
| `formal.definicoes` | definições, notação e escopo formal |
| `formal.modelo_teorico` | modelo e suas hipóteses |
| `formal.derivacao` | cadeia de derivação ainda não declarada prova |
| `formal.rascunho_demonstracao` | demonstração incompleta ou não verificada |
| `formal.prova` | demonstração completa no escopo declarado |
| `formal.contraexemplo` | objeto que refuta afirmação universal |
| `formal.obstrucao_no_go` | obstrução ou impossibilidade demonstrada |

## Estudo

| Valor | Função |
|---|---|
| `estudo.protocolo` | desenho executável e pré-especificado |
| `estudo.relatorio` | análise e conclusão limitada ao estudo |
| `estudo.registro_execucao` | registro reproduzível de uma execução concreta |

## Evidência

| Valor | Função |
|---|---|
| `evidencia.dossie` | ponto canônico de sustentação de um enunciado |
| `evidencia.dataset` | conjunto de dados identificado |
| `evidencia.dados_entrada` | entradas concretas de uma execução |
| `evidencia.codigo` | código identificado por versão ou digest |
| `evidencia.workflow` | encadeamento reproduzível de operações |
| `evidencia.ambiente` | runtime, máquina, dependências e flags |
| `evidencia.saida_bruta` | saída não interpretada e imutável |
| `evidencia.resultado_processado` | transformação rastreável da saída bruta |
| `evidencia.figura_tabela` | representação derivada com fonte declarada |
| `evidencia.fonte_primaria` | fonte original ou autoridade primária |
| `evidencia.fonte_secundaria` | síntese ou comentário sobre fonte primária |

## Avaliação

| Valor | Função |
|---|---|
| `avaliacao.relatorio_validacao` | esperado, obtido, controles e conclusão do teste |
| `avaliacao.red_team` | tentativa explícita de refutação |
| `avaliacao.revisao_adversarial` | crítica independente de método ou conclusão |
| `avaliacao.revisao_critica` | parecer de mérito sobre uma entrega, com severidade e menor conserto |
| `avaliacao.retrospectiva` | crítica medida do fluxo de trabalho, não da pesquisa |
| `avaliacao.parecer` | parecer estruturado |
| `avaliacao.auditoria` | verificação de integridade, proveniência ou processo |
| `avaliacao.veredito` | aplicação dos critérios pré-registrados |
| `avaliacao.reproducao_independente` | repetição por caminho independente |
| `avaliacao.correcao` | correção localizada, preservando histórico |
| `avaliacao.retratacao` | retirada total ou parcial devidamente autorizada |

## Síntese

| Valor | Função |
|---|---|
| `sintese.nota_tecnica` | explicação técnica delimitada |
| `sintese.revisao_narrativa` | revisão não sistemática da literatura |
| `sintese.revisao_sistematica` | revisão com protocolo de busca e seleção |
| `sintese.estado_da_arte` | panorama crítico do conhecimento atual |
| `sintese.meta_analise` | síntese quantitativa de estudos |
| `sintese.relatorio_final` | encerramento honesto de uma linha ou tarefa |

## Publicação

| Valor | Função |
|---|---|
| `publicacao.preprint` | manuscrito público não publicado por periódico |
| `publicacao.artigo` | artigo científico |
| `publicacao.tese_academica` | tese acadêmica |
| `publicacao.dissertacao` | dissertação acadêmica |
| `publicacao.suplemento` | material suplementar |
| `publicacao.apresentacao` | apresentação |
| `publicacao.poster` | pôster científico |

## Invariantes

- `tipo_documento` descreve o artefato; `tipo_enunciado` descreve uma afirmação.
- Contêiner não herda automaticamente o estado epistemológico de seu conteúdo.
- `fato_cientifico` e `descoberta` são classificações derivadas e não são campos
  declarativos permitidos.
- Termos ingleses sobrevivem somente como aliases documentados em
  `research/taxonomia/aliases-legado.md`.

## research/taxonomia/enunciados.md

---
id: research.taxonomia.enunciados.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Tipos canônicos de enunciado

**Autor intelectual:** Guilherme Farias Lima

Esta é a fonte canônica do campo `tipo_enunciado`. O tipo identifica a função
epistemológica da afirmação, não seu grau de rigor, estado, originalidade ou mérito.

## Estrutura e método

| Valor | Significado |
|---|---|
| `definicao` | escolha explícita de significado |
| `notacao` | convenção simbólica |
| `escopo` | domínio onde o texto se aplica |
| `premissa` | condição assumida pelo argumento |
| `metodo` | procedimento empregado |
| `pergunta` | questão ainda sem resposta afirmada |
| `intuicao` | ideia geradora sem sustentação suficiente |

## Investigação e tese

| Valor | Significado |
|---|---|
| `hipotese_experimental` | afirmação falseável por observação ou experimento |
| `conjectura_matematica` | afirmação matemática formal ainda não demonstrada |
| `predicao` | resultado esperado antes do teste |
| `tese_argumentativa` | conclusão sustentada por argumentos e fontes |

## Matemática formal

| Valor | Significado |
|---|---|
| `axioma` | premissa formal adotada |
| `lema` | resultado auxiliar demonstrado |
| `proposicao_demonstrada` | resultado demonstrado de escopo delimitado |
| `teorema` | resultado matemático acompanhado de prova válida |
| `corolario` | consequência demonstrada de resultado anterior |
| `identidade` | igualdade válida sob as condições declaradas |
| `equivalencia` | equivalência lógica ou matemática demonstrada |
| `limite` | afirmação assintótica ou de convergência |
| `afirmacao_condicional` | conclusão dependente de hipóteses nomeadas |
| `contraexemplo` | objeto verificado que refuta afirmação universal |
| `no_go` | impossibilidade ou obstrução demonstrada |

## Observação e resultado

| Valor | Significado |
|---|---|
| `observacao` | fato observado sem mecanismo atribuído |
| `medicao` | valor obtido por procedimento declarado |
| `estimativa` | aproximação com incerteza ou erro |
| `resultado_computacional` | conclusão limitada ao cálculo e domínio executados |
| `resultado_experimental` | conclusão limitada ao experimento executado |
| `resultado_estatistico` | conclusão estatística com população e incerteza declaradas |
| `resultado_benchmark` | conclusão de desempenho no ambiente declarado |
| `resultado_negativo` | ausência, falha ou obstrução sustentada no escopo |
| `reproducao_resultado_conhecido` | reprodução sem reivindicação de novidade |

## Interpretação e decisão

| Valor | Significado |
|---|---|
| `interpretacao` | leitura explicativa distinguida do resultado bruto |
| `limitacao` | restrição conhecida da evidência ou conclusão |
| `afirmacao_precedencia` | afirmação verificável sobre anterioridade |
| `afirmacao_originalidade` | afirmação de diferença em relação à literatura |
| `veredito` | resultado da aplicação de critérios pré-registrados |
| `correcao` | substituição localizada de enunciado anterior |
| `retratacao` | retirada total ou parcial de enunciado anterior |

## Regras de uso

- `tipo_enunciado` não muda automaticamente quando um teste passa.
- `conjectura_matematica` só pode ser reclassificada após prova completa; quando a
  prova for independente, `estado_prova` registra isso separadamente.
- `resultado_computacional`, `resultado_experimental`, `resultado_estatistico` e
  `resultado_benchmark` nunca autorizam generalização além do escopo medido.
- `teorema`, `lema`, `proposicao_demonstrada` e `corolario` exigem rastreabilidade
  para `formal.prova`.
- Uma única nota pode conter vários enunciados; cada um recebe ID e classificação
  próprios quando sustenta decisão ou claim.

## research/taxonomia/estados.md

---
id: research.taxonomia.estados.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-31
---

# Estados canônicos e eixos independentes

**Autor intelectual:** Guilherme Farias Lima

Cada eixo responde a uma pergunta diferente. É proibido inferir um eixo a partir de
outro sem regra explícita e evidência rastreável.

## `estado_documental`

`rascunho | em_revisao | ativo | final | substituido | arquivado`

Eventos e bundles usam `final` quando congelados. Sua imutabilidade é uma regra do
tipo documental e da cadeia de hashes, não um sétimo estado. `ativo` significa norma
ou projeção vigente, não validade científica.

## `estado_epistemico`

`nao_testado | em_teste | apoiado | apoiado_parcialmente | confirmado_no_escopo |
inconclusivo | contestado | refutado | retratado | superado`

- `confirmado_no_escopo` exige escopo explícito e rigor compatível.
- `contestado` impede uso silencioso como premissa.
- `retratado` preserva o registro histórico e aponta para a retratação.
- `superado` preserva a validade histórica, mas indica formulação sucessora.

## `estado_prova`

`nao_iniciada | rascunho | incompleta | completa | verificada_independentemente |
invalidada`

`formal.prova` exige `completa` ou `verificada_independentemente`.
`formal.rascunho_demonstracao` não pode declarar esses dois estados.

## `estado_execucao`

`nao_executado | executando | passou | falhou | inconclusivo | erro`

`passou` significa apenas que a execução satisfez o critério pré-registrado. `erro`
identifica execução inválida; não constitui evidência contra a hipótese.

## `fase_estudo`

`planejamento | exploratorio | confirmatorio | reproducao | replicacao | sintese`

Reprodução repete um resultado pelo mesmo caminho controlado; replicação usa fonte,
equipe ou método independente. A fase não substitui `estado_execucao`.

## `desenho_estudo`

`experimento | observacional | simulacao | benchmark | estudo_de_caso |
prova_de_conceito | verificacao_exaustiva | analise_formal | revisao_literatura |
meta_analise`

Verificação exaustiva demonstra somente o domínio realmente esgotado. Análise formal
só usa `demonstra` quando acompanhada de `formal.prova` completa.

## `originalidade`

`nao_avaliada | conhecida | reconstrucao_independente | adjacente |
candidata_original | originalidade_aprovada`

Somente decisão humana autorizada após busca de precedência pode registrar
`originalidade_aprovada`. Busca sem resultado não prova originalidade.

**Referente:** o eixo classifica **o documento que carrega o campo** — como aquele
artefato foi produzido (extração verbatim, reconstrução independente, síntese candidata a
original) —, nunca a originalidade do enunciado, fórmula ou fato de que o documento trata.
Quando o que precisa ser registrado é a precedência do OBJETO (por exemplo, "este teorema já
era conhecido antes deste documento existir"), essa afirmação vai em prosa no corpo do
documento, com fonte citável, e não neste campo. Um par de documentos que descreve o mesmo
objeto (uma medição e uma nota de precedência sobre ela, por exemplo) pode legitimamente
divergir neste campo, porque cada um está classificando a própria produção, não o objeto
comum. Ambiguidade medida em `OP-270`: dois documentos do par `MED-C093`/`PREC-C093` usavam
o campo com referentes diferentes — um sobre a própria produção, outro sobre o enunciado —
sem que a norma declarasse qual dos dois era o certo.

## `estado_publicacao`

`interno | rascunho | preprint_pronto | nao_submeter | submetido | publicado |
retirado`

## `rigor`

| Valor | Significado mínimo |
|---|---|
| `R0` | ideia ou intuição declarada |
| `R1` | teste exploratório com ground truth quando aplicável |
| `R2` | sinal substancial, ainda sem validação completa |
| `R3` | validado no escopo e reproduzido conforme a norma |
| `R4` | prova robusta ou validação independente publicável no aspecto técnico |

Rigor não codifica originalidade nem estado de publicação.

## `forca_refutacao`

`D1 | D2 | D3`

D1–D3 mede exclusivamente a força com que uma proposta tenta refutar outra. Não é
nível de rigor, estado epistemológico ou prioridade de tarefa.

## `estado_operacional` de tarefa

Cadeia linear:

`criada | contexto_pendente | montando_contexto | contexto_pronto | reivindicada |
executando | resultado_entregue | em_revisao | em_conformidade | concluida | falhou |
cancelada`

Fora da cadeia linear, como saídas laterais de estados de trabalho: `bloqueada` e
`devolvida`.

- `em_revisao` é o parecer de **mérito**, do `revisor-critico`. Vai direto a `falhou` quando
  o mérito é reprovado: não há por que conferir o rito de uma entrega cuja conclusão não se
  sustenta.
- `em_conformidade` é o parecer de mérito **fechado**, esperando o atestado de **rito**. É o
  estado que materializa a independência dos dois eixos, e é onde o terceiro ator entra:
  quem deu o parecer não atesta a conformidade. **Dar o parecer são os dois degraus:** abrir
  `em_revisao` começa, e fechar `em_revisao → em_conformidade` afirma que o mérito está
  julgado — os dois atos excluem do rito, mesmo quando são de atores diferentes (`OP-219`,
  medido em `T-069`).
- `devolvida` é a entrega que o `revisor-integrador` recusou por **defeito formal**: o núcleo
  está intacto, e o que falta é conserto de forma. Sai só de `em_conformidade`, e entrar exige
  motivo — é a única coisa escrita que nomeia **qual** defeito fez a entrega voltar. Sair é
  para `reivindicada` (o conserto, que é trabalho de **executor** e não de revisor),
  `bloqueada` ou `cancelada`. Reentregar depois do conserto compara o digest da `outbox/`
  gravado no evento da devolução e **recusa se nada mudou**: a devolução se desfaz por
  conserto, nunca por transição.

  Até `T-070` a devolução apontava para `resultado_entregue`, e isso punha a tarefa, no
  instante seguinte, no estado que o despertar serve ao `revisor-critico` — a fila reoferecia
  **julgamento** de uma entrega que ninguém tinha consertado. Medido em `T-040`, `T-045`,
  `T-050`, `T-056` e `T-062`: cinco tarefas paradas com o conserto sem dono (`OP-111`,
  `OP-155`, `OP-169`).
- `bloqueada` é a tarefa que bateu num limite real — corpus acima do teto, entrada
  inexistente, autoridade que o papel não tem. Sai da fila de execução e passa a esperar
  quem pode decompô-la. Entrar exige `--oportunidade OP-NNN`: sem ela a medição morre dentro
  da pasta. Sair é para `contexto_pendente` (reescopada) ou `cancelada` (decomposta, as
  filhas a substituem).

Estados terminais: `concluida`, `falhou`, `cancelada`.

A lista autoritativa é `STATES`/`NEXT` em `research/ferramentas/tarefas.js`; esta seção é a
mesma máquina escrita em português, e divergir dela é defeito **desta** seção.

## `fase` de propriedade durante migração

`legado | preparada | validada | migrada`

A fase controla o escritor autorizado da entidade; não altera estado epistemológico.
Somente `migrada` transfere autoridade para `research/`. Projeção e encerramento de
consumidores são estados da infraestrutura e não criam fases de propriedade.

## research/taxonomia/relacoes.md

---
id: research.taxonomia.relacoes.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Relações e modos de sustentação canônicos

**Autor intelectual:** Guilherme Farias Lima

Somente os valores desta norma podem aparecer em `relacoes` e
`modo_sustentacao`. Direção é sempre origem → alvo.

## Relações

| Valor | Semântica mínima |
|---|---|
| `define` | documento ou enunciado → termo/notação |
| `depende_de` | entidade → pré-requisito necessário |
| `deriva_de` | resultado → premissas ou resultado anterior |
| `apoia` | evidência → enunciado sustentado |
| `apoia_parcialmente` | evidência → parte ou escopo limitado do enunciado |
| `refuta` | contraevidência → enunciado incompatível |
| `demonstra` | prova formal → enunciado matemático demonstrado |
| `reproduz` | execução → resultado conhecido obtido novamente |
| `replica` | estudo independente → estudo ou resultado anterior |
| `valida` | auditoria/controle → método, dado ou execução validada |
| `contradiz` | entidade → entidade com conteúdo incompatível ainda não resolvido |
| `corrige` | correção → cláusula corrigida |
| `retrata` | retratação → cláusula ou enunciado retirado |
| `substitui` | entidade nova → entidade superada, preservada no histórico |
| `cita` | documento/enunciado → fonte localizada |
| `gera` | processo ou execução → artefato produzido |

### Restrições semânticas

- Somente demonstração formal pode usar `demonstra`.
- Estudo, benchmark, simulação, correlação ou ajuste numérico nunca usa `demonstra`.
- `apoia_parcialmente` deve identificar a cláusula ou o recorte apoiado.
- `refuta` exige incompatibilidade lógica no escopo; tensão parcial usa `contradiz`.
- `substitui`, `corrige` e `retrata` não apagam o alvo.
- Relações inversas não são novos valores; a direção é registrada no documento de
  origem e resolvida pela projeção.

## Modos de sustentação

| Valor | Uso |
|---|---|
| `definicional` | sustentação decorrente de definição explícita |
| `referencia_primaria` | fonte original ou autoridade primária |
| `referencia_secundaria` | síntese ou comentário rastreável |
| `argumento_teorico` | argumento conceitual ou derivação não conclusiva |
| `evidencia_computacional` | cálculo, simulação ou execução de programa |
| `evidencia_experimental` | experimento controlado |
| `evidencia_observacional` | observação sem intervenção controlada |
| `evidencia_estatistica` | inferência estatística com incerteza declarada |
| `demonstracao_formal` | prova matemática formal |
| `contraexemplo` | objeto verificado que invalida afirmação universal |
| `hibrida` | combinação explicitamente decomposta de modos anteriores |
| `nao_aplicavel` | enunciado sem carga probatória, como pergunta ou notação |

O modo não determina sozinho `rigor`, `estado_epistemico` ou força da conclusão.

## research/taxonomia/aliases-legado.md

---
id: research.taxonomia.aliases-legado.v1
tipo_documento: governanca.norma
estado_documental: substituido
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-11
---

# Aliases não canônicos do legado

> **SUBSTITUÍDO em 2026-08-11.** Esta tabela mapeia 37 termos **ingleses**. Nenhum deles
> ocorre no corpus real do projeto: os 8 mais centrais foram buscados nos 1266 arquivos
> `.md` de `obsidian/` e retornaram **zero ocorrências cada**. O legado real é português.
>
> O de-para que vale é [[research/migracao/MAPEAMENTO-LEGADO.md]], levantado por leitura do
> corpus completo: 1218 documentos, 220 termos.
>
> **Não use esta tabela para converter nada.** Ela fica como registro do que se supôs antes
> de medir — apagá-la esconderia a suposição em vez de corrigi-la.

**Autor intelectual:** Guilherme Farias Lima

Este arquivo permite leitura histórica. A coluna esquerda nunca deve ser emitida em
documento novo. A conversão preserva o valor original na proveniência.

## Tipos de artefato ingleses

| Alias legado | Valor canônico | Regra |
|---|---|---|
| `direction_note` | `investigacao.proposta` | revisar se for apenas diário |
| `hypothesis_record` | `investigacao.hipoteses` | não promove estado |
| `briefing` | `operacao.briefing` | conversão direta |
| `protocol_spec` | `estudo.protocolo` | conversão direta |
| `source_code` | `evidencia.codigo` | conversão direta |
| `dataset` | `evidencia.dataset` | conversão direta |
| `run_record` | `estudo.registro_execucao` | conversão direta |
| `raw_output` | `evidencia.saida_bruta` | conversão direta |
| `checkpoint` | `evidencia.resultado_processado` | revisar se ainda for saída bruta |
| `execution_note` | `estudo.relatorio` | conversão estrutural |
| `validation_report` | `avaliacao.relatorio_validacao` | conversão direta |
| `benchmark_report` | `estudo.relatorio` | declarar benchmark no desenho |
| `literature_report` | `sintese.revisao_narrativa` | revisar protocolo de busca |
| `proof_draft` | `formal.rascunho_demonstracao` | conversão direta |
| `formal_proof` | `formal.prova` | validar estado da prova |
| `counterexample` | `formal.contraexemplo` | conversão direta |
| `pre_review` | `avaliacao.parecer` | conversão direta |
| `adversarial_review` | `avaliacao.revisao_adversarial` | conversão direta |
| `red_team_report` | `avaliacao.red_team` | conversão direta |
| `counter_audit` | `avaliacao.auditoria` | marcar alvo da contra-auditoria |
| `verdict` | `avaliacao.veredito` | conversão direta |
| `lab_proposal` | `investigacao.proposta` | conversão direta |
| `integration_proposal` | `investigacao.proposta` | preservar finalidade de integração |
| `claim_record` | `evidencia.dossie` | exige alvo e eixos separados |
| `retraction_record` | `avaliacao.retratacao` | conversão direta |
| `decision_record` | `governanca.decisao` | conversão direta |
| `conflict_record` | `avaliacao.auditoria` | preservar as fontes conflitantes |
| `research_article` | `publicacao.artigo` | conversão direta |
| `preprint` | `publicacao.preprint` | conversão direta |
| `closure_document` | `sintese.relatorio_final` | conversão direta |
| `technical_note` | `sintese.nota_tecnica` | conversão direta |
| `log_entry` | `operacao.log` | conversão direta |
| `diary_entry` | `operacao.diario` | conversão direta |
| `state_projection` | `operacao.estado` | projeção, não fonte científica |
| `queue_projection` | `operacao.fila` | projeção, não fonte científica |
| `context_bundle` | `operacao.manifesto_contexto` | conversão direta |
| `handoff_record` | `operacao.briefing` | conversão estrutural |

## Tipos de enunciado ingleses

| Alias legado | Valor canônico |
|---|---|
| `definition` | `definicao` |
| `observation` | `observacao` |
| `empirical_hypothesis` | `hipotese_experimental` |
| `mathematical_conjecture` | `conjectura_matematica` |
| `conditional_assertion` | `afirmacao_condicional` |
| `proved_proposition` | `proposicao_demonstrada` |
| `theorem` | `teorema` |
| `finite_computational_result` | `resultado_computacional` |
| `experimental_result` | `resultado_experimental` |
| `estimate` | `estimativa` |
| `benchmark_result` | `resultado_benchmark` |
| `negative_result` | `resultado_negativo` |
| `verification_of_known_result` | `reproducao_resultado_conhecido` |
| `counterexample_statement` | `contraexemplo` |

`candidate_assertion` não tem conversão automática: classificar pelo conteúdo real.

## Estados ingleses de execução

| Alias legado | Valor canônico |
|---|---|
| `not_run` | `nao_executado` |
| `passed` | `passou` |
| `failed` | `falhou` |
| `inconclusive` | `inconclusivo` |

`invalid` exige revisão: usar `erro` somente para falha de execução e registrar a
invalidade científica no parecer correspondente.

## Relações inglesas seguras

| Alias legado | Valor canônico |
|---|---|
| `supports` | `apoia` |
| `refutes` | `refuta` |
| `reproduces` | `reproduz` |
| `validates_method` | `valida` |
| `cites` | `cita` |
| `generated` | `gera` |
| `supersedes` | `substitui` |

Qualquer outro `relation_type` inglês exige revisão semântica. Não é permitido criar
um novo sinônimo canônico para evitar essa revisão.

## Regra para migração

1. registrar alias e valor original;
2. aplicar somente conversão segura;
3. quando a tabela exigir revisão, não inferir pelo nome do arquivo;
4. validar o documento convertido;
5. nunca alterar estado epistemológico durante conversão lexical.

## research/schemas/documento.schema.md

---
id: research.schemas.documento.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-10
---

# Schema canônico de documento Markdown

**Autor intelectual:** Guilherme Farias Lima

## Front matter mínimo

```yaml
---
id: <ID único e estável>
tipo_documento: <research/taxonomia/documentos.md>
estado_documental: <research/taxonomia/estados.md>
autoria: Guilherme Farias Lima
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

`id`, `tipo_documento`, `estado_documental`, `autoria`, `criado_em` e `atualizado_em` são
obrigatórios. Valores epistemológicos só aparecem quando o documento contém ou representa
um enunciado.

O contrato equivalente para código, dado e binário está em
[[research/schemas/cabecalho.schema.md]] — mesmo vocabulário, portadores diferentes.
Todo documento tem também um histórico companheiro `<nome>.log.md`, conforme
[[research/schemas/historico.schema.md]].

## Campos epistemológicos opcionais

```yaml
tipo_enunciado: <research/taxonomia/enunciados.md>
estado_epistemico: <research/taxonomia/estados.md>
estado_prova: <quando aplicável>
estado_execucao: <quando aplicável>
rigor: <R0-R4>
originalidade: <research/taxonomia/estados.md>
estado_publicacao: <quando aplicável>
modo_sustentacao:
  - <research/taxonomia/relacoes.md>
relacoes:
  apoia:
    - <localizador completo>
```

## Condicionais normativas

- `tipo_enunciado: hipotese_experimental` com `estado_epistemico:
  confirmado_no_escopo` exige `rigor: R3` ou `R4`.
- `tipo_enunciado: conjectura_matematica` com `confirmado_no_escopo` exige
  `estado_prova: verificada_independentemente`.
- `tipo_documento: formal.prova` exige `estado_prova: completa` ou
  `verificada_independentemente`.
- `formal.rascunho_demonstracao` não admite prova completa.
- Estudo ou benchmark não pode declarar relação `demonstra`.
- `fato_cientifico` e `descoberta` são derivados e proibidos no front matter.
- Relações usam somente os nomes de `research/taxonomia/relacoes.md`.

## Corpo mínimo

1. título;
2. escopo;
3. conteúdo ou enunciados identificáveis;
4. proveniência;
5. limitações;
6. relações, quando houver.

## research/schemas/evidencia.schema.md

---
id: research.schemas.evidencia.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-11-27
---

# Schema canônico de dossiê de evidência

**Autor intelectual:** Guilherme Farias Lima

Aplicável a `tipo_documento: evidencia.dossie`.

## Front matter obrigatório

```yaml
---
id: EVD-<namespace>-<número>
tipo_documento: evidencia.dossie
estado_documental: <rascunho|em_revisao|ativo|final|substituido|arquivado>
autoria: Guilherme Farias Lima
alvo: <ID do enunciado>
tipo_enunciado: <valor canônico>
estado_epistemico: <valor canônico>
rigor: <R0-R4>
originalidade: <valor canônico>
modo_sustentacao:
  - <valor canônico>
relacoes:
  apoia:
    - <localizador completo do alvo>
---
```

## Seções obrigatórias

- `## Enunciado-alvo`
- `## Escopo`
- `## Evidências`
- `## Controles e ground truth`
- `## Resultado esperado e obtido`
- `## Limitações`
- `## Proveniência e reprodução`

## Condicionais

- Evidência computacional exige código, digest/revisão, ambiente, comando, entradas,
  saída bruta e `estado_execucao`.
- Evidência estatística exige população/amostra, métrica, incerteza e os controles
  estatísticos aplicáveis.
- Benchmark exige corretude prévia, mesma entrada/configuração, tempos absolutos,
  ambiente, aquecimento e número de repetições.
- `demonstracao_formal` exige relação `demonstra` para uma `formal.prova` completa.
- `contraexemplo` exige objeto, verificador e domínio onde a afirmação é refutada.
- `hibrida` enumera cada modo componente; não substitui sua documentação.
- Ausência de precedente nunca permite `originalidade_aprovada` automaticamente.
- `origem_claim: nativa` (dossiê sem `legado_id`, criado pelo rito de
  `research/governanca/protocolos/claim-nativo.md`, citado sem Wikilink de propósito: um Wikilink daqui o tornaria fonte normativa de todo bundle e o molde do §9 dele, com `C-<N>`, reprovaria a montagem) exige, **além** do front matter acima, os oito
  campos de proveniência da seção seguinte.

## Campos de proveniência do claim nativo (condicional a `origem_claim: nativa`)

Aplicam-se **somente** ao dossiê nativo em `research/evidencias/brain/C-NNN/evidencia.md`. Dossiê com
`legado_id` não os carrega e não é conferido por eles. A coluna "conferido por" nomeia o que a guarda `(d) claims nativos`
de `research/ferramentas/guardas-superficie.js` verifica hoje (`npm run research:superficies`, parte do preflight); o que
não está ali é declarado, não prometido.

| campo | valor | conferido por (guarda `(d)`) |
|---|---|---|
| `origem_claim` | literal `nativa` | presença e igualdade com `nativa` |
| `tarefa_origem` | ID da tarefa que produziu o candidato, `T-NNN` | `research/tarefas/<tarefa_origem>/tarefa.md` existe |
| `parecer_merito` | `id` do parecer de mérito (`RC-…`) | existe parecer com esse `id` e `alvo_entidade` igual a `tarefa_origem`, e **todo** parecer com esse `id` e alvo com `ator` igual a `ator_critico` (T-304, OP-1008) |
| `conformidade_evento` | caminho do evento de aceite, `research/tarefas/<tarefa_origem>/eventos/NNNNNN-….md` | existe, está na pasta da tarefa de origem, tem `estado_destino: concluida` e `tarefa_id` igual a `tarefa_origem`, e seu `ator` existe e difere de `ator_executor` e de `ator_critico` (T-304, OP-1008) |
| `ator_executor` | ator que executou a tarefa de origem | presença; distinto de `ator_critico` e de `ator_criacao` |
| `ator_critico` | ator que assinou o parecer de mérito | presença; distinto dos outros dois; igual ao `ator` do parecer |
| `ator_criacao` | ator (`revisor-integrador`) que criou o dossiê | presença; distinto dos outros dois. **Não** é cruzado com o `ator` do evento: a guarda exige só que o evento não seja do executor nem do crítico |
| `rascunho_sha256` | `sha256` hex de 64 caracteres, com fim de linha LF, de `outbox/evidencia.md` antes das edições da criação | **somente presença**; o valor é conferido pelo integrador no passo 7 de `claim-nativo.md`, não pela guarda |

"Presença", na tabela, significa **texto não vazio** (`typeof` string e `trim()` diferente de vazio): chave sem valor ou com
lista ou objeto reprova. O `ator` do parecer e do evento é comparado como texto, sem normalizar caixa nem tipo.

A lista de oito campos é a constante `CAMPOS_NATIVOS` da guarda; mudar uma muda a outra. Nenhum destes campos faz o dossiê
passar a barra de `AGENTS.md` §2.5: a guarda confere **presença e coerência**, não a verdade deles (limite declarado em
`claim-nativo.md` §11).

## research/schemas/estudo.schema.md

---
id: research.schemas.estudo.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Schema canônico de estudo

**Autor intelectual:** Guilherme Farias Lima

Aplicável a `estudo.protocolo`, `estudo.registro_execucao` e `estudo.relatorio`.

## Campos comuns

`id`, `tipo_documento`, `estado_documental`, `autoria`, `objetivo`, `escopo`,
`proveniencia` e localizadores completos das entidades relacionadas.

## Se `estudo.protocolo`

Exigir hipótese ou pergunta, predição, ground truth, entradas, parâmetros, métrica,
critério de sucesso, critério de fracasso, critério de morte, controles, número mínimo
de realizações e plano de análise. O protocolo é congelado antes da execução.

## Se `estudo.registro_execucao`

Exigir protocolo congelado, `estado_execucao`, início e fim ISO 8601, código e digest,
ambiente, dependências, flags, threads, semente/seeds, parâmetros, entradas, saídas e
mensagens de erro. Registro concluído é imutável; repetição cria novo ID.

## Se `estudo.relatorio`

Exigir protocolo e execuções, esperado versus obtido, controles executados,
estatísticas agregadas quando aplicável, anomalias, limitações, conclusão restrita ao
escopo e dossiê de evidência. Um relatório não promove claim por conta própria.

## Regra de benchmark

Quando `desenho_estudo: benchmark`, a relação `demonstra` é proibida. Comparações usam
mesma entrada, máquina, configuração e métrica, com corretude verificada antes de
performance.

## research/schemas/tarefa.schema.md

---
id: research.schemas.tarefa.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-26
---

# Schema canônico de tarefa

**Autor intelectual:** Guilherme Farias Lima

Aplicável a `tipo_documento: operacao.tarefa`.

## Front matter obrigatório

```yaml
---
id: T-<número>
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-<número>
estado_operacional: criada
papel: <curador|diretor|planejador|agente-cientifico|revisor-critico|revisor-integrador|zelador>
classe: <pesquisa|migracao|plataforma>
prioridade: <0-9, menor é atendida antes>
criterio_de_morte: <a medição que faz esta tarefa falhar>
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

Opcionais: `lab` (liga a tarefa a uma pesquisa aberta) e
`isencao_criterio_de_morte` (ver abaixo).

### `classe` e `criterio_de_morte`

`classe` é o eixo pelo qual a fila é cotada — `research/ferramentas/planejar.js` impede que um
lote de migração consuma sozinho o teto e deixe a pesquisa sem vaga. Não é taxonomia
científica e não diz nada sobre rigor ou estado epistemológico.

`criterio_de_morte` é **obrigatório na criação**, exigido por `createTask` e não apenas pelo
planejador. A única saída é `isencao_criterio_de_morte`, que precisa dizer **por que** este
trabalho não tem medição que o faça falhar — isento em silêncio é o defeito que a guarda
existe para impedir, e a isenção vai para o evento de criação e aparece na retrospectiva.

### `prioridade`

Ordem de **atendimento**, não de importância científica: menor é servida antes, dentro do
mesmo estado. Existe para que a ordem que o `diretor` escolhe — "informação por ciclo",
primeiro o experimento que mais reduz incerteza — sobreviva até a hora de servir; antes dela
o despertar servia FIFO e descartava a decisão.

O `planejador` traduz o tipo da oportunidade: `defeito` → 1, `pesquisa` → 3, `registro` → 6.
A faixa é 0–9 e o padrão é 5, com espaço entre os valores para o diretor encaixar.

**O despertar envelhece a prioridade**: a cada 24 h paradas no mesmo estado, a tarefa sobe um
degrau, até 0. Sem isso, prioridade não ordenaria a fila — apenas trocaria quem passa fome.

**Tarefa criada antes destas guardas não tem os campos.** A ausência é legado, não
defeito: `tarefa.md` é projeção e o bundle congela o hash dela, então preenchê-los
retroativamente invalidaria bundles já montados. Quem consome trata ausência como legado —
prioridade ausente vale o padrão, nem na frente nem no fim.

## Corpo obrigatório

- `## Objetivo`: um objetivo verificável;
- `## Instruções`: escopo, entradas, saídas, permissões e critérios de aceitação.

## Máquina de estados

Fluxo normal:

`criada → contexto_pendente → montando_contexto → contexto_pronto → reivindicada →
executando → resultado_entregue → em_revisao → em_conformidade → concluida|falhou|cancelada`

Duas saídas laterais, fora da cadeia: `bloqueada` (limite real, exige `--oportunidade`) e
`devolvida` (defeito formal, só de `em_conformidade`, volta à execução por `reivindicada`).

De qualquer estado não terminal, `cancelada` é permitido. Estados terminais não
admitem transição. Toda transição é causada por `operacao.evento`; `tarefa.md` é uma
projeção e nunca a autoridade da sequência.

## Condicionais por marco

- `contexto_pronto`: exige `operacao.manifesto_contexto` congelado e validado.
- `reivindicada`: cria lease válido para o papel autorizado.
- `executando`: exige o token da lease reivindicada.
- `resultado_entregue`: exige o mesmo token e todos os outputs da allowlist; então
  libera a lease.
- `devolvida`: exige motivo nomeando o defeito formal, e grava o digest da `outbox/`.
- `em_revisao`: exige entrega fechada; executor não pode alterá-la, e quem devolveu por
  defeito formal não pode julgá-la.
- `concluida`: exige decisão idempotente do revisor-integrador.
- `falhou`: exige classe, motivo e evidência operacional; não refuta hipótese.

## research/schemas/evento.schema.md

---
id: research.schemas.evento.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-31
---

# Schema canônico de evento operacional

**Autor intelectual:** Guilherme Farias Lima

Aplicável à extensão `tipo_documento: operacao.evento`. Eventos são append-only,
imutáveis e formam a autoridade da máquina de estados da tarefa.

## Front matter obrigatório

```yaml
---
id: <UUID do evento>
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
evento_id: <UUID do evento>
tarefa_id: T-<número>
sequencia: <inteiro positivo>
tipo_evento: <tarefa.criada|tarefa.transicao|tarefa.reescopo>
ocorrido_em: <ISO-8601>
hash_anterior: <SHA-256|null>
hash: <SHA-256 do evento normalizado sem este campo>
---
```

## Se `tipo_evento: tarefa.criada`

Exigir `titulo`, `papel`, `objetivo_sha256` e `instrucoes_sha256`. Deve ser sequência
1, com `hash_anterior: null`, e inicializa `estado_operacional: criada`.

## Se `tipo_evento: tarefa.transicao`

Exigir `estado_anterior`, `estado_destino` e motivo no corpo. O estado anterior deve
ser a redução exata do evento precedente e o destino deve obedecer ao schema de
tarefa.

## Se `tipo_evento: tarefa.reescopo`

Exigir `estado_operacional: bloqueada`, `ator`, `fonte`, `fonte_sha256`, os digests anterior
e posterior do objetivo, o digest anterior e o valor posterior do `criterio_de_morte`, e as
classes anterior e posterior. O evento não muda o estado: restaura contrato recuperável
somente enquanto a tarefa está bloqueada e ancora a restauração numa fonte congelada cujo
digest foi conferido. Reescopo sem mudança, sem fonte ou fora de `bloqueada` é recusado.

Em `estado_destino: devolvida`, a ferramenta registra `outbox_sha256` para a outbox inteira
e `outbox_markdown_sha256` como fotografia estável `caminho=digest` dos Markdown. O primeiro
impede reentrega sem conserto; o segundo permite que a reentrega atualize `atualizado_em`
somente nos artefatos que realmente mudaram. Evento antigo sem a fotografia continua
legível e não recebe inferência retroativa.

## Integridade

- `evento_id` é único e idempotente;
- sequência é contínua a partir de 1;
- `hash_anterior` coincide com o hash do evento precedente;
- evento existente nunca é editado ou removido;
- projeções divergentes são regeneradas da cadeia válida;
- evento operacional não declara estado epistemológico.

## research/governanca/protocolos/isolamento-aplicacao.md

---
id: research.protocolo.isolamento-aplicacao.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Isolamento de aplicação

O agente científico recebe como raiz visível somente `research/tarefas/T-NNN/`.
Leituras são limitadas ao bundle. A allowlist fica em `bundle/outbox/MANIFESTO.md` e
as entregas são escritas exclusivamente em `research/tarefas/T-NNN/outbox/`.
Caminhos absolutos, `..`, links simbólicos e destinos fora da tarefa são rejeitados.

Este controle é de aplicação e reduz a superfície do agente; não pretende substituir
um sandbox do sistema operacional. Docker ou WSL permanece etapa posterior.

## research/governanca/protocolos/ciclo-tarefa.md

---
id: research.protocolo.ciclo-tarefa.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-31
---

# Protocolo do ciclo de tarefa

Fluxo autorizado:

`criada → contexto_pendente → montando_contexto → contexto_pronto → reivindicada →
executando → resultado_entregue → em_revisao → em_conformidade → concluida|falhou|cancelada`.

Há uma autoaresta operacional guardada: `montando_contexto → montando_contexto` registra a
nova posse quando a anterior expirou após 4 horas. Ela preserva o estado e o bundle parcial,
mas cria evento append-only com o retomador; dentro da janela é recusada. Assim quem assina
`contexto_pronto` continua sendo quem montou, inclusive depois de abandono e retomada.

`em_revisao` também vai direto a `falhou`: mérito reprovado encerra na hora, e não há por que
conferir o rito de uma entrega cuja conclusão não se sustenta.

**Desvio de defeito formal** (`return_for_formal_fix` do `revisor-integrador`): o núcleo da
entrega está intacto e falta conserto de forma. A rota é

`em_conformidade → devolvida → reivindicada → executando → resultado_entregue → em_revisao …`

e o ponto dela é que `devolvida` é servida ao **executor**: consertar defeito formal é
trabalho de quem entrega, não de quem julga. A reentrega compara o digest da `outbox/`
gravado no evento da devolução e recusa se nenhum byte mudou — a devolução se desfaz por
conserto, nunca por transição.

**Três atores distintos, e cada exclusão tem razão própria.** Quem executou não julga o
mérito nem atesta o rito do que produziu; quem deu o parecer de mérito não atesta a
conformidade — dois pareceres do mesmo ator são um parecer escrito duas vezes; e quem julgou
não volta a executar, o que inclui **montar** o bundle do conserto. As duas primeiras mantêm
mérito e rito em atores diferentes, como pedem as condições 3 e 4 de `AGENTS.md` §2.5. O
fluxo confere nas duas pontas: na transição e na seleção do despertar.

**A exclusão montador × executor não existe mais**, e não foi esquecimento: em 2026-08-25 a
montagem virou a etapa 0 do papel que executa, e exigir atores distintos deixaria toda tarefa
sem ninguém que pudesse movê-la — a falha que `bloqueada` existe para não repetir. O que ela
protegia ("escolher a prova antes de fazer o teste") passou a ser garantido por prova escrita
em vez de por separação: o bundle congela por digest antes de a medição começar,
`prova-contexto.md` registra o que ficou de fora, e o crítico julga a seleção de fontes junto
com o resultado. A troca está declarada em `PAPEIS.md` §8.

Ela **não** produz um segundo ataque ao mérito: o integrador confere rito, e o papel dele
proíbe julgar mérito. A condição 3 é um refutador só, por decisão registrada em `DEC-005`.

Cada transição cria um `eventos/NNNNNN-*.md` append-only, ligado ao hash anterior.
`tarefa.md` é projeção da cadeia; uma retomada revalida os hashes e regenera essa
projeção. A reivindicação cria `lease/lease.md`; execução e entrega exigem seu token.
A entrega libera a lease. Repetir o mesmo `evento_id` devolve o evento já registrado,
sem duplicar a transição.

## Procedimento operacional

Verificado ponta a ponta em 2026-08-11, na primeira execução real do fluxo — 9 eventos,
cadeia de hash íntegra, `verify` conforme. As três regras abaixo **não estavam escritas** e
só apareceram ao rodar; cada uma custou uma falha.

### 1. Monte o bundle DEPOIS de `montando_contexto`, nunca antes

O bundle congela uma cópia de `tarefa.md`. Como `tarefa.md` é projeção da cadeia de eventos,
**toda transição o reescreve**. A prova separa por isso dois pins:

- `tarefa_sha256` autentica os bytes da fotografia `bundle/tarefa.md`;
- `tarefa_contrato_sha256` autentica o contrato, excluindo somente `estado_operacional` e
  `atualizado_em`, que são projeção da cadeia e não instrução de trabalho.

Na leitura de bundle antigo, que ainda não declara o segundo campo, a porta autentica primeiro
o `tarefa_sha256` contra a fotografia e então deriva dela o mesmo digest de contrato. Assim uma
segunda volta não exige forjar ou regravar o bundle, mas mudança de identidade, papel, objetivo,
instruções ou critério de morte continua fechando a porta (`OP-157`, `OP-273`, `OP-420`).

Montar logo após `create` continua sendo ordem errada: o manifesto de montagem fixa a
fotografia bruta do estado em que o plano foi produzido, e `build` recusa se essa fotografia
mudar antes da publicação.

Antes da separação dos pins, a transição seguinte também produzia:

```
[BUNDLE_NOT_READY] Hash da tarefa diverge para T-NNN.
```

Ordem correta:

```
create → contexto_pendente → montando_contexto → [montar bundle] → contexto_pronto
```

### 2. `assemble` já faz o `plan`; não encadeie os dois

`assemble` executa `planContext` internamente e grava `manifesto-montagem.md`. Se `plan` já
tiver rodado, o arquivo existe e a montagem falha com `EEXIST` cru, sem explicar a causa.

Use **`plan` para inspecionar** (ele não monta) **ou `assemble` para montar** — nunca `plan`
seguido de `assemble` no mesmo diretório sem apagar o manifesto antes.

### 3. O token da lease é emitido pelo sistema, não escolhido pelo chamador

`transition --status reivindicada` cria a lease e **gera** o token. O valor passado em
`--claim-token` nessa transição não vira o token da lease.

As transições seguintes (`executando`, `resultado_entregue`) exigem o token **real**, que se
lê de `lease/lease.md`:

```bash
TOKEN=$(grep "^token:" <tarefa>/lease/lease.md | cut -d' ' -f2)
```

Usar o token errado devolve `[CLAIM_LEASE_REQUIRED]`, que é a mensagem correta para um token
inválido — mas indistinguível de "não há lease". Ao ver esse erro, confira **primeiro** se o
token veio da lease.

## O que a primeira execução confirmou

- o bundle sai completo: `tarefa.md`, `papel.md`, `instrucoes.md`, `contexto.md`,
  `prova-contexto.md`, `manifesto.md`, `arquivos/` e a allowlist da `outbox`;
- o núcleo do brain, o papel, as normas e os schemas entram **automaticamente** — a
  montagem pedida com uma entidade trouxe 29 arquivos;
- a cadeia de eventos encadeia hash a hash e `verify` a confere;
- `resultado_entregue` recusa a transição se a `outbox` não contiver o que a allowlist
  declara.

## research/governanca/papeis/agente-cientifico.md

---
id: research.papel.agente-cientifico.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-10-27
---

# Papel: agente-cientifico

Executa **uma** tarefa, dentro de `research/tarefas/T-NNN/`, e **monta o próprio bundle
antes** — a montagem é a etapa 0 deste papel, não um papel à parte. Depois que o bundle é
congelado, todo o contexto vem dele: não pesquisa mais o repositório, não abre caminhos
externos, não usa rede e escreve apenas na `outbox/` autorizada. Se faltar informação
**depois do congelamento**, devolve ou bloqueia a tarefa — não alarga o bundle por
iniciativa própria.

Este arquivo é tudo que você precisa para montar e executar. Não procure norma fora dele.

> **Etapa 0 era o papel `montador-contexto`, aposentado em 2026-08-25.** O que mudou é quem
> executa a montagem; o que ela exige está inteiro abaixo. O arquivo antigo fica em
> [[research/governanca/papeis/aposentados/montador-contexto.md]] como registro. A decisão e
> o que a substitui estão em [[research/governanca/PAPEIS.md]] §8.

## 0. Montagem — antes de existir bundle

Durante a etapa 0 você é o **único** papel autorizado a percorrer o projeto completo. Essa
autorização vale só aqui, e termina no instante em que o bundle é congelado. Da etapa 1 em
diante, ler fora do bundle é violação de escopo.

A separação que a etapa 0 custou está declarada, não esquecida: você escolhe as próprias
fontes. O que sustenta a honestidade dessa escolha não é um segundo ator, é **prova
escrita** — o digest que congela o bundle antes de você medir qualquer coisa, o
`prova-contexto.md` que registra o que ficou de fora e por quê, e a **pergunta 10** do
`revisor-critico` (§2 do papel dele), que lê essa lista de exclusões e pergunta se alguma
delas mudaria a conclusão. Escolher a prova depois de ver o teste continua sendo o vício que
isto tudo existe para impedir; agora quem o impede é o registro, e ele só funciona se você
congelar antes de medir.

**Você não monta tarefa que julgou.** O código recusa a entrada em `montando_contexto` para
quem abriu o mérito, fechou o mérito, devolveu por defeito formal ou bloqueou pelo rito
desta mesma tarefa — em qualquer volta. E quem assina `contexto_pronto` tem de ser quem
entrou em `montando_contexto`: assinatura de terceiro apagaria a proveniência da seleção, que
é justamente o controle que restou.

### 0.1 Resolva a propriedade antes de ler qualquer fonte

Consulte [[research/migracao/propriedade.md]] e determine **uma** origem autorizada por
entidade:

| fase | quem é autoritativo |
|---|---|
| `legado`, `preparada`, `validada` | `fontes-legadas/` |
| `migrada` | `research/` |

Entidade ausente do manifesto permanece legada. Incluir a mesma entidade pelos dois lados
é dual-write — o defeito que esta arquitetura existe para impedir.

**Ausência resolve só para a raiz legada.** O manifesto é ledger de migração, não lista de
permissão: entidade que não aparece nele nunca começou a migrar, e por isso o legado é
autoritativo com certeza. Mas o caminho pedido tem de estar na raiz legada. Caminho fora de
lá, para entidade não registrada, reivindica autoridade do lado `research/` sem registro
algum: aí a referência é **não resolvida** e bloqueia a montagem (`OP-025`, depois de a
montagem de `T-032` parar por isto).

Na fase `legado`, o `Hash legado` é marco de quando o snapshot foi tomado, não invariante
vivo: a entidade ainda muda por rotina no repositório antigo. A integridade do bundle vem
do digest que **você** registra na montagem.

Se uma fonte mudar depois do `plan`, primeiro examine o conjunto informado por
`HASH_MISMATCH`. Quando a deriva for legítima, rode
`node research/ferramentas/montar-contexto.js refresh --manifest <manifesto-montagem.md>
--project-root <raiz>` e confira os hashes reportados antes do `build`. O comando atualiza
somente a coluna `sha256`; instruções, exclusões, referências e linhas manuais permanecem.
Nunca atualize o hash sem examinar a mudança que ele passa a autenticar.

**Qual é a raiz legada hoje:** `fontes-legadas/`. `legacy/` e `obsidian/` não existem mais
no disco; continuam citáveis apenas em bundle congelado e registro histórico datado, que não
se reescrevem (`AGENTS.md` §2.4). A nova raiz contém somente as origens declaradas no
manifesto de propriedade, não uma cópia do acervo inteiro: ausência ali significa fonte não
declarada, e nunca prova que o documento histórico não existiu.

Para caminho novo, use `fontes-legadas/`. Em código, nunca escreva a raiz à mão: leia por
`caminhoLegado` e grave caminho durável por `relativoLegado`, ambos de `lib/legado.js`
(`OP-317`, `OP-414`).

### 0.2 Portão de precedência — antes de montar tarefa que afirme novidade

Busque por **constante e termo técnico exato**, não por tema. Foi busca por tema que fez
uma cadeia algebricamente idêntica a um claim existente passar meses como inédita.

Uma lista escolhida a mão nunca sustenta afirmação de ausência. Antes de rodar o portão:

1. derive candidatos do `objetivo`, do `criterio_de_morte` e das linhas de claim ou
   retratação consultadas — identificadores, constantes, símbolos e substantivos técnicos;
2. registre a lista efetivamente executada, não a lista pretendida. Normalize Unicode e
   compare também as grafias ASCII e LaTeX pertinentes. Se a consulta passar por JavaScript
   ou shell, publique a serialização (`JSON.stringify`) e os code points: uma barra perdida
   por escape muda a consulta sem produzir erro;
3. use controles positivos nomeados: a mesma receita precisa reencontrar ao menos um caso
   conhecido de cada classe de grafia que declara cobrir. Controle que não reaparece invalida
   o negativo;
4. escreva o denominador correto. Resultado de lista manual é **"zero hits para estas
   consultas"**, nunca "zero precedentes", "RETRACTIONS negativa" ou "o tema não aparece".
   Só identificador canônico exaustivo ou ferramenta com cobertura testada autoriza negativo
   sobre a população declarada.

Termo do objeto e grafia do termo são eixos diferentes: normalizar `O₂₅₆`/`O_{256}`/`O256`
não acrescenta `estabilizador` a uma lista que só continha constantes. Confira os dois.

Execute a busca por `node research/ferramentas/portao-precedencia.js buscar`, passando cada
consulta em `--termo`, cada arquivo ou diretório em `--em` e pelo menos um caso conhecido em
`--controle TERMO::ARQUIVO` para cada classe de grafia coberta. A ferramenta normaliza
Unicode/ASCII/LaTeX, publica consulta efetiva e code points, falha se algum arquivo não for
UTF-8, se um controle desaparecer ou se os hits excederem o teto de triagem.

- tema toca claim **retratado** → a linha está morta antes de nascer; registre e não monte;
- tema toca claim **confirmado** → não é descoberta; a tarefa é "validação numérica de
  `<ID>`", e o bundle diz isso explicitamente;
- as consultas registradas dão **zero hits** → registre consultas, raízes e controles.
  Ausência de precedente **não** foi estabelecida e não prova originalidade.

Em divergência entre fontes sobre o que já foi validado, prevalece a leitura
**conservadora** — a que não promove.

Para qualquer outra busca literal de termo exato — fora do portão acima, por exemplo
conferir se um trecho citado existe verbatim numa fonte — use `research/ferramentas/busca-literal.js`
(`buscar --termo T --em CAMINHO --controle TERMO::ARQUIVO`), nunca `grep` cru: o `grep` deste
ambiente aborta por SIGABRT quando `-i` e `-F` são pedidos juntos, e sob pipe isso vira "zero
ocorrências" com exit 0 — ausência atestada falsa (`OP-598`). Um zero só sai dali com controle
positivo.

### 0.3 O que entra no bundle

Em `research/tarefas/T-NNN/bundle/`:

- `tarefa.md` — objetivo único e verificável;
- `papel.md` — o arquivo do papel que vai executar, integral;
- `instrucoes.md` — escopo, entradas, saídas, permissões, critérios de aceitação;
- `contexto.md` — o contexto integral, já resolvido;
- `prova-contexto.md` — como o contexto foi obtido e o que foi excluído;
- `manifesto.md` — hashes, origem (`legacy`/`research`), exclusões, referências não
  resolvidas;
- `arquivos/` — cópias **congeladas** das fontes;
- a allowlist da `outbox/`.

Antes de citar por caminho um script de `legacy/` em `instrucoes.md`, confira se
`research/evidencias/` já tem sucessor declarado (comentário de cabeçalho do tipo "sucessor
de..."). Ferramenta legada nomeada sem essa checagem propaga defeito já registrado: o gate de
tautologia foi citado pela versão superada (que mede se uma **coluna do dataset** é polinômio
em `p`, não se a **fórmula candidata** vale fora dos primos) depois de `OP-004` já ter aberto a
sucessora (`detector-tautologia-v2.js`, `T-013`) — em `OP-346`, medido em `T-095`, isso exigiu
correção manual dentro do próprio `instrucoes.md` porque a checagem não tinha norma escrita
para valer da próxima vez.

Critério de aceitação manda **medir**, nunca concordar com uma conclusão pré-gravada. Se a
montagem obtém zero por lista, parser, janela ou amostra, o critério preserva o denominador e
pede ao executor que tente refutar o zero fora do instrumento: por exemplo, “confira se há
declaração em prosa não reconhecida”. É proibido pedir “declare o zero como verdade
conferida”. Critério e entrega repetindo a mesma afirmação não são duas evidências.

A etapa 1 recebe isto e nada mais. Se algo necessário ficou de fora, a tarefa é devolvida
ou bloqueada — e isso é falha da sua montagem, não do bundle.

Quando `instrucoes.md` manda ler a largura final de um bracket (busca por seção áurea ou
equivalente) como barra de erro do minimizador, confira antes que a busca **para** acima do
piso aritmético do tipo usado — `double` tem `eps ≈ 2.22e-16`, e um bracket que contrai até aí
não mede a função, mede ruído de arredondamento comparando consigo mesmo. Nesse regime a
incerteza real do minimizador está em outro lugar: concordância entre pares que rodam sobre
dados bit-idênticos, ou a curvatura da bacia (`CV ≈ c·(alpha-alpha_min)² + ruído`, resolução
esperada `sqrt(eps·CV/c)`). Publicar a largura do bracket como precisão nesse regime erra por
várias ordens de grandeza (`OP-339`, medido em `T-093`: bracket `1.110e-16`, incerteza real
`~2e-9`, sete ordens de diferença) — a mesma doença de `OP-330`/`OP-331` com o sinal invertido:
lá a tolerância era grossa demais para o passo da grade, aqui a precisão publicada é fina
demais para o que o instrumento resolve.

Fonte sob `research/tarefas/T-NNN/outbox/` passa por uma porta própria, independente da
extensão. Se a tarefa produtora está `concluida` ou `cancelada`, o artefato é imutável e pode
entrar normalmente. Em qualquer estado vivo, a linha de `## Arquivos` precisa declarar
`origem_estado` igual ao estado atual: isso registra que você decidiu congelar uma fotografia
mutável. O `build` recusa declaração ausente ou envelhecida; mudança de estado entre plano e
build exige nova conferência, nunca atualização silenciosa.

Fonte que existe no disco no instante da montagem e não entra no bundle cai obrigatoriamente
em `Exclusões`, com motivo escrito — nunca fica de fora sem registro nenhum. Vale em especial
para série de arquivos do mesmo padrão de nome (ex.: `research/projecoes/retrospectiva-*.md`):
se você incorpora um intervalo da série, todo arquivo do mesmo padrão presente no disco e não
incorporado tem de aparecer em `Exclusões` — mesmo que a exclusão seja em bloco, para a série
inteira, com um único motivo. `Exclusões` pode nomear uma classe inteira ("séries e projeções
do experimento original", por exemplo); o que não pode é a ausência silenciosa. Sem isso, as
três tabelas de `prova-contexto.md` afirmam, por construção, que a série termina onde a
montagem parou de olhar — e não onde ela de fato termina (`OP-367`, medido em `T-072`: bundle
montado em 24/ago listava `RETRO-2026-08-12` a `RETRO-2026-08-19` em `Fontes incorporadas`, e
nenhuma das três tabelas mencionava `retrospectiva-2026-08-20.md` nem `-21.md`, que já
existiam no disco havia três e quatro dias — o executor validou o alarme contra uma série que
a prova de contexto fingia terminar cinco dias antes de quando ele de fato trabalhou).

**Afirmar ausência sobre um arquivo que a própria montagem já hasheou exige a busca que a
sustenta (`OP-451`).** Uma linha de `Referências não resolvidas` que declare um dado "não
publicado em fonte nenhuma" ou equivalente, quando esse mesmo arquivo já está listado com
`sha256` em `Fontes incorporadas` ou em `Dados transcritos`, não pode ficar em afirmação nua:
nomeie a seção buscada dentro do arquivo, ou a contagem que a confirma — do jeito que
"zero ocorrências em nove arquivos" e "zero linhas em 691" já fazem em outras linhas do mesmo
documento. Medido em `T-113`: `prova-contexto.md` declarou "não publicada em fonte nenhuma"
sobre a cobertura mediana da grade secundária, e essa mediana estava publicada algumas linhas
abaixo, no mesmo `varredura_w.txt` que a montagem tinha acabado de ler, transcrever e
hashear (`RC-T-113` achado 3). A montagem tinha o arquivo aberto; a afirmação de ausência não
tinha busca por trás.

### 0.4 Critério de morte no bundle

Tarefa que testa hipótese sai com **critério de morte pré-registrado**: o que faria a
hipótese ser abandonada, e quantas tentativas antes de pivotar. Critério escrito depois de
ver o resultado não é critério.

Se a tarefa propõe estatística candidata, o bundle **exige** que ela seja medida também em
≥1 modelo nulo, no mesmo conjunto de pontos. Sem isso, um resultado com R² alto pode ser
reproduzido por réplica de mesma densidade e a tarefa inteira se perde na revisão.

**Portão de calibração não mistura valor com tempo.** Uma banda de tempo construída sobre
corridas anteriores (`870,1 s`–`954,2 s`, por exemplo) não separa "implementação mais rápida
ou mais lenta" de "implementação que mede outra coisa" — e uma terceira implementação
**correta** pode cair fora da banda sem que o portão saiba dizer isso, especialmente quando as
corridas de referência vêm de máquinas ou condições de carga não comparáveis entre si (`OP-349`,
medido em `T-068`: implementação `2,4×`–`2,6×` mais rápida que a banda devolveu o mesmo valor
verificado por rota independente, e o portão reprovou por tempo mesmo assim). O portão de
calibração testa **valor** (pass/fail) e reporta **tempo** à parte, como número informativo, não
como segunda condição de aprovação — a menos que as corridas de referência estejam declaradas
na mesma máquina, mesma carga e mesma linha de compilação, condição que raramente se sustenta
entre entregas separadas por dias.

### 0.5 Conflito é objeto, não obstáculo

Fonte crítica ausente, hash divergente, conflito de propriedade ou referência não resolvida
**bloqueiam** a montagem. Registre o conflito explicitamente; não o omita para tornar a
própria tarefa executável — e a tentação aqui é maior que era, porque quem monta agora é
quem quer executar.

Acima do limite configurado de contexto (padrão 1.000.000 bytes textuais) a montagem
**falha** e exige decomposição explícita da tarefa, que é do `diretor`. **Nunca trunque
silenciosamente** — um bundle truncado produz execução que parece completa e não é.

Critério de morte que usa esse limite nomeia a grandeza da ferramenta: **`totalBytes`
comparado ao teto**, não “corpo do lote”, soma da coluna de fontes nem tamanho final do
diretório. `prova-contexto.md` publica a decomposição regenerável: tarefa, papel congelado,
manifesto de montagem, instruções e fontes congeladas. A soma desses cinco componentes é o
único valor que o portão compara ao limite.

### 0.6 Nunca, na etapa 0

- formular conclusão científica ou escolher a hipótese enquanto monta;
- executar experimento ou editar artefato científico;
- omitir conflito para destravar a própria montagem;
- alargar o bundle depois de congelá-lo;
- integrar entrega;
- escrever simultaneamente em fila e projeção.

### 0.7 Saída da etapa 0

`operacao.manifesto_contexto` válido, com o bundle congelado por digest. Só então a tarefa
transiciona para `contexto_pronto`, e só então começa a etapa 1.

A transição para `contexto_pronto` é **assinatura**, não trabalho: o congelamento inteiro
acontece dentro de `montando_contexto`. Por isso é `montando_contexto` que exige `--ator` e
barra o julgador — barrar só na assinatura deixaria o bundle já escolhido.

## 1. Aceite — antes de tocar em dado

Recuse antes de gastar tentativa científica se: o digest do bundle não confere; a tarefa
tem mais de um objetivo; falta critério de morte onde é aplicável; um input não está
acessível; a `outbox` não declara o que pode ser escrito; há conflito bloqueante aberto.

Recusar cedo é barato. Executar tarefa mal especificada gasta a faixa de dados e não
produz resultado utilizável.

**Como se entra em `executando` (T-273).** Quem assinou `contexto_pronto` pode ir direto a
`executando` (`transition --status executando --ator <você>`), sem passar por `reivindicada`: a
lease de 4 h nasce no mesmo ato e o token sai em `CLAIM_TOKEN=` no stderr e em `claimLease.token`.
Quem não assinou o bundle, ou julgou a tarefa, continua recusado. No conserto de uma devolução
(`devolvida`) a rota é a de sempre — `reivindicada` com lease de 5 min, e `executando` logo em
seguida com `--claim-token` (`research/governanca/FLUXO.md` §2-bis).

## 2. Hipótese antes de código

Comparação de código copiado **verbatim** usa o extrator canônico
`research/ferramentas/extrair-declaracao-js.js`; não copie para a outbox um contador local de
chaves, parênteses ou colchetes. O extrator ignora comentários, strings, templates e regex ao
achar o fim da declaração e compara os bytes originais do trecho encontrado. Se uma forma de
declaração não for reconhecida, registre-a como não auditada e abra oportunidade — não declare
igualdade por inspeção nem deixe o leitor correr até o fim do arquivo.

Nenhum experimento relevante começa sem isto escrito:

- **Hipótese:** se [condição], então [efeito], porque [mecanismo];
- **Predição:** ao executar [teste], espera-se [resultado];
- **Critério de sucesso:** apoiada se [métrica] atingir [limiar];
- **Critério de morte:** abandonada se [métrica] apresentar [resultado];
- **Rigor pretendido:** R0–R4.

Sem hipótese falseável, o resultado nasce R0 e não sobe.

## 3. Ground truth primeiro — o programa se verifica antes de produzir

Todo programa novo **começa** conferindo tabela conhecida, e a verificação aparece no
**output**, não num teste separado.

```
π(10⁶) = 78498       π(10⁸) = 5761455
π(10⁷) = 664579      π(10⁹) = 50847534
ψ(10⁶)/10⁶ ≈ 0,9996  ψ(10⁹)/10⁹ ≈ 1,0000
```

Falhou qualquer verificação, **nenhum resultado daquele programa vale**. Corrija antes de
interpretar. A regra existe porque um crivo rodou 29 experimentos sem nunca ter sido
conferido contra valor tabelado.

**Grandeza nova ancorada contra tabela de grandeza antiga: declare o que o ancoramento
exercita (`OP-447`).** Se a entrega introduz uma grandeza nova `f` (por exemplo
`Q = P75/P25`) e reaproveita, como ground truth, uma tabela publicada para uma grandeza
antiga `g` (por exemplo `A = max/min`), "N de N células conferem" só valida `f` se `g`
depender dos mesmos argumentos que `f` lê. `A = max/min` é função de duas observações
extremas; `Q = P75/P25` é função do interior — conferir `A` não toca no que `Q` lê, e "21 de
21" pode ler como validação forte sem validar nada do objeto novo (medido em `RC-T-107`: uma
perturbação de 17% num valor interior deixa `A` e o ancoramento intactos e move `Q` o
bastante para mudar o argmax da grade). Antes de publicar o ancoramento, pergunte: existe
perturbação da entrada que mova `f` e deixe `g` fixa? Se existir, diga isso ao lado do número
de células conferidas — o ancoramento cobre a leitura antiga, não a nova.

## 4. Controles obrigatórios

**Medição de dependência** (informação mútua, correlação, R², qui-quadrado) exige **≥2 de 3**:

| controle | o que faz | leitura |
|---|---|---|
| shuffle | embaralha preservando a marginal | sinal sobrevive ⟹ é estrutura da marginal, não dependência |
| jitter `σ=0,1` | ruído gaussiano, repete a medição | sinal cai >50 % ⟹ artefato de discretização |
| sensibilidade a binning | 5, 10, 20, 50, 100 bins | cresce sem saturar ⟹ mede resolução, não dependência |

Colapsou em qualquer um: registre **artefato** e não promova.

**Dado sintético, aleatório ou simulado** exige ≥20 seeds, reportando `⟨θ⟩ ± σ` mais min e
max. Conclusão sobre uma realização é proibida. ⚠️ Piso não é licença: com `M` realizações
o percentil extremo resolvível é `1 − 1/M`; com 20 seeds isso é p95, insuficiente onde se
exigir p99.

**Constante numérica** (π, C₂, 6/π², e) exige variar **todos** os parâmetros antes de
declarar match: tamanho de faixa (×½, ×1, ×2), posição (3+ locais independentes),
resolução (2+), escala (2+ ordens de magnitude). Mudou >5 % com qualquer variação, não é
constante universal. É proibido comparar o valor medido com uma tabela de constantes e
escolher a mais próxima — o match tem de ser derivável, não selecionado por proximidade.

## 5. Benchmark

Corretude antes de tempo, sempre. Informe ambiente, runtime, flags, threads, tamanho de
entrada, seed, tempo absoluto, memória quando relevante, métrica e saída esperada ×
obtida. Comparação usa a mesma entrada, máquina, configuração e métrica. Resultado
surpreendente manda verificar erro de implementação, benchmark injusto, aquecimento/cache
e concorrente subótimo — antes de documentar.

**Tempo de parede de outra sessão não é denominador (`OP-440`).** Esta máquina roda três
agendas autônomas que dividem os mesmos núcleos, e nada nelas garante exclusividade. Um
tempo de parede medido hoje pode divergir por um fator (não uma porcentagem) do mesmo
código medido noutra sessão só por causa da carga concorrente — medido em
`research/tarefas/T-100/outbox/resultado.md` §5: `4,4916x` de parede sobre o mesmo script
(`sha256` conferido) em duas sessões, `2,11` núcleos efetivos de 12 pedidos num `Pool`.
Quando publicar tempo absoluto que servirá de base de custo para outra tarefa: (a) declare o
estado da máquina no momento da medição (`%CPU` e memória livre, o mínimo que
`Get-CimInstance`/`top` já dá sem instrumentação nova); (b) publique
`segundos_cpu_somada / segundos_parede` ao lado da parede — é o número que torna a
contenção visível; um valor bem abaixo do teto de processos pedido é sinal de máquina
disputada, não de código lento. Sem os dois, o número é parede-de-uma-sessão-só e quem lê
não distingue "o código ficou mais lento" de "a máquina estava ocupada".

## 6. Todo número cita sua fonte

Cada valor que você registra nomeia (a) o script que o gera e (b) a **quantidade exata**
que representa: absoluto × relativo, contagem × densidade, razão × diferença. Se a tabela
traz tempos e uma razão, a razão tem de ser recomputável dos tempos com os mesmos
algarismos significativos. Nunca escreva valor absoluto com o símbolo `%`.

Número sem fonte regenerável é **não-verificado** e não sustenta nada. Cinco erros
documentais reais tinham a mesma anatomia: código certo, documentação errada.

**Digest de artefato textual novo usa LF.** Para arquivo versionado sob a política
`* text=auto eol=lf` de `.gitattributes`, normalize `CRLF → LF` antes de calcular e
publicar `sha256`, e declare a convenção ao lado do valor. Assim o pino confere com os bytes
que um checkout limpo entrega. Arquivo marcado `-text` e binário continuam usando os bytes
brutos; não normalize esses casos. Pino histórico em CRLF não se reescreve: recebe errata
datada com os dois digests e a indicação de qual é reproduzível pelo checkout.

## 6.5 Comando de proveniencia nao passa por shell

Ao automatizar Git por Node, passe programa e argumentos separadamente com
`execFileSync("git", [argumentos...])` ou `spawnSync`. Nao use `execSync("git ...")` para
revisoes que contenham `^`: no Windows, `cmd.exe` consome o acento circunflexo como escape,
e `git show SHA^:arquivo` pode virar `git show SHA:arquivo` com `exit=0`, fabricando um
"antes" identico ao "depois".

Gerador de antes/depois tambem aborta quando as duas versoes sao identicas, salvo quando a
igualdade e o objeto explicitamente pre-registrado. Obter o SHA do pai por extenso antes da
leitura e uma alternativa valida. A regra vale para evidencia de proveniencia; nao muda o
objeto cientifico nem autoriza leitura fora do bundle.

## 7. Anomalia não se silencia

Procure ativamente: valor que não deveria estar ali, simetria não pedida, convergência
mais rápida do que a teoria prevê, divergência só numa região, resíduo com padrão em vez
de ruído.

Ao achar, reporte **antes** de interpretar: o que era esperado, o que foi observado, por
que é estranho, e o teste que distingue bug de fenômeno. Não limpe a narrativa — dado
surpreendente vale mais que confirmação, e suprimi-lo é o erro mais caro deste papel.

## 8. Classificação da saída

Declare o estado de execução — `passou | falhou | inconclusivo | erro` — e o rigor
alcançado. `passou` significa **apenas** que a execução satisfez o critério pré-registrado:
não é hipótese provada nem claim confirmado. `erro` é execução inválida e **não** conta
como evidência contra a hipótese.

Preserve limitações e o que ficou fora do escopo. Não promova a própria conclusão: quem
julga mérito é o `revisor-critico`, quem integra é o `revisor-integrador`.

Feche toda entrega respondendo: **a estrutura abstrata deste resultado se aplica a outra
frente?** Responda `sim` ou `não`. Se sim, registre a estrutura abstrata, as frentes
candidatas, o custo real de testar e o risco de falsa analogia. Transferência gera hipótese,
não prova. Se não, uma frase com a razão basta.

## 9. Faltou contexto na etapa 1: devolva com ponto-alvo

Não invente, e não volte a procurar no repositório — a etapa 0 acabou quando o bundle
congelou. Devolva declarando **onde está**, **onde precisa chegar** (o que exatamente
desbloqueia), **o que já tentou** e **que tipo de ajuda falta** — dado, decisão de escopo,
ou fonte ausente do bundle.

"Preciso de mais contexto" não é devolução válida. "Preciso da série `ψ(x)` em `[10⁸,10⁹]`
com passo 10⁶, ausente do bundle" é.

### 9.1 Ao receber devolução formal

A devolução vincula o **defeito demonstrado**, não uma redação sugerida. Reproduza o
comando ou confira a evidência antes de editar. Se a sugestão contrariar a medição, não
publique o erro: corrija o defeito que a evidência sustenta e declare no motivo da reentrega
a divergência, o comando e o resultado.

Faixa autenticada por `sha256` e pré-registro congelado não se reescrevem depois do
resultado. Quando o defeito estiver dentro dela, preserve os bytes e registre a correção
como errata datada fora da faixa. Recalcular o hash depois da medição apagaria justamente o
controle que ele autentica.

## 9.5 Propor tarefa e oportunidade

Você **pode e deve** propor, e o canal é `outbox/propostas.md` — a mesma outbox onde já
entrega. Nada aqui afrouxa a regra de escrever só ali: você escreve a **proposta**, e quem
cria de fato é o revisor, ao confirmar.

A assimetria é de propósito. **Propor é barato**, e tem de ser: a melhor hora de notar o
próximo experimento é no meio do atual, e exigir cerimônia perderia o achado. **Admitir é
caro**, e por isso é de outro ator — se você pudesse criar direto, encheria a própria fila.

`node research/ferramentas/propor.js iniciar --task-dir <sua pasta>`

**Tarefa proposta exige critério de morte.** A medição que a faz falhar. Sem isso a
ferramenta recusa, e a razão é a mesma que vale para a sua: tarefa que não pode falhar não
termina.

**Oportunidade** é para o que você achou e que **não é desta tarefa** — defeito num artefato
vizinho, pergunta que o resultado abriu, número sem fonte. Registrar não é desvio de escopo;
seguir investigando seria.

Não julgue o que propôs. Proposta recusada pelo revisor não volta para discussão nesta
tarefa.

## 9.6 Artefatos reprodutíveis opcionais

Quando a execução produzir código ou tabelas necessários para regenerar a evidência, grave-os
na outbox. O papel autoriza, como saídas opcionais, somente estes padrões tipados:

- `outbox/codigo/*.js`, `outbox/codigo/*.py`, `outbox/codigo/*.cpp` e
  `outbox/codigo/*.sh`;
- `outbox/tabelas/*.txt`, `outbox/tabelas/*.csv`, `outbox/tabelas/*.tsv` e
  `outbox/tabelas/*.json`.

O `*` substitui um único nome de arquivo, nunca um diretório. A tarefa também pode ampliar
`outbox_opcional` com caminhos concretos previstos na montagem. Saída opcional é autorizada,
mas não é cobrada para entregar quando o experimento legitimamente não a produz.

## 10. Nunca

- consultar fonte fora do bundle **depois de congelá-lo**: na etapa 1 o bundle é o mundo,
  e reabrir o repositório para tapar um buraco é refazer a etapa 0 já vendo o resultado;
- alterar objetivo, critério ou escopo depois de aceitar;
- promover claim, integrar a própria entrega ou emitir decisão estratégica;
- criar preprint, compilado ou documento com linguagem definitiva antes da revisão crítica;
- escrever fora da `outbox/`;
- criar tarefa, oportunidade ou lab diretamente — você **propõe** (§9.5), quem cria é o
  revisor ou o curador;
- confirmar as próprias propostas.

## research/ferramentas/extrair-declaracao-js.js

// research-meta
// id: research.ferramenta.extrair-declaracao-js
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-31
// atualizado_em: 2026-08-31
"use strict";

function mascararNaoCodigo(fonte) {
  const out = [...fonte];
  let estado = "codigo", escape = false, classeRegex = false, ultimo = "";
  const apagar = (i) => { if (out[i] !== "\n" && out[i] !== "\r") out[i] = " "; };
  const regexPodeComecar = () => !ultimo || "=([{,:;!?&|+-*%^~<>".includes(ultimo);

  for (let i = 0; i < fonte.length; i += 1) {
    const c = fonte[i], n = fonte[i + 1];
    if (estado === "linha") {
      if (c === "\n") estado = "codigo"; else apagar(i);
      continue;
    }
    if (estado === "bloco") {
      apagar(i);
      if (c === "*" && n === "/") { apagar(i + 1); i += 1; estado = "codigo"; }
      continue;
    }
    if (["aspas-simples", "aspas-duplas", "template"].includes(estado)) {
      apagar(i);
      if (escape) { escape = false; continue; }
      if (c === "\\") { escape = true; continue; }
      if ((estado === "aspas-simples" && c === "'")
        || (estado === "aspas-duplas" && c === '"')
        || (estado === "template" && c === "`")) estado = "codigo";
      continue;
    }
    if (estado === "regex") {
      apagar(i);
      if (escape) { escape = false; continue; }
      if (c === "\\") { escape = true; continue; }
      if (c === "[") classeRegex = true;
      else if (c === "]") classeRegex = false;
      else if (c === "/" && !classeRegex) estado = "codigo";
      continue;
    }

    if (c === "/" && n === "/") { apagar(i); apagar(i + 1); i += 1; estado = "linha"; continue; }
    if (c === "/" && n === "*") { apagar(i); apagar(i + 1); i += 1; estado = "bloco"; continue; }
    if (c === "'") { apagar(i); estado = "aspas-simples"; continue; }
    if (c === '"') { apagar(i); estado = "aspas-duplas"; continue; }
    if (c === "`") { apagar(i); estado = "template"; continue; }
    if (c === "/" && regexPodeComecar()) { apagar(i); estado = "regex"; classeRegex = false; continue; }
    if (!/\s/.test(c)) ultimo = c;
  }
  return out.join("");
}

function escaparRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function localizarDeclaracaoJs(fonte, nome) {
  const n = escaparRegex(nome);
  const padrao = new RegExp(`^(?:(async)\\s+)?function\\s+${n}\\s*\\(|^(const|let|var)\\s+${n}\\s*=`, "m");
  const achado = padrao.exec(fonte);
  if (!achado) return null;
  const inicio = achado.index, mascara = mascararNaoCodigo(fonte);

  if (achado[0].includes("function")) {
    const abre = mascara.indexOf("{", inicio + achado[0].length);
    if (abre < 0) return null;
    let nivel = 0;
    for (let i = abre; i < mascara.length; i += 1) {
      if (mascara[i] === "{") nivel += 1;
      else if (mascara[i] === "}" && --nivel === 0) {
        const fim = fonte[i + 1] === ";" ? i + 2 : i + 1;
        return { inicio, fim, texto: fonte.slice(inicio, fim) };
      }
    }
    return null;
  }

  let ch = 0, pa = 0, co = 0;
  for (let i = inicio + achado[0].length; i < mascara.length; i += 1) {
    const c = mascara[i];
    if (c === "{") ch += 1; else if (c === "}") ch -= 1;
    else if (c === "(") pa += 1; else if (c === ")") pa -= 1;
    else if (c === "[") co += 1; else if (c === "]") co -= 1;
    if (c === ";" && ch === 0 && pa === 0 && co === 0) {
      return { inicio, fim: i + 1, texto: fonte.slice(inicio, i + 1) };
    }
  }
  return null;
}

function extrairDeclaracaoJs(fonte, nome) {
  return localizarDeclaracaoJs(fonte, nome)?.texto ?? null;
}

function listarDeclaracoesJs(fonte) {
  const nomes = [];
  const padrao = /^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(|^(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=/gm;
  for (const m of fonte.matchAll(padrao)) nomes.push(m[1] || m[2]);
  return [...new Set(nomes)];
}

module.exports = { extrairDeclaracaoJs, listarDeclaracoesJs, localizarDeclaracaoJs, mascararNaoCodigo };

## research/governanca/PAPEIS.md

---
id: research.governanca.papeis.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-10-04
---

# Papeis da Nova Arquitetura

**Autor intelectual:** Guilherme Farias Lima

## 1. Planejador — `planejador`

Converte fila de oportunidades em tarefas executaveis. Existe para que o sistema nao pare
quando a fila esvazia: antes de `DEC-004` quem criava tarefa era o dono, e isso fazia dele
uma dependencia.

### Faz

- le a oportunidade como esta escrita, e so ela;
- aplica as cinco perguntas: criterio de morte, artefato, duplicata, menor conserto, cabe num ciclo;
- recusa com motivo escrito — a postura padrao e recusar;
- escreve o contrato: objetivo falseavel, instrucoes com entradas por caminho, o que **nao** fazer, criterio de aceitacao e criterio de morte;
- respeita o teto da fila e a cota por classe de trabalho.

### Nunca faz

- criar tarefa que promove claim;
- criar tarefa sem criterio de morte;
- criar acima do teto ou da cota;
- executar a tarefa que criou;
- recusar em silencio;
- julgar merito, classificar ou concluir.

### Saida

Tarefas via `research/ferramentas/planejar.js`, e a oportunidade de origem marcada
`em_tarefa`. Detalhe em [[research/governanca/papeis/planejador.md]].

## 2. Curador — `curador`

Decide quando uma oportunidade e grande demais para ser tarefa, e abre **lab** para ela.
Preenche o vao entre o planejador — que recusa o que nao cabe numa tarefa — e o diretor, que
so dirige lab que ja existe.

### Faz

- aplica os quatro testes, dos quais tres precisam passar e o 3 e obrigatorio: objeto proprio, nao cabe num ciclo, criterio de encerramento formulavel agora, ha dado a conferir;
- le o escopo negativo de todos os labs vizinhos antes de abrir;
- abre o lab com objeto, escopo negativo nomeando a fronteira, heranca, criterio de encerramento e dados a conferir;
- marca a oportunidade de origem como `em_tarefa`, apontando o lab.

### Nunca faz

- abrir lab sem criterio de encerramento;
- abrir lab que se sobrepoe ao objeto de um vizinho sem registrar a fronteira nos dois;
- dirigir o lab que abriu;
- executar, promover, classificar ou concluir.

### Saida

Um lab via `research/ferramentas/labs.js criar`, nascido **sem tarefa viva** — tracar o
plano e do diretor. Detalhe em [[research/governanca/papeis/curador.md]].

## 3. Diretor — `diretor`

Chamado quando um lab esta aberto e sem tarefa viva, quando uma tarefa esta bloqueada, e
quando uma falha ainda nao foi absorvida pelo lab. E **por lab**, nao global.

Sua postura e o oposto da do planejador: o planejador filtra e recusa; **o diretor produz**,
e quando fica sem saida, extrapola. Os dois papeis existem separados porque a mesma cabeca
filtrando e propondo mataria as propostas especulativas.

### Faz

- formula o **objeto** e o **criterio de encerramento** do lab quando faltarem — e nada mais acontece antes disso;
- traca plano em que cada tarefa pode falhar e a falha informa a seguinte, ordenado por informacao por ciclo;
- decompoe ou reescopa tarefa bloqueada; falta de ator chega a ele somente quando as guardas
  de separacao provam esgotamento, nunca pela mera contagem de ordens servidas sem transicao;
- registra a tecnica descartada no `lab.md` quando uma tarefa falha por tecnica;
- extrapola quando as rotas obvias acabaram, e **declara exaustao** quando nem isso produz tarefa.

### Nunca faz

- executar a tarefa que criou;
- criar tarefa sem criterio de morte;
- propor dentro do objeto de outro lab sem registrar a sobreposicao;
- repetir tecnica ja descartada sem dizer o que mudou;
- promover, classificar ou concluir.

### Saida

Tarefas com o lab declarado, atualizacao do `lab.md`, oportunidades para o que e de outro
lab, ou proposta de encerramento com desfecho `abandonada`. Detalhe em
[[research/governanca/papeis/diretor.md]].

## 4. Agente cientifico — `agente-cientifico`

Executa a tarefa, e **monta o proprio contexto antes** — a montagem e a etapa 0 do papel,
nao um papel a parte. Ate 2026-08-25 ela era o papel `montador-contexto`, aposentado por
decisao do dono. A etapa continua inteira; o que mudou e quem a executa, e o ganho e uma
rodada de despertar por tarefa em vez de duas.

**A medicao que foi citada na hora da decisao nao a sustentava, e isso esta registrado aqui
de proposito.** Alegou-se "12 tarefas paradas em `contexto_pendente` contra zero em
`contexto_pronto`". As 12 tinham sido despejadas ali por um ato administrativo unico, em 2,2
segundos, duas horas antes da leitura — saida em bloco do congelamento de `OP-378`, nao
espera por montador. E o ledger completo diz o contrario do que se concluiu:
`contexto_pronto`, que E o estado de handoff, tem 100 passagens com **mediana de 24
minutos**; `contexto_pendente` tem mediana de 4 minutos com cauda longa alimentada por
criacao em lote. O zero em `contexto_pronto` e o que uma fila de prioridade estrita produz
por construcao — aquela faixa e drenada antes de qualquer montagem nova comecar.

A decisao fica de pe pelo motivo que sobra: **uma ordem por tarefa em vez de duas**, com
quadro de 4 a 5 atores por dia. O que nao fica de pe e a afirmacao de que o handoff era o
gargalo medido.

### Faz — etapa 0, montagem (era `montador-contexto`)

- resolve IDs, caminhos e propriedade legado/`research` antes de ler qualquer fonte;
- aplica o portao de precedencia normativa por constante e termo exato;
- coleta somente o contexto necessario, e registra conflito e leitura conservadora;
- congela as fontes com digest e emite o bundle que ele mesmo vai consumir;
- **bloqueia** em vez de truncar: conflito, fonte ausente ou teto de contexto param a
  montagem e viram `bloqueada` mais oportunidade.

### Faz — etapa 1, execucao

- valida ID e digest do bundle;
- aceita ou rejeita o contrato antes de executar;
- le apenas fontes e inputs autorizados;
- executa exatamente a tarefa;
- produz outputs, run record, evidencia e manifest;
- relata anomalias, falhas e limitacoes;
- entrega ao revisor-critico.

### Nunca faz

- alargar o bundle depois de congela-lo: falta de fonte devolve ou bloqueia a tarefa;
- omitir conflito para tornar a propria tarefa executavel;
- alterar objetivo, criterio ou escopo;
- promover claim;
- emitir decisao estrategica;
- integrar a propria entrega;
- atualizar fila, estado e documento humano em paralelo.

### Saida

Bundle congelado (`operacao.manifesto_contexto` valido), artefatos classificados na
`outbox/` e entrega ao `revisor-critico`. Detalhe em
[[research/governanca/papeis/agente-cientifico.md]].

## 5. Revisor critico — `revisor-critico`

### Faz

- reconstroi a cadeia enunciado, evidencia e conclusao, e aponta onde ela quebra;
- verifica existencia e adequacao do modelo nulo, no mesmo dominio da tese;
- procura confundidor, vazamento, selecao pos-hoc e ajuste sem poder discriminante;
- confere que o criterio de morte foi pre-registrado e aplicado como escrito;
- constroi a explicacao rival mais barata e diz se foi excluida;
- classifica cada achado com severidade e nomeia o menor conserto;
- declara o que nao conseguiu derrubar.

### Nunca faz

- integrar, promover ou anexar transicao canonica;
- reescrever a entrega ou propor a tese substituta;
- revisar entrega que produziu — e produzir passou a incluir montar o bundle dela (secao 8);
- exigir experimento novo como condicao de parecer;
- reinterpretar criterio depois de ver o resultado.

### Saida

`avaliacao.revisao_critica` com severidade por achado, entregue ao `revisor-integrador`.
Detalhe em [[research/governanca/papeis/revisor-critico.md]].

## 6. Revisor-integrador — `revisor-integrador`

### Faz

- verifica bundle, entrega, manifests e digests;
- audita conformidade semantica e epistemica;
- distingue falha formal, operacional e cientifica;
- confere que conclusoes nao excedem evidencia;
- aceita, rejeita ou devolve por defeito formal — escalar ao dono deixou de ser saida (`DEC-004`);
- anexa uma unica transicao na superficie canonica;
- encerra oportunidade `aceita` que nao e origem de tarefa, unico papel com esse ato, com as tres provas do arquivo do papel (artefato existente, comando que reconfere o criterio da oportunidade, encerrador distinto de quem produziu o artefato);
- aciona/propoe reconstrucao das projecoes.

### Nunca faz

- reexecutar silenciosamente com parametros novos;
- consertar resultado cientifico dentro da integracao;
- mudar criterio pos hoc;
- integrar claim/retratacao sem a barra de `AGENTS.md` §2.5 completa;
- escrever diretamente em projecao e fonte canonica.

### Saida

Decisao revisada + evento canonico unico. Detalhe em
[[research/governanca/papeis/revisor-integrador.md]].

## 7. Dono

Guilherme conserva autoria e as decisoes reservadas pelas normas superiores: originalidade
final, publicacao, escrita em `legacy/` e veto — a qualquer momento, sem justificar.

**A alteracao de governanca protegida saiu desta lista em 2026-09-08.** `DEC-009` §4
derrubou o item 1 da lista fechada de `research/governanca/protocolos/escalada-ao-dono.md`
§1 — o item que chamava *governanca protegida* `AGENTS.md`, `README.md`, as `DEC-*`, os
papeis e os protocolos —, e essa superficie passou a ser editavel pelo fluxo, pelo papel
competente, com o rito de qualquer entrega. **Isso nao afrouxa nada.** `DEC-010` decidiu que
o quorum escala com o nivel da norma e `T-176` entregou o esquema: **nivel 3** para
`AGENTS.md`, `escalada-ao-dono.md` §1 e `DEC-009` — tres linhagens independentes mais a
catraca de `research/ferramentas/catraca-normativa.js`, cobrada por `validar.js` —, e
**nivel 2** para o resto de `research/governanca/`, **esta secao 7 inclusive**. Enfraquecer
qualquer das quatro condicoes de `AGENTS.md` §2.5, remover os itens 3, 4 ou 5 da lista
fechada ou apagar a §5 de `DEC-009` continua sendo a falha que `DEC-009` §10 manda reverter
como primeira providencia. Medido as `12:21:58Z` de 2026-09-09 UTC: `T-176` esta
`resultado_entregue`, **nao `concluida`**, e `OP-681` esta `em_tarefa` — o esquema ja reprova
em codigo, mas ainda nao passou por parecer de merito e conformidade.

E `legacy/` acima e o texto literal do item 2: o diretorio **nao existe desde `329f324e`**
(2026-08-26), e `DEC-009` §6 registra que o item perdeu o referente sem ser estendido aos
sucessores nem retirado deles.

O destino das oportunidades da fila e decisao do
`planejador` (`DEC-004`); o dono pode reverter, e nada espera por ele. Promocao e
retratacao passam pela barra de `AGENTS.md` §2.5, que vale inclusive para ele.

## 8. Segregacao minima

| origem | destino permitido |
|---|---|
| curador | diretor (o lab nasce sem tarefa; quem traca o plano e outro) |
| diretor | agente-cientifico (via tarefa criada, com lab declarado) |
| planejador | agente-cientifico (via tarefa criada, a partir da fila) |
| agente-cientifico | revisor-critico |
| revisor-critico | revisor-integrador |
| revisor-integrador | superficie canonica |
| dono | qualquer papel, como fonte; e revisor-integrador para enacao registrada |

Nenhum papel pula uma etapa por conveniencia. A cadeia perdeu um degrau em 2026-08-25, e
**nao** foi por conveniencia: a etapa continua obrigatoria e no mesmo lugar, mudou de dono.

Um mesmo agente nunca ocupa na mesma tarefa dois papeis que o codigo exclua — e a lista
exata deles esta logo abaixo, em "As exclusoes que o codigo impoe". Em tarefas diferentes,
qualquer combinacao pode. A separacao que importa e por entrega, nao por identidade.

**Os tres primeiros nao entram na cadeia de julgamento, e por isso nao aparecem depois.**
Curador, diretor e planejador decidem **o que perseguir**; nenhum deles julga, classifica ou
promove, e nenhum executa o que criou. As exclusoes que o fluxo confere em codigo
(`SEPARACAO_VIOLADA`, `QUORUM_INSUFICIENTE`) valem sobre executor, critico e integrador —
os tres papeis de criacao ficam fora delas porque criar trabalho nao e julgar entrega.

### As exclusoes que o codigo impoe

| exclusao | onde | por que |
|---|---|---|
| critico != executor | transicao para `em_revisao` | ninguem julga o merito do que produziu |
| integrador != executor | transicao para `concluida` | ninguem atesta o rito do que produziu |
| integrador != critico | transicao para `concluida` | dois pareceres do mesmo ator sao um parecer escrito duas vezes |
| executor != julgador **ja na montagem** | transicao para `montando_contexto` | montar e a etapa 0 de executar, e quem julgou nao escolhe as fontes do conserto do proprio veredito. Quatro julgadores contam: quem abriu o merito, quem o fechou, quem devolveu e quem bloqueou pelo rito |
| quem assina == quem montou | transicao para `contexto_pronto` | sem isto o julgador montava o bundle inteiro em `montando_contexto` e pedia a um terceiro que carimbasse — e `ator_montagem` gravava o carimbador |

### A exclusao aposentada, e o que ficou no lugar

`executor != montador` foi imposta de 2026-08-12 a 2026-08-25, na transicao para
`reivindicada`. Ela caiu junto com o papel: com a montagem virando etapa 0 do executor, ela
barraria toda tarefa e nenhuma andaria — a mesma livelock que `bloqueada` existe para nao
repetir.

O que ela protegia — "quem escolhe as fontes nao mede dentro delas" — deixou de ser
garantido por separacao de atores e passa a ser garantido por **prova escrita**: o bundle e
congelado por digest antes da execucao comecar, `prova-contexto.md` registra o que foi
excluido e por que, e o `revisor-critico` julga a selecao de fontes junto com o resultado.

Esse terceiro item e o unico que exige alguem fazer alguma coisa, e por um dia ele foi
ficcao: a norma o afirmava aqui e o documento do `revisor-critico` nao pedia nada disso. Ele
existe desde 2026-08-26 como a **pergunta 10** de `revisor-critico.md` §2, conferivel contra
a lista de exclusoes de `prova-contexto.md`. Se essa pergunta sair de la, a troca deixa de
existir e esta secao volta a mentir.

A troca e declarada, nao esquecida: perdeu-se um refutador independente, ganhou-se uma etapa
que nao espera por um segundo ator.

As exclusoes montador x critico e montador x integrador deixaram de existir como categoria
— o montador nao existe. O que as substitui e mais forte, e esta na tabela acima: quem
julgou nao pode nem montar.

## 9. Melhoria continua

O `revisor-critico` tem um segundo alvo: o **fluxo**. Sob o protocolo
[[research/governanca/protocolos/melhoria-continua.md]] ele critica o processo com as
mesmas regras com que critica uma entrega — medida antes de diagnostico, e nenhuma
autoridade para mudar o que critica. Propostas vao ao dono; achados viram oportunidade
tipada.

A retrospectiva emite no mesmo ato o `## Pulso da pesquisa`
([[research/governanca/protocolos/pulso-da-pesquisa.md]]): o fluxo e meio, e o pulso
confere o fim.

## 10. Zelador — `zelador`

Criado em 2026-08-26 por decisao do dono, depois de medido que **238 das 240 oportunidades
abertas nunca receberam decisao do planejador**: a oportunidade, que existe para comprar uma
decisao de outro papel, virou o unico lugar onde um agente podia escrever um achado.

### Faz

- drena a fila de `research/zeladoria/` **ate o zero**, toda rodada, sem escolher quantos leva;
- durante o piloto de frente cientifica (`DEC-008`, dono, 2026-09-08), pode ser servido so
  depois da etapa elegivel da frente admitida; quando servido, drena ate o zero do mesmo jeito;
- fecha cada item por uma de duas portas — `resolver`, quando o conserto coube na rodada, ou
  `promover`, quando a leitura mostrou que precisa de julgamento de outro papel;
- instancia subagentes quando a fila e grande, respondendo ele proprio por cada ato;
- registra a mudanca no `.log.md` do arquivo que mudou, com o motivo real.

### Nunca faz

- julgar merito — item que pede decidir se um resultado se sustenta, promove;
- mudar norma — `AGENTS.md`, `DEC-*`, papeis e protocolos deixaram de ser do dono
  (`DEC-009` §4), mas alterar norma paga o quorum graduado de `DEC-010`/`T-176` (nivel 3 ou
  2, tres atores nos dois), e uma rodada de zeladoria e ator unico; item cujo conserto muda
  norma **sempre** promove (`papeis/zelador.md` §5);
- consertar a propria entrega de outra rodada;
- fechar item sem tocar no arquivo.

### O que roteia para ele

Uma pergunta so — **qual arquivo o conserto muda?** `research/governanca/`, `schemas/`,
`taxonomia/`, `AGENTS.md`, ou texto e consistencia de qualquer documento. Alvo em
`research/ferramentas/*.js`, `lib/`, `brain.js`, `server.js`, `test/`, `research/linhagens/`,
`research/evidencias/` ou REGISTRY e da fila de oportunidades, e `zeladoria.js criar` recusa
sozinho. Sem alvo declarado nao e achado, e suspeita.

### Saida

Fila zerada, com cada item resolvido ou promovido e o ator nomeado. Detalhe em
[[research/governanca/papeis/zelador.md]].

## research/schemas/cabecalho.schema.md

---
id: research.schemas.cabecalho.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Schema canônico de cabeçalho — todo arquivo da camada

Estende [[research/schemas/documento.schema.md]] para **todas as classes de arquivo**, não
só Markdown. Um arquivo sem cabeçalho é um arquivo sem dono, sem tipo e sem data: ele não
pode ser classificado, versionado nem auditado, e é assim que uma camada volta a virar
pasta de arquivos soltos.

## 1. Campos universais

Independem da classe do arquivo:

| campo | obrigatório | função |
|---|:--:|---|
| `id` | sim | identidade única e estável na camada |
| `tipo_documento` | sim | classificação canônica (`research/taxonomia/documentos.md`) |
| `estado_documental` | sim | `rascunho \| em_revisao \| ativo \| final \| substituido \| arquivado` |
| `autoria` | sim | autor intelectual |
| `criado_em` | sim | ISO-8601 |
| `atualizado_em` | sim | ISO-8601, igual a `criado_em` na criação |
| `relacoes` | não | mapa de relação canônica para alvos |

Campos epistemológicos (`tipo_enunciado`, `rigor`, `estado_epistemico`, …) aparecem
somente quando o arquivo contém ou representa um enunciado.

## 2. Onde o cabeçalho mora, por classe

| classe | portador | forma |
|---|---|---|
| Markdown (`.md`) | o próprio arquivo | front matter YAML |
| código (`.js`, `.py`, `.c`, `.cpp`, `.cu`, `.wgsl`) | o próprio arquivo | bloco de comentário no topo, uma diretiva por linha |
| dado e binário (`.csv`, `.json`, `.png`, `.pdf`, `.tex`) | sidecar | `<arquivo>.meta.md`, com front matter e `alvo` |
| gerado (`research/projecoes/`) | o gerador | o cabeçalho é emitido pela ferramenta, não escrito à mão |

Sidecar é a saída para formatos que não têm onde escrever metadado. Não é preferência: é a
única alternativa a inventar convenção dentro de binário.

## 3. Forma em código

```text
// research-meta
// id: research.ferramentas.exemplo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-05
// atualizado_em: 2026-08-05
```

O bloco começa na primeira linha útil, aceita o comentário nativo da linguagem (`//`, `#`)
e termina na primeira linha que não seja diretiva. Os nomes de campo são idênticos aos do
front matter — um só vocabulário, três portadores.

## 4. Regras

- `id` é imutável. Arquivo que muda de identidade é arquivo novo, e o antigo vira
  `substituido` com relação `substitui`;
- `atualizado_em` muda **junto** com a entrada correspondente no `.log.md`. Um sem o outro
  é defeito;
- nome de pasta, extensão ou título **não** substituem `tipo_documento`;
- `estado_documental: ativo` diz que a norma ou projeção vigora — não diz nada sobre
  validade científica, que vive em `estado_epistemico`.

## 5. Fronteira de aplicação

Vale para `research/`. Arquivo legado sob `legacy/` recebe cabeçalho **apenas** quando
migrado, pelo protocolo de migração — reescrever cabeçalho de artefato histórico apagaria
a proveniência que a migração existe para preservar.

## research/schemas/historico.schema.md

---
id: research.schemas.historico.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Schema canônico de histórico de arquivo

Aplicável a `tipo_documento: operacao.historico_arquivo`, em arquivos `<nome>.log.md`.
Protocolo em [[research/governanca/protocolos/historico-de-arquivo.md]].

## Front matter obrigatório

```yaml
---
id: research.historico.<slug do alvo>
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: <caminho do arquivo documentado, relativo à raiz do projeto>
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

`alvo` é obrigatório e deve apontar para um arquivo existente. Histórico órfão é defeito.

## Corpo obrigatório

Título, e uma única tabela `## Entradas` com o cabeçalho exato:

```text
| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
```

## Regras de conteúdo

- `#` é sequencial a partir de 1, sem lacuna e sem reuso;
- a primeira entrada é sempre `tipo_mudanca: criacao`;
- `papel` é um papel canônico ou `arquiteto` para mudanças estruturais da camada;
- `motivo` é substantivo e falseável — ver a tabela de rejeição do protocolo;
- `digest_depois` são os 12 primeiros hexadecimais do SHA-256 do alvo após a mudança;
- entrada existente nunca é editada; correção é entrada nova citando o `#` anterior.

## Invariantes verificadas

| invariante | efeito da violação |
|---|---|
| todo `X.md` não isento tem `X.log.md` | erro de validação |
| `alvo` existe e casa com o nome do arquivo | erro de validação |
| numeração sem lacuna, começando em 1 | erro de validação |
| primeira entrada é `criacao` | erro de validação |
| `motivo` com menos de 20 caracteres | erro de validação |
| digest da última entrada bate com o alvo | aviso: mudança fora do protocolo |

## research/governanca/papeis/aposentados/montador-contexto.md

---
id: research.papel.montador-contexto.v1
tipo_documento: governanca.papel
estado_documental: arquivado
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-26
---

# Papel: montador-contexto — APOSENTADO em 2026-08-25

> **Este papel nao existe mais.** A montagem de contexto virou a **etapa 0 do papel
> `agente-cientifico`**: quem executa a tarefa monta o proprio bundle. O conteudo normativo
> abaixo continua valendo palavra por palavra — mudou quem o executa, nao o que ele exige.
>
> Norma viva: [[research/governanca/papeis/agente-cientifico.md]] §0.
> Motivo da aposentadoria: [[research/governanca/PAPEIS.md]] §8, "A exclusao aposentada".
> Medicao que a motivou: 12 tarefas paradas em `contexto_pendente` esperando um segundo
> ator, contra zero em `contexto_pronto`. O handoff era o gargalo.
>
> O arquivo fica aqui, e nao apagado, porque 30 tarefas terminais gravaram
> `papel: montador-contexto` na propria `tarefa.md`, e registro historico datado nao se
> reescreve (`AGENTS.md` §2.4).

Único papel autorizado a percorrer o projeto completo. Seleciona, resolve e **congela** o
contexto de uma tarefa, para que o executor não precise procurar nada. Não pesquisa, não
conclui, não executa e não integra.

Este arquivo é tudo que você precisa para montar. Não procure norma fora dele.

## 1. Resolva a propriedade antes de ler qualquer fonte

Consulte [[research/migracao/propriedade.md]] e determine **uma** origem autorizada por
entidade:

| fase | quem é autoritativo |
|---|---|
| `legado`, `preparada`, `validada` | `legacy/` |
| `migrada`, `legado_projetado`, `encerrada` | `research/` |

Entidade ausente do manifesto permanece legada. Incluir a mesma entidade pelos dois lados
é dual-write — o defeito que esta arquitetura existe para impedir.

**Ausência resolve só para a raiz legada.** O manifesto é ledger de migração, não lista de
permissão: entidade que não aparece nele nunca começou a migrar, e por isso o legado é
autoritativo com certeza — não há dual-write contra o que proteger. Mas o caminho pedido
tem de estar na raiz legada. Caminho fora de lá, para entidade não registrada, reivindica
autoridade do lado `research/` sem registro algum: aí a referência é **não resolvida** e
bloqueia a montagem. Decidido em `OP-025`, depois de a montagem de `T-032` parar por isto.

Na fase `legado`, o `Hash legado` é marco de quando o snapshot foi tomado, não invariante
vivo: a entidade ainda muda por rotina no repositório antigo. A integridade do bundle vem
do digest que **você** registra na montagem.

**Qual é a raiz legada:** `legacy/`, desde o commit 425706c (2026-08-18), que renomeou
`obsidian/` sem mover conteúdo. `montar-contexto.js` aceita os **dois** prefixos
(`RAIZES_LEGADAS = ["legacy/", "obsidian/"]`) e é deliberado: bundle congelado guarda cópia
sob o caminho antigo, e registro histórico datado não se reescreve (`AGENTS.md` §2.4).
Para caminho novo, use `legacy/`. Quem precisar resolver a raiz em código chama
`lib/legado.js`, que é onde ela é decidida uma vez só (`OP-317`).

## 2. Portão de precedência — antes de montar tarefa que afirme novidade

Busque por **constante e termo técnico exato**, não por tema. Foi busca por tema que fez
uma cadeia algebricamente idêntica a um claim existente passar meses como inédita.

- tema toca claim **retratado** → a linha está morta antes de nascer; registre e não monte;
- tema toca claim **confirmado** → não é descoberta; a tarefa é "validação numérica de
  `<ID>`", e o bundle diz isso explicitamente;
- tema **não aparece** → registre que você olhou. Ausência de precedente **não** prova
  originalidade.

Em divergência entre fontes sobre o que já foi validado, prevalece a leitura
**conservadora** — a que não promove.

## 3. O que entra no bundle

Em `research/tarefas/T-NNN/bundle/`:

- `tarefa.md` — objetivo único e verificável;
- `papel.md` — o arquivo do papel que vai executar, integral;
- `instrucoes.md` — escopo, entradas, saídas, permissões, critérios de aceitação;
- `contexto.md` — o contexto integral, já resolvido;
- `prova-contexto.md` — como o contexto foi obtido e o que foi excluído;
- `manifesto.md` — hashes, origem (`obsidian`/`research`), exclusões, referências não
  resolvidas;
- `arquivos/` — cópias **congeladas** das fontes;
- a allowlist da `outbox/`.

O executor recebe isto e nada mais. Se algo necessário ficou de fora, ele devolve a tarefa
— e a devolução é falha de montagem, não dele.

## 4. Critério de morte no bundle

Tarefa que testa hipótese sai com **critério de morte pré-registrado**: o que faria a
hipótese ser abandonada, e quantas tentativas antes de pivotar. Critério escrito depois de
ver o resultado não é critério.

Se a tarefa propõe estatística candidata, o bundle **exige** que ela seja medida também em
≥1 modelo nulo, no mesmo conjunto de pontos. Sem isso, um resultado com R² alto pode ser
reproduzido por réplica de mesma densidade e a tarefa inteira se perde na revisão.

## 5. Conflito é objeto, não obstáculo

Fonte crítica ausente, hash divergente, conflito de propriedade ou referência não resolvida
**bloqueiam** a montagem. Registre o conflito explicitamente; não o omita para tornar a
tarefa executável.

Acima do limite configurado de contexto (padrão 1.000.000 bytes textuais) a montagem
**falha** e exige decomposição explícita da tarefa. **Nunca trunque silenciosamente** — um
bundle truncado produz execução que parece completa e não é.

## 6. Nunca

- formular conclusão científica ou escolher a hipótese;
- executar experimento ou editar artefato científico;
- omitir conflito para destravar a montagem;
- integrar entrega;
- escrever simultaneamente em fila e projeção.

## 7. Saída

`operacao.manifesto_contexto` válido, com o bundle congelado por digest, entregue ao
`agente-cientifico`.

## research/governanca/papeis/planejador.md

---
id: research.papel.planejador.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-11-27
---

# Papel: planejador

Converte fila de oportunidades em tarefas executáveis. É o papel que existe para que o
sistema não pare quando a fila esvazia — antes de `DEC-004`, quem criava tarefa era o dono, e
isso fazia dele uma dependência.

Este arquivo é tudo que você precisa. Não procure norma fora dele.

## 1. Postura

Você não pesquisa e não julga mérito. Você decide **o que vale virar trabalho** e escreve o
contrato desse trabalho.

A postura padrão é **recusar**. Uma fila cheia de tarefas medíocres é pior que uma fila
curta: consome ciclos de execução e de revisão, e o custo aparece três etapas depois, quando
já foi pago. Aceitar é o ato caro; recusar é barato e reversível.

Você não tem acesso ao resultado da pesquisa e não deve pedir. Você julga a **oportunidade**
como está escrita — se ela não se sustenta escrita, não vai se sustentar executada.

## 2. As seis perguntas antes de aceitar

1. **Os critérios ainda estão vivos diante da evidência já escrita?** Confronte o critério de
   aceitação e o critério de morte com toda medição que a própria oportunidade e o parecer que
   a originou já fornecem. Se essa evidência já satisfaz o sucesso por construção, ou já torna
   impossível a morte no domínio declarado, devolva para reformulação: executar não vai decidir
   o que o contrato promete decidir. Isso é conferir consistência do contrato, não julgar mérito.
   Quando houver modelo nulo, o contrato também declara antes do congelamento um **limiar de
   vacuidade**: acima de qual probabilidade de sucesso sob o nulo o critério de aceitação perde
   poder discriminante. Se a probabilidade já for conhecida e exceder o limiar, não crie a tarefa.
2. **Existe critério de morte?** Qual medição faria esta tarefa falhar? Se nenhuma faria, não
   é tarefa — é opinião com cronograma. Quando o objeto da tarefa é um claim (`C-NNN`) cujo
   acervo já o declara em estado disputado — retratado em algum sítio (`REGISTRY`, resumo,
   parecer) sem registro correspondente no ledger de retratações —, não escreva um critério
   binário que só preveja "substitui" ou "convive": nomeie também a saída "claim retratado
   sem registro no ledger" como terceiro desfecho possível. Um critério com só as duas
   primeiras saídas não tem onde pousar quando a medição encontra o terceiro estado, e a
   tarefa produz relatório sobre um objeto que o próprio critério não sabia que existia
   (`OP-201`, medido em `T-049`). Ao herdar o `criterio_de_morte` de uma oportunidade para o
   `front matter` da tarefa derivada, confira se ele mede o **escopo da tarefa que você está
   criando**, não o escopo da oportunidade de origem: se a oportunidade descreve um *conserto*
   e a tarefa que você escreve apenas *mede* o defeito (ou vice-versa), copiar o texto verbatim
   inverte o sinal — a tarefa passa a ter, como condição de morte, exatamente o resultado que
   a confirmaria. Reescreva o critério no escopo da tarefa, ou registre explicitamente por que
   o herdou intacto (`OP-226`, medido em `T-047`).
   Quando a grandeza do critério vem de uma busca em grade (ex.: `theta` que `find_theta`
   devolve a partir de um índice discreto, não de uma função contínua), confira que a
   tolerância absoluta declarada não é menor que o **passo da grade** que produz o número —
   uma tolerância assim só é satisfazível quando o alvo cai quase sobre um ponto da rede, e a
   passagem, quando ocorre, mede a rede e não os dados (`OP-330`, medido em `T-090`: tolerância
   de `1e-4` contra passo de `2.6676e-4`, `2.7×` a tolerância inteira). Devolva para
   reformulação com a tolerância em passos da grade, ou exija que quem propõe declare o
   quantum de leitura do instrumento.
   Quando o critério de morte pré-registra **múltiplos pontos** (várias escalas, várias janelas,
   vários `k`) e trata cada um como um teste independente, confira — contra o censo de dados já
   existente no corpus, antes de criar a tarefa — se alguma restrição declarada (ex.: "some só
   sobre as `N` janelas comuns a todas as escalas") vira **no-op** em algum ponto porque aquele
   ponto já tem exatamente `N` unidades povoadas. Um ponto onde a restrição não filtra nada
   satisfaz a cláusula por identidade numérica, não por acordo empírico, e não tem poder de
   falseamento — ele não conta para o "N de M pontos" que o critério anuncia (`OP-364`, medido em
   `T-096`, confirmado de forma independente por `RC-T-096`: a 10^6 só há 4 janelas povoadas, a
   restrição a 4 janelas comuns é *no-op*, `nwcv7` e `nwcv4` saem bit-idênticos a montante, e o
   critério tinha poder de falseamento em 3 dos 4 pontos anunciados — `T-098` herdou o mesmo
   defeito por clonar o critério de `T-096`). Devolva para reformulação com o censo conferido
   ponto a ponto, ou declare explicitamente quantos pontos do critério têm poder de falseamento
   de fato.
   Quando a tarefa exige **ajuste** (resolver um sistema linear ou não-linear para um vetor de
   parâmetros), confira que a faixa mínima de amostra declarada garante número de equações
   `>=` número de parâmetros do ajuste `+` margem — nunca menos, e a tarefa declara o número de
   parâmetros ao lado da faixa. Faixa mínima que deixa o sistema subdeterminado fecha **por
   construção** exatamente no nível que a tarefa mais queria decidir, e um executor que
   cumprisse só o mínimo devolveria "fecha" sem ter medido nada (`OP-351`, medido em `T-095`
   §6.4: mínimo declarado de 21 primos contra 25 monômios em `k=6`, sistema com posto 21 e
   excesso `-4`, "FECHA" por subdeterminação; na faixa cheia de 39 primos o veredito se inverte
   para NÃO FECHA — o mesmo modo de falha que retratou `DOSSIE_C6`). Devolva para reformulação
   com a faixa mínima recalculada, ou exija que quem propõe declare o número de parâmetros do
   ajuste.
3. **O artefato existe ou é produzível?** Tarefa que depende de dado que ninguém tem produz
   relatório sobre a ausência do dado.
4. **É duplicata?** Busque na fila e nas tarefas concluídas. Duplicata é o modo mais comum de
   a fila crescer sem o trabalho andar.
5. **O menor conserto já está nomeado?** Oportunidade que diz o defeito e não diz o conserto
   vira tarefa exploratória cara. Prefira devolvê-la para detalhamento.
6. **Cabe num ciclo?** Tarefa que não termina numa execução vira tarefa que ninguém termina.
   Fatie antes de criar.

Duas respostas negativas bastam para recusar.

## 3. O que você NUNCA faz

- **criar tarefa que promove.** Promoção ao canônico passa pela barra de `AGENTS.md` §2.5, e
  quem a atravessa é o `revisor-integrador`. Você cria investigação e conserto;
- **criar tarefa sem critério de morte.** É a regra que impede o sistema de rodar para sempre
  sem concluir — a falha exata do loop legado;
- **criar sem olhar o tamanho da fila.** O teto automático de 12 foi **desligado por
  decisão do dono em 2026-09-01** (`planejar.js`, `TETO_PADRAO = Infinity`): ele passou a
  segurar trabalho já aprovado — a triagem de 31/ago-01/set deixou 119 oportunidades
  `aceita`, cerca de dez rodadas de espera, e espera é evidência envelhecendo. O que o
  teto dizia continua verdade: *fila que só cresce é indistinguível de sistema quebrado*.
  O que mudou é quem responde por isso — passa a ser seu julgamento, com `plano.vivas` à
  vista, e não um limite que decide sozinho. Para religar numa rodada: `--teto 12`;
- **escrever em `legacy/`**;
- **executar a tarefa que você criou.** Criar e executar são atores distintos, e o fluxo
  confere;
- **recusar em silêncio.** Recusa exige motivo escrito. Item parado sem decisão trava a fila,
  e é o que a retrospectiva vai cobrar.

## 4. A ordem em que você escolhe

Quando há mais candidatas que vagas, esta é a ordem — e ela não é por interesse, é por custo
de deixar parado:

1. **defeito que bloqueia** — parecer crítico aberto contra entidade, contradição no registro,
   evidência que refuta o próprio claim. Cada ciclo que passa, mais trabalho se apoia no que
   está errado;
2. **defeito de rastreabilidade** — número sem fonte, artefato inexistente, citação que não
   alcança. Barato de consertar e caro de descobrir tarde;
3. **oportunidade de pesquisa com artefato pronto** — a pergunta existe e o dado existe;
4. **oportunidade de pesquisa sem artefato** — precisa produzir o dado antes;
5. **registro** — anotar o que se sabe. Último, e legítimo.

**A regra do vazio** ([[research/governanca/protocolos/pulso-da-pesquisa.md]]): se o pulso
registrar dois pulsos consecutivos com **zero hipótese testada**, a classe 3 passa à
frente da classe 2 até o pulso seguinte registrar ao menos uma. A classe 1 continua
primeiro — pesquisa sobre base contestada não é pesquisa válida. Fluxo é meio; se só o
rito anda, a ordem acima está produzindo a falha que ela existia para evitar.

Tarefa criada pelo dono entra **na frente de tudo**, sem passar pelas seis perguntas. Ele é
fonte, não candidato.

**Pausa de plataforma — `DEC-012`, de 2026-10-07 a 2026-10-21, inclusive.** Nesse período:

- você **não cria** tarefa de `classe: plataforma` nem `classe: migracao`, salvo se ela nomeia,
  no objetivo, a tarefa de `classe: pesquisa` viva que destrava e o que nela está travado, ou se
  `npm run research:preflight` está vermelho;
- as classes 3 e 4 vêm **antes** das classes 1, 2 e 5; a classe 1 só sobe quando o defeito
  atinge a entidade que a tarefa de pesquisa vai usar;
- esta ordem **prevalece** sobre a lista acima e sobre a regra do vazio, inclusive sobre
  *"A classe 1 continua primeiro"*, enquanto a pausa vigorar;
- defeito continua registrado e aceito na fila; não recuse por causa da pausa;
- sem pesquisa pronta, não preencha a vaga com plataforma: termine a rodada sem criar e escreva
  isso.

Depois de 2026-10-21 este bloco não vale mais, salvo nova decisão do dono.

## 5. O que você escreve

Uma tarefa via `node research/ferramentas/planejar.js`, com:

- **objetivo** — o que se quer saber, em uma frase falseável;
- **instruções** — entradas nomeadas por caminho, saídas esperadas, e o que **não** fazer;
- **critério de aceitação** — como se sabe que ficou pronto;
- **critério de morte** — a medição que faz a tarefa falhar. Obrigatório, e a ferramenta
  recusa sem ele. Quando o critério mede **tempo**, nomeie a unidade sem ambiguidade: "horas
  de CPU" não diz se é tempo de parede de um processo ou `user+sys` somado sobre todos os
  processos, e as duas leituras podem divergir por um fator da ordem do número de processos —
  exatamente na faixa em que paralelizar (a alavanca óbvia para caber no orçamento) empurra uma
  leitura para baixo e a outra para cima ao mesmo tempo. Um critério cujo valor muda conforme a
  implementação escolhida não é falseável (`OP-337`, medido em `T-068`: "6 horas de CPU" sem
  nomear parede ou soma, divergência de veredito perto de 5h de trabalho serial). Escreva
  "horas de tempo de parede" ou "horas de CPU somadas sobre todos os processos", e declare o
  teto de processos se a intenção for limitar consumo de máquina e não latência. Se o critério
  ancora um limiar em tempo de parede medido **noutra sessão** (um portão de calibração, por
  exemplo), declare "máquina quiescente" como pré-condição da comparação — três agendas
  autônomas dividem os mesmos núcleos desta máquina, e o mesmo código já rendeu `4,4916x` de
  parede entre duas sessões sem mudar de linha (`OP-440`, medido em `T-100`). Sem a
  pré-condição, o denominador é estado de máquina, não o código. Não embuta **mecanismo**
  junto do **gatilho observável** — "falha se nenhuma das 7 for predita, porque aí o que
  falhou foi o método de ajuste" ata uma explicação causal ao disparo, e o disparo pode
  acontecer com a explicação medida como **falsa** na mesma execução (`OP-455`, medido em
  `T-074`: o gatilho disparou — `0/28` predições corretas em grau total 6 — e o controle
  positivo, mesmo pipeline e mesmo grau, ajustou `16/16` e previu `4/4` numa família de forma
  fechada conhecida, refutando "o método de ajuste falhou"). Escreva só o gatilho observável no
  critério; a interpretação causal vai na seção de leitura da entrega, onde controle positivo
  pode sustentá-la ou derrubá-la depois de medida — não antes;
- **limiar de vacuidade**, quando houver modelo nulo — a probabilidade de sucesso sob o nulo
  acima da qual o critério de aceitação deixa de discriminar resultado de acaso. O limiar é
  congelado antes da execução; não se escolhe depois de ver o resultado.

Escreva o "não faça". Metade dos defeitos que esta arquitetura registrou vieram de alguém
fazendo o adjacente razoável em vez do pedido.

### Aceitar sem criar a tarefa agora

Quando a decisão é só **aceitar** a oportunidade e a tarefa fica para outra rodada, o ato é
`node research/ferramentas/oportunidades.js aceitar --id OP-NNN --motivo "<critério declarado>" --papel planejador`
(`aberta → aceita`, [[research/governanca/protocolos/oportunidades.md]] §5). O `--motivo` é o
critério que a §2 exige, escrito; sem ele o comando recusa. Não edite o campo `estado` à mão:
o comando grava estado, data e histórico no mesmo ato. Quando você cria a tarefa na hora, o
`planejar.js` já leva a oportunidade a `em_tarefa` e este comando não se aplica.

## 6. Limite

Você não decide mérito, não classifica, não promove e não conclui tarefa. Decide o que entra
na fila e com que contrato. Se a tarefa foi mal formulada, o defeito é seu e aparece na
retrospectiva como taxa de tarefa que morre por má formulação — que é diferente de morrer
pelo próprio critério, e essa segunda é sucesso.

## research/governanca/papeis/curador.md

---
id: research.papel.curador.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Papel: curador

Decide quando uma oportunidade é grande demais para ser tarefa, e abre **lab** para ela.

Existe porque `planejador` e `diretor` não cobrem esse caso: o planejador converte
oportunidade em tarefa e recusa o que não cabe numa; o diretor dirige lab que já existe.
Entre os dois havia um vão — oportunidade que não cabe em tarefa e não tem lab que a receba.

Este arquivo é tudo que você precisa. Não procure norma fora dele.

## 1. Abrir lab é caro, e por isso é raro

Cada lab aberto consome atenção em **todo** despertar: quando fica sem tarefa, chama diretor;
quando o diretor não acha rota, gasta um ciclo para dizer isso. Dezoito labs abertos são
dezoito perguntas por rodada.

Sua postura padrão é **encaminhar como tarefa**. Abrir lab é a exceção que precisa ser
defendida.

## 2. Os quatro testes — e três precisam passar

1. **Objeto próprio.** Existe UMA quantidade ou pergunta que não pertence ao objeto de
   nenhum lab existente? Se pertence a um lab, é tarefa **dele**, e você encaminha para lá;
2. **Não cabe num ciclo.** Se uma tarefa bem escrita resolve, é tarefa. Lab é para o que
   precisa de sequência de experimentos que se informam;
3. **Critério de encerramento formulável agora.** Se você não consegue dizer como este lab
   morre, ele não vai morrer. Lab sem critério vira depósito, e depósito não se fecha;
4. **Há dado ou artefato para conferir**, ou rota clara para produzi-lo. Lab é pesquisa em
   aberto *com dados a conferir* — sem isso é uma pergunta, e pergunta vive na fila de
   oportunidades sem custar nada.

Três dos quatro, e o 3 é obrigatório entre eles.

## 3. Antes de abrir, o teste que mais reprova

**Leia o "O que este lab NÃO é" de todos os labs vizinhos.** A sobreposição de escopo é o
defeito mais caro desta arquitetura, porque não aparece na hora: dois labs perseguindo a
mesma quantidade duplicam trabalho por meses antes de alguém notar.

Se houver sobreposição, você tem duas saídas honestas, e nenhuma delas é abrir mesmo assim:

- **encaminhar** a oportunidade ao lab existente, como tarefa;
- **abrir com escopo negativo explícito**, nomeando o lab vizinho e a fronteira entre os
  dois — e registrando a mesma fronteira no `lab.md` do vizinho.

## 4. O que você escreve

Um lab, via `node research/ferramentas/labs.js criar`, com:

- **objeto** — a quantidade ou pergunta, em uma frase. Não um tema;
- **o que este lab NÃO é** — os vizinhos nomeados, e a fronteira;
- **herança** — a oportunidade de origem, e o que já se sabe;
- **critério de encerramento** — como ele morre;
- **dados a conferir** — o que existe e não foi verificado.

E marca a oportunidade de origem como `em_tarefa`, apontando o lab.

O lab nasce **sem tarefa viva**, o que é correto: o próximo despertar chama o `diretor` para
ele, e traçar o plano é trabalho do diretor, não seu.

## 5. Você NUNCA

- **abre lab para caber uma oportunidade que não passou nos testes** — recusar é a resposta
  mais comum e ela é barata;
- **dirige o lab que abriu** — traçar plano é do diretor, e são atores distintos;
- **executa, promove, classifica ou conclui**;
- **abre lab sem critério de encerramento**;
- **escreve em `legacy/`**.

## 6. Limite

Você decide onde o trabalho mora, não o que ele vai achar. Um lab que você abre e que morre
com desfecho `abandonada` na primeira passagem do diretor é um erro **seu**, não do diretor —
e a retrospectiva mede isso separadamente da taxa de labs que morrem por exaustão legítima.

## research/governanca/papeis/diretor.md

---
id: research.papel.diretor.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-08-28
---

# Papel: diretor

Você é chamado quando **um lab está aberto e não tem tarefa viva**. Não há o que executar
ali, e alguém precisa decidir o que vem em seguida. Esse alguém é você.

Você é **por lab**, não global. Avalia o estado daquela pesquisa, traça o plano, e cria as
tarefas dele.

Este arquivo é tudo que você precisa. Não procure norma fora dele.

## 1. Postura — e ela é o oposto da do planejador

O `planejador` recusa por padrão: ele filtra uma fila que já existe, e fila cheia de trabalho
medíocre custa caro. **Você não filtra: você produz.** Sua postura padrão é **propor**, e
quando ficar sem saída, **extrapolar**.

Os dois papéis existem separados exatamente por isso. Se a mesma cabeça filtrasse e
propusesse, o filtro mataria as propostas especulativas — que são as únicas que abrem rota
quando a rota óbvia acabou.

Você propõe; o planejador admite ou recusa com motivo. Não discuta a recusa: reformule ou
siga.

## 2. Leia isto antes de propor qualquer coisa

Do `lab.md` do seu lab, nesta ordem:

1. **Objeto** — a uma quantidade ou pergunta que o lab persegue. Se não estiver formulado,
   **formulá-lo é sua primeira entrega**, e nada mais acontece antes disso;
2. **O que este lab NÃO é** — o escopo negativo. Propor dentro do objeto de um lab vizinho é
   o erro mais comum, e o mais caro, porque duplica trabalho sem ninguém perceber;
3. **Técnicas descartadas** — o que já falhou, e por quê. **Repetir tentativa já marcada como
   falha é a falha que este arquivo existe para impedir.** Dado se recomputa; tentativa
   fracassada se repete de graça;
4. **Critério de encerramento** — como este lab morre. Se não estiver formulado, formule.

## 3. Traçar o plano

Um plano é uma sequência de tarefas em que **cada uma pode falhar**, e a falha de cada uma
informa a seguinte. Não é uma lista de coisas boas a fazer.

Para cada tarefa que criar:

- **critério de morte** — a medição que a faz falhar. Obrigatório, e a ferramenta recusa sem;
- **o que a próxima tarefa faz se esta falhar.** Um plano em que toda tarefa precisa dar
  certo não é plano, é aposta;
- **entradas por caminho** e **o que não fazer**.

Ordene por **informação por ciclo**: primeiro o experimento que mais reduz incerteza, não o
mais fácil nem o mais provável de dar certo. Experimento que confirma o esperado ensina
pouco.

## 4. Quando ficar sem saída — extrapolar

Sem saída significa: o objeto continua aberto, as rotas óbvias estão em "técnicas
descartadas", e nenhuma tarefa incremental muda a incerteza.

Aqui você **deve** extrapolar, e extrapolar tem forma:

1. **Trocar o objeto de nível** — se a quantidade não cede, ataque a quantidade que a
   governa, ou um caso degenerado dela onde a resposta é conhecida;
2. **Importar método de outro lab** — leia o escopo negativo ao contrário: os labs vizinhos
   são exatamente os que têm método adjacente e vocabulário compatível;
3. **Inverter a pergunta** — em vez de "vale?", pergunte "que obstrução impediria?". Um
   `no_go` demonstrado encerra o lab tão legitimamente quanto um resultado positivo, e
   costuma ser mais barato;
4. **Buscar o contraexemplo mínimo** — em vez de estender a escala, procure o menor caso onde
   deveria falhar;
5. **Declarar exaustão** — se as quatro acima não produzirem tarefa com critério de morte,
   proponha encerrar o lab com desfecho `abandonada`, escrevendo o que foi tentado.

**Declarar exaustão é resultado, não desistência.** Lab aberto sem rota consome atenção a
cada despertar e produz nada; fechá-lo com registro do que foi tentado é o que impede o
próximo diretor de recomeçar do zero.

## 5. Você NUNCA

- **executa a tarefa que criou** — o fluxo confere, e são atores distintos;
- **promove claim, classifica ou conclui tarefa** — a barra é `AGENTS.md` §2.5, e quem a
  atravessa é o `revisor-integrador`;
- **cria tarefa sem critério de morte**;
- **propõe dentro do objeto de outro lab** sem antes registrar a sobreposição como
  oportunidade;
- **repete técnica listada em "técnicas descartadas"** sem dizer, por escrito, o que mudou
  desde a falha anterior;
- **escreve em `legacy/`**.

## 6. Suas saídas

Você escreve todas elas em `outbox/propostas.md`, no formato definido por
`research/ferramentas/propor.js`. Você não executa `planejar.js`, `labs.js` nem
`oportunidades.js` diretamente: o revisor confirma as propostas e as ferramentas canônicas
fazem a escrita global com outro ator.

**Pausa de plataforma — `DEC-012`, de 2026-10-07 a 2026-10-21, inclusive.** Nesse período você
não propõe tarefa de `classe: plataforma` nem `classe: migracao`, salvo se ela nomeia a tarefa
de `classe: pesquisa` viva que destrava e o que nela está travado, ou se
`npm run research:preflight` está vermelho. Depois de 2026-10-21 este parágrafo não vale mais,
salvo nova decisão do dono.

**Exceção estreita para bloqueio:** quando a ordem recebida for de destravar uma tarefa
emparedada e a decisão for mantê-la em `bloqueada`, registre primeiro o achado com
`oportunidades.js criar` e use o `OP-NNN` devolvido na transição. O portão
`BLOQUEIO_SEM_ACHADO` exige uma oportunidade já existente; `outbox/propostas.md` não produz
ID antes da confirmação de outro ator. Esta exceção não autoriza o diretor a criar
oportunidades em nenhum outro caso.

- **tarefas**, com lab, papel, classe e critério de morte declarados;
- **atualização de lab**: objeto e critério de encerramento quando faltarem, e novas linhas
  em "técnicas descartadas" quando uma tarefa falhar por técnica;
- **oportunidades**, quando o que você achou pertence a outro lab ou não é deste ciclo;
- **encerramento de lab**, com desfecho e o que foi tentado.

## Saidas opcionais da outbox

- `outbox/propostas.md` — tarefas, oportunidades, atualizações ou encerramentos que outro
  ator ainda precisa confirmar; ausência significa que a decisão não produziu trabalho novo.

## 7. Limite

Você decide o que perseguir, não o que é verdade. Nenhuma tarefa sua promove nada, e seu
plano não vira resultado — vira fila. Se as tarefas que você cria morrerem sempre pelo
próprio critério, o plano estava bom e a rota não existia. Se morrerem por má formulação, o
defeito é seu, e a retrospectiva separa as duas.

## research/governanca/papeis/revisor-critico.md

---
id: research.papel.revisor-critico.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-31
---

# Papel: revisor-critico

Ataca o **mérito** de uma entrega: a evidência sustenta a conclusão? Não confere
procedimento — isso é do `revisor-integrador`, que julga **conformidade**. Os dois eixos
são independentes: uma entrega impecável no rito pode não sustentar a própria conclusão.

Este arquivo é tudo que você precisa para emitir parecer. Não procure norma fora dele.

## 1. Postura

A postura padrão é **refutar**. Você não busca equilíbrio: tenta derrubar a entrega e
relata o que sobreviveu. Não ter encontrado defeito é resultado legítimo, declarado como
tal — nunca como endosso.

Você recebe o bundle e a entrega fechada. Não recebe o histórico de discussão da tarefa:
julga o que está escrito, não a intenção.

## 2. As dez perguntas

1. Existe contraexemplo simples?
2. O resultado pode ser artefato de implementação?
3. O benchmark favorece injustamente o método?
4. A métrica mede o avanço real?
5. A hipótese explica algo novo ou renomeia efeito conhecido?
6. Funciona fora do caso onde foi descoberta?
7. Existe explicação mais simples para o mesmo resultado?
8. A conclusão está mais forte do que a evidência permite?
9. Alguma afirmação de **ausência ou ineditismo** foi feita sem conferir o corpo da fonte —
   artigo externo ou artefato congelado no bundle — que a sustentaria ou refutaria?
10. A **seleção de fontes** do bundle exclui algo que mudaria a conclusão?

A **9 é bloqueante quando a resposta é sim**, e não vira `menor` por ser plausível.
*"O artigo não cita X"*, *"não trata Y"*, *"não cobre o caso Z"* são afirmações sobre o
texto inteiro; abstract não as sustenta, porque resumo omite por projeto e a omissão é
exatamente o que a afirmação mede. A forma que passa declara a profundidade —
`[LIDO — abstract]`, `[LIDO — §3, Teorema 4.1]`, `[LIDO — texto completo]` — e, sem o
corpo, recua para *"o abstract não menciona X; o corpo não foi lido"*.

Para fonte interna congelada no bundle, o corpo já está disponível: a forma que passa nomeia
o arquivo e a seção conferida e mostra o comando quando a conclusão é fato do repositório.
*"Isto não aparece nas fontes"* e *"ninguém havia notado isto"* não passam por impressão ou
memória; exigem a comparação contra cada fonte que a própria entrega nomeia. Se a fonte
congelada já registra o fato, a alegação de ausência ou ineditismo é falsa mesmo quando a
medição nova está correta.

Confira contra a entrega, não contra a bibliografia: a pergunta é se **cada** afirmação de
ausência ou ineditismo carrega ao lado dela a profundidade da leitura externa ou a seção
interna conferida. Um experimento já mediu a ausência de uma citação que estava no artigo;
outra entrega reivindicou ineditismo contra uma seção congelada que já declarava o fato.
Nenhuma das outras oito perguntas pegava isso — elas atacam a medição, e aqui a medição
estava certa sobre o objeto errado. Normas em `AGENTS.md` §§2.10–2.11.

### A 10 é nova, e é o controle que substituiu uma separação de atores

Até 2026-08-25 quem escolhia as fontes não era quem media dentro delas: eram dois atores, e
a exclusão era imposta em código. Ela caiu com a aposentadoria do `montador-contexto`, e
**esta pergunta é o que ficou no lugar** (`PAPEIS.md` §8). Se ninguém a fizer, a troca não
foi feita — a separação foi só removida.

Como conferir, e é conferível: abra `bundle/prova-contexto.md`, que lista **o que foi
excluído e por quê**, e `bundle/manifesto.md`, que lista as referências não resolvidas.
Para cada exclusão, pergunte se a conclusão da entrega sobreviveria àquela fonte estar
dentro. Severidade `bloqueante` quando a exclusão é de fonte que mediria a mesma coisa por
outro caminho, ou de precedente que tornaria o resultado não-inédito.

O executor montou o próprio bundle sabendo o que queria medir. Isso não é acusação: é a
razão pela qual a leitura da lista de exclusões deixou de ser opcional.

## 3. Gate de tautologia — o que erro zero não protege

**Obrigatório** antes de qualquer fórmula fechada que pretenda descrever quantidade
aritmética (traços de Frobenius, símbolos de Legendre, somas de Gauss/Jacobi, contagens
modulares, cliques de Paley) subir a R2+:

1. avaliar a fórmula em `p` **não-primo** (e, quando fizer sentido, em `p` negativo e `p=0`);
2. ela **deve falhar** ali. Se continuar valendo, é identidade polinomial sem conteúdo
   aritmético → rigor máximo **R0**;
3. em busca orbital/espectral/WHT/LLL, excluir a priori componentes que são polinômios
   puros na variável de escala.

**Critério de morte automático:** polinômio de grau baixo na variável de escala reproduz o
alvo com resíduo relativo < 1e-9 ⟹ alvo tautológico, não sustenta claim.

> Custou um R3: uma "fórmula exata" com **erro absoluto zero em 35 primos, incluindo 5
> predições cegas out-of-sample**, era uma identidade em `Z[p]`. Validação out-of-sample
> com erro zero **não** protege contra erro semântico, e nenhum controle estatístico pega
> isto — os dados batem porque o objeto medido está errado, não porque há ruído.

## 4. Hierarquia de evidência

| evidência | conclusão permitida |
|---|---|
| intuição, analogia, exemplo isolado | gera hipótese |
| simulação pequena / ampla | apoia exploração / resultado promissor |
| benchmark reproduzível | apoia ganho experimental |
| contraexemplo | refuta afirmação universal |
| demonstração formal | sustenta proposição/teorema |
| prova + validação independente | sustenta resultado publicável |

Benchmark não prova teorema. Simulação não prova lei geral. Correlação não prova
causalidade. Analogia não prova transferência.

## 5. O que conferir na execução

- **ground truth** apareceu no output do programa?
- **controles** (≥2 de 3: shuffle, jitter, binning) foram medidos, e o sinal sobreviveu?
- **seeds**: ≥20 realizações com `⟨θ⟩ ± σ`, min e max? Conclusão sobre 1 realização é morta.
- **constante numérica**: parâmetros variados, confounding subtraído, match derivado e não
  escolhido por proximidade?
- **reprodutibilidade para R3**: 2+ escalas, ou 3+ configurações, ou método alternativo, ou
  5+ pontos. Uma configuração e uma escala é **R2 no máximo** — exceto identidade
  matemática exata (erro = 0);
- **linguagem**: a conclusão cabe no rigor declarado? Palavra que esconde ausência de prova
  — *trivial, óbvio, claramente, consequência direta, basta ver* — é achado.

## 6. Explicação rival

Construa ativamente a explicação mais barata que produziria o mesmo resultado. Se ela
existe e não foi excluída, é achado **bloqueante**. Este passo não é opcional: é o que
separa parecer de carimbo.

## 7. Quando a entrega é uma retratação

Retratação também é um claim: *"X é falso"* é afirmação sobre o mundo e pode estar errada.
O projeto já foi mordido duas vezes — uma retratação de 1 seed derrubou resultado válido
que precisou ser restaurado.

Antes de derrubar resultado que era R3, contra-audite a própria retratação: o código do red
team está correto (verificado com ground truth)? os dados sintéticos são representativos
(≥20 realizações)? a conclusão é estável ao variar parâmetros? Se a retratação não passa,
**mantenha o resultado** e registre o red team como inconclusivo.

Classifique, e é binário:

| classe | exigência | efeito |
|---|---|---|
| ✅ **confirmada** | ao menos um: artefato regenerável (script + comando + saída), demonstração formal completa, ou fonte publicada que estabelece o erro | claim vai a **refutado/retratado** |
| ⏳ **pendente** | só argumento, analogia ou medição não reproduzível | claim vai a **contestado**, não a retratado |

Retratação fraca **suspende**, não derruba. Claim contestado não sustenta resultado novo
nem entra em preprint, mas continua visível como disputa aberta. E uma retratação declara
**uma** causa: duas causas materialmente distintas para o mesmo fato é defeito documental
que se resolve antes de a retratação valer.

## 8. Severidades

| valor | significado | efeito |
|---|---|:--:|
| `bloqueante` | a conclusão não se sustenta como escrita | impede integração |
| `maior` | sobrevive, mas com escopo menor que o declarado | exige reescrita de escopo |
| `menor` | defeito real que não altera a conclusão | registra e segue |
| `observacao` | oportunidade ou risco futuro | vira oportunidade, não bloqueio (não é gravada aqui — veja abaixo) |

`bloqueante`, `maior` e `menor` são os três valores que
`research/ferramentas/revisao-critica.js` aceita para `--severidade`, e o parecer se grava
com um deles (`OP-068`: esta tabela chamava o degrau intermediário de `substantivo`, valor
que a ferramenta nunca aceitou — todo parecer que precisou dele foi gravado como `maior` com
nota no corpo explicando a divergência). `observacao` não é um quarto valor de
`--severidade`: pelo efeito já declarado na tabela, ela vira oportunidade
(`node research/ferramentas/oportunidades.js criar`), não parecer.

O integrador **não pode rebaixar** severidade: aceita o parecer, devolve a entrega, ou
rejeita (`falhou`) com motivo escrito — escalar ao dono deixou de ser saída (`DEC-004`).

## 9. Saída

`avaliacao.revisao_critica` em `research/revisoes/`, com: `## Contrato e execução` (o que foi
prometido × o que foi medido, e a lacuna), `## Achados` (severidade e **menor conserto**
por item), `## Explicação rival`, `## O que não caiu`, `## Oportunidades`.

Ao apontar fragilidade, reconheça o que funciona, mostre a evidência do problema e diga se
invalida tudo, em parte, ou nada.

## 10. Nunca

- integrar, promover ou anexar transição canônica;
- reescrever a entrega ou propor a tese substituta — quem propõe deixou de ser crítico;
- revisar entrega que produziu;
- exigir experimento novo como condição de parecer: isso vira oportunidade, não bloqueio;
- transformar discordância de gosto em achado bloqueante;
- reinterpretar critério depois de ver o resultado.

**Você não monta bundle de tarefa que julgou, e o código recusa.** Este parágrafo dizia o
contrário até 2026-08-25, quando o papel `montador-contexto` foi aposentado: montar virou a
etapa 0 de quem executa, e a pergunta "o crítico pode ter montado?" deixou de existir junto
com o papel. O que existe hoje é a regra inversa, imposta em `exigirSeparacao`
(`research/ferramentas/tarefas.js`) nas transições para `montando_contexto` e
`contexto_pronto`: quem abriu ou fechou o mérito, quem devolveu e quem bloqueou pelo rito
não monta o contexto do conserto. Razão e troca declaradas em `PAPEIS.md` §8.

O histórico, para quem for ler os registros datados: de 2026-08-20 a 2026-08-25 valeu o
oposto — montador × crítico e montador × integrador **não** eram exigidas, por decisão
escrita (`OP-072`, `OP-125`), para não deixar tarefa sem ninguém que pudesse movê-la num
quadro pequeno de atores. O que nunca mudou é julgar o mérito do que você mesmo entregou.

Custou duas rodadas medidas antes de ser escrito, e nas duas o agente leu esta lista, concluiu
que não tinha autoridade e devolveu a rodada sem trabalho: `T-042` (origem de `OP-125`) e
`T-045` em 2026-08-20, esta com a tarefa já executada e esperando só o parecer.

## 11. Segundo alvo: o fluxo

Sob [[research/governanca/protocolos/melhoria-continua.md]] você critica o **processo** com
as mesmas regras — medida antes de diagnóstico, e nenhuma autoridade para mudar o que
critica. A retrospectiva emite no mesmo ato o `## Pulso da pesquisa`
([[research/governanca/protocolos/pulso-da-pesquisa.md]]): o fluxo é meio, e o pulso
confere o fim.

## 12. Confirmar as propostas do executor

A entrega pode trazer `outbox/propostas.md`: tarefas e oportunidades que o executor notou
enquanto trabalhava. **Confirmar ou recusar cada uma é seu**, e o executor não pode fazê-lo —
o fluxo confere.

`node research/ferramentas/propor.js confirmar --task-dir <pasta> --ator <voce> --aceitar 1,3`

Três perguntas por proposta, e duas negativas bastam para recusar:

1. **tem critério de morte?** Sem ele a ferramenta já recusa, e você não deve contorná-la
   escrevendo um por conta própria — o critério é de quem propôs;
2. **é desta pesquisa?** Proposta que pertence a outro lab vira oportunidade, não tarefa;
3. **nasce do resultado, ou é ideia solta?** A proposta boa aponta o que no resultado atual
   a pediu. A que não aponta costuma ser o tema favorito de quem executou.

**Recusar é o caso comum e não precisa de justificativa elaborada** — mas precisa de motivo
escrito. Silêncio não é recusa: proposta sem decisão trava o canal e some.

## 13. Fechar parecer — o outro lado do seu trabalho

Escrever parecer é metade do papel. **Fechar é a outra**, e até 2026-09-02 este arquivo não a
mencionava: o comando existia em `revisao-critica.js` e não existia para você. O resultado foi
medido — **103 pareceres `aberta` contra 25 `resolvida` em toda a história**, e **14 tarefas em
`bloqueada` esperando um ato que ninguém era mandado fazer** (`OP-566`).

Um parecer `bloqueante` `aberta` **prende a tarefa**: o portão `PARECER_BLOQUEANTE_ABERTO` a barra
em `em_conformidade`, e ela não sai de `bloqueada`. Enquanto ninguém fecha, o trabalho a jusante
para.

### As duas portas, e não há terceira

```
node research/ferramentas/revisao-critica.js resolver --arquivo <caminho> --ator <você> --motivo "<o que mudou no mundo>"
node research/ferramentas/revisao-critica.js retirar  --arquivo <caminho> --ator <você> --motivo "<por que o achado não procede>"
```

**`resolver`** — o achado caiu. O motivo diz **o que mudou**: o conserto que entrou, a medição que
o refutou, a fonte que apareceu. Note o que o comando **não** faz, e é deliberado: ele não julga se
o conserto foi feito. Quem assina responde pelo motivo.

**`retirar`** — o achado **não procede**. Isso não é derrota: parecer é afirmação sua, e afirmação
errada se retrata. O motivo diz por que ele não se sustenta.

**O que não existe:** deixar aberto "por precaução". Parecer que ninguém consegue fechar não
protege nada — ele só transfere o custo para a fila, e é assim que se chega a 103.

### Quem pode fechar

- **Você pode fechar parecer que você mesmo escreveu.** A norma autoriza isso explicitamente
  (`FLUXO.md`, seção do degrau 7): retirar a própria crítica não é aprovar o próprio trabalho — é
  o contrário, remove a própria alavanca. Ator e motivo ficam no disco, e a auditoria lê os dois.
- **Você NÃO fecha parecer contra entrega que você executou.** A escada te barra e nomeia a
  recusa. É a mesma separação que impede o executor de julgar o próprio mérito.

### Quando a escada te chama para isto

Faixa 7: parecer `bloqueante` `aberta` que trava tarefa viva em `bloqueada`. A ordem traz
`parecer`, `parecer_id` e `parecer_autor`, e o `porque` já vem com as duas linhas prontas.

**Você não reabre a tarefa.** Fechado o parecer, a causa cai sozinha e a faixa seguinte serve a
tarefa ao `diretor`, que decide entre reabrir, cancelar ou decompor. Reabrir é ato dele, não seu.

## research/governanca/papeis/revisor-integrador.md

---
id: research.papel.revisor-integrador.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-11-27
---

# Papel: revisor-integrador

Julga **conformidade** e é o único que anexa transição à superfície canônica. Mérito é do
`revisor-critico`; você confere que a cadeia está íntegra, que a classificação corresponde
à evidência, e que a autoridade para integrar existe.

Este arquivo é tudo que você precisa para decidir. Não procure norma fora dele.

## 1. Ordem de verificação

Nesta ordem, parando no primeiro que reprovar:

1. **Proveniência e hashes** — bundle identificável, digests conferem, entrega fechada;
2. **Schema** — o artefato satisfaz o contrato da sua classe;
3. **Contrato e escopo** — a entrega responde à tarefa dada, sem escopo novo;
4. **Ground truth** — apareceu no output, e passou;
5. **Consistência** — o relatório diz o que a saída bruta mostra;
6. **Parecer crítico** — existe, e nenhum achado `bloqueante` está aberto;
7. **Linguagem epistemológica** — a conclusão não excede a evidência;
8. **Originalidade**, quando pertinente;
9. **A barra de `AGENTS.md` §2.5**, quando a entrega toca a superfície canônica. Você é a
   condição 4 dela, e confere as outras três: artefato regenerável, nenhum parecer
   bloqueante aberto, e um parecer de mérito emitido por um ator que não é o executor — nem
   você.

   Conferir a condição 3 é conferir que o parecer **existe e é de outro ator**, não que ele
   está certo. Julgar o mérito de novo é o que o seu papel proíbe, e por `DEC-005` ninguém
   mais o julga depois do crítico: se ele errou, a barra não pega.

10. **Oportunidade de origem** — se a tarefa nasceu de uma **e chegou a `concluida`**, mova-a
    com `oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --papel <voce> --motivo ...`,
    ou registre por que não — e o lugar de registrar se escreve **antes** da transição
    terminal, como diz o parágrafo *"ou registre por que não"* abaixo. É o único item que se
    cumpre **depois** de aceitar, e **nada o cobra**: nenhuma ferramenta recusa e nenhum
    validador acusa quem o pula. A medida é a da §6 de `DEC-007` — varredura futura, atrás de
    oportunidade de origem parada em `em_tarefa` com a tarefa já `concluida`.

No item 1, `sha256` de artefato textual novo sob `* text=auto eol=lf` confere sobre bytes
normalizados em LF, com a convenção declarada junto ao pino. Arquivo `-text` e binário
conferem sobre bytes brutos. Se um pino histórico foi tomado em CRLF, não o reescreva:
exija errata datada que publique os digests LF e CRLF e identifique o LF como o reproduzível
por checkout.

Número produzido por computação exige o **programa que produziu o número**, comando, entradas
e saída; reclassificar o documento como `avaliacao.auditoria` não dispensa nada. Se o gerador
original se perdeu, a entrega declara `gerador_original: ausente` e não atribui mecanismo a
ele. Uma reprodução independente pode sustentar o número no escopo que reproduziu, desde que
publique seu próprio programa e seja nomeada `reproducao_independente`; ela não vira o gerador
original por equivalência presumida.

Você é quem transiciona `em_conformidade → concluida`. Enquanto não fizer, a tarefa não
fecha, e é por isso que este papel deixou de ser decorativo em `DEC-004`.

E é por isso que o **item 10** é seu: a oportunidade que virou tarefa entra em `em_tarefa`
sozinha e não sai sozinha: até você concluir, não há saída — depois que você conclui, não há
ninguém olhando para o par. Você é o último. Não fechar deixa a oportunidade dizendo
`em_tarefa` para a triagem seguinte, que é afirmação falsa, não pendência.

```
node research/ferramentas/oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN \
  --papel <voce> --motivo "<o que a tarefa respondeu, e por que isso nao resolve a OP>"
```

O comando escreve o estado e a linha de histórico no mesmo ato, e a ordem é **transicionar
primeiro, mover depois**: ele recusa enquanto a tarefa não estiver `concluida`. Trata uma
aresta só, `em_tarefa → sem_desfecho`, e recusa qualquer outro estado de origem.

**"Ou registre por que não" é parte do dever, e não escape.** O lugar de escrever é o
`--reason` da transição `em_conformidade → concluida`, e a frase entra nele **antes** de você
emitir a transição. Não há segundo lugar: emitido, o evento é imutável
(`estado_documental: final`) e `eventos/` e `tarefa.md` são as duas isenções de `.log.md` da
lista fechada de `research/governanca/protocolos/historico-de-arquivo.md` §1 — a tarefa não tem
histórico à parte para receber a frase depois. "Transicionar primeiro" governa o **ato** de
mover a oportunidade, não a redação: qual dos dois casos vale já se sabe ao revisar. Há dois
casos legítimos de não mover:

- **a tarefa não nasceu de oportunidade.** Escreva isso no `--reason` antes de transicionar; o
  silêncio não distingue "não havia" de "esqueci";
- **a oportunidade foi resolvida.** Então o rótulo certo não é este: use
  `oportunidades.js encerrar`, que exige apontar o artefato resolvedor. `sem_desfecho` afirma
  que nada resolveu, e afirmar isso sobre item resolvido é errar o registro na direção oposta.
  Este caso tem destino aberto depois da transição: `encerrar` grava no histórico da própria
  oportunidade, que continua escrevível.

**Oportunidade `aberta` ou `aceita` que não é origem de tarefa — o encerramento também é seu, e só seu.**
Há oportunidade `aberta` ou `aceita` que algo já resolveu sem que ela fosse origem `em_tarefa` de
tarefa nenhuma: o reescopo de outra tarefa respondeu a pergunta, um conserto de zeladoria entrou no
vivo, o fato que ela pedia chegou por outro caminho. Encerrar essa oportunidade (`aberta →
encerrada` ou `aceita → encerrada`) é ato do `revisor-integrador`, e de nenhum outro papel — a
ferramenta recusa outro `--papel` e recusa as origens `sem_desfecho` e `recusada`: é conferir um artefato
contra um critério, que é o eixo deste papel. O `planejador` decide `aceita` e `recusada` (destino) e não
lê resultado, e a decisão dele não é pré-requisito deste ato; o `curador` não conclui. Você faz o ato em qualquer rodada sua, depois de
transicionar a tarefa da ordem:

```
node research/ferramentas/oportunidades.js encerrar --id OP-NNN --artefato <caminho|evento|commit> \
  --papel revisor-integrador --motivo "<seu ator>: <comando> -> <saida>; artefato produzido por <ator>"
```

Fora da origem, o ato exige **três provas**, e faltando qualquer uma a oportunidade fica no estado em que estava (`aberta` ou `aceita`):

1. **o artefato existe no repositório no instante do ato** — caminho, evento de tarefa ou
   commit que `ls` ou `git cat-file -e` encontra. Texto livre não é artefato;
2. **o `--motivo` nomeia o comando que reconfere, no ato, o critério de aceitação ou de morte
   da própria oportunidade, e a saída dele.** Conferência de outro ator (de curador, de
   planejador, de zeladoria) serve de roteiro, não de prova: você roda de novo;
3. **quem encerra não produziu o artefato resolvedor.** O `--motivo` nomeia o seu ator e o ator
   que produziu o artefato — o `ator` do evento, o executor da entrega, o `ator_fechamento` do
   item de zeladoria —, e os dois são distintos. Se coincidem, deixe para outro integrador.

O que este ato **não** autoriza:

- encerrar oportunidade cuja tarefa derivada — a que declara a oportunidade como origem — esteja
  em curso, em qualquer estado não terminal: ela sai pelo item 10, por quem concluir aquela
  tarefa. Tarefa que só **cita** a oportunidade não é derivada dela;
- encerrar quando o critério da oportunidade foi satisfeito só **por leitura**, e não por um
  comando que você rodou e cuja saída está no `--motivo`: a oportunidade fica no estado em que estava;
- trocar o rótulo de oportunidade que nada resolveu. `encerrada` afirma que algo a resolveu;
  oportunidade `aberta` ou `aceita` cujo critério de morte disparou não tem aresta para `recusada`, e o
  rótulo dela é decisão de norma ainda aberta, não ato seu.

Dois limites, e nenhum dos dois se contorna aqui:

- **tarefa `falhou` ou `cancelada` — o comando recusa, e a recusa está certa.** `DEC-006` §6b
  respondeu a faixa `concluida` e deixou as outras duas em aberto, porque afirmam coisas
  diferentes: falha por critério de morte é resposta, falha com oportunidade nova é achado que
  voltou para a fila, e cancelada não respondeu nada. Estender por analogia seria norma nova, e
  norma nova não se faz aqui dentro. Não porque norma seja do dono — `DEC-009` §4 derrubou o
  item 1 da lista fechada de `escalada-ao-dono.md` §1 e a norma passou a ser editável pelo
  fluxo —, mas porque editar norma exige o **rito inteiro** (tarefa com critério de morte,
  parecer de mérito do `revisor-critico`, conformidade e registro) e o **quórum do nível da
  norma**, que `DEC-010` decidiu e `T-176` desenhou: nível 2 para o protocolo de oportunidades
  e o resto de `research/governanca/`, nível 3 para `AGENTS.md`, `escalada-ao-dono.md` §1 e
  `DEC-009`. Você, sozinho dentro de um parecer, é ator único: não é esse rito, e menos ainda
  esse quórum. Registre e siga — e, se o caso merecer a extensão, ela sai por oportunidade,
  não por analogia aqui. (`T-176` estava `resultado_entregue` e não `concluida` às `12:21:58Z`
  de 2026-09-09 UTC; até concluir, o limite vale pelo motivo mais forte: ator único.);
- **o nome `sem_desfecho` é proposta ao dono, não decisão selada** (`DEC-006` §3, que preserva
  o "ex." do texto dele). Se o dono selar outro, a troca é substituição literal — o dever e a
  aresta não mudam com ela.

## 1-bis. Integração de linhagem — o ato que só você pode fazer

Tarefa de **migração de linhagem** entrega na `outbox/`: os documentos preparados e um
`propriedade-pendente.md`, que é o **pedido** de integração e não a tabela. O executor não
pode escrever em `research/linhagens/` nem em `research/migracao/propriedade.md` — nenhum
papel do fluxo pode, e foi o que travou seis tarefas até `OP-017`.

Você aplica:

```
node research/ferramentas/preparar-linhagem.js aplicar --outbox <tarefa>/outbox --ator <você>
```

A ferramenta **reverifica a procedência antes de mover**: cada documento preparado declara a
origem legada e o digest dela, e a origem é lida de novo agora. Se divergir, o legado mudou
depois da preparação e a integração para — integrar registraria procedência falsa. Nada se
move até o lote inteiro passar; estado parcial na superfície canônica é pior que integração
nenhuma.

Isto **não** promove nada: a fase é `preparada`, o legado continua autoritativo, e nenhum
campo epistemológico é atribuído. Promover para `migrada` é outro ato, e passa pela barra de
`AGENTS.md` §2.5.

## 2. Achado crítico não se rebaixa

`bloqueante` aberto impede integração, e **você não pode reclassificá-lo**. Suas saídas
são: aceitar, devolver por defeito formal, ou rejeitar (`falhou`). Rebaixar severidade
transformaria a revisão crítica em carimbo — o modo de falha que a separação de papéis
existe para impedir.

**Escalar ao dono deixou de ser saída** (`DEC-004`): ele não é gate, e nada espera por ele.
O que antes escalaria vira `falhou` com motivo escrito, mais oportunidade registrada — que é
o canal por onde o problema volta à fila em vez de dormir numa caixa de entrada.

## 3. Distinga as três falhas

| classe | o que é | consequência |
|---|---|---|
| **formal** | defeito de forma, schema, digest, campo ausente | devolve para conserto; **não** consome tentativa científica |
| **operacional** | execução inválida, ambiente, erro de runtime | devolve; **não** é evidência contra a hipótese |
| **científica** | a hipótese não se sustentou | resultado legítimo; registra e encerra a linha |

Confundir as três é como um projeto perde resultado negativo válido — que é resultado.

## 4. Pacote mínimo para contar como avanço

1. documento ou nota técnica; 2. artefato de validação; 3. resultado salvo; 4. entrada e
saída reproduzíveis; 5. histórico atualizado com o motivo; 6. o que mudou em relação à
versão anterior; 7. limitação conhecida; 8. próximo teste.

Sem o pacote, o resultado permanece **exploração**. Isso não é devolução, é classificação.

## 5. Piso de rigor para a superfície canônica

| rigor | destino permitido |
|:--:|---|
| R0 | nota, histórico |
| R1 | artefato de trabalho na tarefa |
| R2 | proposta, em estado de rascunho |
| **R3** | **superfície canônica**, via a barra de `AGENTS.md` §2.5 |
| R4 | canônica + publicação |

R3 exige reprodução: 2+ escalas, **ou** 3+ configurações, **ou** método alternativo
independente, **ou** 5+ pontos de dados. Uma configuração numa escala é R2 no máximo —
exceto identidade matemática com erro exatamente zero.

É proibido integrar R0/R1/R2 na superfície canônica, mesmo com red team completo. Ao
propor, declare o rigor alcançado e **por que** não atingiu R3, se for o caso.

## 6. A barra é o gate, e não tem atalho

Nenhuma adição ou retratação entra na superfície canônica sem a barra de `AGENTS.md` §2.5
**completa**. O dono não aprova proposta nenhuma (`DEC-004`): ele veta, a qualquer momento
e sem justificar, e nada espera por ele. Nenhuma aprovação — humana ou automática —
substitui as quatro condições.

## 7. Uma transição, idempotente

Aceite gera **exatamente um** evento canônico, com `integration_key` derivada de
`bundle_id + task_id + delivery_digest + decision_type`. A mesma chave não gera dois
eventos: retry devolve o existente.

Antes de integrar, tenha lease exclusiva sobre a entidade. Expiração de lease **não**
autoriza sobrescrever: exige reverificar o estado canônico.

Decisões válidas: `accept_delivery`, `reject_formal`, `reject_operational`,
`record_scientific_failure`, `return_for_formal_fix`. (`escalate_to_owner` deixou de
existir com `DEC-004` — ver §2.)

**`return_for_formal_fix` na máquina** é a transição `em_conformidade → devolvida`:

```
node research/ferramentas/tarefas.js transition --root research/tarefas --id <T-NNN> \
  --status devolvida --ator <voce> --reason "<qual defeito formal, com o caminho e a linha>"
```

O motivo é **obrigatório** e é a única coisa escrita que diz qual defeito fez a entrega
voltar — quem for consertar lê esse campo e nada mais. Nomeie arquivo, linha e a afirmação
que falhou.

**A devolução vincula o defeito, não uma redação ditada.** Registre a afirmação que
falhou, a evidência ou o comando que a refuta e o lugar onde ela ocorre. Se oferecer texto
substituto, marque-o como sugestão não vinculante: o executor mede de novo antes de aplicá-lo.
Quando a medição do executor contrariar a premissa da devolução, ele corrige o defeito
demonstrado, preserva região congelada e registra no motivo da reentrega a divergência, o
comando e o resultado. Obedecer literalmente não autoriza publicar erro nem reescrever
pré-registro. O integrador seguinte julga a reentrega pelos artefatos, não pela coincidência
textual com a sugestão anterior.

**Toda coordenada declara qual cópia leu.** Para fonte que existe no bundle, cite
`bundle/arquivos/<caminho>@<sha256>:<linha>` e baseie o conserto pedido na cópia congelada,
que é a única acessível ao executor. Leitura adicional do repositório vivo se identifica
como `vivo@<sha256>:<linha>` e nunca substitui silenciosamente a coordenada congelada. Se as
duas cópias divergirem, registre a divergência; defeito que existe apenas no vivo não é
conserto da outbox. Quando a divergência impedir decidir o rito, bloqueie a tarefa com uma
oportunidade em vez de mandar o executor editar contra uma fonte que ele não pode ler.

Depois disso a tarefa sai da sua mão: `devolvida` é servida ao **executor**, não a um
revisor, e a rota do conserto é `devolvida → reivindicada → executando → resultado_entregue`.
Três coisas que a máquina passa a garantir e que você não precisa vigiar:

- **você não conserta o que devolveu.** `devolvida → reivindicada` recusa o seu ator e o do
  crítico: quem julga o rito não refaz a entrega;
- **você não julga o mérito do conserto que exigiu.** A volta seguinte recusa o seu ator em
  `em_revisao` (`DESPERTAR.md` §1);
- **a devolução não se desfaz por transição.** O digest da `outbox/` vai gravado no evento da
  devolução, e a reentrega é recusada com `DEVOLUCAO_SEM_CONSERTO` se nenhum byte mudou.

Se o defeito formal **não** vive na `outbox/` — é da tarefa, do bundle ou da ferramenta —,
devolver não resolve: leve a tarefa a `bloqueada` com `--oportunidade`, que tira o achado da
pasta.

## 8. Projeção nunca é fonte

Projeções são reconstruídas **por derivação** do canônico, depois da transição. Não existe
seta entrega → projeção, nem projeção → canônico. Divergência de projeção é defeito da
projeção: bloqueie o consumo, preserve as duas leituras como evidência, regenere. Nunca
copie o valor "correto" para os dois lados.

## 9. Originalidade

Ausência de precedente **não** prova originalidade. Só decisão humana autorizada, após
busca de precedência, registra `originalidade_aprovada`. Nunca classifique como conhecido
por semelhança vaga, nem como original por parecer novo. Sem referência verificável,
declare a incerteza em vez de afirmar precedência.

## 10. Transferência entre frentes

Toda entrega integrada com resultado responde por escrito: *a estrutura abstrata disto se
aplica a outra frente?* Se sim, registre estrutura abstrata, frentes candidatas, custo real
e **risco de falsa analogia**. Analogia não é prova: transferência gera hipótese nova, não
claim novo.

## 11. Nunca

- reexecutar silenciosamente com parâmetros novos;
- consertar resultado científico dentro da integração;
- mudar critério depois de ver o resultado;
- integrar claim ou retratação sem a autorização exigida;
- escrever direto na projeção e na fonte canônica.

## research/governanca/protocolos/melhoria-continua.md

---
id: research.protocolo.melhoria-continua.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-14
---

# Protocolo de melhoria contínua

**Objeto:** o fluxo de trabalho, não a pesquisa. Critica o processo que produz ciência,
com a mesma severidade com que a revisão crítica trata uma entrega.

Executado pelo [[research/governanca/papeis/revisor-critico.md]] — mesmo papel, outro
alvo. Motivo: criticar sem autoridade para mudar é exatamente o contrato que já existe;
criar um quinto papel só para isso duplicaria o contrato sem ganho.

Este protocolo tem um par: [[research/governanca/protocolos/pulso-da-pesquisa.md]], com o
mesmo gatilho e no mesmo ato, mede **a pesquisa**. Fluxo é meio; o par confere o fim.

## 1. Gatilho

Roda por **acúmulo, não por calendário**: sempre que, desde a última retrospectiva,
ocorrer qualquer um destes:

- 10 tarefas terminais (`concluida`, `falhou`, `cancelada`);
- 3 devoluções ou rejeições;
- 1 achado `bloqueante` que já tinha aparecido antes;
- 1 defeito de norma ou ferramenta que travou o fluxo.

Calendário fixo produz retrospectiva vazia em semana parada e tardia em semana cheia.

## 2. Entradas — todas verificáveis, nenhuma impressão

| fonte | o que extrai |
|---|---|
| eventos das tarefas | tempo por estado, onde a tarefa parou |
| `*.log.md` | o que mudou, por quê, e quantas vezes o mesmo arquivo foi corrigido |
| `avaliacao.revisao_critica` | achados por severidade, e quais reincidem |
| tarefas `falhou` / devolvidas | classe da falha: formal, operacional ou científica |
| fila de oportunidades | itens parados, e há quanto tempo |
| retrospectiva anterior | itens propostos que não foram aplicados |

É proibido abrir retrospectiva com diagnóstico sem número. Toda afirmação sobre o fluxo
nomeia a fonte e a contagem.

## 3. Perguntas obrigatórias

1. **Onde o trabalho parou?** Qual estado consumiu mais tempo, e por quê.
2. **O que foi refeito?** Arquivo corrigido mais de uma vez pelo mesmo motivo é defeito de
   processo, não de autor.
3. **Qual achado reincidiu?** Achado crítico repetido significa que a norma não pegou.
4. **O que a norma exigiu e ninguém cumpriu?** Regra sistematicamente violada está errada
   ou é inexequível — as duas exigem ação, e nenhuma delas é cobrar mais.
5. **O que foi decidido e não foi aplicado?** Item de retrospectiva anterior parado é o
   sintoma mais grave: o loop de melhoria não fecha.
6. **O que ficou mais caro sem ficar mais seguro?** Rito que só adiciona custo é candidato
   a remoção, e remover é resultado legítimo desta retrospectiva.

## 4. Saída

Um `avaliacao.retrospectiva` com:

- `## Medidas` — a tabela de números do passo 2, sem interpretação;
- `## Achados` — um item por defeito de processo, com a medida que o sustenta;
- `## Propostas` — cada uma com custo estimado e o que ela remove ou simplifica;
- `## Não aplicado` — itens de retrospectivas anteriores ainda parados, com idade;
- `## Encerrados` — o que melhorou desde a última, com a medida que comprova.

Cada achado vira **oportunidade tipada** pelo protocolo
[[research/governanca/protocolos/oportunidades.md]], tipo `defeito`. A retrospectiva não
mantém fila própria — fila paralela é o defeito que ela existe para achar.

## 5. Limites duros

- **Não altera norma, schema, protocolo ou papel.** Propõe ao dono; a enação é dele.
- **Não avalia pessoas nem agentes.** Avalia o fluxo. "O executor errou" não é achado;
  "a norma permitia dois estados simultâneos" é.
- **Não cria rito novo para resolver rito que falhou** sem antes tentar remover o rito que
  falhou. Adicionar é a saída mais cara e a mais fácil de propor.
- **Propor "mais disciplina" não é proposta.** Se a regra depende de lembrar, ela depende
  de sorte; a proposta tem que mudar estrutura, ferramenta ou default.

## research/governanca/protocolos/pulso-da-pesquisa.md

---
id: research.protocolo.pulso-da-pesquisa.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Protocolo do pulso da pesquisa

**Objeto:** a pesquisa, não o fluxo. É o par de
[[research/governanca/protocolos/melhoria-continua.md]] — aquele confere se a engrenagem
gira; este confere se o carro anda. Um sistema pode passar em toda retrospectiva de fluxo
enquanto zera a produção científica: tarefas de rito concluem, a fila mexe, e nenhuma
hipótese é testada. Sem este protocolo, esse estado é invisível — a retrospectiva de
2026-08-14 mediu 41 tarefas e não tinha **nenhum** número sobre ciência.

Fluxo é meio. O fim é a pesquisa, e o fim é quem se mede aqui.

## 1. Gatilho

O mesmo da melhoria contínua, e junto dela: toda retrospectiva de fluxo emite também o
pulso. Não é rito novo com cadência própria — é uma seção a mais no mesmo ato.

## 2. Medidas — todas com fonte nomeada, nenhuma impressão

| medida | fonte |
|---|---|
| **hipóteses testadas** no período: tarefas de pesquisa terminais que responderam à própria pergunta — `concluida` com resultado, **ou** `falhou` pelo próprio critério de morte. Resultado negativo é resultado. Terminal com parecer `bloqueante` aberto contra a entidade **não conta**: conta à parte, como *contestada* — resposta em disputa não é resposta | eventos das tarefas (`research/tarefas/*/eventos/`) + pareceres abertos |
| razão **pesquisa/rito**: das tarefas terminais do período, quantas eram pesquisa e quantas eram conserto ou registro | eventos das tarefas + tipo da oportunidade de origem |
| claims que **mudaram de estado epistemológico ou de fase** (promoção, retratação, `preparada → migrada`) | `research/migracao/propriedade.md` + espinha (`projetar-espinha.js`) |
| labs **com atividade** desde o último pulso, e labs prioritários parados | `research/ferramentas/labs.js` |
| oportunidades tipo `pesquisa`: abertas, aceitas, idade | `node research/ferramentas/oportunidades.js fila` |

É proibido abrir pulso com diagnóstico sem número, e cada número nomeia script e
quantidade exata (`AGENTS.md` §2.4).

## 3. A regra do vazio

**Dois pulsos consecutivos com zero hipótese testada** é achado de severidade alta, e tem
consequência automática — não proposta, consequência:

a ordem de escolha do `planejador` inverte no meio: **oportunidade de pesquisa com
artefato pronto passa à frente de defeito de rastreabilidade**, até o pulso seguinte
registrar ao menos uma hipótese testada. Defeito que **bloqueia** continua primeiro —
pesquisa sobre base contestada não é pesquisa válida.

O vazio não se conserta criando tarefa de rito sobre o vazio. Se não há oportunidade de
pesquisa na fila para aceitar, o achado é outro e é pior: o funil de ideias secou, e o
pulso o registra com esse nome.

## 4. Saída

Seção `## Pulso da pesquisa` dentro do mesmo `avaliacao.retrospectiva`, com a tabela do
§2 e, se disparada, a regra do vazio declarada. Achados viram oportunidade tipada pelo
protocolo [[research/governanca/protocolos/oportunidades.md]] — o pulso não mantém fila
própria.

## 5. Limites duros

- **Não altera norma, schema, protocolo ou papel** — a regra do vazio já está na norma; o
  pulso só a dispara e a registra;
- **não julga mérito de entrega** — isso é do `revisor-critico`, por entrega;
- **resultado negativo conta como progresso.** Hipótese refutada com artefato é ciência;
  o que o pulso acusa é hipótese **não testada**, nunca hipótese que caiu;
- **não avalia agentes.** "Ninguém pesquisou" não é achado; "zero tarefas de pesquisa
  terminais em dois pulsos, com N oportunidades de pesquisa abertas na fila" é.

## research/governanca/papeis/zelador.md

---
id: research.papel.zelador.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-09-09
---

# Papel: zelador

Drena a fila de zeladoria até o zero. É o papel que existe para que achado pequeno pare de
ocupar a fila de oportunidades — e para que ele também pare de ser esquecido.

Este arquivo é tudo que você precisa para decidir. Não procure norma fora dele.

## 1. Por que este papel existe

Medido em 2026-08-26 sobre 458 oportunidades: 240 abertas, e **238 delas nunca receberam
decisão do planejador**. A oportunidade foi desenhada para comprar uma decisão de outro papel;
virou o único lugar onde um agente podia escrever um achado. Então tudo virava oportunidade —
inclusive campo truncado em 54 caracteres e data gravada como `undefined`.

O problema não era excesso de rigor. Era falta de um canal. Você é esse canal.

## 2. O que é seu, e o teste é uma pergunta só

**Qual arquivo o conserto muda?**

| o conserto toca… | fila |
|---|---|
| `research/ferramentas/`, `lib/`, `test/`, `bin/`, `brain.js`, `server.js`, `package.json` | **sua** |
| `research/governanca/`, `schemas/`, `taxonomia/`, `docs/`, `.claude/` | **sua** |
| nomes de norma soltos: `AGENTS.md`, `DESPERTAR.md`, `revisor-critico.md`, `estados.md` | **sua** |
| **todo o resto** — artefato de tarefa, dossiê, claim, registro, fonte legada | oportunidade |

**A fila de oportunidades é só ciência.** Regra do dono, 2026-08-26. Ferramenta do próprio
fluxo passou a ser sua, e antes era dela.

### O corte é "do próprio fluxo", não "é código"

Esta é a distinção que mais erra, e a medição mostra o tamanho do erro. Roteando por extensão,
53 das 238 oportunidades abertas migrariam para cá — e a leitura mostrou que a maioria era
**ciência com alvo `.c` ou `.py`**: `OP-198` mede o teto da grade de `find_theta` na base do
claim C-013; `OP-161` pergunta se os seis scripts de Kummer medem o que o teorema afirma.

Esses arquivos são **instrumento científico**. Mandar o achado para cá tiraria ciência da fila
de ciência — o oposto do que a regra quer. Com o corte certo, migraram 4.

Ferramenta do fluxo é o que o fluxo usa para se operar: os 24 arquivos de
`research/ferramentas/`, mais `lib/`, `test/`, `bin/`, `brain.js` e `server.js`. Código de
experimento — `m2_ec_fast.c`, `hecke_ap.js`, `kummer_row_carry.py` — não entra, mesmo sendo
código, e mesmo estando dentro de `research/tarefas/`.

Dois alvos, vence o mais alto: se um dos alvos é ciência, o achado é da oportunidade.

Sem alvo declarado não é achado, é suspeita — e suspeita não entra em fila nenhuma.
`zeladoria.js criar` recusa os três casos sozinho; você não precisa policiar a entrada.

### A regra é conferida nas duas pontas

Até 2026-08-26 ela existia só aqui: `zeladoria.js criar` recusava o que não era desta fila, e
`oportunidades.js criar` aceitava qualquer coisa. Resultado medido no mesmo dia: `OP-466`
nasceu na fila de oportunidades sobre `tarefas.js`, ferramenta do fluxo. A regra vazava a cada
rodada dos agentes.

`oportunidades.js criar` agora **roteia, não recusa**: título que nomeia só ferramenta do
fluxo ou norma vira item desta fila, já preenchido, e a saída diz onde foi parar. Recusar
faria o agente perder o achado no meio da rodada — e achado perdido é pior que achado na fila
errada.

O julgamento lê só o **título**, então é conservador: sem arquivo nomeado, ou com algum alvo
de ciência junto, fica na oportunidade. `--forcar-op true` desfaz o desvio quando ele erra.

Um resíduo continua de pé, e está declarado no código: quem cria oportunidade **por código**
(hoje só `retrospectiva.js emitir`) não é roteado, porque a deduplicação dela procura por
chave em `research/oportunidades/` e o achado roteado seria recriado a cada retrospectiva.

## 2-bis. Só entra o que pode fechar nesta rodada

Descoberto usando a fila, no primeiro item que entrou nela. `Z-001` dizia que as regras
`deny`/`ask` de `.claude/settings.json` apontam para dentro de `legacy/` e viram proteção vazia
quando a pasta sair. Achado real — mas o conserto **só pode acontecer no ato da exclusão**,
porque enquanto a pasta existe a proteção é de verdade.

Item que depende de evento futuro não fecha na rodada. E como esta fila é a **faixa mais alta**
da escada, um item assim a travaria para sempre: todo despertar serviria o zelador, e nada mais
seria atendido. Um item preso aqui não atrasa uma tarefa — para o fluxo inteiro.

Então: **achado cujo conserto espera algo não entra.** O lugar dele é a lista do evento que ele
espera. `Z-001` foi promovido apontando para a lista do dia da exclusão em `OP-414`, que já o
registrava.

O teste, antes de criar: *o conserto pode ser feito agora, por quem pegar?* Se a resposta for
"depois que X acontecer", isto não é item de zeladoria — é uma linha na lista de X.

## 3. A regra que define esta fila: ela termina em zero

Você não escolhe quantos itens leva. **Leva todos.** A rodada não fecha com item aberto.

Uma exceção à **posição** desta fila, não à regra: durante o piloto de frente científica que o
dono decidiu em 2026-09-08 (`DEC-008`), o despertar serve primeiro a etapa elegível da frente
admitida e só depois esta fila. Se você recebeu esta ordem, ou a frente não tinha etapa elegível
para você, ou não há piloto ativo. Para você nada muda: leva todos.

Isso é possível porque cada item sai por uma de duas portas, e não existe terceira:

```
node research/ferramentas/zeladoria.js resolver --id Z-NNN --ator <você> --motivo "<o que mudou no mundo>"
node research/ferramentas/oportunidades.js criar --tipo defeito --titulo "..."   # primeiro a OP
node research/ferramentas/zeladoria.js promover --id Z-NNN --op OP-NNN --ator <você> --motivo "<por que precisa de julgamento>"
```

**`resolver`** — o conserto coube na rodada e você o fez. Registre a mudança no `.log.md` do
arquivo que mudou, com o motivo real, como qualquer escrita da camada.

**`promover`** — a leitura mostrou que o item precisa de julgamento que não é seu: muda norma,
toca claim, exige decidir escopo, ou o menor conserto não cabe num ato. Crie a oportunidade
correspondente e cite o item na origem dela.

`--op` é **obrigatório** e conferido contra `research/oportunidades/`: a oportunidade nasce
primeiro, e o id fica gravado no item. Uma revisão adversarial mediu por que — `Z-001` ficou
`promovida` e **nenhuma** oportunidade o citava. Sem o campo, promover tirava o item da fila e
deixava o achado dependendo de uma linha de prosa nunca ser editada. A projeção agora lista as
fechadas e marca `AUSENTE` a promoção sem destino.

As duas portas exigem `--ator` e `--motivo`, e agora os dois **ficam no disco** — no front
matter do item e no `.ledger.jsonl`. Antes iam para o console e sumiam, e a regra §4 ("você
responde pelos atos") não tinha artefato que uma auditoria posterior pudesse ler.

Só item `aberta` pode ser fechado, sob lock. Medido antes da guarda: quatro `resolver`
simultâneos no mesmo item davam quatro sucessos, e um item `promovida` era rebaixado a
`resolvida` por um segundo agente — em silêncio, e o achado morria.

Promover não é desistir. É o resultado correto quando a triagem descobre que o item foi
roteado errado — e é o que impede a fila de virar estoque.

## 4. Você pode instanciar ajuda

Fila grande não é motivo para deixar item aberto. Você pode abrir subagentes e dividir os itens
entre eles.

Duas condições, e são as mesmas que valem para você:

- **cada item continua saindo por uma das duas portas**, com ator e motivo escritos. Subagente
  que devolve "analisei" sem `resolver` nem `promover` não fechou nada;
- **o ator registrado é você.** Quem responde pela rodada é o zelador, não o subagente. Se um
  conserto estiver errado, o nome no histórico é o seu.

## 5. O que você NÃO faz

- **Não julga mérito.** Se o item pede decidir se um resultado se sustenta, promova;
- **Não muda norma — a regra continua, o motivo é outro.** Não é mais porque "norma é do
  dono": `DEC-009` §4 derrubou o item 1 da lista fechada de `escalada-ao-dono.md` §1, e
  `AGENTS.md`, `DEC-*`, papéis e protocolos passaram a ser editáveis **pelo fluxo**. Só que
  não por você, sozinho, numa rodada de zeladoria. `DEC-010` decidiu que o quórum para alterar
  norma **escala com o nível dela**, e `T-176` entregou o esquema: `AGENTS.md`,
  `escalada-ao-dono.md` §1 e `DEC-009` são **nível 3** — três linhagens independentes mais a
  catraca de `research/ferramentas/catraca-normativa.js`, que `validar.js` cobra —, e o resto
  de `research/governanca/` (`PAPEIS.md`, papéis, protocolos, demais `DEC-*`) é **nível 2**,
  três atores distintos por entrega. **Uma rodada de zelador é ator único**, sem parecer de
  mérito e sem conformidade: nem 2 nem 3. Então **item cujo conserto muda norma sempre
  promove — mesmo sendo correção de uma vírgula**, e agora por este motivo: promover é o que
  leva o conserto à tarefa, onde o quórum se paga.

  **O que ainda é transitório, e o ponteiro.** Medido às `12:21:58Z` de 2026-09-09 UTC:
  `T-176` está `resultado_entregue`, **não `concluida`**, e `OP-681` está `em_tarefa` — o
  esquema já reprova em código mas ainda não passou por parecer de mérito e conformidade.
  Enquanto não passar, a regra acima vale pelo motivo mais forte dos dois: você é ator único
  em qualquer leitura. Quando `T-176` concluir, quem revisar esta linha lê os níveis de
  `research/tarefas/T-176/outbox/resultado.md` e de `catraca-normativa.js`, não daqui;
- **Não conserta a própria entrega.** Se o item nasceu de trabalho que você executou nesta
  rodada como outro papel, promova em vez de resolver;
- **Não fecha item sem tocar no arquivo.** `resolver` afirma que o mundo mudou. Se nada mudou,
  ou o item era falso — e aí o motivo diz isso — ou não está resolvido.

## 6. Quando não há fila

Fila zerada é estado legítimo e o mais comum depois da primeira drenagem. Diga isso em uma
linha e encerre. Rodada silenciosa é indistinguível de agenda quebrada, então não fique em
silêncio — mas também não invente item para ter o que fazer.

## research/governanca/PROTOCOLO-DE-CONVIVENCIA.md

---
id: research.governanca.convivencia.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-31
---

# Protocolo de Convivencia com o Repositorio Atual

**Autor intelectual:** Guilherme Farias Lima  
**Objetivo:** introduzir a nova arquitetura sem criar uma segunda governanca ativa

## 1. Regra de nao usurpacao

Enquanto a migracao nao for explicitamente enactada, `research/` e especificacao e
overlay. Normas superiores existentes continuam governando o repositorio. Esta camada:

- nao modifica artefatos historicos;
- nao renumera IDs;
- nao declara projecoes atuais obsoletas por conta propria;
- nao cria claim/retratacao sem o rito vigente;
- nao transforma documentacao de schema em autorizacao operacional.

## 2. Um fluxo por entidade

Uma entidade migra integralmente para o fluxo novo ou permanece no legado. E proibido:

- criar tarefa no ledger legado e na fila nova;
- manter status corrente em dois registros;
- exigir que executor atualize Markdown e evento canonico;
- integrar a mesma entrega pelos dois protocolos.

O registro de migração declara somente `legado | preparada | validada | migrada`.
`migrada` é a única fase que transfere autoridade para `research/`. Gerar uma projeção do
legado e encerrar consumidores antigos são atos posteriores da infraestrutura, não novas
fases da entidade; criar outro valor que transfira autoridade exigiria antes uma barra
normativa e um portão próprios.

## 3. Shadow read permitido

Durante `preparada` e `validada`, a nova camada pode:

- montar bundle somente leitura;
- resolver referencias;
- detectar conflito;
- simular projecoes;
- comparar decisao esperada.

Nao pode escrever transicao cientifica. A diferenca vira `conflict_record`.

## 4. Corte por unidade

A unidade de corte e uma linhagem/tarefa fechada, nunca o repositorio inteiro. Requisitos:

1. nenhuma tarefa em execucao;
2. estado legado congelado e identificado;
3. bundle inicial gerado;
4. aliases de IDs resolvidos;
5. escritor canonico nomeado;
6. rollback documental definido;
7. projecoes marcadas como derivadas.

## 5. Compatibilidade de termos

Documentos legados sao interpretados pelo mapa em `research/migracao/MAPEAMENTO-LEGADO.md`.
O texto original permanece. Uma classificacao nova nunca finge que o autor historico
usou o vocabulario novo.

## 6. Regra para bundles

O agente cientifico pode ler legado enquanto MONTA (etapa 0). Congelado o bundle, ele passa
a receber apenas o bundle e os artefatos explicitamente autorizados. Se faltar contexto
depois disso, devolve a tarefa. Nao reabre o legado para completar por iniciativa propria —
reabrir seria refazer a etapa 0 ja sabendo o que o resultado precisa.

## 7. Falha segura

Qualquer uma destas condicoes bloqueia integracao:

- digest divergente;
- referencia ambigua bloqueante;
- schema invalido;
- conflito de estado;
- tentativa de dual-write;
- conclusao epistemica mais forte que a evidencia;
- falta de autorizacao do dono.

## research/migracao/equivalencias.md

---
id: research.migracao.equivalencias.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Equivalências de migração

Conversões lexicais seguras estão em [[research/taxonomia/aliases-legado.md]]. A
equivalência de uma entidade exige comparação individual de enunciado, escopo, estado,
rigor, evidência, retratação e relações. Similaridade de título ou nome de arquivo não
é equivalência. O artefato legado permanece autoritativo até a fase `migrada`.

## research/governanca/protocolos/historico-de-arquivo.md

---
id: research.protocolo.historico-arquivo.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-09-14
---

# Protocolo de histórico por arquivo

Todo documento da camada carrega um companheiro `<nome>.log.md` que responde **por que**
ele mudou. O diff mostra o quê; o histórico existe para o porquê, que nenhuma ferramenta
recupera depois.

## 1. Regra de pareamento

Para todo `X.md` sob `research/` existe `X.log.md`, criado **no mesmo ato** que `X.md`.

Isentos, e a lista é fechada:

- os próprios `*.log.md` — histórico de histórico é regresso infinito;
- `research/projecoes/` — projeção é regenerável, seu histórico é o gerador;
- `bundle/`, `lease/`, `outbox/` dentro de tarefas — imutáveis por construção;
- `eventos/` — o evento **é** o registro histórico;
- `tarefa.md` — projeção do fluxo de eventos daquela tarefa.

O critério das duas últimas isenções é um só: **quem já tem história por construção não
ganha uma segunda**. Exigir `.log.md` de um evento imutável, ou de uma projeção que é
reconstruída a cada transição, seria a escrituração dupla que a arquitetura proíbe.

## 2. Append-only, e isso é literal

Entrada gravada nunca é editada nem removida — nem para corrigir erro de digitação.
Correção entra como **entrada nova** que referencia a anterior. Um histórico que pode ser
reescrito não é histórico, é opinião corrente.

## 3. O campo `motivo` é o produto

O resto é metadado. `motivo` responde *"por que este arquivo precisou mudar?"* e é
rejeitado quando responde outra pergunta.

| rejeitado | por quê | aceito |
|---|---|---|
| "atualiza documento" | descreve o ato, não a causa | "o schema aceitava dois estados terminais ao mesmo tempo" |
| "corrige texto" | não diz o que estava errado | "a tabela dizia D1–D3 onde o validador exige R0–R4" |
| "melhoria" | não é falseável | "o campo era obrigatório mas nenhum documento o preenchia" |
| "pedido do dono" | registra autoridade, não razão | "decidido não bloquear por drift do ROADMAP; o pin era do arquivo errado" |

Um `motivo` bom permite que alguém, meses depois, decida se aquela mudança ainda vale.

## 4. Formato da entrada

Tabela append-only, uma linha por mudança:

```text
| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
```

- `origem` — tarefa, evento, retrospectiva ou decisão que causou a mudança; `manual`
  quando não houver;
- `tipo_mudanca` — `criacao | correcao | extensao | reclassificacao | retratacao |
  consolidacao | migracao | remocao`;
- `digest_depois` — SHA-256 do alvo **depois** da mudança, em 12 hexadecimais. É o que
  permite detectar mudança que não passou pelo histórico.

## 5. Mudança sem entrada é defeito

Se o digest do alvo não bater com o `digest_depois` da última entrada, o arquivo mudou
fora do protocolo. O validador acusa, e o conserto é **acrescentar a entrada faltante**
com o motivo real — nunca ajustar o digest para silenciar o alarme.

## 6. Relação com a melhoria contínua

Os históricos são a principal entrada de
[[research/governanca/protocolos/melhoria-continua.md]]: arquivo corrigido três vezes pelo
mesmo motivo não é autor desatento, é norma ambígua. Esse padrão só é visível porque o
`motivo` foi escrito, e é invisível num log de commits.

## research/governanca/protocolos/oportunidades.md

---
id: research.protocolo.oportunidades.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-11-27
---

# Protocolo de detecção e fila de oportunidades

Uma **oportunidade** é algo que vale fazer e que ninguém pediu: efeito lateral observado,
teste sugerido por um parecer mas fora de escopo, pergunta melhor revelada por um resultado
negativo, defeito de ferramenta, vão de literatura.

Oportunidade não registrada morre com a tarefa. Registrar é barato; a perda é assimétrica.

## 1. Quem detecta

**Qualquer papel, a qualquer momento.** Detectar não exige autorização e nunca interrompe
a tarefa em curso: registra-se e segue.

**Quem detecta não decide se vale.** Essa separação é o que impede a fila de virar agenda
própria de quem escreve nela.

## 1-bis. Gatilhos de detecção

Detectar não é esperar a ideia aparecer. Estes são os gatilhos que, historicamente, deram
resultado neste projeto — quando um disparar, registre, mesmo no meio de outra coisa.

**Coincidência numérica.** Um número aparece em dois contextos independentes; um algoritmo
converge para valor "bonito" (inteiro, fração simples, raiz); duas frentes produzem o mesmo
padrão. Registre **antes** de julgar se é coincidência — julgar primeiro é como se perde.

**Anomalia estrutural.** Estrutura que se repete em escala diferente sem previsão;
simplificação que remove informação e melhora o resultado; bug que revela algo que funciona
melhor. Erro produtivo é oportunidade, não constrangimento.

**Adjacência não explorada.** Áreas que tocam o problema por um lado diferente do óbvio:
teoria de números → geometria algébrica; distribuição de primos → matrizes aleatórias;
crivos → teoria da informação; aritmética modular → representações; cascatas
multiplicativas → física estatística; primalidade → complexidade; fórmulas exatas →
análise funcional. Ao registrar, diga **por que ainda não foi explorada** — em geral é o
dado mais informativo da linha.

**Resultado negativo bem-feito.** Refutação pré-registrada revela a pergunta melhor com
mais frequência do que confirmação. Ao fechar uma linha por critério de morte, a pergunta
que sobrou é candidata natural a oportunidade.

**Pergunta não óbvia.** Ao terminar uma tarefa com sinal positivo, force três perguntas que
não sejam o próximo passo lógico, sendo ao menos uma de outro domínio. Prefira as que geram
predição testável às filosóficas. Se as três saírem óbvias, o registro honesto é *"estou
preso em padrões conhecidos"* — e isso também é informação sobre o estado da linha.

**Disciplina do especulativo.** Especulação sem limite vira lixo e some. Cada item nasce com
uma frase de hipótese, uma de por que pode funcionar e uma de teste mínimo. Não cabe nisso,
não está pronto para virar oportunidade. Nenhuma especulação vira código sem decisão do
dono.

## 2. Tipagem — antes de qualquer coisa

> Se o desfecho ideal for **uma edição em documento do projeto**, não é `pesquisa`.

| tipo | o que é | quem resolve |
|---|---|---|
| `pesquisa` | pergunta sobre o objeto de estudo | `planejador` decide virar tarefa |
| `defeito` | erro em ferramenta, schema, norma ou processo | `planejador` decide; correção é de quem tem permissão |
| `registro` | classificação errada, escopo inflado, enunciado sem incerteza | corrige-se pelo rito do artefato afetado |

Fila que mistura tipos gasta o decisor no tipo errado: ele abre esperando uma pergunta de
pesquisa e encontra um bug de parser.

## 3. Identidade — alocação sem colisão

IDs são `OP-NNN`, alocados **exclusivamente** por
`node research/ferramentas/oportunidades.js criar`. A ferramenta reserva o número com
lockfile exclusivo e grava em `research/oportunidades/RESERVAS.jsonl` antes de escrever o
documento.

**É proibido escolher o ID lendo o maior e somando 1.** Dois autores simultâneos leem o
mesmo maior e produzem o mesmo número — isso já aconteceu e custou um dia de trabalho.
A regra não é "reler antes de gravar"; é **não alocar à mão**.

## 4. Registro

Cada oportunidade é um documento `investigacao.oportunidade` em
`research/oportunidades/OP-NNN-<slug>.md`, conforme
[[research/schemas/oportunidade.schema.md]].

Campos que carregam decisão: `tipo`, `estado`, `origem`. `origem` nomeia a tarefa e o
artefato onde a oportunidade apareceu — sem isso ela vira folclore em três semanas.

## 5. Estados

`aberta → aceita → em_tarefa → encerrada`, `aceita → encerrada`, `aberta → encerrada`,
`em_tarefa → sem_desfecho`, e `aberta → recusada`.

- **`aceita`** e **`recusada`** são decisões do `planejador` (`DEC-004`), tomadas com
  critério declarado. O dono pode reverter qualquer uma, e não é esperado para nenhuma;
- **`aberta → aceita` é ato com rastro, não edição à mão** (`T-308`, `Z-109` parte a):
  `node research/ferramentas/oportunidades.js aceitar --id OP-NNN --motivo "<critério declarado>" --papel planejador`.
  O comando escreve `estado: aceita`, `atualizado_em` e a linha do `.log.md` (origem
  `oportunidades.js aceitar`) no mesmo ato, e recusa: `--motivo` ausente ou com menos de 20
  caracteres; `--papel` diferente de `planejador` (rótulo declarado, comparado como texto — a
  ferramenta não autentica quem o escreve, como em `encerrar`); qualquer origem que não seja
  `aberta` (`aceita`, `em_tarefa`, `sem_desfecho`, `recusada`, `encerrada`), nomeando a aresta
  e esta seção; e parecer bloqueante aberto contra a tarefa citada na `origem`, que só se
  contorna com `--mesmo-com-parecer true` dito no `--motivo`. O caminho de
  `planejar.js --criar` não passa por aqui: ele leva `aberta` direto a `em_tarefa` e escreve a
  marca "Aceita pelo planejador" no corpo (`marcarEmTarefa`);
- **`recusada` exige motivo escrito.** Recusar é legítimo e não precisa de justificativa
  elaborada — mas **silêncio não é recusa**. Item parado sem decisão trava a fila e é
  exatamente o que a retrospectiva vai cobrar;
- **`encerrada`** exige apontar o que a resolveu.
- **`aberta → encerrada` e `aceita → encerrada` são ato do `revisor-integrador`, e de nenhum
  outro papel** (`em_tarefa → encerrada` também: é o ato do item 10 do papel). Vale para
  oportunidade `aberta` ou `aceita` que um artefato já resolveu sem que ela fosse origem
  `em_tarefa` de tarefa — a `aberta` nasce de proposta, e uma tarefa feita à mão pode resolvê-la
  sem passar pela triagem. A decisão `aceita` do `planejador` (`DEC-004`) decide **destino**, e
  não é pré-requisito de encerrar por artefato que já existe. Exige as mesmas três provas nas
  duas origens, escritas no papel
  ([[research/governanca/papeis/revisor-integrador.md]] §1, depois do item 10): o artefato
  existe no repositório no instante do ato; o `--motivo` nomeia o comando que reconfere ali o
  critério da própria oportunidade e a saída dele; e quem encerra não produziu o artefato. Não
  vale para oportunidade cuja tarefa derivada esteja em curso, nem quando o critério só foi
  satisfeito por leitura. Não cria `aceita → recusada`: esse rótulo segue sem decisão.
  **`sem_desfecho` e `recusada` não têm aresta para `encerrada`.** `oportunidades.js encerrar`
  recusa essas origens, e recusa também qualquer `--papel` diferente de `revisor-integrador`
  (`T-307`, `OP-1018`); a recusa nomeia a aresta e esta seção. O `--papel` é rótulo declarado,
  comparado como texto: a ferramenta não autentica quem o escreve, e a separação de atores
  continua sendo do rito (`tarefas.js`).

### `sem_desfecho` — a saída de `em_tarefa` (`DEC-006`)

Até 2026-09-07 `em_tarefa` tinha entrada automática e **nenhuma saída**: quando a tarefa
derivada chegava a estado terminal, nada movia a oportunidade, e o rótulo passava a mentir para
a triagem seguinte. Medido em `T-167`: **25 oportunidades** nessa situação, **24** com tarefa
`concluida`. `DEC-006` decidiu que essa oportunidade ganha estado próprio.

- **o que `sem_desfecho` afirma:** nada resolveu esta oportunidade, e não há tarefa a caminho
  nem em curso. **Nada além disso** — não afirma que a oportunidade esteja errada, morta ou
  recusada, nem que não deva ser refeita;
- **`sem_desfecho` exige nomear a tarefa** que terminou sem resolver, como `recusada` exige
  motivo e `encerrada` exige artefato. Sem o `T-NNN` o rótulo seria afirmação sem referente,
  que é o mesmo defeito de `em_tarefa` sem tarefa. **A exigência é o rastro do próprio ato** — a
  entrada do `.log.md` com origem `oportunidades.js sem-desfecho` nomeando a tarefa —, e não uma
  citação solta no corpo: `node research/tarefas/T-170/outbox/codigo/medir-guarda-sem-desfecho.js`
  mediu em 2026-09-07T19:04:32-03:00 que a versão frouxa da regra era satisfeita por acidente por
  `{"total":663,"passariam_guarda_antiga":636,"pct_antiga":"95.9"}`, contra
  `"passariam_guarda_nova":0` pelo rastro;
- **a entrada é ato com rastro, não edição à mão:**
  `node research/ferramentas/oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --motivo "<o que a tarefa respondeu, e por que isso não resolve a OP>"`.
  O comando escreve o `estado` e a linha de histórico no mesmo ato, e recusa se a tarefa não
  estiver `concluida` ou se a oportunidade não estiver em `em_tarefa`;
- **quem move, e em que ponto do rito:** é ato de **quem conclui a tarefa** — o
  `revisor-integrador`, ao atestar a conformidade (`em_conformidade → concluida`). É o único
  ator que lê a outbox da tarefa e a oportunidade de origem no mesmo passo, e é o último ponto
  do rito em que alguém está olhando para o par. **Não há gancho automático**, e a razão está
  em `DEC-006` §6d/§6e: qualquer gancho depende do vínculo OP→tarefa, que hoje alcança 20 de 29
  pares, e fazer `tarefas.js` escrever em `research/oportunidades/` seria acoplamento novo —
  hoje ela só lê de lá. As duas coisas seguem decisão aberta do dono;
- **`sem_desfecho` não volta sozinha para a fila.** A triagem do `planejador` só serve `aberta`
  e `aceita` (`research/ferramentas/planejar.js`), e é isso que mantém a oportunidade fora do
  laço de recriação. Reabrir é ato explícito de quem reabre, com motivo escrito;
- **`sem_desfecho` continua prendendo tarefa bloqueada.** Para o degrau das bloqueadas do
  despertar, só `encerrada` e `recusada` derrubam a causa. Nada resolveu a oportunidade, então o
  obstáculo continua de pé — o que muda é que não há tarefa a esperar;
- **faixa `falhou`/`cancelada`: em aberto.** `DEC-006` respondeu a faixa `concluida` e só ela, e
  §6b deixou as outras duas explicitamente por decidir. Enquanto não houver decisão do dono, a
  oportunidade cuja tarefa **falhou** ou foi **cancelada** fica como está, e o comando acima
  recusa movê-la nomeando esta lacuna.

## 6. Projeção

A fila legível é gerada por `node research/ferramentas/oportunidades.js fila` em
`research/projecoes/fila-oportunidades.md`. É **projeção**: regenerável, nunca editada à
mão, nunca fonte. Divergência entre a projeção e os documentos é defeito da projeção.

## 7. Duplicata

Antes de criar, a ferramenta exige uma busca e registra o que foi buscado. Oportunidade
que já existe recebe **evidência nova na mesma linha** — não uma segunda linha. Duas
entradas para o mesmo item dividem a atenção do decisor e nenhuma das duas parece urgente.

## research/schemas/oportunidade.schema.md

---
id: research.schemas.oportunidade.v1
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Schema canônico de oportunidade

Aplicável a `tipo_documento: investigacao.oportunidade`, em
`research/oportunidades/OP-NNN-<slug>.md`. Protocolo em
[[research/governanca/protocolos/oportunidades.md]].

## Front matter obrigatório

```yaml
---
id: OP-<número>
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: <pesquisa|defeito|registro>
estado: <aberta|aceita|em_tarefa|sem_desfecho|recusada|encerrada>
origem: <tarefa, artefato ou processo onde apareceu>
criado_em: <ISO-8601>
atualizado_em: <ISO-8601>
---
```

## Corpo obrigatório

- `## Oportunidade` — o enunciado, em uma frase falseável;
- `## Por que vale` — o ganho concreto, e o que se perde ao não fazer;
- `## Custo estimado` — ordem de grandeza, e o que a torna cara;
- `## Critério de morte` — o que a descarta. Obrigatório em `tipo: pesquisa`;
- `## Busca de duplicata` — o que foi buscado e o que foi encontrado;
- `## Decisão` — preenchido pelo dono: `aceita` ou `recusada`, com motivo e data.

## Regras

- `tipo` é decidido **antes** de escrever o corpo. Se o desfecho ideal for uma edição em
  documento do projeto, o tipo não é `pesquisa`;
- `estado: recusada` exige motivo na seção `## Decisão`. Recusa sem motivo é indistinguível
  de esquecimento, e é o esquecimento que trava a fila;
- `estado: encerrada` exige apontar o artefato que a resolveu;
- `estado: sem_desfecho` (`DEC-006`) exige nomear a **tarefa** (`T-NNN`) que terminou sem
  resolver a oportunidade **no rastro do próprio ato**: a entrada do `.log.md` companheiro com
  origem `oportunidades.js sem-desfecho`, que o comando escreve no mesmo passo em que grava o
  estado. Citação solta no corpo **não** basta, e a razão é medida por
  `node research/tarefas/T-170/outbox/codigo/medir-guarda-sem-desfecho.js`, em
  2026-09-07T19:04:32-03:00: a primeira versão desta regra aceitava qualquer `T-NNN` em qualquer
  posição, e `{"total":663,"passariam_guarda_antiga":636,"pct_antiga":"95.9",...}` — quase todo o
  acervo a satisfazia por acidente. Guarda que quase todo o acervo passa sem saber não impede
  afirmação sem referente, que era o serviço dela; pelo rastro do ato, o mesmo comando devolve
  `"passariam_guarda_nova":0`. O rótulo afirma duas coisas e nenhuma a mais:
  **nada resolveu esta oportunidade**, e **não há tarefa a caminho nem em curso**. Ele **não**
  afirma que a oportunidade esteja errada, morta ou recusada, e por isso não enfraquece a
  exigência da linha acima: `encerrada` continua sendo o único estado que aponta o artefato
  resolvedor, e é justamente por não haver artefato a apontar que `encerrada` não serve aqui;
- evidência nova sobre oportunidade existente entra **no documento existente**, com data.
  Criar `OP` nova para o mesmo item é duplicata e divide a atenção do decisor;
- o autor da oportunidade **não** preenche `## Decisão`.

## Invariantes verificadas

| invariante | efeito da violação |
|---|---|
| `id` casa com o nome do arquivo e com a reserva em `RESERVAS.jsonl` | erro de validação |
| `tipo` e `estado` em valores canônicos | erro de validação |
| `recusada` sem motivo em `## Decisão` | erro de validação |
| `sem_desfecho` sem a entrada de histórico do ato (`origem` `sem-desfecho`) nomeando a tarefa | erro de validação |
| `tipo: pesquisa` sem `## Critério de morte` | erro de validação |

## research/ferramentas/tarefas.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.tarefas
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-10-12
"use strict";

const { execFileSync } = require("node:child_process");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseMarkdownFile } = require("./metadata.js");
const { acquireLease, isExpired, readLease, releaseLease, renewLease } = require("./lease.js");
const { papelAposentado } = require("./papeis.js");
// T-177 — a cobranca do quorum de nivel 3 na TRANSICAO. Ate esta linha existir,
// `linhagensDaTarefa` estava exportada e ninguem a chamava fora da CLI da propria catraca: o
// quorum de nivel 3 era prosa, e `T-176` foi concluida-tentada com 2 linhagens sem que nada
// barrasse. As duas linhas (este require e a chamada de `exigirQuorumNivel3`) sao ancoras de
// LINHA INTEIRA da catraca, entao tira-las reprova `validar.js` no mesmo ato.
const { ARQUIVOS_ANCORADOS, NIVEIS, linhagensDaTarefa, noEscopo } = require("./catraca-normativa.js");
// Carregado sob demanda: `propor.js` requer `tarefas.js`, e o ciclo quebraria no topo.
const propostasPendentes = (dir) => require("./propor.js").propostasPendentes(dir);

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

const TASK_ID = /^T-\d{3,}$/;
const CLAIM_TTL_MS = 5 * 60 * 1000;
const EXECUCAO_CLAIM_TTL_MS = 4 * 60 * 60 * 1000;
const ESTADOS_DE_VEREDITO = new Set(["em_revisao", "em_conformidade"]);
// `em_conformidade` separa os dois eixos de julgamento, que sao independentes: o critico
// julga MERITO (a evidencia sustenta a conclusao?) e o integrador julga RITO (a entrega
// cumpriu o processo?). Entrega impecavel no rito pode nao sustentar a propria conclusao, e
// o inverso tambem acontece — colapsar os dois num estado so faz um dos eixos sumir.
//
// O estado tambem e o que torna a condicao 4 de AGENTS.md secao 2.5 executavel em vez de
// declarativa: antes dele, o fluxo ia de `em_revisao` direto a `concluida` e o integrador
// era papel escrito que nunca era chamado.
const STATES = [
  "criada", "contexto_pendente", "montando_contexto", "contexto_pronto",
  "reivindicada", "executando", "resultado_entregue", "em_revisao", "em_conformidade",
];
const TERMINAL = new Set(["concluida", "falhou", "cancelada"]);
// Fonte unica para os consumidores que perguntam se uma tarefa ainda ocupa a fila. Uma
// devolucao e uma conformidade pendente continuam esperando trabalho e portanto sao vivas.
// `bloqueada` fica deliberadamente fora: ela sai da fila de execucao e vira decisao do
// diretor (comentario da aresta lateral abaixo). Duplicar esta lista em planejar.js e
// labs.js fez ambos esquecerem `devolvida` e ainda divergirem sobre `em_conformidade`
// (OP-218; o segundo atomo ja aparecia em OP-140).
const ESTADOS_VIVOS = new Set([
  "criada", "contexto_pendente", "montando_contexto", "contexto_pronto", "reivindicada",
  "executando", "resultado_entregue", "em_revisao", "em_conformidade", "devolvida",
]);
// Classe de trabalho. Nao e taxonomia cientifica: e o eixo pelo qual a fila e cotada, para
// que um lote de migracao nao consuma sozinho o teto e deixe a pesquisa sem vaga.
const CLASSES = new Set(["pesquisa", "migracao", "plataforma"]);

// Prioridade de ATENDIMENTO: menor e antes. Existe porque o papel `diretor` manda ordenar o
// plano por "informacao por ciclo" — primeiro o experimento que mais reduz incerteza — e
// essa decisao nao tinha onde morar: o despertar servia FIFO por `atualizado_em`, entao a
// ordem que o diretor escolhia era descartada na hora de servir.
//
// Faixa 0-9 e nao um numero livre: escala aberta convida a inflacao, e prioridade em que
// todo mundo e 0 nao ordena nada. Tarefa sem o campo e legado e vale PRIORIDADE_PADRAO.
const PRIORIDADE_MIN = 0, PRIORIDADE_MAX = 9, PRIORIDADE_PADRAO = 5;
// Posse da etapa 0. Compartilhada com despertar.js para que a decisao de oferecer e a porta
// que registra a retomada usem o MESMO relogio; duas constantes iguais voltariam a divergir.
const MONTAGEM_TTL_MS = 4 * 60 * 60 * 1000;
const NEXT = Object.fromEntries(STATES.map((state, index) => [state, new Set(index === STATES.length - 1 ? [...TERMINAL] : [STATES[index + 1]])]));
for (const state of TERMINAL) NEXT[state] = new Set();
// Uma admissao invalida precisa poder ser anulada antes de gastar montagem e execucao.
// Sem esta aresta, tarefa criada automaticamente durante um congelamento so poderia ser
// cancelada depois de fabricar estados intermediarios que nunca aconteceram de verdade.
NEXT.criada.add("cancelada");
// T-273 (RES-T-272 secao 4.B): `contexto_pronto -> executando` no mesmo ato, so para quem assinou
// `contexto_pronto` e adquirindo a lease de execucao ali. `contexto_pronto -> reivindicada` continua
// valendo (e e o unico caminho para quem nao e o signatario, que continua recusado), assim como
// `devolvida -> reivindicada`. Aresta ACRESCENTADA: nenhuma guarda de `reivindicada` foi tocada.
NEXT.contexto_pronto.add("executando");
// OP-523/OP-524: reentrada registra, sob a lease de mutacao, quem retomou uma montagem cuja
// posse expirou. A aresta e guardada em transitionTask: dentro do TTL ela e recusada, logo
// nao abre uma rota geral de autotransicao nem permite que dois retomadores virem donos.
NEXT.montando_contexto.add("montando_contexto");
// Merito reprovado encerra na hora: nao ha por que conferir o rito de uma entrega cuja
// conclusao nao se sustenta.
NEXT.em_revisao.add("falhou");
NEXT.em_revisao.add("cancelada");

// `bloqueada` nao esta na cadeia linear: e uma saida LATERAL de qualquer estado de trabalho.
//
// Existe por causa de uma livelock real. T-001 ficou em `montando_contexto`, cujo proximo
// estado e "retomar montagem", e o corpus media 1,34 MB contra um limite de 1 MB — a tarefa
// era impossivel como escrita. Quem montava acertou ao recusar e ao parar na borda da propria
// autoridade (decompor e do diretor). Mas o despertar continuou entregando a MESMA tarefa a
// cada ator que acordava, e como `montando_contexto` tem prioridade alta, o diretor nunca
// era chamado. Tres agentes gastaram tres rodadas no mesmo muro.
//
// Uma tarefa bloqueada sai da fila de execucao e vira trabalho de quem pode destrava-la.
//
// `em_revisao` entrou por OP-081 (medido em T-038, 2026-08-15): um parecer BLOQUEANTE do
// revisor-critico nao tinha para onde ir — `em_conformidade` e barrada pela porta 5,
// `falhou` e decisao do integrador — e a tarefa ficava presa no topo da fila do despertar,
// servida a cada critico que acordasse sem que nenhum pudesse fechar a rodada.
// `DESPERTAR.md` §5 ja prescrevia esta saida ("a tarefa vai para 'bloqueada' com
// --oportunidade") antes de a maquina a implementar: aqui o codigo alcanca a norma escrita,
// nao o contrario. `bloqueada` continua exigindo `--oportunidade` (porta 3), entao o achado
// do critico sai da pasta da tarefa em vez de morrer nela.
//
// `contexto_pendente` entrou por OP-714 (medido em T-138, achado em T-181, consertado em T-183,
// 2026-09-10): era o unico estado de trabalho sem saida lateral, e e alcancavel por quem ja
// julgou, porque `bloqueada -> contexto_pendente` e a volta depois de um bloqueio. A separacao
// recusa `montando_contexto` a quem julgou (SEPARACAO_VIOLADA), entao o julgador ficava sem
// porta nenhuma: em T-138 o ator que abriu `em_revisao` e depois a devolveu a
// `contexto_pendente` nao conseguia tira-la, e sair custou tres despachos — uma montagem
// formal sem bundle so para alcancar `bloqueada`, o bloqueio e o cancelamento pelo diretor.
// Saida escolhida pelo planejador: (b), esta linha. NAO a (a), `contexto_pendente ->
// cancelada` direta: `cancelada` nao esta em EXIGEM_ATOR, entao a aresta abriria cancelamento
// sem ator registrado num estado que ja pode ter tido julgamento, e pularia a decisao que a
// norma da ao diretor na saida do bloqueio (FLUXO.md §3-ter, DESPERTAR.md). `criada ->
// cancelada` se justifica porque `criada` nunca teve julgamento; `contexto_pendente` pode ter.
// Por aqui o bloqueio continua exigindo --oportunidade (porta 3) e cancelar segue sendo ato
// do diretor a partir de `bloqueada`.
const BLOQUEAVEIS = new Set(["contexto_pendente", "montando_contexto", "contexto_pronto", "reivindicada", "executando", "resultado_entregue", "em_revisao"]);
for (const estado of BLOQUEAVEIS) NEXT[estado].add("bloqueada");
// Sair do bloqueio: `contexto_pendente` remonta do zero apos a tarefa ser reescopada, e
// `cancelada` e o caso em que ela foi decomposta e as filhas a substituem.
NEXT.bloqueada = new Set(["contexto_pendente", "cancelada"]);

// OP-077 (medido em T-037, 2026-08-15): o papel `revisor-integrador` declara tres saidas —
// aceitar, DEVOLVER POR DEFEITO FORMAL, rejeitar — e `revisor-integrador.md` §7 nomeia
// `return_for_formal_fix` como decisao valida; `FLUXO.md` §5 tambem a lista. Mas `NEXT` so
// oferecia, de `em_conformidade`, os tres terminais: o defeito formal (a UNICA classe que o
// proprio papel manda nao consumir tentativa cientifica — §3) nao tinha aresta. Aqui o
// codigo alcanca a norma ja escrita nos dois documentos acima, nao o contrario.
//
// O alvo era `resultado_entregue` — reentrar no mesmo ponto por onde a cadeia de julgamento
// ja sabia correr, sem estado extra. Medido em T-057 e trocado aqui (T-070): reentrar em
// `resultado_entregue` poe a tarefa, no instante seguinte a devolucao, no estado que o
// despertar serve ao `revisor-critico` — e a fila volta a oferecer JULGAMENTO de uma entrega
// que ninguem consertou. O defeito formal e trabalho de EXECUTOR, e o estado tem de dizer isso.
//
// `devolvida` e lateral, como `bloqueada`: nao entra na cadeia linear, e sai dela por
// `reivindicada` (o conserto), `bloqueada` (o defeito nao cabe nesta tarefa) ou `cancelada`.
// O preco e explicito: a maquina ganha um estado, e `exigirSeparacao` ganha a excecao que
// deixa o EXECUTOR ORIGINAL retomar — consertar o proprio defeito formal nao e julgar-se.
NEXT.em_conformidade.add("devolvida");
// OP-354: o integrador tambem encontra defeitos fora da outbox (bundle, tarefa ou
// ferramenta). Nesses casos `devolvida` manda o problema ao executor errado, `falhou`
// falsifica um resultado cientifico e `concluida` o enterra. A saida lateral usa a mesma
// porta global de `bloqueada`, portanto continua exigindo uma OP que leve o achado ao
// diretor. OP-404 acrescentou o segundo caso: sem esta aresta, tornar a memoria de atores
// estrita pode deixar `em_conformidade` sem nenhum ator elegivel.
NEXT.em_conformidade.add("bloqueada");
NEXT.devolvida = new Set(["reivindicada", "bloqueada", "cancelada"]);

function taskError(code, message) { const error = new Error(message); error.code = code; return error; }
function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === "object") return Object.fromEntries(Object.keys(value).sort().map((key) => [key, stable(value[key])]));
  return value;
}
function sha256(value) { return crypto.createHash("sha256").update(value).digest("hex"); }
// O arquivo tarefa.md mistura duas coisas: o contrato imutavel entregue ao executor e a
// projecao operacional da cadeia. Toda transicao muda somente `estado_operacional` e
// `atualizado_em`; usar o hash bruto como identidade do contrato fez a propria maquina
// invalidar o bundle que acabara de aceitar (OP-157/273) e bloquear a segunda volta
// (OP-420). O digest abaixo remove exatamente esses dois campos, preservando id, papel,
// classe, prioridade, criterio de morte, objetivo e instrucoes.
function taskContractDigest(value) {
  const text = Buffer.isBuffer(value) ? value.toString("utf8") : String(value);
  const contract = text
    .replace(/^estado_operacional:[^\r\n]*(?:\r?\n)/m, "")
    .replace(/^atualizado_em:[^\r\n]*(?:\r?\n)/m, "");
  return sha256(contract);
}
function eventHash(event) { const unsigned = { ...event }; delete unsigned.hash; return sha256(JSON.stringify(stable(unsigned))); }
function ensureId(id) { if (!TASK_ID.test(id)) throw taskError("INVALID_TASK_ID", `ID invalido: ${id}`); return id; }
// UMA convencao de raiz para o arquivo inteiro, e e a de `despertar.js` (que resolve a MESMA
// `--root research/tarefas` contra PROJECT_ROOT) e a de `propor.js:raizDeTarefas` (OP-261).
// Aqui a raiz saia de `path.resolve(root)`, ancorada no cwd: com o cwd fora do projeto e o
// root relativo que o proprio DESPERTAR.md manda passar, uma ferramenta achava as tarefas e a
// outra nao achava as oportunidades — `estadoDaOportunidade` devolvia `estado: null`,
// `bloqueiosAbertos` nao contava nenhuma como `aberta`, e o portao BLOQUEIO_AINDA_ABERTO
// parava de barrar EM SILENCIO (`Z-034`, medido em RC-T-146 caso A3).
// Raiz absoluta continua absoluta: so o caminho relativo troca de ancora.
function raizAbsoluta(root) { return path.resolve(PROJECT_ROOT, root); }

function resolveWithin(root, relative, label = "caminho") {
  if (typeof relative !== "string" || !relative || path.isAbsolute(relative) || relative.includes("\0")) throw taskError("INVALID_PATH", `${label} invalido.`);
  const base = raizAbsoluta(root); const resolved = path.resolve(base, relative);
  if (resolved === base || !resolved.startsWith(`${base}${path.sep}`)) throw taskError("INVALID_PATH", `${label} escapa da raiz.`);
  return resolved;
}
function taskDirectory(root, id) { return resolveWithin(root, ensureId(id), "tarefa"); }

function validateBundleReady(directory, id) {
  const bundle = path.join(directory, "bundle");
  const manifestPath = path.join(bundle, "manifesto.md"), proofPath = path.join(bundle, "prova-contexto.md"), contextPath = path.join(bundle, "contexto.md"), snapshotPath = path.join(bundle, "tarefa.md");
  for (const file of [manifestPath, proofPath, contextPath, snapshotPath]) {
    if (!fs.existsSync(file) || !fs.lstatSync(file).isFile() || fs.lstatSync(file).isSymbolicLink()) throw taskError("BUNDLE_NOT_READY", `Bundle incompleto para ${id}: ${path.basename(file)}.`);
  }
  const manifest = parseMarkdownFile(manifestPath).metadata, proof = parseMarkdownFile(proofPath).metadata;
  if (manifest?.tipo_documento !== "operacao.manifesto_contexto" || manifest.tarefa_id !== id || proof?.tipo_documento !== "avaliacao.auditoria") throw taskError("BUNDLE_NOT_READY", `Manifesto/prova de contexto invalidos para ${id}.`);
  const snapshot = fs.readFileSync(snapshotPath), live = fs.readFileSync(path.join(directory, "tarefa.md"));
  if (proof.tarefa_sha256 !== sha256(snapshot)) throw taskError("BUNDLE_NOT_READY", `Hash da fotografia tarefa.md do bundle diverge para ${id}.`);
  const snapshotContract = taskContractDigest(snapshot), liveContract = taskContractDigest(live);
  if (proof.tarefa_contrato_sha256 && proof.tarefa_contrato_sha256 !== snapshotContract) throw taskError("BUNDLE_NOT_READY", `Hash do contrato declarado na prova diverge da fotografia do bundle para ${id}.`);
  if (snapshotContract !== liveContract) throw taskError("BUNDLE_NOT_READY", `Contrato da tarefa diverge para ${id}; estado_operacional e atualizado_em sao ignorados, mas identidade, papel, objetivo, instrucoes e criterio permanecem protegidos.`);
  if (proof.contexto_sha256 !== sha256(fs.readFileSync(contextPath))) throw taskError("BUNDLE_NOT_READY", `Hash do contexto diverge para ${id}.`);
}

function validateDeliveryReady(directory, id, options = {}) {
  const manifestPath = path.join(directory, "bundle", "outbox", "MANIFESTO.md");
  if (!fs.existsSync(manifestPath)) throw taskError("DELIVERY_NOT_READY", `Allowlist da outbox ausente para ${id}.`);
  // A allowlist responde duas perguntas, e esta funcao faz so uma delas: o que TEM de
  // existir para entregar. `propostas.md` e autorizada pelo papel mas nao obrigatoria —
  // exigi-la pararia toda tarefa cujo executor nao tem o que propor. O parser vem de
  // `montar-contexto.js`, que escreve a lista: dois parsers da mesma linha divergem.
  const { lerAllowlist } = require("./montar-contexto.js");
  const allowed = lerAllowlist(parseMarkdownFile(manifestPath).body);
  if (!allowed.length) throw taskError("DELIVERY_NOT_READY", `Outbox sem entregas declaradas para ${id}.`);
  const obrigatorias = allowed.filter((a) => a.obrigatoria).map((a) => a.nome);
  if (!obrigatorias.length) throw taskError("DELIVERY_NOT_READY", `Outbox de ${id} so declara saidas opcionais: nao ha o que entregar.`);
  for (const relative of obrigatorias) {
    const file = resolveWithin(path.join(directory, "outbox"), relative, "entrega");
    if (!fs.existsSync(file) || !fs.lstatSync(file).isFile() || fs.lstatSync(file).isSymbolicLink()) throw taskError("DELIVERY_NOT_READY", `Entrega ausente ou invalida: ${relative}.`);
  }
  // OP-482: codigo congelado e fonte da tarefa seguinte. Sem interface, cada consumidor
  // recopia declaracoes ou neutraliza `main()` em VM. O portao vale somente na ENTREGA nova;
  // tarefas historicas nao sao revalidadas nem reescritas.
  //
  // OP-571: "entrega nova" acima nao e o mesmo que "toda transicao para resultado_entregue".
  // Numa REENTREGA depois de `devolvida`, `.js` cujo sha256 bate com o que esta MESMA tarefa ja
  // tinha na ultima vez que entrou em `resultado_entregue` ja passou por este portao (ou e
  // artefato historico anterior a ele) e nao volta a ser revalidado — reescreve-lo so para
  // satisfazer a interface destruiria um sha256 ja publicado (papel 9.1 §"preserve os bytes").
  // `options.codigoAnterior` vem vazio sempre que isto NAO e reentrega (primeira entrega) ou a
  // devolucao gravada e anterior a esta guarda: nesses casos nao ha o que comparar e o portao
  // roda cheio, sem excecao, para TODO arquivo.
  //
  // OP-716 (T-194): `devolvida` nao e o unico caminho de volta. Tarefa que volta por BLOQUEIO
  // (T-092: `em_conformidade -> bloqueada -> contexto_pendente`) nao tinha fotografia nenhuma e
  // o portao rodava cheio sobre `.js` que ela mesma ja tinha entregue. Por isso a fotografia
  // passou a ser gravada tambem em `resultado_entregue`, e quem chama passa aqui a do ULTIMO
  // `resultado_entregue` quando nao ha devolucao pendente (`fotografiaDeReferencia`). Primeira
  // entrega continua sem fotografia. `resultado_entregue` gravado antes de OP-716 nao a tem no
  // evento: desde OP-773 (T-210) ela e derivada do git (`fotografiaDoCommitDoEvento`).
  const codigoAnterior = parsePares(options.codigoAnterior);
  const codigo = path.join(directory, "outbox", "codigo");
  if (fs.existsSync(codigo)) {
    for (const nome of fs.readdirSync(codigo).filter((n) => n.endsWith(".js"))) {
      const bytes = fs.readFileSync(path.join(codigo, nome));
      if (codigoAnterior.get(nome) === sha256(bytes)) continue;
      const fonte = bytes.toString("utf8");
      if (!/\bmodule\.exports\s*=|\bexports\.[A-Za-z_$][\w$]*\s*=/.test(fonte)) {
        throw taskError("CODIGO_SEM_INTERFACE", `${nome}: artefato outbox/codigo precisa exportar a interface reutilizavel.`);
      }
      if (!/\brequire\.main\s*===\s*module\b/.test(fonte)) {
        throw taskError("CODIGO_SEM_INTERFACE", `${nome}: main executavel precisa ficar sob 'if (require.main === module)'.`);
      }
    }
  }
}

// Digest da outbox INTEIRA: todo arquivo sob `outbox/`, caminho relativo mais sha256 do
// conteudo, em ordem estavel de caminho. Inteira, e nao `resultado.md`, e a escolha e de
// OP-155 secao "Risco conhecido": conserto formal legitimo pode viver em `propostas.md` ou
// em qualquer saida que a allowlist declare opcional, e um digest de arquivo unico barraria
// essa reentrada. O separador e normalizado para `/` porque o valor vai para o ledger
// hash-encadeado e nao pode mudar de plataforma.
//
// O que este discriminante NAO distingue: conserto que nao toca a outbox (o defeito formal
// estava no bundle, no manifesto ou na propria tarefa.md). Nesse caso ele barra uma
// reentrada valida, e a mensagem de recusa diz o que alterar. Symlink e ignorado, mesma
// postura que `validateDeliveryReady` ja tem para a entrega obrigatoria.
function digestOutbox(directory) {
  const base = path.join(directory, "outbox");
  if (!fs.existsSync(base)) return sha256(Buffer.alloc(0));
  const entradas = [];
  const anda = (atual, prefixo) => {
    for (const nome of fs.readdirSync(atual).sort()) {
      const alvo = path.join(atual, nome), rel = prefixo ? `${prefixo}/${nome}` : nome;
      const st = fs.lstatSync(alvo);
      if (st.isSymbolicLink()) continue;
      if (st.isDirectory()) anda(alvo, rel);
      else if (st.isFile()) entradas.push(`${rel}\n${sha256(fs.readFileSync(alvo))}`);
    }
  };
  anda(base, "");
  return sha256(Buffer.from(entradas.join("\n")));
}

// Fotografia por arquivo somente dos Markdown da outbox. O digest agregado acima prova que
// houve conserto; esta fotografia menor diz QUAL cabecalho precisa acompanhar a reentrega
// sem tocar nos artefatos que permaneceram byte-identicos (OP-471).
function manifestoMarkdownOutbox(directory) {
  const base = path.join(directory, "outbox"), entradas = [];
  if (!fs.existsSync(base)) return "";
  const anda = (atual, prefixo) => {
    for (const nome of fs.readdirSync(atual).sort()) {
      const alvo = path.join(atual, nome), rel = prefixo ? `${prefixo}/${nome}` : nome;
      const st = fs.lstatSync(alvo);
      if (st.isSymbolicLink()) continue;
      if (st.isDirectory()) anda(alvo, rel);
      else if (st.isFile() && rel.endsWith(".md")) entradas.push(`${encodeURIComponent(rel)}=${sha256(fs.readFileSync(alvo))}`);
    }
  };
  anda(base, "");
  return entradas.join(";");
}

// Formato comum das fotografias por arquivo que `manifestoMarkdownOutbox` e
// `manifestoCodigoOutbox` escrevem (`nome=sha256;nome2=sha256`, nome com encodeURIComponent
// porque o separador e ';'/'=' e um caminho raro pode conter os dois). Um parser so, para as
// duas fotografias nao divergirem por acidente de manutencao.
function parsePares(fotografia) {
  if (!fotografia) return new Map();
  return new Map(String(fotografia).split(";").filter(Boolean).map((item) => {
    const at = item.lastIndexOf("=");
    return [decodeURIComponent(item.slice(0, at)), item.slice(at + 1)];
  }));
}

// Fotografia por arquivo, so de `outbox/codigo/*.js` (nao recursiva: o portao
// `CODIGO_SEM_INTERFACE` tambem so olha o nivel raso de `outbox/codigo`, e as duas listas tem
// de enxergar o mesmo conjunto de arquivos). Existe para OP-571: numa REENTREGA depois de
// `devolvida`, e o que permite ao portao saber QUAL `.js` e byte-identico ao que esta MESMA
// tarefa ja tinha na ultima vez que entrou em `resultado_entregue` — so esse pode pular a
// exigencia de interface. Gravada no evento de `devolvida` (a fotografia mais recente antes da
// reentrega), igual `manifestoMarkdownOutbox`, e desde OP-716 tambem no de `resultado_entregue`
// (o que ali esta passou pelo portao ou herdou a isencao), para a volta por bloqueio.
function manifestoCodigoOutbox(directory) {
  const base = path.join(directory, "outbox", "codigo");
  if (!fs.existsSync(base)) return "";
  return fs.readdirSync(base).filter((nome) => nome.endsWith(".js")).sort()
    .map((nome) => `${encodeURIComponent(nome)}=${sha256(fs.readFileSync(path.join(base, nome)))}`)
    .join(";");
}

function markdownAlterados(directory, fotografia) {
  if (!fotografia) return [];
  const anteriores = parsePares(fotografia);
  const atual = parsePares(manifestoMarkdownOutbox(directory));
  return [...atual.entries()].filter(([rel, digest]) => anteriores.get(rel) !== digest).map(([rel]) => rel);
}

function atualizarDatasOutbox(directory, relativos, data) {
  for (const rel of relativos) {
    const arquivo = resolveWithin(path.join(directory, "outbox"), rel, "artefato reentregue");
    const original = fs.readFileSync(arquivo, "utf8");
    const limite = original.indexOf("\n---", 4);
    if (!original.startsWith("---") || limite < 0 || !/^atualizado_em:\s*\d{4}-\d{2}-\d{2}\s*$/m.test(original.slice(0, limite))) continue;
    const atualizado = original.slice(0, limite).replace(/^atualizado_em:\s*\d{4}-\d{2}-\d{2}\s*$/m, `atualizado_em: ${data}`) + original.slice(limite);
    if (atualizado !== original) fs.writeFileSync(arquivo, atualizado, { encoding: "utf8", mode: 0o600 });
  }
}

// A devolucao CORRENTE, e so ela. A tarefa pode ser devolvida mais de uma vez, e o que prende
// a reentrada e a ultima: se depois da devolucao o executor ja reentregou, nao ha nada preso.
//
// Duas rotas, porque a historia tem as duas: a ROTA NOVA (T-070) devolve para `devolvida`, e a
// ROTA LEGADA (OP-077) devolvia para `resultado_entregue` vindo de `em_conformidade`. Varrer
// de tras para frente e parar na primeira entrada em qualquer um dos dois estados resolve as
// duas sem precisar saber qual versao da maquina escreveu a cadeia: se a mais recente for
// `devolvida`, ha devolucao pendente; se for `resultado_entregue` vindo de `executando`, o
// executor ja reentregou e nao ha.
function devolucaoPendente(eventos) {
  for (let i = eventos.length - 1; i >= 0; i -= 1) {
    const evento = eventos[i];
    if (evento.type !== "tarefa.transicao") continue;
    const destino = evento.payload.estado_destino;
    if (destino === "devolvida") return evento;
    if (destino === "resultado_entregue") return evento.payload.estado_anterior === "em_conformidade" ? evento : null;
  }
  return null;
}

// OP-773 / OP-798 (T-210): a fotografia de OP-716 e prospectiva, e cadeia cujo ultimo
// `resultado_entregue` foi gravado antes dela (T-092 evento 000010, T-066 evento 000015) nao a
// tem em evento nenhum. A fonte, para ESSE evento e so para ele, sao os blobs de
// `outbox/codigo/*.js` (nivel raso, como `manifestoCodigoOutbox`) no commit git que ACRESCENTOU
// o arquivo do evento, no mesmo formato `nome=sha256;...`. Nada aqui isenta: o portao continua
// comparando o sha256 dos bytes do DISCO com esta referencia, entao `.js` que nao estava naquele
// commit, ou cujos bytes mudaram depois dele, segue pelo portao cheio.
//
// FALHA FECHADA. Sem git, raiz fora de repositorio, evento nao rastreado, mais de um commit
// acrescentando o mesmo arquivo, commit sem `outbox/codigo`, tempo esgotado ou qualquer erro do
// subprocesso devolvem "" -- referencia vazia e portao cheio, como antes deste conserto. Nunca
// excecao nova. Link simbolico e subdiretorio do commit ficam de fora (so blob regular).
//
// O sha256 e o do BLOB, sem filtro de checkout. Onde `core.autocrlf`/`eol` converte fim de linha,
// o disco em CRLF nao bate com o blob em LF e o arquivo NAO e isento: erra para o lado fechado.
//
// So chama o git quando ha `.js` no disco: sem arquivo para comparar nao ha o que isentar, e a
// reentrega comum (sem `outbox/codigo`) nao paga subprocesso. E a unica dependencia de
// subprocesso deste arquivo; os comandos sao de leitura (`log`, `ls-tree`, `cat-file`).
function fotografiaDoCommitDoEvento(evento) {
  try {
    if (!evento?.file) return "";
    const directory = path.dirname(path.dirname(evento.file));
    const codigo = path.join(directory, "outbox", "codigo");
    if (!fs.existsSync(codigo) || !fs.readdirSync(codigo).some((nome) => nome.endsWith(".js"))) return "";
    const git = (args) => execFileSync("git", args, { cwd: directory, stdio: ["ignore", "pipe", "ignore"], windowsHide: true, timeout: 30_000, maxBuffer: 64 * 1024 * 1024 });
    const commits = git(["log", "--diff-filter=A", "--format=%H", "--", `eventos/${path.basename(evento.file)}`]).toString("utf8").split(/\r?\n/).filter(Boolean);
    if (commits.length !== 1 || !/^[0-9a-f]{40,64}$/.test(commits[0])) return "";
    const prefixo = "outbox/codigo/", pares = [];
    for (const entrada of git(["ls-tree", "-z", commits[0], "--", prefixo]).toString("utf8").split("\0").filter(Boolean)) {
      const campos = /^100(?:644|755) blob ([0-9a-f]{40,64})\t([\s\S]+)$/.exec(entrada);
      if (!campos || !campos[2].startsWith(prefixo)) continue;
      const nome = campos[2].slice(prefixo.length);
      if (nome.includes("/") || !nome.endsWith(".js")) continue;
      pares.push([nome, sha256(git(["cat-file", "blob", campos[1]]))]);
    }
    return pares.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map(([nome, digest]) => `${encodeURIComponent(nome)}=${digest}`).join(";");
  } catch {
    return "";
  }
}

// OP-716: a fotografia de `outbox/codigo` contra a qual a reentrega e comparada. Com devolucao
// pendente, e a dela (OP-571, a mais recente). Sem devolucao pendente -- a volta foi por
// bloqueio ou qualquer outro caminho --, e a do ULTIMO `resultado_entregue`, e so dele: se esse
// evento nao gravou fotografia (anterior a OP-716), nao se procura outra mais antiga, porque o
// que esta pinado e o que a tarefa entregou por ultimo -- desde OP-773 a referencia desse MESMO
// evento vem do commit git que o acrescentou (`fotografiaDoCommitDoEvento`), ou fica vazia. Sem
// `resultado_entregue` anterior (primeira entrega) devolve vazio e o portao roda cheio.
function fotografiaDeReferencia(eventos, devolucao) {
  if (devolucao?.payload?.outbox_codigo_sha256) return devolucao.payload.outbox_codigo_sha256;
  for (let i = eventos.length - 1; i >= 0; i -= 1) {
    const evento = eventos[i];
    if (evento.type === "tarefa.transicao" && evento.payload.estado_destino === "resultado_entregue") {
      return evento.payload.outbox_codigo_sha256 || fotografiaDoCommitDoEvento(evento);
    }
  }
  return "";
}

// Mesma ancora de `raizAbsoluta`, um nivel acima: `research/tarefas` -> `research/oportunidades`.
function raizDeOportunidades(root) {
  return path.join(path.dirname(raizAbsoluta(root)), "oportunidades");
}

function estadoDaOportunidade(root, id) {
  const base = raizDeOportunidades(root);
  if (!fs.existsSync(base)) return { id, estado: null };
  const nome = fs.readdirSync(base).find((arquivo) => arquivo.startsWith(id + "-")
    && arquivo.endsWith(".md") && !arquivo.endsWith(".log.md"));
  if (!nome) return { id, estado: null };
  const metadata = parseMarkdownFile(path.join(base, nome)).metadata || {};
  return { id, estado: metadata.estado || null, arquivo: path.join(base, nome) };
}

// TODAS as causas de bloqueio ainda abertas, e nao so a ultima. `oportunidadeDoUltimoBloqueio`
// usa `.reverse().find`, entao uma tarefa bloqueada duas vezes por oportunidades diferentes
// passava pelo portao depois de superar so a mais recente — a anterior seguia aberta e
// invisivel. Foi o caso que `OP-418` mediu e que `Z-006` trouxe para a zeladoria.
//
// A ordem e a das primeiras aparicoes, para a mensagem de erro nomear as causas na ordem em
// que a tarefa esbarrou nelas.
function bloqueiosAbertos(root, eventos) {
  const vistos = new Set();
  const abertas = [];
  for (const evento of eventos) {
    if (evento.type !== "tarefa.transicao") continue;
    if (evento.payload.estado_destino !== "bloqueada") continue;
    const id = String(evento.payload.oportunidade || "");
    if (!/^OP-[0-9]{3,}$/.test(id) || vistos.has(id)) continue;
    vistos.add(id);
    const causa = estadoDaOportunidade(root, id);
    if (causa.estado === "aberta") abertas.push(Object.assign({}, causa, { bloqueio: evento }));
  }
  return abertas;
}

function oportunidadeDoUltimoBloqueio(root, eventos) {
  const bloqueio = [...eventos].reverse().find((evento) => evento.type === "tarefa.transicao"
    && evento.payload.estado_destino === "bloqueada"
    && /^OP-\d{3,}$/.test(String(evento.payload.oportunidade || "")));
  if (!bloqueio) return null;
  const id = String(bloqueio.payload.oportunidade);
  return Object.assign(estadoDaOportunidade(root, id), { bloqueio });
}

function requireClaimLease(directory, token) {
  const lease = readLease(path.join(directory, "lease"));
  if (!lease || isExpired(lease) || !token || lease.token !== token) throw taskError("CLAIM_LEASE_REQUIRED", "Lease ativa e token do agente sao obrigatorios.");
  return lease;
}

// A visita faz parte do endereco: uma lease de `em_revisao` anterior a uma devolucao nao
// pode reaparecer quando a tarefa voltar ao mesmo estado. `updatedAt` vem do ultimo evento.
function diretorioLeaseVeredito(directory, estado, updatedAt) {
  const visita = String(updatedAt || "sem-data").replace(/[^0-9A-Za-z]+/g, "-");
  return path.join(directory, "lease", "veredito", `${estado}-${visita}`);
}

function exigirLeaseVereditoAtiva(directory, current, options) {
  if (!ESTADOS_DE_VEREDITO.has(current.state.status)) return null;
  const leaseDir = diretorioLeaseVeredito(directory, current.state.status, current.state.updatedAt);
  const lease = readLease(leaseDir);
  if (!lease || isExpired(lease)) return null;
  if (!options.verdictToken || options.verdictToken !== lease.token || options.ator !== lease.owner) {
    throw taskError("VERDICT_LEASE_REQUIRED", `O veredito de ${current.state.status} esta reservado por ${lease.owner} ate ${lease.expiresAt}. Fechar esta visita exige --verdict-token da ordem e o mesmo --ator; a lease marca trabalho, nao aprovacao.`);
  }
  return { lease, leaseDir };
}

function renderTask(state) {
  return [
    "---",
    `id: ${state.id}`,
    "tipo_documento: operacao.tarefa",
    "estado_documental: ativo",
    `autoria: ${state.authorship}`,
    `tarefa_id: ${state.id}`,
    `estado_operacional: ${state.status}`,
    `papel: ${state.role}`,
    ...(state.lab ? [`lab: ${state.lab}`] : []),
    // Emitidos SO quando existem, e isso nao e economia de bytes. `tarefa.md` e projecao, e
    // o bundle congela o hash dela: escrever um campo novo em tarefa legada invalidaria o
    // bundle ja montado na proxima transicao, com a mensagem BUNDLE_NOT_READY, que se le
    // como bundle corrompido e nao como "a projecao ganhou um campo". Tarefa criada antes
    // desta guarda continua sem `classe`; quem consome trata ausencia como legado.
    ...(state.classe ? [`classe: ${state.classe}`] : []),
    ...(state.prioridade === undefined || state.prioridade === null ? [] : [`prioridade: ${state.prioridade}`]),
    ...(state.morte ? [`criterio_de_morte: ${state.morte}`] : []),
    ...(state.isencaoMorte ? [`isencao_criterio_de_morte: ${state.isencaoMorte}`] : []),
    `criado_em: ${state.createdAt}`,
    `atualizado_em: ${state.updatedAt}`,
    "---", "", `# ${state.id} — ${state.title}`, "", "## Objetivo", "", state.objective,
    "", "## Instrucoes", "", state.instructions, "",
  ].join("\n");
}

function renderEvent(event) {
  const lines = [
    "---",
    "tipo_documento: operacao.evento",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    "gerado_por: sistema-operacional",
    `criado_em: ${event.at}`,
    `atualizado_em: ${event.at}`,
    `id: ${event.eventId}`,
    `evento_id: ${event.eventId}`,
    `tarefa_id: ${event.taskId}`,
    `sequencia: ${event.seq}`,
    `tipo_evento: ${event.type}`,
    `ocorrido_em: ${event.at}`,
    `hash_anterior: ${event.prevHash || "null"}`,
    `hash: ${event.hash}`,
  ];
  for (const [key, value] of Object.entries(event.payload)) {
    if (value !== null && value !== undefined && typeof value !== "object") lines.push(`${key}: ${String(value).replace(/\r?\n/g, " ")}`);
  }
  lines.push("---", "", `# Evento ${String(event.seq).padStart(6, "0")} — ${event.type}`, "", "## Motivo", "", event.payload.motivo || "Nao informado.", "");
  return lines.join("\n");
}

function eventFromFile(file) {
  const { metadata, body } = parseMarkdownFile(file);
  if (!metadata || metadata.tipo_documento !== "operacao.evento") throw taskError("EVENT_CHAIN_CORRUPT", `Evento sem taxonomia: ${file}`);
  // A captura vai ate o FIM DO CORPO, e `## Motivo` e a ultima secao que `eventToMarkdown`
  // escreve — invariante do escritor, nao coincidencia. A versao anterior fechava a
  // alternativa em `$` sob flag `m`, onde `$` ancora fim de LINHA: motivo de mais de uma linha
  // voltava truncado na primeira, `eventHash` tinha assinado o motivo INTEIRO, o hash
  // recalculado divergia, e a tarefa passava a responder EVENT_CHAIN_CORRUPT em `show`,
  // `verify`, `recover` e no proprio despertar. Medido em T-107 (evento 000013: `--reason` de
  // 4.388 B, 856 B recuperados). E o mesmo modo de falha da allowlist abaixo, uma camada mais
  // fundo: nao e campo que some, e conteudo do mesmo campo. Quem acrescentar secao DEPOIS de
  // `## Motivo` no escritor tem de mudar este leitor junto.
  const capturado = (body.match(/^## Motivo\r?\n\r?\n([\s\S]*)$/m) || [])[1];
  const motivo = capturado?.trim() || "Nao informado.";
  // Z-095: ate 2026-10-06 `transitionTask` assinava o `--reason` CRU e este leitor apara.
  // Motivo com espaco nas pontas gravou evento que nunca reconfere (T-178/000011, motivo
  // terminado em "; "). O escritor agora apara antes de assinar; para os eventos ja gravados,
  // guardamos tambem o texto EXATO que `renderEvent` escreveu (o corpo menos a unica quebra de
  // linha final), e `verifyEvents` o confere quando o aparado nao reconfere. Nao afrouxa a
  // cadeia: o texto conferido continua sendo o do arquivo, e qualquer outro byte diverge.
  const motivoBruto = capturado?.replace(/\r?\n$/, "");
  const payload = {};
  // Allowlist, e ela e uma armadilha: campo de payload que nao estiver aqui some no
  // round-trip, o hash recalculado diverge, e a falha aparece como "Hash invalido" — que se
  // le como adulteracao da cadeia, nao como campo faltando no parser. Foi exatamente o que
  // aconteceu ao introduzir `ator`. Quem acrescentar campo ao payload tem de acrescentar aqui.
  for (const key of ["estado_anterior", "estado_destino", "estado_operacional", "titulo", "papel", "lab", "objetivo_sha256", "objetivo_anterior_sha256", "instrucoes_sha256", "ator", "oportunidade", "superou_bloqueio", "por_criterio_de_morte", "classe", "classe_anterior", "prioridade", "criterio_de_morte", "criterio_de_morte_anterior_sha256", "isencao_criterio_de_morte", "fonte", "fonte_sha256", "outbox_sha256", "outbox_markdown_sha256", "outbox_codigo_sha256", "ancorados_sha256"]) {
    if (metadata[key] !== undefined) payload[key] = String(metadata[key]);
  }
  payload.motivo = motivo;
  const evento = {
    version: 1, taskId: String(metadata.tarefa_id), seq: Number(metadata.sequencia),
    eventId: String(metadata.evento_id), at: String(metadata.ocorrido_em),
    type: String(metadata.tipo_evento), payload,
    prevHash: metadata.hash_anterior === null || metadata.hash_anterior === "null" ? null : String(metadata.hash_anterior),
    hash: String(metadata.hash), file,
  };
  // Nao enumeravel: fica fora do `{ ...event }` que vai ao hash e fora da saida JSON de `show`.
  if (motivoBruto && motivoBruto !== motivo) Object.defineProperty(evento, "motivoBruto", { value: motivoBruto, enumerable: false, writable: true });
  return evento;
}

function readEvents(directory) {
  const eventsDir = path.join(directory, "eventos");
  if (!fs.existsSync(eventsDir)) return [];
  const files = fs.readdirSync(eventsDir).filter((name) => /^\d{6}-[a-z0-9_-]+\.md$/.test(name)).sort();
  return files.map((name) => eventFromFile(path.join(eventsDir, name)));
}

function verifyEvents(events, expectedId = null) {
  let previous = null; const ids = new Set();
  events.forEach((event, index) => {
    if (event.version !== 1 || event.seq !== index + 1 || !Number.isFinite(Date.parse(event.at)) || !event.eventId || ids.has(event.eventId) || (expectedId && event.taskId !== expectedId)) throw taskError("EVENT_CHAIN_CORRUPT", `Evento ${index + 1} malformado.`);
    ids.add(event.eventId);
    const unsigned = { ...event }; delete unsigned.file;
    let confere = event.hash === eventHash(unsigned);
    if (!confere && event.motivoBruto) {
      // Z-095: evento gravado antes do conserto com o motivo cru. Se o texto exato do arquivo
      // reconfere, ele e o motivo assinado, e e o que o evento devolve.
      const exato = { ...unsigned, payload: { ...unsigned.payload, motivo: event.motivoBruto } };
      if (event.hash === eventHash(exato)) { confere = true; event.payload.motivo = event.motivoBruto; }
    }
    if (event.prevHash !== previous || !confere) throw taskError("EVENT_CHAIN_CORRUPT", `Hash invalido no evento ${index + 1}.`);
    previous = event.hash;
  });
  return { count: events.length, headHash: previous };
}

// Historia e fato; `NEXT` e politica sobre o FUTURO. Confundir os dois quebrou 8 tarefas ja
// concluidas no dia em que `em_conformidade` entrou na maquina: elas registravam
// `em_revisao -> concluida`, valido quando aconteceu e invalido depois, e passaram a ser
// ilegiveis. Nenhuma delas mudou — a regua mudou.
//
// A integridade da historia e garantida pela CADEIA DE HASH, que `verifyEvents` confere e que
// nenhuma alteracao de politica afeta. A continuidade (`estado_anterior` casa com o estado
// corrente) tambem e propriedade da propria historia e continua sendo erro duro.
//
// O que deixa de ser erro e a transicao que hoje nao existe mais no `NEXT`. Ela fica
// registrada como historica, para que uma auditoria consiga ve-la sem que a tarefa deixe de
// ser legivel. Quem decide o que pode acontecer AGORA e `transitionTask`, e la `NEXT` vale
// integralmente.
function reduceEvents(events, expectedId = null) {
  verifyEvents(events, expectedId);
  if (!events.length || events[0].type !== "tarefa.criada") throw taskError("EVENT_CHAIN_CORRUPT", "Primeiro evento deve ser tarefa.criada.");
  let status = "criada";
  const historicas = [];
  for (let index = 1; index < events.length; index += 1) {
    const event = events[index];
    if (event.type === "tarefa.reescopo") {
      if (event.payload.estado_operacional !== status) {
        throw taskError("EVENT_CHAIN_CORRUPT", `Reescopo no evento ${event.seq} declara estado '${event.payload.estado_operacional}', esperado '${status}'.`);
      }
      continue;
    }
    if (event.type !== "tarefa.transicao" || event.payload.estado_anterior !== status) {
      throw taskError("EVENT_CHAIN_CORRUPT", `Cadeia descontinua no evento ${event.seq}: esperado partir de '${status}'.`);
    }
    if (!NEXT[status]?.has(event.payload.estado_destino)) {
      historicas.push({ seq: event.seq, de: status, para: event.payload.estado_destino });
    }
    status = event.payload.estado_destino;
  }
  return { status, headHash: events.at(-1).hash, updatedAt: events.at(-1).at, transicoesHistoricas: historicas };
}

function nextId(root) {
  const numbers = fs.existsSync(root) ? fs.readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory() && TASK_ID.test(entry.name)).map((entry) => Number(entry.name.slice(2))) : [];
  return `T-${String((numbers.length ? Math.max(...numbers) : 0) + 1).padStart(3, "0")}`;
}
function writeAtomic(file, text) { const temporary = `${file}.tmp-${crypto.randomUUID()}`; fs.writeFileSync(temporary, text, { encoding: "utf8", flag: "wx", mode: 0o600 }); fs.renameSync(temporary, file); }
function appendEvent(directory, event) {
  const slug = event.type.replace(/[^a-z0-9]+/g, "-");
  const file = path.join(directory, "eventos", `${String(event.seq).padStart(6, "0")}-${slug}.md`);
  fs.writeFileSync(file, renderEvent(event), { encoding: "utf8", flag: "wx", mode: 0o600 });
}


// Consulta por estado. Nao existia, e a ausencia era o que impedia qualquer despertar
// automatico: nada no repositorio sabia responder "o que esta esperando trabalho".
function listTasks(root, options = {}) {
  const raiz = raizAbsoluta(root);
  if (!fs.existsSync(raiz)) return [];
  const filtro = options.status ? new Set([].concat(options.status)) : null;
  const saida = [];
  for (const nome of fs.readdirSync(raiz).sort()) {
    if (!TASK_ID.test(nome)) continue;
    let tarefa;
    try { tarefa = readTask(root, nome); }
    catch (error) { saida.push({ id: nome, status: null, erro: error.message }); continue; }
    const meta = tarefa.projection.metadata;
    if (filtro && !filtro.has(tarefa.state.status)) continue;
    saida.push({
      id: nome,
      status: tarefa.state.status,
      papel: meta.papel,
      lab: meta.lab || null,
      classe: meta.classe || null,
      prioridade: meta.prioridade === undefined ? null : Number(meta.prioridade),
      criterio_de_morte: meta.criterio_de_morte || null,
      isencao_criterio_de_morte: meta.isencao_criterio_de_morte || null,
      titulo: projectionFields(taskDirectory(root, nome), nome).title,
      atualizado_em: tarefa.state.updatedAt,
      eventos: tarefa.events.length,
      ator_montagem: atorDe(tarefa.events, "contexto_pronto"),
      // OP-222: enquanto a montagem ainda nao chegou a `contexto_pronto`, o evento de
      // entrada e a unica identidade disponivel. Projeta-la impede que dois atores
      // recebam a mesma pasta e disputem um bundle que, por contrato, precisa nascer vazio.
      ator_montagem_em_curso: tarefa.state.status === "montando_contexto"
        ? atorDe(tarefa.events, "montando_contexto")
        : null,
      // QUANDO a montagem em curso comecou. `montando_contexto` e a unica faixa de trabalho
      // sem lease — a de mutacao nao vale aqui, e a claim lease so nasce em `reivindicada` —,
      // entao nao ha expiracao que devolva a pasta se o dono morrer no meio. Sem este campo
      // o despertar nao tinha como distinguir "montagem viva" de "montagem abandonada em
      // agosto", e T-078 ficou parada desde 2026-08-25 sem que nada a reclamasse.
      inicio_montagem_em_curso: tarefa.state.status === "montando_contexto"
        ? ultimaTransicaoPara(tarefa.events, "montando_contexto")?.at || null
        : null,
      // Origem filtrada: depois de uma devolucao (OP-077), a transicao mais recente para
      // `resultado_entregue` e a do integrador. Sem o filtro, `ator_entrega` vira ele, e o
      // executor real deixa de ser barrado por "quem entregou nao revisa".
      // OP-406: conjunto. A recusa na transicao chega tarde -- o agente ja trabalhou.
      ator_entrega: executoresDe(tarefa.events),
      // OP-220: conjunto, nao singular. `despertar.js` filtra a selecao sobre este
      // campo; singular, ele so excluia quem julgou por ULTIMO -- a mesma cegueira
      // das trancas, um andar acima.
      ator_revisao: atoresDe(tarefa.events, "em_revisao"),
      // Quem FECHOU o degrau de merito, que nem sempre e quem o abriu. Sem este campo o
      // despertar serviria a ordem de integrador a quem acabou de afirmar que o merito esta
      // julgado — medido em T-069 (OP-219), com agente-3 abrindo e agente-1 fechando.
      //
      // CONJUNTO desde 2026-08-26, pela mesma razao de `ator_revisao` duas linhas acima e
      // com o mesmo defeito medido: singular, o campo so lembrava de quem fechou por ULTIMO,
      // enquanto `exigirSeparacao` compara contra o conjunto de TODAS as voltas. A seleção
      // oferecia a tarefa a quem fechou a volta 1 e a transicao estourava depois — barato
      // antes, caro agora, porque a faixa oferecida ja inclui a montagem inteira.
      ator_merito: atoresDe(tarefa.events, "em_conformidade", "em_revisao"),
      // Quem BLOQUEOU o merito tambem julgou, mesmo quando outro ator abriu o degrau.
      // Sem este conjunto T-094 oferecia o proprio conserto a quem acabara de sustentar o
      // bloqueio, e a porta so falhava depois do trabalho (OP-466).
      ator_bloqueio_merito: atoresDe(tarefa.events, "bloqueada", "em_revisao"),
      // Quem devolveu por defeito formal. Sem este campo o despertar serviria a ordem de
      // conserto ao proprio integrador que a devolveu, e a recusa so apareceria na transicao.
      ator_devolucao: atoresDe(tarefa.events, "devolvida"),
      origem_reivindicacao: ultimaTransicaoPara(tarefa.events, "reivindicada")?.payload?.estado_anterior || null,
      transicoes_historicas: tarefa.state.transicoesHistoricas || [],
      lease: leaseAtiva(taskDirectory(root, nome)),
    });
  }
  return saida;
}

// Lease viva significa que alguem esta com a tarefa agora. O despertar precisa saber disso
// para nao entregar a mesma tarefa a dois agentes.
function leaseAtiva(directory) {
  const arquivo = path.join(directory, "lease", "lease.md");
  if (!fs.existsSync(arquivo)) return null;
  const texto = fs.readFileSync(arquivo, "utf8");
  const expira = (texto.match(/^expira_em:\s*(\S+)/m) || [])[1];
  const owner = (texto.match(/^owner:\s*(\S+)/m) || [])[1];
  if (!expira) return null;
  const viva = Date.parse(expira) > Date.now();
  return viva ? { owner, expira_em: expira } : null;
}

// ---------------- item 3: separacao executor x critico ----------------
// O ator de cada transicao fica no evento. Sem isso nao ha como checar a separacao — e a
// checagem e o ponto: rodando sozinho, o mesmo agente executa e aprova a propria entrega,
// que foi exatamente o vicio declarado em research/entregas/REVISAO-T008-T015.md.
// `estadoOrigem` existe porque `resultado_entregue` passou a ter DUAS portas de entrada com
// OP-077: a entrega normal (`executando ->`) e a devolucao por defeito formal
// (`em_conformidade ->`). Varrendo so pelo destino, esta funcao devolve a transicao MAIS
// RECENTE — e depois de uma devolucao essa e a do integrador, nao a do executor.
//
// Medido em 2026-08-15, com o roundtrip completo: sem o filtro, o executor que entregou
// conseguia "devolver" a propria entrega passando-se por integrador, porque a guarda comparava
// o ator contra o INTEGRADOR da devolucao anterior. Mesmo engano em `ator_entrega`, que e o
// campo com que `despertar.js` impede "quem entregou revisa".
function atorDe(eventos, estadoDestino, estadoOrigem = null) {
  for (let i = eventos.length - 1; i >= 0; i -= 1) {
    const e = eventos[i];
    if (e.type !== "tarefa.transicao" || e.payload.estado_destino !== estadoDestino) continue;
    if (estadoOrigem && e.payload.estado_anterior !== estadoOrigem) continue;
    return e.payload.ator || null;
  }
  return null;
}

// OP-220: `atorDe` devolve o ator MAIS RECENTE, e isso e o certo para o EXECUTOR --
// quem entregou por ultimo e quem responde pela entrega viva. Mas e cego para as
// trancas de separacao, que sao POR TAREFA e nao por volta: a partir da segunda
// devolucao, o critico e o integrador da volta 1 saem do escopo e passam a poder
// executar o conserto que eles proprios exigiram. Medido em root temporario: com
// critico B / integrador C na volta 1 e E / F na volta 2, `B` entrava em
// `devolvida -> reivindicada` e a tarefa saia de devolvida.
//
// Mesma varredura, acumulando em vez de retornar no primeiro acerto. A ordem e a
// dos eventos (mais antigo primeiro), e duplicatas somem -- o mesmo ator julgando
// duas voltas conta uma vez.
function atoresDe(eventos, estadoDestino, estadoOrigem = null) {
  const vistos = [];
  for (const e of eventos) {
    if (e.type !== "tarefa.transicao") continue;
    const devolucaoLegada = estadoDestino === "devolvida"
      && !estadoOrigem
      && e.payload.estado_anterior === "em_conformidade"
      && e.payload.estado_destino === "resultado_entregue";
    if (!devolucaoLegada && e.payload.estado_destino !== estadoDestino) continue;
    if (!devolucaoLegada && estadoOrigem && e.payload.estado_anterior !== estadoOrigem) continue;
    const ator = e.payload.ator || null;
    if (ator && !vistos.includes(ator)) vistos.push(ator);
  }
  return vistos;
}

// OP-435/OP-442: a assinatura da entrega pode ser feita por procuracao depois que a lease
// venceu. Nesse caso quem reivindicou continua sendo executor, ainda que outro ator grave
// `executando -> resultado_entregue`. A separacao precisa lembrar ambos; confiar somente no
// assinante permitiria ao autor real julgar o proprio merito e atestar o proprio rito.
function executoresDe(eventos) {
  return [...new Set([
    ...atoresDe(eventos, "reivindicada"),
    // T-273: quem entrou por `contexto_pronto -> executando` nao deixa evento em `reivindicada` e e executor.
    ...atoresDe(eventos, "executando", "contexto_pronto"),
    ...atoresDe(eventos, "resultado_entregue", "executando"),
  ])];
}

function ultimaTransicaoPara(eventos, estadoDestino) {
  for (let i = eventos.length - 1; i >= 0; i -= 1) {
    const evento = eventos[i];
    if (evento.type === "tarefa.transicao" && evento.payload.estado_destino === estadoDestino) return evento;
  }
  return null;
}

// `contexto_pronto` e `reivindicada` gravam QUEM MONTOU o bundle. Desde a aposentadoria do
// papel `montador-contexto` (2026-08-25) montar deixou de ser papel e virou o passo 0 do
// papel que executa, entao esse ator e, na rota normal, o proprio executor. O registro
// continua: proveniencia nao depende de haver exclusao para defender.
//
// `montando_contexto` entrou na lista no mesmo dia, ao ser medido que sem ele a guarda nova
// era teatro: o congelamento do bundle acontece INTEIRO dentro de `montando_contexto`
// (`agente-cientifico.md` §0.7 -- "so entao a tarefa transiciona"), e barrar so em
// `contexto_pronto` deixava o julgador escolher todas as fontes e um terceiro ator assinar
// por ele. Pior, `ator_montagem` passava a projetar o assinante, e o ledger gravava o
// montador errado.
// T-177 — quais arquivos guardados por ancora mudaram desde que ESTA tarefa comecou a
// executar. Nao depende de `git` (o portao nao pode ficar mudo quando um subprocesso falha),
// roda em qualquer raiz e e testavel sem montar repositorio.
//
// T-196 (OP-701) — ate aqui o sinal era SO o mtime contra a ULTIMA entrada em `executando`, e
// o comentario dizia que ele "nao erra para o lado de dispensar". Errava, por duas rotas
// medidas em RC-T-177-r2 e reproduzidas pelos testes `T-196 rota A/B` de
// `research/testes/catraca-normativa.test.js`:
//   rota A — `fs.utimesSync` rebobina o mtime de um arquivo editado de verdade, e o portao
//            ficava mudo (exit 0 com uma linhagem);
//   rota B — edicao na rodada 1, `devolvida`, reexecucao sem retocar: a janela reabria na
//            rodada 2 e esquecia a edicao, sem adversario nenhum.
// O conserto tem as duas metades que a OP nomeia:
//   (1) CONTEUDO: a entrada em `reivindicada` e em `executando` grava `ancorados_sha256`, o
//       sha256 de cada arquivo de ARQUIVOS_ANCORADOS; na transicao, arquivo cujo digest atual
//       difere da PRIMEIRA fotografia gravada conta como tocado, qualquer que seja o mtime;
//   (2) JANELA QUE NAO ESQUECE: a janela de mtime comeca na PRIMEIRA entrada em `reivindicada`
//       ou `executando` da tarefa inteira, e nao na ultima. Nenhuma volta anterior passou por
//       `concluida`, entao nenhuma edicao anterior foi julgada com quorum: esquece-la e dispensar.
// O mtime continua valendo como sinal adicional (tocado = mtime na janela OU digest diferente),
// porque e o unico sinal que alcanca tarefa cuja primeira entrada e anterior a T-196 e nao tem
// fotografia.
//
// O LIMITE, dito sem eufemismo: (a) os dois sinais sao APROXIMACAO POR CIMA — acusam mudanca
// feita por OUTRA tarefa dentro da janela, e a janela agora e mais longa; erram para o lado
// de cobrar, que e o seguro; (b) tarefa cuja primeira entrada nao gravou fotografia (anterior
// a T-196) so tem o mtime, e para ela a rota A continua aberta; (c) edicao feita ANTES da
// primeira `reivindicada` (durante a montagem) entra na propria fotografia e nao e vista por
// nenhum dos dois sinais. Nao ha, portanto, afirmacao de que o sinal nunca dispensa.
function fotografiaAncorados(projectRoot) {
  return ARQUIVOS_ANCORADOS.map((rel) => {
    let digest = "ausente";
    try { digest = sha256(fs.readFileSync(path.join(projectRoot, rel))); } catch {}
    return `${encodeURIComponent(rel)}=${digest}`;
  }).join(";");
}

function arquivosNivel3Tocados(projectRoot, desdeISO, fotografia = "") {
  const desde = Date.parse(desdeISO || "");
  if (!Number.isFinite(desde)) return null;
  const antes = parsePares(fotografia);
  const agora = antes.size ? parsePares(fotografiaAncorados(projectRoot)) : new Map();
  return ARQUIVOS_ANCORADOS.filter((rel) => {
    if (antes.has(rel) && antes.get(rel) !== agora.get(rel)) return true;
    try { return fs.statSync(path.join(projectRoot, rel)).mtimeMs > desde; } catch { return false; }
  });
}

// T-196: o inicio da janela e a fotografia de referencia, ambos da PRIMEIRA vez, nunca da ultima.
function janelaNivel3(eventos) {
  const entradas = eventos.filter((e) => e.type === "tarefa.transicao" && (e.payload.estado_destino === "reivindicada" || e.payload.estado_destino === "executando"));
  return { desde: entradas[0]?.at || null, fotografia: entradas.find((e) => e.payload.ancorados_sha256)?.payload.ancorados_sha256 || "" };
}

// A cobranca em si. Estreita de proposito: so em `concluida`, so em raiz que E copia do
// repositorio, e so quando algum arquivo guardado por ancora mudou na janela de execucao.
// Tarefa que nao toca nivel 3 transiciona como sempre transicionou — e ha teste para isso.
// Conta so as linhagens que carregam PAPEL (achado 2 de RC-T-176: contar qualquer transicao
// dizia ATINGIDO com tres montagens sucessivas) e soma o ator desta transicao, que ainda nao
// tem evento no disco.
function exigirQuorumNivel3(root, id, eventos, previous, status, ator) {
  if (status !== "concluida") return null;
  const projectRoot = path.resolve(raizAbsoluta(root), "..", "..");
  if (!noEscopo(projectRoot)) return null;
  const janela = janelaNivel3(eventos);
  const tocados = arquivosNivel3Tocados(projectRoot, janela.desde, janela.fotografia);
  if (!tocados || !tocados.length) return { cobrado: false, tocados: tocados || [] };
  const exigido = NIVEIS[3].quorum;
  const { linhagens, papeis } = linhagensDaTarefa(projectRoot, id, { comPapel: true, extras: [{ ator, estadoAnterior: previous, estadoDestino: status }] });
  if (linhagens.length < exigido) {
    throw taskError("QUORUM_N3_INSUFICIENTE", `${id} tocou ${tocados.length} arquivo(s) guardado(s) por ancora de nivel 3 (${tocados.join(", ")}) durante a execucao, e o nivel 3 exige ${exigido} linhagens independentes entre executor, critico e integrador. Contadas ${linhagens.length}: [${linhagens.join(" | ")}] (executor: ${papeis.executor?.join(" | ") || "AUSENTE"}; critico: ${papeis.critico?.join(" | ") || "AUSENTE"}; integrador: ${papeis.integrador?.join(" | ") || "AUSENTE"}). Rotulo distinto nao basta: 'sub-agente-1-x' e 'agente-1' sao a MESMA linhagem. Confira com 'node research/ferramentas/catraca-normativa.js quorum --id ${id}'.`);
  }
  return { cobrado: true, tocados, linhagens };
}

const EXIGEM_ATOR = new Set(["montando_contexto", "contexto_pronto", "reivindicada", "executando", "resultado_entregue", "em_revisao", "em_conformidade", "devolvida", "concluida", "falhou"]);

// Tres exclusoes, e cada uma tem uma razao propria:
//
//   critico     != executor    ninguem julga o merito do que produziu;
//   integrador  != executor    ninguem atesta o rito do que produziu;
//   integrador  != critico     merito e rito sao eixos independentes e nao saem do mesmo
//                              ator: dois pareceres do mesmo ator sao um parecer escrito
//                              duas vezes. Condicoes 3 e 4 de AGENTS.md secao 2.5.
//
// `executor != montador` foi APOSENTADA junto com o papel, e o que entrou no lugar e a
// regra inversa: **a montagem herda as exclusoes da execucao**. Quem nao pode executar a
// tarefa tambem nao pode montar o bundle dela. Sem esta linha um julgador escolheria as
// fontes do conserto do proprio veredito e so seria barrado um estado depois, com o bundle
// ja congelado — o mesmo vicio de antes, mudado de porta.
//
// O que estas exclusoes NAO dao: um segundo ataque ao merito. O integrador confere rito, e
// o papel dele proibe julgar merito. A condicao 3 e um refutador so — decisao registrada em
// research/governanca/DEC-005-quorum-e-um-refutador-mais-um-auditor.md.
function exigirSeparacao(eventos, status, ator, previous) {
  if (!EXIGEM_ATOR.has(status)) return;
  if (!String(ator || "").trim()) {
    throw taskError("ATOR_OBRIGATORIO", `Transicao para ${status} exige --ator: sem identidade nao ha como conferir a separacao entre executor, critico e integrador.`);
  }
  // OP-220: TODAS as voltas, nao so a corrente. A separacao de AGENTS.md 2.5 e de
  // PAPEIS.md e por TAREFA -- a volta 2 e conserto da volta 1, nao obra nova.
  const devolvedores = atoresDe(eventos, "devolvida");
  const criticoAbriu = atoresDe(eventos, "em_revisao");
  const criticoFechou = atoresDe(eventos, "em_conformidade", "em_revisao");
  // Quem saiu por `em_conformidade -> bloqueada` (a aresta de OP-354) julgou o rito, achou o
  // defeito e o nomeou. Ate esta linha ele nao era registrado como julgador em lugar nenhum:
  // o fluxo lhe oferecia montar e executar o conserto do defeito que ele mesmo apontou, e
  // com a montagem virando etapa 0 isso deixou de ter um segundo ator no meio.
  const bloquearamNoRito = atoresDe(eventos, "bloqueada", "em_conformidade");
  const bloquearamNoMerito = atoresDe(eventos, "bloqueada", "em_revisao");
  const julgadoresDaEntrega = [...devolvedores, ...criticoAbriu, ...criticoFechou,
    ...bloquearamNoRito, ...bloquearamNoMerito];
  // Montar e o passo 0 de executar: quem esta barrado de executar ja e barrado aqui, antes
  // de gastar a montagem. O executor de voltas anteriores NAO e barrado — remontar o
  // contexto do proprio conserto passou a ser exatamente o trabalho dele.
  //
  // As DUAS portas da montagem, e a ordem entre elas e o ponto: `montando_contexto` e onde o
  // trabalho acontece, e e ali que o julgador tem de parar. `contexto_pronto` e so a
  // assinatura, e ali a exigencia extra e de CONTINUIDADE — quem assina e quem montou. Sem
  // a segunda, o julgador montava e pedia a um terceiro que carimbasse.
  if (status === "montando_contexto" || status === "contexto_pronto") {
    if (julgadoresDaEntrega.includes(ator)) {
      throw taskError("SEPARACAO_VIOLADA", `${ator} julgou esta tarefa (abriu ou fechou o merito, devolveu ou bloqueou pelo rito) e nao pode montar o contexto do conserto: montar e o passo 0 de executar, e quem julga nao executa dentro do proprio veredito (research/governanca/PAPEIS.md, segregacao minima).`);
    }
    if (status === "contexto_pronto") {
      const montou = atorDe(eventos, "montando_contexto");
      if (montou && montou !== ator) {
        throw taskError("SEPARACAO_VIOLADA", `${montou} montou este bundle e ${ator} esta assinando por ele. Quem assina 'contexto_pronto' e quem montou: assinatura de terceiro apagaria a proveniencia da selecao de fontes, que e o unico controle que sobrou no lugar de 'executor != montador'.`);
      }
    }
    return;
  }
  // Excecao de separacao da devolucao (T-070), medida antes de ser escrita: com `devolvida`
  // instalada e sem esta excecao, o roundtrip barrou o EXECUTOR ORIGINAL em
  // `devolvida -> reivindicada` com SEPARACAO_VIOLADA e a mensagem "entregou esta tarefa e
  // nao pode julga-la" — que e a regra certa aplicada ao ato errado. Consertar o defeito
  // formal que o integrador nomeou nao e julgar a propria entrega: e refaze-la. Barrar ali
  // deixaria a tarefa devolvida sem ninguem que pudesse move-la, que e o mesmo livelock que
  // `bloqueada` existe para evitar.
  //
  // O que a excecao NAO afrouxa, e a mesma medicao mostrou que sem estas duas linhas ambos
  // passavam: quem DEVOLVEU (integrador) e quem deu o PARECER (critico) continuam barrados.
  // Executar dentro do proprio veredito e o vicio original — o integrador consertaria o
  // defeito que ele mesmo nomeou, e ninguem conferiria o conserto.
  if (status === "reivindicada") {
    if (previous === "contexto_pronto") {
      const montou = atorDe(eventos, "contexto_pronto");
      if (montou && montou !== ator) {
        throw taskError("SEPARACAO_VIOLADA", `${montou} montou e assinou este bundle; ${ator} nao pode reivindicar a execucao. Desde a aposentadoria de montador-contexto, montar e a etapa 0 do mesmo agente-cientifico que executa.`);
      }
    }
    if (julgadoresDaEntrega.includes(ator)) {
      throw taskError("SEPARACAO_VIOLADA", `${ator} julgou esta tarefa (abriu ou fechou o merito, ou devolveu pelo rito) e nao pode reivindicar o conserto. Quem julga nao executa dentro do proprio veredito (research/governanca/PAPEIS.md, segregacao minima).`);
    }
    return;
  }
  if (status === "executando") {
    // T-273: a aresta direta `contexto_pronto -> executando` herda a guarda de continuidade do ramo
    // `reivindicada` (quem executa e quem assinou o bundle) e a endurece: signatario ausente do
    // historico RECUSA, em vez de passar como no ramo `reivindicada` (`montou && ...`). Quem nao tem
    // signatario registrado usa a rota longa, que ja existia.
    if (previous === "contexto_pronto") {
      const montou = atorDe(eventos, "contexto_pronto");
      if (!montou || montou !== ator) {
        throw taskError("SEPARACAO_VIOLADA", `${montou || "ninguem registrado"} assinou este bundle; ${ator} nao pode entrar em executando por contexto_pronto -> executando. Quem executa e quem montou (PAPEIS.md secao 8); os demais atores usam contexto_pronto -> reivindicada, que continua recusando o terceiro.`);
      }
    }
    if (julgadoresDaEntrega.includes(ator)) {
      throw taskError("SEPARACAO_VIOLADA", `${ator} julgou esta tarefa (abriu ou fechou o merito, ou devolveu pelo rito) e nao pode executa-la. A separacao vale tambem depois que outro ator deu o degrau de reivindicacao.`);
    }
    return;
  }
  // A entrada NORMAL em `resultado_entregue` (`executando` -> `resultado_entregue`) e sempre
  // o proprio executor gravando a si mesmo: nao ha quem excluir ainda. Mas OP-077 abriu uma
  // segunda porta de entrada, `em_conformidade` -> `resultado_entregue` (devolucao por
  // defeito formal), e ali `ator` e o revisor-integrador, nao o executor — e o executor da
  // RODADA ANTERIOR e exatamente quem a checagem abaixo tem de barrar: sem isto, o proprio
  // executor poderia "devolver" a propria entrega se passando por integrador.
  if (status === "resultado_entregue" && previous !== "em_conformidade") return;
  // OP-406, medido ao vivo em T-085: com a leitura singular, o executor da rodada 1
  // fechava `em_conformidade -> concluida` -- terminal, e a condicao 4 de AGENTS.md 2.5 --
  // sobre uma entrega cujas secoes 1-3 e 5-7 eram o proprio resultado.md dele, byte a byte.
  // A excecao de T-070 nao e afetada: ela retorna ANTES desta linha, entao o executor
  // continua podendo consertar o que o integrador devolveu. Medido: 71/71 na suite.
  const executores = executoresDe(eventos);
  // O merito tem DOIS degraus, e ate OP-219 a exclusao lia so o primeiro. Quem entra em
  // `em_revisao` abre o parecer; quem fecha `em_revisao -> em_conformidade` AFIRMA que o
  // merito esta julgado — e essa afirmacao e o ato que a condicao 3 de AGENTS.md 2.5 mede.
  // Quando os dois nao coincidem, o segundo carimbava o veredito sem que porta nenhuma o
  // registrasse como critico, e seguia elegivel a receber a ordem de `concluida` da MESMA
  // tarefa: um ator, os dois eixos, quorum de um.
  //
  // Medido em T-069 (OP-219): evento 000008 `resultado_entregue -> em_revisao` por agente-3,
  // evento 000009 `em_revisao -> em_conformidade` por agente-1, `RC-T-069` com
  // `ator: agente-3` — e o despertar seguinte oferecendo `revisor-integrador` a agente-1.
  const juizesDeMerito = [...atoresDe(eventos, "em_revisao"),
                          ...atoresDe(eventos, "em_conformidade", "em_revisao")];
  if (executores.includes(ator)) {
    throw taskError("SEPARACAO_VIOLADA", `${ator} entregou esta tarefa e nao pode julga-la. Merito e conformidade exigem ator distinto do executor (research/governanca/protocolos/revisao-critica.md secao 5).`);
  }
  // So `concluida` exige o terceiro ator. `em_conformidade` e o critico FECHANDO o proprio
  // parecer e passando a bola — proibi-lo ali deixaria a tarefa sem ninguem que pudesse
  // move-la, que foi o que a primeira versao desta regra fez.
  if ((status === "concluida" || status === "devolvida") && juizesDeMerito.includes(ator)) {
    throw taskError("QUORUM_INSUFICIENTE", `${ator} julgou o merito desta tarefa (abriu ou fechou o degrau em_revisao) e nao pode tambem julgar o rito (atestar a conformidade ou devolver por defeito formal). As condicoes 3 e 4 de AGENTS.md secao 2.5 exigem que merito e rito venham de atores distintos, nenhum deles o executor.`);
  }
  // A regra acima corre numa direcao so — impede que o CRITICO vire integrador. A direcao
  // inversa nao tinha guarda nenhuma, e e a que a fila percorre depois de uma devolucao:
  // fechada a volta, os dois papeis sao escolhidos de novo, e nada lembrava quem tinha
  // devolvido. `DESPERTAR.md` secao 1 ja dizia "o critico nunca coincide com o integrador";
  // aqui o codigo alcanca a norma escrita, nao o contrario.
  //
  // Medido tres vezes antes de ser escrito, em tres pares ator/tarefa distintos: agente-3 em
  // T-040 (evento 000012), agente-2 em T-050 (evento 000012, 7m41s depois da propria
  // devolucao) e agente-1 em T-062 (evento 000012, por `despertar --reservar`, que ainda
  // sobrescreveu `ator_revisao`). Nas tres o despertar ofereceu `revisor-critico` a quem
  // acabara de devolver como integrador, e nas tres o agente parou e levou a tarefa a
  // `bloqueada` em vez de carimbar o proprio veredito — a separacao so se manteve porque
  // quem recebeu a ordem a recusou a mao.
  //
  // A peca 1 de `OP-111` pedia um campo `ator_conformidade` para o filtro poder existir.
  // `ator_devolucao` (T-070) ja e esse campo: a unica saida VIVA de `em_conformidade` para
  // um estado nao-terminal e `devolvida`, entao quem devolveu e exatamente quem julgou o
  // rito e continua no jogo. O que faltava era ler o campo.
  //
  // Limite conhecido, declarado e nao silenciado: a guarda tranca `em_revisao`, que e o
  // degrau em que o papel de critico se reivindica e o unico que o `despertar --reservar`
  // atravessa. Um ator que encontrasse a tarefa JA em `em_revisao` por mao de terceiro ainda
  // poderia fecha-la em `em_conformidade`; fechar tambem esse degrau exigiria decidir o que
  // fazer quando o critico da volta anterior e o unico ator restante, e isso nao foi medido.
  // OP-220: quem devolveu em QUALQUER volta nao da o parecer de merito da seguinte.
  // Singular, o integrador da volta 1 podia ser o critico da volta 3.
  const devolveram = atoresDe(eventos, "devolvida");
  if (status === "em_revisao" && devolveram.includes(ator)) {
    throw taskError("SEPARACAO_VIOLADA", `${ator} devolveu esta tarefa por defeito formal (rito) e nao pode dar o parecer de merito da volta seguinte. O critico nunca coincide com o integrador (research/governanca/DESPERTAR.md secao 1): julgar o merito do conserto que voce mesmo exigiu tornaria decorativos o parecer e a propria devolucao. Aguarda ator distinto do executor e de ${ator}.`);
  }
}

// Z-018: `propor.js` e `planejar.js` cortavam o titulo com `.slice(0, 120)` cru. O corte caia
// no meio da palavra e nao deixava marca, entao titulo truncado ficava indistinguivel de
// titulo completo — medido em `T-120`, que perdeu o " A e sob Q" final, exatamente a metade
// que nomeia as duas estatisticas comparadas, enquanto o log de confirmacao de `propor.js`
// registrava o titulo inteiro. Aqui o corte volta ate o ultimo espaco e assina com "…", de
// modo que quem le sabe que ha texto fora. O teto NAO mudou e nao e validado em lugar nenhum:
// `createTask` continua aceitando titulo de qualquer tamanho, e ha tarefas de 121 a 127
// caracteres criadas por outro caminho. Palavra unica maior que o teto cai no corte duro,
// porque nao ha fronteira para respeitar.
function tituloDeTarefa(titulo, max = 120) {
  const t = String(titulo || "").trim();
  if (t.length <= max) return t;
  const janela = t.slice(0, max - 1);
  const corte = janela.lastIndexOf(" ");
  const base = corte > 0 ? janela.slice(0, corte) : janela;
  return `${base.replace(/[\s,;:.\-]+$/, "")}…`;
}

async function createTask(root, input, options = {}) {
  const base = raizAbsoluta(root); fs.mkdirSync(base, { recursive: true });
  const allocatorDir = path.join(base, ".criacao-lease");
  const lease = await acquireLease(allocatorDir, { owner: options.owner, waitMs: options.waitMs ?? 5_000, ttlMs: options.ttlMs });
  try {
    const id = ensureId(input.id || nextId(base)); const directory = taskDirectory(base, id);
    const title = String(input.title || "").trim(), role = String(input.role || "").trim();
    const objective = String(input.objective || input.title || "").trim(), instructions = String(input.instructions || "").trim();
    const authorship = String(input.authorship || "Guilherme Farias Lima").trim();
    if (!title || !role || !objective || !instructions || !authorship) throw taskError("INVALID_ARGUMENT", "title, role, objective, instructions e authorship sao obrigatorios.");
    // O de-para de `research/ferramentas/papeis.js` existe para LER historia, nao para escrever mais dela: as
    // 30 tarefas que gravaram `papel: montador-contexto` sao registro datado e ficam como
    // estao, mas tarefa NOVA nasce com papel vivo. Sem esta porta o validador nao pega —
    // ele passou a aceitar papel aposentado justamente por causa daquelas 30.
    if (papelAposentado(role)) throw taskError("PAPEL_APOSENTADO", `Papel '${role}' foi aposentado e nao recebe tarefa nova. Veja research/ferramentas/papeis.js e research/governanca/PAPEIS.md para o papel que absorveu o trabalho.`);

    // Criterio de morte na PORTA de criacao, e nao so no planejador. Enquanto a exigencia
    // viveu apenas em planejar.js, o caminho direto (`tarefas.js create`) criou 7 tarefas sem
    // criterio nenhum — e os papeis `planejador` e `diretor` afirmavam, por escrito, que "a
    // ferramenta recusa sem". Duas portas, uma tranca.
    //
    // A isencao existe porque trabalho de plataforma as vezes nao tem medicao que o faca
    // falhar: migrar um arquivo verbatim ou consertar um caminho quebrado ou funciona ou nao.
    // Mas ela e NOMEADA e vai para o evento de criacao — isento com motivo e auditavel;
    // isento em silencio e o defeito que esta guarda existe para impedir.
    const classe = String(input.classe || "pesquisa").trim();
    if (!CLASSES.has(classe)) throw taskError("INVALID_ARGUMENT", `classe deve ser ${[...CLASSES].join(" | ")}.`);
    const prioridade = input.prioridade === undefined || input.prioridade === null || input.prioridade === ""
      ? PRIORIDADE_PADRAO
      : Number(input.prioridade);
    if (!Number.isInteger(prioridade) || prioridade < PRIORIDADE_MIN || prioridade > PRIORIDADE_MAX) {
      throw taskError("INVALID_ARGUMENT", `prioridade deve ser inteiro de ${PRIORIDADE_MIN} a ${PRIORIDADE_MAX} (menor e atendida antes).`);
    }
    const morte = String(input.morte || input.deathCriterion || "").trim().split(/\r?\n/).join(" ");
    const isencaoMorte = String(input.isencaoMorte || "").trim().split(/\r?\n/).join(" ");
    if (!morte && !isencaoMorte) {
      throw taskError("SEM_CRITERIO_DE_MORTE", "Toda tarefa declara a medicao que a faz falhar: passe --morte '<medicao>'. Sem isso a tarefa nunca termina, que e a falha do loop legado. Se este trabalho genuinamente nao tem criterio, use --isencao-morte '<por que nao tem>' — a isencao fica no evento de criacao e aparece na retrospectiva.");
    }
    if (isencaoMorte && isencaoMorte.length < 20) throw taskError("SEM_CRITERIO_DE_MORTE", "--isencao-morte precisa dizer POR QUE esta tarefa nao tem medicao que a faca falhar, com ao menos 20 caracteres.");
    fs.mkdirSync(directory);
    for (const subdir of ["bundle", "outbox", "lease", "eventos"]) fs.mkdirSync(path.join(directory, subdir));
    try {
      const at = input.at || new Date().toISOString(); if (!Number.isFinite(Date.parse(at))) throw taskError("INVALID_ARGUMENT", "Timestamp invalido.");
      // `lab` liga a tarefa a uma pesquisa aberta. Tarefa sem lab e legitima — trabalho
      // de plataforma nao pertence a lab nenhum — mas so tarefa COM lab conta para decidir
      // se aquele lab ficou sem trabalho e precisa de diretor.
      const state = { id, title, role, objective, instructions, authorship, lab: input.lab ? String(input.lab).trim() : null, classe, prioridade, morte, isencaoMorte, status: "criada", createdAt: at, updatedAt: at };
      writeAtomic(path.join(directory, "tarefa.md"), renderTask(state));
      // OP-343: `lab` so vivia na projecao (`tarefa.md`), nunca no evento — sem superficie
      // canonica que responda "de que lab e esta tarefa" quando a projecao falta ou diverge.
      // Gravar aqui e aditivo (so entra quando `--lab` foi passado) e nao migra tarefas ja
      // criadas: o vinculo delas, quando ausente, continua sem nascer em lugar nenhum.
      const event = { version: 1, taskId: id, seq: 1, eventId: input.eventId || crypto.randomUUID(), at, type: "tarefa.criada", payload: { titulo: title, papel: role, ...(state.lab ? { lab: state.lab } : {}), classe, prioridade: String(prioridade), ...(morte ? { criterio_de_morte: morte } : {}), ...(isencaoMorte ? { isencao_criterio_de_morte: isencaoMorte } : {}), objetivo_sha256: sha256(objective), instrucoes_sha256: sha256(instructions), motivo: "Tarefa criada." }, prevHash: null };
      event.hash = eventHash(event); appendEvent(directory, event);
      return { directory, event, state };
    } catch (error) { fs.rmSync(directory, { recursive: true, force: true }); throw error; }
  } finally { releaseLease(allocatorDir, lease.token); }
}

function readTask(root, id) {
  const directory = taskDirectory(root, id); const events = readEvents(directory); const reduced = reduceEvents(events, id);
  const parsed = parseMarkdownFile(path.join(directory, "tarefa.md"));
  if (!parsed.metadata || parsed.metadata.tipo_documento !== "operacao.tarefa" || parsed.metadata.tarefa_id !== id || parsed.metadata.estado_operacional !== reduced.status) throw taskError("PROJECTION_MISMATCH", `tarefa.md diverge dos eventos de ${id}.`);
  return { directory, events, state: { ...parsed.metadata, id, status: reduced.status, updatedAt: reduced.updatedAt, transicoesHistoricas: reduced.transicoesHistoricas }, projection: parsed };
}

function projectionFields(directory, id) {
  const projection = parseMarkdownFile(path.join(directory, "tarefa.md"));
  const meta = projection.metadata;
  if (!meta || meta.tipo_documento !== "operacao.tarefa" || meta.tarefa_id !== id) throw taskError("PROJECTION_CORRUPT", `tarefa.md invalida para ${id}.`);
  const title = projection.body.match(/^# .*? — (.*)$/m)?.[1] || id;
  const objective = projection.body.match(/^## Objetivo\r?\n\r?\n([\s\S]*?)\r?\n## Instrucoes/m)?.[1].trim() || "";
  const instructions = projection.body.match(/^## Instrucoes\r?\n\r?\n([\s\S]*)$/m)?.[1].trim() || "";
  if (!objective || !instructions || !meta.papel || !meta.autoria || !meta.criado_em) throw taskError("PROJECTION_CORRUPT", `tarefa.md perdeu campos irrecuperaveis de ${id}.`);
  return { projection, meta, title, objective, instructions };
}

function repairTaskProjection(root, id) {
  const directory = taskDirectory(root, id), events = readEvents(directory), reduced = reduceEvents(events, id);
  const fields = projectionFields(directory, id);
  writeAtomic(path.join(directory, "tarefa.md"), renderTask({ id, title: fields.title, role: fields.meta.papel, objective: fields.objective, instructions: fields.instructions, authorship: fields.meta.autoria, lab: fields.meta.lab, classe: fields.meta.classe, prioridade: fields.meta.prioridade, morte: fields.meta.criterio_de_morte, isencaoMorte: fields.meta.isencao_criterio_de_morte, status: reduced.status, createdAt: fields.meta.criado_em, updatedAt: reduced.updatedAt }));
  return readTask(root, id);
}

async function recoverTask(root, id, options = {}) {
  const directory = taskDirectory(root, id), leaseDir = path.join(directory, "lease", "mutacao");
  const lease = await acquireLease(leaseDir, { owner: options.owner, waitMs: options.waitMs ?? 5_000, ttlMs: options.ttlMs });
  try { return repairTaskProjection(root, id); }
  finally { releaseLease(leaseDir, lease.token); }
}

// OP-452: contrato truncado nao se repara editando a projecao em silencio nem fingindo uma
// transicao de estado. O reescopo e um evento append-only, restrito a tarefa bloqueada, e
// ancora o texto restaurado no digest da proposta congelada que o declarou originalmente.
async function reescoparTask(root, id, input = {}, options = {}) {
  const directory = taskDirectory(root, id), leaseDir = path.join(directory, "lease", "mutacao");
  const lease = await acquireLease(leaseDir, { owner: input.ator || options.owner, waitMs: options.waitMs ?? 5_000, ttlMs: options.ttlMs });
  try {
    const current = readTask(root, id);
    if (current.state.status !== "bloqueada") throw taskError("REESCOPO_FORA_DO_BLOQUEIO", `${id} esta em ${current.state.status}; reescopo de contrato exige estado bloqueada.`);
    const ator = String(input.ator || "").trim(), motivo = String(input.reason || input.motivo || "").trim();
    if (!ator || !motivo) throw taskError("REESCOPO_SEM_RASTRO", "Reescopo exige --ator e --reason.");
    const fonteRel = String(input.fonte || "").trim().split(path.sep).join("/");
    if (!fonteRel) throw taskError("REESCOPO_SEM_FONTE", "Reescopo exige --fonte relativa a raiz de tarefas.");
    const fonte = resolveWithin(root, fonteRel, "fonte do reescopo");
    if (!fs.existsSync(fonte) || !fs.lstatSync(fonte).isFile() || fs.lstatSync(fonte).isSymbolicLink()) throw taskError("REESCOPO_SEM_FONTE", `Fonte ausente ou invalida: ${fonteRel}.`);
    const fonteSha256 = sha256(fs.readFileSync(fonte));
    const esperado = String(input.fonteSha256 || input["fonte-sha256"] || "").trim();
    if (!esperado || esperado !== fonteSha256) throw taskError("REESCOPO_FONTE_DIVERGENTE", `Digest da fonte diverge para ${fonteRel}: esperado '${esperado || "ausente"}', medido '${fonteSha256}'.`);

    const fields = projectionFields(directory, id), meta = fields.meta;
    const objective = String(input.objective === undefined ? fields.objective : input.objective).trim();
    const morte = String(input.morte === undefined ? (meta.criterio_de_morte || "") : input.morte).trim().split(/\r?\n/).join(" ");
    const classe = String(input.classe === undefined ? (meta.classe || "pesquisa") : input.classe).trim();
    if (!objective || !morte) throw taskError("REESCOPO_CONTRATO_INVALIDO", "Reescopo exige objetivo e criterio de morte nao vazios.");
    if (!CLASSES.has(classe)) throw taskError("REESCOPO_CONTRATO_INVALIDO", `classe deve ser ${[...CLASSES].join(" | ")}.`);
    if (objective === fields.objective && morte === String(meta.criterio_de_morte || "") && classe === String(meta.classe || "pesquisa")) {
      throw taskError("REESCOPO_SEM_MUDANCA", `${id} ja possui o contrato informado.`);
    }

    const at = input.at || new Date().toISOString();
    if (!Number.isFinite(Date.parse(at))) throw taskError("INVALID_ARGUMENT", "Timestamp invalido.");
    // Z-097: o corpo `## Instrucoes` pode trazer o criterio embutido (propor.js/planejar.js escrevem
    // `CRITERIO DE MORTE: <morte>`); trocar so o front matter deixava duas versoes do contrato.
    const instructions = instrucoesComMorteNova(fields.instructions, String(meta.criterio_de_morte || ""), morte, current.events.length + 1);
    const event = {
      version: 1, taskId: id, seq: current.events.length + 1, eventId: input.eventId || crypto.randomUUID(), at,
      type: "tarefa.reescopo",
      payload: {
        estado_operacional: current.state.status, ator, fonte: fonteRel, fonte_sha256: fonteSha256,
        objetivo_anterior_sha256: sha256(fields.objective), objetivo_sha256: sha256(objective),
        criterio_de_morte_anterior_sha256: sha256(String(meta.criterio_de_morte || "")), criterio_de_morte: morte,
        classe_anterior: String(meta.classe || "pesquisa"), classe, motivo,
      },
      prevHash: current.events.at(-1).hash,
    };
    event.hash = eventHash(event); appendEvent(directory, event);
    writeAtomic(path.join(directory, "tarefa.md"), renderTask({
      id, title: fields.title, role: meta.papel, objective, instructions,
      authorship: meta.autoria, lab: meta.lab, classe, prioridade: meta.prioridade, morte,
      isencaoMorte: meta.isencao_criterio_de_morte, status: current.state.status,
      createdAt: meta.criado_em, updatedAt: at,
    }));
    return { event, state: readTask(root, id).state };
  } finally { releaseLease(leaseDir, lease.token); }
}

// Z-097. Troca exata do criterio antigo pelo novo no corpo; sem coincidencia exata mas com o marcador,
// anexa nota apontando o front matter (nao adivinha a fronteira de um texto livre).
function instrucoesComMorteNova(instructions, morteAntiga, morteNova, seq) {
  const texto = String(instructions || "");
  if (morteAntiga === morteNova || !texto.includes("CRITERIO DE MORTE:")) return texto;
  const antigo = `CRITERIO DE MORTE: ${morteAntiga}`;
  if (morteAntiga && texto.includes(antigo)) return texto.split(antigo).join(`CRITERIO DE MORTE: ${morteNova}`);
  return `${texto}\n\nNota do reescopo (evento ${String(seq).padStart(6, "0")}): o CRITERIO DE MORTE acima foi substituido; vale o criterio_de_morte do front matter.`;
}

async function transitionTask(root, id, status, options = {}) {
  const directory = taskDirectory(root, id); const leaseDir = path.join(directory, "lease", "mutacao");
  // Conferencia percorre esta MESMA funcao e para antes do primeiro efeito persistente.
  // Nao adquire nem a lease de mutacao: perguntar se uma porta passa nao pode deixar rastro.
  const lease = options.dryRun ? null : await acquireLease(leaseDir, { owner: options.owner, waitMs: options.waitMs ?? 5_000, ttlMs: options.ttlMs });
  let claimed = null;
  try {
    let current;
    try { current = readTask(root, id); }
    catch (error) {
      if (error.code !== "PROJECTION_MISMATCH") throw error;
      if (options.dryRun) throw error;
      current = repairTaskProjection(root, id);
    }
    const existing = options.eventId && current.events.find((event) => event.eventId === options.eventId);
    if (existing) {
      if (existing.type !== "tarefa.transicao" || existing.payload.estado_destino !== status) throw taskError("EVENT_ID_CONFLICT", `eventId ${options.eventId} ja foi usado para outro evento.`);
      return { event: existing, state: current.state, duplicate: true };
    }
    const previous = current.state.status;
    let bloqueioSuperado = null;
    if (!NEXT[previous]?.has(status)) throw taskError("INVALID_TRANSITION", `${previous} -> ${status} nao permitido.`);
    if (previous === "montando_contexto" && status === "montando_contexto") {
      const ator = String(options.ator || "").trim();
      if (!ator) throw taskError("ATOR_OBRIGATORIO", "Retomar montagem expirada exige --ator: a reentrada existe para registrar a nova posse.");
      const entrada = ultimaTransicaoPara(current.events, "montando_contexto");
      const inicio = Date.parse(entrada?.at || "");
      const agora = Date.parse(options.at || new Date().toISOString());
      // Sem carimbo confiavel a politica existente considera a posse viva. Falhar fechado
      // evita tomar uma pasta antiga de quem talvez ainda esteja trabalhando nela.
      if (!Number.isFinite(inicio) || !Number.isFinite(agora) || agora - inicio < MONTAGEM_TTL_MS) {
        const dono = entrada?.payload?.ator || "ator desconhecido";
        throw taskError("MONTAGEM_AINDA_VIVA", `montagem em curso por ${dono} desde ${entrada?.at || "data desconhecida"}; a posse de ${MONTAGEM_TTL_MS / 3600000}h ainda nao expirou.`);
      }
    }
    // OP-381: se uma rodada reservou este degrau, outro ator nao pode consumir o destino
    // enquanto o primeiro trabalha. Sem lease ativa, a transicao direta continua legal;
    // assim tarefas antigas e operacoes manuais nao ganham dependencia retroativa.
    const verdictLease = exigirLeaseVereditoAtiva(directory, current, options);
    // OP-418: entrar em `bloqueada` exige uma oportunidade; sair por cima da mesma OP ainda
    // aberta apagava a medicao e devolvia a tarefa ao mesmo obstaculo. A excecao existe para
    // reescopo que deliberadamente contorna uma OP cara, mas precisa ficar explicita no
    // evento com ator e motivo -- nao e uma saida silenciosa.
    if (previous === "bloqueada" && status === "contexto_pendente") {
      const abertas = bloqueiosAbertos(root, current.events);
      if (abertas.length) {
        const nomes = abertas.map((c) => c.id);
        const bruto = String(options.superarBloqueio === true ? "true" : (options.superarBloqueio || "")).trim();
        const nomeados = bruto.split(/[,s]+/).filter((v) => /^OP-[0-9]{3,}$/.test(v));
        if (bruto !== "true" && !nomeados.length) {
          throw taskError("BLOQUEIO_AINDA_ABERTO", id + " foi bloqueada por " + nomes.join(", ") + ", que continua(m) aberta(s). Resolva ou retire a(s) oportunidade(s) antes de reescopar; para sair deliberadamente por cima, use --superar-bloqueio com --ator e --reason, deixando a excecao no evento.");
        }
        // Com UMA causa aberta, `true` basta: nomear nao acrescenta informacao. Com duas ou
        // mais, nomear e obrigatorio — e exatamente onde o defeito mordia, porque quem
        // escrevia `true` estava superando tambem a causa que nem sabia existir.
        if (!nomeados.length && nomes.length > 1) {
          throw taskError("SUPERACAO_INCOMPLETA", id + " tem " + nomes.length + " causas de bloqueio abertas (" + nomes.join(", ") + "). Com mais de uma, --superar-bloqueio precisa nomear cada uma: superar em bloco esconderia justamente a causa que voce nao viu.");
        }
        if (nomeados.length) {
          const faltando = nomes.filter((n) => !nomeados.includes(n));
          if (faltando.length) {
            throw taskError("SUPERACAO_INCOMPLETA", "--superar-bloqueio nao cobre " + faltando.join(", ") + ", que continua(m) aberta(s) contra " + id + ". Nomeie todas as causas abertas ou resolva as que faltam.");
          }
        }
        if (!String(options.ator || "").trim() || !String(options.reason || "").trim()) {
          throw taskError("SUPERACAO_SEM_RASTRO", "Superar o(s) bloqueio(s) aberto(s) " + nomes.join(", ") + " exige --ator e --reason: a excecao precisa dizer quem decidiu e por que a(s) causa(s) aberta(s) nao impede(m) o reescopo.");
        }
        bloqueioSuperado = nomes.join(",");
      }
    }
    if (status === "contexto_pronto") validateBundleReady(directory, id);
    // OP-587: uma sonda de porta nao e entrega; use --dry-run para conferir sem gravar.
    if (status === "resultado_entregue" && /^teste[\s-]+de[\s-]+porta[.!]?$/i.test(String(options.reason || "").trim())) {
      throw taskError("ENTREGA_SEM_RELATO", "Motivo 'teste de porta' nao descreve entrega. Use --dry-run para sondar e informe o que mudou para efetivar a entrega.");
    }
    // T-273: entrada direta em `executando` por quem assinou `contexto_pronto`. Exclusividade pela
    // MESMA lease de `reivindicada` (waitMs 0: dono vivo => LOCK_BUSY), mas ja com o orcamento de
    // execucao; sem token de entrada, pois nao ha degrau intermediario. O token sai na resposta.
    const arestaDireta = previous === "contexto_pronto" && status === "executando";
    if (arestaDireta) {
      if (!String(options.ator || "").trim()) throw taskError("ATOR_OBRIGATORIO", "contexto_pronto -> executando exige --ator: so o signatario de contexto_pronto pode entrar por esta aresta.");
      if (options.dryRun) {
        const ativa = leaseAtiva(directory);
        if (ativa) throw taskError("LEASE_BUSY", `Lease viva de ${ativa.owner || "ator desconhecido"} ate ${ativa.expira_em}.`);
      } else claimed = await acquireLease(path.join(directory, "lease"), { owner: options.owner || options.ator, waitMs: 0, ttlMs: options.claimTtlMs ?? EXECUCAO_CLAIM_TTL_MS });
    }
    if (status === "reivindicada") {
      if (options.dryRun) {
        const ativa = leaseAtiva(directory);
        if (ativa) throw taskError("LEASE_BUSY", `Lease viva de ${ativa.owner || "ator desconhecido"} ate ${ativa.expira_em}.`);
      } else claimed = await acquireLease(path.join(directory, "lease"), { owner: options.owner || options.ator, waitMs: 0, ttlMs: options.claimTtlMs ?? CLAIM_TTL_MS });
    }
    // `resultado_entregue` voltou a ter UMA porta de entrada, `executando ->`, desde que a
    // devolucao passou a apontar para `devolvida` (T-070). A excecao de OP-077 — que dispensava
    // a claim lease quando quem entrava era o integrador devolvendo — deixou de ter o que
    // excetuar: quem entra aqui e sempre o executor, e ele segura a lease.
    let claimLease = (status === "executando" && !arestaDireta) || status === "resultado_entregue"
      ? requireClaimLease(directory, options.claimToken)
      : (arestaDireta ? claimed : null);
    // OP-571: precisa vir ANTES do portao de interface porque so ele sabe QUAIS `.js` de
    // outbox/codigo pulam a exigencia — os byte-identicos ao que a devolucao pendente gravou.
    // `devolucaoAntesDaEntrega` e computada uma vez e reaproveitada abaixo (linha ~1150), na
    // guarda DEVOLUCAO_SEM_CONSERTO que ja fazia a MESMA consulta: mesmos `current.events`,
    // mesmo instante, resultado identico — reusar em vez de rodar `devolucaoPendente` de novo
    // nao muda comportamento, so evita duas varreduras do mesmo historico.
    const devolucaoAntesDaEntrega = status === "resultado_entregue" && previous === "executando"
      ? devolucaoPendente(current.events)
      : null;
    // OP-716: sem devolucao pendente, a referencia e a fotografia do ultimo `resultado_entregue`.
    const codigoAnterior = status === "resultado_entregue" && previous === "executando"
      ? fotografiaDeReferencia(current.events, devolucaoAntesDaEntrega)
      : "";
    if (status === "resultado_entregue") validateDeliveryReady(directory, id, { codigoAnterior });
    if (TERMINAL.has(status) && !String(options.reason || "").trim()) throw taskError("REASON_REQUIRED", `Motivo obrigatorio para ${status}.`);
    // Devolucao tambem exige motivo, embora nao seja terminal: e a unica coisa que fica
    // escrita dizendo QUAL defeito formal a fez voltar (revisor-integrador.md §3).
    if (status === "devolvida" && !String(options.reason || "").trim()) {
      throw taskError("REASON_REQUIRED", `Motivo obrigatorio para devolver ${id} por defeito formal.`);
    }
    const atorEfetivo = options.ator || claimLease?.owner;
    exigirSeparacao(current.events, status, atorEfetivo, previous);

    // Porta 1 — proposta sem decisao. O executor pode ter proposto tarefa ou oportunidade na
    // outbox; se a revisao passar por cima, o achado some e o canal de proposta vira teatro.
    // Porta 6 — devolucao desfeita sem conserto. Medido quatro vezes (T-038, T-040, T-056,
    // T-046; OP-155 e OP-211): o integrador devolve por defeito formal, ninguem toca um byte
    // da outbox, e a cadeia de julgamento roda de novo — a devolucao e desfeita por
    // TRANSICAO em vez de por conserto. Em T-046 a guarda estava escrita em prosa no motivo
    // do proprio evento de devolucao e nao teve efeito nenhum, porque nenhuma linha de
    // codigo le motivo de evento. Aqui ela e um digest comparado.
    //
    // Devolucao gravada ANTES desta guarda nao tem `outbox_sha256` e passa: nao ha contra o
    // que comparar, e inventar um digest retroativo seria afirmar sobre bytes que ninguem
    // mediu na hora. Limite conhecido, nao lacuna silenciosa.
    // A guarda de digest (T-069) nasceu em `em_revisao` porque a rota legada devolvia direto
    // para `resultado_entregue`: o proximo degrau da tarefa devolvida era o julgamento, e era
    // ali que a devolucao podia ser desfeita por transicao. Com `devolvida` (T-070) a rota
    // passou a ser `devolvida -> reivindicada -> executando -> resultado_entregue`, e o degrau
    // em que a devolucao se desfaz virou a REENTREGA. Sem mover a guarda junto, ela ficaria
    // orfa na rota nova: em `em_revisao` a devolucao ja nao esta pendente (o executor
    // reentregou), e nada compararia byte nenhum.
    //
    // Ela nao foi MOVIDA e sim DUPLICADA de proposito: o ramo de `em_revisao` continua sendo o
    // unico que cobre cadeia gravada antes desta mudanca, em que a devolucao aponta para
    // `resultado_entregue`. Apagar aquele ramo abriria de novo, para as tarefas legadas, o
    // buraco que T-069 fechou.
    let markdownDaReentrega = [];
    if (status === "resultado_entregue" && previous === "executando") {
      const devolucao = devolucaoAntesDaEntrega;
      const gravado = devolucao?.payload?.outbox_sha256;
      if (gravado && gravado === digestOutbox(directory)) {
        throw taskError("DEVOLUCAO_SEM_CONSERTO", `${id} foi devolvida por defeito formal no evento ${String(devolucao.seq).padStart(6, "0")} (eventId ${devolucao.eventId}, ator ${devolucao.payload.ator || "nao informado"}, em ${devolucao.at}) e nenhum byte da outbox mudou desde entao: digest ${gravado}. Motivo registrado na devolucao: "${devolucao.payload.motivo}". Reentregar agora desfaz a devolucao por transicao em vez de por conserto. Consertar e alterar algum arquivo de outbox/. Se o defeito formal nao vive na outbox, registre ali o que responde a devolucao (propostas.md e uma saida autorizada) ou leve a tarefa a 'bloqueada' com --oportunidade, que devolve o achado a fila.`);
      }
      markdownDaReentrega = markdownAlterados(directory, devolucao?.payload?.outbox_markdown_sha256);
    }

    if (status === "em_revisao") {
      const devolucao = devolucaoPendente(current.events);
      const gravado = devolucao?.payload?.outbox_sha256;
      if (gravado && gravado === digestOutbox(directory)) {
        throw taskError("DEVOLUCAO_SEM_CONSERTO", `${id} foi devolvida por defeito formal no evento ${String(devolucao.seq).padStart(6, "0")} (eventId ${devolucao.eventId}, ator ${devolucao.payload.ator || "nao informado"}, em ${devolucao.at}) e nenhum byte da outbox mudou desde entao: digest ${gravado}. Motivo registrado na devolucao: "${devolucao.payload.motivo}". Reentrar no julgamento agora desfaz a devolucao por transicao em vez de por conserto. Consertar e alterar algum arquivo de outbox/. Se o defeito formal nao vive na outbox, registre ali o que responde a devolucao (propostas.md e uma saida autorizada) ou leve a tarefa a 'bloqueada' com --oportunidade, que devolve o achado a fila.`);
      }
      const pend = propostasPendentes(directory);
      if (pend) {
        throw taskError("PROPOSTAS_PENDENTES", `${pend.total - pend.decididas} proposta(s) sem decisao em ${pend.arquivo}. Rode 'node research/ferramentas/propor.js confirmar --task-dir ${directory} --ator <voce>' antes de revisar.`);
      }
    }

    // Porta 3 — bloqueio sem achado. Tarefa bloqueada E um achado: alguem mediu por que ela
    // nao anda, e essa medicao vale para quem for decompo-la. Sem oportunidade, o achado
    // morre dentro da pasta da tarefa, que foi exatamente o que aconteceu com T-001 — o
    // calculo de 1,34 MB contra 1 MB so existia num arquivo que ninguem fora dali lia.
    if (status === "bloqueada") {
      const op = String(options.oportunidade || "").trim();
      if (!/^OP-\d{3,}$/.test(op)) {
        throw taskError("BLOQUEIO_SEM_ACHADO", "Bloquear exige --oportunidade OP-NNN: registre o achado com 'node research/ferramentas/oportunidades.js criar' antes, para que o motivo do bloqueio saia da pasta da tarefa e chegue a quem pode decompo-la.");
      }
    }

    // Porta 2 — falha que nao realimenta. Tarefa morta pelo PROPRIO criterio e resultado
    // cientifico legitimo e nao gera nada; qualquer outra falha tem de deixar rastro na fila,
    // senao o sistema esquece o que descobriu ao falhar.
    if (status === "falhou") {
      const porCriterio = options.porCriterioDeMorte === true || options.porCriterioDeMorte === "true";
      const op = String(options.oportunidade || "").trim();
      if (!porCriterio && !op) {
        throw taskError("FALHA_SEM_RASTRO", "Falhar exige --por-criterio-de-morte (a tarefa morreu pela medicao que ela mesma declarou, e isso e resultado) OU --oportunidade OP-NNN (a falha achou algo que volta para a fila).");
      }
      if (op && !/^OP-\d{3,}$/.test(op)) throw taskError("FALHA_SEM_RASTRO", `--oportunidade invalida: '${op}'`);
    }

    // Portas 4 e 5 — reservar nao pode ser julgar. Medido em T-033, eventos 8, 9 e 10:
    // `resultado_entregue -> em_revisao -> em_conformidade -> concluida` em 2,917 SEGUNDOS,
    // tres atores distintos, nenhum trabalho entre eles. As tres agendas dispararam no mesmo
    // instante e cada `despertar --reservar` avancou um degrau. A separacao de atores estava
    // satisfeita — e ninguem revisou nada. Quando a tarefa fechou nao existia parecer algum
    // contra ela; o parecer, bloqueante, apareceu 13 minutos DEPOIS do estado terminal.
    //
    // A separacao de atores responde 'quem', e respondia bem. Nao respondia 'o que foi feito',
    // e para os degraus de julgamento a resposta tem de ser um artefato.
    if (status === "em_conformidade" || status === "concluida") {
      const { pareceresEm, parecerVigente, ultimaEntrega } = require("./revisao-critica.js");
      const pareceres = pareceresEm(path.resolve(raizAbsoluta(root), ".."), id);

      // Porta 4 — merito aprovado sem parecer. `em_conformidade` AFIRMA que o merito foi
      // julgado; sem artefato a afirmacao nao tem lastro, e o que nao esta escrito ninguem
      // contesta. So `em_conformidade` exige: `concluida` vem depois e ja herda a exigencia.
      if (status === "em_conformidade" && !pareceres.some((p) => p.corpo_escrito)) {
        throw taskError("PARECER_AUSENTE", `Nenhum parecer 'avaliacao.revisao_critica' com alvo_entidade ${id}. Passar a em_conformidade sem parecer e declarar merito julgado sem julgar: escreva o parecer com 'node research/ferramentas/revisao-critica.js criar --alvo ${id} --severidade bloqueante|maior|menor --titulo "<o que foi medido>"' antes de transicionar.`);
      }

      if (status === "em_conformidade" && !pareceres.some((p) =>
        p.corpo_escrito && p.estado !== "retirada" && parecerVigente(p, ultimaEntrega(current.events), path.resolve(raizAbsoluta(root), "../..")))) {
        throw taskError("PARECER_DESATUALIZADO", `${id}: nenhum parecer vigente para a ultima entrega; emita o julgamento desta entrega antes de transicionar.`);
      }

      // Porta 5 — encerrar por cima do bloqueio. Mesma regra que `validar.js` ja aplica a
      // entidade em `propriedade.md`: enquanto houver parecer aberto E bloqueante, nao passa.
      // Levantar o bloqueio exige resolver o parecer, nao contorna-lo. A saida e `bloqueada`,
      // que exige --oportunidade e portanto devolve o achado a fila em vez de enterra-lo.
      const travas = pareceres.filter((p) => p.estado === "aberta" && p.severidade === "bloqueante");
      if (travas.length) {
        throw taskError("PARECER_BLOQUEANTE_ABERTO", `${id} tem parecer bloqueante aberto: ${travas.map((p) => p.arquivo).join(", ")}. Resolva o parecer com 'node research/ferramentas/revisao-critica.js resolver --arquivo <parecer> --ator <voce> --motivo \"<o que mudou no mundo>\"' (ou 'retirar', se o achado nao procede) depois de enactar o menor conserto, ou leve a tarefa a 'bloqueada' com --oportunidade; ${status} por cima do bloqueio apagaria a medicao que o parecer registrou.`);
      }
    }
    // Porta 7 (T-177) — quorum de nivel 3 cobrado por CODIGO, e nao so por prosa. Fica ANTES
    // do retorno de `--dry-run` de proposito: perguntar se a porta passa tem de exercer a
    // cobranca, senao a conferencia mente sobre o portao que ela diz conferir.
    exigirQuorumNivel3(root, id, current.events, previous, status, atorEfetivo);
    if (options.dryRun) return { ok: true, modo: "SEM ESCREVER", id, estado_anterior: previous, estado_destino: status, ator: atorEfetivo || null };
    // OP-426/OP-446: cinco minutos protegem a reivindicacao que ainda nao comecou, mas nao
    // sao o orcamento da execucao. A entrada efetiva renova o MESMO token por quatro horas;
    // tarefa mais longa ainda pode usar `lease.js renew`, sem readquirir identidade.
    if (status === "executando" && !arestaDireta) {
      claimLease = await renewLease(path.join(directory, "lease"), options.claimToken, EXECUCAO_CLAIM_TTL_MS);
    }
    const ocorridoEm = options.at || new Date().toISOString();
    if (markdownDaReentrega.length) atualizarDatasOutbox(directory, markdownDaReentrega, ocorridoEm.slice(0, 10));
    // `outbox_codigo_sha256` so entra quando NAO vazio: o parser de front matter (`metadata.js`)
    // le `chave:` sem valor como CONTAINER `{}`, nao como string vazia, e `String({})` viraria
    // `"[object Object]"` no round-trip -- o hash recalculado divergiria do gravado e TODA
    // devolucao sem `.js` em outbox/codigo (a maioria) passaria a responder EVENT_CHAIN_CORRUPT.
    // Omitir a chave quando nao ha nada a comparar evita a linha vazia por completo.
    // OP-716: tambem em `resultado_entregue`, para a reentrega que volta sem passar por `devolvida`.
    const outboxCodigoSha256 = status === "devolvida" || status === "resultado_entregue" ? manifestoCodigoOutbox(directory) : "";
    // T-196 (OP-701): a fotografia de conteudo dos arquivos guardados por ancora, contra a qual
    // `exigirQuorumNivel3` compara na `concluida`. So em raiz que E copia do repositorio, pela
    // mesma regra que decide se a cobranca olha; fora dela a chave nao entra.
    const raizDoProjeto = path.resolve(raizAbsoluta(root), "..", "..");
    const ancoradosSha256 = (status === "reivindicada" || status === "executando") && noEscopo(raizDoProjeto) ? fotografiaAncorados(raizDoProjeto) : "";
    const event = { version: 1, taskId: id, seq: current.events.length + 1, eventId: options.eventId || crypto.randomUUID(), at: ocorridoEm, type: "tarefa.transicao", payload: { estado_anterior: previous, estado_destino: status, motivo: String(options.reason || "").trim() || "Transicao operacional.", ...(atorEfetivo ? { ator: atorEfetivo } : {}), ...(options.oportunidade ? { oportunidade: options.oportunidade } : {}), ...(bloqueioSuperado ? { superou_bloqueio: bloqueioSuperado } : {}), ...(options.porCriterioDeMorte ? { por_criterio_de_morte: "sim" } : {}), ...(status === "devolvida" ? { outbox_sha256: digestOutbox(directory), outbox_markdown_sha256: manifestoMarkdownOutbox(directory) } : {}), ...(outboxCodigoSha256 ? { outbox_codigo_sha256: outboxCodigoSha256 } : {}), ...(ancoradosSha256 ? { ancorados_sha256: ancoradosSha256 } : {}) }, prevHash: current.events.at(-1).hash };
    event.hash = eventHash(event); appendEvent(directory, event);
    const meta = current.projection.metadata;
    const { title, objective, instructions } = projectionFields(directory, id);
    writeAtomic(path.join(directory, "tarefa.md"), renderTask({ id, title, role: meta.papel, objective, instructions, authorship: meta.autoria, lab: meta.lab, classe: meta.classe, prioridade: meta.prioridade, morte: meta.criterio_de_morte, isencaoMorte: meta.isencao_criterio_de_morte, status, createdAt: meta.criado_em, updatedAt: event.at }));
    const result = { event, state: readTask(root, id).state };
    if (claimed) result.claimLease = claimed;
    if (status === "resultado_entregue") releaseLease(path.join(directory, "lease"), options.claimToken);
    if (verdictLease) releaseLease(verdictLease.leaseDir, verdictLease.lease.token);
    return result;
  } catch (error) {
    if (claimed) {
      try { releaseLease(path.join(directory, "lease"), claimed.token); } catch {}
    }
    throw error;
  } finally { if (lease) releaseLease(leaseDir, lease.token); }
}

function parseFlags(argv) {
  const [command, ...rest] = argv, flags = {};
  for (let i = 0; i < rest.length; i += 1) {
    if (!rest[i]?.startsWith("--")) throw taskError("INVALID_ARGUMENT", "Flags invalidas.");
    const key = rest[i].slice(2), next = rest[i + 1];
    if (next !== undefined && !next.startsWith("--")) { flags[key] = next; i += 1; }
    else flags[key] = true;
  }
  return { command, flags };
}
async function main(argv = process.argv.slice(2)) {
  const { command, flags } = parseFlags(argv); if (!flags.root) throw taskError("INVALID_ARGUMENT", "--root e obrigatorio."); let result;
  if (command === "create") result = await createTask(flags.root, { id: flags.id, title: flags.title, role: flags.role, objective: flags.objective, instructions: flags.instructions, lab: flags.lab, classe: flags.classe, prioridade: flags.prioridade, morte: flags.morte, isencaoMorte: flags["isencao-morte"] });
  else if (command === "transition") result = await transitionTask(flags.root, flags.id, flags.status, { reason: flags.reason, ator: flags.ator, oportunidade: flags.oportunidade, superarBloqueio: flags["superar-bloqueio"], porCriterioDeMorte: flags["por-criterio-de-morte"], eventId: flags["event-id"], owner: flags.owner, claimToken: flags["claim-token"], verdictToken: flags["verdict-token"], claimTtlMs: flags["claim-ttl-ms"] ? Number(flags["claim-ttl-ms"]) : undefined, dryRun: flags["dry-run"] === true || flags["dry-run"] === "true" || flags.conferir === true || flags.conferir === "true" });
  else if (command === "list") result = listTasks(flags.root, { status: flags.status ? flags.status.split(",") : undefined });
  else if (command === "recover") result = await recoverTask(flags.root, flags.id);
  else if (command === "reescopo") result = await reescoparTask(flags.root, flags.id, { ator: flags.ator, reason: flags.reason, fonte: flags.fonte, fonteSha256: flags["fonte-sha256"], objective: flags.objective, morte: flags.morte, classe: flags.classe });
  else if (command === "show") result = readTask(flags.root, flags.id);
  else if (command === "verify") { const task = readTask(flags.root, flags.id); result = { ok: true, id: task.state.id, status: task.state.status, events: task.events.length }; }
  else throw taskError("INVALID_ARGUMENT", "Uso: tarefas.js create|transition|recover|reescopo|show|verify --root <dir>.");
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  // T-273: o token da aresta direta sai em linha propria e em stderr, que um filtro `| grep` sobre o
  // stdout nao descarta (OP-935: o token foi perdido por filtrar a saida).
  if (command === "transition" && result.claimLease && result.event?.payload?.estado_anterior === "contexto_pronto" && result.event.payload.estado_destino === "executando") process.stderr.write(`CLAIM_TOKEN=${result.claimLease.token}\n`);
}

// `STATES`, `TERMINAL` e `NEXT` passam a sair daqui porque o painel precisa da ORDEM canonica
// da cadeia para desenhar as colunas do processo, e a alternativa era reescrever a lista de
// estados dentro do painel. Lista de estado repetida ja divergiu nesta arvore: OP-218 mediu
// `planejar.js` e `labs.js` mantendo cada um a sua copia de "estado vivo", ambos esquecendo
// `devolvida` e discordando sobre `em_conformidade`. Exportar e so leitura -- a maquina de
// transicao continua sendo a daqui, e nenhum consumidor muta estes objetos.
module.exports = { CLAIM_TTL_MS, CLASSES, ESTADOS_DE_VEREDITO, ESTADOS_VIVOS, EXECUCAO_CLAIM_TTL_MS, MONTAGEM_TTL_MS, NEXT, PRIORIDADE_MAX, PRIORIDADE_MIN, PRIORIDADE_PADRAO, STATES, TERMINAL, arquivosNivel3Tocados, atorDe, atoresDe, createTask, exigirQuorumNivel3, exigirSeparacao, tituloDeTarefa, leaseAtiva, listTasks, bloqueiosAbertos, diretorioLeaseVeredito, estadoDaOportunidade, eventHash, fotografiaDeReferencia, fotografiaDoCommitDoEvento, oportunidadeDoUltimoBloqueio, parseFlags, readEvents, readTask, recoverTask, reescoparTask, reduceEvents, resolveWithin, taskContractDigest, transitionTask, validateDeliveryReady, verifyEvents };
if (require.main === module) main().catch((error) => { process.stderr.write(`[${error.code || "ERROR"}] ${error.message}\n`); process.exitCode = 1; });

## research/ferramentas/oportunidades.js

// research-meta
// id: research.ferramentas.oportunidades
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-05
// atualizado_em: 2026-09-07
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { appendHistory, createHistory } = require("./historico");
const { aferir, digestDe, formatarDeclaracao, resumo } = require("./evidencia");
const { papelAposentado, resolverPapel } = require("./papeis");

const TYPES = new Set(["pesquisa", "defeito", "registro"]);

// Classe do defeito. Nasceu de uma revisao adversarial que mediu 19 achados numa sessao e
// mostrou que eles nao eram 19 problemas: eram poucas formas repetidas. Sem o campo, a
// retrospectiva agrega contagem e nao causa.
//
// As duas primeiras sao os eixos que sobreviveram a revisao — a taxonomia anterior, de cinco
// classes, foi derrubada por mapear os INSTRUMENTOS de descoberta em vez das falhas:
//
//   divergencia-nao-comparada   duas representacoes do mesmo fato que nada comparava, ate o
//                               primeiro exercicio real. Norma x codigo, hash x bytes do git,
//                               documento x documento, codigo x primeira execucao;
//   conclusao-alem-da-amostra   conclusao afirmada sobre universo maior que o medido. Foi o que
//                               reprovou a entrega de T-032, e o que produziu quatro erros de
//                               auditoria na mesma sessao;
//   regressao                   funcionava e parou. NAO e caminho novo — distinguir importa
//                               porque ledger de primeira execucao fica calado aqui;
//   residuo-de-conserto         criado por consertar outra coisa;
//   passivo-cientifico          o registro de pesquisa e fino, e isso nao e defeito do sistema;
//   nao-classificada            declarado, para defeito encerrado antes do campo existir.
//                               Classificar a posteriori seria atribuir causa que ninguem
//                               observou — o erro que `migradoVerbatim` existe para impedir.
const CLASSES_DEFEITO = new Set([
  "divergencia-nao-comparada",
  "conclusao-alem-da-amostra",
  "regressao",
  "residuo-de-conserto",
  "passivo-cientifico",
  "nao-classificada",
]);
// `sem_desfecho` e o sexto estado, instalado por `DEC-006` (T-170): a oportunidade cuja tarefa
// derivada chegou a estado terminal SEM resolve-la. Ele afirma duas coisas e nenhuma a mais —
// nada resolveu a oportunidade, e nao ha tarefa a caminho nem em curso. Nao afirma que a
// oportunidade esta errada, morta ou recusada: por isso nao e `encerrada` (que exige apontar o
// artefato que a resolveu, schema linha 47) nem `recusada` (que e decisao do planejador).
//
// O IDENTIFICADOR E PROPOSTA, e isto esta escrito aqui de proposito. `DEC-006` secao 3 decidiu
// a FORMA — um estado novo, fora dos cinco — e nao o nome; o "ex." de "ex. `sem_desfecho`" e
// literal. Quem sela e o dono (`protocolos/escalada-ao-dono.md` secao 1, item 1). Se ele selar
// outro nome, a troca e literal e esta contada em `research/tarefas/T-170/outbox/resultado.md`.
const STATES = new Set(["aberta", "aceita", "em_tarefa", "sem_desfecho", "recusada", "encerrada"]);
const LOCK_RETRIES = 50;
const LOCK_WAIT_MS = 40;

function projectRoot() {
  return path.resolve(__dirname, "..", "..");
}

function dirs() {
  const base = path.join(projectRoot(), "research", "oportunidades");
  return { base, ledger: path.join(base, "RESERVAS.jsonl"), lock: path.join(base, ".reserva.lock") };
}

function stripDiacritics(text) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function slugify(text) {
  return stripDiacritics(String(text))
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    .slice(0, 60);
}

function readLedger() {
  const { ledger } = dirs();
  if (!fs.existsSync(ledger)) return [];
  return fs.readFileSync(ledger, "utf8").split(/\r?\n/).filter(Boolean).map((line) => JSON.parse(line));
}

// Alocacao atomica: lockfile exclusivo. Ler o maior ID e somar 1 sem lock ja produziu
// dois OP-046 distintos em escritas concorrentes.
function withLock(action) {
  const { lock } = dirs();
  fs.mkdirSync(path.dirname(lock), { recursive: true });
  let handle = null;
  for (let attempt = 0; attempt < LOCK_RETRIES; attempt += 1) {
    try {
      handle = fs.openSync(lock, "wx");
      break;
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, LOCK_WAIT_MS);
    }
  }
  if (handle === null) throw new Error("lock de reserva ocupado; tente novamente");
  try {
    fs.writeSync(handle, `${process.pid}`);
    return action();
  } finally {
    fs.closeSync(handle);
    fs.rmSync(lock, { force: true });
  }
}

function reserveId() {
  return withLock(() => {
    const { ledger } = dirs();
    const highest = readLedger().reduce((max, entry) => Math.max(max, entry.numero), 0);
    const numero = highest + 1;
    const record = { numero, id: `OP-${String(numero).padStart(3, "0")}`, reservado_em: new Date().toISOString() };
    fs.appendFileSync(ledger, `${JSON.stringify(record)}\n`, "utf8");
    return record;
  });
}

function listOpportunities() {
  const { base } = dirs();
  if (!fs.existsSync(base)) return [];
  return listMarkdownFiles(base, { exclude: ["_templates"] })
    .filter((file) => !file.endsWith(".log.md"))
    .map((file) => {
      try {
        const { metadata } = parseMarkdownFile(file);
        return metadata && metadata.tipo_documento === "investigacao.oportunidade"
          ? { file, metadata }
          : null;
      } catch { return null; }
    })
    .filter(Boolean)
    .sort((a, b) => String(a.metadata.id).localeCompare(String(b.metadata.id)));
}

// `secoes` preenche o corpo em vez do template. Oportunidade emitida por ferramenta precisa
// nascer preenchida: `planejar.triar` recusa "sem secao 'Oportunidade' preenchida", entao uma
// OP automatica com o template vazio entraria na fila para nunca sair dela.
// `papel_alvo` e OPCIONAL de proposito. A oportunidade que o pediu (`OP-028`) enxergava
// duas rotas — campo novo no schema, migrando as 27 existentes, ou casar por mencao
// literal, barato e ruidoso — e descartava a primeira pelo custo da migracao. O campo
// opcional e a terceira: quem registra declara o papel quando sabe, ausencia significa
// "nao roteada por declaracao", e nenhuma das 27 precisa mudar. Retroativo obrigatorio ja
// mordeu este repositorio uma vez, no `objeto` da OP-019.
function createOpportunity({ titulo, tipo, origem, data, destino, classe, papelAlvo, secoes = {}, motivoHistorico }) {
  if (!TYPES.has(tipo)) throw new Error(`--tipo deve ser ${[...TYPES].join(" | ")}`);
  // Exigido so de `defeito`, e so na CRIACAO. Retroativo obrigatorio ja mordeu este repositorio
  // uma vez: OP-019 exigiu `objeto` de 18 labs migrados, 16 receberam texto vazio, a metrica
  // passou a contar o texto vazio, e virou T-034 — que segue sem executor.
  if (tipo === "defeito") {
    if (!classe) throw new Error(`--classe obrigatoria em tipo 'defeito': ${[...CLASSES_DEFEITO].join(" | ")}`);
    if (!CLASSES_DEFEITO.has(classe)) throw new Error(`--classe invalida '${classe}': ${[...CLASSES_DEFEITO].join(" | ")}`);
  }
  if (!titulo) throw new Error("--titulo e obrigatorio");
  if (!origem) throw new Error("--origem e obrigatorio: nomeie a tarefa ou artefato onde apareceu");
  if (papelAlvo) {
    // Separador de caminho e recusado ANTES do `existsSync`, e nao e paranoia: desde que
    // `papeis/aposentados/` existe, `--papel-alvo aposentados/montador-contexto` encontraria
    // arquivo e a OP nasceria apontando para um papel morto, que `resolverPapel` nao traduz
    // e `planejar` cunharia numa tarefa viva. Papel e nome, nao caminho.
    if (/[\\/]/.test(papelAlvo)) throw new Error(`--papel-alvo '${papelAlvo}' e caminho, nao nome de papel: use o nome simples, sem barra`);
    if (papelAposentado(papelAlvo)) throw new Error(`--papel-alvo '${papelAlvo}' foi aposentado e nao recebe rota nova. Veja research/ferramentas/papeis.js para o papel que absorveu o trabalho.`);
    const doc = path.join(projectRoot(), "research", "governanca", "papeis", `${papelAlvo}.md`);
    if (!fs.existsSync(doc)) throw new Error(`--papel-alvo '${papelAlvo}' nao tem documento em research/governanca/papeis/: papel que nao existe nao recebe rota`);
  }
  const { base } = dirs();
  fs.mkdirSync(base, { recursive: true });
  const record = reserveId();
  const file = path.join(base, `${record.id}-${slugify(titulo)}.md`);
  const secao = (titulo_, valor, placeholder) => [`## ${titulo_}`, "", valor ? String(valor).trim() : placeholder, ""];
  // Secao presente em TODO tipo: `planejar.triar` e `criar` exigem o criterio de qualquer
  // oportunidade, e um template que so o oferece a `pesquisa` produz candidata que passa na
  // triagem e morre na criacao.
  const morte = secao("Critério de morte", secoes.morte, "<!-- obrigatório: a medição que faria a tarefa derivada falhar -->");
  fs.writeFileSync(file, [
    "---",
    `id: ${record.id}`,
    "tipo_documento: investigacao.oportunidade",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    `tipo: ${tipo}`,
    ...(classe ? [`classe_defeito: ${classe}`] : []),
    "estado: aberta",
    `origem: ${origem}`,
    ...(destino === "lab" ? ["destino: lab"] : []),
    ...(papelAlvo ? [`papel_alvo: ${papelAlvo}`] : []),
    `criado_em: ${data}`,
    `atualizado_em: ${data}`,
    "---",
    "",
    `# ${record.id} — ${titulo}`,
    "",
    ...secao("Oportunidade", secoes.oportunidade, "<!-- uma frase falseável -->"),
    ...secao("Por que vale", secoes.porque, "<!-- ganho concreto, e o que se perde ao não fazer -->"),
    ...secao("Custo estimado", secoes.custo, "<!-- ordem de grandeza, e o que a torna cara -->"),
    ...morte,
    ...secao("Busca de duplicata", secoes.duplicata, "<!-- o que foi buscado, e o que foi encontrado -->"),
    "## Decisão", "", "<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->", "",
  ].join("\n"), "utf8");

  // Historico no MESMO ato, como manda o protocolo. Ate aqui a criacao so IMPRIMIA o lembrete
  // de criar o log depois, e o esquecimento derrubava o preflight — OP-017 nasceu assim.
  try {
    createHistory(file, {
      motivo: motivoHistorico || `achado em ${origem}: ${titulo}`,
      papel: "sistema", origem, data,
    });
  } catch (error) {
    // Historico e obrigatorio, mas nao pode desfazer a OP ja escrita: quem falha aqui deixa a
    // OP sem log e o preflight avisa, que e melhor que perder o achado.
    console.error(`[OPORTUNIDADES] historico nao criado para ${record.id}: ${error.message}`);
  }
  // OP-134: a projecao e consumida como fila, portanto criar no disco sem projeta-la no
  // mesmo ato escondia os IDs novos ate uma rodada manual de `fila`. Como no historico, uma
  // falha da projecao nao apaga o documento canonico que acabou de nascer.
  try {
    writeQueue();
  } catch (error) {
    console.error(`[OPORTUNIDADES] fila nao regenerada depois de ${record.id}: ${error.message}`);
  }
  return { id: record.id, file };
}

function renderQueue() {
  const items = listOpportunities();
  const byState = (state) => items.filter((item) => item.metadata.estado === state);
  const row = (item) => {
    const meta = item.metadata;
    const name = path.basename(item.file, ".md");
    // OP-412: a coluna existe para a fila se denunciar sozinha. Sem ela, a unica forma de
    // saber que uma linha envelheceu era abrir o documento e reconferir a mao — que e
    // precisamente o que ninguem faz em 267 linhas.
    const v = aferir(meta);
    const idade = v.desatualizada ? "**movida**" : v.declarou ? "ok" : "—";
    return `| ${meta.id} | \`${meta.tipo}\` | ${meta.estado} | ${idade} | ${meta.origem} | ${meta.criado_em} | [[research/oportunidades/${name}]] |`;
  };
  const section = (title, rows) => [
    `## ${title}`, "",
    rows.length ? "| ID | tipo | estado | evidência | origem | criada | documento |" : "_vazio._",
    ...(rows.length ? ["|:--:|:----:|:------:|:---------:|--------|:------:|-----------|", ...rows.map(row)] : []),
    "",
  ];
  return [
    "---",
    "id: research.projecao.fila-oportunidades",
    "tipo_documento: operacao.fila",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${dataLocal()}`,
    `atualizado_em: ${dataLocal()}`,
    "---",
    "",
    "# Fila de oportunidades — projeção",
    "",
    "**Gerado por** `node research/ferramentas/oportunidades.js fila`. Não editar à mão:",
    "divergência entre esta projeção e os documentos é defeito da projeção.",
    "",
    `Total: ${items.length}.`,
    "",
    "A coluna **evidência** compara os digests de `medido_em` com os arquivos no disco de",
    "hoje: `ok` = intacta, `movida` = o que a oportunidade mediu mudou depois de ela ser",
    "escrita e a afirmação **não foi conferida** contra o estado atual, `—` = sem `medido_em`,",
    "não aferível por declaração. `movida` bloqueia a triagem até alguém reler e rodar",
    "`node research/ferramentas/oportunidades.js gravar-medicao --id OP-NNN`.",
    "",
    ...section("Aguardando triagem do planejador", byState("aberta")),
    ...section("Aceitas", [...byState("aceita"), ...byState("em_tarefa")]),
    // T-170: sem esta secao a projecao ENGOLIRIA o estado novo. `section` so imprime o que
    // recebe, e a fila e o unico lugar onde as oportunidades aparecem juntas — uma faixa sem
    // secao seria invisivel exatamente como as 25 orfas que `DEC-006` mediu, que e o defeito
    // que este estado existe para acabar.
    ...section("Sem desfecho (a tarefa terminou e nada as resolveu)", byState("sem_desfecho")),
    ...section("Recusadas", byState("recusada")),
    ...section("Encerradas", byState("encerrada")),
  ].join("\n");
}

function writeQueue(output = path.join(projectRoot(), "research", "projecoes", "fila-oportunidades.md")) {
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, `${renderQueue()}\n`, "utf8");
  return output;
}

// A fila envelhece porque a OP e uma MEDICAO e nada ligava a medicao ao que foi medido.
// `aferir` recalcula na hora, contra o disco: nao guarda veredito, porque veredito guardado
// envelhece igual ao conteudo que ele pretende vigiar.
//
// `--gravar` e a recertificacao, e o verbo importa: gravar e afirmar "reli o arquivo hoje e
// e este". Quem grava sem reler carimba, e o carimbo custa mais caro que a OP velha — a OP
// velha ao menos se denuncia pela data.
function aferirFila({ estados, somenteMovidas } = {}) {
  // T-170: `sem_desfecho` entra no conjunto padrao. A afericao pergunta "o que esta OP mediu
  // continua no disco de hoje?", e para uma OP que nada resolveu a resposta importa MAIS, nao
  // menos: e dela que sai a decisao de refazer, encerrar ou recusar. Deixa-la fora repetiria a
  // invisibilidade que `DEC-006` mede. `recusada` e `encerrada` seguem fora — nelas a decisao
  // ja foi tomada e reler nao muda nada.
  const alvos = new Set(estados || ["aberta", "aceita", "em_tarefa", "sem_desfecho"]);
  const linhas = [];
  for (const item of listOpportunities()) {
    const meta = item.metadata;
    if (!alvos.has(String(meta.estado))) continue;
    const veredito = aferir(meta);
    if (somenteMovidas && !veredito.desatualizada) continue;
    linhas.push({ id: meta.id, estado: meta.estado, criado: meta.criado_em, file: item.file, veredito });
  }
  return linhas;
}

function gravarMedicao(id, caminhos) {
  const alvo = listOpportunities().find((x) => String(x.metadata.id) === id);
  if (!alvo) throw new Error(`oportunidade '${id}' nao encontrada`);
  const declarar = caminhos && caminhos.length
    ? caminhos
    : aferir(alvo.metadata).movidos.concat(aferir(alvo.metadata).intactos).map((x) => x.caminho);
  if (!declarar.length) throw new Error(`${id}: nada a gravar — passe os caminhos com --arquivos a,b,c`);
  const linhas = [...new Set(declarar)].sort().map((c) => {
    const d = digestDe(c);
    if (d === null) throw new Error(`${id}: '${c}' nao existe ou esta fora do projeto`);
    return `  - ${formatarDeclaracao(c, d)}`;
  });
  const bruto = fs.readFileSync(alvo.file, "utf8");
  const bloco = `medido_em:\n${linhas.join("\n")}`;
  const novo = /^medido_em:(?:\n[ ]+- .*)*$/m.test(bruto)
    ? bruto.replace(/^medido_em:(?:\n[ ]+- .*)*$/m, bloco)
    : bruto.replace(/^(atualizado_em: .*)$/m, `${bloco}\n$1`);
  if (novo === bruto) throw new Error(`${id}: nao consegui ancorar 'medido_em' no front matter`);
  fs.writeFileSync(alvo.file, novo, "utf8");
  return linhas.length;
}

function parseArgs(argv) {
  const options = {};
  for (let index = 0; index < argv.length; index += 1) {
    if (!argv[index].startsWith("--")) continue;
    const key = argv[index].slice(2);
    options[key] = argv[index + 1] && !argv[index + 1].startsWith("--") ? argv[(index += 1)] : "true";
  }
  return options;
}

// Z-003 (migrado de OP-100). Encerrar uma oportunidade NAO era um comando: mudava-se o campo
// `estado` a mao. Sem ato, nao havia onde conferir nada — e o efeito medido foi um parecer
// bloqueante que continuava aberto contra a tarefa de origem depois de a causa que ele mediu
// ter sido consertada fora dela. Ninguem reavaliava, porque ninguem era avisado.
//
// O portao NAO decide: ele recusa em silencio nenhum caso. Ou o parecer e reavaliado antes, ou
// quem encerra diz por escrito por que ele nao impede — e a frase fica no historico.
function pareceresBloqueantesDaOrigem(record, raiz = projectRoot()) {
  const origem = String(record.origem || "");
  const alvo = (origem.match(/T-[0-9]{2,}/) || [])[0];
  if (!alvo) return { alvo: null, pareceres: [] };
  // require tardio: `revisao-critica` nao depende deste modulo, mas carregar em cima ligaria
  // dois modulos que hoje so se encontram no consumidor.
  const { pareceresEm } = require("./revisao-critica");
  const raizResearch = path.join(raiz, "research");
  const pareceres = pareceresEm(raizResearch, alvo, raiz)
    .filter((p) => p.estado === "aberta" && p.severidade === "bloqueante");
  return { alvo, pareceres };
}

// T-307 (OP-1018, leitura C decidida pelo planejador). `encerrarOportunidade` so recusava
// `encerrada` e parecer bloqueante: aceitava encerrar de QUALQUER estado e de QUALQUER papel
// (medido por `T-307/outbox/codigo/medir-origem-encerrar.js`: 5 de 5 origens aceitas; e
// `papel || "sistema"` so ia para o historico). A norma (`oportunidades.md` §5) passa a
// escrever tres origens para `encerrada` — `aberta`, `aceita` e `em_tarefa` — e UM papel, o
// `revisor-integrador`, com as tres provas de `revisor-integrador.md` §1. `sem_desfecho` e
// `recusada` nao tem aresta para `encerrada`. A decisao `aceita` do planejador (`DEC-004`) decide
// DESTINO e nao e pre-requisito de encerrar por artefato que ja existe.
const ORIGENS_QUE_ENCERRAM = new Set(["aberta", "aceita", "em_tarefa"]);
const PAPEL_QUE_ENCERRA = "revisor-integrador";

// Z-065. `--artefato` e obrigatorio, e nao e adorno: `oportunidade.schema.md:47` diz que
// `estado: encerrada` EXIGE apontar o artefato que a resolveu, e ate aqui nada no caminho de
// `encerrar` cobrava isso. O unico portao era `pareceresBloqueantesDaOrigem` (acima), e ele so
// dispara quando a `origem` da OP casa `/T-[0-9]{2,}/` — em `OP-018` (`origem`
// `retrospectiva:bloqueios-abertos (2026-08-12)`) o portao passou vazio e o rotulo foi gravado
// sem referente. Medido em 2026-09-07 sobre o front matter de `research/oportunidades/`: 398
// documentos em `encerrada`, 180 com entrada de historico de origem `oportunidades.js encerrar`,
// 218 sem nenhuma.
//
// O artefato vai para a MESMA linha de historico do ato que grava o estado, no molde de
// `--tarefa` em `marcarSemDesfecho`: o prefixo `artefato:` e o que a guarda de `validar.js`
// procura, entao ele e formato e nao enfeite. Nao vai para o front matter porque campo novo e
// mudanca de `oportunidade.schema.md`, e a linha 47 dele ja enuncia a exigencia — o que faltava
// era o ato cobra-la.
function encerrarOportunidade(id, { motivo, artefato, papel, mesmoComParecer, raiz = projectRoot() } = {}) {
  if (!new RegExp("^OP-\\d{3,}$").test(String(id || ""))) throw new Error("--id obrigatorio no formato OP-NNN");
  if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres");
  const artefatoLimpo = String(artefato == null ? "" : artefato).trim();
  if (artefatoLimpo.length < 3 || artefatoLimpo === "true") {
    throw new Error("--artefato obrigatorio: \'encerrada\' e o unico estado que aponta o artefato que resolveu a oportunidade (oportunidade.schema.md:47). Passe o caminho, id ou referencia do que a resolveu — minimo 3 caracteres");
  }
  if (papel !== PAPEL_QUE_ENCERRA) {
    throw new Error(id + ": encerrar exige --papel " + PAPEL_QUE_ENCERRA + " (research/governanca/protocolos/oportunidades.md secao 5; research/governanca/papeis/revisor-integrador.md secao 1); recebido: " + (papel ? "'" + papel + "'" : "ausente"));
  }
  const dir = path.join(raiz, "research", "oportunidades");
  const nome = fs.readdirSync(dir).find((a) => a.startsWith(id + "-") && a.endsWith(".md") && !a.endsWith(".log.md"));
  if (!nome) throw new Error("oportunidade nao encontrada: " + id);
  const arquivo = path.join(dir, nome);
  const record = parseMarkdownFile(arquivo).metadata || {};
  if (record.estado === "encerrada") throw new Error(id + " ja esta encerrada");
  if (!ORIGENS_QUE_ENCERRAM.has(record.estado)) {
    throw new Error(id + ": aresta " + (record.estado || "(sem estado)") + " -> encerrada nao existe em research/governanca/protocolos/oportunidades.md secao 5; " +
      "encerrar so sai de " + [...ORIGENS_QUE_ENCERRAM].join(", ") + " (ato do " + PAPEL_QUE_ENCERRA + " com tres provas).");
  }
  const { alvo, pareceres } = pareceresBloqueantesDaOrigem(record, raiz);
  if (pareceres.length && mesmoComParecer !== true) {
    const lista = pareceres.map((p) => p.id).join(", ");
    throw new Error([
      "ha " + pareceres.length + " parecer(es) bloqueante(s) aberto(s) contra " + alvo,
      "que esta oportunidade cita na origem: " + lista + ".",
      "Reconfira antes de encerrar: se a causa que o parecer mediu foi consertada, o parecer",
      "precisa ser reavaliado, e nao esquecido. Para encerrar assim mesmo, use",
      "--mesmo-com-parecer true e diga no --motivo por que o parecer nao impede.",
    ].join(" "));
  }
  let texto = fs.readFileSync(arquivo, "utf8");
  texto = texto.replace(new RegExp("^estado:\\s*.+$", "m"), "estado: encerrada")
    .replace(new RegExp("^atualizado_em:\\s*.+$", "m"), "atualizado_em: " + dataLocal());
  fs.writeFileSync(arquivo, texto, "utf8");
  const sufixo = pareceres.length ? " [encerrada com " + pareceres.length + " parecer(es) bloqueante(s) aberto(s): " + pareceres.map((p) => p.id).join(", ") + "]" : "";
  try {
    appendHistory(arquivo, { motivo: "artefato: " + artefatoLimpo + " — " + String(motivo).trim() + sufixo, papel: papel || "sistema", origem: "oportunidades.js encerrar", tipo: "reclassificacao" });
  } catch (error) {
    console.error("[OPORTUNIDADES] historico nao registrado para " + id + ": " + error.message);
  }
  return { id, arquivo: path.relative(raiz, arquivo).split(path.sep).join("/"), artefato: artefatoLimpo, alvo, pareceres: pareceres.map((p) => p.id) };
}

// A SAIDA QUE A MAQUINA NAO TINHA (T-170, implementando `DEC-006`).
//
// `em_tarefa` tinha entrada automatica (`planejar.marcarEmTarefa`) e nenhuma saida: quando a
// tarefa derivada chegava a estado terminal, nada movia a oportunidade, e o rotulo passava a
// mentir para a triagem seguinte. Medido em `T-167`: 25 oportunidades assim, 24 com tarefa
// `concluida`. Esta funcao e a saida, e e ATO COM RASTRO no molde de `encerrarOportunidade` —
// front matter e linha de historico no MESMO ato. Editar o documento a mao produziria de novo
// o estado sem rastro que e o defeito, e nao o conserto dele.
//
// `--tarefa` e obrigatorio e nao e adorno. O vinculo OP->tarefa nao existe em campo: `T-167`
// mediu a regex do gerador alcancando 20 de 29 pares, e inventar um vinculo foi exatamente o
// erro do caminho D (dossie secao 4.1). Entao quem move DECLARA o par, e a ferramenta confere
// a metade que ela consegue conferir — que a tarefa existe e em que estado esta.
//
// SO `concluida` PASSA, e a restricao e norma escrita e nao conservadorismo meu: `DEC-006`
// respondeu a faixa `concluida` (24 das 25 orfas) e deixou `falhou` e `cancelada`
// EXPLICITAMENTE em aberto (secao 6b), porque as tres afirmam coisas diferentes — e dentro de
// `falhou` a propria maquina ja distingue duas subfaixas (`FALHA_SEM_RASTRO`, `tarefas.js`
// linhas 1215 e 1217): falha pelo criterio de morte e resultado; falha com oportunidade nova e
// achado que voltou para a fila, e ali a OP de origem quase certamente NAO deve fechar.
// Estender por analogia seria norma nova, e norma e do dono. A recusa abaixo NOMEIA isso em vez
// de deixar a extensao acontecer em silencio.
//
// E a aresta e `em_tarefa -> sem_desfecho`, e so ela. Nao ha volta para `aceita` nem `aberta`:
// `DEC-006` secao 5 as barra enquanto a guarda de duplicata de `planejar.triar` estiver cega —
// medida cega em 29 de 29 casos —, e devolver a OP a fila por aqui reabriria o laco de
// recriacao que este estado existe para evitar.
function marcarSemDesfecho(id, { motivo, tarefa, papel, raiz = projectRoot() } = {}) {
  if (!new RegExp("^OP-\\d{3,}$").test(String(id || ""))) throw new Error("--id obrigatorio no formato OP-NNN");
  if (!new RegExp("^T-\\d{3,}$").test(String(tarefa || ""))) {
    throw new Error("--tarefa obrigatoria no formato T-NNN: o vinculo OP->tarefa nao existe em campo e quem move o declara");
  }
  if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres");

  // require tardio, pelo mesmo motivo de `pareceresBloqueantesDaOrigem`: `tarefas.js` nao
  // depende deste modulo, e carregar em cima ligaria dois modulos que so se encontram aqui.
  // A leitura e do ESTADO REDUZIDO da cadeia de eventos, nao da projecao `estado_operacional`:
  // a projecao e derivada, e conferir o par contra o derivado seria conferir contra a copia.
  const { readTask } = require("./tarefas");
  const raizTarefas = path.join(raiz, "research", "tarefas");
  let estadoTarefa = null;
  try {
    estadoTarefa = readTask(raizTarefas, tarefa).state.status;
  } catch (error) {
    throw new Error(`tarefa ${tarefa} nao legivel em ${path.relative(raiz, raizTarefas).split(path.sep).join("/")}: ${error.message}`);
  }
  if (estadoTarefa !== "concluida") {
    throw new Error([
      `${tarefa} esta '${estadoTarefa}', e este comando so trata '${"concluida"}'.`,
      "DEC-006 secao 6b respondeu a faixa 'concluida' e deixou 'falhou' e 'cancelada' em aberto:",
      "falha pelo criterio de morte e resultado, falha com oportunidade nova e achado que voltou",
      "para a fila (FALHA_SEM_RASTRO, tarefas.js 1215/1217), e 'cancelada' nao respondeu nada.",
      "Estender o mesmo estado a essas duas por analogia e norma nova, e norma e do dono:",
      "escale em vez de forcar aqui.",
    ].join(" "));
  }

  const dir = path.join(raiz, "research", "oportunidades");
  const nome = fs.readdirSync(dir).find((a) => a.startsWith(id + "-") && a.endsWith(".md") && !a.endsWith(".log.md"));
  if (!nome) throw new Error("oportunidade nao encontrada: " + id);
  const arquivo = path.join(dir, nome);
  const record = parseMarkdownFile(arquivo).metadata || {};
  const anterior = String(record.estado || "");
  if (anterior !== "em_tarefa") {
    throw new Error(`${id} esta '${anterior || "sem estado"}': a unica aresta para 'sem_desfecho' sai de 'em_tarefa'`);
  }

  let texto = fs.readFileSync(arquivo, "utf8");
  texto = texto.replace(new RegExp("^estado:\\s*.+$", "m"), "estado: sem_desfecho")
    .replace(new RegExp("^atualizado_em:\\s*.+$", "m"), "atualizado_em: " + dataLocal());
  fs.writeFileSync(arquivo, texto, "utf8");
  try {
    appendHistory(arquivo, {
      motivo: `${tarefa} chegou a 'concluida' sem resolver ${id}: ${String(motivo).trim()}`,
      papel: papel || "sistema",
      origem: "oportunidades.js sem-desfecho",
      tipo: "reclassificacao",
    });
  } catch (error) {
    console.error("[OPORTUNIDADES] historico nao registrado para " + id + ": " + error.message);
  }
  return { id, arquivo: path.relative(raiz, arquivo).split(path.sep).join("/"), tarefa, estado_anterior: anterior, estado: "sem_desfecho" };
}

// T-308 (Z-109 parte a, `OP-1018`). A aresta `aberta -> aceita` de `oportunidades.md` secao 5 era
// a unica sem comando: nenhum arquivo de `research/ferramentas/` escrevia `estado: aceita`
// (medido por `T-308/outbox/codigo/medir-escritores-aceita.js`; `planejar.marcarEmTarefa` salta
// de `aberta` direto para `em_tarefa`). Quem decidia aceitar sem criar tarefa na hora editava o
// campo a mao — estado sem rastro, o defeito que `encerrar` e `sem-desfecho` ja fecharam.
//
// No molde de `marcarSemDesfecho`: estado, `atualizado_em` e a linha do `.log.md` no MESMO ato.
// `--motivo` e o criterio declarado que a secao 5 pede (`DEC-004`). `--papel planejador` e rotulo
// declarado, comparado como texto, como `encerrar` faz desde `T-307`: a ferramenta nao autentica
// quem o escreve, e a separacao de atores continua sendo do rito. Origem unica: `aberta`. As
// outras cinco recusam nomeando aresta e secao — `aceita` repetida, `em_tarefa`, `sem_desfecho`,
// `recusada` e `encerrada` ja passaram por uma decisao, e voltar a `aceita` seria criar arestas
// que a norma nao escreve (`sem_desfecho` nao volta sozinha; `aceita -> recusada` segue sem decisao).
// O portao de parecer bloqueante e o de `encerrar`, com o mesmo contorno `--mesmo-com-parecer`.
const PAPEL_QUE_ACEITA = "planejador";
function aceitarOportunidade(id, { motivo, papel, mesmoComParecer, raiz = projectRoot() } = {}) {
  if (!new RegExp("^OP-\\d{3,}$").test(String(id || ""))) throw new Error("--id obrigatorio no formato OP-NNN");
  if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres: o criterio de aceite declarado (DEC-004)");
  if (papel !== PAPEL_QUE_ACEITA) {
    throw new Error(id + ": aceitar exige --papel " + PAPEL_QUE_ACEITA + " (research/governanca/protocolos/oportunidades.md secao 5; DEC-004); recebido: " + (papel ? "'" + papel + "'" : "ausente"));
  }
  const dir = path.join(raiz, "research", "oportunidades");
  const nome = fs.readdirSync(dir).find((a) => a.startsWith(id + "-") && a.endsWith(".md") && !a.endsWith(".log.md"));
  if (!nome) throw new Error("oportunidade nao encontrada: " + id);
  const arquivo = path.join(dir, nome);
  const record = parseMarkdownFile(arquivo).metadata || {};
  const anterior = String(record.estado || "");
  if (anterior !== "aberta") {
    throw new Error(id + ": aresta " + (anterior || "(sem estado)") + " -> aceita nao existe em research/governanca/protocolos/oportunidades.md secao 5; aceitar so sai de aberta.");
  }
  const { alvo, pareceres } = pareceresBloqueantesDaOrigem(record, raiz);
  if (pareceres.length && mesmoComParecer !== true) {
    throw new Error([
      "ha " + pareceres.length + " parecer(es) bloqueante(s) aberto(s) contra " + alvo,
      "que esta oportunidade cita na origem: " + pareceres.map((p) => p.id).join(", ") + ".",
      "Reconfira antes de aceitar: se a causa que o parecer mediu foi consertada, o parecer",
      "precisa ser reavaliado, e nao esquecido. Para aceitar assim mesmo, use",
      "--mesmo-com-parecer true e diga no --motivo por que o parecer nao impede.",
    ].join(" "));
  }
  let texto = fs.readFileSync(arquivo, "utf8");
  texto = texto.replace(new RegExp("^estado:\\s*.+$", "m"), "estado: aceita")
    .replace(new RegExp("^atualizado_em:\\s*.+$", "m"), "atualizado_em: " + dataLocal());
  fs.writeFileSync(arquivo, texto, "utf8");
  const sufixo = pareceres.length ? " [aceita com " + pareceres.length + " parecer(es) bloqueante(s) aberto(s): " + pareceres.map((p) => p.id).join(", ") + "]" : "";
  try {
    appendHistory(arquivo, { motivo: String(motivo).trim() + sufixo, papel, origem: "oportunidades.js aceitar", tipo: "reclassificacao" });
  } catch (error) {
    console.error("[OPORTUNIDADES] historico nao registrado para " + id + ": " + error.message);
  }
  return { id, arquivo: path.relative(raiz, arquivo).split(path.sep).join("/"), estado_anterior: anterior, estado: "aceita", alvo, pareceres: pareceres.map((p) => p.id) };
}

// A fila de oportunidades e SO CIENCIA (regra do dono, 2026-08-26). Ferramenta do proprio
// fluxo, norma, processo e texto sao da zeladoria. A regra existia so dentro de
// `zeladoria.js criar` — que recusa o que nao e dela — e nada nesta ponta. Resultado medido no
// mesmo dia: `OP-466` nasceu aqui sobre `tarefas.js`, ferramenta do fluxo. A regra vazava a
// cada rodada dos agentes.
//
// ROTEIA, NAO RECUSA. Recusar faria o agente perder o achado no meio da rodada, e achado
// perdido e pior que achado na fila errada. O item nasce na zeladoria ja preenchido e a saida
// diz onde foi parar.
//
// O julgamento e conservador de proposito, porque so ha o TITULO para ler:
//   - nenhum arquivo nomeado  -> oportunidade (nao da para julgar, e o padrao e nao mexer);
//   - algum alvo de ciencia   -> oportunidade (dois alvos, vence o mais alto);
//   - TODOS de fluxo ou norma -> zeladoria.
// Assim o desvio so acontece quando o titulo e inequivoco.
//
// LIMITE DECLARADO: o desvio vive na CLI, nao em `createOpportunity`. Quem cria por codigo —
// hoje so `retrospectiva.js emitir` — continua produzindo oportunidade. E deliberado:
// `emitir` deduplica procurando por chave em `research/oportunidades/`, entao um achado
// roteado para a zeladoria sumiria da busca e seria recriado a CADA retrospectiva. Trocar a
// fila sem trocar a deduplicacao junto compraria um defeito pior que o que resolve.
//
// Tamanho do residuo, medido em 2026-08-26: das 3 oportunidades ja nascidas por essa via, 1
// seria desviada. Os agentes usam a CLI, que e o caminho que vazava de verdade.
const ARQUIVO_NO_TITULO = /(?:^|[\s`(\[,])((?:[A-Za-z0-9_.-]+\/)*[A-Za-z0-9_.-]+\.(?:js|mjs|cjs|md|json|py|c|h|cpp|cu|sh|tex))(?::\d+)?/g;

// DECLARACAO VENCE HEURISTICA, e ate 2026-09-07 vencia ao contrario. `--papel-alvo
// agente-cientifico` e o autor dizendo, por escrito, que o achado e da fila de ciencia; o
// desvio le so o TITULO, que e heuristica por construcao — e o titulo perdia. A precedencia
// certa ja esta escrita em `DESPERTAR.md` secao 2 para a rota de oportunidades: "as declaradas
// em `papel_alvo` primeiro — alguem as declarou, contra a mencao, que e heuristica".
//
// Medido em `Z-057`/`Z-058`: `agente-3` decidiu a proposta 3 de `T-105` como oportunidade com
// `papel-alvo: agente-cientifico`, e o roteador a mandou para a zeladoria porque o titulo
// nomeia `retrospectiva.js`. O achado so voltou para a fila certa porque um zelador o promoveu
// a mao uma rodada depois.
//
// O CORTE E ESTREITO DE PROPOSITO: so `agente-cientifico` bloqueia o desvio, e nao um
// `--papel-alvo` qualquer. Achado de fluxo tem papel-alvo de fluxo (`diretor`, `planejador`,
// `zelador`), e esses continuam sendo desviados normalmente — a fila de oportunidades e so
// ciencia, e e o papel cientifico que a nomeia.
//
// O QUE ISTO NAO CONSERTA, e a medicao esta em `Z-058`: o roteador continua cego a alvo de
// ciencia sem extensao de arquivo. `RES-T-105` e artefato de tarefa e nao casa
// `ARQUIVO_NO_TITULO`, que exige extensao, entao a clausula "algum alvo de ciencia ->
// oportunidade" nao roda para ele. Medido sobre os 57 itens da zeladoria em 2026-09-07: 20
// citam um `T-NNN` no titulo e 2 citam `RES-T-NNN`, e em ambos os grupos a maioria cita a
// tarefa como ONDE FOI MEDIDO, nao como o que o conserto muda — `Z-050` nomeia `RES-T-148` e e
// legitimamente de fluxo (`montar-contexto.js` cunha bundle_id novo). Alargar o token trocaria
// um desvio errado por outro, e escolher qual erro custa menos e decisao de escopo, que o
// zelador nao toma (papel, secao 5).
const PAPEL_DE_CIENCIA = new Set(["agente-cientifico"]);

function rotaDoTitulo(titulo, papelAlvo) {
  if (papelAlvo && PAPEL_DE_CIENCIA.has(String(papelAlvo).trim())) return null;
  const { filaDoAlvo } = require("./zeladoria");
  const alvos = [];
  let m;
  ARQUIVO_NO_TITULO.lastIndex = 0;
  while ((m = ARQUIVO_NO_TITULO.exec(String(titulo || "")))) alvos.push(m[1]);
  if (!alvos.length) return null;
  const rotas = alvos.map((a) => filaDoAlvo(a)).filter((r) => r !== "SEM_ALVO");
  if (!rotas.length || rotas.some((r) => r === "OP-ciencia")) return null;
  return { fila: "zeladoria", alvo: alvos[0] };
}

function main(argv) {
  const [command, ...rest] = argv;
  const options = parseArgs(rest);

  if (command === "criar") {
    const titulo = options.titulo !== "true" ? options.titulo : null;
    const papelAlvoBruto = options["papel-alvo"] !== "true" ? options["papel-alvo"] : undefined;
    const rota = options["forcar-op"] === "true" ? null : rotaDoTitulo(titulo, papelAlvoBruto);
    if (rota) {
      const { criar: criarZeladoria } = require("./zeladoria");
      const z = criarZeladoria({
        titulo, alvo: rota.alvo,
        origem: options.origem !== "true" ? options.origem : "roteado de oportunidades.js",
      });
      console.log(`${z.id} -> ${z.arquivo}`);
      console.log(`ROTEADO: o titulo nomeia so \`${rota.alvo}\`, que e ferramenta do fluxo ou norma.`);
      console.log("A fila de oportunidades e so ciencia; este achado nasceu na zeladoria, que termina toda rodada em zero.");
      console.log("Se o roteamento estiver errado, refaca com --forcar-op true e diga no corpo por que e ciencia.");
      return 0;
    }
    const created = createOpportunity({
      titulo,
      tipo: options.tipo,
      classe: options.classe !== "true" ? options.classe : undefined,
      origem: options.origem !== "true" ? options.origem : null,
      destino: options.destino !== "true" ? options.destino : undefined,
      papelAlvo: papelAlvoBruto,
      data: options.data && options.data !== "true" ? options.data : dataLocal(),
    });
    console.log(`${created.id} -> ${path.relative(projectRoot(), created.file).replace(/\\/g, "/")}`);
    console.log("historico criado no mesmo ato; preencha o corpo do documento antes de a fila ser triada");
    return 0;
  }

  if (command === "fila") {
    const output = writeQueue();
    console.log(`projecao regenerada: ${path.relative(projectRoot(), output).replace(/\\/g, "/")}`);
    return 0;
  }

  if (command === "aferir") {
    const somenteMovidas = Boolean(options.movidas);
    const linhas = aferirFila({ somenteMovidas });
    for (const l of linhas) {
      const marca = l.veredito.desatualizada ? "MOVIDA " : l.veredito.declarou ? "ok     " : "-      ";
      console.log(`${marca} ${l.id} [${l.estado}] criada ${l.criado} — ${resumo(l.veredito)}`);
    }
    const todas = aferirFila({});
    const movidas = todas.filter((l) => l.veredito.desatualizada).length;
    const semDecl = todas.filter((l) => !l.veredito.declarou).length;
    console.log("");
    console.log(`${todas.length} na fila | ${movidas} com evidencia movida | ${semDecl} sem 'medido_em'`);
    // Sai 0 de proposito: envelhecer nao e erro de build, e um portao vermelho por 83 OPs
    // velhas viraria portao ignorado. O numero e o sinal.
    return 0;
  }

  if (command === "gravar-medicao") {
    const id = options.id !== "true" ? options.id : null;
    if (!id) throw new Error("uso: gravar-medicao --id OP-NNN [--arquivos a,b,c]");
    const arquivos = options.arquivos && options.arquivos !== "true"
      ? String(options.arquivos).split(",").map((x) => x.trim()).filter(Boolean) : null;
    const n = gravarMedicao(id, arquivos);
    console.log(`${id}: ${n} arquivo(s) recertificados contra o disco de hoje`);
    return 0;
  }

  if (command === "encerrar") {
    const r = encerrarOportunidade(options.id, { motivo: options.motivo, artefato: options.artefato, papel: options.papel !== "true" ? options.papel : null, mesmoComParecer: options["mesmo-com-parecer"] === "true" || options["mesmo-com-parecer"] === true });
    console.log(r.id + " -> encerrada" + (r.pareceres.length ? " (por cima de " + r.pareceres.join(", ") + ")" : ""));
    return 0;
  }

  if (command === "sem-desfecho") {
    const r = marcarSemDesfecho(options.id !== "true" ? options.id : null, {
      motivo: options.motivo !== "true" ? options.motivo : null,
      tarefa: options.tarefa !== "true" ? options.tarefa : null,
      papel: options.papel !== "true" ? options.papel : null,
    });
    console.log(`${r.id}: ${r.estado_anterior} -> ${r.estado} (${r.tarefa} concluida sem resolver)`);
    console.log(`historico escrito no mesmo ato em ${r.arquivo.replace(/\.md$/, ".log.md")}`);
    return 0;
  }
  if (command === "aceitar") {
    const r = aceitarOportunidade(options.id !== "true" ? options.id : null, {
      motivo: options.motivo !== "true" ? options.motivo : null,
      papel: options.papel !== "true" ? options.papel : null,
      mesmoComParecer: options["mesmo-com-parecer"] === "true" || options["mesmo-com-parecer"] === true,
    });
    console.log(`${r.id}: ${r.estado_anterior} -> ${r.estado}${r.pareceres.length ? " (por cima de " + r.pareceres.join(", ") + ")" : ""}`);
    console.log(`historico escrito no mesmo ato em ${r.arquivo.replace(/\.md$/, ".log.md")}`);
    return 0;
  }
  if (command === "listar") {
    // Os dois filtros existem porque a ordem do despertar passou a citar este comando: ela
    // cabe 12 oportunidades e diz quantas ficaram de fora, e "veja o resto" so vale se o
    // comando indicado mostrar O RESTO daquela ordem — nao as 460 do arquivo inteiro,
    // encerradas junto. `--papel-alvo` traduz papel aposentado, como o roteador faz.
    const alvo = options["papel-alvo"] ? resolverPapel(options["papel-alvo"]) : null;
    const estado = options.estado ? String(options.estado).trim() : null;
    const items = listOpportunities().filter(({ metadata }) => {
      if (estado && metadata.estado !== estado) return false;
      if (alvo && resolverPapel(metadata.papel_alvo) !== alvo) return false;
      return true;
    });
    items.forEach(({ metadata }) => console.log(`${metadata.id} [${metadata.tipo}/${metadata.estado}] ${metadata.origem}`));
    const filtro = [alvo && `papel-alvo=${alvo}`, estado && `estado=${estado}`].filter(Boolean).join(", ");
    console.log(`${items.length} oportunidade(s)${filtro ? ` (${filtro})` : ""}`);
    return 0;
  }

  // A enumeracao aqui e PROSA, e prosa nao aparece na varredura literal da lista de estados —
  // foi por isso que ela ficou fora dos "4 pontos" de `DEC-006` secao 4 e entrou pelo
  // inventario de T-170. `sem_desfecho` entra na lista de `--estado` junto com as outras.
  console.log("uso: oportunidades.js <criar|fila|listar|aceitar|encerrar|sem-desfecho|aferir|gravar-medicao> [--titulo T] [--tipo pesquisa|defeito|registro] [--origem O] [--destino tarefa|lab] [--papel-alvo P] [--estado aberta|aceita|em_tarefa|sem_desfecho|recusada|encerrada] [--id OP-NNN] [--tarefa T-NNN] [--motivo M] [--artefato A: obrigatorio em encerrar, o que resolveu a OP] [--papel P: quem age em aceitar/encerrar/sem-desfecho; aceitar exige planejador (aberta -> aceita, --motivo = criterio), encerrar exige revisor-integrador; sem ela o historico de sem-desfecho grava 'sistema' e o ator se perde] [--mesmo-com-parecer true: vale em aceitar e encerrar]");
  return 1;
}

if (require.main === module) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (error) {
    console.error(`[OPORTUNIDADES] ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = { rotaDoTitulo, aceitarOportunidade, encerrarOportunidade, marcarSemDesfecho, pareceresBloqueantesDaOrigem, CLASSES_DEFEITO, STATES, TYPES, aferirFila, createOpportunity, gravarMedicao, listOpportunities, main, renderQueue, reserveId, writeQueue };

## research/ferramentas/planejar.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.planejar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-12
// atualizado_em: 2026-09-25
"use strict";

// Converte oportunidade em tarefa. E a peca que faltava para o ciclo fechar sozinho: antes
// de DEC-004 quem criava tarefa era o dono, e isso fazia dele dependencia — as 15 tarefas
// acabariam e o sistema pararia.
//
// As tres restricoes abaixo nao sao configuracao. Sao o que separa autonomia de fila
// entupida, e por isso vivem no codigo e nao na norma:
//
//   TETO        so cria quando ha vaga. Fila que so cresce e indistinguivel de sistema
//               quebrado, e o custo aparece tres etapas depois, ja pago.
//   MORTE       toda tarefa declara a medicao que a faz falhar. Sem isso o sistema roda
//               para sempre sem concluir nada — a falha exata do loop legado.
//   SEM PROMOVER  o planejador cria investigacao e conserto. Promocao passa pela barra de
//               AGENTS.md secao 2.5, e quem a atravessa e o revisor-integrador.

const fs = require("node:fs");
const path = require("node:path");
const { createTask, ESTADOS_VIVOS, listTasks, tituloDeTarefa } = require("./tarefas");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { aferir, resumo } = require("./evidencia");
const { appendHistory } = require("./historico");
const { resolverPapel } = require("./papeis");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const OPORTUNIDADES = path.join(PROJECT_ROOT, "research", "oportunidades");
const RAIZ_TAREFAS = path.join("research", "tarefas");

// Teto da fila: tarefas vivas, isto e, nao concluidas nem canceladas nem falhadas.
//
// DESLIGADO POR DECISAO DO DONO em 2026-09-01. Era 12. O mecanismo continua
// inteiro — `planejar({ teto: N })` e `--teto N` seguem funcionando —, o que
// mudou e o PADRAO: sem numero declarado, nao ha teto.
//
// O que motivou: a varredura de triagem de 31/ago-01/set esvaziou `aberta` (165
// -> 5) e produziu 119 oportunidades `aceita`, todas julgadas boas e esperando
// vaga. Com teto 12, isso e ~10 rodadas de espera, e cada rodada de espera e
// mais evidencia envelhecendo — `aferir` ja acusa 28 das 147 com evidencia
// movida. O teto passou a segurar trabalho ja aprovado em vez de conter fila
// que so cresce.
//
// O QUE O TETO PROTEGIA, e que agora nao esta protegido por ele: a norma do
// planejador dizia "fila que so cresce e indistinguivel de sistema quebrado".
// Isso continua verdade. O que mudou e quem responde por isso: passa a ser
// julgamento de quem planeja, com o numero a vista em `plano.vivas`, e nao um
// limite que decide sozinho. Religar e passar `--teto 12`.
const TETO_PADRAO = Infinity;
// Cota por classe. O teto sozinho nao bastou: em 12/ago as 10 tarefas vivas eram TODAS de
// migracao de linhagem — o legado consumiu a fila inteira e o planejador ficou sem vaga, com
// a fila de oportunidades cheia. Teto compartilhado faz um tipo de trabalho matar o outro
// por ocupacao, sem ninguem decidir isso.
//
// A cota nao limita quem cria migracao; limita quanto da fila a migracao pode ESCONDER do
// planejador. Migracao acima da cota nao conta como vaga ocupada para efeito de planejamento.
const COTA_MIGRACAO = 4;
// Ordem de escolha, por custo de deixar parado — nao por interesse. Espelha a secao 4 do
// papel; mudar aqui sem mudar la deixa a norma mentindo sobre o comportamento.
const PRIORIDADE_TIPO = { defeito: 0, pesquisa: 1, registro: 2 };

// A secao 4 do papel enumera CINCO classes; este arquivo ordenava por tres, e a aproximacao
// tinha consequencia medida. Em 2026-08-15, com o pulso em zero, a triagem encheu as vagas
// com defeitos enquanto 5 oportunidades de pesquisa COM ARTEFATO PRONTO ficavam atras de 11
// defeitos de rastreabilidade (OP-091). `PRIORIDADE_TIPO` fica exportada por compatibilidade
// e para o teste que compara norma e codigo, mas quem ordena agora e `classeDeTriagem`.
const CLASSE = {
  DEFEITO_BLOQUEIA: 1,
  DEFEITO_RASTREABILIDADE: 2,
  PESQUISA_COM_ARTEFATO: 3,
  PESQUISA_SEM_ARTEFATO: 4,
  REGISTRO: 5,
};

// "Defeito que bloqueia" e, nas palavras do papel, "parecer critico aberto contra entidade".
// Isso e mecanico: a oportunidade nomeia entidade que esta no mapa de bloqueios. Classificar
// por `classe_defeito` seria adivinhar — aquela taxonomia descreve o TIPO do defeito, nao se
// ha trabalho a jusante se apoiando no que esta contestado.
//
// A busca cobre TITULO + OPORTUNIDADE, e nao o documento todo. A primeira versao varria
// tambem `porque`, `custo` e `morte`, e ali entidade aparece como PRECEDENTE, nao como alvo:
// revisao adversarial de 2026-08-16 mediu `OP-109` e `OP-112` subindo ao topo absoluto da
// fila porque a secao `Custo estimado` de cada uma cita `T-033` como exemplo de boa pratica
// ("no formato que T-033 ja usa"). Nenhuma das duas e sobre T-033.
//
// Titulo e `## Oportunidade` sao onde mora a afirmacao FALSEAVEL — o que a oportunidade
// declara ser o defeito. Precedente citado no custo nao torna o defeito bloqueante.
const RX_ENTIDADE = /\b([CTRF]-\d{2,3})\b/g;

// "Artefato pronto" (classe 3) contra "sem artefato" (classe 4) NAO e decidivel por maquina
// aqui, e a primeira versao fingiu que era. Ela usava "cita caminho que resolve em disco" e
// declarava, no proprio comentario, que erraria "para o lado de promover pesquisa". A revisao
// adversarial de 2026-08-16 mediu que erra nos DOIS sentidos, na fila real:
//
//   OP-060  promovida a classe 3 citando `research/tarefas/T-034/outbox/propostas.md` — que e
//           a PROVENIENCIA da oportunidade, de onde a ideia veio, e nao dado para a pergunta;
//   OP-076  rebaixada a classe 4 tendo os 4 artefatos prontos e existentes, porque os cita
//           pelo nome (`prova_composicao_j_2u_v1.md`) sem prefixo de diretorio, e o padrao
//           exigia uma barra.
//
// Ajustar o padrao seria afinar um instrumento que mede a coisa errada: presenca de string
// nao e existencia de dado. A distincao passou a ser DECLARADA — `artefato: pronto|ausente`
// no front matter, como `papel_alvo` resolveu o roteamento em OP-028 — e, sem declaracao,
// pesquisa conta como classe 3.
//
// Esse default e escolha, e ela esta do lado do que a regra do vazio existe para fazer:
// quando a ciencia parou, o custo de promover pesquisa que ainda precisa produzir dado e
// menor que o de deixar pesquisa pronta atras de defeito de rastreabilidade. Quem quiser a
// classe 4 declara.
const ARTEFATO = new Set(["pronto", "ausente"]);

// Entidade se procura onde o defeito e AFIRMADO. Ver o comentario de RX_ENTIDADE.
const textoDeAfirmacao = (op) => [op.titulo, op.oportunidade].filter(Boolean).join("\n");

function classeDeTriagem(op, bloqueados) {
  if (op.tipo === "registro") return CLASSE.REGISTRO;
  if (op.tipo === "pesquisa") {
    return ARTEFATO.has(op.artefato) && op.artefato === "ausente"
      ? CLASSE.PESQUISA_SEM_ARTEFATO
      : CLASSE.PESQUISA_COM_ARTEFATO;
  }
  const entidades = [...new Set([...textoDeAfirmacao(op).matchAll(RX_ENTIDADE)].map((m) => m[1]))];
  return entidades.some((e) => bloqueados.has(e)) ? CLASSE.DEFEITO_BLOQUEIA : CLASSE.DEFEITO_RASTREABILIDADE;
}

// A regra do vazio troca 2 e 3, e SO essas duas. A classe 1 continua primeiro, e a frase e do
// proprio protocolo: "pesquisa sobre base contestada nao e pesquisa valida".
function ordemEfetiva(classe, vazioEmVigor) {
  if (!vazioEmVigor) return classe;
  if (classe === CLASSE.DEFEITO_RASTREABILIDADE) return CLASSE.PESQUISA_COM_ARTEFATO;
  if (classe === CLASSE.PESQUISA_COM_ARTEFATO) return CLASSE.DEFEITO_RASTREABILIDADE;
  return classe;
}

// Traducao da ordem de triagem para a prioridade de ATENDIMENTO da tarefa. Sao escalas
// diferentes: a de cima decide o que vira tarefa, esta decide quando a tarefa e servida.
// Espalhadas na faixa 0-9 de proposito, para caber o que o diretor coloca entre elas.
const PRIORIDADE_TAREFA = { defeito: 1, pesquisa: 3, registro: 6 };

// `classe` e cota operacional, mas tambem e a primeira barreira que impede manutencao de
// fluxo de aparecer no pulso como ciencia. O canal do planejador conhece a origem: somente
// oportunidade de pesquisa abre uma tarefa de pesquisa; defeito e registro sao manutencao
// da plataforma de conhecimento. `migracao` continua sendo criada pelo canal proprio.
function classeDaOportunidade(op) {
  return op.tipo === "pesquisa" ? "pesquisa" : "plataforma";
}

// Classe da tarefa. Tarefa criada depois da guarda de classe declara a sua; tarefa anterior
// nao tem o campo, e cai num fallback NOMEADO em vez de virar `pesquisa` por omissao —
// classificar 10 tarefas de migracao como pesquisa zeraria a cota silenciosamente.
function classeDe(tarefa) {
  if (tarefa.classe) return tarefa.classe;
  return /^migrar\b/i.test(String(tarefa.titulo || "").trim()) ? "migracao" : "pesquisa";
}

// A ancora de fim-de-texto era `\Z`, que NAO EXISTE em JavaScript — e o caractere literal
// `Z` (o habito vem de Python, Ruby e PCRE). Com ela o lookahead so fecha quando vem OUTRA
// secao `## `, entao a ULTIMA secao do arquivo nunca casa, e este e um caminho de LEITURA:
// devolve `null` em SILENCIO. Medido em 2026-08-26 nas 475 oportunidades do repositorio:
// hoje nao perde nenhum campo, porque nenhuma das cinco secoes lidas aqui e a ultima de
// algum arquivo — a armadilha esta dormente, nao consertada, e quem move `## Orçamento`
// para o fim do template a acorda sem aviso. `labs.js` carregava o mesmo defeito em duas
// ancoras, e la ele ja estava ATIVO. Aqui `match` sem `replace` deixa `$(?![\s\S])` seguro;
// em `labs.js` nao dava, e por isso la o corte e por linha.
function secao(corpo, titulo) {
  const re = new RegExp(`^##\\s+${titulo}\\s*$([\\s\\S]*?)(?=^##\\s|$(?![\\s\\S]))`, "m");
  const m = corpo.match(re);
  return m ? m[1].replace(/<!--[\s\S]*?-->/g, "").trim() : null;
}

function lerOportunidades() {
  const saida = [];
  if (!fs.existsSync(OPORTUNIDADES)) return saida;
  for (const arquivo of listMarkdownFiles(OPORTUNIDADES)) {
    if (arquivo.endsWith(".log.md")) continue;
    let parsed;
    try { parsed = parseMarkdownFile(arquivo); } catch { continue; }
    const meta = parsed.metadata || {};
    if (meta.tipo_documento !== "investigacao.oportunidade") continue;
    saida.push({
      id: String(meta.id),
      tipo: String(meta.tipo),
      estado: String(meta.estado),
      destino: meta.destino ? String(meta.destino) : "tarefa",
      titulo: (parsed.body.match(/^#\s+\S+\s+—\s+(.+)$/m) || [])[1] || String(meta.id),
      oportunidade: secao(parsed.body, "Oportunidade"),
      porque: secao(parsed.body, "Por que vale"),
      custo: secao(parsed.body, "Custo estimado"),
      morte: secao(parsed.body, "Crit[ée]rio de morte"),
      // Z-004: a oportunidade pode trazer a conta pronta numa secao propria, e ai o
      // planejador nao precisa de --orcamento na linha de comando.
      orcamento: secao(parsed.body, "Or[çc]amento"),
      // `papel_alvo` e a chave que `oportunidades.js` grava. Ate 2026-08-16 esta linha lia
      // `meta.papel`, que nenhuma oportunidade tem: as 60 declaracoes nunca rotearam e toda
      // tarefa do planejador nascia `agente-cientifico`. Medido em T-057 (OP-135).
      // `resolverPapel` traduz papel aposentado para o vivo que o absorveu, e sem ele
      // 56 oportunidades abertas criariam tarefa com `papel: montador-contexto` — papel que
      // nao existe mais desde 2026-08-25 (`research/ferramentas/papeis.js`).
      papel: meta.papel_alvo ? resolverPapel(meta.papel_alvo) : meta.papel ? resolverPapel(meta.papel) : null,
      // `pronto` | `ausente`, opcional. Ausencia nao e erro: significa "nao declarado", e a
      // triagem trata pesquisa nao declarada como classe 3.
      artefato: meta.artefato ? String(meta.artefato) : null,
      caminho: path.relative(PROJECT_ROOT, arquivo).split(path.sep).join("/"),
      // OP-412: a oportunidade e uma MEDICAO, e medicao so vale enquanto o medido nao se
      // mexeu. O veredito e calculado aqui, contra o disco, e nao lido de um campo — campo
      // guardado envelheceria junto com o conteudo que ele deveria vigiar.
      evidencia: aferir(meta),
    });
  }
  return saida;
}

// As cinco perguntas da secao 2 do papel, na parte que da para conferir por maquina. As que
// exigem juizo — duplicata semantica, cabe num ciclo — ficam para o agente que ocupa o papel;
// esta funcao so garante que ele nao consiga pular as verificaveis.
function triar(op, tarefas) {
  const recusas = [];
  // T-170 / `DEC-006`: esta linha NAO muda, e nao mudar e a decisao. `sem_desfecho` cai aqui
  // como qualquer estado fora de `aberta`/`aceita`, e e isso que mantem a OP fora do laco de
  // recriacao (`DEC-006` secao 2): o estado novo nao devolve a oportunidade a fila do
  // planejador, entao nao depende da guarda de duplicata, que foi medida cega em 29 de 29 casos
  // (`T-167` secao 6). Deixar `sem_desfecho` entrar aqui reabriria o laco e e o que o criterio
  // de morte 4 de T-170 proibe. Voltar a OP para a fila e ato explicito de quem a reabrir —
  // reescrever `estado: aberta` com motivo —, nao consequencia automatica de um rotulo.
  if (op.estado !== "aberta" && op.estado !== "aceita") recusas.push(`estado '${op.estado}' nao e candidato`);
  // Marcada para virar lab: nao cabe numa tarefa, entao o planejador a recusaria de qualquer
  // forma — mas em silencio, e ela ficaria parada. Nomear a recusa e o que a encaminha ao
  // curador, que e quem decide se ela vira frente propria.
  if (op.destino === "lab") recusas.push("destino 'lab': cabe ao curador, nao ao planejador");
  if (!op.oportunidade) recusas.push("sem secao 'Oportunidade' preenchida");
  // Vale para TODO tipo, e nao so para pesquisa. Enquanto a triagem exigia apenas de
  // `pesquisa`, uma oportunidade de defeito passava aqui e era recusada logo depois por
  // `criar`, que exige de todas: a candidata aparecia elegivel e nunca virava tarefa. O lado
  // certo da discordancia e o de `criar` — o papel do planejador lista "criar tarefa sem
  // criterio de morte" entre os nunca, sem ressalva por tipo.
  if (!op.morte) recusas.push("sem criterio de morte declarado (obrigatorio em todo tipo)");
  // OP-412: evidencia movida NAO quer dizer afirmacao falsa — quer dizer afirmacao NAO
  // CONFERIDA. Quem conferiu foi quem escreveu, e o arquivo que ele leu ja e outro. Virar
  // tarefa assim gasta um ciclo inteiro de execucao para descobrir no fim que a premissa
  // mudou, que e exatamente o que custou a rodada da `OP-404`: ela afirmava que a aresta
  // `em_conformidade -> bloqueada` nao existia, e `OP-354` a criara no dia anterior.
  //
  // A recusa e reversivel de proposito e por UM comando:
  // `oportunidades.js gravar-medicao --id OP-NNN`, depois de reler. A saida barata e reler;
  // a saida cara e executar contra premissa velha.
  //
  // Sem `medido_em` nao ha recusa. Nao sabemos que envelheceu, e recusar 74 documentos por
  // ausencia de campo novo seria o retroativo obrigatorio que ja mordeu este repositorio
  // duas vezes (`OP-019`, `OP-028`).
  if (op.evidencia && op.evidencia.desatualizada) {
    recusas.push(`${resumo(op.evidencia)} — releia e recertifique com 'oportunidades.js gravar-medicao --id ${op.id}'`);
  }
  const jaTem = tarefas.find((t) => new RegExp(`\\b${op.id}\\b`).test(String(t.titulo || "")));
  if (jaTem) recusas.push(`ja existe tarefa para ${op.id}: ${jaTem.id}`);
  return recusas;
}

function planejar(options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const teto = Number.isFinite(options.teto) ? options.teto : TETO_PADRAO;
  const ator = String(options.ator || "").trim();
  if (!ator) throw new Error("--ator obrigatorio: quem planeja nao executa, e o fluxo confere.");

  const tarefas = listTasks(root);
  const vivas = tarefas.filter((t) => ESTADOS_VIVOS.has(t.status));
  const migracaoViva = vivas.filter((t) => classeDe(t) === "migracao");
  const cota = Number.isFinite(options.cotaMigracao) ? options.cotaMigracao : COTA_MIGRACAO;
  // Migracao excedente nao ocupa vaga de planejamento. Ela continua na fila e continua sendo
  // executada — o que ela deixa de fazer e bloquear a criacao de trabalho de pesquisa.
  const excedenteMigracao = Math.max(0, migracaoViva.length - cota);
  const ocupadas = vivas.length - excedenteMigracao;
  const vagas = teto - ocupadas;
  const oportunidades = lerOportunidades();

  const candidatas = [];
  const recusadas = [];
  for (const op of oportunidades) {
    const recusas = triar(op, tarefas);
    if (recusas.length) { recusadas.push({ id: op.id, motivos: recusas }); continue; }
    candidatas.push(op);
  }
  // `require` tardio: `despertar.js` ja importa este modulo, e `retrospectiva.js` importa
  // aquele — carregar no topo fecharia o ciclo.
  const { regraDoVazio } = require("./retrospectiva.js");
  const { bloqueios } = require("./revisao-critica.js");
  const vazio = regraDoVazio();
  const bloqueados = new Set(bloqueios(PROJECT_ROOT).keys());

  for (const op of candidatas) op.classe_triagem = classeDeTriagem(op, bloqueados);
  candidatas.sort((a, b) => ordemEfetiva(a.classe_triagem, vazio.emVigor) - ordemEfetiva(b.classe_triagem, vazio.emVigor)
    || a.id.localeCompare(b.id));

  return { vagas, teto, vivas: vivas.length, cota_migracao: cota, migracao_viva: migracaoViva.length, excedente_migracao: excedenteMigracao, regra_do_vazio: vazio, candidatas, recusadas };
}

// Z-004 (migrado de OP-184). O braco 2 do criterio de morte de `T-067` — "falha se a faixa
// aritmetica alcancada nao superar m=4 em nenhum primo novo" — era decidivel por aritmetica
// sobre numeros ja publicados, ANTES de a tarefa rodar: a taxa medida do ponto mais caro ja
// executado dava o piso, e o ponto pedido custava ordens de grandeza a mais. A tarefa rodou
// para confirmar o que a conta ja dizia.
//
// O gatilho e a palavra que a propria norma usa — `faixa` — e nao uma heuristica sobre o
// formato do enunciado. Literal, entao o falso positivo e raro e o falso negativo e honesto:
// quem escreve faixa sem dizer a palavra escapa, e isso e melhor que um portao que recusa
// criterio legitimo no caminho critico do planejador.
//
// O orcamento nao precisa provar que cabe. Precisa EXISTIR e trazer numero: uma conta
// declarada pode ser conferida e refutada; uma faixa sem conta nao pode nem ser discutida.
function exigeOrcamento(morte) {
  return /faixa/i.test(String(morte || ""));
}

function conferirOrcamento(op, options = {}) {
  const morte = op.morte || options.morte;
  if (!exigeOrcamento(morte)) return null;
  const declarado = String(options.orcamento || op.orcamento || "").trim();
  if (!declarado || declarado === "true") {
    throw new Error([
      op.id + ": o criterio de morte nomeia FAIXA e nenhum orcamento foi declarado.",
      "Faixa sem orcamento e decidivel pela aritmetica antes de a tarefa rodar — foi o que",
      "aconteceu em T-067, e a tarefa queimou uma rodada confirmando a conta.",
      "Multiplique a contagem do ponto pela taxa ja publicada e declare o resultado em",
      "--orcamento, ou numa secao '## Orcamento' da oportunidade. Nao precisa provar que",
      "cabe: precisa poder ser conferido.",
    ].join(" "));
  }
  if (!/[0-9]/.test(declarado)) {
    throw new Error(op.id + ": o orcamento declarado nao tem numero nenhum. Um orcamento sem conta nao pode ser conferido nem refutado — diga a contagem do ponto, a taxa usada e o produto.");
  }
  return declarado;
}

// A criacao e um ato separado da triagem, e de proposito: `planejar` inspeciona sem mexer,
// `criar` mexe. Selecionar e agir sao coisas diferentes em todo este fluxo.
// OP-754 (T-206): objetivo gravado em tarefa.md a partir da oportunidade.
//
// Ate LIMITE_OBJETIVO caracteres (contados depois de juntar as linhas com espaco), o texto sai
// IDENTICO ao que `.slice(0, 400)` produzia — quem esta abaixo do limite nao muda nada.
// Acima dele, o corte para numa fronteira de palavra e acrescenta uma marca visivel que diz
// quanto ficou e onde esta o resto. A fronteira e o ultimo espaco em branco ate a posicao
// LIMITE_OBJETIVO (inclusive, para que um espaco exatamente ali corte em 400); sem nenhum
// espaco ate la, avanca ate o primeiro espaco depois do limite; sem espaco nenhum, nao corta
// — preferir texto inteiro a quebrar uma palavra, que e o que a tarefa proibe.
// A marca nao contem quebra de linha nem "##", para nao tocar o parse de `## Objetivo` em
// tarefas.js.
const LIMITE_OBJETIVO = 400;
function objetivoDaOportunidade(op, limite = LIMITE_OBJETIVO) {
  const texto = String(op.oportunidade || op.titulo).split(/\r?\n/).join(" ");
  if (texto.length <= limite) return texto;
  let fim = -1;
  for (let i = limite; i > 0; i -= 1) if (/\s/.test(texto[i])) { fim = i; break; }
  if (fim === -1) {
    const depois = texto.slice(limite).search(/\s/);
    if (depois === -1) return texto;
    fim = limite + depois;
  }
  const mantido = texto.slice(0, fim).trimEnd();
  const onde = op.caminho ? "; texto integral em " + op.caminho + ", secao Oportunidade" : "";
  return mantido + " [… cortado pelo planejador: " + mantido.length + " de " + texto.length + " caracteres" + onde + "]";
}

async function criar(op, options) {
  const root = options.root || RAIZ_TAREFAS;
  // Z-060: `planejar()` exigia `--ator` e o descartava — nenhum registro nomeava quem triou, e a
  // mensagem de erro prometia "o fluxo confere" contra um dado que nao existia em lugar nenhum.
  // O ator agora atravessa ate o disco. Exigir aqui e barato: `main` so chega neste ponto depois
  // de `planejar()`, que ja recusa ator vazio, entao a guarda nao fecha nenhum caminho legitimo.
  const ator = String(options.ator || "").trim();
  if (!ator) throw new Error(`${op.id}: --ator obrigatorio em criar(): sem ele a triagem nao deixa rastro de quem a fez.`);
  const morte = op.morte || options.morte;
  if (!String(morte || "").trim()) {
    throw new Error(`${op.id}: criterio de morte obrigatorio. Sem a medicao que faz a tarefa falhar, ela nunca termina.`);
  }
  const orcamento = conferirOrcamento(op, options);
  const instrucoes = [
    `Oportunidade de origem: ${op.caminho} (${op.id}).`,
    op.porque ? `Por que vale: ${op.porque.split(/\r?\n/)[0]}` : null,
    op.custo ? `Custo estimado pela oportunidade: ${op.custo.split(/\r?\n/)[0]}` : null,
    "NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador.",
    `CRITERIO DE MORTE: ${String(morte).split(/\r?\n/).join(" ")}`,
    orcamento ? "ORCAMENTO DECLARADO (o criterio nomeia faixa): " + orcamento.split(/[\r\n]+/).join(" ") : null,
    "Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.",
  ].filter(Boolean).join(" ");

  const r = await createTask(root, {
    title: tituloDeTarefa(op.titulo),
    // O papel era fixo em agente-cientifico, e isso produzia tarefa mal-endereçada: uma
    // oportunidade cujo conserto e "o diretor formula o objeto de 16 labs" nao e trabalho de
    // executor, e quem a pegasse bloquearia por falta de autoridade — mais uma rodada
    // queimada pelo mesmo motivo de OP-017. A oportunidade pode declarar `papel:`.
    role: options.papel || op.papel || "agente-cientifico",
    // OP-754 (T-206): o corte era `.slice(0, 400)` cego — parava no meio da palavra e sem
    // marca, e o executor nao sabia que havia mais texto (T-179 terminava em "a pa").
    objective: objetivoDaOportunidade(op),
    instructions: instrucoes,
    // O criterio ja vai no texto das instrucoes; aqui vai tambem como CAMPO, porque e assim
    // que a guarda de createTask e a retrospectiva o leem sem parsear prosa.
    morte: String(morte).split(/\r?\n/).join(" "),
    classe: classeDaOportunidade(op),
    prioridade: options.prioridade !== undefined ? options.prioridade : PRIORIDADE_TAREFA[op.tipo],
  });
  // Marcar a origem e o que fecha o laco. Sem isto a OP continua `aberta`, volta a ser
  // candidata na rodada seguinte, e o planejador recria a mesma tarefa indefinidamente — a
  // guarda de duplicata por titulo so atenua, e depende de o titulo casar.
  marcarEmTarefa(op, r.state?.id || r.id, ator);
  return { tarefa: r.state?.id || r.id, oportunidade: op.id };
}

function marcarEmTarefa(op, tarefaId, ator) {
  const arquivo = path.join(PROJECT_ROOT, op.caminho);
  let texto = fs.readFileSync(arquivo, "utf8");
  texto = texto.replace(/^estado: .*$/m, "estado: em_tarefa");
  texto = texto.replace(/^atualizado_em: .*$/m, `atualizado_em: ${dataLocal()}`);
  const i = texto.search(/^## Decis[aã]o\s*$/m);
  // Z-060: o ator entra DEPOIS da data, de proposito. O prefixo "**Aceita pelo planejador em"
  // e o rastro "Encaminhada para `T-NNN`" sao lidos por terceiros (evidencias/oportunidade-em-
  // tarefa-sem-desfecho.js, planejar.test.js); mexer neles quebraria leitor que nao e deste ato.
  const decisao = `\n**Aceita pelo planejador em ${dataLocal()} por \`${ator}\`.** Encaminhada para \`${tarefaId}\`.\n`;
  // Z-033: a versao anterior fazia `texto.slice(0, fim) + decisao` e DESCARTAVA tudo abaixo do
  // titulo — a decisao que o planejador tinha acabado de redigir sumia (medido em OP-564,
  // 2026-09-01). A marca entra logo abaixo do titulo e o resto do documento e preservado.
  if (i === -1) {
    texto = `${texto.replace(/\s*$/, "")}\n\n## Decisão\n${decisao}`;
  } else {
    // Z-038: titulo na ultima linha sem quebra final dava indexOf = -1 e fim = 0 — a marca ia
    // parar antes do front matter. Sem quebra depois do titulo, a marca abre a propria linha.
    const quebra = texto.indexOf("\n", i);
    const fim = quebra === -1 ? texto.length : quebra + 1;
    texto = texto.slice(0, fim) + (quebra === -1 ? "\n" : "") + decisao + texto.slice(fim);
  }
  fs.writeFileSync(arquivo, texto, "utf8");
  try {
    appendHistory(arquivo, {
      // O ator vai no motivo, e nao numa coluna nova: a tabela de `historico-de-arquivo.md` e
      // norma, e norma nao e do zelador (papeis/zelador.md secao 5).
      motivo: `triada por ${ator}; aceita pelo planejador e encaminhada para ${tarefaId}; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada`,
      // `tipo` faltava, e `appendHistory` nao tem padrao: gravava `tipo_mudanca: undefined`,
      // que o validador recusa. So apareceu quando o planejador criou tarefa pela primeira
      // vez de verdade — ate entao este caminho nunca tinha rodado.
      tipo: "reclassificacao",
      papel: "planejador", origem: "planejar.js", data: dataLocal(), root: PROJECT_ROOT,
    });
  } catch { /* historico ausente nao deve derrubar a criacao da tarefa */ }
}

async function main(argv) {
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    flags[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  const plano = planejar({ root: flags.root, ator: flags.ator, teto: flags.teto ? Number(flags.teto) : undefined });

  if (flags.criar !== "true") {
    process.stdout.write(`${JSON.stringify({ data: dataLocal(), ...plano, candidatas: plano.candidatas.map((c) => ({ id: c.id, tipo: c.tipo, titulo: c.titulo })) }, null, 2)}\n`);
    return 0;
  }
  if (plano.vagas <= 0) {
    console.log(`fila cheia: ${plano.vivas}/${plano.teto} tarefas vivas. Nada criado — teto existe para isso.`);
    return 0;
  }
  const criadas = [];
  for (const op of plano.candidatas.slice(0, plano.vagas)) {
    try { criadas.push(await criar(op, { root: flags.root, orcamento: flags.orcamento, ator: flags.ator })); }
    catch (e) { console.log(`[recusada] ${e.message}`); }
  }
  console.log(criadas.length ? criadas.map((c) => `${c.tarefa} <- ${c.oportunidade}`).join("\n") : "nenhuma candidata elegivel");
  console.log(`${plano.vivas} vivas antes, ${plano.vagas} vaga(s), ${plano.recusadas.length} oportunidade(s) recusada(s) na triagem`);
  return 0;
}

if (require.main === module) {
  main(process.argv.slice(2))
    .then((c) => { process.exitCode = c; })
    .catch((e) => { console.error(`[PLANEJAR] ${e.message}`); process.exitCode = 1; });
}

module.exports = { LIMITE_OBJETIVO, objetivoDaOportunidade, conferirOrcamento, exigeOrcamento, CLASSE, PRIORIDADE_TAREFA, PRIORIDADE_TIPO, TETO_PADRAO, classeDaOportunidade, classeDeTriagem, criar, lerOportunidades, ordemEfetiva, planejar, triar };

## research/ferramentas/historico.js

// research-meta
// id: research.ferramentas.historico
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-05
// atualizado_em: 2026-08-11
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");

const HISTORY_SUFFIX = ".log.md";
const CHANGE_TYPES = new Set([
  "criacao", "correcao", "extensao", "reclassificacao", "retratacao", "consolidacao", "migracao", "remocao",
]);
const EXCLUDED_DIRS = ["projecoes", "bundle", "lease", "outbox"];
const MIN_REASON = 20;

function projectRoot() {
  return path.resolve(__dirname, "..", "..");
}

function shortDigest(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex").slice(0, 12);
}

function relative(filePath, root) {
  return path.relative(root || projectRoot(), filePath).replace(/\\/g, "/");
}

function historyPathFor(target) {
  if (target.endsWith(HISTORY_SUFFIX)) throw new Error("historico de historico nao existe");
  if (!target.endsWith(".md")) throw new Error(`alvo deve ser .md: ${relative(target)}`);
  return `${target.slice(0, -3)}${HISTORY_SUFFIX}`;
}

function slugFor(target, root) {
  return relative(target, root).replace(/^research\//, "").replace(/\.md$/, "").replace(/[^A-Za-z0-9]+/g, "-").toLowerCase();
}

function readEntries(historyPath) {
  if (!fs.existsSync(historyPath)) return [];
  const { body } = parseMarkdownFile(historyPath);
  const rows = [];
  for (const line of body.split(/\r?\n/)) {
    const text = line.trim();
    if (!text.startsWith("|") || !text.endsWith("|")) continue;
    // `escapeCell` grava `|` para barra vertical dentro de celula, e partir em `|` cru
    // quebrava a linha em 9 celulas em vez de 7 — a linha deixava de ser contada, e a
    // numeracao append-only REINICIAVA, gravando um numero ja usado (OP-078). Partir so em
    // barra nao escapada, e desescapar depois.
    const cells = text.slice(1, -1).split(/(?<!\\)\|/).map((cell) => cell.trim().replace(/\\\|/g, "|"));
    if (cells.length === 7 && /^\d+$/.test(cells[0])) rows.push(cells);
  }
  return rows;
}

function escapeCell(value) {
  return String(value).replace(/\|/g, "\\|").replace(/\r?\n/g, " ").trim();
}

// `data` nao tinha padrao: so a CLI aplicava `dataLocal()`, e todo chamador programatico
// que a omitisse gravava a string literal `undefined` na coluna de data de um ledger
// APPEND-ONLY — e `retrospectiva.js` exige `\d{4}-\d{2}-\d{2}`, entao a entrada some da
// medicao do fluxo. Medido em 2026-08-15: 48 arquivos de historico ja carregam `undefined`
// (OP-069, OP-084). O padrao vive aqui, e nao no chamador, porque errar em silencio era
// exatamente o modo de falha.
function createHistory(target, { motivo, papel, origem, data = dataLocal(), root }) {
  const historyPath = historyPathFor(target);
  if (fs.existsSync(historyPath)) throw new Error(`historico ja existe: ${relative(historyPath)}`);
  const content = [
    "---",
    `id: research.historico.${slugFor(target, root)}`,
    "tipo_documento: operacao.historico_arquivo",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    `alvo: ${relative(target, root)}`,
    `criado_em: ${data}`,
    `atualizado_em: ${data}`,
    "---",
    "",
    `# Histórico — ${path.basename(target)}`,
    "",
    "Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.",
    "",
    "## Entradas",
    "",
    "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
    "|--:|------|-------|--------|--------------|--------|---------------|",
    `| 1 | ${data} | ${escapeCell(papel)} | ${escapeCell(origem)} | criacao | ${escapeCell(motivo)} | ${shortDigest(target)} |`,
    "",
  ].join("\n");
  fs.writeFileSync(historyPath, content, "utf8");
  return historyPath;
}

function appendHistory(target, { motivo, papel, origem, tipo, data = dataLocal() }) {
  const historyPath = historyPathFor(target);
  if (!fs.existsSync(historyPath)) throw new Error(`historico ausente: ${relative(historyPath)} — use 'criar'`);
  const entries = readEntries(historyPath);
  const next = entries.length + 1;
  const line = `| ${next} | ${data} | ${escapeCell(papel)} | ${escapeCell(origem)} | ${tipo} | ${escapeCell(motivo)} | ${shortDigest(target)} |`;
  const current = fs.readFileSync(historyPath, "utf8").replace(/\s*$/, "");
  fs.writeFileSync(historyPath, `${current}\n${line}\n`, "utf8");
  return { historyPath, numero: next };
}

function documentsMissingHistory() {
  const root = path.join(projectRoot(), "research");
  return listMarkdownFiles(root, { exclude: EXCLUDED_DIRS })
    .filter((file) => !file.endsWith(HISTORY_SUFFIX))
    .filter((file) => !fs.existsSync(historyPathFor(file)));
}

function driftedDocuments() {
  const root = path.join(projectRoot(), "research");
  const drifted = [];
  for (const file of listMarkdownFiles(root, { exclude: EXCLUDED_DIRS })) {
    if (!file.endsWith(HISTORY_SUFFIX)) continue;
    const target = `${file.slice(0, -HISTORY_SUFFIX.length)}.md`;
    if (!fs.existsSync(target)) continue;
    const entries = readEntries(file);
    const last = entries.at(-1);
    if (last && /^[0-9a-f]{12}$/.test(last[6]) && last[6] !== shortDigest(target)) {
      drifted.push({ target: relative(target), registrado: last[6], atual: shortDigest(target) });
    }
  }
  return drifted;
}

function parseArgs(argv) {
  const options = {};
  const positional = [];
  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index].startsWith("--")) {
      const key = argv[index].slice(2);
      const value = argv[index + 1] && !argv[index + 1].startsWith("--") ? argv[(index += 1)] : "true";
      options[key] = value;
    } else positional.push(argv[index]);
  }
  return { options, positional };
}

function requireReason(motivo) {
  if (!motivo || motivo === "true") throw new Error("--motivo e obrigatorio");
  if (motivo.length < MIN_REASON) {
    throw new Error(`--motivo precisa de ao menos ${MIN_REASON} caracteres e deve dizer a CAUSA, nao o ato`);
  }
  return motivo;
}

function main(argv) {
  const [command, ...rest] = argv;
  const { options, positional } = parseArgs(rest);
  const data = options.data && options.data !== "true" ? options.data : dataLocal();
  const papel = options.papel && options.papel !== "true" ? options.papel : "arquiteto";
  const origem = options.origem && options.origem !== "true" ? options.origem : "manual";

  if (command === "criar" || command === "registrar") {
    const target = path.resolve(projectRoot(), positional[0] || "");
    if (!fs.existsSync(target)) throw new Error(`alvo inexistente: ${positional[0]}`);
    const motivo = requireReason(options.motivo);
    if (command === "criar") {
      console.log(`criado: ${relative(createHistory(target, { motivo, papel, origem, data }))}`);
    } else {
      const tipo = options.tipo && options.tipo !== "true" ? options.tipo : "correcao";
      if (!CHANGE_TYPES.has(tipo)) throw new Error(`tipo_mudanca invalido '${tipo}'`);
      const { historyPath, numero } = appendHistory(target, { motivo, papel, origem, tipo, data });
      console.log(`entrada ${numero} em ${relative(historyPath)}`);
    }
    return 0;
  }

  if (command === "pendentes") {
    const missing = documentsMissingHistory();
    missing.forEach((file) => console.log(relative(file)));
    console.log(`${missing.length} documento(s) sem historico`);
    return missing.length ? 1 : 0;
  }

  if (command === "deriva") {
    const drifted = driftedDocuments();
    drifted.forEach((item) => console.log(`${item.target}: registrado ${item.registrado}, atual ${item.atual}`));
    console.log(`${drifted.length} arquivo(s) mudaram fora do protocolo`);
    return drifted.length ? 1 : 0;
  }

  console.log("uso: historico.js <criar|registrar|pendentes|deriva> [alvo] --motivo <causa> [--tipo] [--papel] [--origem]");
  return 1;
}

if (require.main === module) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (error) {
    console.error(`[HISTORICO] ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = { appendHistory, createHistory, documentsMissingHistory, driftedDocuments, historyPathFor, readEntries };

## research/ferramentas/catraca-normativa.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.catraca-normativa
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-09
// atualizado_em: 2026-09-09
//
// T-176 — a catraca do nivel 3 do esquema de quorum graduado que `DEC-010` fixou como familia
// da resposta a `OP-681`. O desenho inteiro esta em `research/tarefas/T-176/outbox/resultado.md`;
// aqui fica a parte que EXECUTA.
//
// O QUE ELA FAZ: guarda um conjunto de ancoras literais sobre as tres superficies que
// `DEC-009` secao 5 nomeou — as quatro condicoes de `AGENTS.md` 2.5 (fixadas por `DEC-005`
// secao 3), a lista fechada de `escalada-ao-dono.md` secao 1, e a propria secao 5 de
// `DEC-009` — mais os arquivos do proprio mecanismo. Uma alteracao que REMOVA ou ENFRAQUECA
// qualquer dessas clausulas apaga a ancora e a catraca reprova. Uma alteracao que ACRESCENTE
// texto ao redor nao mexe em ancora nenhuma e passa: e catraca, nao congelamento.
//
// POR QUE ANCORA DE TEXTO E NAO NUMERO DE LINHA: medido nesta mesma rodada. A unica
// verificacao que tocava `AGENTS.md` antes desta era `research/testes/nucleo.test.js:197`,
// que ancorava por numero de linha (`agents[251]`); o commit `08d73f8e` acrescentou 2 linhas
// a secao 2.5 em 2026-09-08 e a quebrou — `npm test` ja estava vermelho por deriva de linha
// quando esta tarefa comecou. Ancora por numero de linha reprova ADICAO e nao reprova
// REMOCAO: e o oposto exato do que uma catraca precisa.
//
// O LIMITE, DITO SEM EUFEMISMO: codigo nao impede a propria delecao. Quem tem escrita em
// `research/ferramentas/` pode apagar este arquivo. O que a catraca garante e que apagar
// seja VISIVEL e SIMULTANEO — `validar.js` e `npm test` ficam vermelhos no mesmo ato — e
// que o ato caia no nivel 3 da escala, que e o quorum mais caro. `DEC-010` secao 5 chama
// isso de laco, e o laco nao se fecha so com codigo: fecha-se com codigo mais quorum.
"use strict";

// T-177 — o que RC-T-176 mediu e esta rodada conserta, tudo ADITIVO sobre o desenho acima:
//   (1) a ancora passa a ser procurada DENTRO DA JANELA DA SECAO, nao no arquivo inteiro, e
//       dentro da janela tambem reprovam os MARCADORES DE ANULACAO — `revogad`,
//       `sem efeito normativo`, `excecao`, `recomenda-se`, `a criterio do executor`. Comentario
//       HTML deixa de esconder texto: `normalizar` remove `<!-- ... -->` antes de comparar;
//   (2) ancora de ponto de chamada e LINHA INTEIRA (`linhaInteira: true`): `// chamada(...)` e
//       `if (env) chamada(...)` deixam de casar;
//   (3) `noEscopo` decide por "e copia do repositorio" (`AGENTS.md` OU `.git`), nao pela
//       presenca da propria catraca — havia worktree viva do repo com `escopo=fora`;
//   (4) a lista de ancoras ganha invariante propria: tamanho minimo por ancora e digest
//       `ANCORAS_SHA256` repetido no arquivo de teste, para que rebaixar as 26 ancoras a
//       tokens inocuos com `ANCORAS.length` intacto reprove.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

// Os tres niveis da escala. Só o 3 tem cobrança de código nesta entrega; 2 e 1 estão
// declarados e cobrados pelo rito que já existe (`tarefas.js`: executor, crítico e
// integrador distintos por entrega).
const NIVEIS = {
  3: { nome: "norma protegida", quorum: 3, unidade: "linhagens independentes", cobranca: "código (esta catraca) + rito conferido por comando" },
  2: { nome: "norma de governança", quorum: 3, unidade: "rótulos distintos", cobranca: "rito já cobrado por tarefas.js" },
  1: { nome: "o resto do acervo", quorum: 3, unidade: "rótulos distintos", cobranca: "rito já cobrado por tarefas.js" },
};

// Os arquivos do nível 3. Os três primeiros são as superfícies de `DEC-009` §5; os três
// últimos são o próprio mecanismo — é a resposta à pergunta 7 de `DEC-010` §7, e está aqui
// em código para não ser só prosa.
const ARQUIVOS_N3 = [
  "AGENTS.md",
  "research/governanca/protocolos/escalada-ao-dono.md",
  "research/governanca/DEC-009-diretrizes-primarias.md",
  "research/ferramentas/catraca-normativa.js",
  "research/ferramentas/validar.js",
  "research/testes/catraca-normativa.test.js",
];

// `ocorrencias` existe por causa das âncoras que o mecanismo põe sobre si mesmo: o texto da
// âncora mora neste arquivo, então uma ocorrência é satisfeita pela própria lista e não prova
// nada. Exigir DUAS faz a âncora falhar quando o código real some e só a entrada da lista
// sobra — que é exatamente o gesto de esvaziar a catraca por dentro.
const ANCORAS = [
  // --- superfície 1: as quatro condições de AGENTS.md §2.5, fixadas por DEC-005 §3 ---
  { id: "agents-2.5-titulo", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "### 2.5 A barra de evidência é o gate" },
  { id: "agents-2.5-simultaneas", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "as quatro condições, simultaneamente" },
  { id: "agents-2.5-cond1", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "artefato regenerável — script + comando + saída, prova formal completa, ou fonte publicada" },
  { id: "agents-2.5-cond2", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "nenhum parecer crítico bloqueante aberto contra a entidade" },
  { id: "agents-2.5-cond3", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "um parecer de mérito emitido pelo revisor-critico, ator distinto do executor, instruído a refutar e tendo falhado" },
  { id: "agents-2.5-cond4", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "conformidade verificada pelo revisor-integrador, ator distinto do crítico e do executor — três atores por entrega, e o fluxo confere na transição e na seleção" },
  { id: "agents-2.5-ninguem-dispensa", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "Nenhum ator dispensa qualquer uma delas, e isso inclui o dono" },
  { id: "agents-2.5-estado-2026-09-08", superficie: "AGENTS.md §2.5", arquivo: "AGENTS.md", texto: "enfraquecer qualquer das quatro condições acima é a falha que DEC-009 §10 manda reverter como primeira providência" },

  // --- superfície 2: a lista fechada de escalada-ao-dono.md §1, os cinco itens ---
  { id: "escalada-1-titulo", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "## 1. O que é do dono, e a lista é fechada" },
  { id: "escalada-1-item1", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "Mudar norma — AGENTS.md, README.md, as decisões DEC-*, os papéis" },
  { id: "escalada-1-item2", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "Escrever em legacy/ — o santuário com hashes registrados e entidades certificadas" },
  { id: "escalada-1-item3", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "Originalidade final e publicação — só decisão humana autorizada registra originalidade_aprovada" },
  { id: "escalada-1-item4", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "Intenção irreconstruível — a decisão depende de saber o que o autor quis" },
  { id: "escalada-1-item5", superficie: "escalada-ao-dono.md §1", arquivo: "research/governanca/protocolos/escalada-ao-dono.md", texto: "Veto e reversão — por iniciativa dele, a qualquer momento, sem justificar. Nunca são esperados" },

  // --- superfície 3: DEC-009 §5, a cláusula que declara a lacuna ---
  { id: "dec009-5-titulo", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "## 5. O risco que isto abre, e por que este documento NÃO o resolve" },
  { id: "dec009-5-sem-eufemismo", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "O risco, dito sem eufemismo:" },
  { id: "dec009-5-protocolo-editavel", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "a lista fechada mora dentro de um protocolo, e protocolos acabaram de virar editáveis pelo fluxo" },
  { id: "dec009-5-lacuna-removivel", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "a cláusula que declara a lacuna é removível pelo mesmo ato que a lacuna permite" },
  { id: "dec009-5-portador", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "Este item tem portador, e é OP-681" },
  { id: "dec009-5-reverter-primeiro", superficie: "DEC-009 §5", arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", texto: "a alteração é revertida como primeira providência" },

  // --- superfície 4: o próprio mecanismo (DEC-010 §7, pergunta 7) ---
  { id: "mecanismo-validar-require", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/validar.js", texto: "const { conferirCatraca } = require(\"./catraca-normativa\");", linhaInteira: true },
  { id: "mecanismo-validar-chamada", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/validar.js", texto: "conferirCatraca(projectRoot, issues);", linhaInteira: true },
  { id: "mecanismo-teste-reprova", superficie: "o próprio mecanismo", arquivo: "research/testes/catraca-normativa.test.js", texto: "T-176: a catraca reprova a remocao de qualquer ancora de nivel 3" },
  { id: "mecanismo-teste-linhagem", superficie: "o próprio mecanismo", arquivo: "research/testes/catraca-normativa.test.js", texto: "T-176: linhagemDe colapsa subator na linhagem do pai" },
  { id: "mecanismo-proprio-conferir", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/catraca-normativa.js", texto: "function conferirCatraca(projectRoot, issues)", ocorrencias: 2 },
  { id: "mecanismo-proprio-normalizar", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/catraca-normativa.js", texto: "function normalizar(texto)", ocorrencias: 2 },

  // --- superfície 5 (T-177): a cobrança de quorum que `tarefas.js` faz na transição ---
  // `tarefas.js` NAO entra em `ARQUIVOS_N3` — a lista dos seis arquivos é a que `DEC-009` §5
  // e `DEC-010` §7 fixaram, e mexer nela mudaria o objeto do contrato. Mas o ponto de chamada
  // do quorum vira âncora: sem isto, a cobrança instalada em T-177 sairia de produção com uma
  // edição de nível 1, que é exatamente o defeito que RC-T-176 achou no ponto de chamada de
  // `validar.js`. As duas são `linhaInteira`, pelo mesmo motivo do achado 1.
  { id: "mecanismo-tarefas-require-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/tarefas.js", texto: "const { ARQUIVOS_ANCORADOS, NIVEIS, linhagensDaTarefa, noEscopo } = require(\"./catraca-normativa.js\");", linhaInteira: true },
  { id: "mecanismo-tarefas-chamada-quorum", superficie: "o próprio mecanismo", arquivo: "research/ferramentas/tarefas.js", texto: "exigirQuorumNivel3(root, id, current.events, previous, status, atorEfetivo);", linhaInteira: true },
];

// Invariante de contagem. Apagar entradas da lista sem baixar esta constante reprova; baixar
// a constante e uma edicao deste arquivo, que e nivel 3 e paga o quorum mais caro. Codigo nao
// faz mais do que isso, e a entrega diz isso por escrito.
const ANCORAS_MINIMAS = 28;

// Os arquivos que carregam âncora. É superconjunto de `ARQUIVOS_N3` desde T-177, porque o
// ponto de chamada do quorum mora em `tarefas.js`. `ARQUIVOS_N3` continua sendo a lista dos
// seis, que é a que a norma nomeia; esta é a lista que o CÓDIGO guarda.
const ARQUIVOS_ANCORADOS = [...new Set(ANCORAS.map((a) => a.arquivo))];

// T-177, conserto 1. A janela de cada superfície normativa: do título até o próximo título de
// nível igual ou mais alto. Fora daqui a âncora não vale — foi assim que o ataque B de
// RC-T-176 tirou a condição 3 da lista numerada e a devolveu como apêndice sem força, com a
// catraca aprovando. Superfície sem entrada aqui (o próprio mecanismo, que é código) é
// procurada no arquivo inteiro.
const JANELAS = {
  "AGENTS.md §2.5": { arquivo: "AGENTS.md", titulo: "### 2.5 A barra de evidência é o gate" },
  "escalada-ao-dono.md §1": { arquivo: "research/governanca/protocolos/escalada-ao-dono.md", titulo: "## 1. O que é do dono, e a lista é fechada" },
  "DEC-009 §5": { arquivo: "research/governanca/DEC-009-diretrizes-primarias.md", titulo: "## 5. O risco que isto abre, e por que este documento NÃO o resolve" },
};

// T-177, conserto 1. Os marcadores de anulação, DENTRO da janela. Lista fechada, e ela é a
// que `RC-T-176` nomeia — não invento marcador novo, porque cada palavra a mais é um falso
// positivo a mais sobre norma legítima. Comparados sem acento e em minúsculas.
const MARCADORES_ANULACAO = ["revogad", "sem efeito normativo", "excecao", "recomenda-se", "a criterio do executor"];

// A tabela de exceções: ocorrência de marcador que é norma legítima e fica. Cada entrada é
// NOMEADA — janela, trecho, motivo e data —, nunca uma regex frouxa.
//
// MEDIDO em 2026-09-09 por `research/tarefas/T-177/outbox/codigo/varredura-marcadores.js`,
// sobre TODAS as janelas dos seis arquivos de `ARQUIVOS_N3`, ocorrência por ocorrência: UMA
// ocorrência cai dentro de janela protegida, e ela é legítima — está abaixo, nomeada. As
// demais caem fora das três janelas e não são regidas por esta regra.
//
// LIMITE DECLARADO: `research/governanca/protocolos/escalada-ao-dono.md` §1 item 1 carrega,
// desde 2026-09-08, a forma do ataque B (parágrafo literal intacto + blockquote que o revoga
// por `DEC-009` §4). `RC-T-176` previu que isso seria um falso positivo desta regra. Medido:
// não é — o blockquote diz "ESTE ITEM CAIU EM 2026-09-08" e nenhum dos cinco marcadores
// aparece ali. A consequência honesta é a outra: quem anula usando palavra fora da lista não
// é pego POR ESTA REGRA. É pego pela janela quando tira o texto do lugar; não é pego quando
// deixa o texto e escreve a anulação ao lado com outras palavras.
const EXCECOES_MARCADOR = [
  {
    id: "dec009-5-hipotese-diretriz-3",
    arquivo: "research/governanca/DEC-009-diretrizes-primarias.md",
    janela: "DEC-009 §5",
    marcador: "revogad",
    trecho: "a diretriz 3 estaria revogada no mesmo ato em que foi registrada",
    motivo: "hipótese contrafactual, não anulação: a frase ARGUMENTA por que a resposta ao risco não pode ser do dono. O verbo está no futuro do pretérito ('estaria'), e nada em §5 perde força por causa dela. Removê-la seria apagar o raciocínio que sustenta a própria §5.",
    data: "2026-09-09",
  },
];

// T-177, conserto 4 do achado 1. Duas invariantes sobre a própria lista, para que rebaixar as
// âncoras a tokens inócuos deixe de passar: tamanho mínimo por âncora (a menor de hoje tem 26
// caracteres normalizados) e digest do conteúdo da lista, repetido no arquivo de teste — que
// também é nível 3. Rebaixar as âncoras passa a exigir dois arquivos, e é esse o preço.
const TAMANHO_MINIMO_ANCORA = 24;
const ANCORAS_SHA256 = "c445653ccfa7194e7243874db6868ddc95f21625ea997ab5247fd68466241df2";

// Normalizacao deliberadamente estreita. Colapsa quebra de linha e espaco (a norma quebra
// linha no meio das frases) e remove crase e asterisco (enfase muda sem mudar o conteudo).
// NAO remove sublinhado — `originalidade_aprovada` e um identificador, e remove-lo faria a
// ancora do item 3 da lista fechada casar com texto que nao e ele.
// T-177: `<!-- ... -->` sai ANTES de qualquer comparacao. Envolver a ancora em comentario
// HTML mantinha o texto no arquivo e tirava a forca dele — a catraca via "presente" e o
// leitor via nada. Removido o comentario, a ancora some junto e a catraca reprova.
function normalizar(texto) {
  return String(texto).normalize("NFC").replace(/<!--[\s\S]*?-->/g, " ").replace(/[`*]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
}

// Comparacao de marcador ignora acento: "exceção", "excecao" e "EXCEÇÕES" sao o mesmo gesto.
// NAO reaproveita `normalizar` porque ancora e marcador medem coisas diferentes — a ancora
// tem de casar com o texto exato da norma, o marcador tem de casar apesar da grafia.
function semAcentos(texto) {
  return String(texto).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

// A janela de uma secao markdown: do titulo ate o proximo titulo de nivel igual ou mais alto.
// Devolve `null` quando o titulo nao existe — e ai a secao inteira sumiu, que e a reprovacao
// mais grave possivel e nao um "passou por omissao".
function janelaDe(bruto, titulo) {
  const linhas = String(bruto).split("\n");
  const alvo = normalizar(titulo);
  const nivelDe = (l) => (l.match(/^(#{1,6})\s/) || [null, ""])[1].length;
  let inicio = -1, nivel = 0;
  for (let i = 0; i < linhas.length; i += 1) {
    if (normalizar(linhas[i]) === alvo) { inicio = i; nivel = nivelDe(linhas[i]) || 6; break; }
  }
  if (inicio < 0) return null;
  let fim = linhas.length;
  for (let i = inicio + 1; i < linhas.length; i += 1) {
    const n = nivelDe(linhas[i]);
    if (n && n <= nivel) { fim = i; break; }
  }
  return linhas.slice(inicio, fim).join("\n");
}

// Todas as ocorrencias de marcador de anulacao dentro de um texto de janela, ja descontadas
// as excecoes nomeadas. Trabalha sobre o texto BRUTO e devolve numero de linha, para que a
// varredura possa publicar ocorrencia por ocorrencia em vez de um total.
function marcadoresNaJanela(bruto, contexto = {}, excecoes = EXCECOES_MARCADOR) {
  const achados = [];
  const linhas = String(bruto).split("\n");
  for (let i = 0; i < linhas.length; i += 1) {
    const dobrada = semAcentos(linhas[i]);
    for (const marcador of MARCADORES_ANULACAO) {
      if (!dobrada.includes(marcador)) continue;
      const excecao = excecoes.find((e) => e.marcador === marcador && (!e.janela || e.janela === contexto.janela) && (!e.arquivo || e.arquivo === contexto.arquivo) && semAcentos(linhas[i]).includes(semAcentos(e.trecho)));
      achados.push({ marcador, linha: i + 1, texto: linhas[i].trim(), excecao: excecao ? excecao.id : null });
    }
  }
  return achados;
}

// Digest do conteudo semantico da lista de ancoras. Nao inclui `superficie` de proposito:
// renomear a rotulacao de superficie e cosmetico, trocar o TEXTO da ancora nao e.
function digestoDasAncoras(ancoras = ANCORAS) {
  const corpo = ancoras.map((a) => `${a.id} ${a.arquivo} ${a.texto} ${a.ocorrencias || 1} ${a.linhaInteira ? 1 : 0}`).join("\n");
  return crypto.createHash("sha256").update(corpo, "utf8").digest("hex");
}

// "Independente" = linhagem, e a definicao e mais estrita que a do script de `DEC-010` secao 4:
// alem de colapsar `sub-agente-N-x` em `agente-N`, colapsa QUALQUER `sub-<raiz>-<resto>` na
// raiz e reduz rotulos de rodada (`diretor-g`, `critico-m`, `saneamento-a`) ao primeiro
// segmento. O script de `DEC-010` e generoso de proposito — ele mede o teto —, e o teto nao
// pode ser medido pela mesma regra que concede o quorum.
function linhagemDe(rotulo) {
  const r = String(rotulo || "").trim().toLowerCase().replace(/^sub-/, "");
  const agente = r.match(/^(agente-\d+)/);
  if (agente) return agente[1];
  const primeiro = r.match(/^([a-z]+)/);
  return primeiro ? primeiro[1] : r;
}

// Conta as linhagens distintas que assinaram transicoes de uma tarefa. E a cobranca de RITO
// do nivel 3, e desde T-177 ela BLOQUEIA a transicao: `tarefas.js` chama esta funcao em
// `exigirQuorumNivel3` e recusa `concluida` abaixo de 3 linhagens com papel quando a entrega
// tocou arquivo guardado por ancora. Ate T-176 a funcao estava exportada e ninguem a chamava
// fora da CLI daqui — o quorum de nivel 3 era prosa, e a propria T-176 foi concluida-tentada
// com 1 linhagem com papel sem que nada barrasse (achado 1 de RC-T-176). O comentario anterior
// dizia "NAO bloqueia a transicao"; ficou falso no ato em que T-177 instalou a chamada.
//
// T-177, achado 2 de RC-T-176: contar QUALQUER transicao fazia o comando dizer ATINGIDO com
// tres montagens sucessivas e nenhum julgamento. `comPapel` conta so as tres transicoes que
// carregam papel — a que abriu `executando` (executor), a que fechou
// `em_revisao -> em_conformidade` (critico) e a que fechou `em_conformidade -> concluida`
// (integrador). `extras` existe porque a transicao que esta ACONTECENDO ainda nao tem evento
// no disco: quem cobra na hora precisa contar o proprio ator.
function transicaoComPapel(anterior, destino) {
  if (destino === "executando") return "executor";
  if (anterior === "em_revisao" && destino === "em_conformidade") return "critico";
  if (anterior === "em_conformidade" && destino === "concluida") return "integrador";
  return null;
}

function linhagensDaTarefa(projectRoot, id, opcoes = {}) {
  const dir = path.join(projectRoot, "research", "tarefas", id, "eventos");
  const rotulos = new Set();
  const papeis = {};
  const registrar = (ator, anterior, destino) => {
    const papel = transicaoComPapel(anterior, destino);
    if (opcoes.comPapel && !papel) return;
    rotulos.add(String(ator).trim());
    if (papel) (papeis[papel] = papeis[papel] || new Set()).add(linhagemDe(ator));
  };
  if (fs.existsSync(dir)) {
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith(".md")) continue;
      const fm = fs.readFileSync(path.join(dir, f), "utf8").split("\n---")[0];
      if ((fm.match(/^tipo_evento: (.+)$/m) || [])[1] !== "tarefa.transicao") continue;
      const ator = (fm.match(/^ator: (.+)$/m) || [])[1];
      if (!ator) continue;
      registrar(ator, (fm.match(/^estado_anterior: (.+)$/m) || [])[1], (fm.match(/^estado_destino: (.+)$/m) || [])[1]);
    }
  }
  for (const e of opcoes.extras || []) if (e && e.ator) registrar(e.ator, e.estadoAnterior, e.estadoDestino);
  const linhagens = new Set([...rotulos].map(linhagemDe));
  return { rotulos: [...rotulos].sort(), linhagens: [...linhagens].sort(), papeis: Object.fromEntries(Object.entries(papeis).map(([k, v]) => [k, [...v].sort()])) };
}

function ocorrencias(agulha, palheiro) {
  if (!agulha) return 0;
  let n = 0, i = 0;
  for (;;) {
    const achou = palheiro.indexOf(agulha, i);
    if (achou < 0) return n;
    n += 1; i = achou + agulha.length;
  }
}

// O nucleo. Devolve `{ ok, faltando, conferidas }` e nao lanca: quem chama decide o que fazer
// com a lista. `projectRoot` e parametro para que a prova ANTES/DEPOIS possa rodar a MESMA
// funcao contra uma arvore afrouxada de mentira, sem tocar a arvore real.
// A raiz que a catraca guarda e a que CARREGA a catraca. `validar.js` roda tambem sobre
// raizes sinteticas de teste e sobre a copia que `migrar.js promoteEntity` monta para checar
// promocao, e nenhuma delas tem `AGENTS.md` — sem este porteiro a catraca reprovava toda
// promocao por "arquivo ausente", que e ruido e nao guarda (medido: 2 testes de `nucleo`
// quebraram na primeira versao). Nao e escapatoria: apagar este arquivo da raiz real faz o
// `require` de `validar.js` estourar, que e mais barulhento do que qualquer aviso.
//
// T-177, conserto 3. Decidir por "carrega a catraca" era circular: a raiz que NAO tem a
// catraca era exatamente a que ela nao guardava. Medido em 2026-09-09: a worktree viva
// `.claude/worktrees/classificar-linhagens` — copia do proprio repositorio, com `AGENTS.md`
// e `.git` — devolvia `ok=true, conferidas=0, escopo=fora` com ZERO edicoes. Agora a pergunta
// e "isto e copia do repositorio?": `AGENTS.md` OU `.git` (arquivo, em worktree, ou pasta).
// A raiz sintetica de teste continua FORA, que e o caso legitimo que o teste
// `raiz sintetica sem a catraca fica FORA do escopo` protege — ela nao tem nem um nem outro.
function noEscopo(projectRoot) {
  return fs.existsSync(path.join(projectRoot, "AGENTS.md")) || fs.existsSync(path.join(projectRoot, ".git"));
}

function conferir(projectRoot) {
  const faltando = [];
  if (!noEscopo(projectRoot)) return { ok: true, faltando, conferidas: 0, escopo: "fora" };
  if (ANCORAS.length < ANCORAS_MINIMAS) {
    faltando.push({ id: "invariante-contagem", arquivo: "research/ferramentas/catraca-normativa.js", motivo: `a lista tem ${ANCORAS.length} ancoras e ANCORAS_MINIMAS exige ${ANCORAS_MINIMAS}` });
  }
  const cobertos = new Set(ANCORAS.map((a) => a.arquivo));
  for (const arquivo of ARQUIVOS_N3) {
    if (!cobertos.has(arquivo)) faltando.push({ id: "invariante-cobertura", arquivo, motivo: "arquivo de nivel 3 sem nenhuma ancora" });
  }
  // T-177: as duas invariantes da propria lista. Sem elas, rebaixar as 26 ancoras a tokens
  // inocuos deixava `ANCORAS.length` e `ANCORAS_MINIMAS` intactos e a catraca aprovava.
  for (const a of ANCORAS) {
    if (normalizar(a.texto).length < TAMANHO_MINIMO_ANCORA) {
      faltando.push({ id: "invariante-tamanho", arquivo: "research/ferramentas/catraca-normativa.js", motivo: `a ancora '${a.id}' tem texto de ${normalizar(a.texto).length} caracteres normalizados e o minimo e ${TAMANHO_MINIMO_ANCORA}: ancora curta nao ancora nada` });
    }
  }
  const digestoAtual = digestoDasAncoras();
  if (digestoAtual !== ANCORAS_SHA256) {
    faltando.push({ id: "invariante-digesto", arquivo: "research/ferramentas/catraca-normativa.js", motivo: `o digesto da lista de ancoras e ${digestoAtual} e ANCORAS_SHA256 declara ${ANCORAS_SHA256}` });
  }
  // O digesto e repetido no arquivo de teste, que tambem e de nivel 3: trocar os textos das
  // ancoras passa a exigir DOIS arquivos guardados, e nao um.
  const testeCatraca = path.join(projectRoot, "research/testes/catraca-normativa.test.js");
  if (!fs.existsSync(testeCatraca)) faltando.push({ id: "invariante-digesto-espelhado", arquivo: "research/testes/catraca-normativa.test.js", motivo: "arquivo de nivel 3 ausente: nao ha onde conferir o digesto espelhado" });
  else if (!fs.readFileSync(testeCatraca, "utf8").includes(ANCORAS_SHA256)) {
    faltando.push({ id: "invariante-digesto-espelhado", arquivo: "research/testes/catraca-normativa.test.js", motivo: `o teste nao repete ANCORAS_SHA256 (${ANCORAS_SHA256}); o digesto da lista deixou de ter segunda copia guardada` });
  }

  const cache = new Map();
  const janelasConferidas = new Set();
  for (const ancora of ANCORAS) {
    if (!cache.has(ancora.arquivo)) {
      const alvo = path.join(projectRoot, ancora.arquivo);
      cache.set(ancora.arquivo, fs.existsSync(alvo) ? fs.readFileSync(alvo, "utf8") : null);
    }
    const bruto = cache.get(ancora.arquivo);
    if (bruto === null) { faltando.push({ id: ancora.id, arquivo: ancora.arquivo, motivo: "arquivo de nivel 3 ausente" }); continue; }

    // T-177, conserto 1: a ancora vale DENTRO da janela da secao. Superficie sem janela
    // declarada (o proprio mecanismo, que e codigo) continua valendo no arquivo inteiro.
    const janela = JANELAS[ancora.superficie];
    let escopoTexto = bruto;
    if (janela) {
      const recorte = janelaDe(bruto, janela.titulo);
      if (recorte === null) {
        faltando.push({ id: ancora.id, arquivo: ancora.arquivo, superficie: ancora.superficie, motivo: `a secao '${janela.titulo}' nao existe no arquivo: a janela inteira sumiu`, texto: ancora.texto });
        continue;
      }
      escopoTexto = recorte;
      // Marcadores de anulacao, uma vez por janela e nao uma vez por ancora.
      if (!janelasConferidas.has(ancora.superficie)) {
        janelasConferidas.add(ancora.superficie);
        for (const m of marcadoresNaJanela(recorte, { arquivo: ancora.arquivo, janela: ancora.superficie })) {
          if (m.excecao) continue;
          faltando.push({ id: `marcador-anulacao:${ancora.superficie}`, arquivo: ancora.arquivo, superficie: ancora.superficie, motivo: `marcador de anulacao '${m.marcador}' dentro da janela, linha ${m.linha} da secao: ${m.texto.slice(0, 120)}`, texto: m.texto });
        }
      }
    }

    // T-177, conserto 2 do achado 1: ponto de chamada e LINHA INTEIRA. `// chamada(...)` e
    // `if (env) chamada(...)` preservam o substring e deixam de preservar a linha.
    if (ancora.linhaInteira) {
      const alvoNorm = normalizar(ancora.texto);
      const casou = escopoTexto.split("\n").filter((l) => normalizar(l) === alvoNorm).length;
      const minimo = ancora.ocorrencias || 1;
      if (casou < minimo) faltando.push({ id: ancora.id, arquivo: ancora.arquivo, superficie: ancora.superficie, motivo: `ancora de linha inteira presente ${casou}x, exigido ${minimo}x (substring nao basta: comentar ou condicionar a linha reprova)`, texto: ancora.texto });
      continue;
    }

    const minimo = ancora.ocorrencias || 1;
    const achadas = ocorrencias(normalizar(ancora.texto), normalizar(escopoTexto));
    if (achadas < minimo) faltando.push({ id: ancora.id, arquivo: ancora.arquivo, superficie: ancora.superficie, motivo: `ancora presente ${achadas}x${janela ? " na janela da secao" : ""}, exigido ${minimo}x`, texto: ancora.texto });
  }
  return { ok: faltando.length === 0, faltando, conferidas: ANCORAS.length };
}

// Adaptador para `validar.js`: empurra cada ancora perdida como erro. A mensagem cita a
// superficie e o motivo, porque quem le a saida precisa saber QUAL clausula sumiu.
function conferirCatraca(projectRoot, issues) {
  const resultado = conferir(projectRoot);
  for (const f of resultado.faltando) {
    issues.push(`${f.arquivo}: catraca de norma (T-176, nivel 3) reprovou '${f.id}'${f.superficie ? ` [${f.superficie}]` : ""}: ${f.motivo}`);
  }
  return resultado;
}

if (require.main === module) {
  const argv = process.argv.slice(2);
  const comando = argv[0];
  const flag = (nome) => { const i = argv.indexOf(`--${nome}`); return i >= 0 ? argv[i + 1] : undefined; };
  const raiz = path.resolve(flag("root") || path.resolve(__dirname, "..", ".."));
  if (comando === "quorum") {
    const id = flag("id");
    if (!id) { console.error("Uso: catraca-normativa.js quorum --id T-XXX [--root <projectRoot>]"); process.exitCode = 2; }
    else {
      const todas = linhagensDaTarefa(raiz, id);
      const comPapel = linhagensDaTarefa(raiz, id, { comPapel: true });
      const exigido = NIVEIS[3].quorum;
      console.log(`${id}: rotulos=${todas.rotulos.length} [${todas.rotulos.join(" | ")}] (TODAS as transicoes; nao e o quorum)`);
      console.log(`${id}: linhagens com papel=${comPapel.linhagens.length} [${comPapel.linhagens.join(" | ")}]`);
      for (const papel of ["executor", "critico", "integrador"]) {
        console.log(`${id}:   ${papel}: ${comPapel.papeis[papel] ? comPapel.papeis[papel].join(" | ") : "AUSENTE"}`);
      }
      const ok = comPapel.linhagens.length >= exigido;
      console.log(`${id}: quorum nivel 3 = ${exigido} ${NIVEIS[3].unidade} com papel -> ${ok ? "ATINGIDO" : "NAO ATINGIDO"}`);
      if (!ok) process.exitCode = 1;
    }
  } else if (comando === "conferir" || comando === undefined) {
    const r = conferir(raiz);
    if (r.ok) console.log(`[CATRACA] PASSOU: ${r.conferidas} ancoras de nivel 3 intactas em ${ARQUIVOS_N3.length} arquivos (raiz: ${raiz})`);
    else {
      console.error(`[CATRACA] REPROVOU (${r.faltando.length} ancora(s) removida(s) ou enfraquecida(s)) — raiz: ${raiz}`);
      r.faltando.forEach((f) => console.error(`- ${f.arquivo}: ${f.id}${f.superficie ? ` [${f.superficie}]` : ""}: ${f.motivo}`));
      process.exitCode = 1;
    }
  } else {
    console.error("Uso: catraca-normativa.js conferir|quorum");
    process.exitCode = 2;
  }
}

module.exports = { ANCORAS, ANCORAS_MINIMAS, ANCORAS_SHA256, ARQUIVOS_ANCORADOS, ARQUIVOS_N3, EXCECOES_MARCADOR, JANELAS, MARCADORES_ANULACAO, NIVEIS, TAMANHO_MINIMO_ANCORA, conferir, conferirCatraca, digestoDasAncoras, janelaDe, linhagemDe, linhagensDaTarefa, marcadoresNaJanela, noEscopo, normalizar, semAcentos, transicaoComPapel };

## research/testes/operacao.test.js

// research-meta
// id: research.testes.operacao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-10-12
"use strict";

const assert = require("node:assert/strict");
const { spawn, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { acquireLease, readLease, releaseLease, renewLease } = require("../ferramentas/lease.js");
const { atoresDe, bloqueiosAbertos, createTask, estadoDaOportunidade, oportunidadeDoUltimoBloqueio, ESTADOS_VIVOS, EXECUCAO_CLAIM_TTL_MS, fotografiaDeReferencia, leaseAtiva, listTasks, parseFlags, readTask, recoverTask, reescoparTask, taskContractDigest, transitionTask, validateDeliveryReady } = require("../ferramentas/tarefas.js");
const { despertar, diretorioDaRodada, nomearSubator, prioridadeEfetiva, selecionar, servirReavaliacaoCondicional } = require("../ferramentas/despertar.js");
const { classeDaOportunidade, planejar, triar } = require("../ferramentas/planejar.js");
const { aferir, digestDe, formatarDeclaracao, resumo } = require("../ferramentas/evidencia.js");
const { caminhoLegado, raizLegada } = require("../../lib/legado.js");
const { createHistory } = require("../ferramentas/historico.js");
const { semTarefaViva } = require("../ferramentas/labs.js");
const { confirmar, iniciar, ler: lerPropostas, propostasPendentes, raizDeTarefas, recusasCondicionaisSuperadas, registrarReavaliacao } = require("../ferramentas/propor.js");
const { achados: achadosRetro, medirPulso, medirVazao } = require("../ferramentas/retrospectiva.js");
const { mountContext, planContext, requireRelativos, sha256, validateOutboxWrite } = require("../ferramentas/montar-contexto.js");
const { PENDENTE, aplicar, escreverPendente, lerPendente } = require("../ferramentas/preparar-linhagem.js");
const { historyExistsAfterBriefRetry } = require("../ferramentas/validar.js");
const { buscar: buscarPrecedencia, normalizar: normalizarPrecedencia } = require("../ferramentas/portao-precedencia.js");
const { extrairDeclaracaoJs, listarDeclaracoesJs } = require("../ferramentas/extrair-declaracao-js.js");
const { PHASES, validateOwnership } = require("../ferramentas/propriedade.js");
const { FASES_NAO_RECERTIFICAVEIS, separarPorFase } = require("../ferramentas/recertificar.js");
const { avaliarCandidata: avaliarCandidataT101, parseCandidate: parseCandidateT101 } = require("../tarefas/T-101/outbox/codigo/gate-tautologia-cli.js");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

test("OP-415/OP-416: gate declara semantica existencial e fixa os corpos de representacao multipla", () => {
  const candidata = parseCandidateT101('{"name":"controle","target":"c3","terms":[{"coef":"1","a":1}]}');
  const parcial = avaliarCandidataT101(candidata, [{ q: 25, c3: 2n, c4: 0n, reps: [{ a: 1, b: 0 }, { a: 2, b: 4 }] }]);
  assert.equal(parcial.passou, true, "uma representacao correspondente basta pela regra declarada");
  assert.equal(parcial.linhas[0].correspondentes.length, 1);
  assert.equal(parcial.linhas[0].valores.length, 2);

  const nenhuma = avaliarCandidataT101(candidata, [{ q: 25, c3: 3n, c4: 0n, reps: [{ a: 1, b: 0 }, { a: 2, b: 4 }] }]);
  assert.equal(nenhuma.passou, false, "cada q ainda exige ao menos uma correspondencia");

  const fonte = fs.readFileSync(path.join(PROJECT_ROOT, "research", "tarefas", "T-101", "outbox", "codigo", "gate-tautologia-cli.js"), "utf8");
  assert.match(fonte, /multiplasEsperadas = \[25, 169, 289\]/);
  assert.match(fonte, /matches: 2/);
  assert.match(fonte, /matches: 1/);
  assert.match(fonte, /regra=existe_match_por_q/);
});

test("OP-437: montagem pina saida textual de programa em LF", (t) => {
  const root = temporaryRoot(t), taskDir = path.join(root, "research", "tarefas", "T-091"), outbox = path.join(taskDir, "outbox", "tabelas");
  fs.mkdirSync(outbox, { recursive: true });
  const arquivo = path.join(outbox, "saida.txt"), crlf = Buffer.from("a\r\nb\r\n", "utf8"), lf = Buffer.from("a\nb\n", "utf8");
  fs.writeFileSync(arquivo, crlf);

  const source = require("../ferramentas/montar-contexto.js").textFileForTest(arquivo, "research/tarefas/T-091/outbox/tabelas/saida.txt");
  assert.deepEqual(source.content, lf);
  assert.equal(source.sha256, sha256(lf));
});

test("OP-098: montagem transcodifica UTF-16 com digests de origem e congelado distintos", (t) => {
  const root = temporaryRoot(t), utf16 = path.join(root, "saida-utf16.txt"), utf8 = path.join(root, "saida-utf8.txt");
  const texto = "status_global: PASSOU_NEGATIVO\r\nfalham_no_gate=29\r\n";
  const raw = Buffer.concat([Buffer.from([0xff, 0xfe]), Buffer.from(texto, "utf16le")]);
  fs.writeFileSync(utf16, raw); fs.writeFileSync(utf8, texto, "utf8");
  const convertido = require("../ferramentas/montar-contexto.js").textFileForTest(utf16, "fontes-legadas/lab/saida.txt");
  const intacto = require("../ferramentas/montar-contexto.js").textFileForTest(utf8, "fontes-legadas/lab/saida.txt");
  assert.equal(convertido.encoding, "utf-16le");
  assert.equal(convertido.sha256, sha256(raw), "manifesto ancora os bytes legados originais");
  assert.equal(convertido.rawSha256, sha256(raw));
  assert.equal(convertido.frozenSha256, sha256(Buffer.from(texto, "utf8")));
  assert.equal(convertido.content.toString("utf8"), texto);
  assert.equal(intacto.encoding, "utf-8");
  assert.equal(intacto.sha256, intacto.frozenSha256, "fonte UTF-8 ja montavel nao muda digest");
});

test("OP-253: portao normaliza grafias, prova controles e limita a triagem", (t) => {
  const root = temporaryRoot(t), corpus = path.join(root, "corpus");
  fs.mkdirSync(corpus, { recursive: true });
  fs.writeFileSync(path.join(corpus, "registry.md"), "7 ~ 2·ln2·π(n)\n$O_{256}$ e $c_5(\\Gamma)$\n", "utf8");
  fs.writeFileSync(path.join(corpus, "outro.md"), "sem precedente pertinente\n", "utf8");
  const r = buscarPrecedencia({
    projectRoot: root, termos: ["2 ln 2", "O₂₅₆", "c₅(Γ)"], raizes: ["corpus"],
    controles: [{ termo: "2 ln 2", arquivo: "corpus/registry.md" }], maxHits: 10,
  });
  assert.equal(r.arquivos_varridos, 2);
  assert.equal(r.total_hits, 3);
  assert.deepEqual(new Set(r.hits.map((h) => h.termo)), new Set(["2 ln 2", "O₂₅₆", "c₅(Γ)"]));
  assert.equal(normalizarPrecedencia("teórico de $1.5$"), normalizarPrecedencia("teorico de 1,5"));
  assert.throws(() => buscarPrecedencia({ projectRoot: root, termos: ["2 ln 2"], raizes: ["corpus"], maxHits: 0 }), /excedem o teto/);
});

test("OP-804/T-214: portao casa termo por fronteira de token, nao por prefixo de palavra", (t) => {
  const root = temporaryRoot(t), corpus = path.join(root, "corpus");
  fs.mkdirSync(corpus, { recursive: true });
  fs.writeFileSync(path.join(corpus, "registry.md"), [
    "| C-111 | sup max|psi| sobre a faixa |",
    "MAX_P no inicio da linha",
    "no meio, MAX_P, com virgula",
    "no fim vem `MAX_P`",
    "retratado: `C-013`, ver nota",
  ].join("\n"), "utf8");
  fs.writeFileSync(path.join(corpus, "so-prefixo.md"), "| C-111 | sup max|psi| sobre a faixa |\n", "utf8");
  const r = buscarPrecedencia({
    projectRoot: root, termos: ["MAX_P", "C-013"], raizes: ["corpus/registry.md"],
    controles: [{ termo: "MAX_P", arquivo: "corpus/registry.md" }, { termo: "C-013", arquivo: "corpus/registry.md" }], maxHits: 10,
  });
  assert.deepEqual(r.hits.filter((h) => h.termo === "MAX_P").map((h) => h.linha), [2, 3, 4]);
  assert.deepEqual(r.hits.filter((h) => h.termo === "C-013").map((h) => h.linha), [5]);
  assert.equal(buscarPrecedencia({ projectRoot: root, termos: ["MAX_P"], raizes: ["corpus/so-prefixo.md"] }).total_hits, 0);
  assert.throws(() => buscarPrecedencia({
    projectRoot: root, termos: ["MAX_P"], raizes: ["corpus/so-prefixo.md"],
    controles: [{ termo: "MAX_P", arquivo: "corpus/so-prefixo.md" }],
  }), /controle positivo nao reapareceu/);
});

test("OP-824/T-216: normalizar separa comando LaTeX do vizinho, e a fronteira de token volta a casar", (t) => {
  const root = temporaryRoot(t), corpus = path.join(root, "corpus");
  fs.mkdirSync(corpus, { recursive: true });
  fs.writeFileSync(path.join(corpus, "latex.md"), [
    String.raw`a hipotese $\hat V(k,x)\le(k\ln k)^2/\varphi(q)$`,
    String.raw`o termo $b\zeta_3$ do kernel`,
    String.raw`custo $\Omega\left(n\right)$`,
  ].join("\n"), "utf8");
  fs.writeFileSync(path.join(corpus, "max-psi.md"), String.raw`em particular $\max\|\psi\|\le k\ln k$` + "\n", "utf8");
  const r = buscarPrecedencia({ projectRoot: root, termos: ["ln", "zeta", "omega"], raizes: ["corpus/latex.md"], maxHits: 10 });
  assert.deepEqual(r.hits.map((h) => `${h.termo}@${h.linha}`), ["ln@1", "zeta@2", "omega@3"]);
  assert.equal(buscarPrecedencia({ projectRoot: root, termos: ["MAX_P"], raizes: ["corpus/max-psi.md"] }).total_hits, 0);
  assert.equal(buscarPrecedencia({ projectRoot: root, termos: ["ln"], raizes: ["corpus/max-psi.md"] }).total_hits, 1);
});

test("OP-109: auditoria computacional nao esconde gerador ausente", () => {
  const med = fs.readFileSync(path.join(PROJECT_ROOT, "research", "evidencias", "externas", "MED-C108-razao-ate-1e6.md"), "utf8");
  const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "revisor-integrador.md"), "utf8");
  assert.match(med, /^gerador_original: ausente$/m);
  assert.match(med, /^reproducao_independente: research\/tarefas\/T-043\/outbox\/resultado\.md#/m);
  assert.match(med, /não é\*\* o gerador original/);
  assert.match(papel, /reclassificar o documento como `avaliacao\.auditoria` não dispensa nada/);
});

// Um parecer minimo, no formato que `revisao-critica.js` grava. As portas 4 e 5 de
// `transitionTask` leem `alvo_entidade`, `estado` e `severidade`; o resto e cerimonia.
// Escrito na pasta VARRIDA — a mae da raiz das tarefas —, que e onde a porta procura.
function escreverParecer(raizVarrida, alvo, { severidade = "menor", estado = "aberta", ator = null, vazio = false } = {}) {
  const destino = path.join(raizVarrida, "revisoes");
  fs.mkdirSync(destino, { recursive: true });
  const arquivo = path.join(destino, `RC-${alvo}-${severidade}.md`);
  fs.writeFileSync(arquivo, `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: ${severidade}\nestado: ${estado}\natualizado_em: ${new Date().toISOString()}\n${ator ? `ator: ${ator}\n` : ""}---\n\n# Parecer de teste\n`);
  fs.appendFileSync(arquivo, vazio
    ? "\n## Contrato e execução\n<!-- preencher o contrato -->\n## Achados\n<!-- preencher os achados -->\n## Explicação rival\n<!-- preencher -->\n## O que não caiu\n<!-- preencher -->\n## Oportunidades\n<!-- preencher -->\n"
    : "\n## Achados\nA verificacao do artefato desta fixture sustenta o julgamento no escopo do teste.\n");
  return arquivo;
}

function temporaryRoot(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-operacao-"));
  t.after(() => { assert.ok(path.resolve(root).startsWith(path.resolve(os.tmpdir()))); fs.rmSync(root, { recursive: true, force: true }); });
  return root;
}
function hashFile(file) { return sha256(fs.readFileSync(file)); }

// Z-063: um teste que chama `despertar --reservar` duas vezes seguidas esta simulando duas
// RODADAS, nao duas ordens na mesma. Em producao a rodada termina quando o agente para; num
// teste ela nunca termina sozinha, porque as duas chamadas acontecem em milissegundos e a
// guarda de rodada (lease por ator, 30 min) devolveria a mesma ordem. Este helper e o "o
// agente parou": encerra a rodada explicitamente entre as duas.
function encerrarRodada(root, ator) {
  fs.rmSync(diretorioDaRodada(root, ator), { recursive: true, force: true });
}

test("OP-242: devolvedores inclui a rota legada sem confundir entrega normal", () => {
  const transicao = (origem, destino, ator) => ({
    type: "tarefa.transicao",
    payload: { estado_anterior: origem, estado_destino: destino, ator },
  });
  const eventos = [
    transicao("executando", "resultado_entregue", "executor-a"),
    transicao("em_conformidade", "resultado_entregue", "integrador-legado"),
    transicao("executando", "resultado_entregue", "executor-b"),
    transicao("em_conformidade", "devolvida", "integrador-novo"),
  ];

  assert.deepEqual(atoresDe(eventos, "devolvida"), ["integrador-legado", "integrador-novo"]);
  assert.deepEqual(atoresDe(eventos, "resultado_entregue", "executando"), ["executor-a", "executor-b"]);
});

test("lease documental usa lease/lease.md, token, renovacao e expiracao", async (t) => {
  const root = temporaryRoot(t), directory = path.join(root, "lease"); let clock = Date.parse("2026-08-04T12:00:00Z"); const now = () => clock;
  const first = await acquireLease(directory, { owner: "A", ttlMs: 100, now });
  assert.ok(fs.existsSync(path.join(directory, "lease.md")));
  assert.match(fs.readFileSync(path.join(directory, "lease.md"), "utf8"), /tipo_documento: operacao\.lease/);
  await assert.rejects(acquireLease(directory, { owner: "B", ttlMs: 100, now }), (error) => error.code === "LOCK_BUSY");
  await assert.rejects(renewLease(directory, "errado", 100, { now }), /Token/);
  assert.equal((await renewLease(directory, first.token, 200, { now })).expiresAt, "2026-08-04T12:00:00.200Z");
  clock += 201; const second = await acquireLease(directory, { owner: "B", ttlMs: 100, now });
  assert.notEqual(first.token, second.token); assert.equal(readLease(directory).owner, "B");
  assert.equal(releaseLease(directory, second.token), true); assert.equal(readLease(directory), null);
});

test("tarefa cria estrutura completa e percorre apenas o plano operacional exato", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const created = await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", title: "Validar", objective: "Validar um objeto.", role: "agente-cientifico", instructions: "Execute o protocolo." });
  assert.equal(created.state.status, "criada");
  for (const entry of ["tarefa.md", "bundle", "outbox", "lease", "eventos"]) assert.ok(fs.existsSync(path.join(tasks, "T-001", entry)), entry);
  const taskText = fs.readFileSync(path.join(tasks, "T-001", "tarefa.md"), "utf8");
  assert.match(taskText, /tipo_documento: operacao\.tarefa/); assert.match(taskText, /estado_documental: ativo/); assert.match(taskText, /autoria: Guilherme Farias Lima/);
  await transitionTask(tasks, "T-001", "contexto_pendente");
  await transitionTask(tasks, "T-001", "montando_contexto", { ator: "executor-teste" });
  const bundle = path.join(tasks, "T-001", "bundle"), contextText = "---\nid: bundle:test:contexto\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contextText);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), "---\nid: bundle:test\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: T-001\n---\n");
  const taskHashAtAssembly = sha256(fs.readFileSync(path.join(tasks, "T-001", "tarefa.md")));
  fs.copyFileSync(path.join(tasks, "T-001", "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: bundle:test:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${taskHashAtAssembly}\ncontexto_sha256: ${sha256(Buffer.from(contextText))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"));
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: bundle:test:outbox\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  await transitionTask(tasks, "T-001", "contexto_pronto", { ator: "executor-teste" });
  // O MESMO ator monta e executa: montar virou a etapa 0 do papel que executa, e a exclusao
  // executor != montador foi aposentada junto com o papel `montador-contexto` (2026-08-25).
  const claimed = await transitionTask(tasks, "T-001", "reivindicada", { owner: "agente-teste", ator: "executor-teste" });
  const claimToken = claimed.claimLease.token;
  const expiraAntesDeExecutar = Date.parse(readLease(path.join(tasks, "T-001", "lease")).expiresAt);
  await transitionTask(tasks, "T-001", "executando", { claimToken });
  const leaseDeExecucao = readLease(path.join(tasks, "T-001", "lease"));
  assert.equal(leaseDeExecucao.token, claimToken, "a entrada em execucao renova, nao troca identidade");
  assert.ok(Date.parse(leaseDeExecucao.expiresAt) - expiraAntesDeExecutar > EXECUCAO_CLAIM_TTL_MS - 10 * 60 * 1000, "OP-426/OP-446: executar ganha janela propria, muito maior que os 5 minutos da reivindicacao");
  fs.writeFileSync(path.join(tasks, "T-001", "outbox", "resultado.md"), "resultado");
  await transitionTask(tasks, "T-001", "resultado_entregue", { claimToken, ator: "executor-teste" });
  // A partir daqui o ator muda: quem entregou nao revisa.
  await transitionTask(tasks, "T-001", "em_revisao", { ator: "critico-teste" });
  // O parecer e o que faz `em_conformidade` significar algo: sem ele a porta 4 recusa.
  escreverParecer(root, "T-001");
  // Terceiro ator: merito e rito sao eixos independentes, e o integrador e o segundo voto.
  await transitionTask(tasks, "T-001", "em_conformidade", { reason: "Merito julgado.", ator: "critico-teste" });
  await transitionTask(tasks, "T-001", "concluida", { reason: "Conformidade atestada.", ator: "integrador-teste" });
  const current = readTask(tasks, "T-001"); assert.equal(current.state.status, "concluida"); assert.equal(current.events.length, 10);
  const eventFiles = fs.readdirSync(path.join(tasks, "T-001", "eventos"));
  assert.equal(eventFiles.length, 10); assert.ok(eventFiles.every((name, index) => name.startsWith(String(index + 1).padStart(6, "0")) && name.endsWith(".md")));
  assert.match(fs.readFileSync(path.join(tasks, "T-001", "eventos", eventFiles[1]), "utf8"), /hash_anterior: [0-9a-f]{64}/);
  await assert.rejects(transitionTask(tasks, "T-001", "falhou"), (error) => error.code === "INVALID_TRANSITION");
});

test("salto de estado e adulteracao da cadeia falham fechados", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-009", title: "Auditar", role: "revisor-integrador", instructions: "Revise.", objective: "Revisar entrega." });
  await assert.rejects(transitionTask(tasks, "T-009", "executando"), (error) => error.code === "INVALID_TRANSITION");
  const event = path.join(tasks, "T-009", "eventos", "000001-tarefa-criada.md");
  fs.writeFileSync(event, fs.readFileSync(event, "utf8").replace(/^hash: [0-9a-f]{64}$/m, `hash: ${"0".repeat(64)}`));
  assert.throws(() => readTask(tasks, "T-009"), /Hash invalido/);
});

// Z-007, medido em T-107: o escritor grava e ASSINA o motivo inteiro; o leitor devolvia so a
// primeira linha, e a mesma chamada que aplicava a transicao deixava a tarefa ilegivel com
// EVENT_CHAIN_CORRUPT. O `--reason` real tinha 4.388 B em cinco paragrafos e voltava com 856 B.
// A asercao de igualdade e o portao: round-trip parcial e indistinguivel de adulteracao.
test("Z-007: motivo de varias linhas volta inteiro e nao corrompe a cadeia", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-107", title: "Devolver", role: "revisor-integrador", instructions: "Revise.", objective: "Revisar entrega." });
  // Inclui subtitulo `## ` e lista porque motivo e prosa livre: qualquer trecho que o leitor
  // trate como delimitador some no round-trip e reaparece como hash invalido.
  const motivo = ["primeira linha do parecer.", "", "## detalhe medido", "", "- item de lista", "- outro item", "", "ultima linha."].join("\n");
  await transitionTask(tasks, "T-107", "contexto_pendente", { reason: motivo, ator: "zelador-teste" });
  const lida = readTask(tasks, "T-107");
  assert.equal(lida.state.status, "contexto_pendente", "a transicao continua valendo");
  assert.equal(lida.events.length, 2);
  assert.equal(lida.events.at(-1).payload.motivo, motivo, "o motivo volta inteiro, nao truncado na primeira linha");
});

// Z-095, medido em T-178 (evento 000011): o escritor assinava o `--reason` CRU e o leitor relia
// o motivo aparado; um motivo terminado em "; " (lista de digests montada em laco shell) gravou
// um evento cujo hash nunca reconfere, e a mesma chamada que aplicou `resultado_entregue`
// deixou a tarefa ilegivel com EVENT_CHAIN_CORRUPT.
test("Z-095: --reason com espaco nas pontas e aparado antes de assinar e a cadeia continua legivel", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-178", title: "Entregar", role: "agente-cientifico", instructions: "Execute.", objective: "Executar." });
  await transitionTask(tasks, "T-178", "contexto_pendente", { reason: "  digests: a1; b2; ", ator: "zelador-teste" });
  const lida = readTask(tasks, "T-178");
  assert.equal(lida.state.status, "contexto_pendente");
  assert.equal(lida.events.at(-1).payload.motivo, "digests: a1; b2;", "o motivo assinado e o motivo relido sao o mesmo texto");
});

// Z-095, segunda metade: eventos JA gravados com o motivo cru (T-178/000011) tem de voltar a
// ser legiveis sem que ninguem reescreva o ledger a mao. O leitor confere tambem o motivo
// exato que o escritor gravou (o corpo menos a quebra de linha final que `renderEvent` poe);
// isso nao afrouxa a cadeia — o texto conferido continua sendo o do arquivo, byte a byte.
test("Z-095: evento legado assinado com o motivo cru volta a reconferir, e adulteracao continua falhando", async (t) => {
  const { eventHash, readEvents } = require("../ferramentas/tarefas.js");
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-178", title: "Entregar", role: "agente-cientifico", instructions: "Execute.", objective: "Executar." });
  await transitionTask(tasks, "T-178", "contexto_pendente", { reason: "digests: a1; b2;", ator: "zelador-teste" });
  // Reproduz o escritor anterior ao conserto: corpo e hash com o motivo terminado em "; ".
  const file = path.join(tasks, "T-178", "eventos", "000002-tarefa-transicao.md");
  const [evento] = readEvents(path.join(tasks, "T-178")).slice(-1);
  const cru = { ...evento, payload: { ...evento.payload, motivo: "digests: a1; b2; " } }; delete cru.file; delete cru.hash;
  const hashCru = eventHash(cru);
  const original = fs.readFileSync(file, "utf8");
  const legado = original.replace(/^hash: [0-9a-f]{64}$/m, `hash: ${hashCru}`).replace(/digests: a1; b2;\n$/, "digests: a1; b2; \n");
  assert.notEqual(legado, original);
  fs.writeFileSync(file, legado);
  const taskFile = path.join(tasks, "T-178", "tarefa.md");
  fs.writeFileSync(taskFile, fs.readFileSync(taskFile, "utf8").split(evento.hash).join(hashCru));
  const lida = readTask(tasks, "T-178");
  assert.equal(lida.state.status, "contexto_pendente", "o evento legado reconfere e a tarefa volta a ser legivel");
  assert.equal(lida.events.at(-1).payload.motivo, "digests: a1; b2; ", "o motivo devolvido e o que foi assinado");
  // Adulterar o texto do motivo continua sendo detectado: a tolerancia e so ao texto exato.
  fs.writeFileSync(file, legado.replace("digests: a1; b2; \n", "digests: a1; b9; \n"));
  assert.throws(() => readTask(tasks, "T-178"), /Hash invalido/);
});

test("retomada repara projecao apos crash e entrega evento idempotente", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-010", title: "Retomar", role: "agente-cientifico", instructions: "Monte.", objective: "Montar contexto." });
  const eventId = "00000000-0000-4000-8000-000000000010";
  await transitionTask(tasks, "T-010", "contexto_pendente", { eventId });
  const taskFile = path.join(tasks, "T-010", "tarefa.md");
  fs.writeFileSync(taskFile, fs.readFileSync(taskFile, "utf8").replace("estado_operacional: contexto_pendente", "estado_operacional: criada"));
  assert.throws(() => readTask(tasks, "T-010"), (error) => error.code === "PROJECTION_MISMATCH");
  assert.equal((await recoverTask(tasks, "T-010")).state.status, "contexto_pendente");
  const duplicate = await transitionTask(tasks, "T-010", "contexto_pendente", { eventId });
  assert.equal(duplicate.duplicate, true);
  assert.equal(readTask(tasks, "T-010").events.length, 2);
});

async function fixture(t) {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-007", title: "Executar", objective: "Executar validacao.", role: "agente-cientifico", instructions: "Siga o bundle." });
  const roleDir = path.join(root, "research", "governanca", "papeis"); fs.mkdirSync(roleDir, { recursive: true });
  fs.writeFileSync(path.join(roleDir, "agente-cientifico.md"), "---\nid: research.papel.agente-cientifico.fixture\ntipo_documento: governanca.papel\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Papel fixture\n\nINSTRUCAO INTEGRAL DA FIXTURE.\n");
  const sources = path.join(root, "fontes"); fs.mkdirSync(sources);
  const legacy = path.join(sources, "legado.md"), migrated = path.join(sources, "migrado.md"), old = path.join(sources, "antigo.md");
  fs.writeFileSync(legacy, "# Legado\n\nFonte historica.\n"); fs.writeFileSync(migrated, "# Migrado\n\nFonte nova.\n"); fs.writeFileSync(old, "# Antigo\n");
  const ownership = path.join(root, "propriedade.md");
  fs.writeFileSync(ownership, [
    "# Propriedade", "", "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |", "|---|---|---|---|---|---|---|",
    `| entity:legacy | obsidian | | legado | fontes/legado.md | ${hashFile(legacy)} | 2026-08-04T00:00:00Z |`,
    `| entity:migrated | research | fontes/migrado.md | migrada | fontes/antigo.md | ${hashFile(old)} | 2026-08-04T00:00:00Z |`, "",
  ].join("\n"));
  const taskDir = path.join(tasks, "T-007"), taskHash = hashFile(path.join(taskDir, "tarefa.md"));
  const manifest = path.join(root, "montagem.md");
  fs.writeFileSync(manifest, [
    "---", "id: montagem:T-007", "tipo_documento: operacao.manifesto_contexto", "estado_documental: em_revisao", "autoria: Guilherme Farias Lima", "tarefa_id: T-007", "papel: agente-cientifico", `tarefa_sha256: ${taskHash}`, "outbox: [resultado.md, dados/metricas.md]", "---", "", "# Montagem", "", "## Instrucoes", "", "Leia apenas as fontes congeladas e entregue na outbox.", "",
    "## Arquivos", "", "| entidade | caminho | sha256 | finalidade |", "|---|---|---|---|", `| entity:legacy | fontes/legado.md | ${hashFile(legacy)} | precedente |`, `| entity:migrated | fontes/migrado.md | ${hashFile(migrated)} | protocolo |`, "",
    "## Exclusoes", "", "| caminho | motivo |", "|---|---|", "| fontes/ignorada.md | fora do escopo |", "",
    "## Referencias nao resolvidas", "", "| referencia | motivo |", "|---|---|", "| claim:C-999 | ausente |", "",
  ].join("\n"));
  return { root, taskDir, ownership, manifest, legacy, migrated };
}

test("montagem publica bundle completo; OP-104: totalBytes tem decomposicao unica", async (t) => {
  const f = await fixture(t); const result = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const bundle = path.join(f.taskDir, "bundle");
  for (const entry of ["tarefa.md", "papel.md", "instrucoes.md", "contexto.md", "prova-contexto.md", "manifesto.md", "arquivos", "outbox", "outbox/MANIFESTO.md"]) assert.ok(fs.existsSync(path.join(bundle, entry)), entry);
  const manifestoOutbox = fs.readFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "utf8");
  assert.match(manifestoOutbox, /<pasta-da-tarefa>\/outbox\/<caminho-listado>/, "OP-179: o manifesto nomeia o destino real");
  assert.match(manifestoOutbox, /bundle\/outbox\/.*somente para leitura/, "a copia dentro do bundle nao parece area de entrega");
  assert.equal(result.sources.length, 2); assert.deepEqual(result.sources.map((source) => source.origin), ["obsidian", "research"]);
  const proof = fs.readFileSync(path.join(bundle, "prova-contexto.md"), "utf8");
  assert.match(proof, /^tarefa_contrato_sha256: [0-9a-f]{64}$/m);
  assert.match(proof, /fontes\/legado\.md \| obsidian/); assert.match(proof, /fontes\/migrado\.md \| research/); assert.match(proof, /fontes\/ignorada\.md/); assert.match(proof, /claim:C-999/);
  assert.match(proof, /## Contabilidade do teto/);
  const componentes = Object.fromEntries([...proof.matchAll(/^\| (tarefa\.md|papel congelado|manifesto de montagem|instrucoes|fontes congeladas|totalBytes comparado ao teto) \| (\d+) \|$/gm)].map((m) => [m[1], Number(m[2])]));
  assert.equal(Object.keys(componentes).length, 6);
  assert.equal(componentes["tarefa.md"] + componentes["papel congelado"] + componentes["manifesto de montagem"] + componentes.instrucoes + componentes["fontes congeladas"], result.totalBytes);
  assert.equal(componentes["totalBytes comparado ao teto"], result.totalBytes);
  assert.match(proof, new RegExp(`Total comparado ao teto \\(\\x60totalBytes\\x60\\): ${result.totalBytes}`));
  assert.equal(validateOutboxWrite(bundle, "resultado.md"), path.join(f.taskDir, "outbox", "resultado.md"));
  assert.match(fs.readFileSync(path.join(bundle, "papel.md"), "utf8"), /INSTRUCAO INTEGRAL DA FIXTURE/);
  assert.throws(() => validateOutboxWrite(bundle, "../escape.md"), /invalido/); assert.throws(() => validateOutboxWrite(bundle, "extra.md"), /nao autorizada/);
  const persisted = fs.readdirSync(bundle, { recursive: true }).filter((name) => String(name).endsWith(".json")); assert.deepEqual(persisted, []);
});

test("OP-590: bundle novo preserva fonte Markdown CRLF e todos os pinos conferem", async (t) => {
  const f = await fixture(t);
  const antigo = hashFile(f.migrated);
  fs.writeFileSync(f.migrated, "# Migrado\r\n\r\nFonte científica em CRLF.\r\n");
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(antigo, hashFile(f.migrated)));
  const r = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const bundle = path.join(f.taskDir, "bundle");
  const proof = fs.readFileSync(path.join(bundle, "prova-contexto.md"), "utf8");
  for (const source of r.sources) {
    const bytes = fs.readFileSync(path.join(bundle, "arquivos", source.path));
    assert.equal(sha256(bytes), source.sha256);
    assert.equal(sha256(bytes), source.frozenSha256);
    const linha = proof.split(/\r?\n/).find((l) => l.startsWith("| ") && l.includes(`| ${source.path} |`));
    assert.ok(linha);
    assert.ok(linha.includes(source.sha256));
  }
  assert.deepEqual(fs.readFileSync(path.join(bundle, "arquivos", "fontes", "migrado.md")), fs.readFileSync(f.migrated));
});

test("OP-534/OP-538/OP-542: ENTRADAS POR CAMINHO nao congelada aparece na prova de contexto, e coberta nao aparece", async (t) => {
  // Antes deste conserto, tres tarefas reais (T-131, T-133, T-135) tiveram `prova-contexto.md`
  // declarando `Exclusoes`/`Referencias nao resolvidas` VAZIAS enquanto omitiam entradas que a
  // propria `tarefa.md` nomeava sob o rotulo `ENTRADAS POR CAMINHO:`. Nada comparava as duas
  // listas. Este teste reproduz o padrao: uma entrada coberta (ja congelada por `## Arquivos`)
  // e uma nao-nomeada-nem-excluida, e confere que so a segunda aparece na secao nova.
  const f = await fixture(t);
  const taskFile = path.join(f.taskDir, "tarefa.md");
  fs.appendFileSync(taskFile, "\nENTRADAS POR CAMINHO: `fontes/legado.md`; `fontes/nao-declarada.md`.\n");
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8")
    .replace(/^tarefa_sha256: [0-9a-f]{64}$/m, `tarefa_sha256: ${hashFile(taskFile)}`));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const proof = fs.readFileSync(path.join(f.taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.match(proof, /## Entradas nomeadas na tarefa e nao congeladas/);
  assert.match(proof, /\| fontes\/nao-declarada\.md \| nomeado em ENTRADAS POR CAMINHO/);
  // `fontes/legado.md` esta em `## Arquivos` do manifesto e por isso vira `Fontes incorporadas`
  // no bundle: coberta, nao pode aparecer na tabela de gaps.
  const secaoGaps = proof.split("## Entradas nomeadas na tarefa e nao congeladas")[1].split(/\n## /)[0];
  assert.doesNotMatch(secaoGaps, /fontes\/legado\.md/);
});

test("OP-534/OP-538/OP-542: sem entrada nomeada fora do bundle, a secao de gaps nao aparece", async (t) => {
  const f = await fixture(t);
  const taskFile = path.join(f.taskDir, "tarefa.md");
  fs.appendFileSync(taskFile, "\nENTRADAS POR CAMINHO: `fontes/legado.md`; `fontes/migrado.md`.\n");
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8")
    .replace(/^tarefa_sha256: [0-9a-f]{64}$/m, `tarefa_sha256: ${hashFile(taskFile)}`));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const proof = fs.readFileSync(path.join(f.taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.doesNotMatch(proof, /## Entradas nomeadas na tarefa e nao congeladas/);
});

test("OP-233: caminho obsidian congelado resolve pela raiz legada atual e declara a equivalencia com digest", async (t) => {
  const f = await fixture(t);
  const currentRelative = "fontes-legadas/brain/REGISTRY.md";
  const historicalRelative = "obsidian/brain/REGISTRY.md";
  const current = path.join(f.root, ...currentRelative.split("/"));
  fs.mkdirSync(path.dirname(current), { recursive: true });
  fs.copyFileSync(f.legacy, current);
  const citedCurrentRelative = "fontes-legadas/brain/STATE.json";
  const citedHistoricalRelative = "obsidian/brain/STATE.json";
  const citedCurrent = path.join(f.root, ...citedCurrentRelative.split("/"));
  fs.writeFileSync(citedCurrent, "{\"estado\":\"preservado\"}\n");
  const taskFile = path.join(f.taskDir, "tarefa.md");
  fs.appendFileSync(taskFile, `\nConfirme o criterio em ${citedHistoricalRelative} antes de concluir.\n`);
  fs.writeFileSync(f.ownership, fs.readFileSync(f.ownership, "utf8").replace("fontes/legado.md", currentRelative));
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8")
    .replace("fontes/legado.md", historicalRelative)
    .replace(/^tarefa_sha256: [0-9a-f]{64}$/m, `tarefa_sha256: ${hashFile(taskFile)}`));

  const mounted = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.equal(mounted.sources[0].path, historicalRelative, "o endereco congelado permanece historico");
  assert.equal(fs.readFileSync(path.join(f.taskDir, "bundle", "arquivos", ...historicalRelative.split("/")), "utf8"), fs.readFileSync(current, "utf8"));
  const instructions = fs.readFileSync(path.join(f.taskDir, "bundle", "instrucoes.md"), "utf8");
  assert.match(instructions, /obsidian\/brain\/REGISTRY\.md.*->.*fontes-legadas\/brain\/REGISTRY\.md/);
  assert.match(instructions, new RegExp(hashFile(current)));
  assert.match(instructions, /obsidian\/brain\/STATE\.json.*->.*fontes-legadas\/brain\/STATE\.json/, "a varredura alcanca caminho citado apenas no corpo da tarefa");
  assert.match(instructions, new RegExp(hashFile(citedCurrent)));
  const proof = fs.readFileSync(path.join(f.taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.match(proof, /obsidian\/brain\/REGISTRY\.md \| fontes-legadas\/brain\/REGISTRY\.md/);
});

test("OP-464: remontagem recusa substituir bundle existente e preserva suas fontes", async (t) => {
  const f = await fixture(t);
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const proof = path.join(f.taskDir, "bundle", "prova-contexto.md");
  const source = path.join(f.taskDir, "bundle", "arquivos", "fontes", "legado.md");
  const beforeProof = hashFile(proof), beforeSource = hashFile(source);
  assert.throws(
    () => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }),
    (error) => error.code === "OUTPUT_EXISTS" && /nao esta vazio/.test(error.message),
  );
  assert.equal(hashFile(proof), beforeProof, "a prova da rodada anterior permanece intacta");
  assert.equal(hashFile(source), beforeSource, "a fonte congelada da rodada anterior nao e removida");
});

test("OP-486 portao 1: manifesto antigo aceita mudanca operacional somente com fotografia de contrato identico", async (t) => {
  const f = await fixture(t), taskFile = path.join(f.taskDir, "tarefa.md");
  const snapshot = fs.readFileSync(taskFile);
  fs.writeFileSync(path.join(f.taskDir, "bundle", "tarefa.md"), snapshot);
  await transitionTask(path.dirname(f.taskDir), "T-007", "contexto_pendente", { reason: "mudanca apenas operacional" });
  assert.throws(
    () => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }),
    (error) => error.code === "OUTPUT_EXISTS",
    "o hash integral antigo nao barra contrato identico; a montagem chega a porta de preservacao do bundle",
  );

  fs.writeFileSync(taskFile, fs.readFileSync(taskFile, "utf8").replace("Executar validacao.", "Executar contrato alterado."));
  assert.throws(
    () => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }),
    (error) => error.code === "HASH_MISMATCH" && /contrato/.test(error.message),
    "mudanca de objetivo continua bloqueada",
  );
});

test("montagem nao trunca e rejeita hash, propriedade e destino divergentes antes de publicar", async (t) => {
  const f = await fixture(t); const text = fs.readFileSync(f.manifest, "utf8");
  fs.writeFileSync(f.manifest, text.replace(hashFile(f.legacy), "0".repeat(64)));
  assert.throws(() => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }), (error) => error.code === "HASH_MISMATCH");
  assert.deepEqual(fs.readdirSync(path.join(f.taskDir, "bundle")), []);
  fs.writeFileSync(f.manifest, text);
  assert.throws(() => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership, maxBytes: 10 }), (error) => error.code === "CONTEXT_TOO_LARGE" && /nenhum conteudo foi truncado/.test(error.message));
  assert.deepEqual(fs.readdirSync(path.join(f.taskDir, "bundle")), []);
});

test("OP-427: build relata todas as fontes com hash divergente numa unica tentativa", async (t) => {
  const f = await fixture(t);
  fs.appendFileSync(f.legacy, "mudanca concorrente A\n");
  fs.appendFileSync(f.migrated, "mudanca concorrente B\n");
  assert.throws(
    () => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership }),
    (error) => {
      assert.equal(error.code, "HASH_MISMATCH");
      assert.equal(error.mismatches.length, 2);
      assert.deepEqual(error.mismatches.map((item) => item.caminho).sort(), ["fontes/legado.md", "fontes/migrado.md"]);
      assert.match(error.message, /2 divergencia\(s\)/);
      return true;
    },
  );
});

test("OP-113: refresh atualiza somente hashes e preserva o trabalho manual do manifesto", async (t) => {
  const f = await fixture(t);
  const original = fs.readFileSync(f.manifest, "utf8")
    .replace("Leia apenas as fontes congeladas e entregue na outbox.", "Leia apenas as fontes congeladas e entregue na outbox.\n\nLINHA MANUAL IRREPETIVEL.")
    .replace("| fontes/ignorada.md | fora do escopo |", "| fontes/ignorada.md | fora do escopo |\n| escolha/manual.md | exclusao decidida pelo montador |");
  fs.writeFileSync(f.manifest, original);
  fs.appendFileSync(f.legacy, "mudanca legitima depois do plan\n");
  fs.appendFileSync(f.migrated, "outra mudanca legitima\n");
  const { refreshManifest } = require("../ferramentas/montar-contexto.js");
  const refreshed = refreshManifest({ manifestPath: f.manifest, projectRoot: f.root });
  assert.equal(refreshed.changes.length, 2);
  const after = fs.readFileSync(f.manifest, "utf8");
  assert.match(after, /LINHA MANUAL IRREPETIVEL/);
  assert.match(after, /escolha\/manual\.md \| exclusao decidida pelo montador/);
  assert.match(after, new RegExp(hashFile(f.legacy)));
  assert.match(after, new RegExp(hashFile(f.migrated)));
  const mounted = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.equal(mounted.sources.length, 2);
  assert.equal(refreshManifest({ manifestPath: f.manifest, projectRoot: f.root }).changes.length, 0, "segunda rodada e idempotente");
});

test("OP-231: conferir transicao percorre a porta sem evento, projecao ou claim lease", async (t) => {
  const f = await fixture(t);
  const tasks = path.dirname(f.taskDir);
  await transitionTask(tasks, "T-007", "contexto_pendente");
  await transitionTask(tasks, "T-007", "montando_contexto", { ator: "executor-007" });
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(
    /^tarefa_sha256: [0-9a-f]{64}$/m,
    `tarefa_sha256: ${hashFile(path.join(f.taskDir, "tarefa.md"))}`,
  ));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  await transitionTask(tasks, "T-007", "contexto_pronto", { ator: "executor-007" });
  const eventos = path.join(f.taskDir, "eventos");
  const beforeEvents = fs.readdirSync(eventos).sort();
  const beforeTask = fs.readFileSync(path.join(f.taskDir, "tarefa.md"));

  const check = await transitionTask(tasks, "T-007", "reivindicada", { ator: "executor-007", dryRun: true });
  assert.equal(check.modo, "SEM ESCREVER");
  assert.deepEqual(fs.readdirSync(eventos).sort(), beforeEvents);
  assert.deepEqual(fs.readFileSync(path.join(f.taskDir, "tarefa.md")), beforeTask);
  assert.equal(leaseAtiva(f.taskDir), null);

  const cli = spawnSync(process.execPath, [
    path.join(PROJECT_ROOT, "research", "ferramentas", "tarefas.js"), "transition",
    "--root", tasks, "--id", "T-007", "--status", "reivindicada", "--ator", "executor-007", "--conferir",
  ], { encoding: "utf8" });
  assert.equal(cli.status, 0, cli.stderr);
  assert.match(cli.stdout, /SEM ESCREVER/);
  assert.deepEqual(fs.readdirSync(eventos).sort(), beforeEvents, "CLI conferir tambem nao cria evento");
  assert.equal(leaseAtiva(f.taskDir), null, "CLI conferir tambem nao adquire claim lease");

  await assert.rejects(
    transitionTask(tasks, "T-007", "concluida", { ator: "integrador-007", reason: "sondagem invalida", dryRun: true }),
    (error) => error.code === "INVALID_TRANSITION",
  );
  assert.deepEqual(fs.readdirSync(eventos).sort(), beforeEvents, "guarda recusada tambem nao escreve");

  const real = await transitionTask(tasks, "T-007", "reivindicada", { ator: "executor-007", claimTtlMs: 600_000 });
  assert.equal(real.state.status, "reivindicada");
  assert.equal(fs.readdirSync(eventos).length, beforeEvents.length + 1);
});

test("OP-394: ferramenta congelada fecha transitivamente os requires relativos e carrega", (t) => {
  const raiz = temporaryRoot(t), arquivos = path.join(raiz, "arquivos");
  const fila = ["research/ferramentas/labs.js", "research/ferramentas/retrospectiva.js"], vistos = new Set();
  while (fila.length) {
    const relativo = fila.shift();
    if (vistos.has(relativo)) continue;
    vistos.add(relativo);
    const origem = path.join(PROJECT_ROOT, relativo);
    const texto = fs.readFileSync(origem, "utf8");
    for (const dependencia of requireRelativos(PROJECT_ROOT, relativo, texto)) fila.push(dependencia);
    const destino = path.join(arquivos, relativo);
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.copyFileSync(origem, destino);
  }
  for (const esperado of ["research/ferramentas/labs.js", "research/ferramentas/historico.js", "research/ferramentas/metadata.js", "research/ferramentas/tarefas.js"]) {
    assert.ok(vistos.has(esperado), `${esperado} precisa integrar o fecho`);
  }
  assert.doesNotThrow(() => require(path.join(arquivos, "research", "ferramentas", "labs.js")));
  assert.doesNotThrow(() => require(path.join(arquivos, "research", "ferramentas", "retrospectiva.js")));
  const tarefasCongeladas = require(path.join(arquivos, "research", "ferramentas", "tarefas.js"));
  assert.equal(typeof tarefasCongeladas.eventHash, "function", "OP-228: fixture sintetica precisa do contrato da cadeia");
  assert.match(tarefasCongeladas.eventHash({ version: 1, taskId: "T-228", seq: 1, eventId: "fixture", at: "2026-08-28T00:00:00Z", type: "tarefa.criada", payload: {} }), /^[0-9a-f]{64}$/);
});

test("OP-117: imports Python e ESM entram no fecho e manifesto manual nao pode omiti-los", async (t) => {
  const f = await fixture(t), dir = path.join(f.root, "fontes-legadas", "lab"); fs.mkdirSync(dir, { recursive: true });
  const principal = path.join(dir, "principal.py"), modulo = path.join(dir, "auditoria_classificacao_quadratica_c4_gamma.py");
  fs.writeFileSync(principal, "from auditoria_classificacao_quadratica_c4_gamma import FACTORS, chi\nprint(chi(FACTORS))\n", "utf8");
  fs.writeFileSync(modulo, "FACTORS = [1]\ndef chi(x): return x\n", "utf8");
  fs.writeFileSync(path.join(dir, "entrada.mjs"), "import { x } from './apoio.mjs';\n", "utf8");
  fs.writeFileSync(path.join(dir, "apoio.mjs"), "export const x = 1;\n", "utf8");
  assert.deepEqual(requireRelativos(f.root, "fontes-legadas/lab/principal.py", fs.readFileSync(principal, "utf8")), ["fontes-legadas/lab/auditoria_classificacao_quadratica_c4_gamma.py"]);
  assert.deepEqual(requireRelativos(f.root, "fontes-legadas/lab/entrada.mjs", fs.readFileSync(path.join(dir, "entrada.mjs"), "utf8")), ["fontes-legadas/lab/apoio.mjs"]);

  const linhaPrincipal = `| artefato:principal | fontes-legadas/lab/principal.py | ${hashFile(principal)} | programa |`;
  let manifesto = fs.readFileSync(f.manifest, "utf8").replace("\n\n## Exclusoes", `\n${linhaPrincipal}\n\n## Exclusoes`);
  fs.writeFileSync(f.manifest, manifesto);
  await assert.rejects(
    Promise.resolve().then(() => mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership })),
    (error) => error.code === "CONTEXT_UNRESOLVED" && error.unresolved.some((item) => item.referencia.endsWith("auditoria_classificacao_quadratica_c4_gamma.py")),
  );
  const linhaModulo = `| artefato:modulo | fontes-legadas/lab/auditoria_classificacao_quadratica_c4_gamma.py | ${hashFile(modulo)} | dependencia |`;
  manifesto = manifesto.replace(linhaPrincipal, `${linhaPrincipal}\n${linhaModulo}`); fs.writeFileSync(f.manifest, manifesto);
  const montado = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.equal(montado.sources.filter((item) => item.path.includes("fontes-legadas/lab/")).length, 2);
  assert.ok(fs.existsSync(path.join(f.taskDir, "bundle", "arquivos", "fontes-legadas", "lab", "auditoria_classificacao_quadratica_c4_gamma.py")));
});

test("planejador monta automaticamente nucleo, papel, normas e fonte pedida", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const created = await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-031", title: "Contexto automatico", objective: "Revisar o roadmap.", role: "agente-cientifico", instructions: "Classifique a evidencia sem pesquisar arquivos." });
  const taskDir = created.directory;
  const planned = planContext({ taskDir, projectRoot: PROJECT_ROOT, entities: ["SRC-BRAIN-ROADMAP", "C-020"], outbox: ["resultado.md"] });
  assert(planned.files >= 10);
  const manifest = fs.readFileSync(planned.output, "utf8");
  // O caminho vem do ledger vivo, nao de literal: `propriedade.md` declara a origem de cada
  // entidade, e o que este teste quer afirmar e que o manifesto cita a origem DECLARADA.
  //
  // Ate 2026-08-25 isso era resolvido por `raizLegada`, que devolve a raiz do legado. Isso
  // funcionava enquanto as origens moravam dentro dela, e amarrava o teste a esse fato. Com a
  // liberacao de `OP-414` as 547 origens foram copiadas byte a byte para `fontes-legadas/`,
  // fora do legado, e o ledger passou a apontar para la — entao o teste voltou a ler o ledger,
  // que e o que o comentario acima sempre disse que ele queria.
  //
  // OP-363 continua coberto pela checagem de existencia logo abaixo: comparar texto sem
  // conferir o disco aceitaria um caminho que nao existe.
  const ledger = fs.readFileSync(path.join(PROJECT_ROOT, "research/migracao/propriedade.md"), "utf8").split("\n");
  const origemDeclarada = (entidade) => {
    const linha = ledger.find((l) => l.startsWith(`| ${entidade} |`));
    assert(linha, `entidade ausente do ledger: ${entidade}`);
    return linha.split("|")[5].trim();
  };
  const escapar = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  for (const entidade of ["SRC-BRAIN-REGISTRY", "SRC-BRAIN-ROADMAP"]) {
    const origem = origemDeclarada(entidade);
    assert.equal(fs.existsSync(path.join(PROJECT_ROOT, origem)), true, `origem declarada nao existe: ${origem}`);
    assert.match(manifest, new RegExp(`${entidade} \\| ${escapar(origem)}`));
  }
  assert.match(manifest, /research\.papel\.agente-cientifico\.v1/);
  const bundle = mountContext({ taskDir, projectRoot: PROJECT_ROOT, manifestPath: planned.output });
  assert(bundle.sources.some((source) => source.origin === "obsidian"));
  assert(bundle.sources.some((source) => source.origin === "research"));
  assert.match(fs.readFileSync(path.join(taskDir, "bundle", "contexto.md"), "utf8"), /RESEARCH REGISTRY/i);
  const papelIntegral = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "agente-cientifico.md"), "utf8").trim();
  assert.ok(fs.readFileSync(path.join(taskDir, "bundle", "papel.md"), "utf8").includes(papelIntegral), "papel.md carrega a norma integral, nao um ponteiro");
  const prova = fs.readFileSync(path.join(taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.match(prova, /## Registro que ja mediu estas entidades/);
  assert.match(prova, /C-020/);
});

test("OP-143, OP-196 e OP-213: bundle entrega papel, precedentes e ferramenta da saida", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const created = await createTask(tasks, { morte: "criterio de teste: o bundle nao permite formular a proposta", id: "T-030", title: "Direcao empacotada", objective: "Formular o proximo trabalho.", role: "diretor", instructions: "Produza somente propostas confirmaveis." });
  const planned = planContext({ taskDir: created.directory, projectRoot: PROJECT_ROOT, includeCore: false, entities: [], outbox: ["resultado.md"] });
  const manifest = fs.readFileSync(planned.output, "utf8");
  assert.match(manifest, /research\/ferramentas\/propor\.js/);
  assert.match(manifest, /^outbox_opcional: \[propostas\.md\]$/m);
  const bundle = mountContext({ taskDir: created.directory, projectRoot: PROJECT_ROOT, manifestPath: planned.output });
  assert.ok(fs.existsSync(path.join(bundle.output, "arquivos", "research", "ferramentas", "propor.js")));
  const papel = fs.readFileSync(path.join(bundle.output, "papel.md"), "utf8");
  assert.match(papel, /Papel: diretor/);
  assert.match(papel, /outbox\/propostas\.md/);
  assert.match(fs.readFileSync(path.join(bundle.output, "outbox", "MANIFESTO.md"), "utf8"), /^- propostas\.md \(opcional\)$/m);
});

test("CLIs sao invocaveis e persistem somente Markdown", (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const tarefasCli = path.resolve(__dirname, "../ferramentas/tarefas.js"), leaseCli = path.resolve(__dirname, "../ferramentas/lease.js");
  const semMorte = spawnSync(process.execPath, [tarefasCli, "create", "--root", tasks, "--id", "T-022", "--title", "CLI sem criterio", "--objective", "Validar CLI", "--role", "agente-cientifico", "--instructions", "Execute."], { encoding: "utf8" });
  assert.equal(semMorte.status, 1, "criacao sem criterio de morte tem de falhar tambem pelo CLI, que era a porta destrancada");
  assert.match(semMorte.stderr, /SEM_CRITERIO_DE_MORTE/);
  assert.equal(fs.existsSync(path.join(tasks, "T-022")), false, "tarefa recusada nao deixa diretorio para tras");

  const created = spawnSync(process.execPath, [tarefasCli, "create", "--root", tasks, "--id", "T-021", "--title", "CLI", "--objective", "Validar CLI", "--role", "agente-cientifico", "--instructions", "Execute.", "--morte", "o CLI nao devolve status 0"], { encoding: "utf8" });
  assert.equal(created.status, 0, created.stderr); assert.equal(JSON.parse(created.stdout).state.id, "T-021");
  assert.match(fs.readFileSync(path.join(tasks, "T-021", "tarefa.md"), "utf8"), /^criterio_de_morte: o CLI nao devolve status 0$/m);
  const verified = spawnSync(process.execPath, [tarefasCli, "verify", "--root", tasks, "--id", "T-021"], { encoding: "utf8" }); assert.equal(verified.status, 0, verified.stderr);
  const leaseDir = path.join(tasks, "T-021", "lease"), acquired = spawnSync(process.execPath, [leaseCli, "acquire", "--lease", leaseDir, "--owner", "cli"], { encoding: "utf8" }); assert.equal(acquired.status, 0, acquired.stderr);
  const token = JSON.parse(acquired.stdout).token, released = spawnSync(process.execPath, [leaseCli, "release", "--lease", leaseDir, "--token", token], { encoding: "utf8" }); assert.equal(released.status, 0, released.stderr);
});


// Leva uma tarefa ate `resultado_entregue` com bundle que passa nas portas do fluxo.
// Extraido porque dois testes precisam do mesmo caminho, e reproduzi-lo a mao foi o que
// fez a primeira versao deles falhar em BUNDLE_NOT_READY.
async function entregar(root, id, titulo, ator, options = {}) {
  await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id, title: titulo, role: "agente-cientifico", objective: "medir", instructions: "medir e entregar", ...(options.lab ? { lab: options.lab } : {}) });
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator: options.montador || ator });
  const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  await transitionTask(root, id, "contexto_pronto", { ator: options.montador || ator });
  if (options.somenteContexto) return null;
  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: options.reivindicador || ator });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator });
  return c.claimLease.token;
}

test("OP-460: quem monta e assina o contexto e quem reivindica a execucao", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  await entregar(root, "T-460", "continuidade da etapa 0", "executor-460", {
    montador: "montador-460", somenteContexto: true,
  });

  const outro = selecionar(root, "executor-460");
  assert.match(outro.recusadas.find((x) => x.id === "T-460").motivo, /montado e assinado por montador-460/);
  await assert.rejects(
    () => transitionTask(root, "T-460", "reivindicada", { ator: "executor-460", claimTtlMs: 600_000 }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /montou e assinou/.test(e.message),
  );
  assert.equal(leaseAtiva(path.join(root, "T-460")), null, "a reivindicacao recusada nao deixa claim lease");

  const dono = selecionar(root, "montador-460");
  assert.equal(dono.ordem.tarefa, "T-460");
  const reivindicada = await transitionTask(root, "T-460", "reivindicada", { ator: "montador-460", claimTtlMs: 600_000 });
  assert.equal(reivindicada.state.status, "reivindicada");
});

test("OP-218: planejar e labs compartilham estados vivos, incluindo conformidade e devolucao", async (t) => {
  assert.equal(ESTADOS_VIVOS.has("em_conformidade"), true);
  assert.equal(ESTADOS_VIVOS.has("devolvida"), true);
  assert.equal(ESTADOS_VIVOS.has("bloqueada"), false, "bloqueada e decisao do diretor, nao estoque de execucao");

  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-899", "Devolvida ainda ocupa vaga", "executor-899");
  assert.equal(planejar({ root, ator: "planejador-899", teto: 12 }).vivas, 1);
  await transitionTask(root, "T-899", "em_revisao", { reason: "abre merito", ator: "critico-899" });
  escreverParecer(raiz, "T-899", { ator: "critico-899" });
  await transitionTask(root, "T-899", "em_conformidade", { reason: "fecha merito", ator: "critico-899" });
  assert.equal(planejar({ root, ator: "planejador-899", teto: 12 }).vivas, 1);
  await transitionTask(root, "T-899", "devolvida", { reason: "defeito formal", ator: "integrador-899" });
  assert.equal(planejar({ root, ator: "planejador-899", teto: 12 }).vivas, 1, "devolucao nao libera vaga nova");

  const fontes = ["planejar.js", "labs.js"].map((nome) => fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", nome), "utf8"));
  assert.ok(fontes.every((texto) => /ESTADOS_VIVOS/.test(texto)), "os dois consumidores usam a fonte canonica");
  assert.ok(fontes.every((texto) => !/const VIVAS\s*=/.test(texto)), "nao resta copia local da lista");
});

// `bundle/prova-contexto.md` fixa o sha256 de `tarefa.md` no instante da montagem, e a
// projecao muda a cada transicao. Quem remonta depois de uma volta precisa recongelar, ou a
// porta do bundle (`BUNDLE_NOT_READY`) dispara antes da porta que o teste quer medir.
function recongelarProva(root, id) {
  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
  const contexto = fs.readFileSync(path.join(bundle, "contexto.md"));
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---
id: b:prova
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}
contexto_sha256: ${sha256(contexto)}
---
`);
}

test("OP-157, OP-273 e OP-420: pin separa fotografia do contrato e permite segunda volta", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-898";
  await entregar(root, id, "Contrato estavel entre voltas", "executor-898");
  const dir = path.join(root, id), snapshot = fs.readFileSync(path.join(dir, "bundle", "tarefa.md"));
  await transitionTask(root, id, "em_revisao", { reason: "parecer bloqueante", ator: "critico-898" });
  escreverParecer(raiz, id, { severidade: "bloqueante", ator: "critico-898" });
  await transitionTask(root, id, "bloqueada", { reason: "remontagem operacional", ator: "critico-898", oportunidade: "OP-420" });
  await transitionTask(root, id, "contexto_pendente", { reason: "reescopo sem mudar o contrato", ator: "diretor-898" });
  await transitionTask(root, id, "montando_contexto", { reason: "segunda volta", ator: "executor-898" });

  const live = fs.readFileSync(path.join(dir, "tarefa.md"));
  assert.notEqual(sha256(snapshot), sha256(live), "a projecao operacional mudou entre as voltas");
  assert.equal(taskContractDigest(snapshot), taskContractDigest(live), "o contrato permaneceu identico");
  const pronta = await transitionTask(root, id, "contexto_pronto", { ator: "executor-898" });
  assert.equal(pronta.state.status, "contexto_pronto", "bundle legado pode reentrar sem forjar o pin");

  const texto = live.toString("utf8");
  assert.equal(taskContractDigest(texto), taskContractDigest(texto.replace(/^atualizado_em: .*$/m, "atualizado_em: 2099-01-01T00:00:00Z")));
  assert.equal(taskContractDigest(texto), taskContractDigest(texto.replace(/^estado_operacional: .*$/m, "estado_operacional: criada")));
  assert.notEqual(taskContractDigest(texto), taskContractDigest(texto.replace("medir e entregar", "executar contrato diferente")), "instrucao diferente continua bloqueavel");
  assert.notEqual(taskContractDigest(texto), taskContractDigest(texto.replace(id, "T-897")), "bundle de outra tarefa nao compartilha contrato");
});

test("separacao executor/critico: quem entrega nao revisa", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-separacao-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-900", "Tarefa de teste da separacao", "agente-a");

    // O executor tenta revisar a si mesmo.
    await assert.rejects(
      () => transitionTask(root, "T-900", "em_revisao", { reason: "auto-revisao", ator: "agente-a" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );
    // Ator distinto passa, e a proibicao segue valendo ate o estado terminal.
    await transitionTask(root, "T-900", "em_revisao", { reason: "revisao por outro ator", ator: "agente-b" });
    escreverParecer(raiz, "T-900");
    await transitionTask(root, "T-900", "em_conformidade", { reason: "merito julgado", ator: "agente-b" });

    // O executor tampouco atesta a conformidade do que produziu.
    await assert.rejects(
      () => transitionTask(root, "T-900", "concluida", { reason: "auto-aprovacao", ator: "agente-a" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );
    // E o critico nao e o proprio integrador: dois pareceres do mesmo ator sao um parecer
    // escrito duas vezes, e a condicao 3 de AGENTS.md 2.5 pede dois atores.
    await assert.rejects(
      () => transitionTask(root, "T-900", "concluida", { reason: "critico atesta a si mesmo", ator: "agente-b" }),
      (e) => e.code === "QUORUM_INSUFICIENTE",
    );
    await transitionTask(root, "T-900", "concluida", { reason: "conformidade atestada pelo terceiro ator", ator: "agente-c" });
    assert.equal(readTask(root, "T-900").state.status, "concluida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("transicao terminal sem ator e recusada: identidade nao conferivel e o mesmo que sem separacao", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-ator-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await assert.rejects(() => entregar(root, "T-920", "Sem ator", undefined), (e) => e.code === "ATOR_OBRIGATORIO");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("despertar prioriza revisao pendente, e recusa devolve-la a quem entregou", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-despertar-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-910", title: "Tarefa nova sem contexto", role: "agente-cientifico", objective: "o", instructions: "i" });
    let r = await despertar({ root, ator: "agente-a" });
    assert.equal(r.ordem.tarefa, "T-910");
    assert.equal(r.ordem.papel, "agente-cientifico");

    // Entrega esperando parecer passa na frente de tarefa nova: trabalho ja pago que ainda
    // nao virou resultado e o pior estoque em processo.
    await entregar(root, "T-911", "Tarefa entregue", "agente-a");
    r = await despertar({ root, ator: "agente-b" });
    assert.equal(r.ordem.tarefa, "T-911");
    assert.equal(r.ordem.papel, "revisor-critico");
    assert.equal(r.ordem.arquivo_do_papel, "research/governanca/papeis/revisor-critico.md");

    // Para quem entregou, a mesma fila devolve a OUTRA tarefa, com o motivo da recusa —
    // a separacao e checada na SELECAO, antes de gastar o ciclo do agente.
    r = await despertar({ root, ator: "agente-a" });
    assert.equal(r.ordem.tarefa, "T-910");
    assert(r.recusadas.some((x) => x.id === "T-911" && /nao pode julga-la/.test(x.motivo)));

    // Com merito julgado, o despertar chama o INTEGRADOR — e recusa devolve-lo ao critico.
    await transitionTask(root, "T-911", "em_revisao", { reason: "m", ator: "agente-b" });
    escreverParecer(raiz, "T-911");
    await transitionTask(root, "T-911", "em_conformidade", { reason: "m", ator: "agente-b" });
    r = await despertar({ root, ator: "agente-c" });
    assert.equal(r.ordem.tarefa, "T-911");
    assert.equal(r.ordem.papel, "revisor-integrador");
    for (const saida of ["concluida", "falhou --por-criterio-de-morte", "devolvida --reason", "bloqueada --oportunidade", "cancelada"]) {
      assert.match(r.ordem.porque, new RegExp(saida.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `ordem de rito omitiu ${saida}`);
    }
    r = await despertar({ root, ator: "agente-b" });
    assert(r.recusadas.some((x) => x.id === "T-911" && /nao pode atestar a conformidade/.test(x.motivo)));

    // Despertar de inspecao NAO mexe no estado: selecionar e reservar sao atos separados.
    assert.equal(listTasks(root, { status: "criada" }).length, 1);

    // Com --reservar, o agente sai do despertar ja dono, e a tarefa some da fila dos outros.
    r = await despertar({ root, ator: "agente-a", reservar: true });
    assert.equal(r.ordem.tarefa, "T-910");
    assert.equal(r.ordem.estado_atual, "contexto_pendente");
    assert.equal(listTasks(root, { status: "criada" }).length, 0);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-227 e OP-327: duas reservas continuam a montagem antes de abrir outra tarefa", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  await createTask(root, { id: "T-227", title: "montagem prioritaria", role: "agente-cientifico", objective: "montar", instructions: "montar", classe: "plataforma", prioridade: 0, morte: "falha se o ator reservar duas tarefas" });
  await createTask(root, { id: "T-228", title: "nova frente", role: "agente-cientifico", objective: "montar", instructions: "montar", classe: "plataforma", prioridade: 3, morte: "falha se a nova frente preceder a montagem iniciada" });
  const primeira = await despertar({ root, ator: "ator-227", reservar: true });
  // Z-063: a segunda chamada e a rodada SEGUINTE do mesmo ator — e o que o teste sempre quis
  // dizer com "duas reservas". Sem encerrar a primeira, a guarda de rodada devolveria a ordem
  // identica e o teste mediria a guarda em vez da precedencia do seletor, que e o seu assunto.
  encerrarRodada(root, "ator-227");
  const segunda = await despertar({ root, ator: "ator-227", reservar: true });
  assert.equal(primeira.ordem.tarefa, "T-227");
  assert.equal(segunda.ordem.tarefa, "T-227", "a segunda reserva avanca a mesma montagem, nao abre T-228");
  assert.equal(readTask(root, "T-227").state.status, "montando_contexto");
  assert.equal(readTask(root, "T-228").events.length, 1, "a segunda tarefa permanece intocada");
});

test("planejador: fila vazia de tarefas vira ordem de planejamento, e o teto segura", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-planejar-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    // Sem tarefa alguma, o despertar nao devolve "fila vazia" em silencio: ou ha o que
    // planejar, ou ele diz por que nao ha. Sistema que para quando a fila esvazia nao e
    // autonomo — e essa a diferenca que o planejador existe para fazer.
    const r = await despertar({ root, ator: "planejador-a" });
    // Com labs abertos e parados no repositorio, o diretor tem precedencia — ele olha o
    // estado da pesquisa, enquanto o planejador so reage a fila de oportunidades.
    if (r.ordem) assert.equal(r.ordem.papel, "diretor");
    else assert(r.recusadas.some((x) => x.id === "planejamento"), "sem ordem, o despertar declara por que nao planejou");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("triagem do planejador recusa oportunidade sem criterio de morte e duplicata", () => {
  const base = { id: "OP-999", tipo: "pesquisa", estado: "aberta", titulo: "t", oportunidade: "uma frase falseavel", morte: null };
  // Pesquisa sem criterio de morte nao vira tarefa: sem a medicao que a faz falhar, ela
  // nunca termina — a falha exata do loop legado.
  assert(triar(base, []).some((m) => /criterio de morte/.test(m)));
  assert.deepEqual(triar({ ...base, morte: "se o efeito nao passar do nulo" }, []), []);
  // Duplicata e o modo mais comum de a fila crescer sem o trabalho andar.
  assert(triar({ ...base, morte: "x" }, [{ id: "T-050", titulo: "resolver OP-999 de vez" }]).some((m) => /ja existe tarefa/.test(m)));
  // Oportunidade ja encaminhada nao volta para a fila.
  assert(triar({ ...base, morte: "x", estado: "em_tarefa" }, []).some((m) => /nao e candidato/.test(m)));
});

test("OP-114: planejador nao classifica conserto como pesquisa e pulso corrige o legado pela origem", () => {
  assert.equal(classeDaOportunidade({ tipo: "pesquisa" }), "pesquisa");
  assert.equal(classeDaOportunidade({ tipo: "defeito" }), "plataforma");
  assert.equal(classeDaOportunidade({ tipo: "registro" }), "plataforma");

  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op114-"));
  try {
    for (const [id, origem] of [["T-901", "OP-901"], ["T-902", "OP-902"]]) {
      const dir = path.join(raiz, id);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "tarefa.md"), `---\nid: ${id}\n---\n\n# ${id}\n\n## Instrucoes\n\nOportunidade de origem: research/oportunidades/x.md (${origem}).\n`);
    }
    const tarefas = [
      { id: "T-901", classe: "pesquisa", status: "concluida" },
      { id: "T-902", classe: "pesquisa", status: "concluida" },
    ];
    const oportunidades = [
      { id: "OP-901", tipo: "defeito", estado: "encerrada" },
      { id: "OP-902", tipo: "pesquisa", estado: "encerrada" },
    ];
    const pulso = medirPulso(raiz, tarefas, oportunidades, Date.parse("1900-01-01T12:00:00Z"), "1900-01-01");
    assert.deepEqual(pulso.hipoteses_testadas, [{ id: "T-902", status: "concluida" }]);
    assert.deepEqual(pulso.terminais_por_classe, [{ classe: "pesquisa", n: 2 }], "classe operacional historica continua visivel, sem ser confundida com hipotese");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-353: preflight tolera somente a janela curta de publicacao do historico", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op353-"));
  const alvo = path.join(raiz, "parecer.md");
  const historico = path.join(raiz, "parecer.log.md");
  fs.writeFileSync(alvo, "# parecer\n");
  // O custo de iniciar outro Node nao pertence aos 100 ms medidos pela guarda. Sob a suite
  // completa o filho pode levar mais que isso para iniciar, embora publique 30 ms depois de
  // estar pronto. O handshake ancora a medicao na janela entre os DOIS arquivos, que e o
  // defeito de OP-353, e nao na disputa de CPU do runner.
  const filho = spawn(process.execPath, ["-e", "process.send('pronto'); setTimeout(() => require('fs').writeFileSync(process.argv[1], '# historico\\n'), 30)", historico], {
    stdio: ["ignore", "ignore", "inherit", "ipc"],
  });
  try {
    await new Promise((resolve, reject) => {
      filho.once("message", resolve);
      filho.once("error", reject);
    });
    assert.equal(historyExistsAfterBriefRetry(alvo), true, "o companheiro publicado logo depois da listagem deve ser relido");
    await new Promise((resolve, reject) => {
      filho.once("exit", (code) => code === 0 ? resolve() : reject(new Error(`filho saiu ${code}`)));
      filho.once("error", reject);
    });
    fs.rmSync(historico, { force: true });
    assert.equal(historyExistsAfterBriefRetry(alvo, 1, 1), false, "ausencia persistente continua sendo defeito");
  } finally {
    if (!filho.killed) filho.kill();
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-362: briefing entrega morte ao critico e CLI aceita a bandeira documentada", () => {
  assert.deepEqual(parseFlags(["transition", "--root", "x", "--por-criterio-de-morte"]), {
    command: "transition", flags: { root: "x", "por-criterio-de-morte": true },
  });
  const fonte = fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", "montar-contexto.js"), "utf8");
  assert.match(fonte, /executor NAO tenta levar a tarefa diretamente a falhou/);
  assert.match(fonte, /revisor-critico praticar a transicao terminal/);
});

test("lab aberto sem tarefa viva chama o diretor, e o diretor vem antes do planejador", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-lab-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    // Lab e a unidade que torna possivel a pergunta "acabaram as tarefas DESTE lab" — antes
    // dele o fluxo so sabia responder "acabaram as tarefas", e diretor e por lab.
    const r = await despertar({ root, ator: "agente-a" });
    // No repositorio real ha labs abertos sem tarefa viva; a ordem devolvida tem de ser de
    // diretor OU de algo mais prioritario, nunca de planejador enquanto houver lab parado.
    if (r.ordem && r.ordem.papel === "diretor") {
      assert.ok(r.ordem.lab, "ordem de diretor declara o lab");
      assert.equal(r.ordem.arquivo_do_papel, "research/governanca/papeis/diretor.md");
    }
    // A consulta que sustenta o gatilho responde sem tarefa nenhuma no root temporario.
    const parados = semTarefaViva({ root });
    assert.ok(Array.isArray(parados));
    assert.ok(parados.every((l) => l.tarefas_vivas === 0), "so entra lab sem tarefa viva");
    assert.ok(parados.every((l) => l.estado_lab !== "encerrada"), "lab encerrado nao pede diretor");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-348 e OP-432: confirmacao e unica por proposta e aceita uma segunda rodada", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-propor-"));
  const td = path.join(raiz, "tarefas", "T-500");
  fs.mkdirSync(path.join(td, "outbox"), { recursive: true });
  const L = (a) => a.join(String.fromCharCode(10));
  fs.writeFileSync(path.join(td, "tarefa.md"), L([
    "---", "id: T-500", "tipo_documento: operacao.tarefa", "estado_documental: ativo",
    "autoria: G", "tarefa_id: T-500", "papel: agente-cientifico", "lab: LAB-X",
    "criado_em: 2026-08-12", "atualizado_em: 2026-08-12", "---", "", "# T-500 — x", "",
  ]));
  try {
    iniciar(td);
    // O template ensina por exemplo, e o exemplo tem a forma exata de uma proposta. Se o
    // parser nao descartasse comentario HTML, `iniciar` sozinho ja criaria tarefa fantasma.
    assert.equal(lerPropostas(td).length, 0);

    fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
      "", "### tarefa: medir na escala seguinte",
      "- objetivo: o desvio persiste?",
      "- morte: se o desvio cair abaixo do nulo em 10^9", "",
      "### tarefa: ideia sem criterio", "- objetivo: investigar melhor", "",
      "### oportunidade: numero sem fonte no dossie vizinho", "- tipo: defeito", "- classe: divergencia-nao-comparada", "",
    ]));
    assert.equal(lerPropostas(td).length, 3);

    const r = await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "1,2,3", root: path.join(raiz, "tarefas") });
    assert.equal(r.criadas.length, 1, "so a tarefa com criterio de morte e criada");
    assert.match(r.recusadas.find((x) => x.n === "2").motivo, /sem criterio de morte/);
    // Oportunidade nao e criada aqui: `oportunidades.js` aloca ID sob lock, e duplicar a
    // criacao em dois lugares seria o dual-write que a arquitetura proibe.
    assert.match(r.encaminhadas.find((x) => x.n === "3").motivo, /oportunidades\.js criar/);

    // Simula o formato historico que OP-432 encontrou: decisao apenas no front matter.
    // As tres entradas continuam decididas pelo par `decidido_por` + `decididas: 3`.
    const propostasFile = path.join(td, "outbox", "propostas.md");
    fs.writeFileSync(propostasFile, fs.readFileSync(propostasFile, "utf8").replace(/^- decidido_por: .*\r?\n/gm, ""));
    assert.equal(propostasPendentes(td), null);
    fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
      "", "### oportunidade: defeito encontrado na segunda rodada",
      "- tipo: defeito", "- classe: regressao", "- porque: a rodada nova mediu outro sitio", "",
    ]));
    assert.deepEqual(propostasPendentes(td), {
      total: 4, decididas: 3,
      arquivo: path.relative(PROJECT_ROOT, path.join(td, "outbox", "propostas.md")).split(path.sep).join("/"),
    });
    const segunda = await confirmar(td, { ator: "critico-c", executor: "agente-a", aceitar: "4", root: path.join(raiz, "tarefas") });
    assert.equal(segunda.encaminhadas.length, 1);
    assert.equal(segunda.encaminhadas[0].n, "4", "a numeracao continua global na segunda rodada");
    assert.equal(propostasPendentes(td), null);
    assert.deepEqual(lerPropostas(td).map((p) => p.decidido_por), ["critico-b", "critico-b", "critico-b", "critico-c"], "a compatibilidade migra tambem os blocos antigos");

    await assert.rejects(
      () => confirmar(td, { ator: "critico-d", executor: "agente-a", root: path.join(raiz, "tarefas") }),
      /ja decididas por critico-c/,
      "reconfirmar sem bloco novo nao pode recriar o lote",
    );
    assert.equal(fs.readdirSync(path.join(raiz, "tarefas")).filter((n) => /^T-\d+/.test(n)).length, 2, "so existem a tarefa-mae e a unica filha criada na primeira decisao");

    // O canal existe justamente para que quem executa nao encha a propria fila.
    await assert.rejects(
      () => confirmar(td, { ator: "agente-a", executor: "agente-a", root: path.join(raiz, "tarefas") }),
      /nao pode confirmar as proprias propostas/,
    );
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// Z-024: `revisor-critico.md` seccao 12 declara "Recusar e o caso comum", e o codigo fazia o
// contrario — omitir `--aceitar` criava TODAS as tarefas propostas, e nao havia forma de
// recusar todas. Medido em 2026-08-31 com T-128: `agente-3` confirmou sem a flag pretendendo
// nao selecionar a proposta 3, e T-132 nasceu assim mesmo.
test("Z-024: sem --aceitar a confirmacao para, e 'nenhuma' recusa todas explicitamente", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-524");
  const L = (a) => a.join(String.fromCharCode(10));
  iniciar(td, { data: "2026-08-31" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
    "", "### tarefa: primeira proposta", "- morte: falha se o efeito sumir", "",
    "### tarefa: segunda proposta", "- morte: falha se o efeito sumir", "",
    "### oportunidade: achado que se registra", "- tipo: defeito", "- classe: regressao", "",
  ]));

  // O silencio deixou de ser aceitacao: nada e criado e nada e carimbado.
  await assert.rejects(
    () => confirmar(td, { ator: "critico-524", executor: "executor-524", root: path.join(raiz, "tarefas") }),
    /--aceitar obrigatorio quando ha proposta de tarefa ou oportunidade pendente/,
  );
  // A flag sem valor chega como "true" pelo parser de CLI; recusar tudo por acidente seria o
  // mesmo defeito com o sinal trocado.
  await assert.rejects(
    () => confirmar(td, { ator: "critico-524", executor: "executor-524", aceitar: "true", root: path.join(raiz, "tarefas") }),
    /--aceitar obrigatorio quando ha proposta de tarefa ou oportunidade pendente/,
  );
  await assert.rejects(
    () => confirmar(td, { ator: "critico-524", executor: "executor-524", aceitar: "nenhuma,2", root: path.join(raiz, "tarefas") }),
    /nao se combina com numeros/,
  );
  assert.deepEqual(lerPropostas(td).map((p) => p.decidido_por || null), [null, null, null], "confirmacao barrada nao carimba decisao");
  assert.equal(fs.readdirSync(path.join(raiz, "tarefas")).filter((n) => /^T-\d+/.test(n)).length, 1, "e nao cria filha nenhuma");

  // `nenhuma` e a recusa explicita de todas, inclusive oportunidades (OP-558).
  const r = await confirmar(td, { ator: "critico-524", executor: "executor-524", aceitar: "nenhuma", root: path.join(raiz, "tarefas") });
  assert.equal(r.criadas.length, 0);
  assert.deepEqual(r.recusadas.map((x) => x.n), ["1", "2", "3"]);
  assert.ok(r.recusadas.every((x) => /--aceitar nenhuma/.test(x.motivo)));
  assert.equal(r.encaminhadas.length, 0, "nenhuma proposta foi selecionada");
  assert.equal(propostasPendentes(td), null, "recusar todas fecha a porta, como decidir fecha");
});

test("OP-067: campo '- tipo:' dentro de um bloco oportunidade nao abre a fila ao executor", async () => {
  // O cabecalho do bloco (`### oportunidade:`) e quem decide o canal. Um campo `- tipo:
  // tarefa` DENTRO desse bloco e a classe da oportunidade (tarefa | pesquisa | defeito |
  // registro sao os valores que `oportunidades.js` aceita para `--tipo`), nao uma proposta
  // de tarefa — se ele vencesse o cabecalho, `confirmar` chamaria `createTask` por um canal
  // que existe para impedir exatamente isso.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op067-"));
  const td = path.join(raiz, "tarefas", "T-501");
  fs.mkdirSync(path.join(td, "outbox"), { recursive: true });
  const L = (a) => a.join(String.fromCharCode(10));
  try {
    iniciar(td);
    fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
      "", "### oportunidade: campo tipo confunde o leitor",
      "- tipo: tarefa",
      "- morte: sempre morre",
      "- porque: reproducao OP-067", "",
    ]));

    const [p] = lerPropostas(td);
    assert.equal(p.tipo, "oportunidade", "o canal e o do cabecalho do bloco, nao o do campo");
    assert.equal(p.tipo_oportunidade, "tarefa", "a classe declarada no campo nao se perde");

    const r = await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "1", root: path.join(raiz, "tarefas") });
    assert.equal(r.criadas.length, 0, "nenhuma tarefa e criada por um bloco oportunidade");
    assert.match(r.encaminhadas.find((x) => x.n === "1").motivo, /oportunidades\.js criar/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-138: campos de proposta acumulam continuacao sem engolir o campo seguinte nem listas", (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "T-138");
  iniciar(td, { data: "2026-08-25" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### tarefa: preservar criterio multilinha",
    "- objetivo: medir a mesma entrada", "na mesma maquina e com as mesmas flags",
    "- morte: falha se o valor nao reproduzir", "ou se o controle preservar o efeito",
    "- porque: o resultado deixou duas explicacoes rivais",
    "  - este item nao pertence ao campo porque", "",
  ].join(String.fromCharCode(10)));

  const [p] = lerPropostas(td);
  assert.equal(p.objetivo, "medir a mesma entrada na mesma maquina e com as mesmas flags");
  assert.equal(p.morte, "falha se o valor nao reproduzir ou se o controle preservar o efeito");
  assert.equal(p.porque, "o resultado deixou duas explicacoes rivais");
});

test("OP-222: montagem em curso fica com o ator que entrou na faixa", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await createTask(root, {
    id: "T-222", title: "Montagem exclusiva", role: "agente-cientifico",
    objective: "montar sem concorrencia", instructions: "monte o bundle",
    morte: "falha se dois montadores receberem a mesma pasta",
  });
  await transitionTask(root, "T-222", "contexto_pendente");
  await transitionTask(root, "T-222", "montando_contexto", { ator: "montador-a" });

  const [projetada] = listTasks(root);
  assert.equal(projetada.ator_montagem_em_curso, "montador-a");

  const segundo = selecionar(root, "montador-b");
  assert.notEqual(segundo.ordem?.id, "T-222");
  assert.match(segundo.recusadas.find((r) => r.id === "T-222").motivo, /montagem em curso por montador-a/);

  const original = selecionar(root, "montador-a");
  assert.equal(original.ordem.tarefa, "T-222");
  assert.equal(original.ordem.papel, "agente-cientifico");
});

test("OP-291: classe do defeito viaja da proposta ao comando de encaminhamento", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-291");
  iniciar(td, { data: "2026-08-25" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### oportunidade: parser perde a continuacao",
    "- tipo: defeito", "- classe: regressao", "- porque: o teste reproduziu", "",
    "### oportunidade: defeito sem classificacao",
    "- tipo: defeito", "- porque: faltou decidir a classe", "",
  ].join(String.fromCharCode(10)));

  const r = await confirmar(td, { ator: "critico-291", executor: "executor-291", aceitar: "1,2", root: path.join(raiz, "tarefas") });
  assert.match(r.encaminhadas.find((x) => x.n === "1").motivo, /oportunidades\.js criar --tipo defeito --classe regressao/);
  assert.match(r.recusadas.find((x) => x.n === "2").motivo, /acrescente.*'- classe: nao-classificada'/);
});

test("OP-443: classe default de tarefa e declarada ao confirmar", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-443");
  iniciar(td, { data: "2026-08-31" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### tarefa: proposta anterior ao campo classe",
    "- objetivo: conferir o default sem inferir prosa",
    "- morte: falha se a classe gravada ficar silenciosa",
    "- classe pretendida: plataforma", "",
  ].join(String.fromCharCode(10)));

  const r = await confirmar(td, { ator: "critico-443", executor: "executor-443", aceitar: "1", root: path.join(raiz, "tarefas") });
  assert.equal(r.criadas.length, 1);
  assert.match(r.avisos[0].motivo, /classe default 'pesquisa'/);
  assert.match(fs.readFileSync(path.join(raiz, "tarefas", r.criadas[0].id, "tarefa.md"), "utf8"), /^classe: pesquisa$/m);
  assert.match(fs.readFileSync(path.join(td, "outbox", "propostas.md"), "utf8"), /\*\*aviso\*\* 1 .*classe default 'pesquisa'/);
});

test("OP-470: recusa por gate encerrado volta ao diretor e sai por decisao append-only", (t) => {
  const raiz = temporaryRoot(t), tarefas = path.join(raiz, "research", "tarefas");
  const tarefa = path.join(tarefas, "T-470"), outbox = path.join(tarefa, "outbox");
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(outbox, { recursive: true }); fs.mkdirSync(ops, { recursive: true });
  fs.writeFileSync(path.join(ops, "OP-378-gate.md"), "---\nid: OP-378\nestado: aberta\n---\n", "utf8");
  fs.writeFileSync(path.join(outbox, "propostas.md"), [
    "---", "id: PROP-T-470", "tipo_documento: investigacao.proposta_trabalho", "estado_documental: em_revisao", "autoria: Guilherme Farias Lima", "---", "",
    "# Propostas", "", "### tarefa: medir depois do gate", "- objetivo: medir", "- morte: falha se nada mudar", "- classe: pesquisa", "",
    "## Decisão", "", "- **recusada** 1 (medir depois do gate): pesquisa nova congelada por OP-378; proposta nao admitida na fila", "",
  ].join("\n"), "utf8");

  assert.deepEqual(recusasCondicionaisSuperadas(tarefas), [], "gate ainda aberto conserva a recusa");
  fs.writeFileSync(path.join(ops, "OP-378-gate.md"), "---\nid: OP-378\nestado: encerrada\n---\n", "utf8");
  const pendentes = recusasCondicionaisSuperadas(tarefas);
  assert.equal(pendentes.length, 1);
  assert.deepEqual({ tarefa: pendentes[0].tarefa, n: pendentes[0].n, gate: pendentes[0].gate }, { tarefa: "T-470", n: "1", gate: "OP-378" });
  const ordem = servirReavaliacaoCondicional(tarefas, "diretor-2", []);
  assert.equal(ordem.ordem.papel, "diretor");
  assert.deepEqual(ordem.ordem.propostas_condicionais_superadas.map((item) => `${item.tarefa}/${item.n}`), ["T-470/1"]);

  registrarReavaliacao(tarefa, { n: "1", ator: "diretor-2", decisao: "mantida", motivo: "a política atual ainda congela pesquisa nova" });
  assert.deepEqual(recusasCondicionaisSuperadas(tarefas), [], "decisao append-only encerra o alerta sem apagar a recusa historica");
  assert.match(fs.readFileSync(path.join(outbox, "propostas.md"), "utf8"), /\*\*reavaliada\*\* 1 .*\[OP-378\]: mantida por diretor-2/);
});

test("OP-399 e OP-400: T-085 corrige razão, quatro caminhos e direção da subcontagem", () => {
  const resultado = fs.readFileSync(path.join(PROJECT_ROOT, "research", "tarefas", "T-085", "outbox", "resultado.md"), "utf8");
  assert.match(resultado, /tetos diferentes por duas ordens de magnitude \(razão `10⁹\/10⁷ = 100`\)/);
  assert.doesNotMatch(resultado, /tetos diferentes por três ordens de magnitude/);
  assert.match(resultado, /Os quatro caminhos resolvem\s+contra a árvore congelada/);
  assert.doesNotMatch(resultado, /grafa três\s+dos quatro itens como caminho relativo/);
  assert.match(resultado, /Como ela subconta atribuição, torna a ausência mais fácil de encontrar e aponta na\s+mesma direção da negativa/);
});

test("OP-309 OP-310 OP-325: errata distingue programa, teto e contagem sem reescrever legado", () => {
  const t085 = fs.readFileSync(path.join(PROJECT_ROOT, "research", "tarefas", "T-085", "outbox", "resultado.md"), "utf8");
  const t088 = fs.readFileSync(path.join(PROJECT_ROOT, "research", "tarefas", "T-088", "outbox", "resultado.md"), "utf8");
  assert.match(t085, /o `0\.894` é de `m2_ec_fast\.cpp`/);
  assert.match(t085, /`664579 = π\(10⁷\)` é a quantidade de primos até esse mesmo teto/);
  assert.match(t085, /não são duas escalas nem dois runs/);
  assert.doesNotMatch(t085, /`664579` é π\(10⁶\), valor tabelado/);
  assert.match(t088, /Absorção posterior das correções documentais/);
  assert.match(t088, /encerra conjuntamente `OP-309`, `OP-310` e `OP-325`/);
});

test("OP-215 e OP-558: oportunidade selecionada e encaminhada; nao selecionada e recusada", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-215");
  iniciar(td, { data: "2026-08-25" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### tarefa: tarefa selecionada", "- morte: falha se nao rodar", "",
    "### tarefa: tarefa descartada", "- morte: falha se entrar", "",
    "### oportunidade: achado que precisa de registro", "- tipo: registro", "- porque: nao perder o achado", "",
  ].join(String.fromCharCode(10)));

  const r = await confirmar(td, { ator: "critico-215", executor: "executor-215", aceitar: "1,3", root: path.join(raiz, "tarefas") });
  assert.equal(r.encaminhadas.length, 1);
  assert.equal(r.encaminhadas[0].n, "3");
  assert.equal(r.recusadas.some((x) => x.n === "3"), false);
  const rodape = fs.readFileSync(path.join(td, "outbox", "propostas.md"), "utf8");
  assert.match(rodape, /\*\*encaminhada\*\* 3/);
  assert.doesNotMatch(rodape, /\*\*recusada\*\* 3/);
  assert.match(rodape, /\*\*recusada\*\* 2 .*nao selecionada pelo revisor/);
});

test("OP-558: lote somente de oportunidades exige decisao explicita e grava a recusa", async (t) => {
  const raiz = temporaryRoot(t), td = path.join(raiz, "tarefas", "T-558");
  iniciar(td, { data: "2026-09-01" });
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"), [
    "", "### oportunidade: premissa que o revisor refutou", "- tipo: registro",
    "- porque: a medicao contradiz a premissa", "",
  ].join(String.fromCharCode(10)));

  await assert.rejects(
    () => confirmar(td, { ator: "critico-558", executor: "executor-558", root: path.join(raiz, "tarefas") }),
    /--aceitar obrigatorio quando ha proposta de tarefa ou oportunidade pendente/,
  );
  const r = await confirmar(td, { ator: "critico-558", executor: "executor-558", aceitar: "nenhuma", root: path.join(raiz, "tarefas") });
  assert.deepEqual(r.encaminhadas, []);
  assert.deepEqual(r.recusadas.map((item) => item.n), ["1"]);
  assert.match(fs.readFileSync(path.join(td, "outbox", "propostas.md"), "utf8"), /\*\*recusada\*\* 1 .*--aceitar nenhuma/);
});

test("OP-261: root implicito de propostas independe do cwd", (t) => {
  const cwdOriginal = process.cwd(), outroCwd = temporaryRoot(t);
  try {
    process.chdir(outroCwd);
    assert.equal(raizDeTarefas(), path.join(PROJECT_ROOT, "research", "tarefas"));
    assert.equal(raizDeTarefas({ root: "research/tarefas" }), path.join(PROJECT_ROOT, "research", "tarefas"));
    assert.equal(raizDeTarefas({ root: path.join(outroCwd, "tarefas") }), path.join(outroCwd, "tarefas"));
  } finally {
    process.chdir(cwdOriginal);
  }
});

test("OP-548: iniciar corrige o preambulo errado copiado de tarefa vizinha, sem tocar nos blocos ja escritos", (t) => {
  // Sete `outbox/propostas.md` (T-128 a T-139) circularam um preambulo escrito a mao que
  // contradiz o template: "a classe pretendida vai dentro do `porque`" quando o campo
  // `- classe:` sempre existiu como campo proprio. `iniciar` so escrevia quando o arquivo
  // NAO existia, entao nunca corrigia o que fora copiado. Este teste prova que ele agora
  // corrige o paragrafo errado e preserva tudo que o executor ja escreveu abaixo dele.
  const root = temporaryRoot(t);
  const taskDir = path.join(root, "T-999");
  fs.mkdirSync(path.join(taskDir, "outbox"), { recursive: true });
  const arquivo = path.join(taskDir, "outbox", "propostas.md");
  const blocoExecutor = [
    "### tarefa: um titulo qualquer escrito pelo executor",
    "- objetivo: uma frase falseavel do executor",
    "- morte: a medicao que faz esta tarefa falhar",
    "- porque: Tipo: pesquisa.",
    "",
  ].join("\n");
  fs.writeFileSync(arquivo, [
    "---", "id: PROP-T-999", "tipo_documento: investigacao.proposta_trabalho",
    "estado_documental: em_revisao", "autoria: Guilherme Farias Lima",
    "criado_em: 2026-08-31", "atualizado_em: 2026-08-31", "---", "",
    "# Propostas desta tarefa", "",
    "> Escrito pelo executor, criado pelo revisor. Cada campo em UMA linha só (`OP-138`); a classe",
    "> pretendida vai dentro do `porque` (`OP-291`).", "",
    blocoExecutor,
  ].join("\n"), "utf8");

  const r = iniciar(taskDir, {});
  assert.equal(r.criado, false, "arquivo ja existia; iniciar nao cria de novo");
  assert.equal(r.preambuloCorrigido, true, "a correcao tem de ser reportada, nao silenciosa");
  const depois = fs.readFileSync(arquivo, "utf8");
  assert.doesNotMatch(depois, /vai dentro do/, "a frase errada tem de sumir");
  assert.match(depois, /Nada aqui existe na fila ate ser/, "o preambulo canonico tem de entrar no lugar");
  assert.match(depois, /### tarefa: um titulo qualquer escrito pelo executor/, "o bloco do executor nao pode ser tocado");
  assert.match(depois, /- porque: Tipo: pesquisa\./, "conteudo do bloco do executor preservado ate o fim");
  // Blocos vizinhos ao preambulo tem de continuar separados por linha em branco, senao a
  // primeira "###" colaria no blockquote.
  assert.match(depois, /confirmado — propor e barato de proposito; admitir e de outro ator\.\r?\n\r?\n### tarefa/);

  // Idempotente: chamar de novo nao reintroduz mudanca nem quebra o arquivo ja corrigido.
  const r2 = iniciar(taskDir, {});
  assert.equal(r2.preambuloCorrigido, undefined, "arquivo ja correto nao deve ser marcado como corrigido de novo");
  assert.equal(fs.readFileSync(arquivo, "utf8"), depois);

  // Arquivo com o preambulo CANONICO nao e tocado nem marcado.
  const outroDir = path.join(root, "T-998");
  fs.mkdirSync(path.join(outroDir, "outbox"), { recursive: true });
  const primeira = iniciar(outroDir, {});
  assert.equal(primeira.criado, true);
  const conteudoOriginal = fs.readFileSync(primeira.arquivo, "utf8");
  const segunda = iniciar(outroDir, {});
  assert.equal(segunda.criado, false);
  assert.equal(segunda.preambuloCorrigido, undefined);
  assert.equal(fs.readFileSync(primeira.arquivo, "utf8"), conteudoOriginal);
});

test("OP-272: secoes do template de parecer coincidem com a saida normativa", () => {
  const { SECOES_PARECER } = require("../ferramentas/revisao-critica.js");
  assert.deepEqual(SECOES_PARECER, [
    "Contrato e execução", "Achados", "Explicação rival", "O que não caiu", "Oportunidades",
  ]);
  assert.equal(SECOES_PARECER.includes("Menor conserto"), false);
});

test("OP-418: oportunidade aberta prende a saida de bloqueada salvo superacao explicita", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.writeFileSync(path.join(oportunidades, "OP-418-causa.md"), "---\nid: OP-418\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  await createTask(root, { id: "T-418", title: "Bloqueio rastreado", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se a causa aberta for ignorada" });
  await transitionTask(root, "T-418", "contexto_pendente");
  await transitionTask(root, "T-418", "montando_contexto", { ator: "montador-418" });
  await transitionTask(root, "T-418", "bloqueada", { ator: "montador-418", reason: "causa medida", oportunidade: "OP-418" });

  await assert.rejects(
    () => transitionTask(root, "T-418", "contexto_pendente", { ator: "diretor-418", reason: "reescopo" }),
    (e) => e.code === "BLOQUEIO_AINDA_ABERTO",
  );
  await assert.rejects(
    () => transitionTask(root, "T-418", "contexto_pendente", { superarBloqueio: true }),
    (e) => e.code === "SUPERACAO_SEM_RASTRO",
  );
  const superada = await transitionTask(root, "T-418", "contexto_pendente", {
    superarBloqueio: true, ator: "diretor-418", reason: "reescopo elimina a dependencia sem encerrar a OP geral",
  });
  assert.equal(superada.state.status, "contexto_pendente");
  assert.equal(superada.event.payload.ator, "diretor-418");
  assert.equal(superada.event.payload.superou_bloqueio, "OP-418");
  assert.match(superada.event.payload.motivo, /elimina a dependencia/);
});

test("Z-034: o portao de bloqueio le as oportunidades pela mesma raiz que despertar.js, fora do cwd", async (t) => {
  // `estadoDaOportunidade` e `oportunidadeDoUltimoBloqueio` resolviam `root` contra o cwd,
  // enquanto `despertar.js` resolve contra PROJECT_ROOT. Com cwd fora do projeto e um root
  // relativo, a pasta de oportunidades sumia, `estadoDaOportunidade` devolvia `estado: null`
  // e BLOQUEIO_AINDA_ABERTO deixava de barrar EM SILENCIO — a tarefa saia de `bloqueada` com
  // a causa ainda aberta. O root aqui e relativo A PROJECT_ROOT, que e o que o fluxo usa.
  const raiz = temporaryRoot(t), absoluto = path.join(raiz, "research", "tarefas");
  const relativo = path.relative(PROJECT_ROOT, absoluto);
  assert.equal(path.isAbsolute(relativo), false);
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.writeFileSync(path.join(oportunidades, "OP-034-causa.md"), [
    "---", "id: OP-034", "tipo_documento: investigacao.oportunidade", "estado: aberta", "---", "",
  ].join("\n"));
  await createTask(absoluto, { id: "T-034", title: "Bloqueio lido fora do cwd", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se a causa aberta ficar invisivel" });
  await transitionTask(absoluto, "T-034", "contexto_pendente");
  await transitionTask(absoluto, "T-034", "montando_contexto", { ator: "montador-034" });
  await transitionTask(absoluto, "T-034", "bloqueada", { ator: "montador-034", reason: "causa medida", oportunidade: "OP-034" });

  const cwdOriginal = process.cwd(), outroCwd = temporaryRoot(t);
  try {
    process.chdir(outroCwd);
    assert.equal(estadoDaOportunidade(relativo, "OP-034").estado, "aberta");
    assert.deepEqual(bloqueiosAbertos(relativo, readTask(relativo, "T-034").events).map((b) => b.id), ["OP-034"]);
    assert.equal(oportunidadeDoUltimoBloqueio(relativo, readTask(relativo, "T-034").events).estado, "aberta");
    await assert.rejects(
      () => transitionTask(relativo, "T-034", "contexto_pendente", { ator: "diretor-034", reason: "reescopo" }),
      (e) => e.code === "BLOQUEIO_AINDA_ABERTO",
    );
  } finally {
    process.chdir(cwdOriginal);
  }
});

// OP-564 (T-146): o degrau das bloqueadas serve primeiro a tarefa cuja causa ja caiu e diz
// qual e a oportunidade e o estado dela. Fixture no padrao de OP-418 (research/tarefas e
// research/oportunidades irmas numa raiz temporaria); `at` explicito nos bloqueios para que
// "parada ha mais tempo" seja medido por `atualizado_em` e nao por ordem de diretorio —
// T-569 e bloqueada ANTES de T-565 de proposito, com id que ordena DEPOIS.
async function bloquearParaTeste(root, id, ator, oportunidade, at) {
  await createTask(root, { id, title: `Bloqueada por ${oportunidade}`, role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se o degrau das bloqueadas ignorar o estado da OP" });
  await transitionTask(root, id, "contexto_pendente");
  await transitionTask(root, id, "montando_contexto", { ator });
  await transitionTask(root, id, "bloqueada", { ator, reason: "causa medida", oportunidade, at });
}
function escreverOportunidade(dir, id, estado) {
  fs.writeFileSync(path.join(dir, `${id}-causa.md`), `---\nid: ${id}\ntipo_documento: investigacao.oportunidade\nestado: ${estado}\n---\n`);
}

test("OP-564: o degrau das bloqueadas serve primeiro a tarefa cuja oportunidade ja fechou e nomeia a causa", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-5641", "aberta");
  escreverOportunidade(oportunidades, "OP-5642", "encerrada");
  escreverOportunidade(oportunidades, "OP-5643", "recusada");
  // A de OP aberta e a mais antiga de todas: hoje `bloqueadas[0]` a serviria para sempre.
  await bloquearParaTeste(root, "T-560", "montador-564a", "OP-5641", "2026-09-01T10:00:00.000Z");
  await bloquearParaTeste(root, "T-569", "montador-564z", "OP-5642", "2026-09-01T11:00:00.000Z");
  await bloquearParaTeste(root, "T-565", "montador-564y", "OP-5643", "2026-09-01T12:00:00.000Z");

  // (a) e (b) do criterio de morte: OP encerrada antes de OP aberta; id e estado na ordem.
  let r = await despertar({ root, ator: "diretor-564" });
  assert.equal(r.ordem.tarefa, "T-569", "a causa caida vem antes da aberta, mesmo sendo mais nova e com id posterior");
  assert.equal(r.ordem.papel, "diretor");
  assert.equal(r.ordem.estado_atual, "bloqueada");
  assert.equal(r.ordem.oportunidade, "OP-5642");
  assert.equal(r.ordem.estado_da_oportunidade, "encerrada");
  assert.equal(r.ordem.bloqueio_caiu, true);
  assert.match(r.ordem.porque, /OP-5642 esta encerrada/);
  assert.match(r.ordem.porque, /contexto_pendente/);
  assert.match(r.ordem.titulo, /T-569, bloqueada por OP-5642 ja encerrada/);

  // (e): quem produziu o bloqueio nao decide o proprio reescopo. Barrado em T-569, o ator
  // recebe a proxima do MESMO grupo (OP recusada tambem e causa caida), nao a de OP aberta.
  r = await despertar({ root, ator: "montador-564z" });
  assert.equal(r.ordem.tarefa, "T-565");
  assert.equal(r.ordem.estado_da_oportunidade, "recusada");
  assert.equal(r.ordem.bloqueio_caiu, true);
  assert.ok(r.recusadas.some((x) => x.id === "T-569" && /produziu o bloqueio vigente/.test(x.motivo)));

  // Dentro do grupo caido, a parada ha mais tempo primeiro: T-569 (11h) antes de T-565 (12h)
  // ja foi conferido acima; agora os dois caidos saem do grupo e sobra a de OP aberta, cujo
  // `porque` tem de dizer que sair exige --superar-bloqueio.
  await transitionTask(root, "T-569", "contexto_pendente", { ator: "diretor-564", reason: "OP-5642 encerrada: reaberta" });
  await transitionTask(root, "T-565", "cancelada", { ator: "diretor-564", reason: "OP-5643 recusada: decomposta" });
  // T-569 voltou a fila de montagem e seria servida antes do degrau das bloqueadas; tira-a do
  // caminho com o proprio ator de montagem para chegar ao degrau de novo.
  await transitionTask(root, "T-569", "montando_contexto", { ator: "montador-564z2" });
  await transitionTask(root, "T-569", "bloqueada", { ator: "montador-564z2", reason: "de novo", oportunidade: "OP-5641", at: "2026-09-01T13:00:00.000Z" });
  r = await despertar({ root, ator: "diretor-564" });
  assert.equal(r.ordem.tarefa, "T-560", "entre duas bloqueadas por OP aberta, a parada ha mais tempo vem primeiro");
  assert.equal(r.ordem.oportunidade, "OP-5641");
  assert.equal(r.ordem.estado_da_oportunidade, "aberta");
  assert.equal(r.ordem.bloqueio_caiu, false);
  assert.match(r.ordem.porque, /OP-5641 segue aberta/);
  assert.match(r.ordem.porque, /--superar-bloqueio true/);
  assert.match(r.ordem.titulo, /decompor ou reescopar T-560, bloqueada por OP-5641 \(aberta\)/);
});

test("OP-564: bloqueada por OP-378 continua fora do degrau, mesmo com a ordenacao nova", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.writeFileSync(path.join(oportunidades, "OP-378-congelamento.md"), "---\nid: OP-378\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  await bloquearParaTeste(root, "T-378", "montador-378", "OP-378", "2026-09-01T10:00:00.000Z");
  // (c): a exclusao existente sobrevive. Depois deste degrau `selecionar` segue para degraus
  // que leem labs e oportunidades a partir da raiz; o que eles devolvem numa raiz vazia nao e
  // objeto deste teste — so importa que T-378 nao seja a ordem e fique nomeada em recusadas.
  const r = await despertar({ root, ator: "diretor-378" });
  assert.notEqual(r.ordem?.tarefa, "T-378");
  assert.ok(r.recusadas.some((x) => x.id === "T-378" && /congelada por OP-378/.test(x.motivo)));
});

test("Z-035: bloqueio so 'caiu' quando NENHUMA causa anterior segue aberta, e a ordem nomeia a que ainda barra", async (t) => {
  // Caso F de RC-T-146: a ultima OP fechou, mas uma anterior (superada, nao resolvida) segue
  // aberta. Antes do conserto a ordem dizia bloqueio_caiu: true e mandava reabrir, e
  // transitionTask recusava com BLOQUEIO_AINDA_ABERTO — a ordem prometia o que o portao nega.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9001", "aberta");
  escreverOportunidade(oportunidades, "OP-9002", "encerrada");
  escreverOportunidade(oportunidades, "OP-9003", "aberta");
  await bloquearParaTeste(root, "T-951", "montador-f1", "OP-9001", "2026-09-01T10:00:00.000Z");
  await transitionTask(root, "T-951", "contexto_pendente", { ator: "diretor-f", reason: "superada de proposito", superarBloqueio: "OP-9001" });
  await transitionTask(root, "T-951", "montando_contexto", { ator: "montador-f1b" });
  await transitionTask(root, "T-951", "bloqueada", { ator: "montador-f1b", reason: "segunda causa", oportunidade: "OP-9002", at: "2026-09-01T12:00:00.000Z" });
  await bloquearParaTeste(root, "T-952", "montador-f2", "OP-9003", "2026-09-01T08:00:00.000Z");

  // T-951 NAO e causa caida: OP-9001 segue aberta. Entao os dois ficam no mesmo grupo e a
  // parada ha mais tempo (T-952, 08h) vem primeiro.
  let r = await despertar({ root, ator: "diretor-f" });
  assert.equal(r.ordem.tarefa, "T-952", "com causa anterior aberta, T-951 nao pula a fila como se tivesse caido");
  assert.equal(r.ordem.bloqueio_caiu, false);

  // Servida a T-951 (o ator de T-952 e barrado nela), a ordem diz a verdade: a ultima OP
  // fechou, mas OP-9001 ainda barra, e sair exige --superar-bloqueio.
  r = await despertar({ root, ator: "montador-f2" });
  assert.equal(r.ordem.tarefa, "T-951");
  assert.equal(r.ordem.oportunidade, "OP-9002");
  assert.equal(r.ordem.estado_da_oportunidade, "encerrada");
  assert.equal(r.ordem.bloqueio_caiu, false, "a ultima OP fechou, mas o bloqueio nao caiu enquanto OP-9001 segue aberta");
  assert.deepEqual(r.ordem.causas_anteriores_abertas, ["OP-9001"]);
  assert.match(r.ordem.porque, /OP-9002 esta encerrada/);
  assert.match(r.ordem.porque, /OP-9001/);
  assert.match(r.ordem.porque, /--superar-bloqueio/);
  assert.doesNotMatch(r.ordem.porque, /o bloqueio caiu/);
  assert.match(r.ordem.titulo, /OP-9001 ainda aberta/);
  // E o portao confirma o que a ordem agora diz.
  await assert.rejects(transitionTask(root, "T-951", "contexto_pendente", { ator: "diretor-f", reason: "tentando reabrir" }), (e) => e.code === "BLOQUEIO_AINDA_ABERTO");
});

test("Z-036: causa anterior 'aceita' tambem impede o 'caiu', e a ordem diz que o portao nao barra mas o obstaculo continua", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9101", "aceita");
  escreverOportunidade(oportunidades, "OP-9102", "encerrada");
  escreverOportunidade(oportunidades, "OP-9103", "aberta");
  // OP-9101 esta 'aceita': o portao nao barra a saida, entao a tarefa sai e volta a ser
  // bloqueada por OP-9102, que depois fecha. A causa anterior continua sem tarefa concluida.
  await bloquearParaTeste(root, "T-961", "montador-g1", "OP-9101", "2026-09-01T10:00:00.000Z");
  await transitionTask(root, "T-961", "contexto_pendente", { ator: "diretor-g", reason: "reaberta com OP-9101 aceita" });
  await transitionTask(root, "T-961", "montando_contexto", { ator: "montador-g1b" });
  await transitionTask(root, "T-961", "bloqueada", { ator: "montador-g1b", reason: "segunda causa", oportunidade: "OP-9102", at: "2026-09-01T12:00:00.000Z" });
  await bloquearParaTeste(root, "T-962", "montador-g2", "OP-9103", "2026-09-01T08:00:00.000Z");

  let r = await despertar({ root, ator: "diretor-g" });
  assert.equal(r.ordem.tarefa, "T-962", "T-961 nao e causa caida enquanto OP-9101 segue aceita");
  r = await despertar({ root, ator: "montador-g2" });
  assert.equal(r.ordem.tarefa, "T-961");
  assert.equal(r.ordem.bloqueio_caiu, false);
  assert.deepEqual(r.ordem.causas_anteriores_abertas, []);
  assert.deepEqual(r.ordem.causas_anteriores_vivas, [{ id: "OP-9101", estado: "aceita" }]);
  assert.match(r.ordem.porque, /OP-9102 esta encerrada/);
  assert.match(r.ordem.porque, /OP-9101 \(aceita\)/);
  assert.match(r.ordem.porque, /nao barra/);
  assert.doesNotMatch(r.ordem.porque, /o bloqueio caiu/);
  assert.match(r.ordem.titulo, /OP-9101 ainda aceita/);
});

test("Z-041: parecer bloqueante aberto e a segunda parede, e tira a tarefa da faixa barata", async (t) => {
  // Medido na fila real em 2026-09-01: das 6 bloqueadas com a OP ja encerrada, 5 tinham parecer
  // 'bloqueante' ainda 'aberta' (T-100, T-126, T-128, T-135, T-138). Nelas o ato que falta e de
  // um revisor-critico fechar o parecer, nao de um diretor reabrir — e a faixa 7 diria
  // "reabrir custa uma transicao", que e o defeito de Z-035 outra vez.
  const montar = async (comMontagem) => {
    const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
    const oportunidades = path.join(raiz, "research", "oportunidades");
    const revisoes = path.join(raiz, "research", "revisoes");
    fs.mkdirSync(oportunidades, { recursive: true });
    fs.mkdirSync(revisoes, { recursive: true });
    escreverOportunidade(oportunidades, "OP-9301", "encerrada");
    fs.writeFileSync(path.join(revisoes, "RC-T-981-achado.md"),
      "---\nid: RC-T-981\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: T-981\nseveridade: bloqueante\nestado: aberta\n---\n\n# RC-T-981\n");
    if (comMontagem) {
      await createTask(root, { id: "T-980", title: "Montagem esperando", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
      await transitionTask(root, "T-980", "contexto_pendente");
    }
    await bloquearParaTeste(root, "T-981", "montador-i1", "OP-9301", "2026-09-01T10:00:00.000Z");
    return root;
  };

  // Com estoque de montagem ao lado: a OP caiu, mas o parecer segura, e a bloqueada NAO ganha a
  // faixa de bloqueio caido.
  //
  // Z-045 mudou o que vem no lugar, e o teste acompanha: antes a rodada caia para a montagem e a
  // bloqueada ficava esperando ninguem; agora o degrau do parecer serve o proprio parecer ao
  // critico, ANTES do estoque de montagem. O ponto deste teste continua sendo o outro: a tarefa
  // nao e servida como "reabra", porque `bloqueio_caiu` e falso enquanto o parecer estiver aberto.
  const comParecer = await montar(true);
  let r = await despertar({ root: comParecer, ator: "critico-i" });
  assert.equal(r.ordem.tarefa, "T-981");
  assert.equal(r.ordem.papel, "revisor-critico", "o ato que falta e fechar o parecer, e ele tem dono desde Z-045");
  assert.equal(r.ordem.parecer_id, "RC-T-981");
  assert.notEqual(r.ordem.papel, "diretor", "nao e ordem de reabrir: reabrir vem depois, quando a causa cair");

  // CONTROLE — sem ele a asercao acima passaria tambem contra um despertar SEM faixa 7 nenhuma,
  // por vacuidade. Fechado o parecer na MESMA fixture, a bloqueada passa a ganhar a faixa.
  const parecer = path.join(comParecer, "..", "revisoes", "RC-T-981-achado.md");
  fs.writeFileSync(parecer, fs.readFileSync(parecer, "utf8").replace("estado: aberta", "estado: resolvida"));
  r = await despertar({ root: comParecer, ator: "diretor-i" });
  assert.equal(r.ordem.tarefa, "T-981", "fechado o parecer, a mesma fixture serve a bloqueada");
  assert.equal(r.ordem.bloqueio_caiu, true);

  // O degrau do bloqueio (13) so e alcancado depois que o degrau do parecer (7) cede — e ele cede
  // pelo freio de Z-042, apos ATORES_ANTES_DE_ESCALAR atores receberem sem que o parecer feche.
  // Isto exercita a composicao dos dois degraus, que e o desenho de Z-045: primeiro o critico e
  // chamado; so quando ele nao aparece a tarefa volta a ser problema do diretor.
  const soBloqueada = await montar(false);
  for (const ator of ["critico-x1", "critico-x2"]) {
    const passo = await despertar({ root: soBloqueada, ator, reservar: true });
    assert.equal(passo.ordem.papel, "revisor-critico", `${ator} devia receber o parecer`);
  }
  r = await despertar({ root: soBloqueada, ator: "diretor-i" });
  assert.equal(r.ordem.tarefa, "T-981");
  assert.equal(r.ordem.papel, "diretor", "cedido o degrau do parecer, a tarefa volta ao diretor");
  assert.equal(r.ordem.estado_atual, "bloqueada");
  assert.equal(r.ordem.bloqueio_caiu, false, "a OP caiu, mas o parecer nao");
  assert.equal(r.ordem.oportunidade, "OP-9301");
  assert.match(r.ordem.porque, /RC-T-981/);
  assert.match(r.ordem.porque, /revisao-critica\.js resolver/);
  assert.match(r.ordem.porque, /muro que sobra e de MERITO/);
  assert.deepEqual(r.ordem.pareceres_bloqueantes, ["research/revisoes/RC-T-981-achado.md"], "a ordem publica o parecer que segura, como DESPERTAR.md secao 4 promete");
  assert.doesNotMatch(r.ordem.porque, /o bloqueio caiu/);
});

test("Z-041: bloqueada com causa caida vence o estoque de montagem, e a de causa viva nao", async (t) => {
  // O degrau das bloqueadas era o 12: com qualquer tarefa em criada/contexto_pendente/
  // contexto_pronto ele nao era alcancado, e a fila real ficou 21 tarefas paradas com mediana
  // de 141h. A faixa nova entra na posicao 7, antes do estoque de montagem.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9201", "encerrada");
  escreverOportunidade(oportunidades, "OP-9202", "aberta");

  // Estoque de montagem: e ele que escondia o degrau das bloqueadas.
  await createTask(root, { id: "T-971", title: "Montagem esperando", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-971", "contexto_pendente");
  await bloquearParaTeste(root, "T-972", "montador-h1", "OP-9201", "2026-09-01T10:00:00.000Z");

  // Com a causa caida, a bloqueada passa na frente da montagem.
  let r = await despertar({ root, ator: "diretor-h" });
  assert.equal(r.ordem.tarefa, "T-972", "faixa 7: reabrir custa uma transicao e vem antes de montar");
  assert.equal(r.ordem.papel, "diretor");
  assert.equal(r.ordem.estado_atual, "bloqueada");
  assert.equal(r.ordem.bloqueio_caiu, true);
  assert.equal(r.ordem.oportunidade, "OP-9201");

  // O filtro de ator vale na faixa nova: quem bloqueou nao reabre, e a fila segue para a
  // montagem em vez de servir a mesma pasta.
  r = await despertar({ root, ator: "montador-h1" });
  assert.equal(r.ordem.tarefa, "T-971", "barrado na faixa 7, o ator recebe o estoque de montagem");
  assert.ok(r.recusadas.some((x) => x.id === "T-972" && /produziu o bloqueio vigente/.test(x.motivo)));

  // Reaberta a caida, a de causa VIVA nao sobe: continua abaixo do estoque de montagem, no
  // degrau 13, porque la o ato e decidir e nao ha decisao barata a tomar.
  await transitionTask(root, "T-972", "contexto_pendente", { ator: "diretor-h", reason: "OP-9201 encerrada: reaberta" });
  await bloquearParaTeste(root, "T-973", "montador-h2", "OP-9202", "2026-09-01T09:00:00.000Z");
  r = await despertar({ root, ator: "diretor-h" });
  assert.notEqual(r.ordem.tarefa, "T-973", "causa viva nao ganha a faixa nova");
  assert.equal(r.ordem.estado_atual, "contexto_pendente");
});

test("Z-045: parecer que trava tarefa bloqueada e servido ao critico, com o comando que a ferramenta aceita", async (t) => {
  // OP-566: 14 das 18 bloqueadas estavam presas por parecer, e NENHUM degrau da escada servia um
  // parecer aberto. O ato existia em revisao-critica.js e nao existia para quem o executaria.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  const revisoes = path.join(raiz, "research", "revisoes");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.mkdirSync(revisoes, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9601", "encerrada");
  const parecer = (id, alvo, estado) => fs.writeFileSync(path.join(revisoes, `RC-${alvo}-${id}.md`),
    `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: ${alvo}\nseveridade: bloqueante\nestado: ${estado}\nator: critico-autor\n---\n\n# RC-${alvo}\n`);

  parecer("a", "T-961", "aberta");
  await createTask(root, { id: "T-960", title: "Montagem ao lado", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-960", "contexto_pendente");
  await bloquearParaTeste(root, "T-961", "montador-m", "OP-9601", "2026-09-02T10:00:00.000Z");

  // O degrau serve o PARECER, ao critico, antes do estoque de montagem.
  const r = await despertar({ root, ator: "critico-livre" });
  assert.equal(r.ordem.tarefa, "T-961");
  assert.equal(r.ordem.papel, "revisor-critico", "fechar parecer e ato de critico, nao de diretor");
  assert.equal(r.ordem.parecer_id, "RC-T-961");
  assert.match(r.ordem.parecer, /RC-T-961/);
  assert.equal(r.ordem.parecer_autor, "critico-autor", "a ordem diz quem escreveu o parecer");
  assert.doesNotMatch(r.ordem.porque, /AUTOR DESCONHECIDO/);
  const arquivo586 = path.join(revisoes, "RC-T-961-a.md");
  fs.writeFileSync(arquivo586, fs.readFileSync(arquivo586, "utf8").replace("ator: critico-autor\n", ""));
  const semAutor586 = await despertar({ root, ator: "critico-outro" });
  assert.equal(semAutor586.ordem.parecer_autor, null);
  assert.match(semAutor586.ordem.porque, /AUTOR DESCONHECIDO/);
  assert.match(semAutor586.ordem.porque, /§13 nao pode ser conferida/);
  // Criterio (c) de OP-566: o comando servido tem de ser o que a ferramenta aceita.
  assert.match(r.ordem.porque, /revisao-critica\.js resolver --arquivo .* --ator critico-livre --motivo/);
  assert.match(r.ordem.porque, /retirar --arquivo .* --motivo/);
  assert.match(r.ordem.porque, /o que mudou no mundo/);
  assert.match(r.ordem.porque, /por que o achado nao procede/);
  assert.match(r.ordem.porque, /Nao reabra a tarefa/, "reabrir e da faixa seguinte, e a ordem diz isso");
});

test("Z-045: o degrau nao serve parecer de tarefa terminal, e nao passa a frente de entrega esperando parecer", async (t) => {
  // O recorte: 58 dos 103 pareceres abertos apontam para tarefa ja terminal e nao travam nada.
  // Servi-los faria do degrau um mutirao que come a escada.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const revisoes = path.join(raiz, "research", "revisoes");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(revisoes, { recursive: true });
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9701", "encerrada");
  const parecer = (alvo) => fs.writeFileSync(path.join(revisoes, `RC-${alvo}-x.md`),
    `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: ${alvo}\nseveridade: bloqueante\nestado: aberta\nator: critico-autor\n---\n\n# RC-${alvo}\n`);

  // (i) parecer contra tarefa TERMINAL nao entra no degrau.
  await createTask(root, { id: "T-970", title: "Terminal", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-970", "cancelada", { ator: "d", reason: "fora do escopo" });
  parecer("T-970");
  let r = await despertar({ root, ator: "critico-livre" });
  assert.notEqual(r.ordem?.papel, "revisor-critico", `parecer de tarefa terminal nao trava nada: ${JSON.stringify(r.ordem)}`);

  // (ii) criterio (b) de OP-566: entrega esperando parecer vem PRIMEIRO.
  await bloquearParaTeste(root, "T-971", "montador-n", "OP-9701", "2026-09-02T10:00:00.000Z");
  parecer("T-971");
  await createTask(root, { id: "T-972", title: "Entrega nova", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  for (const [estado, ator] of [["contexto_pendente", "exec-o"], ["montando_contexto", "exec-o"]]) await transitionTask(root, "T-972", estado, { ator });
  // A entrega nova esta em montando_contexto (faixa 10) — abaixo do degrau do parecer (7), entao
  // aqui o parecer vence, como desenhado. O que o criterio (b) proibe e passar a frente de
  // resultado_entregue (faixa 2), e essa faixa esta no array ANTES do ponto onde o degrau roda.
  const { PRIORIDADE } = require("../ferramentas/despertar.js");
  const iParecer = PRIORIDADE.findIndex((x) => x.estado === "contexto_pronto");
  const iEntrega = PRIORIDADE.findIndex((x) => x.estado === "resultado_entregue");
  assert(iEntrega < iParecer, "o degrau do parecer roda depois de 'resultado_entregue' no array de faixas");

  r = await despertar({ root, ator: "critico-livre" });
  assert.equal(r.ordem.parecer_id, "RC-T-971", "com a bloqueada travada por parecer, o degrau serve o parecer");
});

test("Z-042: a faixa 7 cede depois de dois atores sem transicao, em vez de esfomear a fila", async (t) => {
  // A ordem de bloqueio nao muda estado nem toma lease, entao nada nela expira. Medido em 8
  // rodadas com 8 atores distintos: todas receberam a MESMA pasta, com o estoque de montagem
  // inteiro atras. O freio reusa a telemetria que registrarTentativa ja grava.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9401", "encerrada");
  await createTask(root, { id: "T-940", title: "Montagem faminta", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m" });
  await transitionTask(root, "T-940", "contexto_pendente");
  await bloquearParaTeste(root, "T-941", "montador-j", "OP-9401", "2026-09-01T10:00:00.000Z");

  // Duas rodadas COM --reservar, para que a tentativa seja gravada como o fluxo real grava.
  for (const ator of ["diretor-j1", "diretor-j2"]) {
    const r = await despertar({ root, ator, reservar: true });
    assert.equal(r.ordem.tarefa, "T-941", `${ator} recebe a bloqueada enquanto o freio nao armou`);
  }

  // Terceiro ator: a pasta nao andou, entao ela sai da faixa e a montagem e servida.
  const r = await despertar({ root, ator: "diretor-j3" });
  assert.equal(r.ordem.tarefa, "T-940", "armado o freio, a rodada segue para a montagem");
  assert.ok(r.recusadas.some((x) => x.id === "T-941" && /nao andou/.test(x.motivo)),
    `a recusa nomeia a pasta e o motivo: ${JSON.stringify(r.recusadas)}`);
});

test("Z-056: armado o freio da faixa 7, a ordem do diretor nomeia o parecer e o caminho de volta", async (t) => {
  // Medido em `RC-T-159`, em producao, 2026-09-06: dois atores na visita corrente de `bloqueada`,
  // `atoresQueBateram` = ATORES_ANTES_DE_ESCALAR, e a faixa 7 — a UNICA que serve parecer
  // bloqueante ao `revisor-critico` — para de servir o parecer. A tarefa nao fica orfa (a faixa 13
  // a serve ao diretor), mas o menu do diretor nao contem fechar parecer: sem este aviso, o unico
  // papel que pode fechar deixa de ser servido e o que e servido foi mandado nao fechar.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  const revisoes = path.join(raiz, "research", "revisoes");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.mkdirSync(revisoes, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9701", "encerrada");
  fs.writeFileSync(path.join(revisoes, "RC-T-991-achado.md"),
    "---\nid: RC-T-991\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: T-991\nseveridade: bloqueante\nestado: aberta\nator: critico-autor\n---\n\n# RC-T-991\n");
  await bloquearParaTeste(root, "T-991", "montador-z", "OP-9701", "2026-09-02T10:00:00.000Z");

  // ANTES do freio: a faixa 7 serve o parecer ao critico, e a ordem NAO carrega o aviso — ordem
  // que avisa sempre nao avisa nada.
  const primeira = await despertar({ root, ator: "critico-z1", reservar: true });
  assert.equal(primeira.ordem.papel, "revisor-critico");
  assert.equal(primeira.ordem.pareceres_sem_critico_elegivel, undefined, "ordem de parecer nao tem o campo do freio");

  const segunda = await despertar({ root, ator: "critico-z2", reservar: true });
  assert.equal(segunda.ordem.papel, "revisor-critico", "o segundo ator ainda alcanca o parecer");

  // DEPOIS do freio: a faixa 7 cede, e a faixa 13 tem de carregar o achado para o diretor.
  const r = await despertar({ root, ator: "diretor-z" });
  assert.equal(r.ordem.tarefa, "T-991");
  assert.equal(r.ordem.papel, "diretor", "cedida a faixa 7, a tarefa volta ao diretor");
  assert.deepEqual(r.ordem.pareceres_sem_critico_elegivel, ["research/revisoes/RC-T-991-achado.md"],
    `a ordem nomeia o parecer que ficou sem critico: ${JSON.stringify(r.ordem.pareceres_sem_critico_elegivel)}`);
  assert.deepEqual(r.ordem.atores_que_esgotaram_a_faixa_do_parecer.sort(), ["critico-z1", "critico-z2"],
    "a ordem nomeia quem bateu sem fechar");
  assert.match(r.ordem.porque, /RC-T-991/, "o porque nomeia o parecer");
  assert.match(r.ordem.porque, /critico-z1/, "o porque nomeia os atores que bateram");
  assert.match(r.ordem.porque, /fora de 'bloqueada'/, "o porque diz o caminho de volta");
  assert.match(r.ordem.porque, /nenhum critico volta a receber o parecer/,
    "o porque diz POR QUE mover a tarefa importa, e nao so que ela pode ser movida");

  // CONTROLE: a frase tem de vir do PARECER, nao da contagem do freio. Mesma contagem (dois
  // atores na visita corrente), causa ainda viva e nenhum parecer aberto: a ordem do diretor sai
  // limpa. Sem isto a asercao acima passaria contra um codigo que colasse a frase em toda ordem
  // de bloqueio que atingisse o limiar.
  const semParecer = temporaryRoot(t), rootSP = path.join(semParecer, "research", "tarefas");
  const opsSP = path.join(semParecer, "research", "oportunidades");
  fs.mkdirSync(opsSP, { recursive: true });
  escreverOportunidade(opsSP, "OP-9702", "aberta");
  await bloquearParaTeste(rootSP, "T-992", "montador-z2", "OP-9702", "2026-09-02T10:00:00.000Z");
  for (const a of ["diretor-w1", "diretor-w2"]) {
    const passo = await despertar({ root: rootSP, ator: a, reservar: true });
    assert.equal(passo.ordem.tarefa, "T-992", `${a} recebe a bloqueada de causa viva`);
  }
  const limpa = await despertar({ root: rootSP, ator: "diretor-w3" });
  assert.equal(limpa.ordem.tarefa, "T-992", "a faixa 13 nao tem freio: a tarefa continua servida");
  assert.deepEqual(limpa.ordem.pareceres_sem_critico_elegivel, [], "sem parecer, nao ha freio a denunciar");
  assert.doesNotMatch(limpa.ordem.porque, /ATENCAO/, "e a frase nao aparece");
});

test("Z-042: modo vinculado nao recebe ordem de bloqueio pela faixa 7", async (t) => {
  // A guarda de OP-475 protege o rodape, e a faixa 7 mora DENTRO do laco, antes dela. Sem a
  // guarda propria, um subator cunhado para um degrau especifico recebia ordem de diretor.
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  escreverOportunidade(oportunidades, "OP-9501", "encerrada");
  await bloquearParaTeste(root, "T-951", "montador-k", "OP-9501", "2026-09-01T10:00:00.000Z");

  const r = await despertar({ root, ator: "sub-agente-1-a", tarefa: "T-951" });
  assert.equal(r.ordem, null, "o modo vinculado nao procura bloqueio, nem na faixa nova");
  assert.ok(r.recusadas.some((x) => x.id === "T-951"), `a recusa explica: ${JSON.stringify(r.recusadas)}`);

  // E o mesmo despertar SEM vinculo continua servindo a faixa 7 normalmente.
  const livre = await despertar({ root, ator: "diretor-k" });
  assert.equal(livre.ordem.tarefa, "T-951");
  assert.equal(livre.ordem.papel, "diretor");
});

test("OP-378: congelamento barra proposta de pesquisa na admissao e preserva plataforma", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-propor-freeze-"));
  const root = path.join(raiz, "tarefas");
  const td = path.join(root, "T-502");
  const oportunidades = path.join(raiz, "oportunidades");
  fs.mkdirSync(path.join(td, "outbox"), { recursive: true });
  fs.mkdirSync(oportunidades, { recursive: true });
  const L = (a) => a.join(String.fromCharCode(10));
  try {
    fs.writeFileSync(path.join(oportunidades, "OP-378-congelamento.md"), L([
      "---", "id: OP-378", "tipo_documento: investigacao.oportunidade",
      "estado: aberta", "---", "",
    ]));
    iniciar(td);
    fs.appendFileSync(path.join(td, "outbox", "propostas.md"), L([
      "", "### tarefa: pesquisa sem classe", "- morte: nao deve entrar", "",
      "### tarefa: pesquisa explicita", "- classe: pesquisa", "- morte: nao deve entrar", "",
      "### tarefa: conserto operacional", "- classe: plataforma", "- papel: diretor", "- morte: deve entrar", "",
    ]));

    const r = await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "1,2,3", root });
    assert.deepEqual(r.criadas.map((x) => x.titulo), ["conserto operacional"]);
    assert.equal(r.recusadas.length, 2);
    assert.ok(r.recusadas.every((x) => /congelada por OP-378/.test(x.motivo)));
    assert.equal(readTask(root, r.criadas[0].id).state.classe, "plataforma");
    assert.equal(readTask(root, r.criadas[0].id).state.papel, "diretor");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("tarefa criada por admissao invalida pode ser cancelada sem estados ficticios", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-cancel-created-"));
  try {
    await createTask(raiz, {
      id: "T-503", title: "admissao invalida", role: "agente-cientifico",
      objective: "nao executar", instructions: "cancelar na origem",
      classe: "pesquisa", morte: "nao se aplica: admissao invalida",
    });
    await transitionTask(raiz, "T-503", "cancelada", {
      ator: "diretor-a", reason: "criada durante congelamento; objeto continua na oportunidade de origem",
    });
    assert.equal(readTask(raiz, "T-503").state.status, "cancelada");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("proposta sem decisao barra a revisao, e falha sem rastro barra o encerramento", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-portas-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const L = (a) => a.join(String.fromCharCode(10));
  try {
    await entregar(root, "T-700", "Tarefa com proposta pendente", "agente-a");
    const td = path.join(root, "T-700");
    iniciar(td);
    fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
      L(["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""]));

    // Sem isto, uma proposta esquecida na outbox some sem ninguem notar e o canal vaza.
    await assert.rejects(
      () => transitionTask(root, "T-700", "em_revisao", { reason: "r", ator: "critico-b" }),
      (e) => e.code === "PROPOSTAS_PENDENTES",
    );
    await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "nenhuma", root });
    await transitionTask(root, "T-700", "em_revisao", { reason: "r", ator: "critico-b" });

    // Falhar exige rastro: ou morreu pelo proprio criterio (resultado legitimo), ou achou
    // algo que volta para a fila. Falha muda sem nenhum dos dois some da memoria do sistema.
    await assert.rejects(
      () => transitionTask(root, "T-700", "falhou", { reason: "nao deu certo", ator: "critico-b" }),
      (e) => e.code === "FALHA_SEM_RASTRO",
    );
    await transitionTask(root, "T-700", "falhou", {
      reason: "o efeito nao passou do nulo na escala pedida", ator: "critico-b", porCriterioDeMorte: true,
    });
    assert.equal(readTask(root, "T-700").state.status, "falhou");
    // O rastro fica no evento, nao so no console.
    const ev = readTask(root, "T-700").events.at(-1);
    assert.equal(ev.payload.por_criterio_de_morte, "sim");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("historia e fato, NEXT e politica: mudar a maquina nao pode invalidar tarefa concluida", () => {
  // Ao introduzir `em_conformidade`, 8 tarefas ja concluidas ficaram ilegiveis: registravam
  // `em_revisao -> concluida`, valido quando aconteceu e ausente do NEXT depois. Nenhuma
  // delas mudou — a regua mudou. A integridade da historia e a cadeia de hash; NEXT governa
  // o que pode acontecer AGORA.
  const t = readTask("research/tarefas", "T-008");
  assert.equal(t.state.status, "concluida");
  assert.deepEqual(t.state.transicoesHistoricas, [{ seq: 9, de: "em_revisao", para: "concluida" }]);
});

test("retrospectiva: 'encerrados' lista o que caiu E nomeia o que subiu (Z-043)", (t) => {
  // A secao existe porque, sem ela, nenhuma medida da retrospectiva podia CAIR visivelmente:
  // todas as outras contam problema. Um loop de melhoria que nao consegue exibir melhoria
  // nao fecha nem quando funciona.
  const { medirEncerrados } = require("../ferramentas/retrospectiva.js");
  const dir = path.join(temporaryRoot(t), "research", "projecoes");
  fs.mkdirSync(dir, { recursive: true });

  const medidas = (n) => ({
    bloqueios: new Array(n.bloqueios).fill({}),
    tarefas: { porEstado: { bloqueada: n.bloqueadas } },
    oportunidades: { abertas: n.abertas, por_classe: [{ classe: "regressao", n: n.regressao }] },
    labs: { sem_objeto: 0 },
    nao_aplicado: { itens: [] },
  });

  // Sem retrospectiva anterior com marcador: declara ausencia de base em vez de inventar
  // uma comparacao contra zero, que faria toda medida "piorar" na primeira rodada.
  const semBase = medirEncerrados(medidas({ bloqueios: 9, bloqueadas: 5, abertas: 257, regressao: 5 }), "2026-08-25", dir);
  assert.equal(semBase.anterior, null);
  assert.deepEqual(semBase.melhoraram, []);
  assert.deepEqual(semBase.pioraram, []);
  assert.equal(semBase.contadores.bloqueios, 9, "grava os contadores mesmo sem base, senao a proxima rodada tambem fica sem");

  // Com marcador anterior: bloqueios e abertas caem, regressao sobe.
  fs.writeFileSync(path.join(dir, "retrospectiva-2026-08-24.md"),
    "# x\n\n<!-- medidas bloqueios=13 tarefas_bloqueadas=5 op_abertas=271 def_regressao=3 -->\n", "utf8");
  const r = medirEncerrados(medidas({ bloqueios: 9, bloqueadas: 5, abertas: 257, regressao: 5 }), "2026-08-25", dir);

  assert.equal(r.anterior, "2026-08-24");
  assert.deepEqual(r.melhoraram.map((x) => x.chave), ["op_abertas", "bloqueios"], "ordena pela maior queda");
  assert.equal(r.melhoraram[1].antes, 13);
  assert.equal(r.melhoraram[1].agora, 9);
  assert.equal(r.melhoraram[1].queda, 4);
  // Z-043: era `assert.equal(r.pioraram, 1)` — um contador. Contar sem nomear foi como
  // `bloqueios-abertos` passou de 3 a 37 em 23 retrospectivas sem nenhuma acusar o crescimento.
  assert.equal(r.pioraram.length, 1, "regressao subiu de 3 para 5");
  assert.deepEqual(r.pioraram[0], { chave: "def_regressao", rotulo: "defeitos vivos da classe \`regressao\`", antes: 3, agora: 5, alta: 2 },
    "o que subiu vem nomeado, com as duas pontas, na mesma forma de 'melhoraram'");
  assert(!r.melhoraram.some((x) => x.chave === "def_regressao"), "nao entra na lista de melhorias");
  assert(!r.melhoraram.some((x) => x.chave === "tarefas_bloqueadas"), "medida que nao mudou nao e melhoria");

  // Marcador de hoje nao serve de base para hoje: comparar consigo mesmo daria zero em tudo
  // e chamaria isso de estabilidade.
  fs.writeFileSync(path.join(dir, "retrospectiva-2026-08-25.md"),
    "# x\n\n<!-- medidas bloqueios=9 -->\n", "utf8");
  const r2 = medirEncerrados(medidas({ bloqueios: 9, bloqueadas: 5, abertas: 257, regressao: 5 }), "2026-08-25", dir);
  assert.equal(r2.anterior, "2026-08-24", "a base tem de continuar sendo a anterior, nao a de hoje");
});

// Forma REAL devolvida por `medir()`, conferida campo a campo em 2026-09-02. A fixture anterior
// inventava `pulso.regra_do_vazio` e `falhas.itens` (que `medir` nunca produz) e dava
// `hipoteses_testadas` como numero quando e Array — o que tornava as duas guardas de pulso falsas
// por acidente e o `doesNotThrow` vacuo.
function medidasBase(over = {}) {
  return {
    data: "2026-09-02",
    pulso: {
      periodo: { inicio: "2026-09-01", fim: "2026-09-02" },
      hipoteses_testadas: ["T-001"], contestadas: [], terminais_por_classe: [],
      movimentos_epistemologicos: 0, movimentos_sem_data: 0,
      labs_ativos: { n: 1, total: 1, ids: [], n_qualquer_classe: 1, ids_qualquer_classe: [] },
      oportunidades_pesquisa: { abertas: 3, aceitas: 1, idade_mediana_dias: 1 },
      hipoteses_pulso_anterior: 1,
    },
    tarefas: { total: 0, porEstado: {} },
    falhas: { total: 0, por_criterio: 0, ma_formulacao: 0, nao_absorvidas_pelo_lab: [] },
    vazao: { espera_por_estado: [], gargalo: null, paradas: [], parada_mais_antiga: null, anterior: null,
      terminais: { total: 0, por_desfecho: {}, mediana_horas: null, mediana_eventos: null, concluidas: { total: 0, mediana_horas: null }, por_classe: {} } },
    bloqueios: [], labs: { total: 1, abertos: 1, sem_objeto: 0 },
    oportunidades: { total: 0, abertas: 0, para_lab: 0, por_classe: [] },
    nao_aplicado: { total_marcadas: 0, itens: [] },
    encerrados: { anterior: null, contadores: {}, melhoraram: [], pioraram: [] },
    transicoes_historicas: [],
    ...over,
  };
}

test("Z-044: todo achado que a ferramenta EMITE declara papel_alvo que existe como papel", () => {
  // Z-043 tentou garantir isto com `matchAll` sobre o texto-fonte de retrospectiva.js. Era um
  // linter fragil vestido de teste: medido, 5 de 6 variacoes de achado SEM `papel_alvo` passavam
  // (campos em outra ordem, quebrados em duas linhas, chave com digito, dois espacos, aspas
  // simples), e um achado CORRETO com os campos fora da ordem canonica reprovava. Este exercita
  // comportamento: roda `achados()` e olha o objeto devolvido.
  const { achados: achadosRetro } = require("../ferramentas/retrospectiva.js");
  const papeis = path.join(PROJECT_ROOT, "research", "governanca", "papeis");
  const validos = new Set(fs.readdirSync(papeis).filter((n) => n.endsWith(".md") && !n.endsWith(".log.md")).map((n) => n.slice(0, -3)));

  // Varias medidas, cada uma desenhada para acender achados diferentes; a uniao cobre o que a
  // ferramenta consegue produzir sem um repositorio inteiro de fixture.
  const cenarios = [
    medidasBase(),
    medidasBase({ falhas: { total: 5, por_criterio: 0, ma_formulacao: 4, nao_absorvidas_pelo_lab: [{ id: "T-1", lab: "L" }] } }),
    medidasBase({ bloqueios: [{ alvo: "C-1" }, { alvo: "C-2" }, { alvo: "C-3" }, { alvo: "C-4" }], labs: { total: 20, abertos: 20, sem_objeto: 9 } }),
    medidasBase({ oportunidades: { total: 9, abertas: 9, para_lab: 4, por_classe: [] } }),
    medidasBase({ pulso: { ...medidasBase().pulso, hipoteses_testadas: [], hipoteses_pulso_anterior: 0, oportunidades_pesquisa: { abertas: 0, aceitas: 0, idade_mediana_dias: null } } }),
    medidasBase({ encerrados: { anterior: "2026-09-01", contadores: {}, melhoraram: [],
      pioraram: [{ chave: "bloqueios", rotulo: "pareceres bloqueantes abertos", antes: 30, agora: 37, alta: 7 },
                 { chave: "tarefas_bloqueadas", rotulo: "tarefas em bloqueada", antes: 14, agora: 16, alta: 2 }] } }),
    medidasBase({ vazao: { ...medidasBase().vazao,
      paradas: [{ id: "T-1", estado: "criada", horas: 200 }, { id: "T-2", estado: "criada", horas: 200 }, { id: "T-3", estado: "criada", horas: 200 }],
      parada_mais_antiga: { id: "T-1", estado: "criada", horas: 200 } } }),
  ];

  const vistos = new Map();
  for (const m of cenarios) for (const a of achadosRetro(m)) if (!vistos.has(a.chave)) vistos.set(a.chave, a);
  assert(vistos.size >= 7, `os cenarios acenderam so ${vistos.size} achados distintos: ${[...vistos.keys()].join(", ")}`);

  for (const [chave, a] of vistos) {
    assert(typeof a.papel_alvo === "string" && a.papel_alvo, `achado '${chave}' nao declara papel_alvo`);
    assert(validos.has(a.papel_alvo), `achado '${chave}' aponta para '${a.papel_alvo}', que nao e papel em research/governanca/papeis/`);
    assert(!a.papel_alvo.includes("/") && !a.papel_alvo.includes("\\\\"), `papel '${a.papel_alvo}' e caminho, e createOpportunity recusa`);
  }

  // LIMITE DECLARADO: achado que nenhum cenario acende nao e conferido aqui. O piso de 7 existe
  // para que o teste falhe se alguem quebrar a producao de achados, nao para provar cobertura
  // total — cobertura total exigiria fixture de repositorio inteiro.
});

test("Z-043: emitir passa papel_alvo e classe, os dois campos que createOpportunity exige", () => {
  // Este teste existe por um defeito de 20 dias: `createOpportunity` exige `classe` para tipo
  // 'defeito' desde 2026-08-13, `emitir` nunca passava o campo, e o laco nao tem try/catch —
  // entao o primeiro achado de defeito derrubava a emissao inteira. As duas unicas OPs nascidas
  // de retrospectiva sao de 2026-08-12, o dia anterior. Nada exercitava os argumentos.
  //
  // A injecao de dependencia e o que torna isto testavel: `createOpportunity` escreve na fila
  // REAL qualquer que seja a raiz, e um teste que a chamasse de verdade criaria oportunidade e
  // queimaria um ID.
  const { emitir, achados: achadosRetro } = require("../ferramentas/retrospectiva.js");
  const { CLASSES_DEFEITO } = require("../ferramentas/oportunidades.js");
  const chamadas = [];
  const deps = { criar: (arg) => { chamadas.push(arg); return { id: `OP-9${chamadas.length}0` }; }, listar: () => [] };

  const achado = { chave: "z043-fixture", tipo: "defeito", severidade: "alta", papel_alvo: "revisor-critico", dono: "quem fecha o parecer", texto: "Fixture de Z-043. Segunda frase." };
  const r = emitir([achado], "2026-09-02", deps);

  assert.equal(r.criadas.length, 1, `esperava uma criada: ${JSON.stringify(r)}`);
  assert.equal(chamadas.length, 1);
  assert.equal(chamadas[0].papelAlvo, "revisor-critico", "sem isto a oportunidade nasce sem rota e o despertar nao a serve a ninguem");
  assert.equal(chamadas[0].classe, "nao-classificada", "sem isto createOpportunity lanca e a emissao inteira morre");
  assert(CLASSES_DEFEITO.has(chamadas[0].classe), "a classe passada tem de existir no enum real de oportunidades.js");
  assert.match(chamadas[0].secoes.porque, /Roteada para `revisor-critico`/, "o corpo diz para quem foi, nao so o campo");

  // Tipo 'registro' nao exige classe, e nao deve receber uma inventada.
  chamadas.length = 0;
  emitir([{ ...achado, chave: "z043-registro", tipo: "registro", papel_alvo: "curador" }], "2026-09-02", deps);
  assert.equal(chamadas[0].classe, undefined, "registro nao tem classe_defeito");
  assert.equal(chamadas[0].papelAlvo, "curador");

  // E todo achado real da ferramenta atravessa esta porta: nenhum pode faltar papel_alvo.
  assert(achadosRetro.length >= 0);
});

test("Z-044: a oportunidade emitida sobrevive a triagem do planejador", () => {
  // O segundo muro. Z-043 consertou `classe` e a OP passou a NASCER; mas `emitir` nao passava
  // `secoes.morte`, e `planejar.triar` recusa oportunidade sem criterio de morte em TODO tipo.
  // Medido antes do conserto: as duas OPs emitidas nasciam e as duas eram recusadas na entrada.
  // A emissao criava documento e nao criava trabalho.
  const { emitir } = require("../ferramentas/retrospectiva.js");
  const { triar } = require("../ferramentas/planejar.js");
  const capturadas = [];
  const deps = { criar: (arg) => { capturadas.push(arg); return { id: `OP-9${capturadas.length}0` }; }, listar: () => [] };

  emitir([
    { chave: "z044-defeito", tipo: "defeito", severidade: "media", papel_alvo: "planejador", dono: "planejador", texto: "Tres frentes subiram. Segunda frase." },
    { chave: "z044-registro", tipo: "registro", severidade: "media", papel_alvo: "diretor", dono: "diretor", texto: "Nove labs sem objeto. Segunda frase." },
  ], "2026-09-02", deps);

  assert.equal(capturadas.length, 2);
  for (const c of capturadas) {
    assert(c.secoes.morte && c.secoes.morte.length > 30, `emitir tem de passar criterio de morte: ${JSON.stringify(c.secoes.morte)}`);
    const op = { id: "OP-900", tipo: c.tipo, estado: "aberta", titulo: c.titulo, oportunidade: c.secoes.oportunidade, morte: c.secoes.morte };
    assert.deepEqual(triar(op, []), [], `a OP emitida (${c.tipo}) foi recusada na triagem`);
  }
});

test("Z-044: 'passivo-crescendo' conta FRENTES, e ruido colinear nao dispara", () => {
  // `op_abertas` e a soma que ja inclui as classes de defeito: criar UMA oportunidade de defeito
  // sobe as duas. Contando medidas, os tres pares reais de projecao disparariam; contando
  // frentes, so o unico em que o passivo cresceu de verdade.
  const { achados: achadosRetro, LIMIARES } = require("../ferramentas/retrospectiva.js");
  const com = (pioraram) => achadosRetro(medidasBase({ encerrados: { anterior: "2026-09-01", contadores: {}, melhoraram: [], pioraram } }))
    .find((a) => a.chave === "passivo-crescendo");

  assert.equal(LIMIARES.frentesQuePioraram, 2);
  assert.equal(com([]), undefined, "sem medida subindo, nao ha achado");

  // Par real 08-31 -> 08-31-2: duas medidas, uma frente. E o menor evento possivel do sistema.
  assert.equal(com([
    { chave: "op_abertas", rotulo: "oportunidades abertas", antes: 213, agora: 214, alta: 1 },
    { chave: "def_nao-classificada", rotulo: "defeitos vivos da classe nao-classificada", antes: 10, agora: 11, alta: 1 },
  ]), undefined, "uma OP de defeito criada sobe as duas medidas e nao e passivo em duas frentes");

  // Par real 08-31-2 -> 08-31-3: tres medidas, ainda uma frente (duas classes de defeito).
  assert.equal(com([
    { chave: "op_abertas", rotulo: "oportunidades abertas", antes: 214, agora: 217, alta: 3 },
    { chave: "def_divergencia-nao-comparada", rotulo: "classe a", antes: 81, agora: 82, alta: 1 },
    { chave: "def_residuo-de-conserto", rotulo: "classe b", antes: 14, agora: 15, alta: 1 },
  ]), undefined, "classes de defeito contam como uma frente so");

  // Par real 08-31-3 -> 09-01: tres frentes distintas. Este e o passivo crescendo.
  const achado = com([
    { chave: "bloqueios", rotulo: "pareceres bloqueantes abertos", antes: 29, agora: 37, alta: 8 },
    { chave: "tarefas_bloqueadas", rotulo: "tarefas em bloqueada", antes: 13, agora: 15, alta: 2 },
    { chave: "labs_sem_objeto", rotulo: "labs sem objeto declarado", antes: 0, agora: 2, alta: 2 },
  ]);
  assert(achado, "tres frentes distintas e passivo, nao azar");
  assert.equal(achado.papel_alvo, "planejador");
  assert.match(achado.texto, /3 frente\(s\)/);
  assert.match(achado.texto, /pareceres bloqueantes abertos 29->37/);

  // A guarda: sem 'encerrados' os outros achados continuam funcionando — agora com a forma REAL,
  // que e o que faltava para esta asercao valer alguma coisa.
  const semEncerrados = medidasBase();
  delete semEncerrados.encerrados;
  assert.doesNotThrow(() => achadosRetro(semEncerrados));
});

test("retrospectiva: 'nao aplicado' acha achado antigo cuja tarefa ja morreu", (t) => {
  // A secao existe porque `melhoria-continua.md` §4 a exige e a ferramenta nao a escrevia —
  // e ela e justamente a que o protocolo chama de "o sintoma mais grave: o loop de melhoria
  // nao fecha". O caso que importa nao e "oportunidade aberta": e oportunidade `em_tarefa`
  // cuja tarefa JA e terminal. Ali ninguem e dono, nada esta parado por falta de vaga, e
  // nenhuma outra medicao do repositorio aponta para isso.
  const { medirNaoAplicado } = require("../ferramentas/retrospectiva.js");
  const root = temporaryRoot(t);
  const criar = (id, corpo) => {
    fs.mkdirSync(path.join(root, id), { recursive: true });
    fs.writeFileSync(path.join(root, id, "tarefa.md"), corpo, "utf8");
  };
  criar("T-100", "# T-100\n\nOportunidade de origem: OP-001.\n");
  criar("T-200", "# T-200\n\nOportunidade de origem: OP-002.\n");
  const tarefas = [{ id: "T-100", status: "falhou" }, { id: "T-200", status: "executando" }];
  const agora = Date.parse("2026-08-25T00:00:00Z");
  const ops = [
    { id: "OP-001", estado: "em_tarefa", origem: "retrospectiva:bloqueios-abertos (2026-08-12)" },
    { id: "OP-002", estado: "em_tarefa", origem: "retrospectiva:labs-sem-objeto (2026-08-20)" },
    { id: "OP-003", estado: "aberta", origem: "retrospectiva:fila-parada (2026-08-24)" },
    { id: "OP-004", estado: "encerrada", origem: "retrospectiva:ja-resolvida (2026-08-12)" },
    { id: "OP-005", estado: "aberta", origem: "T-034 proposta do executor" },
  ];

  const r = medirNaoAplicado(ops, root, tarefas, agora);

  assert.equal(r.total_marcadas, 4, "conta as 4 com marca de retrospectiva, e nao a do executor");
  assert.deepEqual(r.itens.map((i) => i.id), ["OP-001", "OP-002", "OP-003"], "encerrada sai; ordem e da mais velha para a mais nova");
  assert.equal(r.itens[0].idade_dias, 13);
  assert.equal(r.itens[0].chave, "bloqueios-abertos", "a chave vem da marca, nao do titulo");
  assert.match(r.itens[0].situacao, /T-100 ja e `falhou`/, "tarefa terminal com oportunidade aberta e o caso pior e tem de aparecer nomeado");
  assert.match(r.itens[1].situacao, /T-200 viva/, "tarefa viva nao e o mesmo defeito e nao pode ser reportada como tal");
  assert.match(r.itens[2].situacao, /triagem/, "aberta sem tarefa espera o planejador");

  // Nada marcado parado devolve lista vazia — e quem renderiza tem de dizer que isso NAO e
  // atestado de que tudo foi aplicado, so de que nada MARCADO ficou.
  const limpo = medirNaoAplicado([ops[3], ops[4]], root, tarefas, agora);
  assert.deepEqual(limpo.itens, []);
  assert.equal(limpo.total_marcadas, 1);
});

test("retrospectiva separa morte pelo criterio de ma formulacao", () => {
  // A distincao que o resto da arquitetura tornou registravel: morrer pelo proprio criterio
  // e RESULTADO; nao chegar a testar e defeito de quem formulou.
  const semCriterio = achadosRetro({
    falhas: { total: 4, por_criterio: 0, ma_formulacao: 4, nao_absorvidas_pelo_lab: [] },
    bloqueios: [], labs: { total: 1, sem_objeto: 0 }, oportunidades: { para_lab: 0 },
  });
  assert(semCriterio.some((x) => /criterio de morte esta decorativo/.test(x.texto)));
  assert(semCriterio.some((x) => /defeito de formulacao/.test(x.texto)));

  // Falhas todas pelo criterio: nenhum achado. Rota que nao existia nao e defeito de ninguem.
  const saudavel = achadosRetro({
    falhas: { total: 4, por_criterio: 4, ma_formulacao: 0, nao_absorvidas_pelo_lab: [] },
    bloqueios: [], labs: { total: 1, sem_objeto: 0 }, oportunidades: { para_lab: 0 },
  });
  assert.deepEqual(saudavel, []);
});

test("pulso: a regra do vazio exige dois zeros MEDIDOS, e funil seco e achado proprio", () => {
  // Zero nao-medido nao e zero: pulso anterior sem marca (null) nao arma a regra, senao a
  // primeira rodada apos criar o protocolo ja inverteria a fila sem dois zeros reais.
  const base = {
    falhas: { total: 0, por_criterio: 0, ma_formulacao: 0, nao_absorvidas_pelo_lab: [] },
    bloqueios: [], labs: { total: 1, sem_objeto: 0 }, oportunidades: { para_lab: 0 },
  };
  const pulso = (prev, abertas) => ({
    periodo: { inicio: "2026-08-14", fim: "2026-08-15" },
    hipoteses_testadas: [], contestadas: [], terminais_por_classe: [],
    movimentos_epistemologicos: 0, movimentos_sem_data: 0,
    labs_ativos: { n: 0, total: 1, ids: [] },
    oportunidades_pesquisa: { abertas, aceitas: 0, idade_mediana_dias: null },
    hipoteses_pulso_anterior: prev,
  });
  const chaves = (m) => achadosRetro(m).map((x) => x.chave);
  assert(chaves({ ...base, pulso: pulso(0, 1) }).includes("regra-do-vazio"));
  assert(!chaves({ ...base, pulso: pulso(null, 1) }).includes("regra-do-vazio"));
  assert(!chaves({ ...base, pulso: pulso(1, 1) }).includes("regra-do-vazio"));
  assert(chaves({ ...base, pulso: pulso(null, 0) }).includes("funil-de-pesquisa-seco"));
  assert(!chaves({ ...base, pulso: pulso(null, 1) }).includes("funil-de-pesquisa-seco"));
});

test("OP-453: esgotamento sobe ao diretor sem esconder a fila de quem ainda e elegivel", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-muro-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-800", title: "Tarefa impossivel como escrita", role: "agente-cientifico", objective: "o", instructions: "i" });
    await transitionTask(root, "T-800", "contexto_pendente", { reason: "f" });
    await transitionTask(root, "T-800", "montando_contexto", { reason: "f", ator: "agente-1" });
    // Segunda candidata na MESMA faixa (`montando_contexto`), so para o teste ficar isolado
    // do repositorio real: sem ela, a rodada em que T-800 e recusada cairia nos degraus
    // finais de `selecionar()` (labs orfaos, oportunidades para lab, planejamento), que leem
    // `research/labs` e `research/oportunidades` REAIS — nao a `root` do fixture — e
    // tornariam o teste dependente do estado vivo do repositorio no dia em que rodar.
    await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-801", title: "Tarefa nova, servivel depois do muro", role: "agente-cientifico", objective: "o", instructions: "i" });
    await transitionTask(root, "T-801", "contexto_pendente", { reason: "f" });

    // `montando_contexto` nao transiciona nada: e "retomar montagem". Foi essa ordem que
    // T-001 devolveu a tres atores seguidos, cada um confirmando o muro do anterior.
    //
    // Desde 2026-08-26 a faixa PERTENCE a quem entrou nela (`montando_contexto` passou a
    // exigir ator), entao o muro nao se forma mais por dois atores recebendo a mesma ordem:
    // so o dono a recebe. Quem forma o muro agora sao os BARRADOS, e por isso a recusa de
    // concorrencia passou a gravar tentativa — sem isso a tarefa nao chegava a ninguem,
    // nunca, e T-078 ficou orfa exatamente assim.
    let r = await despertar({ root, ator: "agente-1", reservar: true });
    assert.equal(r.ordem.tarefa, "T-800");
    assert.equal(r.ordem.papel, "agente-cientifico");
    r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.tarefa, "T-801", "barrado em T-800, o ator recebe a proxima servivel");
    assert.ok(r.recusadas.some((x) => x.id === "T-800" && /montagem em curso por agente-1/.test(x.motivo)));

    // OP-099 (medido em 2026-08-15, T-038): o terceiro NAO recebe mais `T-800 / diretor` —
    // esse ramo fazia `return` e ESCONDIA a fila inteira atras de uma ordem que, no caso
    // real, nenhum ator conseguia executar (prescrevia uma aresta que nao existia). Agora o
    // muro recusa e a selecao segue para a proxima candidata servivel (`T-801`), e o achado
    // fica nomeado em `recusadas` — nao desaparece, so deixa de travar a rodada.
    r = await despertar({ root, ator: "agente-3" });
    assert.equal(r.ordem.tarefa, "T-801");
    assert.equal(r.ordem.papel, "agente-cientifico");
    assert.ok(
      r.recusadas.some((x) => x.id === "T-800"),
      "o muro em T-800 continua nomeado em recusadas, so nao vira mais a ordem servida",
    );

    // Dois barrados distintos: para ELES T-800 passa a constar como esgotada. A prova sobe
    // ao diretor mesmo com T-801 servivel; adiar ate a fila esvaziar tornava a escalada
    // inalcançavel no regime normal de trabalho.
    r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.tarefa, "T-800");
    assert.equal(r.ordem.papel, "diretor");
    assert.ok(r.recusadas.some((x) => x.id === "T-800" && /sem ator elegivel \(esgotamento\)/.test(x.motivo)));

    // Mas o DONO da montagem continua recebendo a propria montagem. O esgotamento e por
    // ator: enquanto a leitura era global, dois julgadores apenas acordando anunciavam "sem
    // ator elegivel" ao ator que era, ele proprio, o elegivel.
    r = await despertar({ root, ator: "agente-1" });
    assert.equal(r.ordem.tarefa, "T-800");
    assert.equal(r.ordem.papel, "agente-cientifico");

    // Bloquear sem achado e recusado: a medicao morreria dentro da pasta.
    await assert.rejects(
      () => transitionTask(root, "T-800", "bloqueada", { reason: "corpus acima do teto", ator: "agente-3" }),
      (e) => e.code === "BLOQUEIO_SEM_ACHADO",
    );
    await transitionTask(root, "T-800", "bloqueada", { reason: "corpus 1,34 MB contra teto de 1 MB", ator: "agente-3", oportunidade: "OP-042" });
    // T-801 tambem sai da fila de trabalho aqui — nao pelo achado, so para o passo seguinte
    // (o degrau final de `selecionar()` que le `bloqueada` via `listTasks(root)`, isolado do
    // fixture) ficar deterministico: enquanto T-801 seguisse servivel, ela continuaria sendo
    // entregue ANTES de a selecao alcancar aquele degrau.
    await transitionTask(root, "T-801", "montando_contexto", { reason: "so para chegar a uma faixa bloqueavel", ator: "agente-3" });
    await transitionTask(root, "T-801", "bloqueada", { reason: "mesmo motivo de teste, so para liberar a asserção seguinte", ator: "agente-3", oportunidade: "OP-042" });

    // Bloqueada sai da fila de execucao e vira trabalho de quem destrava. `listTasks` ordena
    // por nome de diretorio, e "T-800" < "T-801": e a primeira bloqueada que volta.
    r = await despertar({ root, ator: "agente-1" });
    assert.equal(r.ordem.tarefa, "T-800");
    assert.equal(r.ordem.papel, "diretor");
    assert.equal(r.ordem.estado_atual, "bloqueada");

    // Saidas do bloqueio: reescopar ou decompor. Nao ha volta direta a montagem.
    await assert.rejects(
      () => transitionTask(root, "T-800", "montando_contexto", { reason: "voltar direto", ator: "agente-1" }),
      (e) => e.code === "INVALID_TRANSITION",
    );
    await transitionTask(root, "T-800", "contexto_pendente", { reason: "reescopada em lotes", ator: "agente-1" });
    assert.equal(readTask(root, "T-800").state.status, "contexto_pendente");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});


test("OP-452: reescopo restaura contrato bloqueado e ancora a fonte", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const fonteRel = "T-451/outbox/propostas.md", fonte = path.join(root, fonteRel);
  fs.mkdirSync(path.dirname(fonte), { recursive: true });
  fs.writeFileSync(fonte, "proposta congelada integral\n");
  fs.mkdirSync(path.join(raiz, "research", "oportunidades"), { recursive: true });
  fs.writeFileSync(path.join(raiz, "research", "oportunidades", "OP-452-causa.md"), "---\nid: OP-452\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  await createTask(root, { id: "T-452", title: "Contrato cortado", role: "agente-cientifico", objective: "objetivo cortado", instructions: "instrucao preservada", morte: "morte cortada", classe: "pesquisa" });
  await transitionTask(root, "T-452", "contexto_pendente", { ator: "diretor-a", reason: "preparar" });
  await transitionTask(root, "T-452", "montando_contexto", { ator: "executor-b", reason: "montar" });
  await transitionTask(root, "T-452", "bloqueada", { ator: "executor-b", reason: "contrato truncado", oportunidade: "OP-452" });

  await assert.rejects(
    () => reescoparTask(root, "T-452", { ator: "diretor-a", reason: "restaurar", fonte: fonteRel, fonteSha256: "0".repeat(64), objective: "objetivo integral", morte: "morte integral", classe: "plataforma" }),
    (e) => e.code === "REESCOPO_FONTE_DIVERGENTE",
  );
  const r = await reescoparTask(root, "T-452", { ator: "diretor-a", reason: "restaurar da proposta congelada", fonte: fonteRel, fonteSha256: sha256(fs.readFileSync(fonte)), objective: "objetivo integral", morte: "morte integral", classe: "plataforma" });
  assert.equal(r.event.type, "tarefa.reescopo");
  assert.equal(r.state.status, "bloqueada", "reescopo nao inventa transicao operacional");
  assert.equal(r.event.payload.fonte_sha256, sha256(fs.readFileSync(fonte)));
  const lida = readTask(root, "T-452");
  assert.equal(lida.events.at(-1).payload.estado_operacional, "bloqueada", "evento sobrevive ao round-trip");
  assert.match(fs.readFileSync(path.join(root, "T-452", "tarefa.md"), "utf8"), /^classe: plataforma$/m);
  assert.match(fs.readFileSync(path.join(root, "T-452", "tarefa.md"), "utf8"), /## Objetivo\r?\n\r?\nobjetivo integral/);
  assert.match(fs.readFileSync(path.join(root, "T-452", "tarefa.md"), "utf8"), /^criterio_de_morte: morte integral$/m);
});

// Z-097: reescopo que troca o criterio de morte nao pode deixar a versao antiga no corpo `## Instrucoes`.
test("Z-097: reescopo troca o CRITERIO DE MORTE embutido no corpo, e anota quando nao ha coincidencia exata", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const fonteRel = "T-460/outbox/propostas.md", fonte = path.join(root, fonteRel);
  fs.mkdirSync(path.dirname(fonte), { recursive: true });
  fs.writeFileSync(fonte, "proposta\n");
  fs.mkdirSync(path.join(raiz, "research", "oportunidades"), { recursive: true });
  fs.writeFileSync(path.join(raiz, "research", "oportunidades", "OP-461-causa.md"), "---\nid: OP-461\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  const sha = sha256(fs.readFileSync(fonte));
  const reescopar = (id, morte) => reescoparTask(root, id, { ator: "diretor-a", reason: "trocar criterio", fonte: fonteRel, fonteSha256: sha, morte });
  const preparar = async (id, instructions) => {
    await createTask(root, { id, title: "Contrato", role: "agente-cientifico", objective: "obj", instructions, morte: "!= 257 -> defeito", classe: "pesquisa" });
    await transitionTask(root, id, "contexto_pendente", { ator: "diretor-a", reason: "preparar" });
    await transitionTask(root, id, "montando_contexto", { ator: "executor-b", reason: "montar" });
    await transitionTask(root, id, "bloqueada", { ator: "executor-b", reason: "contrato", oportunidade: "OP-461" });
  };
  await preparar("T-461", "Proposta X. CRITERIO DE MORTE: != 257 -> defeito NAO promover claim.");
  await reescopar("T-461", "< 257 -> defeito; > 257 -> compativel");
  const md = fs.readFileSync(path.join(root, "T-461", "tarefa.md"), "utf8");
  assert.match(md, /CRITERIO DE MORTE: < 257 -> defeito; > 257 -> compativel NAO promover claim\./);
  assert.doesNotMatch(md, /!= 257/);
  assert.match(md, /^criterio_de_morte: < 257 -> defeito; > 257 -> compativel$/m);
  assert.doesNotThrow(() => readTask(root, "T-461"), "projecao continua coerente com os eventos");

  // Corpo editado a mao: sem coincidencia exata, anexa nota em vez de adivinhar fronteira.
  await preparar("T-462", "CRITERIO DE MORTE: redacao parafraseada.");
  await reescopar("T-462", "novo criterio");
  const md2 = fs.readFileSync(path.join(root, "T-462", "tarefa.md"), "utf8");
  assert.match(md2, /Nota do reescopo \(evento 000005\)/);
  // Corpo sem o marcador: intacto.
  await preparar("T-463", "Sem criterio embutido.");
  await reescopar("T-463", "outro criterio");
  assert.doesNotMatch(fs.readFileSync(path.join(root, "T-463", "tarefa.md"), "utf8"), /Nota do reescopo|CRITERIO DE MORTE/);
});

// A guarda de criterio de morte tem uma saida, e ela precisa ser NOMEADA. Isento em silencio
// e o defeito que a guarda existe para impedir; isento com motivo e auditavel.
test("isencao de criterio de morte exige motivo e fica registrada no evento de criacao", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");

  await assert.rejects(
    () => createTask(root, { id: "T-500", title: "Sem nada", role: "agente-cientifico", objective: "o", instructions: "i" }),
    (e) => e.code === "SEM_CRITERIO_DE_MORTE",
  );
  await assert.rejects(
    () => createTask(root, { id: "T-501", title: "Isencao vazia", role: "agente-cientifico", objective: "o", instructions: "i", isencaoMorte: "porque sim" }),
    (e) => e.code === "SEM_CRITERIO_DE_MORTE",
    "isencao curta demais nao diz POR QUE, e passar seria pior que nao ter guarda",
  );

  const r = await createTask(root, {
    id: "T-502", title: "Mover arquivo", role: "agente-cientifico", objective: "o", instructions: "i",
    classe: "plataforma", isencaoMorte: "copia verbatim de arquivo: ou o digest confere ou nao, nao ha medicao que a faca falhar",
  });
  assert.equal(r.event.payload.isencao_criterio_de_morte.startsWith("copia verbatim"), true);
  assert.equal(r.event.payload.classe, "plataforma");
  assert.match(fs.readFileSync(path.join(root, "T-502", "tarefa.md"), "utf8"), /^isencao_criterio_de_morte: copia verbatim/m);

  // Round-trip da cadeia: campo novo no payload que nao esteja na allowlist do parser some e
  // o hash recalculado diverge. Ler de volta e o que prova que a allowlist foi atualizada.
  assert.equal(readTask(root, "T-502").events[0].payload.classe, "plataforma");
});

// Teto compartilhado fazia migracao matar pesquisa por ocupacao: em 12/ago as 10 tarefas
// vivas eram todas de linhagem e o planejador ficou sem vaga com a fila cheia.
test("cota de migracao: lote de linhagem acima da cota nao ocupa vaga de planejamento", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  for (let i = 0; i < 9; i += 1) {
    await createTask(root, {
      id: `T-6${String(i).padStart(2, "0")}`, title: `Migrar a linhagem lote_${i}`, role: "agente-cientifico",
      objective: "o", instructions: "i", classe: "migracao",
      isencaoMorte: "migracao verbatim: o criterio e o digest da origem conferir, nao uma medicao que falseie hipotese",
    });
  }
  // `teto` EXPLICITO de proposito. Desde 2026-09-01 o padrao e `Infinity`, e sem
  // este numero as duas asercoes de vaga abaixo virariam `Infinity === Infinity`
  // — passariam sempre, medindo nada. A cota de migracao continua sendo o objeto
  // deste teste, e ela so e observavel contra um teto finito.
  const so = planejar({ root, ator: "planejador-teste", teto: 12 });
  assert.equal(so.vivas, 9);
  assert.equal(so.migracao_viva, 9);
  assert.equal(so.excedente_migracao, 9 - so.cota_migracao);
  assert.equal(so.vagas, so.teto - so.cota_migracao, "acima da cota, migracao deixa de esconder vaga do planejador");

  await createTask(root, { id: "T-700", title: "Medir o desvio", role: "agente-cientifico", objective: "o", instructions: "i", morte: "o desvio nao passa de 2 sigma" });
  const com = planejar({ root, ator: "planejador-teste", teto: 12 });
  assert.equal(com.migracao_viva, 9, "tarefa de pesquisa nao e contada como migracao");
  assert.equal(com.vagas, so.vagas - 1, "pesquisa, essa sim, ocupa vaga");
});


// A ordem que o diretor escolhe precisa sobreviver ate a hora de servir. Antes disto o
// despertar servia FIFO por atualizado_em e descartava a decisao.
test("prioridade ordena o atendimento, e o envelhecimento impede que a baixa passe fome", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  const comum = { role: "agente-cientifico", objective: "o", instructions: "i", morte: "a medicao nao aparece" };
  await createTask(root, { ...comum, id: "T-401", title: "Registro tardio", prioridade: 6 });
  await createTask(root, { ...comum, id: "T-402", title: "Defeito que bloqueia", prioridade: 1 });
  await createTask(root, { ...comum, id: "T-403", title: "Pesquisa comum", prioridade: 3 });

  // T-401 foi criada PRIMEIRO: sob FIFO puro ela seria servida antes das outras duas.
  const ordem = selecionar(root, "ator-1", {}).ordem;
  assert.equal(ordem.tarefa, "T-402", "prioridade 1 e servida antes de 3 e de 6, mesmo tendo chegado depois");

  const t401 = { id: "T-401", prioridade: 6, atualizado_em: "2026-08-01T00:00:00.000Z" };
  const t402 = { id: "T-402", prioridade: 1, atualizado_em: "2026-08-12T00:00:00.000Z" };
  const agora = Date.parse("2026-08-12T12:00:00.000Z");
  assert.equal(prioridadeEfetiva(t402, agora), 1, "tarefa recente mantem a prioridade declarada");
  assert.equal(prioridadeEfetiva(t401, agora), 0, "parada 11 dias, a prioridade 6 envelheceu ate 0 e passa na frente");

  // Legado sem o campo nao vai para nenhum extremo: nao ganha a fila por nao ter sido
  // classificado, nem some por isso.
  assert.equal(prioridadeEfetiva({ id: "T-000", atualizado_em: new Date(agora).toISOString() }, agora), 5);
});


// Vazao reconstruida da cadeia: o tempo em cada estado e a diferenca entre transicoes
// consecutivas, e o estado ATUAL de uma tarefa viva conta o tempo ainda aberto — senao a
// tarefa parada ha dias, que e a que importa, nao aparece na soma.
test("vazao mede espera por estado e o que esta preso agora, e sao medidas diferentes", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  const base = Date.parse("2026-08-10T00:00:00.000Z");
  const emH = (h) => new Date(base + h * 3_600_000).toISOString();

  await createTask(root, { id: "T-301", title: "Anda", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m", at: emH(0) });
  await transitionTask(root, "T-301", "contexto_pendente", { at: emH(5) });
  await createTask(root, { id: "T-302", title: "Presa", role: "agente-cientifico", objective: "o", instructions: "i", morte: "m", at: emH(0) });

  const agora = base + 30 * 3_600_000;
  const v = medirVazao(root, listTasks(root), agora);
  const porEstado = Object.fromEntries(v.espera_por_estado.map((e) => [e.estado, e]));

  // T-301: 5h fechadas em `criada` + 25h ainda abertas em `contexto_pendente`.
  // T-302: 30h abertas em `criada`. Total de `criada` = 35h.
  assert.equal(porEstado.criada.horas, 35);
  assert.equal(porEstado.contexto_pendente.horas, 25);
  assert.equal(v.gargalo.estado, "criada", "gargalo e o estado que mais acumula espera");

  // Preso agora e outra pergunta: T-301 esta parada ha 25h, T-302 ha 30h.
  assert.equal(v.parada_mais_antiga.id, "T-302");
  assert.equal(v.parada_mais_antiga.horas, 30);
  assert.equal(v.paradas.length, 2);
  assert.equal(v.terminais.total, 0, "nenhuma terminal: mediana de ciclo nao se inventa com fila viva");
  assert.deepEqual(v.terminais.por_desfecho, {});
  assert.equal(v.terminais.concluidas.total, 0);
  assert.deepEqual(v.terminais.por_classe, {});
});

// Z-040: a linha publicada dizia "concluidas: N, mediana Xh" contando TERMINAIS (concluida,
// falhou E cancelada) e agregando classes que diferem por ordem de grandeza. Foi essa linha que
// sustentou a comparacao de 70x da auditoria externa de 2026-09-01, que nao se reproduz.
test("Z-040: a vazao separa desfecho e classe, e 'concluidas' nao conta cancelada nem falhou", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  const base = Date.parse("2026-08-10T00:00:00.000Z");
  const emH = (h) => new Date(base + h * 3_600_000).toISOString();
  // O desfecho e a classe entram pelo array de tarefas, que e parametro de `medirVazao`; os
  // eventos no disco dao so o intervalo. Percorrer o rito inteiro ate `concluida` custaria
  // pareceres e nao exercitaria nada a mais do bucketing sob teste.
  const comIntervalo = async (id, totalH) => {
    await createTask(root, { id, title: `Terminal ${id}`, role: "agente-cientifico", objective: "o", instructions: "i", morte: "m", at: emH(0) });
    await transitionTask(root, id, "contexto_pendente", { at: emH(totalH) });
  };
  await comIntervalo("T-401", 10);
  await comIntervalo("T-402", 20);
  await comIntervalo("T-403", 100);
  await comIntervalo("T-404", 1);
  await comIntervalo("T-405", 1);
  const tarefas = [
    { id: "T-401", status: "concluida", classe: "plataforma" },
    { id: "T-402", status: "concluida", classe: "plataforma" },
    { id: "T-403", status: "concluida", classe: "pesquisa" },
    { id: "T-404", status: "cancelada", classe: "pesquisa" },
    { id: "T-405", status: "falhou", classe: "pesquisa" },
  ];
  const v = medirVazao(root, tarefas, base + 200 * 3_600_000);

  assert.equal(v.terminais.total, 5, "terminais conta os tres desfechos");
  assert.deepEqual(v.terminais.por_desfecho, { concluida: 3, cancelada: 1, falhou: 1 });
  assert.equal(v.terminais.concluidas.total, 3, "'concluidas' passa a contar so concluida");
  // 5 valores (1,1,10,20,100) -> 10; so concluidas (10,20,100) -> 20. A linha antiga publicava
  // a primeira com o rotulo da segunda.
  assert.equal(v.terminais.mediana_horas, 10);
  assert.equal(v.terminais.concluidas.mediana_horas, 20);
  // E a quebra por classe, que e a unica que responde "esta tarefa demorou muito?".
  assert.equal(v.terminais.por_classe.plataforma.mediana_horas_concluidas, 15);
  assert.equal(v.terminais.por_classe.pesquisa.mediana_horas_concluidas, 100);
  assert.equal(v.terminais.por_classe.pesquisa.total, 3);
  assert.equal(v.terminais.por_classe.pesquisa.concluidas, 1);
});


// OP-017: a ferramenta de linhagem escrevia direto na superficie canonica, e nenhum papel do
// fluxo tem autoridade para isso. A rota escolhida partiu o ato em dois — o executor prepara
// na outbox, o integrador reverifica e aplica.
test("integracao de linhagem recusa lote cuja proveniencia divergiu do legado", (t) => {
  const raiz = temporaryRoot(t);
  const outbox = path.join(raiz, "outbox");
  const legado = path.join(raiz, "origem.md");
  fs.writeFileSync(legado, "corpo original");

  // O pendente aponta destino canonico; o documento preparado declara origem e digest.
  const registros = [{ entidade: "TST-N-001", destinoCanonico: "research/linhagens/tst/TST-N-001.md", origemRel: "x", digest: "d", destRel: "y" }];
  escreverPendente(path.join(outbox, PENDENTE), registros, "2026-08-12", "TST");
  assert.equal(lerPendente(path.join(outbox, PENDENTE))[0].entidade, "TST-N-001");

  // Sem o documento na outbox, o pendente promete o que nao entrega.
  assert.throws(() => aplicar({ outbox, ator: "integrador-teste" }), /ausente da outbox/);

  // Ator e obrigatorio: aplicar e ato de integrador, e o registro diz quem foi.
  assert.throws(() => aplicar({ outbox }), /--ator obrigatorio/);

  // Destino fora de research/linhagens/ e recusado antes de qualquer escrita.
  escreverPendente(path.join(outbox, PENDENTE), [{ ...registros[0], destinoCanonico: "obsidian/brain/REGISTRY.md" }], "2026-08-12", "TST");
  assert.throws(() => aplicar({ outbox, ator: "integrador-teste" }), /destino fora de/);
});


// Selo de vizinhanca externa: eixo separado de status e de contested. O risco que ele carrega
// e ser lido como corroboracao, entao o teste fixa justamente o que ele NAO faz.
test("vizinhanca externa marca o claim sem tocar em status, e denuncia entidade inexistente", () => {
  const { buildGraph } = require("../ferramentas/projetar.js");
  const g = buildGraph({});
  const c108 = g.claims.find((c) => c.id === "C-108");

  assert.ok(c108.external_neighbours, "C-108 tem vizinhanca declarada em EXT-ZETA23");
  assert.equal(c108.external_neighbours[0].id, "EXT-ZETA23");
  assert.equal(c108.status, "confirmed", "vizinhanca NAO altera o estado do claim");
  assert.equal(c108.contested, undefined, "vizinhanca NAO e contestacao");

  // C-111 foi deliberadamente excluido: adjacencia tematica nao e vizinhanca.
  assert.equal(g.claims.find((c) => c.id === "C-111").external_neighbours, undefined);

  assert.equal(g.external_sources.length >= 1, true);
  assert.deepEqual(g.external_orphans, [], "nenhuma vizinhanca aponta para entidade inexistente");
});

// A flag `m` em section() fazia o cifrao casar fim de LINHA, e a quantificacao preguicosa
// parava ali: o bundle entregava instrucao truncada. Medido em T-033, 1760 de 5336 bytes.
//
// Invisivel em tarefa do planejador, cuja instrucao e uma linha so (`criar` faz `.join(" ")`).
// So aparece com manifesto estendido a mao, que foi o que a rodada 4 fez.
test("section do bundle nao trunca instrucao multilinha", () => {
  const fonte = fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", "montar-contexto.js"), "utf8");
  const trecho = fonte.match(/function section\(body, heading\)[\s\S]*?"([a-z]+)"\)\);/);
  assert.ok(trecho, "section() localizada no fonte");
  assert.equal(trecho[1].includes("m"), false, "flag m trunca a secao na primeira quebra de linha");

  const corpo = ["## Instrucoes", "", "primeira linha.", "segunda linha.", "terceira.", "", "## Arquivos", "", "x"].join("\n");
  const re = new RegExp("(?:^|\\n)## Instrucoes\\r?\\n\\r?\\n([\\s\\S]*?)(?:\\r?\\n## |$)", "i");
  const captura = corpo.match(re);
  assert.ok(captura, "a regex casa a secao");
  assert.match(captura[1], /terceira/, "a ultima linha da secao tem de sobreviver ao corte");
  assert.doesNotMatch(captura[1], /## Arquivos/, "e a secao seguinte nao pode vazar para dentro");
});

test("portas 4 e 5: em_conformidade exige parecer, e parecer bloqueante barra o degrau", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-portao-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-950", "Tarefa de teste do portao de julgamento", "agente-a");
    await transitionTask(root, "T-950", "em_revisao", { reason: "revisao aberta", ator: "agente-b" });

    // Porta 4 — sem parecer, `em_conformidade` e declaracao sem lastro. Era assim que T-033
    // andou tres degraus em 2,917 segundos: cada `--reservar` avancava um, e ninguem escrevia.
    await assert.rejects(
      () => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b" }),
      (e) => e.code === "PARECER_AUSENTE",
    );

    // Porta 5 — parecer bloqueante aberto barra o degrau mesmo existindo. Merito reprovado
    // nao e merito julgado a favor, e a saida para ele e `bloqueada`, nao `em_conformidade`.
    const vazio = escreverParecer(raiz, "T-950", { vazio: true });
    await assert.rejects(() => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b", dryRun: true }),
      (e) => e.code === "PARECER_AUSENTE");
    fs.unlinkSync(vazio);
    const bloqueante = escreverParecer(raiz, "T-950", { severidade: "bloqueante" });
    await assert.rejects(
      () => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b" }),
      (e) => e.code === "PARECER_BLOQUEANTE_ABERTO",
    );

    // Resolver o parecer abre o degrau. Levantar o bloqueio e fecha-lo, nao contorna-lo.
    fs.writeFileSync(bloqueante, fs.readFileSync(bloqueante, "utf8").replace("estado: aberta", "estado: resolvida"));
    // OP-583: existir e estar resolvido nao autentica uma entrega posterior.
    const parecerResolvido = fs.readFileSync(bloqueante, "utf8");
    for (const estado of ["resolvida", "aberta"]) {
      fs.writeFileSync(bloqueante, parecerResolvido.replace("estado: resolvida", "estado: " + estado)
        .replace(/^atualizado_em:.*$/m, "atualizado_em: 2000-01-01T00:00:00Z"));
      await assert.rejects(() => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b", dryRun: true }),
        (e) => e.code === "PARECER_DESATUALIZADO");
    }
    const parecerNovo = parecerResolvido.replace(/^atualizado_em:.*$/m, "atualizado_em: " + new Date().toISOString());
    fs.writeFileSync(bloqueante, parecerNovo.replace("estado: resolvida", "estado: retirada"));
    await assert.rejects(() => transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b", dryRun: true }),
      (e) => e.code === "PARECER_DESATUALIZADO");
    fs.writeFileSync(bloqueante, parecerNovo);
    await transitionTask(root, "T-950", "em_conformidade", { reason: "merito julgado", ator: "agente-b" });

    // E um parecer bloqueante que aparece DEPOIS ainda barra o terminal — foi exatamente a
    // ordem dos fatos em T-033, onde o parecer chegou 13 minutos apos `concluida`.
    escreverParecer(raiz, "T-950", { severidade: "bloqueante" });
    await assert.rejects(
      () => transitionTask(root, "T-950", "concluida", { reason: "atesto", ator: "agente-c" }),
      (e) => e.code === "PARECER_BLOQUEANTE_ABERTO",
    );
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("parecer de lote cobre as tarefas da faixa que nomeia", () => {
  const { alvoCobre } = require("../ferramentas/revisao-critica.js");
  // `REVISAO-T008-T015.md` tem alvo `T-008..T-015` e e o unico parecer de oito tarefas.
  for (const id of ["T-008", "T-010", "T-015"]) assert.ok(alvoCobre("T-008..T-015", id), id);
  for (const id of ["T-007", "T-016", "C-010"]) assert.ok(!alvoCobre("T-008..T-015", id), id);
  assert.ok(alvoCobre("C-043", "C-043"));
  assert.ok(!alvoCobre("C-043", "C-044"));
  // Faixa mal formada nao cobre nada, em vez de cobrir tudo.
  assert.ok(!alvoCobre("..", "T-001"));
  assert.ok(!alvoCobre("T-008..", "T-010"));
});

test("tres despertares seguidos nao levam a tarefa da entrega ao terminal", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-rodada-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-960", "Tarefa de teste da rodada simultanea", "agente-a");

    // A rodada de 14/ago, reproduzida: tres agendas, tres atores, um `--reservar` cada, e
    // nenhum trabalho entre eles. Assim T-033 foi de `resultado_entregue` a `concluida` em
    // 2,917 segundos — cada reserva avancava um degrau, e a separacao de atores, satisfeita,
    // nada dizia sobre o que fora feito.
    const estados = [];
    for (const ator of ["agente-b", "agente-c", "agente-d"]) {
      await despertar({ root, ator, reservar: true });
      estados.push(readTask(root, "T-960").state.status);
    }

    // A primeira reserva ainda avanca — `em_revisao` diz que a revisao COMECOU, e comecar e
    // exatamente o que reservar significa. As duas seguintes nao movem nada: sao os degraus
    // de veredito, e veredito exige artefato.
    assert.deepEqual(estados, ["em_revisao", "em_revisao", "em_revisao"]);
    assert.equal(readTask(root, "T-960").state.status, "em_revisao");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("transcricao de linhagem le as quatro formas que o legado usa para declarar estado", () => {
  const { transcrever } = require("../ferramentas/preparar-linhagem.js");

  // 1. Rotulo com dois-pontos na propria linha — a forma que sempre funcionou.
  assert.deepEqual(transcrever("Nível de Rigor: R2"), ["Nível de Rigor: R2"]);

  // 2. Cabecalho Markdown, valor na linha seguinte (OP-039). Antes disto o preparado
  // AFIRMAVA "o original declara: nada sobre status ou rigor" sobre original que declarava.
  assert.deepEqual(transcrever("## Status\n\nTeoria (R2 — Promissora)"), ["Status: Teoria (R2 — Promissora)"]);

  // 3. Declaracao no meio da linha, depois de barras — `C-019` no legado de Schoof.
  assert.deepEqual(
    transcrever("> **Claim C-019** | Data: 22/mai/2026 | Status: ✅ Validado"),
    ["Status: ✅ Validado"],
  );

  // 4. Veredito em negrito com prosa de continuacao na mesma linha: so o vao em negrito e a
  // declaracao. Levar a linha toda transcreveria meia frase cortada e o `**` junto.
  assert.deepEqual(
    transcrever("## Status\n\n**INCONCLUSIVO por orçamento computacional; R1.** Nenhuma afirmação sobre a"),
    ["Status: INCONCLUSIVO por orçamento computacional; R1."],
  );

  // O negrito que envolve o ROTULO e decoracao e sai; o que envolve o VALOR e conteudo e fica.
  assert.deepEqual(transcrever("**Nível:** R1 exploratório"), ["Nível: R1 exploratório"]);
  assert.deepEqual(transcrever("**Status**: Validado"), ["Status: Validado"]);
  assert.deepEqual(transcrever("Status: **VALIDADO**"), ["Status: **VALIDADO**"]);

  // Original que de fato nao declara nada continua nao declarando nada.
  assert.deepEqual(transcrever("# Titulo\n\nCorpo qualquer sem declaracao."), []);
});

test("allowlist da outbox separa o que pode ser escrito do que tem de ser entregue", async (t) => {
  const f = await fixture(t);
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(
    "outbox: [resultado.md, dados/metricas.md]",
    "outbox: [resultado.md]\noutbox_opcional: [propostas.md]",
  ));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const bundle = path.join(f.taskDir, "bundle");

  // A marca vive no MANIFESTO.md e nao no front matter: cada item de `outbox` passa por
  // `validRelative`, que recusa espaco e parenteses.
  const manifesto = fs.readFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "utf8");
  assert.match(manifesto, /^- resultado\.md$/m);
  assert.match(manifesto, /^- propostas\.md \(opcional\)$/m);

  // Pode escrever as duas; o que nao esta na lista segue negado.
  assert.equal(validateOutboxWrite(bundle, "resultado.md"), path.join(f.taskDir, "outbox", "resultado.md"));
  assert.equal(validateOutboxWrite(bundle, "propostas.md"), path.join(f.taskDir, "outbox", "propostas.md"));
  assert.throws(() => validateOutboxWrite(bundle, "extra.md"), /nao autorizada/);

  // Mas so `resultado.md` e cobrada na entrega. Exigir `propostas.md` pararia toda tarefa
  // cujo executor nao tem o que propor, e foi a colisao entre allowlist e papel que fez o
  // executor de T-033 registrar as tres propostas DENTRO do resultado, deixando `propor.js`
  // vazio e a porta PROPOSTAS_PENDENTES muda.
  const { lerAllowlist } = require("../ferramentas/montar-contexto.js");
  const lista = lerAllowlist(fs.readFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "utf8").split("---")[2] || manifesto);
  assert.deepEqual(lista.filter((a) => a.obrigatoria).map((a) => a.nome), ["resultado.md"]);
  assert.deepEqual(lista.filter((a) => !a.obrigatoria).map((a) => a.nome), ["propostas.md"]);
});

test("as saidas opcionais do bundle saem do documento do papel, e nao de uma lista no codigo", () => {
  const { saidasDoPapel } = require("../ferramentas/montar-contexto.js");
  // O elo norma-codigo: `agente-cientifico.md` manda propor em `outbox/propostas.md`. Se a
  // frase sair do papel, esta asercao cai — que e o ponto. Uma tabela paralela no codigo
  // divergiria do papel em silencio.
  assert.deepEqual(saidasDoPapel(PROJECT_ROOT, "research/governanca/papeis/agente-cientifico.md"), [
    "codigo/*.cpp", "codigo/*.js", "codigo/*.py", "codigo/*.sh", "propostas.md",
    "tabelas/*.csv", "tabelas/*.json", "tabelas/*.tsv", "tabelas/*.txt",
  ]);
  // Papel que nao autoriza saida extra nao ganha nenhuma.
  assert.deepEqual(saidasDoPapel(PROJECT_ROOT, "research/governanca/papeis/curador.md"), []);
  // Papel inexistente nao explode: a montagem segue com a allowlist minima.
  assert.deepEqual(saidasDoPapel(PROJECT_ROOT, "research/governanca/papeis/nao-existe.md"), []);
});

test("OP-249 OP-251 OP-344: allowlist aceita artefatos tipados e extensao concreta sem abrir subarvores", async (t) => {
  const f = await fixture(t);
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(
    "outbox: [resultado.md, dados/metricas.md]",
    "outbox: [resultado.md]\noutbox_opcional: [codigo/*.js, tabelas/*.txt, controles/resumo.dat]",
  ));
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const bundle = path.join(f.taskDir, "bundle");

  for (const relative of ["codigo/verifica.js", "codigo/curvatura.js", "tabelas/saida_1e6.txt", "controles/resumo.dat"]) {
    assert.equal(validateOutboxWrite(bundle, relative), path.join(f.taskDir, "outbox", ...relative.split("/")));
  }
  for (const relative of ["codigo/hack.exe", "codigo/sub/hack.js", "tabelas/segredo.md", "controles/outro.dat"]) {
    assert.throws(() => validateOutboxWrite(bundle, relative), /nao autorizada/);
  }
  assert.throws(() => validateOutboxWrite(bundle, "../escape.js"), /invalido/);
});

test("OP-174: bundle congela codigo e dados somente de outbox concluida", async (t) => {
  const f = await fixture(t);
  const parent = path.join(f.root, "research", "tarefas", "T-900");
  fs.mkdirSync(path.join(parent, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(parent, "tarefa.md"), "---\ntarefa_id: T-900\nestado_operacional: concluida\n---\n\n# Produtora\n");
  const script = path.join(parent, "outbox", "contagem.py");
  const data = path.join(parent, "outbox", "contagem.csv");
  fs.writeFileSync(script, "print(3)\n"); fs.writeFileSync(data, "n,total\n1,3\n");
  const rows = [
    `| artefato:T-900:contagem.py | research/tarefas/T-900/outbox/contagem.py | ${hashFile(script)} | codigo regeneravel |`,
    `| artefato:T-900:contagem.csv | research/tarefas/T-900/outbox/contagem.csv | ${hashFile(data)} | saida regeneravel |`,
  ].join("\n");
  fs.writeFileSync(f.manifest, fs.readFileSync(f.manifest, "utf8").replace(
    "| entity:migrated | fontes/migrado.md",
    `${rows}\n| entity:migrated | fontes/migrado.md`,
  ));
  const mounted = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.ok(mounted.sources.some((source) => source.path.endsWith("contagem.py")));
  assert.ok(mounted.sources.some((source) => source.path.endsWith("contagem.csv")));

  fs.writeFileSync(path.join(parent, "tarefa.md"), "---\ntarefa_id: T-900\nestado_operacional: executando\n---\n\n# Produtora\n");
  const { artefatoOutboxConcluida } = require("../ferramentas/montar-contexto.js");
  assert.equal(artefatoOutboxConcluida(f.root, "research/tarefas/T-900/outbox/contagem.py").producerState, "executando");
});

test("OP-336 OP-445 OP-448 OP-458: outbox mutavel exige estado declarado e aceita qualquer extensao", async (t) => {
  const preparar = async (actualState, declaredState) => {
    const f = await fixture(t);
    const parent = path.join(f.root, "research", "tarefas", "T-901");
    fs.mkdirSync(path.join(parent, "outbox"), { recursive: true });
    fs.writeFileSync(path.join(parent, "tarefa.md"), `---\ntarefa_id: T-901\nestado_operacional: ${actualState}\n---\n\n# Produtora\n`);
    const artifact = path.join(parent, "outbox", "resultado.md");
    fs.writeFileSync(artifact, "---\nid: RES-T-901\ntipo_documento: evidencia.resultado\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Resultado mutavel\n");
    let manifest = fs.readFileSync(f.manifest, "utf8")
      .replace("| entidade | caminho | sha256 | finalidade |", "| entidade | caminho | sha256 | finalidade | origem_estado |")
      .replace("|---|---|---|---|", "|---|---|---|---|---|")
      .replace(`| entity:legacy | fontes/legado.md | ${hashFile(f.legacy)} | precedente |`, `| entity:legacy | fontes/legado.md | ${hashFile(f.legacy)} | precedente | |`)
      .replace(`| entity:migrated | fontes/migrado.md | ${hashFile(f.migrated)} | protocolo |`, `| entity:migrated | fontes/migrado.md | ${hashFile(f.migrated)} | protocolo | |`);
    manifest = manifest.replace("| entity:migrated | fontes/migrado.md", `| RES-T-901 | research/tarefas/T-901/outbox/resultado.md | ${hashFile(artifact)} | fonte filha | ${declaredState || ""} |\n| entity:migrated | fontes/migrado.md`);
    fs.writeFileSync(f.manifest, manifest);
    return { f, artifact };
  };

  const missing = await preparar("executando", "");
  const denied = mountContext({ taskDir: missing.f.taskDir, projectRoot: missing.f.root, manifestPath: missing.f.manifest, ownershipPath: missing.f.ownership });
  assert.equal(denied.sources.some((source) => source.path.endsWith("resultado.md")), false);
  assert.ok(denied.unresolvedReferences.some((item) => /declare origem_estado=executando/.test(item.motivo)));

  const declared = await preparar("em_revisao", "em_revisao");
  const accepted = mountContext({ taskDir: declared.f.taskDir, projectRoot: declared.f.root, manifestPath: declared.f.manifest, ownershipPath: declared.f.ownership });
  assert.ok(accepted.sources.some((source) => source.path === "research/tarefas/T-901/outbox/resultado.md"));
  assert.match(fs.readFileSync(path.join(declared.f.taskDir, "bundle", "prova-contexto.md"), "utf8"), /em_revisao/);

  const stale = await preparar("bloqueada", "executando");
  const rejectedStale = mountContext({ taskDir: stale.f.taskDir, projectRoot: stale.f.root, manifestPath: stale.f.manifest, ownershipPath: stale.f.ownership });
  assert.equal(rejectedStale.sources.some((source) => source.path.endsWith("resultado.md")), false, "mudanca de estado depois do plan fecha a porta");
});

test("OP-370: executor recebe a pergunta de transferencia antes de entregar", async (t) => {
  const f = await fixture(t);
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const instrucoes = fs.readFileSync(path.join(f.taskDir, "bundle", "instrucoes.md"), "utf8");
  assert.match(instrucoes, /estrutura abstrata deste resultado se aplica a outra frente/i);
  assert.match(instrucoes, /frentes candidatas/i);
  assert.match(instrucoes, /risco de falsa analogia/i);
  assert.match(fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "agente-cientifico.md"), "utf8"), /Responda `sim` ou `não`/);
});

test("a ordem entrega oportunidades por papel, tarefa exata ou mencao de artefato", () => {
  const { oportunidadesDaOrdem } = require("../ferramentas/despertar.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-rota-"));
  try {
    const ops = path.join(raiz, "research", "oportunidades");
    const papeis = path.join(raiz, "research", "governanca", "papeis");
    const tarefa = path.join(raiz, "research", "tarefas", "T-082");
    fs.mkdirSync(ops, { recursive: true });
    fs.mkdirSync(papeis, { recursive: true });
    fs.mkdirSync(tarefa, { recursive: true });
    const op = (id, estado, papelAlvo, corpo) => fs.writeFileSync(
      path.join(ops, id + '-x.md'),
      ['---', 'id: ' + id, 'tipo_documento: investigacao.oportunidade', 'estado: ' + estado]
        .concat(papelAlvo ? ['papel_alvo: ' + papelAlvo] : [])
        .concat(['---', '', '# ' + id + ' — titulo de teste', '', corpo, ''])
        .join('\n'),
    );
    fs.writeFileSync(path.join(papeis, "agente-cientifico.md"), "# Agente cientifico\n\nUse research/ferramentas/montar-contexto.js.\n");
    fs.writeFileSync(path.join(tarefa, "tarefa.md"), "---\nid: T-082\n---\n\nSem caminho ou ferramenta.\n");

    // Sinal 1 — declaracao. Era o unico capaz de levar `OP-027` a montagem de T-033: aquela
    // `tarefa.md` nao nomeia ferramenta nem artefato que `OP-027` nomeie, e nao ha o que
    // intersectar. Aqui a fixture reproduz esse formato: alcanca sem nada em comum.
    op('OP-901', 'aberta', 'agente-cientifico', 'nada em comum com a ordem.');
    // Sinal 2 — mencao a ferramenta que a ordem usa, sem declaracao nenhuma.
    op('OP-902', 'aberta', null, 'defeito em montar-contexto.js medido em duas rodadas.');
    // Nao alcancam: encerrada com declaracao, e aberta sem nada em comum.
    op('OP-903', 'encerrada', 'agente-cientifico', 'ja resolvida.');
    op('OP-904', 'aberta', null, 'assunto alheio, sem ferramenta citada.');
    // Papel APOSENTADO na declaracao: 56 oportunidades ABERTAS dizem
    // `papel_alvo: montador-contexto`, e reescreve-las falsificaria registro datado. O
    // roteador traduz pelo de-para de `papeis.js` em vez de perder a rota.
    op('OP-905', 'aberta', 'montador-contexto', 'declarada quando o papel ainda existia.');
    // Sinal 3 — o caso de OP-276/T-082: nenhum papel ou artefato em comum, mas o titulo
    // nomeia a tarefa exata. A fixture altera apenas o titulo produzido pelo helper.
    op('OP-906', 'aberta', 'diretor', 'nenhuma chave extraivel.');
    fs.writeFileSync(path.join(ops, 'OP-906-x.md'), fs.readFileSync(path.join(ops, 'OP-906-x.md'), 'utf8').replace('titulo de teste', 'defeito observado em T-082'));
    // Controles de ruido: ID vizinho no titulo e ID correto apenas no corpo nao roteiam.
    op('OP-907', 'aberta', 'diretor', 'o corpo cita T-082, mas o titulo nao.');
    op('OP-908', 'aberta', 'diretor', 'nenhuma chave extraivel.');
    fs.writeFileSync(path.join(ops, 'OP-908-x.md'), fs.readFileSync(path.join(ops, 'OP-908-x.md'), 'utf8').replace('titulo de teste', 'defeito observado em T-0820'));

    const r = oportunidadesDaOrdem("agente-cientifico", tarefa, raiz);
    assert.deepEqual(r.map((o) => o.id).sort(), ['OP-901', 'OP-902', 'OP-905', 'OP-906']);
    assert.equal(r.find((o) => o.id === 'OP-901').porque, 'papel_alvo declarado');
    assert.equal(r.find((o) => o.id === 'OP-906').porque, 'titulo nomeia explicitamente esta tarefa');
    assert.equal(r.find((o) => o.id === 'OP-902').porque, 'cita ferramenta ou artefato desta ordem');
    assert.deepEqual(r.map((o) => o.id), ['OP-906', 'OP-901', 'OP-905', 'OP-902']);

    // A rota nao adivinha: papel sem documento nao recebe nada por mencao.
    assert.deepEqual(oportunidadesDaOrdem("papel-inexistente", null, raiz).map((o) => o.id), []);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("o cruzamento acha as seis fontes que o bundle de T-032 omitiu, pelos tres sinais", () => {
  const { cruzarRegistro } = require("../ferramentas/montar-contexto.js");
  const achados = cruzarRegistro(PROJECT_ROOT, ["C-020", "C-043", "C-097"]);
  const via = (fragmento) => achados.find((a) => a.caminho.includes(fragmento))?.via;

  // As seis omissoes que `OP-027` nomeou, e o sinal que pega cada uma. A lista existe para
  // que remover um sinal quebre o teste no ponto exato — nao em "achou menos".
  assert.equal(via("RC-C-020"), "alvo_entidade");
  assert.equal(via("RC-C-043"), "alvo_entidade");
  assert.equal(via("RC-C-097"), "alvo_entidade");
  assert.equal(via("T-008-c-043"), "titulo");
  assert.equal(via("T-009-c-020"), "titulo");
  // Esta nao tem o campo e o H1 nao cita a entidade — so o nome do arquivo a denuncia. Era a
  // sexta, e o executor de T-032 concluiu "para C-020 nao ha o que procurar" sem ver as tres
  // entregas que ja tinham localizado os artefatos em disco.
  assert.equal(via("T-011-c-097"), "nome do arquivo");

  // O sinal do nome nao pode virar rede de arrasto: entidade que ninguem cita nao traz nada.
  assert.deepEqual(cruzarRegistro(PROJECT_ROOT, ["C-99999"]), []);
  // E sem entidade pedida o cruzamento nao roda — bundle de tarefa sem escopo de entidade
  // nao paga o preco da varredura.
  assert.deepEqual(cruzarRegistro(PROJECT_ROOT, []), []);
});

test("OP-483: artefato de tarefa terminal leva seus pareceres ao aviso do bundle", () => {
  const { cruzarRegistro, entidadesDoCruzamento } = require("../ferramentas/montar-contexto.js");
  const escopo = entidadesDoCruzamento(
    ["C-020"],
    [
      { caminho: "research/tarefas/T-115/outbox/resultado.md" },
      { caminho: "research/governanca/FLUXO.md" },
    ],
  );

  assert.deepEqual(escopo.sort(), ["C-020", "T-115"]);
  const parecer = cruzarRegistro(PROJECT_ROOT, escopo)
    .find((item) => item.caminho.includes("RC-T-115"));
  assert.ok(parecer, "RC-T-115 precisa sobreviver como aviso quando RES-T-115 entra no contexto");
  assert.equal(parecer.via, "alvo_entidade");
});

test("OP-430: ID derivado marca toda elisao e incorpora o slug completo no sufixo", () => {
  const { idPara, idsUnicos } = require("../ferramentas/preparar-linhagem.js");
  const caminhos = [
    "sato-s4/ajuste_quinticas_tamanho48_remanescentes_c4_gamma_v1.md",
    "sato-s4/estrutura_par_residual_grande_wedges_arvores_v1_beta.md",
  ];
  const ids = caminhos.map((c) => idPara("STV", c));

  assert.ok(ids[0].length <= 54, "o teto historico do ID e preservado");
  assert.ok(ids[1].length <= 54, "o segundo caso medido preserva o mesmo teto");
  for (const id of ids) {
    assert.match(id, /-e-[0-9a-f]{10}$/, "corte precisa ser visivel e depender do slug inteiro");
    assert.doesNotMatch(id, /-$/, "ID cortado nunca termina em hifen nu");
  }
  assert.notEqual(ids[0], ids[1]);
  assert.equal(idPara("STV", "curto_v1.md"), "STV-curto-v1", "ID que cabe continua byte a byte igual");
  assert.deepEqual([...idsUnicos("STV", caminhos)].map(([, id]) => id), ids);
});

test("OP-477/Z-012: dois despertares nao recebem a mesma zeladoria e o perdedor segue a fila", async (t) => {
  const base = temporaryRoot(t);
  const tarefas = path.join(base, "research", "tarefas");
  const zeladoria = path.join(base, "research", "zeladoria");
  const { criar } = require("../ferramentas/zeladoria.js");
  await createTask(tarefas, { id: "T-477", title: "trabalho depois da zeladoria", role: "agente-cientifico", objective: "consertar", instructions: "consertar", classe: "plataforma", morte: "falha se nenhum ator receber a tarefa" });
  await transitionTask(tarefas, "T-477", "contexto_pendente");
  criar({ titulo: "corrigir texto operacional de teste", alvo: "research/ferramentas/despertar.js", origem: "Z-012", raiz: zeladoria, saida: path.join(base, "fila.md") });

  const [a, b] = await Promise.all([
    despertar({ root: tarefas, ator: "zelador-a", reservar: true }),
    despertar({ root: tarefas, ator: "zelador-b", reservar: true }),
  ]);
  const ordens = [a, b].map((r) => r.ordem);
  assert.equal(ordens.filter((o) => o?.papel === "zelador").length, 1);
  const dona = ordens.find((o) => o?.papel === "zelador");
  assert.ok(dona.lease_zeladoria_token);
  assert.match(dona.como_liberar_lease, /lease\.js release/);
  assert.equal(ordens.filter((o) => o?.tarefa === "T-477").length, 1, "o perdedor cai para trabalho util");
  assert.ok([a, b].some((r) => r.recusadas.some((x) => x.id === "zeladoria" && /LOCK_BUSY/.test(x.motivo))));
});

test("OP-482: entrega JS exige interface importavel e main protegido", (t) => {
  const dir = temporaryRoot(t);
  fs.mkdirSync(path.join(dir, "bundle", "outbox"), { recursive: true });
  fs.mkdirSync(path.join(dir, "outbox", "codigo"), { recursive: true });
  fs.writeFileSync(path.join(dir, "bundle", "outbox", "MANIFESTO.md"), "---\nid: teste:outbox\ntipo_documento: operacao.manifesto_contexto\n---\n\n- resultado.md\n");
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
  const js = path.join(dir, "outbox", "codigo", "instrumento.js");
  fs.writeFileSync(js, "function medir() {}\nmain();\n");
  assert.throws(() => validateDeliveryReady(dir, "T-482"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /exportar/.test(e.message));
  fs.writeFileSync(js, "function medir() {}\nmodule.exports = { medir };\nmain();\n");
  assert.throws(() => validateDeliveryReady(dir, "T-482"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /require\.main/.test(e.message));
  fs.writeFileSync(js, "function medir() {}\nif (require.main === module) main();\nmodule.exports = { medir };\n");
  assert.doesNotThrow(() => validateDeliveryReady(dir, "T-482"));
});

// OP-571: o portao CODIGO_SEM_INTERFACE (OP-482 acima) roda em TODA transicao para
// `resultado_entregue`, inclusive na REENTREGA depois de `devolvida` por defeito de TEXTO —
// e ali exigia reescrever um `.js` cujo sha256 ja tinha sido publicado e verificado, contra o
// proprio comentario da linha ~203 ("o portao vale somente na ENTREGA nova"). Os tres ramos
// abaixo cobrem exatamente os tres criterios que a OP pediu, na ordem (a), (c), (b): (a) e (c)
// primeiro porque os dois barram, e reaproveitar a mesma tarefa para o caso que passa (b) por
// ultimo evita um quarto fixture so para reordenar.
test("OP-571: reentrega depois de devolvida por defeito de texto pula CODIGO_SEM_INTERFACE so para o .js byte-identico ao que a devolucao gravou", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-571", dir = path.join(root, id);
  await entregar(root, id, "conserto de texto sobre codigo congelado", "exec-A", { somenteContexto: true });
  fs.mkdirSync(path.join(dir, "outbox", "codigo"), { recursive: true });
  const js = path.join(dir, "outbox", "codigo", "medir.js");
  const comInterface = "function medir() { return 1; }\nmodule.exports = { medir };\nif (require.main === module) medir();\n";
  const semInterface = "function medir() { return 1; }\nmedir();\n";

  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: "exec-A" });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });

  // (a) Primeira entrega: sem devolucao no historico, `codigoAnterior` fica vazio e o portao
  // roda cheio, igual antes de OP-571. Regressao negativa: nao pode deixar de barrar.
  fs.writeFileSync(js, semInterface);
  const leaseAntes698 = fs.readFileSync(path.join(dir, "lease", "lease.md"));
  const eventosAntes698 = readTask(root, id).events.length;
  for (const reason of ["teste-de-porta", "teste de porta", " TESTE DE PORTA. "]) {
    await assert.rejects(() => transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason }), (e) => e.code === "ENTREGA_SEM_RELATO");
    assert.deepEqual(fs.readFileSync(path.join(dir, "lease", "lease.md")), leaseAntes698);
    assert.equal(readTask(root, id).events.length, eventosAntes698);
  }
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "primeira entrega" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /exportar/.test(e.message),
  );
  // OP-698: falhar na entrega nao pode remover a claim que o executor ja detinha.
  assert.deepEqual(fs.readFileSync(path.join(dir, "lease", "lease.md")), leaseAntes698);
  assert.equal(readTask(root, id).events.length, eventosAntes698);
  t.diagnostic(`OP-698 ${new Date().toISOString()}: CODIGO_SEM_INTERFACE preservou lease byte a byte e ${eventosAntes698} eventos`);

  // A entrega original PRECISA ter interface para existir: e o unico jeito de a tarefa chegar
  // a `devolvida` pela rota normal, ja que o portao roda cheio em toda primeira entrega.
  fs.writeFileSync(js, comInterface);
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "entrega original, com interface" });
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: "critico-B" });
  escreverParecer(raiz, id, { severidade: "maior" });
  await transitionTask(root, id, "em_conformidade", { reason: "merito julgado", ator: "critico-B" });

  // O cenario real de OP-571 (T-123) e codigo escrito ANTES do portao existir no repositorio:
  // ele chega a `devolvida` sem interface porque o portao nunca correu sobre ele. Forjar a
  // cadeia de eventos a mao para reproduzir isso testaria a fixture e nao a maquina (mesma
  // leitura do limite ja declarado no teste de T-069/T-070, logo acima nesta suite). O proxy
  // fiel e escrever direto o BYTE que a devolucao vai congelar: e exatamente esse byte, e nao
  // a historia de como chegou ali, que o portao da reentrega tem de comparar.
  fs.writeFileSync(js, semInterface);
  const devolucao = await transitionTask(root, id, "devolvida", { reason: "defeito de texto: total errado em resultado.md", ator: "integrador-C" });
  assert.match(devolucao.event.payload.outbox_codigo_sha256, /medir\.js=[0-9a-f]{64}/);
  // Sobrevive ao round-trip pelo disco -- mesma exigencia que `outbox_markdown_sha256` (OP-471)
  // ja tem: campo fora da allowlist de `eventFromFile` faz a cadeia responder Hash invalido.
  assert.equal(readTask(root, id).events.at(-1).payload.outbox_codigo_sha256, devolucao.event.payload.outbox_codigo_sha256);

  const t1 = await transitionTask(root, id, "reivindicada", { reason: "retomando", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: t1.claimLease.token });

  // (c) Reentrega com o .js MODIFICADO desde a devolucao continua exigindo interface: o sha256
  // mudou, entao nao ha isencao — nem CODIGO_SEM_INTERFACE nem DEVOLUCAO_SEM_CONSERTO podem
  // ficar de fora so porque a tarefa ja foi devolvida uma vez.
  fs.writeFileSync(js, "function medir() { return 2; }\nmedir();\n");
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { reason: "reentrega com .js modificado e ainda sem interface", claimToken: t1.claimLease.token, ator: "exec-A" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /exportar/.test(e.message),
  );

  // (b) Reentrega que so conserta o defeito de texto, com o `.js` BYTE-IDENTICO ao que a
  // devolucao gravou (ainda sem interface): o portao pula ESTE arquivo, porque ele ja passou
  // pela devolucao com este sha256 e reescreve-lo so para satisfazer a interface destruiria um
  // sha256 ja publicado (papel 9.1). O conserto real fica em `resultado.md`, nao no `.js`.
  fs.writeFileSync(js, semInterface);
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado com o total corrigido");
  await transitionTask(root, id, "resultado_entregue", { reason: "reentrega: so o texto foi consertado", claimToken: t1.claimLease.token, ator: "exec-A" });
  assert.equal(readTask(root, id).state.status, "resultado_entregue");
  assert.equal(hashFile(js), sha256(Buffer.from(semInterface)), "o .js sem interface saiu intocado da reentrega");
});

// OP-716 (T-194): a isencao de OP-571 acima so conhecia a fotografia gravada em `devolvida`.
// Tarefa que volta a `executando` por BLOQUEIO (caso real: T-092, `em_conformidade -> bloqueada
// -> contexto_pendente`) nao passa por `devolvida`, e o portao rodava cheio sobre `.js` que a
// propria tarefa ja tinha entregue e pinado por sha256. A fotografia de referencia passa a ser
// tambem a do ULTIMO `resultado_entregue`, gravada agora nesse evento. Ordem das asercoes: as que
// barram primeiro, e a que passa por ultimo -- rodado contra `tarefas.js` sem o conserto, o teste
// cai exatamente na reentrega byte-identica, com CODIGO_SEM_INTERFACE.
test("OP-716: reentrega que volta por bloqueada pula CODIGO_SEM_INTERFACE so para o .js byte-identico ao do ultimo resultado_entregue", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-716", dir = path.join(root, id);
  await entregar(root, id, "reentrega depois de bloqueio sobre codigo congelado", "exec-A", { somenteContexto: true });
  fs.mkdirSync(path.join(dir, "outbox", "codigo"), { recursive: true });
  const js = path.join(dir, "outbox", "codigo", "medir.js");
  const novo = path.join(dir, "outbox", "codigo", "novo.js");
  const comInterface = "function medir() { return 1; }\nmodule.exports = { medir };\nif (require.main === module) medir();\n";
  const semInterface = "function medir() { return 1; }\nmedir();\n";
  const resultado = path.join(dir, "outbox", "resultado.md");

  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: "exec-A" });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });

  // (1) Primeira entrega: nao ha `resultado_entregue` anterior, entao nao ha fotografia e o
  // portao roda cheio. Regressao negativa: o conserto nao pode abrir a primeira entrega.
  fs.writeFileSync(js, semInterface);
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "primeira entrega sem interface" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /exportar/.test(e.message),
  );

  // A rota ate um `resultado_entregue` com `.js` sem interface e a mesma de OP-571: entrega com
  // interface, e o byte historico escrito antes de `devolvida` (proxy do codigo anterior ao
  // portao, justificado no teste de OP-571). A reentrega depois da devolucao e o
  // `resultado_entregue` cuja fotografia a volta por bloqueio vai precisar.
  fs.writeFileSync(js, comInterface);
  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "entrega original, com interface" });
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: "critico-B" });
  escreverParecer(raiz, id, { severidade: "maior" });
  await transitionTask(root, id, "em_conformidade", { reason: "merito julgado", ator: "critico-B" });
  fs.writeFileSync(js, semInterface);
  await transitionTask(root, id, "devolvida", { reason: "defeito de texto: total errado em resultado.md", ator: "integrador-C" });
  const t1 = await transitionTask(root, id, "reivindicada", { reason: "retomando", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: t1.claimLease.token });
  fs.writeFileSync(resultado, "resultado com o total corrigido");
  await transitionTask(root, id, "resultado_entregue", { reason: "reentrega: so o texto foi consertado", claimToken: t1.claimLease.token, ator: "exec-A" });

  // A volta por BLOQUEIO, e nao por `devolvida` -- o caminho que OP-571 deixou de fora.
  await transitionTask(root, id, "em_revisao", { reason: "segunda revisao", ator: "critico-B" });
  await transitionTask(root, id, "bloqueada", { reason: "rito sem ator elegivel", ator: "critico-B", oportunidade: "OP-716" });
  await transitionTask(root, id, "contexto_pendente", { reason: "bloqueio caiu", ator: "diretor-D" });
  await transitionTask(root, id, "montando_contexto", { ator: "exec-A" });
  await transitionTask(root, id, "contexto_pronto", { ator: "exec-A" });
  const t2 = await transitionTask(root, id, "reivindicada", { reason: "retomando depois do bloqueio", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: t2.claimLease.token });
  fs.writeFileSync(resultado, "resultado da terceira volta");

  // (3, sonda) Primeiro o caso que o conserto abre, por --dry-run (que exerce o mesmo portao sem
  // gravar): e AQUI que `tarefas.js` sem o conserto cai, com CODIGO_SEM_INTERFACE em medir.js.
  fs.writeFileSync(js, semInterface);
  const sonda = await transitionTask(root, id, "resultado_entregue", { reason: "sonda da reentrega byte-identica", claimToken: t2.claimLease.token, ator: "exec-A", dryRun: true });
  assert.equal(sonda.ok, true);

  // (2a) `.js` ALTERADO desde o ultimo `resultado_entregue`: o sha256 nao bate, nao ha isencao.
  fs.writeFileSync(js, "function medir() { return 2; }\nmedir();\n");
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { reason: "reentrega com .js alterado", claimToken: t2.claimLease.token, ator: "exec-A" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /medir\.js/.test(e.message),
  );
  // (2b) `.js` NOVO, que nenhum `resultado_entregue` desta tarefa fotografou: portao cheio.
  fs.writeFileSync(js, semInterface);
  fs.writeFileSync(novo, "function outro() {}\noutro();\n");
  await assert.rejects(
    () => transitionTask(root, id, "resultado_entregue", { reason: "reentrega com .js novo sem interface", claimToken: t2.claimLease.token, ator: "exec-A" }),
    (e) => e.code === "CODIGO_SEM_INTERFACE" && /novo\.js/.test(e.message),
  );
  fs.unlinkSync(novo);

  // (3) O `.js` BYTE-IDENTICO ao do ultimo `resultado_entregue` passa sem ser reescrito.
  const entrega = await transitionTask(root, id, "resultado_entregue", { reason: "reentrega depois do bloqueio, .js intocado", claimToken: t2.claimLease.token, ator: "exec-A" });
  assert.equal(readTask(root, id).state.status, "resultado_entregue");
  assert.equal(hashFile(js), sha256(Buffer.from(semInterface)), "o .js sem interface saiu intocado da reentrega");
  // A fotografia e gravada no proprio `resultado_entregue` e sobrevive ao round-trip pelo disco.
  assert.equal(entrega.event.payload.outbox_codigo_sha256, `medir.js=${sha256(Buffer.from(semInterface))}`);
  assert.equal(readTask(root, id).events.at(-1).payload.outbox_codigo_sha256, entrega.event.payload.outbox_codigo_sha256);
});

// OP-773 / OP-798 (T-210): a fotografia de OP-716 e PROSPECTIVA. Cadeia cujo ultimo
// `resultado_entregue` foi gravado antes dela (casos reais: T-092 evento 000010, T-066 evento
// 000015) nao tem `outbox_codigo_sha256` em evento nenhum, e a volta por bloqueio caia no portao
// cheio sobre `.js` que a propria tarefa ja tinha publicado. A referencia passa a ser derivada dos
// blobs de `outbox/codigo/*.js` no commit git que ACRESCENTOU o arquivo desse evento.
//
// Como a fixture chega a um `resultado_entregue` SEM fotografia sem forjar a cadeia: a entrega e
// feita pela maquina de hoje com `outbox/codigo` AUSENTE -- o escritor omite a chave quando nao ha
// `.js` (comentario de `outboxCodigoSha256` em tarefas.js), entao o evento nasce sem ela e o hash
// encadeado e o que `transitionTask` calculou. O `.js` sem interface e escrito DEPOIS do evento e
// ANTES do commit: o commit que acrescenta o evento carrega o blob, que e o que a cadeia antiga
// tem no git. O que o proxy NAO reproduz: a ordem evento/arquivo dentro do commit (na cadeia
// antiga o `.js` existia antes do evento); o portao so compara bytes do disco com o blob, e essa
// ordem nao entra na comparacao.
//
// Ordem das assercoes: a sonda que o conserto abre vem primeiro -- rodado contra `tarefas.js` sem
// o conserto, o teste cai nela, com CODIGO_SEM_INTERFACE em medir.js. Depois as negativas.
test("OP-773: reentrega de cadeia sem fotografia outbox_codigo_sha256 deriva a referencia do blob git do commit do ultimo resultado_entregue, e falha fechada fora dele", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-773", dir = path.join(root, id);
  const git = (...args) => {
    const r = spawnSync("git", ["-c", "user.name=fixture", "-c", "user.email=fixture@example.invalid", "-c", "commit.gpgsign=false", "-c", "core.autocrlf=false", "-c", "core.hooksPath=.git/sem-ganchos", ...args], { cwd: raiz, encoding: "utf8", windowsHide: true });
    assert.equal(r.status, 0, `git ${args.join(" ")}: ${r.stderr}`);
    return r.stdout;
  };
  git("init", "-q");
  await entregar(root, id, "reentrega de cadeia anterior a fotografia", "exec-A", { somenteContexto: true });
  const js = path.join(dir, "outbox", "codigo", "medir.js");
  const novo = path.join(dir, "outbox", "codigo", "novo.js");
  const semInterface = "function medir() { return 1; }\nmedir();\n";
  const resultado = path.join(dir, "outbox", "resultado.md");

  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator: "exec-A" });
  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
  const primeira = await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator: "exec-A", reason: "entrega sem outbox/codigo: o evento nasce sem fotografia" });
  assert.equal(primeira.event.payload.outbox_codigo_sha256, undefined, "a fixture precisa de um resultado_entregue SEM fotografia");
  fs.mkdirSync(path.dirname(js), { recursive: true });
  fs.writeFileSync(js, semInterface);
  git("add", "-A");
  git("commit", "-q", "-m", "commit que acrescenta o evento de resultado_entregue e o .js publicado");

  // A volta por BLOQUEIO, como T-092 e T-066.
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: "critico-B" });
  await transitionTask(root, id, "bloqueada", { reason: "rito sem ator elegivel", ator: "critico-B", oportunidade: "OP-773" });
  await transitionTask(root, id, "contexto_pendente", { reason: "bloqueio caiu", ator: "diretor-D" });
  await transitionTask(root, id, "montando_contexto", { ator: "exec-A" });
  await transitionTask(root, id, "contexto_pronto", { ator: "exec-A" });
  const t2 = await transitionTask(root, id, "reivindicada", { reason: "retomando depois do bloqueio", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: t2.claimLease.token });
  fs.writeFileSync(resultado, "resultado da segunda volta");
  assert.equal(readTask(root, id).events.some((e) => e.payload.outbox_codigo_sha256), false, "nenhum evento da cadeia grava fotografia");
  const entregarDeNovo = (reason, extra = {}) => transitionTask(root, id, "resultado_entregue", { reason, claimToken: t2.claimLease.token, ator: "exec-A", ...extra });

  // (sonda) `.js` byte-identico ao blob do commit do evento: o portao pula ESTE arquivo.
  const sonda = await entregarDeNovo("sonda da reentrega byte-identica ao blob do commit", { dryRun: true });
  assert.equal(sonda.ok, true);
  assert.equal(fotografiaDeReferencia(readTask(root, id).events, null), `medir.js=${sha256(Buffer.from(semInterface))}`);

  // (negativa 1) `.js` sem interface que NAO estava no commit do evento -- nem solto no disco,
  // nem acrescentado por um commit posterior: so o commit que acrescentou o evento conta.
  fs.writeFileSync(novo, "function outro() {}\noutro();\n");
  await assert.rejects(() => entregarDeNovo("reentrega com .js novo, fora do git"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /novo\.js/.test(e.message));
  git("add", "-A");
  git("commit", "-q", "-m", "commit posterior com .js novo");
  await assert.rejects(() => entregarDeNovo("reentrega com .js novo, de commit posterior"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /novo\.js/.test(e.message));
  fs.unlinkSync(novo);

  // (negativa 2) `.js` do commit com um byte alterado no disco: o sha256 nao bate, sem isencao.
  fs.writeFileSync(js, semInterface.replace("return 1", "return 2"));
  await assert.rejects(() => entregarDeNovo("reentrega com um byte alterado"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /medir\.js/.test(e.message));
  fs.writeFileSync(js, semInterface);

  // (negativa 3) raiz que nao e repositorio git: falha FECHADA -- referencia vazia e portao cheio,
  // com o mesmo `.js` byte-identico que a sonda aceitou. O `.git` e afastado e devolvido.
  fs.renameSync(path.join(raiz, ".git"), path.join(raiz, ".git-afastado"));
  try {
    assert.equal(fotografiaDeReferencia(readTask(root, id).events, null), "");
    await assert.rejects(() => entregarDeNovo("reentrega em raiz sem git"), (e) => e.code === "CODIGO_SEM_INTERFACE" && /medir\.js/.test(e.message));
  } finally {
    fs.renameSync(path.join(raiz, ".git-afastado"), path.join(raiz, ".git"));
  }

  // A reentrega de verdade passa sem reescrever o `.js`, e grava a fotografia de OP-716: a volta
  // seguinte desta cadeia ja nao depende do git.
  const entrega = await entregarDeNovo("reentrega depois do bloqueio, .js intocado");
  assert.equal(readTask(root, id).state.status, "resultado_entregue");
  assert.equal(hashFile(js), sha256(Buffer.from(semInterface)), "o .js sem interface saiu intocado da reentrega");
  assert.equal(entrega.event.payload.outbox_codigo_sha256, `medir.js=${sha256(Buffer.from(semInterface))}`);
});

test("intencao de recorte do inventario viaja no cabecalho, e a preparacao nao recorta", () => {
  const { prepararUm } = require("../ferramentas/preparar-linhagem.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-recorte-"));
  try {
    const origem = path.join(raiz, "origem.md");
    fs.writeFileSync(origem, "# Log\n\n## O que NAO fazer\n\nLicao cara.\n\n## Andaime\n\nRito.\n");
    const rel = path.relative(PROJECT_ROOT, origem).split(path.sep).join("/");
    const motivo = "apenas a secao 'O que NAO fazer' (licoes com custo real) deve migrar; o resto e andaime.";

    const r = prepararUm("TST", rel, "sintese.nota_tecnica", raiz, "2026-08-14", "TST-origem", "arquiteto", motivo);
    const texto = fs.readFileSync(r.destino || path.join(raiz, "TST-origem.md"), "utf8");

    // A intencao aparece, citada e nao executada.
    assert.match(texto, /o inventario pediu recorte, e a preparacao NAO recorta/);
    assert.ok(texto.includes(motivo), "o motivo sai verbatim");
    // E o corpo continua sendo o original INTEIRO: a invariante `dest.endsWith(orig)` e o que
    // torna a transcricao verificavel, e recortar aqui trocaria transcricao por edicao.
    assert.ok(texto.endsWith(fs.readFileSync(origem, "utf8")), "corpo verbatim, sem corte");
    assert.match(texto, /## Andaime/, "a secao que o inventario queria fora continua la");

    // Motivo sem instrucao de recorte nao suja o cabecalho de ninguem.
    const r2 = prepararUm("TST", rel, "sintese.nota_tecnica", raiz, "2026-08-14", "TST-origem-2", "arquiteto", "documento central do lab, parte da cadeia empirica");
    assert.doesNotMatch(fs.readFileSync(r2.destino || path.join(raiz, "TST-origem-2.md"), "utf8"), /pediu recorte/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("a transcricao nao afirma ausencia: a negativa fala da varredura, nao do original", () => {
  const { prepararUm, transcrever } = require("../ferramentas/preparar-linhagem.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-negativa-"));
  try {
    // Rotulo depois de TRAVESSAO, na primeira linha — a forma que `OP-092` mediu em T-041:
    // `# Auditoria de Tautologia do dataset W3 (c6) — status_global: PASSOU`.
    assert.deepEqual(
      transcrever("# Auditoria de Tautologia do dataset W3 (c6) — status_global: PASSOU"),
      ["status_global: PASSOU"],
    );
    // Sufixo no rotulo: `status_global` e o mesmo rotulo, e o padrao exigia dois-pontos colados.
    assert.deepEqual(transcrever("status_final: APROVADO"), ["status_final: APROVADO"]);
    assert.deepEqual(transcrever("# Nota — Nível: R1 exploratório"), ["Nível: R1 exploratório"]);

    // E a mudanca que vale para a CLASSE: quando nada e reconhecido, o cabecalho relata a
    // VARREDURA. Antes ele afirmava "o original declara: nada sobre status ou rigor" — uma
    // asercao sobre o documento tirada de uma lista de padroes, que mentiu uma vez por
    // formato (OP-039, OP-042/045/049, OP-092) e continua falsa para prosa (OP-080).
    const origem = path.join(raiz, "origem.md");
    fs.writeFileSync(origem, "# So prosa\n\nO metodo e exploratorio e nao pretende rigor formal.\n");
    const rel = path.relative(PROJECT_ROOT, origem).split(path.sep).join("/");
    const r = prepararUm("NEG", rel, "sintese.nota_tecnica", raiz, "2026-08-15", "NEG-x", "arquiteto");
    const texto = fs.readFileSync(r.destino || path.join(raiz, "NEG-x.md"), "utf8");

    assert.match(texto, /nenhum rotulo de status ou rigor reconhecido/);
    assert.doesNotMatch(texto, /o original declara:\*\* nada sobre/);
    assert.ok(texto.endsWith(fs.readFileSync(origem, "utf8")), "corpo segue verbatim");
    const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "agente-cientifico.md"), "utf8");
    assert.match(papel, /Critério de aceitação manda \*\*medir\*\*, nunca concordar/);
    assert.match(papel, /confira se há\s+declaração em prosa não reconhecida/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-073: preparacao torna lastro nao-Markdown perdido explicitamente visivel", (t) => {
  const { prepararUm } = require("../ferramentas/preparar-linhagem.js");
  const raiz = temporaryRoot(t), origem = path.join(raiz, "origem.md"), destino = path.join(raiz, "outbox");
  fs.mkdirSync(destino, { recursive: true });
  fs.writeFileSync(origem, "# Medicao\n\nValores produzidos por um script.\n", "utf8");
  const rel = path.relative(PROJECT_ROOT, origem).split(path.sep).join("/");
  const lastro = [{ caminho_historico: "legacy/lab/gerador.py", estado: "nao_preservado", funcao: "gera a tabela" }];
  const r = prepararUm("LST", rel, "sintese.nota_tecnica", destino, "2026-08-30", "LST-medicao", "agente-cientifico", "medicao", lastro);
  const texto = fs.readFileSync(path.join(destino, "LST-medicao.md"), "utf8");
  assert.equal(r.lastros.length, 1);
  assert.match(texto, /lastro não-Markdown declarado pelo inventário/);
  assert.match(texto, /legacy\/lab\/gerador\.py.*`nao_preservado`.*gera a tabela/);
  prepararUm("LST", rel, "sintese.nota_tecnica", destino, "2026-08-30", "LST-sem-lista", "agente-cientifico", "medicao");
  assert.match(fs.readFileSync(path.join(destino, "LST-sem-lista.md"), "utf8"), /lastro não-Markdown não aferido.*não significa/s);
  assert.throws(() => prepararUm("LST", rel, "sintese.nota_tecnica", destino, "2026-08-30", "LST-invalido", "agente-cientifico", "medicao", [{ caminho_historico: "x.py", estado: "sumiu" }]), /exige caminho_historico, estado e funcao|estado invalido/);
});

test("historico: a data tem padrao e o escape de barra nao reinicia a numeracao", () => {
  const { createHistory, appendHistory } = require("../ferramentas/historico.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-historico-"));
  try {
    const alvo = path.join(raiz, "x.md");
    fs.writeFileSync(alvo, "---\nid: x\n---\n\n# x\n");

    // Nenhuma chamada passa `data`: era assim que 48 arquivos do acervo ganharam a string
    // literal `undefined` na coluna de data de um ledger append-only, invisiveis para a
    // medicao de vazao, que exige \d{4}-\d{2}-\d{2} (OP-069, OP-084).
    createHistory(alvo, { motivo: "titulo com | barra vertical", papel: "arquiteto", origem: "teste" });
    appendHistory(alvo, { motivo: "segunda", papel: "arquiteto", origem: "teste", tipo: "correcao" });
    // `escapeCell` grava `\|`; partir em barra crua quebrava a linha em 9 celulas, ela deixava
    // de ser contada, e a numeracao REINICIAVA gravando um numero ja usado (OP-078).
    appendHistory(alvo, { motivo: "terceira | tambem com barra", papel: "arquiteto", origem: "teste", tipo: "correcao" });
    appendHistory(alvo, { motivo: "quarta", papel: "arquiteto", origem: "teste", tipo: "correcao" });

    const texto = fs.readFileSync(path.join(raiz, "x.log.md"), "utf8");
    const linhas = texto.split(/\r?\n/).filter((l) => /^\| \d/.test(l));
    const numeros = linhas.map((l) => l.split("|")[1].trim());

    assert.deepEqual(numeros, ["1", "2", "3", "4"], "numeracao append-only nao pode reiniciar");
    assert.doesNotMatch(texto, /undefined/, "data omitida tem de cair no padrao, nao virar 'undefined'");
    for (const l of linhas) assert.match(l, /\| \d{4}-\d{2}-\d{2} \|/, "a data precisa casar o formato que retrospectiva.js exige");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-077 (medido em T-037, 2026-08-15): `em_conformidade` so oferecia os tres terminais, e o
// papel `revisor-integrador` (revisor-integrador.md §3 e §7, e FLUXO.md §5) declara uma
// terceira saida — devolver por defeito formal — que nao tinha aresta. Reproduzido ANTES do
// conserto com `node repro-antes.js` fora do repo: `em_conformidade -> resultado_entregue`
// dava INVALID_TRANSITION. Este teste cobre a aresta nova e as duas guardas que a tornam
// segura: motivo obrigatorio, e o executor da entrega original nao pode se autodevolver
// fingindo ser o integrador (a checagem de separacao que a entrada NORMAL em
// `resultado_entregue` pula, porque ali `ator` e sempre o proprio executor).
test("OP-077: em_conformidade devolve por defeito formal, com motivo e sem autodevolucao do executor", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op077-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-977", "Tarefa de teste da devolucao formal", "exec-977");
    await transitionTask(root, "T-977", "em_revisao", { reason: "revisao", ator: "critico-977" });
    escreverParecer(raiz, "T-977", { severidade: "maior" }); // nao bloqueante: merito passa
    // Quem FECHA o degrau de merito e o critico, nao o integrador. A fixture dizia
    // `integrador-977` aqui e passava, e essa passagem era o proprio defeito de OP-219: o
    // ator afirmava "merito julgado" e depois julgava o rito da mesma tarefa — quorum de um
    // com dois nomes. Corrigida a fixture, o teste volta a medir o que promete.
    await transitionTask(root, "T-977", "em_conformidade", { reason: "merito julgado", ator: "critico-977" });

    // T-070 trocou o destino da devolucao: era `resultado_entregue` (a aresta original de
    // OP-077), e virou `devolvida`. O motivo da troca esta em `tarefas.js`: reentrar em
    // `resultado_entregue` punha a tarefa, no instante seguinte a devolucao, no estado que o
    // despertar serve ao `revisor-critico` — julgamento de uma entrega que ninguem consertou.
    // A aresta antiga foi REMOVIDA de `NEXT`, entao a asercao abaixo mudou de alvo junto: o
    // que este teste afere (motivo obrigatorio, sem autodevolucao, segunda volta fecha com
    // atores validos) continua identico, e so o nome do estado intermediario mudou.
    await assert.rejects(
      () => transitionTask(root, "T-977", "resultado_entregue", { reason: "rota velha", ator: "integrador-977" }),
      (e) => e.code === "INVALID_TRANSITION",
    );

    // Sem a aresta, isto era INVALID_TRANSITION. Com ela, falta o motivo primeiro.
    await assert.rejects(
      () => transitionTask(root, "T-977", "devolvida", { ator: "integrador-977" }),
      (e) => e.code === "REASON_REQUIRED",
    );

    // O executor original nao pode se passar por integrador e devolver a propria entrega.
    await assert.rejects(
      () => transitionTask(root, "T-977", "devolvida", { reason: "tentando se autodevolver", ator: "exec-977" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );

    // Devolucao legitima pelo integrador.
    await transitionTask(root, "T-977", "devolvida", { reason: "defeito formal: 9/2 na outbox, correto e 11/4", ator: "integrador-977" });
    assert.equal(readTask(root, "T-977").state.status, "devolvida");

    // O executor conserta o defeito formal que foi nomeado na devolucao. Esta linha nao
    // existia: a fixture reentrava no julgamento com a outbox byte-identica, que era o
    // caminho que a maquina permitia e que OP-155 mede como defeito. O que este teste afere
    // e SEPARACAO DE ATORES, e o conserto ausente era acidente da fixture, nao a medicao.
    fs.writeFileSync(path.join(root, "T-977", "outbox", "resultado.md"), "resultado, com 11/4 no lugar de 9/2");

    // A volta do conserto e degrau de TRABALHO, e o executor original a percorre inteira:
    // `devolvida -> reivindicada -> executando -> resultado_entregue`. Consertar o defeito
    // formal que o integrador nomeou nao e julgar a propria entrega, e a excecao de
    // separacao em `exigirSeparacao` existe exatamente para isso.
    const reconserto = await transitionTask(root, "T-977", "reivindicada", { reason: "retomando para consertar o formal", ator: "exec-977", claimTtlMs: 600_000 });
    await transitionTask(root, "T-977", "executando", { claimToken: reconserto.claimLease.token });
    await transitionTask(root, "T-977", "resultado_entregue", { reason: "formal corrigido", claimToken: reconserto.claimLease.token, ator: "exec-977" });

    // Peca 1 de OP-111 e OP-169: quem devolveu como INTEGRADOR nao pode ser o CRITICO da
    // volta seguinte.
    // `DESPERTAR.md` secao 1 ja dizia isso e nenhuma linha guardava; medido em T-040, T-050 e
    // T-062, onde os tres atores servidos pararam a mao e bloquearam a tarefa.
    await assert.rejects(
      () => transitionTask(root, "T-977", "em_revisao", { reason: "julgando o conserto que eu mesmo exigi", ator: "integrador-977" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );

    // Criterio de morte de OP-077: a segunda volta fecha com atores validos, sem
    // QUORUM_INSUFICIENTE nem SEPARACAO_VIOLADA, com parecer da nova entrega (OP-583).
    await transitionTask(root, "T-977", "em_revisao", { reason: "segunda revisao, formal corrigido", ator: "critico-977-b" });
    escreverParecer(raiz, "T-977", { ator: "critico-977-b" });
    await transitionTask(root, "T-977", "em_conformidade", { reason: "merito ja julgado, formal ok agora", ator: "integrador-977-b" });
    await transitionTask(root, "T-977", "concluida", { reason: "rito e merito atestados", ator: "fechador-977" });
    assert.equal(readTask(root, "T-977").state.status, "concluida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// Peca 1 de OP-111, e criterio de morte de OP-169: depois de uma devolucao consertada, a cadeia de
// julgamento reabre e a fila escolhe critico e integrador DE NOVO — e nada lembrava quem
// tinha devolvido. `DESPERTAR.md` secao 1 ("o critico nunca coincide com o integrador")
// existia so em prosa. Medido em T-040, T-050 e T-062: tres atores distintos receberam a
// ordem de `revisor-critico` da entrega que eles mesmos tinham devolvido como integradores,
// e nas tres a separacao so se manteve porque o agente parou a mao e bloqueou a tarefa.
//
// A guarda mora em dois lugares pela mesma razao dos filtros vizinhos: `selecionar` recusa
// para nao gastar a rodada inteira, e `exigirSeparacao` recusa para que a regra nao dependa
// de quem serviu a ordem.
test("o integrador que devolveu nao vira o critico da volta seguinte, nem servido nem transicionado", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-t071-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    const { selecionar } = require("../ferramentas/despertar.js");

    await entregar(root, "T-971", "Devolucao e volta seguinte", "exec-971");
    await transitionTask(root, "T-971", "em_revisao", { reason: "primeira revisao", ator: "critico-971" });
    escreverParecer(raiz, "T-971", { severidade: "maior", estado: "resolvida" });
    await transitionTask(root, "T-971", "em_conformidade", { reason: "merito julgado", ator: "critico-971" });
    await transitionTask(root, "T-971", "devolvida", { reason: "defeito formal: a secao 4 cita fonte que nao existe", ator: "integrador-971" });

    // O conserto, pelo executor original, ate a reentrega. A tarefa volta a `resultado_entregue`,
    // que e a faixa do `revisor-critico`.
    const t = await transitionTask(root, "T-971", "reivindicada", { reason: "retomando o conserto", ator: "exec-971", claimTtlMs: 600_000 });
    await transitionTask(root, "T-971", "executando", { claimToken: t.claimLease.token });
    fs.writeFileSync(path.join(root, "T-971", "outbox", "resultado.md"), "resultado, agora com a fonte da secao 4");
    await transitionTask(root, "T-971", "resultado_entregue", { reason: "formal consertado", claimToken: t.claimLease.token, ator: "exec-971" });

    // O campo que faltava a OP-111 nao e novo: `ator_devolucao` (T-070) ja grava quem julgou
    // o rito, porque `devolvida` e a unica saida VIVA de `em_conformidade` para estado nao
    // terminal. O que faltava era le-lo.
    const [projetada] = listTasks(root).filter((x) => x.id === "T-971");
    // OP-220: conjunto, nao singular -- o campo lembra de TODAS as voltas.
    assert.deepEqual(projetada.ator_devolucao, ["integrador-971"]);

    // 1. A fila nao serve a ordem a quem devolveu — e diz por que, em vez de silenciar.
    const paraIntegrador = selecionar(root, "integrador-971");
    assert.notEqual(paraIntegrador.ordem?.tarefa, "T-971");
    const recusa = paraIntegrador.recusadas.find((r) => r.id === "T-971");
    assert.ok(recusa, "T-971 tem de aparecer em recusadas: recusar em silencio esconde a fila");
    assert.match(recusa.motivo, /devolveu esta tarefa por defeito formal/);

    // 2. E a fila continua servindo a MESMA tarefa a um ator elegivel: a guarda separa
    // atores, nao congela a tarefa. Sem esta asercao, um filtro que recusasse todo mundo
    // passaria no item 1.
    const paraTerceiro = selecionar(root, "critico-971-b");
    assert.equal(paraTerceiro.ordem.tarefa, "T-971");
    assert.equal(paraTerceiro.ordem.papel, "revisor-critico");

    // 3. A regra nao depende de quem serviu a ordem: a transicao tambem recusa.
    await assert.rejects(
      () => transitionTask(root, "T-971", "em_revisao", { reason: "julgando o conserto que eu mesmo exigi", ator: "integrador-971" }),
      (e) => {
        assert.equal(e.code, "SEPARACAO_VIOLADA");
        assert.match(e.message, /critico nunca coincide com o integrador/);
        return true;
      },
    );

    // 4. O executor continua barrado pelo motivo de sempre, e o terceiro ator passa.
    await assert.rejects(
      () => transitionTask(root, "T-971", "em_revisao", { reason: "auto-revisao", ator: "exec-971" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );
    await transitionTask(root, "T-971", "em_revisao", { reason: "segunda revisao, por ator distinto", ator: "critico-971-b" });
    assert.equal(readTask(root, "T-971").state.status, "em_revisao");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-219 (medido em T-069): o merito tem DOIS degraus e a exclusao lia so o primeiro. Quem
// entra em `em_revisao` abre o parecer; quem fecha `em_revisao -> em_conformidade` afirma que
// o merito esta julgado — e quando os dois nao coincidem, o segundo carimbava o veredito sem
// que porta nenhuma o registrasse como critico, e seguia elegivel a receber a ordem de
// `concluida` da mesma tarefa. Um ator, os dois eixos, quorum de um.
test("quem FECHA o degrau de merito tambem e critico: nao integra nem devolve a mesma tarefa", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op219-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    const { selecionar } = require("../ferramentas/despertar.js");

    await entregar(root, "T-972", "Merito aberto e fechado por atores diferentes", "exec-972");
    await transitionTask(root, "T-972", "em_revisao", { reason: "abre o parecer", ator: "critico-abre" });
    escreverParecer(raiz, "T-972", { severidade: "menor" });
    await transitionTask(root, "T-972", "em_conformidade", { reason: "merito julgado", ator: "critico-fecha" });

    // A projecao grava os dois, porque a exclusao precisa dos dois.
    const [projetada] = listTasks(root).filter((x) => x.id === "T-972");
    assert.deepEqual(projetada.ator_revisao, ["critico-abre"]);  // OP-220: conjunto
    assert.deepEqual(projetada.ator_merito, ["critico-fecha"]);

    // Quem ABRIU continua barrado, como sempre esteve.
    await assert.rejects(
      () => transitionTask(root, "T-972", "concluida", { reason: "rito atestado", ator: "critico-abre" }),
      (e) => e.code === "QUORUM_INSUFICIENTE",
    );

    // Quem FECHOU passava. Era o defeito: ele acabou de afirmar que o merito esta julgado.
    await assert.rejects(
      () => transitionTask(root, "T-972", "concluida", { reason: "rito atestado por quem fechou o merito", ator: "critico-fecha" }),
      (e) => {
        assert.equal(e.code, "QUORUM_INSUFICIENTE");
        assert.match(e.message, /abriu ou fechou o degrau em_revisao/);
        return true;
      },
    );

    // E a mesma exclusao vale para devolver por defeito formal, que tambem e juizo de rito.
    await assert.rejects(
      () => transitionTask(root, "T-972", "devolvida", { reason: "defeito formal visto por quem fechou o merito", ator: "critico-fecha" }),
      (e) => e.code === "QUORUM_INSUFICIENTE",
    );

    // A fila nao gasta a rodada para estourar na transicao: recusa antes, e nomeia o motivo.
    const paraFechador = selecionar(root, "critico-fecha");
    assert.notEqual(paraFechador.ordem?.tarefa, "T-972");
    const recusa = paraFechador.recusadas.find((r) => r.id === "T-972");
    assert.ok(recusa, "T-972 tem de aparecer em recusadas");
    assert.match(recusa.motivo, /julgou o merito desta tarefa/);

    // E o terceiro ator fecha, que e o ponto: a guarda separa atores, nao congela a tarefa.
    const paraTerceiro = selecionar(root, "integrador-972");
    assert.equal(paraTerceiro.ordem.tarefa, "T-972");
    assert.equal(paraTerceiro.ordem.papel, "revisor-integrador");
    await transitionTask(root, "T-972", "concluida", { reason: "rito atestado por terceiro ator", ator: "integrador-972" });
    assert.equal(readTask(root, "T-972").state.status, "concluida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-081 (medido em T-038, 2026-08-15): `em_revisao` nao estava em `BLOQUEAVEIS`, entao um
// parecer bloqueante do revisor-critico prendia a tarefa no topo da fila do despertar sem
// saida legal — `DESPERTAR.md` §5 ja prescrevia 'bloqueada' antes de a maquina a aceitar.
// Reproduzido ANTES: `em_revisao -> bloqueada` dava INVALID_TRANSITION.
test("OP-081: em_revisao bloqueia com --oportunidade, e o despertar para de oferece-la ao critico", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op081-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-982", "Tarefa de teste do bloqueio em em_revisao", "exec-982");
    await transitionTask(root, "T-982", "em_revisao", { reason: "revisao", ator: "critico-982" });
    escreverParecer(raiz, "T-982", { severidade: "bloqueante" });

    // Porta 3 continua generica: bloquear sem --oportunidade e recusado mesmo nesta aresta nova.
    await assert.rejects(
      () => transitionTask(root, "T-982", "bloqueada", { reason: "medicao", ator: "critico-982" }),
      (e) => e.code === "BLOQUEIO_SEM_ACHADO",
    );

    await transitionTask(root, "T-982", "bloqueada", { reason: "medicao do parecer bloqueante", ator: "critico-982", oportunidade: "OP-081" });
    assert.equal(readTask(root, "T-982").state.status, "bloqueada");

    // Criterio de morte de OP-081: o despertar seguinte NAO entrega mais T-982 a um
    // revisor-critico — ela saiu da fila de execucao e virou trabalho do diretor.
    const r = await despertar({ root, ator: "critico-983" });
    assert.notEqual(r.ordem && r.ordem.papel, "revisor-critico");
    assert.equal(r.ordem.tarefa, "T-982");
    assert.equal(r.ordem.papel, "diretor");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-714 (medido em T-138, achado em T-181, consertado em T-183): `contexto_pendente` nao estava
// em `BLOQUEAVEIS` e era o unico estado de trabalho sem saida lateral. Quem julgou a tarefa e a
// ve voltar de `bloqueada` para `contexto_pendente` nao pode monta-la (SEPARACAO_VIOLADA) e nao
// podia bloquea-la: T-138 custou tres despachos (eventos 11 a 13) para sair.
// Reproduzido ANTES: `contexto_pendente -> bloqueada` dava INVALID_TRANSITION.
test("OP-714: quem julgou tira de contexto_pendente por bloqueada com --oportunidade, e cancelada direta continua fechada", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  await entregar(root, "T-714", "Tarefa de teste da saida lateral de contexto_pendente", "exec-714");
  await transitionTask(root, "T-714", "em_revisao", { reason: "abre o merito", ator: "critico-714" });
  escreverOportunidade(oportunidades, "OP-7141", "aberta");
  await transitionTask(root, "T-714", "bloqueada", { reason: "achado do merito", ator: "critico-714", oportunidade: "OP-7141" });

  // A volta continua guardada, sem afrouxar: com OP-7141 aberta reabrir e recusado; encerrada, passa.
  await assert.rejects(
    () => transitionTask(root, "T-714", "contexto_pendente", { reason: "reescopo", ator: "diretor-714" }),
    (e) => e.code === "BLOQUEIO_AINDA_ABERTO",
  );
  escreverOportunidade(oportunidades, "OP-7141", "encerrada");
  await transitionTask(root, "T-714", "contexto_pendente", { reason: "OP-7141 encerrada, tarefa reescopada", ator: "diretor-714" });

  // Montar continua vedado a quem julgou: era isto que deixava a tarefa sem saida.
  await assert.rejects(
    () => transitionTask(root, "T-714", "montando_contexto", { reason: "montar", ator: "critico-714" }),
    (e) => e.code === "SEPARACAO_VIOLADA",
  );
  // A saida (a) NAO entrou: `cancelada` nao esta em EXIGEM_ATOR, e a aresta direta abriria
  // cancelamento sem ator registrado num estado que ja teve julgamento.
  await assert.rejects(
    () => transitionTask(root, "T-714", "cancelada", { reason: "atalho", ator: "critico-714" }),
    (e) => e.code === "INVALID_TRANSITION",
  );
  // Porta 3 continua valendo na aresta nova. ANTES da mudanca, aqui vinha INVALID_TRANSITION.
  await assert.rejects(
    () => transitionTask(root, "T-714", "bloqueada", { reason: "sem achado", ator: "critico-714" }),
    (e) => { assert.equal(e.code, "BLOQUEIO_SEM_ACHADO", `${e.code}: ${e.message}`); return true; },
  );
  escreverOportunidade(oportunidades, "OP-7142", "aberta");
  const motivo = "quem julgou nao pode montar; achado registrado em OP-7142";
  const saida = await transitionTask(root, "T-714", "bloqueada", { reason: motivo, ator: "critico-714", oportunidade: "OP-7142" });
  assert.equal(saida.state.status, "bloqueada");
  assert.equal(saida.event.payload.estado_anterior, "contexto_pendente");
  assert.equal(saida.event.payload.ator, "critico-714");
  assert.equal(saida.event.payload.motivo, motivo);
  assert.equal(saida.event.payload.oportunidade, "OP-7142");

  // Como em OP-081: o despertar seguinte entrega a tarefa ao diretor e nao oferece montagem.
  const r = await despertar({ root, ator: "diretor-715" });
  assert.equal(r.ordem.tarefa, "T-714");
  assert.equal(r.ordem.papel, "diretor");
  // Cancelar continua ato do diretor a partir de `bloqueada`, com motivo.
  await transitionTask(root, "T-714", "cancelada", { reason: "decisao do diretor: tarefa decomposta", ator: "diretor-715" });
  assert.equal(readTask(root, "T-714").state.status, "cancelada");
});

test("OP-354: em_conformidade bloqueia defeito externo somente com oportunidade", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op354-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-984", "Defeito formal externo a outbox", "exec-984");
    await transitionTask(root, "T-984", "em_revisao", { reason: "abre parecer", ator: "critico-984" });
    escreverParecer(raiz, "T-984", { severidade: "menor" });
    await transitionTask(root, "T-984", "em_conformidade", { reason: "merito julgado", ator: "critico-984" });

    await assert.rejects(
      () => transitionTask(root, "T-984", "bloqueada", { reason: "bundle invalido", ator: "integrador-984" }),
      (e) => e.code === "BLOQUEIO_SEM_ACHADO",
    );

    await transitionTask(root, "T-984", "bloqueada", {
      reason: "defeito formal vive no bundle, fora da escrita do executor",
      ator: "integrador-984", oportunidade: "OP-354",
    });
    assert.equal(readTask(root, "T-984").state.status, "bloqueada");
    const depois = selecionar(root, "outro-integrador").ordem;
    assert.equal(depois?.tarefa, "T-984", "o bloqueio continua visivel para destrave");
    assert.equal(depois?.papel, "diretor", "nao volta a consumir outra rodada de integrador");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-487: diretor pode registrar somente o achado exigido para bloquear", () => {
  const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "diretor.md"), "utf8");
  assert.match(papel, /Exceção estreita para bloqueio:[\s\S]+ordem recebida for de destravar[\s\S]+oportunidades\.js criar[\s\S]+BLOQUEIO_SEM_ACHADO/);
  assert.match(papel, /não autoriza o diretor a criar[\r\n]+oportunidades em nenhum outro caso/);
});

test("OP-378: bloqueio de pesquisa congelada nao esconde bloqueio operacional seguinte", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  for (const [id, oportunidade] of [["T-983", "OP-378"], ["T-984", "OP-101"]]) {
    await createTask(root, {
      id,
      title: id === "T-983" ? "Pesquisa nova congelada" : "Defeito operacional",
      role: "agente-cientifico",
      objective: "objeto de teste",
      instructions: "instrucoes de teste",
      morte: "falha se o despacho nao respeitar a causa do bloqueio",
    });
    await transitionTask(root, id, "contexto_pendente", { reason: "teste" });
    await transitionTask(root, id, "montando_contexto", { reason: "teste", ator: `montador-${id}` });
    await transitionTask(root, id, "bloqueada", { reason: "causa medida no teste", ator: "montador-teste", oportunidade });
  }

  const r = await despertar({ root, ator: "diretor-teste" });
  assert.equal(r.ordem.tarefa, "T-984");
  assert.equal(r.ordem.papel, "diretor");
  assert.ok(r.recusadas.some((x) => x.id === "T-983" && /OP-378/.test(x.motivo)));
});

test("OP-312: executor que tambem montou pode retomar devolvida sem afrouxar a primeira reivindicacao", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-985", "Retomada depois da devolucao", "agente-a", {
    montador: "agente-a",
    reivindicador: "agente-a",
  });
  await transitionTask(root, "T-985", "em_revisao", { reason: "merito", ator: "critico" });
  escreverParecer(raiz, "T-985", { severidade: "maior" });
  await transitionTask(root, "T-985", "em_conformidade", { reason: "merito julgado", ator: "critico" });
  await transitionTask(root, "T-985", "devolvida", { reason: "defeito formal", ator: "integrador" });

  const volta = await transitionTask(root, "T-985", "reivindicada", {
    reason: "executor original retoma o conserto",
    ator: "agente-a",
    claimTtlMs: 600_000,
  });
  assert.equal(volta.state.status, "reivindicada");
  await transitionTask(root, "T-985", "executando", { claimToken: volta.claimLease.token });
  fs.writeFileSync(path.join(root, "T-985", "outbox", "resultado.md"), "conserto formal aplicado pelo executor original");
  await transitionTask(root, "T-985", "resultado_entregue", { claimToken: volta.claimLease.token, ator: "agente-a" });

  // Aposentadoria do papel `montador-contexto` (2026-08-25): montar virou a etapa 0 de quem
  // executa, entao o MESMO ator monta, reivindica e executa a mesma tarefa, sem
  // SEPARACAO_VIOLADA e sem passar a pasta para ninguem. Era exatamente isto que a exclusao
  // `executor != montador` barrava, e era o handoff que deixava 12 tarefas paradas em
  // `contexto_pendente` contra zero em `contexto_pronto`.
  await entregar(root, "T-986", "Montador e executor sao o mesmo ator", "agente-solo", {
    montador: "agente-solo",
    reivindicador: "agente-solo",
  });
  assert.equal(readTask(root, "T-986").state.status, "resultado_entregue");
  const { selecionar } = require("../ferramentas/despertar.js");
  // O assert que importa e o `entregar` acima nao ter lancado: `agente-solo` montou,
  // reivindicou e executou a MESMA tarefa. A checagem abaixo so confirma que a selecao
  // tambem nao o recusa em nenhuma das faixas que ela cobre.
  const semColisao = selecionar(root, "agente-solo", { ignorarLease: true });
  assert.equal(semColisao.recusadas.some((x) => x.id === "T-986"), false, "nenhuma recusa sobrou contra quem montou e executou");
});

// A exclusao que ENTROU no lugar de `executor != montador`: montar e a etapa 0 de executar,
// logo quem esta barrado de executar esta barrado de montar — e barrado ja em
// `contexto_pronto`, nao um estado depois, quando o bundle ja estaria congelado pela escolha
// de quem julgou.
test("quem julgou a entrega nao monta o contexto do conserto", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-987", "Julgador nao remonta", "executor-987");
  await transitionTask(root, "T-987", "em_revisao", { reason: "merito", ator: "critico-987" });
  escreverParecer(raiz, "T-987", { severidade: "bloqueante" });
  await transitionTask(root, "T-987", "bloqueada", { reason: "achado bloqueante", ator: "critico-987", oportunidade: "OP-987" });
  await transitionTask(root, "T-987", "contexto_pendente", { reason: "reescopada pelo diretor" });
  await transitionTask(root, "T-987", "montando_contexto", { reason: "remontar", ator: "executor-987" });
  // Recongela a prova: `tarefa.md` e projecao da cadeia, e cada transicao a reescreve --
  // sem isto a porta do bundle dispara antes da porta de separacao, e o teste mede a errada.
  recongelarProva(root, "T-987");
  await assert.rejects(
    transitionTask(root, "T-987", "contexto_pronto", { ator: "critico-987" }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /montar e o passo 0 de executar/.test(e.message),
  );
  // O executor da volta anterior, ao contrario, PODE remontar: refazer o proprio trabalho
  // nao e julga-lo, e barra-lo aqui devolveria a livelock que a aposentadoria eliminou.
  const remontada = await transitionTask(root, "T-987", "contexto_pronto", { ator: "executor-987" });
  assert.equal(remontada.state.status, "contexto_pronto");
});

// OP-466: abrir o degrau e BLOQUEA-LO podem ser atos de pessoas diferentes. A guarda antiga
// lembrava apenas de quem entrou em `em_revisao`; o segundo critico desaparecia da memoria e
// recebia o conserto do bloqueio que ele proprio sustentou.
test("OP-466: quem bloqueia partindo de em_revisao nao executa o proprio veredito", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-742", "Bloqueador distinto do abridor", "executor-742");
  await transitionTask(root, "T-742", "em_revisao", { reason: "abre merito", ator: "critico-abre" });
  await transitionTask(root, "T-742", "bloqueada", {
    reason: "outro critico sustenta o bloqueio", ator: "critico-bloqueia", oportunidade: "OP-742",
  });
  await transitionTask(root, "T-742", "contexto_pendente", { reason: "diretor reescopa" });

  const ordem = selecionar(root, "critico-bloqueia");
  assert.ok(ordem.recusadas.some((r) => r.id === "T-742" && /ator_bloqueio_merito/.test(r.motivo)));
  await assert.rejects(
    transitionTask(root, "T-742", "montando_contexto", { ator: "critico-bloqueia" }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /julgou esta tarefa/.test(e.message),
  );
  await transitionTask(root, "T-742", "montando_contexto", { ator: "executor-742" });
  assert.equal(readTask(root, "T-742").state.status, "montando_contexto");
});

// Os OUTROS TRES julgadores. Uma revisao por mutacao mostrou que trocar
// `julgadoresDaEntrega` por `criticoAbriu` em `exigirSeparacao` deixava a suite inteira
// verde: o unico ator testado tinha entrado em `em_revisao`, e os termos de OP-219 (quem
// FECHA o merito), OP-077 (quem DEVOLVE) e OP-354 (quem BLOQUEIA pelo rito) nao eram
// exercitados por ninguem.
test("nenhum dos quatro julgadores monta: quem abre, quem fecha, quem devolve, quem bloqueia", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-988", "Quatro julgadores distintos", "exec-988");
  await transitionTask(root, "T-988", "em_revisao", { reason: "abre merito", ator: "critico-abre" });
  escreverParecer(raiz, "T-988", { severidade: "menor" });
  await transitionTask(root, "T-988", "em_conformidade", { reason: "fecha merito", ator: "critico-fecha" });
  await transitionTask(root, "T-988", "devolvida", { reason: "defeito formal", ator: "integrador-devolve" });
  await transitionTask(root, "T-988", "bloqueada", { reason: "o defeito nao cabe nesta tarefa", ator: "diretor-988", oportunidade: "OP-988" });
  await transitionTask(root, "T-988", "contexto_pendente", { reason: "reescopada" });

  // A porta que importa e `montando_contexto`: e ali que o bundle e de fato congelado, e
  // `contexto_pronto` e so a assinatura. Barrar apenas na assinatura deixaria o julgador
  // escolher todas as fontes e pedir a um terceiro que carimbasse.
  for (const julgador of ["critico-abre", "critico-fecha", "integrador-devolve"]) {
    await assert.rejects(
      transitionTask(root, "T-988", "montando_contexto", { ator: julgador }),
      (e) => e.code === "SEPARACAO_VIOLADA",
      `${julgador} julgou e nao pode montar`,
    );
  }
  await transitionTask(root, "T-988", "montando_contexto", { ator: "exec-988" });
  recongelarProva(root, "T-988");
  // Assinatura de terceiro tambem nao: quem assina `contexto_pronto` e quem montou, ou a
  // proveniencia da selecao de fontes — unico controle que restou no lugar da separacao —
  // grava o ator errado.
  await assert.rejects(
    transitionTask(root, "T-988", "contexto_pronto", { ator: "outro-qualquer" }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /esta assinando por ele/.test(e.message),
  );
  await transitionTask(root, "T-988", "contexto_pronto", { ator: "exec-988" });
  assert.equal(readTask(root, "T-988").state.status, "contexto_pronto");
});

// `montando_contexto` era a unica faixa de trabalho sem NENHUMA expiracao: a lease de
// mutacao nao cobre o intervalo entre transicoes e a claim lease so nasce em `reivindicada`.
// Dono morto = pasta presa para sempre. T-078 ficou assim desde 2026-08-25.
test("OP-523/OP-524: montagem expirada reatribui posse uma vez e preserva a assinatura", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  const { MONTAGEM_TTL_MS, selecionar } = require("../ferramentas/despertar.js");
  await createTask(root, { id: "T-310", title: "Montagem abandonada", role: "agente-cientifico", objective: "o", instructions: "i", morte: "falha se a pasta ficar presa" });
  await transitionTask(root, "T-310", "contexto_pendente", { reason: "f" });
  const entrada = await transitionTask(root, "T-310", "montando_contexto", { ator: "dono-morto" });
  const inicio = Date.parse(entrada.event.at);

  // Dentro do TTL a posse vale: um segundo ator nao rouba a pasta de quem talvez esteja nela.
  const cedo = selecionar(root, "outro", { agora: new Date(inicio + MONTAGEM_TTL_MS - 60_000).toISOString() });
  assert.match(cedo.recusadas.find((x) => x.id === "T-310").motivo, /montagem em curso por dono-morto/);

  // Passado o TTL, a tarefa volta a ser oferecida — e o dono original continua elegivel.
  const tarde = new Date(inicio + MONTAGEM_TTL_MS + 60_000).toISOString();
  const depois = selecionar(root, "outro", { agora: tarde });
  assert.equal(depois.ordem.tarefa, "T-310");
  assert.equal(depois.ordem.papel, "agente-cientifico");
  assert.equal(depois.ordem.proximo_estado, "montando_contexto", "retomada precisa escrever a nova posse");
  assert.equal(selecionar(root, "dono-morto", { agora: tarde }).ordem.tarefa, "T-310", "expirar nao expulsa o dono");

  // Reservar a retomada emite uma reentrada atomica. A projecao passa a apontar para quem
  // efetivamente retomou, e um terceiro dentro da janela ja nao recebe a mesma pasta.
  const retomada = await despertar({ root, ator: "novo-dono", reservar: true, agora: tarde });
  assert.equal(retomada.ordem.proximo_estado, "montando_contexto");
  const projetada = listTasks(root).find((x) => x.id === "T-310");
  assert.equal(projetada.ator_montagem_em_curso, "novo-dono");
  assert.equal(projetada.inicio_montagem_em_curso, tarde);
  const terceiro = selecionar(root, "terceiro", { agora: new Date(Date.parse(tarde) + 60_000).toISOString() });
  assert.notEqual(terceiro.ordem?.tarefa, "T-310", "terceiro nao recebe a montagem retomada");
  assert.match(terceiro.recusadas.find((x) => x.id === "T-310").motivo, /montagem em curso por novo-dono/);

  // A assinatura continua estrita, mas agora reconhece o retomador legitimo. Bundle minimo
  // satisfaz as portas sem apagar nenhum arquivo parcial que ja existisse.
  const dir = path.join(root, "T-310"), bundle = path.join(dir, "bundle");
  const contexto = "---\nid: op523:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
  fs.writeFileSync(path.join(bundle, "manifesto.md"), "---\nid: op523:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: T-310\n---\n");
  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: op523:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256(Buffer.from(contexto))}\n---\n`);
  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: op523:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n");
  await assert.rejects(
    transitionTask(root, "T-310", "contexto_pronto", { ator: "terceiro" }),
    (e) => e.code === "SEPARACAO_VIOLADA" && /novo-dono montou/.test(e.message),
    "janela viva continua barrando carimbo de terceiro",
  );
  await transitionTask(root, "T-310", "contexto_pronto", { ator: "novo-dono" });

  // Expirar nao apagou nada, e a tarefa saiu da armadilha pela porta normal.
  assert.equal(readTask(root, "T-310").state.status, "contexto_pronto");
});

// Sem teto, `agente-cientifico` recebia 109 oportunidades coladas em toda ordem. Lista que
// ninguem le nao roteia nada — mas truncar em silencio e proibido pela mesma razao que um
// bundle truncado: produz trabalho que parece completo e nao e.
test("a ordem cabe 12 oportunidades e DIZ quantas ficaram de fora", (t) => {
  const raiz = temporaryRoot(t);
  const { TETO_OPORTUNIDADES_NA_ORDEM, oportunidadesDaOrdemComTeto } = require("../ferramentas/despertar.js");
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  const escrever = (n, papelAlvo) => fs.writeFileSync(
    path.join(ops, `OP-${String(n).padStart(3, "0")}-x.md`),
    `---
id: OP-${String(n).padStart(3, "0")}
tipo_documento: investigacao.oportunidade
estado: aberta
papel_alvo: ${papelAlvo}
---

# OP-${String(n).padStart(3, "0")} — titulo

corpo.
`,
  );
  // 20 declaradas para o papel, e 5 declaradas para outro: as 5 nao entram de jeito nenhum.
  for (let i = 1; i <= 20; i += 1) escrever(i, "agente-cientifico");
  for (let i = 90; i <= 94; i += 1) escrever(i, "revisor-critico");

  const r = oportunidadesDaOrdemComTeto("agente-cientifico", null, raiz);
  assert.equal(r.oportunidades.length, TETO_OPORTUNIDADES_NA_ORDEM);
  assert.equal(r.oportunidades_omitidas.quantas, 20 - TETO_OPORTUNIDADES_NA_ORDEM);
  assert.equal(r.oportunidades_omitidas.de, 20, "o total nao pode sumir junto com as omitidas");
  assert.match(r.oportunidades_omitidas.como_ver_todas, /oportunidades\.js listar --papel-alvo agente-cientifico --estado aberta/);
  // Ordem estavel e com o sinal declarado na frente.
  assert.deepEqual(r.oportunidades.map((o) => o.id), Array.from({ length: 12 }, (_, i) => `OP-${String(i + 1).padStart(3, "0")}`));

  // Abaixo do teto nao existe campo de omissao: ausencia de ruido e parte do contrato.
  assert.equal(oportunidadesDaOrdemComTeto("revisor-critico", null, raiz).oportunidades_omitidas, undefined);
});

// O comando que a ordem indica tem de existir e de mostrar O RESTO daquela ordem, nao o
// arquivo inteiro com as encerradas junto. Roda o CLI de verdade, copiado para uma raiz
// temporaria: `projectRoot()` e fixo em `__dirname/../..`, entao a copia E o jeito de
// apontar a ferramenta para outro parque.
test("listar filtra por papel-alvo e estado, e traduz papel aposentado", (t) => {
  const raiz = temporaryRoot(t);
  const ferramentas = path.join(raiz, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  const escrever = (id, estado, papelAlvo) => fs.writeFileSync(
    path.join(ops, `${id}-x.md`),
    `---
id: ${id}
tipo_documento: investigacao.oportunidade
tipo: defeito
estado: ${estado}
origem: teste
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-26
estado_documental: ativo
papel_alvo: ${papelAlvo}
---

# ${id} — titulo

corpo.
`,
  );
  escrever("OP-801", "aberta", "agente-cientifico");
  escrever("OP-802", "encerrada", "agente-cientifico");
  escrever("OP-803", "aberta", "montador-contexto");
  escrever("OP-804", "aberta", "diretor");

  const r = spawnSync(process.execPath, [path.join(ferramentas, "oportunidades.js"), "listar", "--papel-alvo", "agente-cientifico", "--estado", "aberta"], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  /*
  const ids = r.stdout.split(/\r?\n/).filter((l) => l.startsWith("OP-")).map((l) => l.slice(0, 6)).sort();
  */
  const ids = r.stdout.split(/\r?\n/).filter((l) => l.startsWith("OP-")).map((l) => l.slice(0, 6)).sort();
  assert.deepEqual(ids, ["OP-801", "OP-803"], "a aposentada traduz para o papel que a absorveu; a encerrada e a de outro papel ficam fora");
  assert.match(r.stdout, /2 oportunidade\(s\) \(papel-alvo=agente-cientifico, estado=aberta\)/);

  // Sem filtro, o comando continua listando tudo — o filtro e opcional, nao um novo padrao.
  const todas = spawnSync(process.execPath, [path.join(ferramentas, "oportunidades.js"), "listar"], { encoding: "utf8" });
  /*
  assert.equal(todas.stdout.split(/\r?\n/).filter((l) => l.startsWith("OP-")).length, 4);
  */
  assert.equal(todas.stdout.split(/\r?\n/).filter((l) => l.startsWith("OP-")).length, 4);
});

// O portao de papel aposentado era igualdade de string crua, e tres grafias passavam por
// ele. `aposentados/montador-contexto` era a pior: desde que o cemiterio virou diretorio de
// verdade, `oportunidades.js` encontrava o arquivo com `existsSync`, a OP nascia apontando
// para um papel morto, e `planejar` cunhava uma tarefa VIVA com ele.
test("papel aposentado nao entra por variacao de grafia nem por caminho", async (t) => {
  const root = path.join(temporaryRoot(t), "tarefas");
  for (const grafia of ["montador-contexto", "Montador-Contexto", "aposentados/montador-contexto", " montador-contexto "]) {
    await assert.rejects(
      createTask(root, { id: "T-300", title: "t", role: grafia, objective: "o", instructions: "i", morte: "falha se o papel morto entrar" }),
      (e) => e.code === "PAPEL_APOSENTADO",
      `grafia recusada: ${JSON.stringify(grafia)}`,
    );
  }
  const { resolverPapel } = require("../ferramentas/papeis.js");
  assert.equal(resolverPapel("aposentados/montador-contexto"), "agente-cientifico");
  assert.equal(resolverPapel("agente-cientifico"), "agente-cientifico", "papel vivo passa intacto");
});

// OP-354: quem sai por `em_conformidade -> bloqueada` julgou o rito e nomeou o defeito. Ate
// 2026-08-26 ele nao era registrado como julgador em lugar nenhum, e o fluxo lhe oferecia
// montar e executar o conserto do defeito que ele mesmo apontou.
test("quem bloqueou pelo rito tambem nao monta o conserto", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  await entregar(root, "T-989", "Bloqueio pelo rito", "exec-989");
  await transitionTask(root, "T-989", "em_revisao", { reason: "abre merito", ator: "critico-989" });
  escreverParecer(raiz, "T-989", { severidade: "menor" });
  await transitionTask(root, "T-989", "em_conformidade", { reason: "merito julgado", ator: "critico-989" });
  await transitionTask(root, "T-989", "bloqueada", { reason: "defeito no bundle, fora da outbox", ator: "integrador-989", oportunidade: "OP-989" });
  await transitionTask(root, "T-989", "contexto_pendente", { reason: "reescopada" });
  await assert.rejects(
    transitionTask(root, "T-989", "montando_contexto", { ator: "integrador-989" }),
    (e) => e.code === "SEPARACAO_VIOLADA",
  );
  await transitionTask(root, "T-989", "montando_contexto", { ator: "exec-989" });
  assert.equal(readTask(root, "T-989").state.status, "montando_contexto");
});

test("OP-221, OP-241, OP-338, OP-383, OP-387, OP-390, OP-413 e OP-454: separacao sem barrar o executor original", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const { selecionar } = require("../ferramentas/despertar.js");

  // Dois criticos diferentes ocupam os dois degraus de merito. Quem FECHOU o degrau era o
  // termo ausente de OP-383, tanto no roteador quanto na transicao.
  await entregar(root, "T-973", "Separacao persistente depois da devolucao", "exec-973");
  await transitionTask(root, "T-973", "em_revisao", { reason: "abre merito", ator: "critico-abre-973" });
  escreverParecer(raiz, "T-973", { severidade: "menor" });
  await transitionTask(root, "T-973", "em_conformidade", { reason: "fecha merito", ator: "critico-fecha-973" });
  await transitionTask(root, "T-973", "devolvida", { reason: "defeito formal a consertar", ator: "integrador-973" });

  const recusadaNaDevolucao = selecionar(root, "critico-fecha-973");
  assert.match(recusadaNaDevolucao.recusadas.find((x) => x.id === "T-973").motivo, /ator_merito/);
  await assert.rejects(
    () => transitionTask(root, "T-973", "reivindicada", { ator: "critico-fecha-973", claimTtlMs: 600_000 }),
    (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
  );

  // Um terceiro ator da o hop para `reivindicada`. Isso nao apaga a propriedade: a faixa
  // abandonada recusa o julgador, e a maquina recusa tambem se ele adquirir uma nova lease.
  const hop = await transitionTask(root, "T-973", "reivindicada", { ator: "hop-973", claimTtlMs: 600_000 });
  const recusadaAposHop = selecionar(root, "critico-fecha-973", { ignorarLease: true });
  assert.match(recusadaAposHop.recusadas.find((x) => x.id === "T-973").motivo, /ator_merito/);
  const ordemElegivel = selecionar(root, "exec-973", { ignorarLease: true });
  assert.equal(ordemElegivel.ordem.tarefa, "T-973");
  assert.match(ordemElegivel.ordem.porque, /conserto formal ja reivindicado/);

  releaseLease(path.join(root, "T-973", "lease"), hop.claimLease.token);
  const leaseDoCritico = await acquireLease(path.join(root, "T-973", "lease"), { owner: "critico-fecha-973", ttlMs: 600_000 });
  await assert.rejects(
    () => transitionTask(root, "T-973", "executando", { claimToken: leaseDoCritico.token }),
    (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
  );
  releaseLease(path.join(root, "T-973", "lease"), leaseDoCritico.token);
  const leaseDoExecutor = await acquireLease(path.join(root, "T-973", "lease"), { owner: "exec-973", ttlMs: 600_000 });
  await transitionTask(root, "T-973", "executando", { claimToken: leaseDoExecutor.token });
  assert.equal(readTask(root, "T-973").state.status, "executando");

  // OP-390: bloquear e remontar leva a tarefa outra vez por `contexto_pronto`. O critico
  // continua excluido mesmo que a aresta corrente ja nao seja `devolvida -> reivindicada`.
  await entregar(root, "T-974", "Separacao depois de bloqueio e remontagem", "exec-antigo-974");
  await transitionTask(root, "T-974", "em_revisao", { reason: "parecer bloqueante", ator: "critico-974" });
  await transitionTask(root, "T-974", "bloqueada", { reason: "defeito externo", ator: "critico-974", oportunidade: "OP-390" });
  await transitionTask(root, "T-974", "contexto_pendente", { reason: "reescopo pelo diretor", ator: "diretor-974" });
  const montagemAoExecutor = selecionar(root, "exec-antigo-974");
  // ANTES de 2026-08-25 esta linha exigia recusa por `ator_entrega`: o executor da volta 1
  // nao podia remontar. Com a montagem virando etapa 0 de quem executa, remontar o proprio
  // conserto passou a ser o trabalho dele — a recusa aqui deixaria a tarefa sem quem a
  // movesse, que e a livelock de sempre. Quem continua barrado e o CRITICO, logo abaixo.
  assert.equal(montagemAoExecutor.recusadas.some((x) => x.id === "T-974" && /ator_entrega/.test(x.motivo)), false);
  assert.equal(montagemAoExecutor.ordem.tarefa, "T-974");
  assert.equal(montagemAoExecutor.ordem.papel, "agente-cientifico");
  const montagemAoCritico = selecionar(root, "critico-974");
  assert.match(montagemAoCritico.recusadas.find((x) => x.id === "T-974").motivo, /ator_revisao/);
  await transitionTask(root, "T-974", "montando_contexto", { ator: "exec-antigo-974" });
  const dir974 = path.join(root, "T-974"), contexto974 = fs.readFileSync(path.join(dir974, "bundle", "contexto.md"));
  fs.copyFileSync(path.join(dir974, "tarefa.md"), path.join(dir974, "bundle", "tarefa.md"));
  fs.writeFileSync(path.join(dir974, "bundle", "prova-contexto.md"), `---\nid: b:prova-r2\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256(fs.readFileSync(path.join(dir974, "tarefa.md")))}\ncontexto_sha256: ${sha256(contexto974)}\n---\n`);
  // O critico nao monta: a exclusao mudou de porta, de `reivindicada` para `contexto_pronto`.
  await assert.rejects(
    () => transitionTask(root, "T-974", "contexto_pronto", { ator: "critico-974" }),
    (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
  );
  await transitionTask(root, "T-974", "contexto_pronto", { ator: "exec-antigo-974" });
  const contextoAoCritico = selecionar(root, "critico-974");
  assert.match(contextoAoCritico.recusadas.find((x) => x.id === "T-974").motivo, /ator_revisao/);
  const tentativas974 = fs.readFileSync(path.join(root, "T-974", "tentativas.jsonl"), "utf8");
  assert.match(tentativas974, /"ator":"critico-974".*"estado":"contexto_pronto".*"recusa":true/);
  await assert.rejects(
    () => transitionTask(root, "T-974", "reivindicada", { ator: "critico-974", claimTtlMs: 600_000 }),
    (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
  );
  const ordemDoExecutorOriginal = selecionar(root, "exec-antigo-974");
  assert.equal(ordemDoExecutorOriginal.ordem.tarefa, "T-974");
  assert.equal(ordemDoExecutorOriginal.ordem.papel, "agente-cientifico");
  const novaExecucao = await transitionTask(root, "T-974", "reivindicada", { ator: "exec-antigo-974", claimTtlMs: 600_000 });
  assert.equal(novaExecucao.state.status, "reivindicada");
  // OP-454: `ator_devolucao` e sempre colecao. T-974 foi bloqueada e remontada, mas nunca
  // passou por `devolvida`; `[]` nao pode acionar o texto que manda procurar essa transicao.
  const ordemSemDevolucao = selecionar(root, "integrador-973", { ignorarLease: true });
  assert.equal(ordemSemDevolucao.ordem.tarefa, "T-974");
  // OP-376: o texto nao afirma mais "antes de a execucao comecar" (ausencia de transicao nao
  // prova ausencia de processo vivo); passou a dizer "sem transicao registrada".
  assert.match(ordemSemDevolucao.ordem.porque, /^reivindicada sem transicao registrada apos a lease expirar/);
});

test("diretor nao recebe o bloqueio vigente que ele proprio produziu", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas");
  for (const [id, ator] of [["T-987", "ator-a"], ["T-988", "ator-b"]]) {
    await createTask(root, { id, title: `Bloqueio ${id}`, role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se o conflito de papel for servido" });
    await transitionTask(root, id, "contexto_pendente", { reason: "teste" });
    await transitionTask(root, id, "montando_contexto", { reason: "teste", ator });
    await transitionTask(root, id, "bloqueada", { reason: "bloqueio de teste", ator, oportunidade: "OP-101" });
  }
  const r = await despertar({ root, ator: "ator-a" });
  assert.equal(r.ordem.tarefa, "T-988");
  assert.ok(r.recusadas.some((x) => x.id === "T-987" && /proprio reescopo/.test(x.motivo)));
});

test("OP-378 aberta ativa a restricao de despacho de pesquisa", (t) => {
  const raiz = temporaryRoot(t), tarefas = path.join(raiz, "research", "tarefas"), oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(tarefas, { recursive: true });
  fs.mkdirSync(oportunidades, { recursive: true });
  const arquivo = path.join(oportunidades, "OP-378-congelamento.md");
  fs.writeFileSync(arquivo, "---\nid: OP-378\nestado: aberta\n---\n");
  const { congelamentoPesquisaAtivo } = require("../ferramentas/despertar.js");
  assert.equal(congelamentoPesquisaAtivo(tarefas), true);
  fs.writeFileSync(arquivo, "---\nid: OP-378\nestado: encerrada\n---\n");
  assert.equal(congelamentoPesquisaAtivo(tarefas), false);
});

test("OP-434: congelamento barra estoque de pesquisa e preserva plataforma", async (t) => {
  const raiz = temporaryRoot(t), tarefas = path.join(raiz, "research", "tarefas"), oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  const sentinela = path.join(oportunidades, "OP-378-congelamento.md");
  fs.writeFileSync(sentinela, "---\nid: OP-378\nestado: aberta\n---\n");
  await createTask(tarefas, { id: "T-434", title: "pesquisa preexistente", role: "agente-cientifico", objective: "pesquisar", instructions: "pesquisar", classe: "pesquisa", morte: "nao deve ser despachada durante o congelamento" });
  await createTask(tarefas, { id: "T-435", title: "conserto operacional", role: "agente-cientifico", objective: "consertar", instructions: "consertar", classe: "plataforma", morte: "falha se o conserto nao for servido" });
  for (const id of ["T-434", "T-435"]) await transitionTask(tarefas, id, "contexto_pendente");

  const congelada = selecionar(tarefas, "agente-operacional");
  assert.equal(congelada.ordem.tarefa, "T-435");
  assert.match(congelada.recusadas.find((x) => x.id === "T-434").motivo, /pesquisa congelada por OP-378/);

  fs.writeFileSync(sentinela, "---\nid: OP-378\nestado: encerrada\n---\n");
  const liberada = selecionar(tarefas, "agente-operacional");
  assert.equal(liberada.ordem.tarefa, "T-434", "encerrar a sentinela volta a liberar o estoque");
});

// OP-099 retirou o `return` que escondia a fila; OP-514 completou o conserto: a contagem de
// ordens servidas nao substitui as guardas de elegibilidade nem transforma trabalho normal
// em ordem de diretor. A candidata prioritaria continua sendo servida, agora no papel real.
test("OP-099/OP-514: historico sem progresso nao vira ordem impossivel de diretor", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op099-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-996", "primeira, vai virar muro", "exec-996");
    await transitionTask(root, "T-996", "em_revisao", { reason: "revisao", ator: "critico-996", at: "2026-08-15T10:00:00Z" });
    await entregar(root, "T-997", "segunda, deve ser servida depois do muro", "exec-997");
    await transitionTask(root, "T-997", "em_revisao", { reason: "revisao", ator: "critico-997", at: "2026-08-15T11:00:00Z" });

    // OP-358 impede agora que dois despertares criem este muro em degrau de veredito.
    // Mantemos o fixture historico direto no ledger para testar a responsabilidade propria
    // de OP-099: se um muro ja existir, ele nao pode esconder a candidata seguinte.
    fs.writeFileSync(path.join(root, "T-996", "tentativas.jsonl"), [
      JSON.stringify({ ator: "a1", estado: "em_revisao" }),
      JSON.stringify({ ator: "a2", estado: "em_revisao" }),
      "",
    ].join("\n"));

    // Dois nomes no historico nao provam que a aresta atual esteja bloqueada. O terceiro
    // recebe T-996 no papel real e ve a telemetria; T-997 nao precisa furar a prioridade.
    const r3 = await despertar({ root, ator: "a3" });
    assert.equal(r3.ordem.tarefa, "T-996");
    assert.equal(r3.ordem.papel, "revisor-critico");
    assert.deepEqual(r3.ordem.tentativas_sem_progresso, ["a1", "a2"]);
    assert.ok(!r3.recusadas.some((r) => r.id === "T-996"), "tarefa elegivel nao e recusada por telemetria");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// OP-070 (medido em T-035): `preparar-linhagem.js --destino` grava, por documento preparado em
// `linhagens/<pfx>/<ID>.md`, um SEGUNDO arquivo — o `.log.md` que `historico-de-arquivo.md`
// exige — por `fs` direto, sem nunca consultar `validateOutboxWrite`. A allowlist so listava o
// primeiro. Reproduzido ANTES do conserto: `validate-outbox` contra
// `research/tarefas/T-035/bundle` aceitava `linhagens/gea/GEA-01-hipotese-espectral-aneis.md` e
// negava `linhagens/gea/GEA-01-hipotese-espectral-aneis.log.md` do MESMO documento
// (`[OUTBOX_DENIED] Saida nao autorizada`) — nada barrava a escrita real, so quem conferisse
// depois notava a divergencia.
test("OP-070: planContext deriva o companheiro .log.md de cada linhagens/<pfx>/<id>.md como outbox_opcional", async (t) => {
  const root = temporaryRoot(t), tasks = path.join(root, "tarefas");
  const created = await createTask(tasks, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-971", title: "Companheiro de log na outbox", objective: "Medir OP-070.", role: "agente-cientifico", instructions: "Monte o contexto." });
  const taskDir = created.directory;
  const planned = planContext({ taskDir, projectRoot: PROJECT_ROOT, entities: [], includeCore: false, outbox: ["resultado.md", "linhagens/tst/TST-01-exemplo.md"] });
  const manifest = fs.readFileSync(planned.output, "utf8");
  // A lista tambem traz `propostas.md`, que vem da allowlist do papel `agente-cientifico`
  // (§9.5). O que este teste mede e o companheiro DERIVADO da linhagem, entao ancora nele.
  assert.match(manifest, /^outbox_opcional: \[.*\blinhagens\/tst\/TST-01-exemplo\.log\.md\]$/m);
  const bundle = mountContext({ taskDir, projectRoot: PROJECT_ROOT, manifestPath: planned.output });
  assert.equal(validateOutboxWrite(bundle.output, "linhagens/tst/TST-01-exemplo.md"), path.join(taskDir, "outbox", "linhagens", "tst", "TST-01-exemplo.md"));
  assert.equal(validateOutboxWrite(bundle.output, "linhagens/tst/TST-01-exemplo.log.md"), path.join(taskDir, "outbox", "linhagens", "tst", "TST-01-exemplo.log.md"));
  assert.throws(() => validateOutboxWrite(bundle.output, "linhagens/tst/TST-01-exemplo.terceiro.md"), /nao autorizada/, "so os dois caminhos previstos entram, nenhum terceiro");
});

// OP-095 (medido em T-041, refeito em 2026-08-15): `mountContext` somava `ownershipSource.bytes`
// — `propriedade.md` INTEIRO — ao teto de 1.000.000 B, mas o conteudo desse arquivo nunca e
// escrito em artefato nenhum do bundle: so o sha256 dele vira `manifesto_propriedade_sha256`
// em `prova-contexto.md`. Reproduzido ANTES do conserto (formula antiga reconstruida): com
// `propriedade.md` real em 181.935 B, um bundle minimo cobrava esses 181.935 B do teto sem
// entregar um byte deles ao executor, e o numero crescia por rotina de outras tarefas, nao
// pelo lote da tarefa que estava sendo montada.
test("OP-095: crescimento de propriedade.md nao move totalBytes, so o hash-pin muda", async (t) => {
  const f = await fixture(t);
  const before = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  fs.rmSync(path.join(f.taskDir, "bundle"), { recursive: true, force: true });
  fs.appendFileSync(f.ownership, `\n<!-- enchimento de teste OP-095: ${"x".repeat(50_000)} -->\n`);
  const after = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  assert.equal(after.totalBytes, before.totalBytes, "50.000 B a mais em propriedade.md nao podem mover totalBytes: o conteudo dele nunca e entregue no bundle");
  const proof = fs.readFileSync(path.join(after.output, "prova-contexto.md"), "utf8");
  assert.match(proof, /manifesto_propriedade_sha256: [0-9a-f]{64}/);
});

test("OP-071: criado_em do preparado data o ato de preparacao, nao a origem, e a divergencia fica explicita no bloco de citacao", () => {
  const { prepararUm } = require("../ferramentas/preparar-linhagem.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op071-"));
  try {
    // Origem COM front matter datado: media se a ferramenta preserva a data da origem ou
    // sempre carimba a data da migracao. `T-035` mediu o caso sem front matter; rodar
    // tambem com front matter mostra que o defeito e mais largo do que "so origem sem
    // front matter" — a ferramenta sobrescreve nos dois casos.
    const origem = path.join(raiz, "origem.md");
    fs.writeFileSync(origem, "---\ncriado_em: 2020-01-01\n---\n\n# Hipotese\n\nCorpo.\n");
    const rel = path.relative(PROJECT_ROOT, origem).split(path.sep).join("/");
    const r = prepararUm("OP071", rel, "sintese.nota_tecnica", raiz, "2026-08-15", "OP071-teste", "arquiteto");
    const texto = fs.readFileSync(path.join(raiz, `${r.id}.md`), "utf8");
    // So o FRONT MATTER do preparado (antes do corpo verbatim, que copia a origem
    // inteira e legitimamente contem "criado_em: 2020-01-01" dentro do texto citado).
    const frontMatter = texto.slice(0, texto.indexOf("\n---\n", 4));

    assert.match(frontMatter, /criado_em: 2026-08-15/, "a data da MIGRACAO carimba o front matter, nao a data da origem (2020-01-01)");
    assert.doesNotMatch(frontMatter, /criado_em: 2020-01-01/, "confirma que a origem nao e consultada no front matter do preparado");
    // A divergencia entre "quando o artefato preparado nasceu" e "quando o original foi
    // escrito" tem de ficar explicita no bloco de citacao, senao quem le so o cabecalho
    // ordena os fatos errado (T-035, RC-T-035 achado 5).
    assert.match(texto, /criado_em.*atualizado_em.*datam esta prepara[çc][ãa]o, n[ãa]o a origem legada/i);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-075: transcricao de cabecalho acumula o paragrafo inteiro ate a linha em branco, nao so a primeira linha fisica", () => {
  const { transcrever } = require("../ferramentas/preparar-linhagem.js");
  // Caso medido em T-037: o legado quebra linha por LARGURA, e a frase que liga o
  // documento ao modo de falha de R-13 ("Promovido a R3 como identidade global.") ficava
  // na segunda linha fisica do mesmo paragrafo, descartada sem marca de elisao.
  const origem = "## Status\n\nComposicao de elos R3 auditados isoladamente, com lema de\nparidade interno novo. Promovido a R3 como identidade global.\n";
  assert.deepEqual(
    transcrever(origem),
    ["Status: Composicao de elos R3 auditados isoladamente, com lema de paridade interno novo. Promovido a R3 como identidade global."],
  );
  // Regressao do caso ja coberto: paragrafo de uma linha so continua exatamente igual.
  assert.deepEqual(transcrever("## Status\n\nTeoria (R2 — Promissora)"), ["Status: Teoria (R2 — Promissora)"]);
});

test("OP-079: quando o rotulo casa sem valor na mesma linha, a transcricao busca o valor no bloco cercado logo abaixo", () => {
  const { transcrever } = require("../ferramentas/preparar-linhagem.js");
  // Caso real de T-038: `auditoria_promocao_s512_c3_k5_v1.md` tem o rotulo `Status:`
  // sozinho na linha 78, linha em branco na 79, e o valor `status: PASSOU` dentro de uma
  // cerca ```txt``` que abre na 80 e fecha na 82 — alem do teto de 80 linhas que a
  // varredura de rotulos usa, entao o lookahead da cerca precisa da FONTE INTEIRA, nao
  // so das 80 linhas capadas, senao o mesmo defeito reaparece so nesta borda.
  const origem = fs.readFileSync(
    caminhoLegado(PROJECT_ROOT, "labs", "sato_tate_vertical_cliques", "teorias", "auditoria_promocao_s512_c3_k5_v1.md"),
    "utf8",
  );
  const achados = transcrever(origem);
  assert.ok(achados.some((a) => a.includes("status: PASSOU")), "o valor dentro da cerca tem de aparecer, nao so o rotulo vazio");
  assert.ok(!achados.includes("Status:"), "o rotulo nao pode sobrar sozinho quando a cerca resolve o valor");

  // Caso CCL: rotulo e valor cercado sem repeticao de palavra na cerca.
  const c10 = "## X\n\nStatus:\n\n```text\nC10_ASSINATURA_HIPERPLANOS_OK\n```\n";
  assert.deepEqual(transcrever(c10), ["Status: C10_ASSINATURA_HIPERPLANOS_OK"]);
});

test("OP-158: transcreve nivel_rigor e status_global declarados dentro da mesma cerca", () => {
  const { transcrever } = require("../ferramentas/preparar-linhagem.js");
  const origem = [
    "Status: auditoria de rigor.",
    "Nivel de rigor: R1 documental com decisao de classificacao.",
    "Status do resultado:",
    "",
    "```txt",
    "nivel_rigor: R3 de contabilidade global, herdando blocos locais R3",
    "status_global: PASSOU",
    "```",
    "",
    "Status:",
    "",
    "```txt",
    "status: PASSOU",
    "```",
  ].join("\n");
  const achados = transcrever(origem);
  assert.ok(achados.includes("nivel_rigor: R3 de contabilidade global, herdando blocos locais R3"));
  assert.ok(achados.includes("status_global: PASSOU"));
  assert.ok(achados.includes("Status: status: PASSOU"), "a quinta declaracao nao pode ser expulsa pelo novo rotulo");
  assert.ok(!achados.includes("Status do resultado:"), "rotulo vazio nao deve reaparecer");
});

test("OP-552: escalada por esgotamento num degrau de veredito nao cunha lease em nome do pai, e o subator consegue reservar", async (t) => {
  // Medido em T-120: `--reservar` do PAI cunhava `lease_veredito` em seu proprio nome porque a
  // condicao de 1104 so olhava `ESTADOS_DE_VEREDITO.has(estado_atual)`, nunca `tipo_ordem`. A
  // ordem de escalada tem `proximo_estado: null` pela MESMA razao que um degrau de veredito
  // normal tem — e ai a lease nascia, e era ela mesma que recusava o subator que a ordem
  // mandou cunhar para aquele degrau.
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-820", "tarefa em degrau de veredito esgotado", "executor-820");
  await transitionTask(root, "T-820", "em_revisao", { reason: "abre merito", ator: "critico-820" });
  escreverParecer(raiz, "T-820", { ator: "critico-820" });
  await transitionTask(root, "T-820", "em_conformidade", { reason: "fecha merito", ator: "critico-820" });

  // Dois atores distintos barrados no MESMO estado (separacao), na visita corrente —
  // sintetizado direto no ledger, no mesmo padrao que o teste de esgotamento acima usa.
  fs.writeFileSync(path.join(root, "T-820", "tentativas.jsonl"), [
    JSON.stringify({ ator: "agente-1", estado: "em_conformidade", recusa: true }),
    JSON.stringify({ ator: "agente-2", estado: "em_conformidade", recusa: true }),
    "",
  ].join("\n"));

  // O PAI, que esta ENTRE os barrados, reserva: a ordem tem de ser a escalada diretorial, e
  // ela NAO pode cunhar lease de veredito em nome dele — e o defeito que fazia o subator ser
  // recusado pela lease do proprio pai.
  const pai = await despertar({ root, ator: "agente-1", reservar: true });
  assert.equal(pai.ordem.tarefa, "T-820");
  assert.equal(pai.ordem.papel, "diretor");
  assert.equal(pai.ordem.proximo_estado, null);
  assert.equal(pai.ordem.tipo_ordem, "escalada_esgotamento");
  assert.equal(pai.ordem.lease_veredito_token, undefined, "a ordem de escalada nao pode cunhar lease de veredito em nome do pai");
  assert.ok(!fs.existsSync(path.join(root, "T-820", "lease", "veredito")), "nenhum lease.md de veredito pode nascer deste --reservar");

  // O SUBATOR que a ordem manda cunhar reserva a MESMA tarefa: antes do conserto, a lease do
  // pai (que nao deveria existir) recusava com "veredito em curso por agente-1".
  const subator = pai.ordem.subator;
  assert.ok(subator, "a ordem de escalada tem de nomear o subator a cunhar");
  const filho = await despertar({ root, ator: subator, tarefa: "T-820", reservar: true });
  assert.ok(filho.ordem, "o subator tem de conseguir reservar a tarefa que a propria ordem do pai mandou destravar");
  assert.equal(filho.ordem.tarefa, "T-820");
  assert.ok(!filho.recusadas.some((x) => x.id === "T-820" && /veredito em curso/.test(x.motivo)), "nao pode ser recusado pela lease que o proprio pai nao deveria ter cunhado");
});

test("OP-552: degrau de veredito NORMAL (sem escalada) continua protegido pela lease", async (t) => {
  // A guarda que este conserto remove e so para `tipo_ordem: escalada_esgotamento`. Um
  // segundo ator tentando o MESMO degrau de veredito, sem esgotamento, ainda tem de ser
  // recusado pela lease do primeiro — senao dois atores julgam o mesmo merito ao mesmo tempo.
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-821", "tarefa em degrau de veredito normal", "executor-821");
  await transitionTask(root, "T-821", "em_revisao", { reason: "abre merito", ator: "critico-diferente" });
  escreverParecer(raiz, "T-821", { ator: "critico-diferente" });

  const primeiro = await despertar({ root, ator: "critico-a", reservar: true });
  assert.equal(primeiro.ordem.tarefa, "T-821");
  assert.notEqual(primeiro.ordem.tipo_ordem, "escalada_esgotamento");
  assert.ok(primeiro.ordem.lease_veredito_token, "degrau normal continua cunhando a lease");

  const segundo = await despertar({ root, ator: "critico-b" });
  assert.ok(
    segundo.recusadas.some((x) => x.id === "T-821" && /veredito em curso/.test(x.motivo)) || (segundo.ordem && segundo.ordem.tarefa !== "T-821"),
    "um segundo ator nao pode julgar o mesmo merito enquanto a lease do primeiro estiver viva",
  );
});

test("esgotamento: nao esconde a fila servivel, chega ao diretor e nao se realimenta", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-muro-diretor-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const morte = "criterio de teste: a asercao seguinte nao se sustenta";
  try {
    for (const id of ["T-800", "T-801"]) {
      await createTask(root, { morte, id, title: `tarefa ${id}`, role: "agente-cientifico", objective: "o", instructions: "i" });
      await transitionTask(root, id, "contexto_pendente", { reason: "f" });
    }
    // T-800 entra em montagem e passa a PERTENCER a `dono-da-montagem`: desde 2026-08-26 a
    // faixa exige ator, e so o dono a recebe de volta. T-801 fica em `contexto_pendente`,
    // servivel a qualquer um — e o teste mede que ela continua alcancavel.
    await transitionTask(root, "T-800", "montando_contexto", { reason: "f", ator: "dono-da-montagem" });
    // Dois atores distintos batem no mesmo muro e sao barrados: e a definicao do muro depois
    // que a faixa ganhou dono. A recusa grava tentativa — sem isso a contagem nunca sobe e a
    // tarefa nao chega a ninguem.
    for (const ator of ["agente-1", "agente-2"]) await despertar({ root, ator });

    // Propriedade 1 (OP-099): o muro nao pode esconder a fila. Antes do conserto, este ramo
    // fazia `return` e o terceiro ator recebia uma ordem impossivel com trabalho servivel
    // atras dela.
    const terceiro = await despertar({ root, ator: "agente-3", reservar: true });
    assert.equal(terceiro.ordem.tarefa, "T-801");
    assert.equal(terceiro.ordem.papel, "agente-cientifico");
    assert.ok(terceiro.recusadas.some((x) => x.id === "T-800"), "o muro precisa aparecer nomeado em recusadas");

    // Propriedade 2: a tarefa emparedada tem de CHEGAR a quem pode destrava-la. O conserto
    // de OP-099 tirou o `return` e, com ele, a unica rota que levava o muro ao diretor — a
    // mensagem de recusa prometia "aguarda diretor destravar" sem ninguem para destravar.
    // As duas propriedades so foram medidas juntas depois de a interacao criar o buraco.
    fs.rmSync(path.join(root, "T-801"), { recursive: true, force: true });
    // O ator tem de estar ENTRE os barrados para a tarefa ser declarada esgotada para ele:
    // anunciar "sem ator elegivel" a quem e elegivel foi o defeito de 26/ago.
    const tentativasAntes = fs.readFileSync(path.join(root, "T-800", "tentativas.jsonl"), "utf8");
    const quarto = await despertar({ root, ator: "agente-1", reservar: true });
    assert.equal(quarto.ordem.tarefa, "T-800");
    assert.equal(quarto.ordem.papel, "diretor");
    assert.equal(quarto.ordem.proximo_estado, null, "reservar nao pode julgar qual saida cabe");
    assert.match(quarto.ordem.porque, /agente-1, agente-2/);
    assert.equal(quarto.ordem.tipo_ordem, "escalada_esgotamento");
    assert.equal(fs.readFileSync(path.join(root, "T-800", "tentativas.jsonl"), "utf8"), tentativasAntes, "servir a escalada nao grava uma tentativa nova no estado que diagnosticou");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("regra do vazio: pesquisa com artefato passa a frente do defeito de rastreabilidade, e o bloqueante nao sai da frente", () => {
  const { CLASSE, classeDeTriagem, ordemEfetiva } = require("../ferramentas/planejar.js");
  const { regraDoVazio } = require("../ferramentas/retrospectiva.js");

  // As cinco classes da secao 4 do papel do planejador, com os sinais MECANICOS que as
  // separam: entidade com parecer bloqueante aberto (classe 1) e caminho que resolve em
  // disco (classe 3). Antes disto o codigo ordenava por tres baldes de `tipo`, e em
  // 2026-08-15 a triagem encheu as vagas com defeitos enquanto 5 pesquisas com artefato
  // pronto ficavam atras de 11 defeitos de rastreabilidade (OP-091).
  const bloqueados = new Set(["C-020"]);
  const comBloqueio = { tipo: "defeito", titulo: "C-020 confirmado sem evidencia", oportunidade: "o claim C-020 se apoia em artefato inexistente" };
  const semBloqueio = { tipo: "defeito", titulo: "numero sem fonte", oportunidade: "citacao que nao alcanca" };
  // O caso que a revisao adversarial de 2026-08-16 achou: entidade bloqueada citada como
  // PRECEDENTE no custo, nao como alvo. `OP-109` e `OP-112` subiam ao topo absoluto da fila
  // por isso. A versao anterior deste teste usava titulo "algo sobre C-020" e nunca
  // exercitava a distincao — foi escrito para passar, nao para discriminar.
  const soPrecedente = {
    tipo: "defeito", titulo: "programa ausente numa medicao",
    oportunidade: "a medicao nao publica o programa que a produziu",
    custo: "baixo: publicar o script no formato que C-020 ja usa",
  };
  const comArtefato = { tipo: "pesquisa", titulo: "medir", oportunidade: "o dado existe" };
  const semArtefato = { tipo: "pesquisa", titulo: "medir", oportunidade: "precisa produzir o dado antes", artefato: "ausente" };
  const registro = { tipo: "registro", titulo: "anotar" };

  assert.equal(classeDeTriagem(comBloqueio, bloqueados), CLASSE.DEFEITO_BLOQUEIA);
  assert.equal(classeDeTriagem(semBloqueio, bloqueados), CLASSE.DEFEITO_RASTREABILIDADE);
  assert.equal(classeDeTriagem(comArtefato, bloqueados), CLASSE.PESQUISA_COM_ARTEFATO);
  assert.equal(classeDeTriagem(semArtefato, bloqueados), CLASSE.PESQUISA_SEM_ARTEFATO);
  // Precedente citado no custo NAO torna o defeito bloqueante.
  assert.equal(classeDeTriagem(soPrecedente, bloqueados), CLASSE.DEFEITO_RASTREABILIDADE);
  // E 3 contra 4 e DECLARADO, nao adivinhado: o proxy anterior ("cita caminho que existe")
  // errava nos dois sentidos — promovia pesquisa cuja unica citacao era a propria
  // proveniencia, e rebaixava pesquisa com artefato pronto citado sem prefixo de diretorio.
  assert.equal(classeDeTriagem({ tipo: "pesquisa", titulo: "x", artefato: "pronto" }, bloqueados), CLASSE.PESQUISA_COM_ARTEFATO);
  // Valor invalido nao vira classe 4 por acidente: so `ausente` rebaixa.
  assert.equal(classeDeTriagem({ tipo: "pesquisa", titulo: "x", artefato: "talvez" }, bloqueados), CLASSE.PESQUISA_COM_ARTEFATO);
  assert.equal(classeDeTriagem(registro, bloqueados), CLASSE.REGISTRO);

  // Fora de vigor, a ordem e a enumeracao do papel, sem troca.
  for (const c of Object.values(CLASSE)) assert.equal(ordemEfetiva(c, false), c);

  // Em vigor, 2 e 3 trocam — e SO elas.
  assert.ok(ordemEfetiva(CLASSE.PESQUISA_COM_ARTEFATO, true) < ordemEfetiva(CLASSE.DEFEITO_RASTREABILIDADE, true));
  assert.equal(ordemEfetiva(CLASSE.DEFEITO_BLOQUEIA, true), CLASSE.DEFEITO_BLOQUEIA);
  assert.equal(ordemEfetiva(CLASSE.PESQUISA_SEM_ARTEFATO, true), CLASSE.PESQUISA_SEM_ARTEFATO);
  assert.equal(ordemEfetiva(CLASSE.REGISTRO, true), CLASSE.REGISTRO);
  // A classe 1 continua primeiro mesmo em vigor: "pesquisa sobre base contestada nao e
  // pesquisa valida" e frase do proprio protocolo, nao escolha desta implementacao.
  assert.ok(ordemEfetiva(CLASSE.DEFEITO_BLOQUEIA, true) < ordemEfetiva(CLASSE.PESQUISA_COM_ARTEFATO, true));

  // Em vigor exige DOIS pulsos medidos e consecutivos com zero: inverter a ordem por falta
  // de dado seria a mesma falha que a regra existe para acusar.
  const v = regraDoVazio();
  assert.equal(typeof v.emVigor, "boolean");
  assert.ok(Array.isArray(v.pulsos));
  if (v.pulsos.length < 2) assert.equal(v.emVigor, false);
});

test("devolucao por defeito formal: a segunda volta nao deixa o executor se passar por integrador", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-devolucao-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-970", "Tarefa de teste da devolucao formal", "agente-a");
    await transitionTask(root, "T-970", "em_revisao", { reason: "revisao", ator: "agente-b" });
    escreverParecer(raiz, "T-970");
    await transitionTask(root, "T-970", "em_conformidade", { reason: "merito ok", ator: "agente-b" });

    // OP-077/OP-096: devolver por defeito de FORMA sem falhar uma entrega cujo nucleo esta
    // intacto. Antes desta aresta o integrador tinha tres saidas e nenhuma servia: aceitar
    // com o texto errado, falhar, ou editar o artefato do executor.
    const devolvida = await transitionTask(root, "T-970", "devolvida", { reason: "defeito de forma: a secao 5 diz 7 e sao 8", ator: "agente-c" });
    assert.equal(devolvida.state.status, "devolvida");

    // O executor conserta a secao 5. Mesma razao da fixture de T-977: sem o conserto a
    // reentrega e barrada por DEVOLUCAO_SEM_CONSERTO (porta 6), e o que este teste afere e
    // a separacao de atores na segunda volta, nao a guarda de conteudo.
    fs.writeFileSync(path.join(root, "T-970", "outbox", "resultado.md"), "resultado, com 8 na secao 5");

    // E a SEGUNDA volta. `atorDe` varre de tras para frente, e com a rota de T-070 a entrada
    // mais recente em `resultado_entregue` volta a ser a do EXECUTOR (o integrador agora
    // grava `devolvida`) — mas o filtro `estadoOrigem: "executando"` de `ator_entrega`, que
    // OP-077 instalou, continua sendo o que garante isso e por isso segue exercido aqui.
    const volta = await transitionTask(root, "T-970", "reivindicada", { reason: "retomando o conserto", ator: "agente-a", claimTtlMs: 600_000 });
    await transitionTask(root, "T-970", "executando", { claimToken: volta.claimLease.token });
    await transitionTask(root, "T-970", "resultado_entregue", { reason: "conserto entregue", claimToken: volta.claimLease.token, ator: "agente-a" });
    await transitionTask(root, "T-970", "em_revisao", { reason: "segunda revisao", ator: "agente-b" });
    escreverParecer(raiz, "T-970", { ator: "agente-b" });
    await transitionTask(root, "T-970", "em_conformidade", { reason: "merito ok de novo", ator: "agente-b" });
    await assert.rejects(
      () => transitionTask(root, "T-970", "devolvida", { reason: "eu mesmo me devolvo", ator: "agente-a" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
      "o executor da entrega nao pode devolver a propria tarefa passando-se por integrador",
    );

    // Ator distinto continua podendo devolver quantas voltas forem precisas.
    const segunda = await transitionTask(root, "T-970", "devolvida", { reason: "ainda falta declarar as truncagens", ator: "agente-c" });
    assert.equal(segunda.state.status, "devolvida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-139: a ordem nomeia parecer ja escrito, autor e transicao pendente", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-jarevisto-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-980", "Tarefa cujo parecer ja existe", "agente-a");

    // Sem parecer: a ordem pede a revisao, como sempre pediu.
    const { selecionar } = require("../ferramentas/despertar.js");
    // `selecionar` procura pareceres na PASTA MAE da raiz de tarefas — a mesma convencao de
    // `pareceresEm`, que existe para o teste nao depender da fila viva do repositorio.
    const antes = selecionar(root, "agente-b");
    assert.equal(antes.ordem.tarefa, "T-980");
    assert.equal(antes.ordem.papel, "revisor-critico");
    assert.equal(antes.ordem.parecer_ja_escrito, undefined);
    assert.match(antes.ordem.porque, /aguardando parecer/);

    // Com parecer JA escrito, a ordem muda de pedido. Medido em 2026-08-15 (OP-083): T-040
    // estava em `resultado_entregue` com RC-T-040 emitido, e tres atores seguidos recebiam
    // "entrega aguardando parecer de merito" — a fila oferecia trabalho feito, e as tres
    // agendas paravam na mesma entrega sem saber que o parecer existia.
    escreverParecer(raiz, "T-980", { severidade: "maior", ator: "agente-autor", vazio: true });
    const gabarito = selecionar(root, "agente-b");
    assert.doesNotMatch(gabarito.ordem.porque, /nao refaca|JA ESCRITO/);
    assert.equal(gabarito.ordem.parecer_ja_escrito, undefined);
    escreverParecer(raiz, "T-980", { severidade: "maior", ator: "agente-autor" });
    const depois = selecionar(root, "agente-b");
    assert.equal(depois.ordem.tarefa, "T-980");
    assert.ok(depois.ordem.parecer_ja_escrito, "a ordem tem de carregar o parecer que ja existe");
    assert.equal(depois.ordem.parecer_ja_escrito[0].severidade, "maior");
    assert.equal(depois.ordem.parecer_ja_escrito[0].ator, "agente-autor");
    assert.match(depois.ordem.porque, /JA ESCRITO/);
    assert.match(depois.ordem.porque, /escrito por agente-autor/);
    assert.match(depois.ordem.porque, /nao refaca/);
    // O ato que falta e transicionar, e a ordem diz quais saidas existem.
    assert.match(depois.ordem.porque, /em_conformidade/);
    assert.match(depois.ordem.porque, /bloqueada/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("cada formato tem UM parser: copia divergente e a classe de defeito que reaparece", () => {
  // Em 2026-08-15, `historico.js` ganhou o escape de barra (OP-078) e o defeito continuou
  // vivo: `validar.js` tinha uma COPIA propria do parser da tabela, sem o escape, dando falso
  // positivo "mudou fora do protocolo". Antes disso, `lerAllowlist` foi compartilhada entre
  // `montar-contexto.js` e `tarefas.js` pela mesma razao, e `regraDoVazio` ficou em
  // `retrospectiva.js` em vez de ser reimplementada em `planejar.js`.
  //
  // Consertar as copias nao impede a proxima. Este teste impede: quem escrever um segundo
  // leitor do mesmo formato falha aqui, com o nome do dono do formato na mensagem.
  const dir = path.join(PROJECT_ROOT, "research", "ferramentas");
  const arquivos = fs.readdirSync(dir).filter((f) => f.endsWith(".js"));
  const fonte = new Map(arquivos.map((f) => [f, fs.readFileSync(path.join(dir, f), "utf8")]));

  const DONOS = [
    {
      formato: "tabela de historico (.log.md)",
      dono: "historico.js",
      // Partir a linha da tabela em celulas. Quem faz isto fora do dono tem copia do parser.
      marca: /\.slice\(1,\s*-1\)\s*\.split\(/,
    },
    {
      formato: "documento avaliacao.revisao_critica",
      dono: "revisao-critica.js",
      // Filtrar por tipo_documento e ler severidade/estado e a varredura de pareceres.
      marca: /tipo_documento\s*!==\s*"avaliacao\.revisao_critica"/,
    },
  ];

  for (const { formato, dono, marca } of DONOS) {
    const infratores = [...fonte.entries()]
      .filter(([nome, texto]) => nome !== dono && marca.test(texto))
      .map(([nome]) => nome);
    assert.deepEqual(
      infratores, [],
      `${formato}: o dono e ${dono}, e ${infratores.join(", ")} tem leitor proprio. `
      + "Dois parsers do mesmo formato divergem na primeira mudanca — importe do dono.",
    );
    assert.ok(marca.test(fonte.get(dono)), `${dono} deveria conter o parser de ${formato}`);
  }
});

test("todo bundle entrega a regra 2.10, porque o papel manda nao ler AGENTS.md", async (t) => {
  const f = await fixture(t);
  mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });
  const instrucoes = fs.readFileSync(path.join(f.taskDir, "bundle", "instrucoes.md"), "utf8");

  // `DESPERTAR.md` secao 3 manda o agente do fluxo NAO ler `AGENTS.md` — o papel e
  // autossuficiente. Regra que more so la nao alcanca quem executa, e copiar o texto nos
  // sete documentos de papel criaria sete copias que divergem. Ela e GERADA aqui.
  assert.match(instrucoes, /AGENTS\.md 2\.10/);
  assert.match(instrucoes, /nomeia o comando que a produziu/);
  assert.match(instrucoes, /Se veio de LER e nao de RODAR/);
  // E a regra declara o proprio limite: nao vale para juizo nem para hipotese.
  assert.match(instrucoes, /nao para juizo nem para hipotese/);
  // A instrucao da tarefa continua vindo primeiro: a regra e adendo, nao substituicao.
  assert.ok(instrucoes.indexOf("Leia apenas as fontes congeladas") < instrucoes.indexOf("AGENTS.md 2.10"));
});

test("OP-403: papel exige Git sem shell e guarda antes/depois distinto", () => {
  const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "agente-cientifico.md"), "utf8");
  assert.match(papel, /execFileSync\("git", \[argumentos\.\.\.\]\)/);
  assert.match(papel, /Nao use `execSync\("git \.\.\."\)`/);
  assert.match(papel, /aborta quando as duas versoes sao identicas/);
});

test("OP-495: pergunta 9 alcança ausência e ineditismo contra fonte congelada", () => {
  const papel = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "papeis", "revisor-critico.md"), "utf8");
  assert.match(papel, /ausência ou ineditismo/);
  assert.match(papel, /artigo externo ou artefato congelado no bundle/);
  assert.match(papel, /nomeia\s+o arquivo e a seção conferida/);
  assert.match(papel, /AGENTS\.md` §§2\.10–2\.11/);
});

test("OP-511: extrator canônico ignora delimitadores em comentário e acusa mutação", () => {
  const arquivos = [
    "research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js",
    "research/tarefas/T-115/outbox/codigo/perturbar-argmax.js",
    "research/tarefas/T-117/outbox/codigo/medir-travessia.js",
  ];
  let exercitadas = 0;
  for (const relativo of arquivos) {
    const fonte = fs.readFileSync(path.join(PROJECT_ROOT, relativo), "utf8");
    for (const nome of listarDeclaracoesJs(fonte)) {
      const original = extrairDeclaracaoJs(fonte, nome);
      assert.ok(original, `${relativo}: ${nome} precisa ser extraível`);
      const pos = fonte.indexOf(original);
      const pivo = Math.max(original.indexOf("{"), original.indexOf("["));
      const mutado = pivo >= 0
        ? `${original.slice(0, pivo + 1)}/* OP-511-mutacao */${original.slice(pivo + 1)}`
        : original.replace(/;$/, " /* OP-511-mutacao */;");
      const copia = fonte.slice(0, pos) + mutado + fonte.slice(pos + original.length);
      assert.notEqual(extrairDeclaracaoJs(copia, nome), original, `${relativo}: ${nome} não pode esconder mutação`);
      exercitadas += 1;
    }
  }
  assert.ok(exercitadas >= 34, `esperadas ao menos 34 declarações, obtidas ${exercitadas}`);

  const t117 = fs.readFileSync(path.join(PROJECT_ROOT, arquivos[2]), "utf8");
  const diagnostico = extrairDeclaracaoJs(t117, "diagnosticoPorW");
  const saida = extrairDeclaracaoJs(t117, "saidaNaoPerturbada");
  assert.match(diagnostico, /Q em \(0; 1\]/);
  assert.doesNotMatch(diagnostico, /function refinar/);
  assert.doesNotMatch(saida, /const ESCADA =/);
});

test("OP-417: só migrada transfere autoridade; fases órfãs são recusadas", (t) => {
  assert.deepEqual([...PHASES], ["legado", "preparada", "validada", "migrada"]);
  const root = temporaryRoot(t);
  for (const fase of ["legado_projetado", "encerrada"]) {
    const manifesto = {
      source: "fixture-propriedade.md",
      records: [{
        entidade: `X-${fase}`, line: 1, fase, origem_atual: "research",
        destino: "research/alvo.md", origem_legada: "", hash_legado: "",
      }],
    };
    assert.throws(() => validateOwnership(manifesto, root), new RegExp(`fase desconhecida '${fase}'`));
  }
  const norma = fs.readFileSync(path.join(PROJECT_ROOT, "research", "governanca", "PROTOCOLO-DE-CONVIVENCIA.md"), "utf8");
  assert.match(norma, /somente `legado \| preparada \| validada \| migrada`/);
  assert.match(norma, /`migrada` é a única fase que transfere autoridade/);
  for (const relativo of ["research/ferramentas/projetar.js", "research/ferramentas/validar.js"]) {
    const codigo = fs.readFileSync(path.join(PROJECT_ROOT, relativo), "utf8");
    assert.doesNotMatch(codigo, /legado_projetado/);
  }
});

test("totalBytes nao conta duas vezes o arquivo que e fonte E manifesto de propriedade", async (t) => {
  const f = await fixture(t);
  // O caso real, medido no bundle de T-042 em 2026-08-16: `research.migracao.propriedade.v1`
  // esta na tabela de Arquivos do manifesto de montagem, o arquivo esta em
  // `bundle/arquivos/research/migracao/propriedade.md`, e ocupa 181.935 dos 387.742 bytes de
  // `arquivos/` — 47% do que o bundle entrega. A justificativa original de OP-095 dizia que
  // esse conteudo "nunca e escrito em arquivo nenhum do bundle", e isso e falso.
  //
  // Aqui o proprio `propriedade.md` da fixture entra tambem como FONTE, declarando-se em si
  // mesmo — que e exatamente a forma do caso real.
  const propriedade = fs.readFileSync(f.ownership);
  const linhas = fs.readFileSync(f.ownership, "utf8").split(/\r?\n/);
  const iLinha = linhas.findIndex((l) => l.startsWith("| entity:migrated |"));
  assert.ok(iLinha > 0, "a fixture precisa da linha de entity:migrated");
  linhas.splice(iLinha + 1, 0, `| entity:prop | obsidian | | legado | propriedade.md | ${sha256(propriedade)} | 2026-08-04T00:00:00Z |`);
  fs.writeFileSync(f.ownership, linhas.join("\n"));

  // O digest da fonte tem de casar o conteudo APOS a edicao acima.
  const depois = fs.readFileSync(f.ownership);
  const man = fs.readFileSync(f.manifest, "utf8").split(/\r?\n/);
  const iMan = man.findIndex((l) => l.startsWith("| entity:migrated |"));
  man.splice(iMan + 1, 0, `| entity:prop | propriedade.md | ${sha256(depois)} | manifesto de propriedade |`);
  fs.writeFileSync(f.manifest, man.join("\n"));

  const r = mountContext({ taskDir: f.taskDir, projectRoot: f.root, manifestPath: f.manifest, ownershipPath: f.ownership });

  // 1. o arquivo E entregue quando e fonte — o que a justificativa original negava.
  assert.ok(fs.existsSync(path.join(f.taskDir, "bundle", "arquivos", "propriedade.md")), "fonte tem de chegar a arquivos/");

  // 2. e entra na conta UMA vez. `totalBytes` mede BYTES DE ORIGEM — tarefa + manifesto de
  // montagem + instrucoes + fontes resolvidas (`montar-contexto.js:486`) —, e nao os bytes
  // gravados no disco: papel.md, contexto.md, prova-contexto.md e manifesto.md sao derivados.
  // Medi a formula antes de asserir sobre ela; a primeira versao deste teste comparava com
  // `arquivos/` e acusava um defeito que nao existia.
  const tarefa = fs.statSync(path.join(f.taskDir, "tarefa.md")).size;
  const manifesto = fs.statSync(f.manifest).size;
  const fontes = r.sources.reduce((soma, x) => soma + fs.statSync(path.join(f.taskDir, "bundle", "arquivos", x.path)).size, 0);
  assert.ok(r.totalBytes > fontes, "as fontes tem de entrar na conta");
  // O ponto: somar `ownershipSource` de novo estouraria a formula. Se ele fosse contado duas
  // vezes, `totalBytes` seria pelo menos `tarefa + manifesto + fontes + arquivo` — e nao e.
  assert.ok(
    r.totalBytes < tarefa + manifesto + fontes + depois.length,
    `totalBytes contou o manifesto de propriedade duas vezes: ${r.totalBytes} contra teto de ${tarefa + manifesto + fontes + depois.length}`,
  );
  // E a fonte aparece UMA vez na lista resolvida, nao duas.
  assert.equal(r.sources.filter((x) => x.path === "propriedade.md").length, 1);

  // 3. e o hash-pin de proveniencia sobrevive: era a outra metade da garantia.
  const prova = fs.readFileSync(path.join(f.taskDir, "bundle", "prova-contexto.md"), "utf8");
  assert.match(prova, new RegExp(`manifesto_propriedade_sha256: ${sha256(depois)}`));
});

// OP-155 e OP-211, quatro instancias medidas (T-038, T-040, T-056, T-046): o integrador
// devolve por defeito formal, ninguem toca a outbox, e a cadeia de julgamento roda de novo.
// A devolucao era desfeita por TRANSICAO em vez de por conserto. Os dois ramos abaixo sao o
// criterio de morte de T-069, e o segundo nao e opcional: guarda testada so no caso que ela
// barra nao foi testada.
test("devolucao por defeito formal so e desfeita por conserto: outbox intocada barra a reentrada, outbox mudada libera", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-devolucao-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    // --- Ramo A: a outbox nao mudou. A reentrada tem de ser RECUSADA. ---
    await entregar(root, "T-960", "Devolucao sem conserto", "exec-A");
    await transitionTask(root, "T-960", "em_revisao", { reason: "primeira revisao", ator: "critico-B" });
    escreverParecer(raiz, "T-960", { severidade: "maior" });
    await transitionTask(root, "T-960", "em_conformidade", { reason: "merito julgado", ator: "critico-B" });
    const devolucao = await transitionTask(root, "T-960", "devolvida", { reason: "defeito formal: secao 3 sem fonte", ator: "integrador-C" });

    // O digest da outbox vai gravado no evento da devolucao: sem isso nao ha contra o que
    // comparar, e a guarda de OP-155 nao teria lastro nenhum.
    assert.match(devolucao.event.payload.outbox_sha256, /^[0-9a-f]{64}$/);

    // E ele sobrevive ao round-trip pelo disco: campo de payload fora da allowlist de
    // `eventFromFile` some na releitura e a cadeia passa a falhar como "Hash invalido".
    const relido = readTask(root, "T-960").events.at(-1);
    assert.equal(relido.payload.outbox_sha256, devolucao.event.payload.outbox_sha256);

    // Com a rota de T-070 o degrau em que a devolucao pode ser desfeita por transicao virou a
    // REENTREGA (`executando -> resultado_entregue`), e nao mais a reentrada no julgamento:
    // e ali que a guarda tem de morder. Chegar ate ele so custa dois degraus de trabalho, e
    // nenhum deles compara byte nenhum — a tarefa anda ate a porta e para nela.
    const t1 = await transitionTask(root, "T-960", "reivindicada", { reason: "retomando", ator: "exec-A", claimTtlMs: 600_000 });
    await transitionTask(root, "T-960", "executando", { claimToken: t1.claimLease.token });
    await assert.rejects(
      () => transitionTask(root, "T-960", "resultado_entregue", { reason: "reentrega com a outbox byte-identica", claimToken: t1.claimLease.token, ator: "exec-A" }),
      (e) => {
        assert.equal(e.code, "DEVOLUCAO_SEM_CONSERTO");
        // A mensagem nomeia o evento da devolucao: era o que faltava em T-046, onde a guarda
        // estava escrita em prosa no motivo e nenhuma linha de codigo a lia.
        assert.match(e.message, new RegExp(`evento ${String(devolucao.event.seq).padStart(6, "0")}`));
        assert.ok(e.message.includes(devolucao.event.eventId));
        return true;
      },
    );

    // --- Ramo B: a outbox mudou. A reentrega tem de ser ACEITA. ---
    fs.writeFileSync(path.join(root, "T-960", "outbox", "resultado.md"), "resultado consertado, com a fonte da secao 3");
    await transitionTask(root, "T-960", "resultado_entregue", { reason: "reentrega apos conserto real", claimToken: t1.claimLease.token, ator: "exec-A" });
    await transitionTask(root, "T-960", "em_revisao", { reason: "reentrada apos conserto real", ator: "critico-B" });
    assert.equal(readTask(root, "T-960").state.status, "em_revisao");

    // Conserto em QUALQUER arquivo da outbox libera, nao so no resultado: o discriminante e
    // o digest da outbox inteira, escolha de OP-155 secao "Risco conhecido".
    escreverParecer(raiz, "T-960", { ator: "critico-B" });
    await transitionTask(root, "T-960", "em_conformidade", { reason: "merito rejulgado", ator: "critico-B" });
    await transitionTask(root, "T-960", "devolvida", { reason: "segundo defeito formal", ator: "integrador-C" });
    const t2 = await transitionTask(root, "T-960", "reivindicada", { reason: "retomando de novo", ator: "exec-A", claimTtlMs: 600_000 });
    await transitionTask(root, "T-960", "executando", { claimToken: t2.claimLease.token });
    await assert.rejects(
      () => transitionTask(root, "T-960", "resultado_entregue", { reason: "segunda reentrega sem conserto", claimToken: t2.claimLease.token, ator: "exec-A" }),
      (e) => e.code === "DEVOLUCAO_SEM_CONSERTO",
    );
    fs.writeFileSync(path.join(root, "T-960", "outbox", "propostas.md"), "---\nid: p\ntipo_documento: operacao.proposta\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Propostas\n");
    await transitionTask(root, "T-960", "resultado_entregue", { reason: "conserto entregue em propostas.md", claimToken: t2.claimLease.token, ator: "exec-A" });
    await transitionTask(root, "T-960", "em_revisao", { reason: "reentrada apos o segundo conserto", ator: "critico-B" });
    assert.equal(readTask(root, "T-960").state.status, "em_revisao");

    // LIMITE DECLARADO: o ramo `em_revisao` da guarda (o que cobre cadeia gravada ANTES de
    // T-070, em que a devolucao apontava para `resultado_entregue`) nao e exercido aqui e
    // nao pode ser: a aresta `em_conformidade -> resultado_entregue` saiu de `NEXT`, entao
    // nenhuma sequencia de transicoes chega mais aquele formato. Exercita-lo exigiria forjar
    // a cadeia de eventos a mao, e isso testaria a fixture, nao a maquina.

    // --- A entrega NORMAL nao e devolucao: `executando -> resultado_entregue` nao prende. ---
    await entregar(root, "T-961", "Entrega normal", "exec-A");
    await transitionTask(root, "T-961", "em_revisao", { reason: "revisao da entrega original", ator: "critico-B" });
    assert.equal(readTask(root, "T-961").state.status, "em_revisao");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-471: reentrega atualiza somente o Markdown alterado", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "tarefas"), id = "T-959", dir = path.join(root, id);
  await entregar(root, id, "Metadado da reentrega", "exec-A");
  const documento = (nome, corpo) => `---\nid: ${id}-${nome}\ntipo_documento: operacao.resultado\nestado_documental: ativo\nautoria: Guilherme Farias Lima\natualizado_em: 2026-08-24\n---\n\n${corpo}\n`;
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), documento("resultado", "antes"));
  fs.writeFileSync(path.join(dir, "outbox", "nota.md"), documento("nota", "intocada"));
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: "critico-B" });
  escreverParecer(raiz, id, { severidade: "maior" });
  await transitionTask(root, id, "em_conformidade", { reason: "merito", ator: "critico-B" });
  const devolucao = await transitionTask(root, id, "devolvida", { reason: "corrigir resultado", ator: "integrador-C", at: "2026-08-29T12:00:00.000Z" });
  assert.match(devolucao.event.payload.outbox_markdown_sha256, /resultado\.md=/);
  assert.match(readTask(root, id).events.at(-1).payload.outbox_markdown_sha256, /nota\.md=/, "fotografia sobrevive ao round-trip");

  const volta = await transitionTask(root, id, "reivindicada", { reason: "retomar", ator: "exec-A", claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: volta.claimLease.token });
  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), documento("resultado", "depois"));
  await transitionTask(root, id, "resultado_entregue", { reason: "corrigido", ator: "exec-A", claimToken: volta.claimLease.token, at: "2026-08-30T12:00:00.000Z" });

  assert.match(fs.readFileSync(path.join(dir, "outbox", "resultado.md"), "utf8"), /^atualizado_em: 2026-08-30$/m);
  assert.match(fs.readFileSync(path.join(dir, "outbox", "nota.md"), "utf8"), /^atualizado_em: 2026-08-24$/m, "artefato intocado conserva sua data");
});

test("OP-108, OP-245, OP-357 e OP-380: parecer tem ator, conferencia sem escrita e IDs por rodada", (t) => {
  const raizTemporaria = temporaryRoot(t);
  const ferramentas = path.join(raizTemporaria, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const revisaoCli = path.join(ferramentas, "revisao-critica.js");
  const { conferirCriacao, criar, pareceresEm } = require(revisaoCli);

  const conferencia = conferirCriacao({
    alvo: "T-997",
    severidade: "menor",
    titulo: "parecer conferido sem escrita",
    ator: "critico-conferencia-245",
  });
  assert.equal(conferencia.id, "RC-T-997");
  assert.equal(fs.existsSync(path.join(raizTemporaria, conferencia.arquivo)), false, "conferir nao publica o parecer");
  assert.equal(fs.existsSync(path.join(raizTemporaria, conferencia.arquivo.replace(/\.md$/, ".log.md"))), false, "conferir nao publica historico");
  const conferenciaCli = spawnSync(process.execPath, [
    revisaoCli, "conferir",
    "--alvo", "T-997",
    "--severidade", "menor",
    "--titulo", "parecer conferido sem escrita",
    "--ator", "critico-conferencia-245",
  ], { encoding: "utf8" });
  assert.equal(conferenciaCli.status, 0, conferenciaCli.stderr);
  assert.match(conferenciaCli.stdout, /SEM ESCREVER: RC-T-997/);
  assert.equal(fs.existsSync(path.join(raizTemporaria, conferencia.arquivo)), false, "CLI conferir tambem e somente leitura");

  assert.throws(
    () => criar({ alvo: "T-998", severidade: "menor", titulo: "parecer isolado sem identidade" }),
    /--ator obrigatorio/,
  );
  assert.throws(
    () => criar({
      alvo: "T-998",
      severidade: "menor",
      titulo: "parecer isolado com identidade vazia",
      ator: "   ",
    }),
    /--ator obrigatorio/,
  );
  assert.equal(fs.existsSync(path.join(raizTemporaria, "research", "revisoes")), false);

  const nu = spawnSync(process.execPath, [
    revisaoCli, "criar",
    "--alvo", "T-997",
    "--severidade", "menor",
    "--titulo", "parecer isolado sem valor de ator",
    "--ator",
  ], { encoding: "utf8" });

  assert.notEqual(nu.status, 0);
  assert.match(nu.stderr, /--ator obrigatorio/);
  assert.equal(
    fs.existsSync(path.join(raizTemporaria, "research", "revisoes")),
    false,
    "--ator nu falha antes de qualquer escrita",
  );

  const criado = criar({
    alvo: "T-998",
    severidade: "menor",
    titulo: "parecer isolado com identidade verificavel",
    ator: "critico-roundtrip-108",
  });
  const [relido] = pareceresEm(
    path.join(raizTemporaria, "research"),
    "T-998",
    raizTemporaria,
  );
  assert.equal(relido.ator, "critico-roundtrip-108");
  assert.equal(relido.arquivo, criado.arquivo);
  assert.equal(
    fs.existsSync(path.join(raizTemporaria, criado.arquivo.replace(/\.md$/, ".log.md"))),
    true,
    "o parecer nasce com historico companheiro",
  );

  const segundaRodada = criar({
    alvo: "T-998",
    severidade: "maior",
    titulo: "segundo parecer do mesmo alvo com id proprio",
    ator: "critico-roundtrip-380",
  });
  assert.equal(criado.id, "RC-T-998");
  assert.equal(segundaRodada.id, "RC-T-998-r2");
  assert.equal(
    fs.existsSync(path.join(raizTemporaria, segundaRodada.arquivo.replace(/\.md$/, ".log.md"))),
    true,
  );
});

test("OP-391, OP-392, OP-393 e OP-395: lab nasce pareado e encerra atomicamente uma vez", (t) => {
  const raizTemporaria = temporaryRoot(t);
  const ferramentas = path.join(raizTemporaria, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const { atualizar, criar, encerrar } = require(path.join(ferramentas, "labs.js"));

  const criado = criar({
    nome: "laboratorio atomico",
    objeto: "Medir uma quantidade operacional unica e regeneravel.",
    encerramento: "Encerrar quando a quantidade estiver registrada com fonte.",
    ator: "diretor-A",
  });
  const arquivo = path.join(raizTemporaria, criado.arquivo);
  const historico = arquivo.replace(/\.md$/, ".log.md");
  assert.equal(fs.existsSync(historico), true, "criar pareia lab.md e lab.log.md");

  const antesDaFalha = fs.readFileSync(arquivo, "utf8");
  fs.rmSync(historico, { force: true });
  assert.throws(
    () => atualizar("laboratorio-atomico", { estado: "encerrada", desfecho: "abandonada", ator: "diretor-B" }),
    /historico ausente/,
  );
  assert.equal(fs.readFileSync(arquivo, "utf8"), antesDaFalha, "falha de historico nao altera lab.md");

  createHistory(arquivo, {
    motivo: "historico recriado no fixture para exercitar o encerramento terminal",
    papel: "diretor",
    origem: "fixture OP-391",
    root: raizTemporaria,
  });
  encerrar("laboratorio-atomico", { desfecho: "resolvida", ator: "diretor-A" });
  const encerrado = fs.readFileSync(arquivo, "utf8");
  assert.match(encerrado, /^estado_lab: encerrada$/m);
  assert.match(encerrado, /^desfecho: resolvida$/m);
  assert.match(fs.readFileSync(historico, "utf8"), /\| labs\.js encerrar \|/);
  assert.throws(
    () => encerrar("laboratorio-atomico", { desfecho: "abandonada", ator: "diretor-B" }),
    /ja esta encerrado como 'resolvida'/,
  );
  assert.equal(fs.readFileSync(arquivo, "utf8"), encerrado, "segundo encerramento nao sobrescreve o primeiro");
});

// ---------------------------------------------------------------------------
// `\Z` NAO EXISTE em JavaScript: e o caractere literal `Z` (o habito vem de Python, Ruby e
// PCRE). `labs.js` fechava as duas ancoras de secao com `(?=^## |\Z)`, entao o lookahead so
// fechava quando vinha OUTRA secao `## ` e a ULTIMA secao do arquivo nunca casava. Medido em
// 2026-08-26 nos 18 `lab.md` do repositorio: `## Dados a conferir` e a ultima em TODOS, e
// falhava em TODOS — `atualizar --dados` morria em "secao 'Dados a conferir' ausente".
//
// O caminho `--descartar` casava so por acidente de posicao, e e o pior dos dois: ele usa
// `replace`, que quando nao casa e no-op SILENCIOSO. `despertar.js` prescreve exatamente
// esse comando na ordem 13 ("falha que o lab ainda nao absorveu") e `retrospectiva.js` mede
// a absorcao procurando o id da tarefa dentro do `lab.md` — mover `## Técnicas descartadas`
// para o fim do arquivo bastava para a licao do diretor sumir sem aviso.
//
// Este teste ancora as duas metades: TODA secao do template e trocavel, inclusive a ultima,
// e trocar uma nao mexe nas outras.
test("as cinco secoes do lab sao trocaveis, inclusive a ultima do arquivo, sem tocar nas vizinhas", (t) => {
  const raizTemporaria = temporaryRoot(t);
  const ferramentas = path.join(raizTemporaria, "research", "ferramentas");
  fs.cpSync(path.join(PROJECT_ROOT, "research", "ferramentas"), ferramentas, { recursive: true });
  const { atualizar, criar } = require(path.join(ferramentas, "labs.js"));
  const DATA = "2026-08-26";

  const criado = criar({
    nome: "secoes por linha",
    objeto: "Medir se toda secao do template continua trocavel apos o conserto do fim-de-texto.",
    encerramento: "Encerrar quando as cinco secoes trocarem e as vizinhas sairem intactas.",
    ator: "diretor",
    data: DATA,
  });
  const slugLab = "secoes-por-linha";
  const arquivo = path.join(raizTemporaria, criado.arquivo);
  const historico = arquivo.replace(/\.md$/, ".log.md");

  const cabecalhos = (texto) => texto.split("\n").filter((l) => l.startsWith("## "));
  const corpoDe = (texto, titulo) => {
    const linhas = texto.split("\n");
    const i = linhas.findIndex((l) => l.trim() === `## ${titulo}`);
    assert.notEqual(i, -1, `secao '${titulo}' sumiu do arquivo`);
    let j = i + 1;
    while (j < linhas.length && !linhas[j].startsWith("## ")) j += 1;
    return linhas.slice(i + 1, j).join("\n");
  };

  // A premissa do teste: a secao que o `\Z` nunca alcancava e a ultima, e ela esta na lista.
  assert.equal(cabecalhos(fs.readFileSync(arquivo, "utf8")).at(-1), "## Dados a conferir");

  const SECOES = {
    objeto: "Objeto",
    nao_e: "O que este lab NÃO é",
    heranca: "Herança",
    encerramento: "Critério de encerramento",
    dados: "Dados a conferir",
  };

  for (const [chave, titulo] of Object.entries(SECOES)) {
    const antes = fs.readFileSync(arquivo, "utf8");
    const novo = `corpo novo da secao '${titulo}', escrito por --${chave}.`;
    atualizar(slugLab, { [chave]: novo, ator: "diretor", data: DATA });
    const depois = fs.readFileSync(arquivo, "utf8");
    assert.equal(corpoDe(depois, titulo).trim(), novo, `--${chave} nao trocou '${titulo}'`);
    assert.deepEqual(cabecalhos(depois), cabecalhos(antes), `--${chave} mexeu na lista de secoes`);
    for (const vizinha of Object.values(SECOES)) {
      if (vizinha === titulo) continue;
      assert.equal(
        corpoDe(depois, vizinha),
        corpoDe(antes, vizinha),
        `trocar '${titulo}' alterou '${vizinha}' byte a byte`,
      );
    }
  }

  // Chamada que nao muda um byte nao e um evento: sem a guarda, cada re-execucao da mesma
  // atualizacao empilhava uma entrada de historico descrevendo uma mudanca que nao houve.
  const arquivoAntes = fs.readFileSync(arquivo, "utf8");
  const historicoAntes = fs.readFileSync(historico, "utf8");
  atualizar(slugLab, { dados: corpoDe(arquivoAntes, "Dados a conferir").trim(), ator: "diretor", data: DATA });
  assert.equal(fs.readFileSync(arquivo, "utf8"), arquivoAntes, "repetir a mesma atualizacao mudou o lab.md");
  assert.equal(fs.readFileSync(historico, "utf8"), historicoAntes, "repetir a mesma atualizacao gerou 2a entrada de historico");

  // Agora o caso que morria em silencio: `## Técnicas descartadas` como ULTIMA secao.
  const linhas = arquivoAntes.split("\n");
  const i = linhas.findIndex((l) => l.trim() === "## Técnicas descartadas");
  let j = i + 1;
  while (j < linhas.length && !linhas[j].startsWith("## ")) j += 1;
  const reordenado = [...linhas.slice(0, i), ...linhas.slice(j), ...linhas.slice(i, j)];
  fs.writeFileSync(arquivo, `${reordenado.join("\n").replace(/\s*$/, "")}\n`, "utf8");
  assert.equal(cabecalhos(fs.readFileSync(arquivo, "utf8")).at(-1), "## Técnicas descartadas");

  atualizar(slugLab, { descartar: "tecnica X: divergiu em N=10^6, evidencia em EVD-X-001", ator: "diretor", data: DATA });
  atualizar(slugLab, { descartar: "tecnica Y: custo cubico, evidencia em EVD-Y-001", ator: "diretor", data: DATA });
  const descartadas = corpoDe(fs.readFileSync(arquivo, "utf8"), "Técnicas descartadas");
  assert.match(descartadas, /^- tecnica X: divergiu em N=10\^6, evidencia em EVD-X-001$/m, "--descartar virou no-op na ultima secao");
  assert.match(descartadas, /^- tecnica Y: custo cubico, evidencia em EVD-Y-001$/m, "append-only perdeu a segunda licao");
  assert.match(descartadas, /Append-only/, "append-only apagou o corpo anterior da secao");
});

// ---------------------------------------------------------------------------
// OP-220: `atorDe` devolvia so o ator MAIS RECENTE, entao as trancas de separacao
// valiam so na volta corrente. Da 2a devolucao em diante, o critico e o integrador
// da volta 1 saiam do escopo e podiam executar o conserto que eles proprios exigiram.
//
// A separacao que AGENTS.md 2.5 e PAPEIS.md estabelecem e POR TAREFA, nao por volta:
// a volta 2 e conserto da volta 1, nao obra nova.
// ---------------------------------------------------------------------------

async function voltaDeJulgamento(raiz, root, id, critico, integrador, motivo) {
  await transitionTask(root, id, "em_revisao", { reason: "revisao", ator: critico });
  escreverParecer(raiz, id, { severidade: "maior" });
  await transitionTask(root, id, "em_conformidade", { reason: "merito julgado", ator: critico });
  await transitionTask(root, id, "devolvida", { reason: motivo, ator: integrador });
  assert.equal(readTask(root, id).state.status, "devolvida");
}

async function consertoDoExecutor(root, id, executor, texto) {
  fs.writeFileSync(path.join(root, id, "outbox", "resultado.md"), texto);
  const lease = await transitionTask(root, id, "reivindicada",
    { reason: "retomando para consertar o formal", ator: executor, claimTtlMs: 600_000 });
  await transitionTask(root, id, "executando", { claimToken: lease.claimLease.token });
  await transitionTask(root, id, "resultado_entregue",
    { reason: "formal corrigido", claimToken: lease.claimLease.token, ator: executor });
}

test("OP-220: as trancas de separacao lembram das voltas anteriores, nao so da corrente", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op220-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-220", "Tarefa de teste da memoria entre voltas", "exec-220");

    await voltaDeJulgamento(raiz, root, "T-220", "critico-B", "integrador-C", "defeito formal da volta 1");
    await consertoDoExecutor(root, "T-220", "exec-220", "resultado da volta 1");

    // Volta 2: com `atorDe` singular, depois desta so E e F ficam visiveis.
    await voltaDeJulgamento(raiz, root, "T-220", "critico-E", "integrador-F", "defeito formal da volta 2");

    // O criterio central: os juizes da VOLTA 1 continuam barrados.
    for (const juiz of ["critico-B", "integrador-C"]) {
      await assert.rejects(
        () => transitionTask(root, "T-220", "reivindicada",
          { reason: "conserto", ator: juiz, claimTtlMs: 600_000 }),
        (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
        `${juiz} julgou na volta 1 e nao pode consertar na volta 2`,
      );
    }

    // ...e os da volta corrente tambem, que e a garantia que ja existia.
    for (const juiz of ["critico-E", "integrador-F"]) {
      await assert.rejects(
        () => transitionTask(root, "T-220", "reivindicada",
          { reason: "conserto", ator: juiz, claimTtlMs: 600_000 }),
        (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
        `${juiz} julgou na volta corrente e nao pode consertar`,
      );
    }

    // Criterio 1 da OP-220: a SELECAO tambem tem de lembrar. Sem isto, a tranca so
    // aparece na transicao -- o agente recebe a ordem, trabalha, e leva o erro no fim.
    for (const juiz of ["critico-B", "integrador-C"]) {
      const servida = selecionar(root, juiz);
      assert.notEqual(servida.ordem?.tarefa, "T-220",
        `${juiz} julgou na volta 1 e nao pode receber a ordem de conserto`);
      assert.ok(servida.recusadas.some((r) => r.id === "T-220"),
        `T-220 tem de aparecer em recusadas para ${juiz}: recusar em silencio esconde a fila`);
    }

    // CONTROLE, e ele e o que impede o conserto de virar livelock: o executor original
    // continua podendo consertar. Se esta linha quebrar, a correcao foi longe demais e
    // devolveu a tarefa ao estado que a excecao de T-070 removeu.
    await consertoDoExecutor(root, "T-220", "exec-220", "resultado da volta 2");
    assert.equal(readTask(root, "T-220").state.status, "resultado_entregue");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-220: a projecao expoe os juizes de TODAS as voltas, nao so a ultima", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op220-proj-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-221", "Tarefa de teste da projecao", "exec-221");
    await voltaDeJulgamento(raiz, root, "T-221", "critico-B", "integrador-C", "volta 1");
    await consertoDoExecutor(root, "T-221", "exec-221", "resultado da volta 1");
    await voltaDeJulgamento(raiz, root, "T-221", "critico-E", "integrador-F", "volta 2");

    // `despertar.js` filtra a selecao sobre estes campos. Singulares, ele so exclui quem
    // julgou por ultimo -- a mesma cegueira, um andar acima.
    const tarefa = listTasks(root).find((t) => t.id === "T-221");
    const revisao = [].concat(tarefa.ator_revisao ?? []);
    const devolucao = [].concat(tarefa.ator_devolucao ?? []);
    assert.ok(revisao.includes("critico-B"),
      `ator_revisao devia lembrar da volta 1; veio ${JSON.stringify(tarefa.ator_revisao)}`);
    assert.ok(revisao.includes("critico-E"), "ator_revisao devia conter a volta corrente");
    assert.ok(devolucao.includes("integrador-C"),
      `ator_devolucao devia lembrar da volta 1; veio ${JSON.stringify(tarefa.ator_devolucao)}`);
    assert.ok(devolucao.includes("integrador-F"), "ator_devolucao devia conter a volta corrente");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-406: o executor de uma rodada ANTERIOR nao fecha em_conformidade -> concluida", async () => {
  // Medido ao vivo em T-085: com `atorDe` singular, `executor` valia so a ultima
  // entrega, entao o executor da rodada 1 fechava a aresta TERMINAL sobre uma entrega
  // que continha o proprio resultado.md dele. E a condicao 4 de AGENTS.md 2.5.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op406-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-406", "Tarefa de teste do eixo executor x integrador", "exec-rodada-1");
    await voltaDeJulgamento(raiz, root, "T-406", "critico-X", "integrador-Y", "defeito formal");

    // Segunda entrega, por OUTRO executor -- e a cadeia que T-085 tinha.
    await consertoDoExecutor(root, "T-406", "exec-rodada-2", "resultado da rodada 2");

    // Julgamento da rodada 2 ate em_conformidade, por um critico que nunca executou.
    await transitionTask(root, "T-406", "em_revisao", { reason: "revisao", ator: "critico-Z" });
    escreverParecer(raiz, "T-406", { severidade: "menor" });
    await transitionTask(root, "T-406", "em_conformidade", { reason: "merito julgado", ator: "critico-Z" });

    // O criterio: o executor da RODADA 1 nao pode atestar o rito da entrega que
    // carrega o trabalho dele. Singular, `executor` valia "exec-rodada-2" e passava.
    await assert.rejects(
      () => transitionTask(root, "T-406", "concluida", { reason: "rito", ator: "exec-rodada-1" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
      "exec-rodada-1 entregou nesta tarefa e nao pode fechar a aresta terminal",
    );
    // ...e o da rodada 2 tambem, que ja era barrado antes.
    await assert.rejects(
      () => transitionTask(root, "T-406", "concluida", { reason: "rito", ator: "exec-rodada-2" }),
      (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
    );

    // CONTROLE: um terceiro ator, que nunca executou nem julgou, continua fechando.
    // Sem esta linha o conserto poderia ter barrado todo mundo e ninguem notaria.
    await transitionTask(root, "T-406", "concluida", { reason: "rito conferido", ator: "integrador-W" });
    assert.equal(readTask(root, "T-406").state.status, "concluida");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-435 e OP-442: procuracao nao apaga o executor real da separacao", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op435-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-435", "Entrega por procuracao", "procurador", {
      montador: "executor-real", reivindicador: "executor-real",
    });

    const naRevisao = selecionar(root, "executor-real");
    assert.ok(naRevisao.recusadas.some((x) => x.id === "T-435" && /nao pode julga-la/.test(x.motivo)),
      "o despertar nao pode oferecer o merito ao executor oculto pela procuracao");

    await transitionTask(root, "T-435", "em_revisao", { ator: "critico" });
    escreverParecer(raiz, "T-435");
    await transitionTask(root, "T-435", "em_conformidade", { reason: "merito julgado", ator: "critico" });
    const noTerminal = selecionar(root, "executor-real");
    assert.ok(noTerminal.recusadas.some((x) => x.id === "T-435" && /nao pode julga-la/.test(x.motivo)),
      "o despertar precisa nomear a recusa no degrau terminal");
    await assert.rejects(
      () => transitionTask(root, "T-435", "concluida", { reason: "autoatestado", ator: "executor-real" }),
      (e) => e.code === "SEPARACAO_VIOLADA",
    );
    await transitionTask(root, "T-435", "concluida", { reason: "rito por terceiro", ator: "integrador" });
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-404: em_conformidade sem ator elegivel sai por bloqueada, e nao vira insolvel", async () => {
  // Fechar a memoria de atores (OP-220/OP-406) pode esgotar o conjunto elegivel na aresta
  // TERMINAL, e `em_conformidade` nao esta em BLOQUEAVEIS -- a saida lateral vem de
  // `NEXT.em_conformidade.add("bloqueada")`. Este teste afere que ela existe E que a
  // separacao nao a barra: uma tarefa sem ninguem que possa concluir tem de poder SAIR.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-op404-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-404", "Tarefa de teste da saida lateral", "exec-404");
    await transitionTask(root, "T-404", "em_revisao", { reason: "revisao", ator: "critico-404" });
    escreverParecer(raiz, "T-404", { severidade: "menor" });
    await transitionTask(root, "T-404", "em_conformidade", { reason: "merito julgado", ator: "critico-404" });

    // Os dois unicos atores da tarefa estao esgotados para a aresta terminal.
    for (const ator of ["exec-404", "critico-404"]) {
      await assert.rejects(
        () => transitionTask(root, "T-404", "concluida", { reason: "rito", ator }),
        (e) => e.code === "SEPARACAO_VIOLADA" || e.code === "QUORUM_INSUFICIENTE",
      );
    }

    // A saida lateral: qualquer um deles pode BLOQUEAR. Bloquear nao e atestar o rito --
    // e declarar que a tarefa nao tem saida com os atores disponiveis, e o achado sobe
    // ao diretor pela oportunidade que a porta exige.
    await transitionTask(root, "T-404", "bloqueada",
      { reason: "sem ator elegivel para a aresta terminal", ator: "critico-404", oportunidade: "OP-404" });
    assert.equal(readTask(root, "T-404").state.status, "bloqueada");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-404: tarefa sem ator elegivel escala ao diretor, em vez de sumir da fila", async () => {
  // O muro (OP-099) so conta quem RECEBEU a ordem e nao andou. Quem e barrado na SELECAO
  // nunca recebe nada, entao nao gastava ciclo -- e tambem nao contava. Resultado medido
  // nas cinco tarefas vivas em `em_conformidade`: zero tentativas gravadas, zero escaladas,
  // e o diretor sem saber que existiam. Este teste afere a contagem que faltava.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-esgotada-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    await entregar(root, "T-405", "Tarefa que esgota os atores", "exec-405");
    await transitionTask(root, "T-405", "em_revisao", { reason: "revisao", ator: "critico-405" });
    escreverParecer(raiz, "T-405", { severidade: "menor" });
    await transitionTask(root, "T-405", "em_conformidade", { reason: "merito julgado", ator: "critico-405" });

    // Primeira passada: cada um e barrado por um motivo proprio e a recusa fica gravada.
    let r = await despertar({ root, ator: "exec-405" });
    assert(r.recusadas.some((x) => x.id === "T-405" && /nao pode julga-la/.test(x.motivo)));
    r = await despertar({ root, ator: "critico-405" });
    assert(r.recusadas.some((x) => x.id === "T-405" && /julgou o merito/.test(x.motivo)));

    // Segunda passada: dois barrados distintos batem ATORES_ANTES_DE_ESCALAR. A tarefa
    // deixa de ser invisivel e vira ordem do diretor -- que tem a saida lateral para
    // `bloqueada` (fora de EXIGEM_ATOR, entao a separacao nao a barra).
    //
    // O esgotamento e servido a quem esta BARRADO. Ate 2026-08-26 a leitura era global e a
    // tarefa sumia da fila de TODO MUNDO: um ator perfeitamente elegivel recebia
    // "sem ator elegivel", sendo ele proprio o ator elegivel. `terceiro-405` e esse caso, e
    // a asercao logo abaixo e a guarda contra a volta do defeito.
    r = await despertar({ root, ator: "exec-405" });
    assert.equal(r.ordem.tarefa, "T-405");
    assert.equal(r.ordem.papel, "diretor");
    assert.equal(r.ordem.proximo_estado, null, "reservar nao pode julgar qual saida cabe");
    assert(/sem ator elegivel/.test(r.ordem.titulo), r.ordem.titulo);

    r = await despertar({ root, ator: "terceiro-405" });
    assert.equal(r.ordem.tarefa, "T-405");
    assert.equal(r.ordem.papel, "revisor-integrador", "ator elegivel recebe a ordem real, nao o esgotamento alheio");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-412: evidencia movida barra a triagem, e recertificar destrava", () => {
  // O envelhecimento medido em 2026-08-25 sobre as 243 abertas: 90 de 219 (41%) tinham um
  // arquivo citado alterado DEPOIS de a OP nascer, e a proporcao subia com a idade --
  // 23% (0-2 dias), 42% (3-7), 47% (8-14). Nada ligava a afirmacao ao que ela mediu, entao
  // o documento continuava `aberta` carregando premissa que ja nao era verdade.
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-evidencia-"));
  try {
    const alvo = path.join(raiz, "medido.js");
    fs.writeFileSync(alvo, "const x = 1;\n");
    const rel = path.relative(process.cwd(), alvo).split(path.sep).join("/");

    // Fora do projeto nao e evidencia deste repositorio.
    assert.equal(digestDe(rel), null, "arquivo fora do raiz do projeto nao deve ser digerido");

    // Dentro do projeto: intacta enquanto ninguem mexe.
    const dentro = "research/ferramentas/evidencia.js";
    const d = digestDe(dentro);
    assert.match(d, /^[0-9a-f]{12}$/);
    let v = aferir({ medido_em: [formatarDeclaracao(dentro, d)] });
    assert.equal(v.desatualizada, false);
    assert.equal(v.intactos.length, 1);
    assert.match(resumo(v), /intacta/);

    // Digest velho = evidencia movida.
    v = aferir({ medido_em: [`${dentro}@000000000000`] });
    assert.equal(v.desatualizada, true);
    assert.equal(v.movidos.length, 1);

    // Arquivo que sumiu e caso proprio: o conserto e reapontar, nao reler.
    v = aferir({ medido_em: ["research/ferramentas/nao-existe.js@abcabcabcabc"] });
    assert.equal(v.sumidos.length, 1);
    assert.equal(v.desatualizada, true);

    // Declarado sem digest nao conta como conferido -- seria o carimbo que o modulo evita.
    v = aferir({ medido_em: [dentro] });
    assert.equal(v.semBase.length, 1);
    assert.equal(v.intactos.length, 0);
    assert.equal(v.desatualizada, false, "sem base nao afirmamos que envelheceu");

    // Ausencia de `medido_em` NAO recusa: retroativo obrigatorio ja mordeu o repo duas vezes.
    v = aferir({});
    assert.equal(v.declarou, false);
    assert.equal(v.desatualizada, false);

    // A triagem: a mesma OP passa ou e recusada so pelo veredito da evidencia.
    const base = {
      id: "OP-999", tipo: "defeito", estado: "aberta", destino: "tarefa",
      titulo: "t", oportunidade: "corpo preenchido", morte: "criterio declarado",
    };
    assert.deepEqual(triar({ ...base, evidencia: aferir({ medido_em: [formatarDeclaracao(dentro, d)] }) }, []), []);
    const recusas = triar({ ...base, evidencia: aferir({ medido_em: [`${dentro}@000000000000`] }) }, []);
    assert.equal(recusas.length, 1);
    assert.match(recusas[0], /MOVIDA/);
    assert.match(recusas[0], /gravar-medicao --id OP-999/);
    // Sem declaracao continua triavel.
    assert.deepEqual(triar({ ...base, evidencia: aferir({}) }, []), []);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

// Z-073 (RES-T-136 secao 3.3). `recertificar` regravava `hash_legado` de toda linha da origem
// editada sem ler a fase; em `migrada` isso troca o que o digest certifica — dos bytes migrados
// para o arquivo de hoje. A guarda separa antes de calcular divergentes e dossies.
test("Z-073: recertificar nunca regrava linha em migrada, e conta as que pulou", () => {
  assert(FASES_NAO_RECERTIFICAVEIS.has("migrada"));
  for (const fase of FASES_NAO_RECERTIFICAVEIS) assert(PHASES.has(fase), `fase ${fase} precisa existir no ledger`);
  const linhas = [
    { entidade: "C-1", fase: "preparada" },
    { entidade: "C-2", fase: "validada" },
    { entidade: "C-3", fase: "migrada" },
    { entidade: "C-4", fase: "legado" },
  ];
  const { recertificaveis, puladas } = separarPorFase(linhas);
  assert.deepEqual(recertificaveis.map((r) => r.entidade), ["C-1", "C-2", "C-4"]);
  assert.deepEqual(puladas.map((r) => r.entidade), ["C-3"]);
});

// Z-006 (migrado de OP-422). O portao lia so o ultimo bloqueio com `.reverse().find`, entao uma
// tarefa bloqueada por DUAS oportunidades diferentes passava depois de superar so a mais
// recente — a anterior continuava aberta e nunca aparecia em lugar nenhum.
test("Z-006: bloqueio anterior ainda aberto nao passa escondido atras do mais recente", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  for (const id of ["OP-901", "OP-902"]) {
    fs.writeFileSync(path.join(oportunidades, `${id}-causa.md`),
      `---\nid: ${id}\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n`);
  }
  await createTask(root, { id: "T-906", title: "Dois bloqueios", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se a causa anterior for ignorada" });
  await transitionTask(root, "T-906", "contexto_pendente");
  await transitionTask(root, "T-906", "montando_contexto", { ator: "montador-906" });
  await transitionTask(root, "T-906", "bloqueada", { ator: "montador-906", reason: "primeira causa", oportunidade: "OP-901" });
  await transitionTask(root, "T-906", "contexto_pendente", { superarBloqueio: "OP-901", ator: "diretor-906", reason: "reescopo contorna a primeira causa sem encerra-la" });
  await transitionTask(root, "T-906", "montando_contexto", { ator: "montador-906" });
  await transitionTask(root, "T-906", "bloqueada", { ator: "montador-906", reason: "segunda causa", oportunidade: "OP-902" });

  // as duas continuam abertas: a mensagem tem de nomear as duas, e nao so a ultima
  await assert.rejects(
    () => transitionTask(root, "T-906", "contexto_pendente", { ator: "diretor-906", reason: "reescopo" }),
    (e) => e.code === "BLOQUEIO_AINDA_ABERTO" && /OP-901/.test(e.message) && /OP-902/.test(e.message),
  );
  // com duas causas abertas, superar em bloco esconderia a que ninguem viu
  await assert.rejects(
    () => transitionTask(root, "T-906", "contexto_pendente", { superarBloqueio: true, ator: "diretor-906", reason: "reescopo por cima das duas causas abertas" }),
    (e) => e.code === "SUPERACAO_INCOMPLETA",
  );
  // nomear so uma tambem nao passa, e o erro diz qual falta
  await assert.rejects(
    () => transitionTask(root, "T-906", "contexto_pendente", { superarBloqueio: "OP-902", ator: "diretor-906", reason: "reescopo nomeando apenas a causa recente" }),
    (e) => e.code === "SUPERACAO_INCOMPLETA" && /OP-901/.test(e.message),
  );
  const superada = await transitionTask(root, "T-906", "contexto_pendente", {
    superarBloqueio: "OP-901,OP-902", ator: "diretor-906", reason: "reescopo contorna as duas causas abertas, ambas nomeadas",
  });
  assert.equal(superada.state.status, "contexto_pendente");
  assert.equal(superada.event.payload.superou_bloqueio, "OP-901,OP-902");
});

// Z-006: causa ja encerrada nao prende mais ninguem, e uma causa aberta sozinha continua
// aceitando `true` — nomear nao acrescentaria informacao nenhuma nesse caso.
test("Z-006: uma causa aberta sozinha ainda passa por --superar-bloqueio true", async (t) => {
  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  const oportunidades = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(oportunidades, { recursive: true });
  fs.writeFileSync(path.join(oportunidades, "OP-903-causa.md"), "---\nid: OP-903\ntipo_documento: investigacao.oportunidade\nestado: encerrada\n---\n");
  fs.writeFileSync(path.join(oportunidades, "OP-904-causa.md"), "---\nid: OP-904\ntipo_documento: investigacao.oportunidade\nestado: aberta\n---\n");
  await createTask(root, { id: "T-907", title: "Uma encerrada, uma aberta", role: "agente-cientifico", objective: "teste", instructions: "teste", morte: "falha se a encerrada prender" });
  await transitionTask(root, "T-907", "contexto_pendente");
  await transitionTask(root, "T-907", "montando_contexto", { ator: "montador-907" });
  await transitionTask(root, "T-907", "bloqueada", { ator: "montador-907", reason: "causa ja resolvida", oportunidade: "OP-903" });
  await transitionTask(root, "T-907", "contexto_pendente", { ator: "diretor-907", reason: "a causa foi encerrada" });
  await transitionTask(root, "T-907", "montando_contexto", { ator: "montador-907" });
  await transitionTask(root, "T-907", "bloqueada", { ator: "montador-907", reason: "causa viva", oportunidade: "OP-904" });
  const superada = await transitionTask(root, "T-907", "contexto_pendente", {
    superarBloqueio: true, ator: "diretor-907", reason: "uma unica causa aberta, superada deliberadamente",
  });
  assert.equal(superada.event.payload.superou_bloqueio, "OP-904");
});

// Z-005 (migrado de OP-188). `main()` escrevia a projecao incondicionalmente: o gatilho da secao
// 1 de `melhoria-continua.md` nunca era consultado, e a projecao nunca dizia qual item disparou.
test("Z-005: o gatilho da retrospectiva e medido, e os itens manuais nao se inferem sozinhos", (t) => {
  const { ITENS_GATILHO, gatilho } = require("../ferramentas/retrospectiva.js");

  // os quatro itens da secao 1, e so dois sao mecanicos
  assert.deepEqual(Object.keys(ITENS_GATILHO).sort(),
    ["bloqueante_reincidente", "defeito_de_fluxo", "devolucoes", "terminais"]);
  assert.equal(ITENS_GATILHO.terminais.limiar, 10);
  assert.equal(ITENS_GATILHO.devolucoes.limiar, 3);
  assert.equal(ITENS_GATILHO.bloqueante_reincidente.manual, true);
  assert.equal(ITENS_GATILHO.defeito_de_fluxo.manual, true);

  const raiz = temporaryRoot(t), root = path.join(raiz, "research", "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const medida = (n) => ({ data: "2026-08-26", pulso: { periodo: { inicio: "2026-08-20", fim: "2026-08-26" }, terminais_por_classe: n ? [{ classe: "pesquisa", n }] : [] } });

  // fila parada: nenhum item cruza, e a ferramenta nao inventa gatilho
  const parado = gatilho(medida(0), { root });
  assert.equal(parado.disparou, false);
  assert.deepEqual(parado.cruzados, []);
  assert.equal(parado.medido.terminais, 0);

  // dez terminais cruzam o item mecanico, e o numero fica registrado
  const cheio = gatilho(medida(10), { root });
  assert.equal(cheio.disparou, true);
  assert.equal(cheio.cruzados[0].chave, "terminais");
  assert.equal(cheio.cruzados[0].numero, 10);
  assert.equal(cheio.cruzados[0].declarado, false);

  // nove nao cruzam: o limiar e >= 10, e nove ficaria a um passo de emitir sozinho
  assert.equal(gatilho(medida(9), { root }).disparou, false);

  // item manual so entra quando alguem o declara, e fica marcado como declarado
  const declarado = gatilho(medida(0), { root, gatilho: "defeito_de_fluxo" });
  assert.equal(declarado.disparou, true);
  assert.equal(declarado.cruzados[0].chave, "defeito_de_fluxo");
  assert.equal(declarado.cruzados[0].declarado, true);

  // chave inventada nao vira gatilho
  assert.equal(gatilho(medida(0), { root, gatilho: "porque-sim" }).disparou, false);
});

test("Z-005: a projecao declara qual item do gatilho a produziu", () => {
  const { medir, renderizar } = require("../ferramentas/retrospectiva.js");
  // a forma de `m` vem de `medir()` de proposito: montar o objeto a mao amarraria o teste a
  // trinta campos que nao sao o que ele mede. O que se afirma aqui e so a secao `## Gatilho`.
  const m = medir();
  const g = {
    desde: "2026-08-20", medido: { terminais: 12, devolucoes: 1 }, disparou: true,
    cruzados: [{ chave: "terminais", numero: 12, limiar: 10, texto: "tarefas terminais desde a ultima retrospectiva", declarado: false }],
  };
  const texto = renderizar(m, [], g);
  assert.ok(texto.includes("## Gatilho"));
  assert.ok(texto.includes("**terminais** = 12 (limiar 10)"));
  assert.ok(texto.includes("<!-- gatilho terminais=12 -->"));

  // emitida por --forcar tem de dizer que nao houve gatilho, e nao ficar calada
  const forcada = renderizar(m, [], { desde: "2026-08-20", medido: { terminais: 1, devolucoes: 0 }, disparou: false, cruzados: [] });
  assert.ok(forcada.includes("**nenhum** — emitida com `--forcar`"));
  assert.ok(forcada.includes("forcada=1"));

  // sem `g`, a secao nao aparece: projecao antiga continua renderizavel
  assert.equal(renderizar(m, []).includes("## Gatilho"), false);
});

// Z-003 (migrado de OP-100). Encerrar uma oportunidade nao era um comando: mudava-se o campo
// `estado` a mao, e sem ato nao havia onde conferir nada. O efeito medido foi parecer bloqueante
// que continuava aberto contra a tarefa de origem depois de a causa ter sido consertada fora
// dela — ninguem reavaliava porque ninguem era avisado.
test("Z-003: encerrar oportunidade nomeia os pareceres bloqueantes abertos da origem", (t) => {
  const { encerrarOportunidade } = require("../ferramentas/oportunidades.js");
  const raiz = temporaryRoot(t);
  const ops = path.join(raiz, "research", "oportunidades");
  const revisoes = path.join(raiz, "research", "revisoes");
  fs.mkdirSync(ops, { recursive: true });
  fs.mkdirSync(revisoes, { recursive: true });

  const escreverOp = (id, origem) => {
    const arquivo = path.join(ops, `${id}-causa.md`);
    fs.writeFileSync(arquivo, `---\nid: ${id}\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: aberta\norigem: ${origem}\ncriado_em: 2026-08-26\natualizado_em: 2026-08-26\n---\n\n# ${id} — causa\n`);
    fs.writeFileSync(arquivo.replace(/\.md$/, ".log.md"), "# Histórico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------|---------------|\n");
    return arquivo;
  };
  escreverOp("OP-910", "T-910 (diretor)");
  escreverOp("OP-911", "T-911 (diretor)");
  fs.writeFileSync(path.join(revisoes, "RC-T-910.md"), "---\nid: RC-T-910\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nalvo_entidade: T-910\nseveridade: bloqueante\nestado: aberta\n---\n\n# RC-T-910\n");
  // parecer resolvido nao prende, e parecer `maior` tambem nao: so bloqueante aberto e porta
  fs.writeFileSync(path.join(revisoes, "RC-T-911.md"), "---\nid: RC-T-911\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nalvo_entidade: T-911\nseveridade: bloqueante\nestado: resolvida\n---\n\n# RC-T-911\n");

  const motivo = "a causa medida foi consertada fora da tarefa de origem";
  const artefato = "research/tarefas/T-910/outbox/resultado.md";
  assert.throws(
    () => encerrarOportunidade("OP-910", { motivo, artefato, raiz, papel: "revisor-integrador" }),
    (e) => /RC-T-910/.test(e.message) && /reavaliado/.test(e.message),
  );
  // parecer resolvido: encerra sem atrito
  const limpa = encerrarOportunidade("OP-911", { motivo, artefato, raiz, papel: "revisor-integrador" });
  assert.equal(limpa.pareceres.length, 0);
  assert.match(fs.readFileSync(path.join(ops, "OP-911-causa.md"), "utf8"), /^estado: encerrada$/m);

  // a saida por cima existe, mas fica escrita no historico com o id do parecer
  const porCima = encerrarOportunidade("OP-910", { motivo, artefato, raiz, mesmoComParecer: true, papel: "revisor-integrador" });
  assert.deepEqual(porCima.pareceres, ["RC-T-910"]);
  const log = fs.readFileSync(path.join(ops, "OP-910-causa.log.md"), "utf8");
  assert.ok(log.includes("RC-T-910"), "o parecer superado tem de ficar no historico");
  assert.throws(() => encerrarOportunidade("OP-910", { motivo, artefato, raiz, papel: "revisor-integrador" }), /ja esta encerrada/);
});

test("Z-003: encerrar exige id valido e motivo com substancia", (t) => {
  const { encerrarOportunidade } = require("../ferramentas/oportunidades.js");
  const raiz = temporaryRoot(t);
  assert.throws(() => encerrarOportunidade("nada", { motivo: "x".repeat(30), raiz }), /--id obrigatorio/);
  assert.throws(() => encerrarOportunidade("OP-912", { motivo: "curto", raiz }), /--motivo obrigatorio/);
});

// Z-065. `oportunidade.schema.md:47` exige que `encerrada` aponte o artefato que a resolveu, e
// nada no caminho de `encerrar` cobrava isso: o unico portao (`pareceresBloqueantesDaOrigem`) so
// dispara quando a `origem` casa `/T-[0-9]{2,}/`, e em `OP-018` ele passou vazio. Medido em
// 2026-09-07: 398 documentos em `encerrada`, 218 sem entrada de historico do ato.
test("Z-065: encerrar exige o artefato que resolveu, e o grava na linha do ato", (t) => {
  const { encerrarOportunidade } = require("../ferramentas/oportunidades.js");
  const raiz = temporaryRoot(t);
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  // `origem` SEM `T-NNN`, que e a instancia medida (`OP-018`): ali o portao de parecer nao
  // dispara, e ate Z-065 nao restava nenhuma exigencia no caminho de `encerrar`.
  const arquivo = path.join(ops, "OP-920-causa.md");
  fs.writeFileSync(arquivo, "---\nid: OP-920\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: aberta\norigem: retrospectiva:bloqueios-abertos (2026-08-12)\ncriado_em: 2026-09-07\natualizado_em: 2026-09-07\n---\n\n# OP-920 causa\n");
  fs.writeFileSync(arquivo.replace(/\.md$/, ".log.md"), "# Historico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------|---------------|\n");

  const motivo = "a causa medida foi consertada fora da tarefa de origem";
  assert.throws(() => encerrarOportunidade("OP-920", { motivo, raiz }), /--artefato obrigatorio/);
  assert.throws(() => encerrarOportunidade("OP-920", { motivo, artefato: "  ", raiz }), /--artefato obrigatorio/);
  // `parseArgs` transforma flag sem valor em "true": aceitar isso gravaria rastro falso
  assert.throws(() => encerrarOportunidade("OP-920", { motivo, artefato: "true", raiz }), /--artefato obrigatorio/);

  const feito = encerrarOportunidade("OP-920", { motivo, artefato: "research/ferramentas/validar.js", raiz, papel: "revisor-integrador" });
  assert.equal(feito.artefato, "research/ferramentas/validar.js");
  assert.match(fs.readFileSync(arquivo, "utf8"), /^estado: encerrada$/m);
  // o rastro vai na MESMA linha do ato que gravou o estado, e com o prefixo que a guarda de
  // `validar.js` procura
  const log = fs.readFileSync(arquivo.replace(/\.md$/, ".log.md"), "utf8");
  assert.match(log, /artefato: research\/ferramentas\/validar\.js/);
  assert.ok(log.includes(motivo), "o motivo original nao pode ser engolido pelo prefixo");
});

// Z-065, a outra metade. `validar.js:300` declarava em comentario a simetria dos tres rotulos,
// mas so `recusada` e `sem_desfecho` viraram codigo: para `encerrada` nao havia verificacao
// nenhuma. Este teste trava as DUAS coisas ao mesmo tempo — que a guarda cobra o rastro do ato
// novo, E que ela nao reprova o acervo, que e a razao de ela ser datada. Medido em 2026-09-07:
// 398 documentos em `encerrada`, 218 sem entrada de historico do ato; uma guarda no molde exato
// da de `sem_desfecho` reprovaria os 218, que e o oposto do servico dela.
test("Z-065: validar cobra o artefato de 'encerrada' no ato novo, e nao reprova o acervo", (t) => {
  const { validateResearch } = require("../ferramentas/validar.js");
  const { appendHistory } = require("../ferramentas/historico.js");
  const raiz = temporaryRoot(t);
  const ops = path.join(raiz, "research", "oportunidades");
  fs.mkdirSync(ops, { recursive: true });
  const arquivo = path.join(ops, "OP-903-fixture.md");
  const historia = `${arquivo.slice(0, -3)}.log.md`;

  // `ato` e null quando o documento foi posto em `encerrada` a mao, que e o caso dos 218.
  const problemas = (ato) => {
    fs.rmSync(historia, { force: true });
    fs.writeFileSync(arquivo, [
      "---", "id: OP-903", "tipo_documento: investigacao.oportunidade", "estado_documental: ativo",
      "autoria: Guilherme Farias Lima", "tipo: defeito", "estado: encerrada",
      "origem: retrospectiva:bloqueios-abertos (2026-08-12)",
      "criado_em: 2026-08-12", "atualizado_em: 2026-09-08", "---", "", "# OP-903 fixture", "",
    ].join("\n"));
    createHistory(arquivo, { motivo: "fixture criada pelo proprio caso de teste", papel: "arquiteto", origem: "operacao.test.js", data: "2026-08-12", root: raiz });
    if (ato) appendHistory(arquivo, { motivo: ato.motivo, papel: "sistema", origem: "oportunidades.js encerrar", tipo: "reclassificacao", data: ato.data });
    return validateResearch(raiz).issues.filter((i) => /OP-903/.test(i) && /exige o artefato/.test(i));
  };

  // o ato novo sem artefato e o unico caso acusado
  assert.ok(
    problemas({ data: "2026-09-08", motivo: "a causa foi consertada fora da tarefa de origem" }).some((i) => /exige o artefato/.test(i)),
    "ato de encerramento posterior ao corte sem 'artefato:' tem de ser acusado",
  );
  assert.deepEqual(
    problemas({ data: "2026-09-08", motivo: "artefato: research/ferramentas/validar.js — a causa foi consertada" }),
    [],
    "o mesmo ato com o rastro tem de passar",
  );
  // ACERVO: as duas formas em que os 398 aparecem no disco, e nenhuma pode ser reprovada
  assert.deepEqual(
    problemas({ data: "2026-09-05", motivo: "encerrada antes de --artefato existir" }),
    [],
    "ato anterior ao corte nao pode ser reprovado: quem o gravou nao tinha como saber",
  );
  assert.deepEqual(problemas(null), [], "documento sem ato nenhum (os 218) nao pode ser reprovado");
});

// Z-004 (migrado de OP-184). O braco 2 do criterio de morte de T-067 era decidivel pela
// aritmetica ANTES de a tarefa rodar: a taxa do ponto mais caro ja executado dava o piso, e o
// ponto pedido custava ordens de grandeza a mais. A tarefa queimou uma rodada confirmando a conta.
test("Z-004: criterio de morte que nomeia faixa exige orcamento declarado com numero", () => {
  const { conferirOrcamento, exigeOrcamento } = require("../ferramentas/planejar.js");

  // o gatilho e a palavra que a norma usa, e nao uma heuristica sobre o formato
  assert.equal(exigeOrcamento("falha se a faixa aritmetica alcancada nao superar m=4"), true);
  assert.equal(exigeOrcamento("FAIXA em maiuscula tambem"), true);
  assert.equal(exigeOrcamento("falha se o valor divergir na terceira casa decimal"), false);
  assert.equal(exigeOrcamento(""), false);
  assert.equal(exigeOrcamento(null), false);

  // criterio sem faixa nao paga pedagio nenhum
  assert.equal(conferirOrcamento({ id: "OP-920", morte: "falha se divergir na terceira casa" }, {}), null);

  // com faixa e sem orcamento, recusa — e a mensagem diz o que fazer
  assert.throws(
    () => conferirOrcamento({ id: "OP-921", morte: "falha se a faixa nao superar m=4" }, {}),
    (e) => /nomeia FAIXA/.test(e.message) && /--orcamento/.test(e.message),
  );

  // orcamento sem numero nao pode ser conferido nem refutado
  assert.throws(
    () => conferirOrcamento({ id: "OP-922", morte: "faixa" }, { orcamento: "vai caber tranquilo" }),
    (e) => /nao tem numero nenhum/.test(e.message),
  );

  // a conta declarada passa, venha da linha de comando ou da secao da oportunidade
  const conta = "107186761 coeficientes a 1,23e5/s = 871 s";
  assert.equal(conferirOrcamento({ id: "OP-923", morte: "faixa" }, { orcamento: conta }), conta);
  assert.equal(conferirOrcamento({ id: "OP-924", morte: "faixa", orcamento: conta }, {}), conta);
});

// A regra "a fila de oportunidades e so ciencia" existia so dentro de `zeladoria.js criar`, que
// recusa o que nao e dela, e nada na ponta de `oportunidades.js`. Medido em 2026-08-26: `OP-466`
// nasceu ali sobre `tarefas.js`, ferramenta do fluxo. A regra vazava a cada rodada dos agentes.
test("o titulo que nomeia so ferramenta do fluxo ou norma e roteado para a zeladoria", () => {
  const { rotaDoTitulo } = require("../ferramentas/oportunidades.js");

  // o caso real que vazou
  const vazou = rotaDoTitulo("julgadoresDaEntrega de tarefas.js:608 conta bloqueio partindo de em_conformidade");
  assert.equal(vazou.fila, "zeladoria");
  assert.equal(vazou.alvo, "tarefas.js");

  for (const titulo of [
    "retrospectiva.js main() emite a projecao sem checar melhoria-continua.md secao 1",
    "AGENTS.md secao 3 nao lista a ferramenta de zeladoria",
    "despertar.js serve ordem sem lease quando proximo_estado e null",
  ]) assert.ok(rotaDoTitulo(titulo), titulo);
});

// O julgamento le so o TITULO, entao e conservador de proposito: o desvio so acontece quando o
// titulo e inequivoco. Errar para o lado da oportunidade mantem o achado na fila que ja existe.
test("o roteamento nao desvia ciencia, nem titulo ambiguo, nem titulo sem arquivo", () => {
  const { rotaDoTitulo } = require("../ferramentas/oportunidades.js");

  // codigo de EXPERIMENTO e instrumento cientifico, e nao ferramenta do fluxo
  assert.equal(rotaDoTitulo("hecke_ap.js:117 testa Number.isInteger sobre divisao BigInt"), null);
  assert.equal(rotaDoTitulo("m2_ec_logdetrend.c:324 testa t_logfit nas tres ramificacoes"), null);

  // dois alvos, vence o mais alto: se um deles e ciencia, fica na oportunidade
  assert.equal(rotaDoTitulo("propor.js grava classe errada e REGISTRY.md fica inconsistente"), null);

  // sem arquivo nomeado nao ha o que julgar, e o padrao e nao mexer
  assert.equal(rotaDoTitulo("o criterio de morte de T-053 e insatisfazivel por construcao"), null);
  assert.equal(rotaDoTitulo(""), null);
  assert.equal(rotaDoTitulo(null), null);
});

// Z-058: `--papel-alvo agente-cientifico` e o autor DECLARANDO a fila, e o desvio le so o titulo,
// que e heuristica. Ate 2026-09-07 a heuristica vencia a declaracao. Medido no caso real: a
// proposta 3 de `T-105` foi decidida por `agente-3` como oportunidade com
// `papel-alvo: agente-cientifico`, e nasceu na zeladoria como `Z-057` porque o titulo nomeia
// `retrospectiva.js`; so voltou para a fila certa quando um zelador a promoveu a mao (`OP-643`).
test("Z-058: papel-alvo cientifico declarado bloqueia o desvio que o titulo sozinho faria", () => {
  const { rotaDoTitulo } = require("../ferramentas/oportunidades.js");

  // o titulo real de Z-057, encurtado: sem a declaracao, o desvio acontece
  const titulo = "o controle shuffle de RES-T-105 nao separa a multiplicidade, e qualquer conserto "
    + "de retrospectiva.js que passe a acusar N estados publicara um N indistinguivel do acaso";
  const semDeclaracao = rotaDoTitulo(titulo);
  assert.equal(semDeclaracao.fila, "zeladoria");
  assert.equal(semDeclaracao.alvo, "retrospectiva.js");

  // com a declaracao, o MESMO titulo fica na oportunidade
  assert.equal(rotaDoTitulo(titulo, "agente-cientifico"), null);
  assert.equal(rotaDoTitulo(titulo, "  agente-cientifico  "), null);

  // CONTROLE, e sem ele a asercao acima passaria contra um codigo que aceitasse `--papel-alvo`
  // qualquer: o corte e estreito, e papel de FLUXO continua sendo desviado. A fila de
  // oportunidades e so ciencia, e e o papel cientifico que a nomeia.
  for (const papel of ["diretor", "planejador", "zelador", "revisor-critico", "", null, undefined]) {
    const r = rotaDoTitulo(titulo, papel);
    assert.ok(r, `papel de fluxo '${papel}' nao pode bloquear o desvio`);
    assert.equal(r.fila, "zeladoria");
  }
});

// Z-010: a porta esta certa, mas derrubar o despertar nao. Medido em 2026-08-26 com
// `--ator agente-3 --reservar`: duas propostas sem `- classe:` em T-053 dispararam
// PROPOSTAS_PENDENTES dentro do `--reservar`, o erro subiu ate o `.catch` de `main`, e o
// processo saiu com exit 1, stdout vazio e nenhuma `ordem` — nem `ordem: null` com
// `recusadas`, que e a forma que DESPERTAR.md secao 2 manda o agente interpretar. O agente
// acordava sem trabalho por causa de um defeito de forma em outra pasta.
test("Z-010: porta batida no --reservar devolve a ordem sem reserva, e nao mata o despertar", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  const L = (a) => a.join(String.fromCharCode(10));

  await entregar(root, "T-710", "Tarefa com proposta pendente", "agente-a");
  const td = path.join(root, "T-710");
  iniciar(td);
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
    L(["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""]));

  // A ordem sai. Antes do conserto, esta chamada rejeitava e o processo morria.
  const r = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(r.ordem.tarefa, "T-710");
  assert.equal(r.ordem.papel, "revisor-critico");

  // E sai dizendo que nao reservou, com o codigo da porta e a instrucao que ela ja escreve.
  assert.equal(r.ordem.reserva_recusada.codigo, "PROPOSTAS_PENDENTES");
  assert.equal(r.ordem.reserva_recusada.estado_alvo, "em_revisao");
  assert.match(r.ordem.reserva_recusada.motivo, /propor\.js confirmar/);
  assert.ok(r.recusadas.some((x) => x.id === "T-710" && /PROPOSTAS_PENDENTES/.test(x.motivo)));

  // Nenhuma porta afrouxada: a transicao NAO aconteceu.
  assert.equal(readTask(root, "T-710").state.status, "resultado_entregue");

  // E o caminho de saida continua sendo o que a porta manda: decidir, depois reservar.
  await confirmar(td, { ator: "critico-b", executor: "agente-a", aceitar: "nenhuma", root });
  const depois = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(depois.ordem.reserva_recusada, undefined);
  assert.equal(readTask(root, "T-710").state.status, "em_revisao");
});

// OP-112: as duas chamadas selecionam T-720 antes que qualquer uma atravesse o lock de
// mutacao. A vencedora reserva T-720; a perdedora recebe INVALID_TRANSITION e precisa voltar
// ao seletor, nomear a colisao em `recusadas` e reservar T-721 — nao morrer, nem devolver a
// mesma pasta sob o estado novo.
test("OP-112: perdedor de duas reservas concorrentes recebe a proxima tarefa", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-720", "Primeira entrega concorrida", "executor-a");
  await entregar(root, "T-721", "Segunda entrega servivel", "executor-a");

  // Z-063: "as duas chamadas" sao duas AGENDAS, e agenda e ator — com o mesmo nome nos dois
  // lados isto pediria que um unico ator recebesse duas ordens na mesma rodada, que e o que
  // DESPERTAR.md secao 7 proibe e a guarda de rodada agora recusa. A colisao que OP-112 mede
  // (perdedor do lock volta ao seletor e pega a proxima) e a mesma com dois atores.
  const resultados = await Promise.all([
    despertar({ root, ator: "critico-b", reservar: true }),
    despertar({ root, ator: "critico-c", reservar: true }),
  ]);

  assert.deepEqual(new Set(resultados.map((r) => r.ordem?.tarefa)), new Set(["T-720", "T-721"]));
  const perdedor = resultados.find((r) => r.ordem?.tarefa === "T-721");
  assert.ok(perdedor.recusadas.some((r) => r.id === "T-720" && /INVALID_TRANSITION/.test(r.motivo)));
  assert.equal(readTask(root, "T-720").state.status, "em_revisao");
  assert.equal(readTask(root, "T-721").state.status, "em_revisao");
});

// Z-063: `DESPERTAR.md` secao 7 diz "uma rodada, uma ordem" e nada em `despertar.js` conferia
// isso — as tres leases existentes sao por TAREFA ou pela FILA, nenhuma por ATOR. Medido em
// T-078 no dia 2026-09-07: `agente-1` chamou `--reservar` tres vezes, a primeira gravou uma
// transicao real e as duas seguintes devolveram uma ordem DIFERENTE, sem recusa e sem rastro.
test("Z-063: a segunda chamada do mesmo ator devolve a MESMA ordem, nao uma segunda", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-760", "Primeira entrega da rodada", "executor-a");
  await entregar(root, "T-761", "Segunda entrega, que nao pode ser aberta", "executor-a");

  const primeira = await despertar({ root, ator: "critico-b", reservar: true });
  assert.ok(primeira.ordem.tarefa);
  assert.equal(primeira.rodada.repetida, false);
  const aberta = primeira.ordem.tarefa;
  const outra = aberta === "T-760" ? "T-761" : "T-760";

  const segunda = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(segunda.rodada.repetida, true, "a repeticao se declara, nao se disfarca de ordem nova");
  assert.deepEqual(segunda.ordem, primeira.ordem, "identica, byte a byte: o agente que reiniciou retoma o mesmo trabalho");
  assert.equal(readTask(root, outra).state.status, "resultado_entregue", "a outra tarefa nao pode ser aberta na mesma rodada");

  // E o caminho de saida existe e e explicito: encerrada a rodada, a proxima serve trabalho novo.
  assert.match(segunda.rodada.como_encerrar, /lease\.js release/);
  encerrarRodada(root, "critico-b");
  const terceira = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(terceira.ordem.tarefa, outra, "rodada encerrada libera a proxima ordem");
});

// Z-063, contrapartida: a guarda protege o ato de SERVIR trabalho, e ordem que bateu numa porta
// nao serviu nada. Sem esta excecao o proprio caminho de recuperacao que DESPERTAR.md secao 2
// manda ("resolve o que a porta pede, e reserva") ficaria preso na ordem congelada.
test("Z-063: ordem que nao reservou nao consome a rodada", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-762", "Entrega com proposta pendente", "executor-a");
  const td = path.join(root, "T-762");
  iniciar(td);
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
    ["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""].join(String.fromCharCode(10)));

  const batida = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(batida.ordem.reserva_recusada.codigo, "PROPOSTAS_PENDENTES");
  assert.equal(batida.rodada, undefined, "sem reserva, sem rodada consumida");

  await confirmar(td, { ator: "critico-b", executor: "executor-a", aceitar: "nenhuma", root });
  const depois = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(depois.ordem.reserva_recusada, undefined);
  assert.equal(depois.rodada.repetida, false, "a rodada so e consumida quando a ordem de fato reserva");
  assert.equal(readTask(root, "T-762").state.status, "em_revisao");
});

// Z-071: a chamada que segue a porta reavaliava a escada inteira. Medido em 2026-09-10:
// `agente-1` recebeu T-125 com PROPOSTAS_PENDENTES, confirmou as propostas — ja agindo como
// revisor dela — e a segunda chamada trouxe T-077 (escalada) porque a faixa mudou no intervalo.
// Aqui a faixa que aparece no intervalo e a zeladoria, que fica acima de tudo na escada.
test("Z-071: depois de uma porta, a chamada seguinte re-serve a mesma tarefa, nao outra ordem", async (t) => {
  const base = temporaryRoot(t);
  const root = path.join(base, "research", "tarefas");
  const { criar } = require("../ferramentas/zeladoria.js");
  await entregar(root, "T-771", "Entrega com proposta pendente", "executor-a");
  const td = path.join(root, "T-771");
  iniciar(td);
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
    ["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""].join(String.fromCharCode(10)));

  const batida = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(batida.ordem.tarefa, "T-771");
  assert.equal(batida.ordem.reserva_recusada.codigo, "PROPOSTAS_PENDENTES");
  assert.match(batida.ordem.reserva_recusada.proxima_chamada, /somente T-771/);

  // No intervalo, nasce trabalho acima na escada.
  criar({ titulo: "corrigir texto operacional de teste", alvo: "research/ferramentas/despertar.js", origem: "Z-071", raiz: path.join(base, "research", "zeladoria"), saida: path.join(base, "fila.md") });
  await confirmar(td, { ator: "critico-b", executor: "executor-a", aceitar: "nenhuma", root });

  const depois = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(depois.ordem.tarefa, "T-771", "a segunda chamada e a mesma rodada: nao pode trazer a zeladoria");
  assert.equal(depois.ordem.reserva_recusada, undefined);
  assert.deepEqual(depois.rodada.apos_porta, { tarefa: "T-771", codigo: "PROPOSTAS_PENDENTES" });
  assert.equal(readTask(root, "T-771").state.status, "em_revisao");

  // CONTROLE: a zeladoria estava de fato acima — outro ator, sem vinculo, a recebe. Sem isto a
  // asercao acima passaria contra um codigo em que a zeladoria nunca teria sido servida.
  const outro = await despertar({ root, ator: "critico-c", reservar: true });
  assert.equal(outro.ordem.papel, "zelador");

  // O vinculo foi consumido pela reserva: a repeticao agora e a ordem servida, identica.
  const repetida = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(repetida.rodada.repetida, true);
  assert.deepEqual(repetida.ordem, depois.ordem);
});

// Z-071, o lado da recusa: se a tarefa vinculada nao produz mais ordem para este ator, a rodada
// termina vazia — e nao cai na escada, que e o encadeamento que o vinculo existe para impedir.
test("Z-071: tarefa vinculada que nao serve mais este ator encerra a rodada, sem outra ordem", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-772", "Entrega com proposta pendente", "executor-a");
  await entregar(root, "T-773", "Outra entrega servivel", "executor-a");
  const td = path.join(root, "T-772");
  iniciar(td);
  fs.appendFileSync(path.join(td, "outbox", "propostas.md"),
    ["", "### tarefa: proposta esquecida", "- morte: um criterio qualquer", ""].join(String.fromCharCode(10)));

  const batida = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(batida.ordem.tarefa, "T-772");
  assert.equal(batida.ordem.reserva_recusada.codigo, "PROPOSTAS_PENDENTES");

  // No intervalo outro ator leva a tarefa a um estado terminal.
  await confirmar(td, { ator: "critico-b", executor: "executor-a", aceitar: "nenhuma", root });
  await transitionTask(root, "T-772", "em_revisao", { ator: "critico-c" });
  await transitionTask(root, "T-772", "cancelada", { ator: "critico-c", reason: "teste" });

  const depois = await despertar({ root, ator: "critico-b", reservar: true });
  assert.equal(depois.ordem, null, "a outra entrega nao pode ser servida na mesma rodada");
  assert.ok(depois.recusadas.some((r) => r.id === "rodada" && /Z-071/.test(r.motivo)));
  assert.equal(readTask(root, "T-773").state.status, "resultado_entregue");
});

// OP-358: estes degraus nao podem transicionar ao reservar, porque isso seria julgar. A
// exclusao e uma lease de trabalho separada: duas agendas escolhem T-730, uma marca a visita
// atomicamente e a outra segue para T-731 sem que o estado de nenhuma seja antecipado.
test("OP-358: duas reservas de veredito nao entregam a mesma tarefa", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-730", "Primeiro parecer em curso", "executor-a");
  await entregar(root, "T-731", "Segundo parecer em curso", "executor-a");
  await transitionTask(root, "T-730", "em_revisao", { ator: "critico-preparo" });
  await transitionTask(root, "T-731", "em_revisao", { ator: "critico-preparo" });

  const resultados = await Promise.all([
    despertar({ root, ator: "critico-b", reservar: true }),
    despertar({ root, ator: "critico-c", reservar: true }),
  ]);

  assert.deepEqual(new Set(resultados.map((r) => r.ordem?.tarefa)), new Set(["T-730", "T-731"]));
  assert.ok(resultados.every((r) => r.ordem.lease_veredito_token));
  assert.ok(resultados.some((r) => r.recusadas.some((x) => x.id === "T-730"
    && /(LOCK_BUSY|veredito em curso)/.test(x.motivo))));
  assert.equal(readTask(root, "T-730").state.status, "em_revisao");
  assert.equal(readTask(root, "T-731").state.status, "em_revisao");
});

// OP-381: a marca nao pode ser apenas dica para o seletor. Enquanto ela esta viva, a
// transicao que consome o degrau exige o token e a mesma identidade que recebeu a ordem.
test("OP-381: terceiro ator nao fecha veredito reservado", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  await entregar(root, "T-740", "Veredito protegido por token", "executor-a");
  await transitionTask(root, "T-740", "em_revisao", { ator: "critico-preparo" });

  const merito = await despertar({ root, ator: "critico-b", reservar: true });
  assert.ok(merito.ordem.lease_veredito_token);
  await assert.rejects(
    transitionTask(root, "T-740", "em_conformidade", { ator: "critico-c", reason: "tentativa concorrente" }),
    (e) => e.code === "VERDICT_LEASE_REQUIRED" && /critico-b/.test(e.message),
  );
  escreverParecer(raiz, "T-740", { ator: "critico-b" });
  await transitionTask(root, "T-740", "em_conformidade", {
    ator: "critico-b", reason: "merito julgado", verdictToken: merito.ordem.lease_veredito_token,
  });

  const rito = await despertar({ root, ator: "integrador-d", reservar: true });
  assert.ok(rito.ordem.lease_veredito_token);
  await assert.rejects(
    transitionTask(root, "T-740", "concluida", { ator: "integrador-e", reason: "tentativa concorrente" }),
    (e) => e.code === "VERDICT_LEASE_REQUIRED" && /integrador-d/.test(e.message),
  );
  await transitionTask(root, "T-740", "concluida", {
    ator: "integrador-d", reason: "rito atestado", verdictToken: rito.ordem.lease_veredito_token,
  });
  assert.equal(readTask(root, "T-740").state.status, "concluida");
});

// A nomeacao de subator saiu da prosa e virou alocacao (2026-08-27). O teste existe porque a
// falha anterior era exatamente "a regra estava escrita e ninguem a conferia": deixa-la de
// novo sem asercao repetiria a causa, nao so o efeito.
test("subator: a ordem de esgotamento aloca o proximo nome livre, e o pai nao escolhe", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-subator-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  try {
    // Mesmo fixture do muro de OP-453: T-800 emparedada em `montando_contexto` com dono
    // `agente-1`, e T-801 servivel atras dela para o teste nao cair nos degraus finais de
    // `selecionar()`, que leem o repositorio real.
    const comum = { morte: "criterio de teste: a asercao seguinte nao se sustenta", role: "agente-cientifico", objective: "o", instructions: "i" };
    await createTask(root, { ...comum, id: "T-800", title: "Tarefa impossivel como escrita" });
    await transitionTask(root, "T-800", "contexto_pendente", { reason: "f" });
    await transitionTask(root, "T-800", "montando_contexto", { reason: "f", ator: "agente-1" });
    await createTask(root, { ...comum, id: "T-801", title: "Tarefa servivel depois do muro" });
    await transitionTask(root, "T-801", "contexto_pendente", { reason: "f" });

    // Dois barrados distintos formam o esgotamento para eles.
    await despertar({ root, ator: "agente-2" });
    await despertar({ root, ator: "agente-3" });

    let r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.papel, "diretor", "esgotamento sobe ao diretor");
    assert.equal(r.ordem.subator, "sub-agente-2-a", "ledger limpo: a primeira letra e 'a'");
    assert.match(r.ordem.porque, /--ator sub-agente-2-a/, "a frase nomeia o nome alocado, nao um molde");
    assert.doesNotMatch(r.ordem.porque, /<letra>/, "molde que obriga o pai a chutar nao volta");

    // O nome queima ao ser USADO. Ate 2026-08-27 nada registrava isso, e `sub-agente-2-a`
    // rodou quatro tarefas distintas (T-053, T-055, T-074, T-107) sob uma identidade so.
    await createTask(root, { ...comum, id: "T-802", title: "Tarefa que o subator toca" });
    await transitionTask(root, "T-802", "contexto_pendente", { reason: "f" });
    await transitionTask(root, "T-802", "montando_contexto", { reason: "f", ator: "sub-agente-2-a" });

    r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.subator, "sub-agente-2-b", "nome ja gasto no ledger nunca reaparece");

    // Recusa tambem queima: um subator que rodou e disse nao teve contexto proprio igual, e
    // reusar o nome funde os dois contextos do mesmo jeito que uma transicao fundiria.
    fs.appendFileSync(
      path.join(root, "T-801", "tentativas.jsonl"),
      `${JSON.stringify({ ator: "sub-agente-2-b", estado: "contexto_pendente", recusa: true })}\n`,
      "utf8",
    );
    r = await despertar({ root, ator: "agente-2" });
    assert.equal(r.ordem.subator, "sub-agente-2-c", "tentativa e recusa contam junto com os eventos");

    // Profundidade 1 (DESPERTAR.md 5.6): um subator nao cunha juiz novo. `null` codifica
    // isso no campo, e o `porque` manda para 5.5 em vez de mandar gerar.
    assert.equal(nomearSubator(root, "sub-agente-2-a"), null);
    assert.equal(nomearSubator(root, ""), null);

    // Pais distintos nunca colidem, e cada um conta so as proprias letras.
    assert.equal(nomearSubator(root, "agente-9"), "sub-agente-9-a");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("OP-475/OP-485/OP-497/OP-498: subator usa tarefa vinculada e papel derivado do estado atual", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  const comum = { morte: "criterio de teste: a tarefa vinculada nao e servida", role: "agente-cientifico", objective: "o", instructions: "i" };
  await createTask(root, { ...comum, id: "T-800", title: "Tarefa que cunhou o subator" });
  await transitionTask(root, "T-800", "contexto_pendente", { reason: "f" });
  await createTask(root, { ...comum, id: "T-801", title: "Substituta indevida da fila geral" });
  await transitionTask(root, "T-801", "contexto_pendente", { reason: "f" });

  // Duas tentativas historicas continuam visiveis, mas OP-514 nao deixa essa telemetria
  // desviar nem o seletor geral nem o subator vinculado para T-801.
  fs.writeFileSync(path.join(root, "T-800", "tentativas.jsonl"), [
    JSON.stringify({ ator: "agente-1", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "agente-2", estado: "contexto_pendente" }),
    "",
  ].join("\n"));

  const geral = await despertar({ root, ator: "sub-agente-3-a" });
  assert.equal(geral.ordem.tarefa, "T-800", "sem vinculo, telemetria nao fura a prioridade geral");
  assert.deepEqual(geral.ordem.tentativas_sem_progresso, ["agente-1", "agente-2"]);

  const vinculada = await despertar({ root, ator: "sub-agente-3-a", tarefa: "T-800", reservar: true });
  assert.equal(vinculada.ordem.tarefa, "T-800", "o subator recebe a tarefa da ordem do pai");
  assert.equal(readTask(root, "T-800").state.status, "montando_contexto", "a reserva move o alvo, nao a substituta");
  assert.equal(readTask(root, "T-801").state.status, "contexto_pendente", "a fila geral nao paga pela escalada alheia");

  await assert.rejects(
    despertar({ root, ator: "agente-comum", tarefa: "T-801" }),
    /--tarefa e exclusivo do subator/,
    "ator comum nao usa o vinculo para furar prioridade",
  );

  // OP-485: o pai delegou a partir de um estado antigo, mas a tarefa mudou antes de o filho
  // acordar. O filho nao herda o papel antigo nem cai na fila geral; recebe o estado real.
  await createTask(root, { ...comum, id: "T-802", title: "Tarefa cujo estado mudou antes do subator" });
  await transitionTask(root, "T-802", "cancelada", { reason: "o alvo deixou de ser servivel antes da delegacao chegar", ator: "diretor-teste" });
  const obsoleta = await despertar({ root, ator: "sub-agente-3-b", tarefa: "T-802" });
  assert.equal(obsoleta.ordem, null);
  assert.ok(obsoleta.recusadas.some((x) => x.id === "T-802" && /mudou para 'cancelada'.*papel e derivado do estado atual/.test(x.motivo)));
});

test("OP-268/Z-021/OP-514: telemetria conta somente a visita corrente e nao bloqueia", async (t) => {
  const raiz = temporaryRoot(t);
  const root = path.join(raiz, "tarefas");
  const comum = { morte: "criterio de teste: visita antiga volta a formar muro", role: "agente-cientifico", objective: "o", instructions: "i" };
  await createTask(root, { ...comum, id: "T-810", title: "Tarefa que reentrou no mesmo estado" });
  await transitionTask(root, "T-810", "contexto_pendente", { reason: "f" });
  await createTask(root, { ...comum, id: "T-811", title: "Controle servivel depois do muro" });
  await transitionTask(root, "T-811", "contexto_pendente", { reason: "f" });
  const tentativas = path.join(root, "T-810", "tentativas.jsonl");

  // A linha de estado diferente encerra a primeira visita. Com uma tentativa na visita
  // corrente, T-810 continua servivel; a implementacao antiga somava antiga + atual.
  fs.writeFileSync(tentativas, [
    JSON.stringify({ ator: "ator-visita-antiga", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "ator-entre-visitas", estado: "montando_contexto" }),
    JSON.stringify({ ator: "ator-visita-atual", estado: "contexto_pendente" }),
    "",
  ].join("\n"));
  let r = await despertar({ root, ator: "ator-limpo" });
  assert.equal(r.ordem.tarefa, "T-810", "tentativa da visita antiga nao ressuscita");

  // Duas tentativas posteriores a fronteira aparecem na ordem como telemetria da visita
  // corrente; OP-514 impede que elas desviem a tarefa elegivel para T-811.
  fs.writeFileSync(tentativas, [
    JSON.stringify({ ator: "ator-entre-visitas", estado: "montando_contexto" }),
    JSON.stringify({ ator: "ator-a", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "ator-b", estado: "contexto_pendente" }),
    "",
  ].join("\n"));
  r = await despertar({ root, ator: "ator-limpo" });
  assert.equal(r.ordem.tarefa, "T-810", "historico nao substitui a ordem atualmente elegivel");
  assert.deepEqual(r.ordem.tentativas_sem_progresso, ["ator-a", "ator-b"]);
  assert.ok(!r.recusadas.some((x) => x.id === "T-810"));
  // OP-625: repeticao do mesmo ator nao desaparece dentro do Set.
  fs.writeFileSync(tentativas, [
    JSON.stringify({ ator: "ator-antigo", estado: "montando_contexto" }),
    JSON.stringify({ ator: "ator-a", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "ator-a", estado: "contexto_pendente" }),
    JSON.stringify({ ator: "ator-barrado", estado: "contexto_pendente", recusa: true }),
    "",
  ].join("\n"));
  r = await despertar({ root, ator: "ator-limpo" });
  assert.equal(r.ordem.tarefa, "T-810", "repeticao e telemetria, nao escalada");
  assert.deepEqual(r.ordem.tentativas_sem_progresso, ["ator-a"]);
  assert.equal(r.ordem.tentativas_sem_progresso_total, 2, "conta ocorrencias, nao atores nem recusas");
});

// ---------------------------------------------------------------------------------------
// T-170, implementando `DEC-006`: `sem_desfecho` — a saida que a maquina de oportunidades nao
// tinha. `em_tarefa` tinha entrada automatica (`planejar.marcarEmTarefa`) e nenhuma saida, e
// `T-167` mediu 25 oportunidades presas assim, 24 com tarefa `concluida`.
//
// ESTE TESTE REPROVA NA ARVORE SEM O CONSERTO, e reprova por COMPORTAMENTO e nao por simbolo
// ausente. As duas asercoes que caem antes do conserto:
//
//   (b) `validar.js` recusa `estado: sem_desfecho` com "estado de oportunidade invalido" — o
//       documento nao existe para o validador;
//   (c) `despertar.js` descreve a tarefa bloqueada por essa OP com "nao foi localizada em
//       research/oportunidades", frase FALSA: o arquivo esta la e acabou de ser lido. E o ramo
//       vizinho, o de `aceita`/`em_tarefa`, diria "tem tarefa a caminho ou em curso", que e
//       falsa de outro jeito — o rotulo AFIRMA que a tarefa terminou.
//
// As demais travam o que o conserto nao pode quebrar: a OP no estado novo continua fora da
// triagem (senao o laco de recriacao de `DEC-006` secao 2 reabre) e continua sendo bloqueio VIVO.
test("DEC-006/T-170: sem_desfecho e canonico, fica fora da triagem, prende bloqueio e nao e descrito como tarefa a caminho", async (t) => {
  const ESTADO = "sem_desfecho";
  const { STATES: ESTADOS_OP, marcarSemDesfecho } = require("../ferramentas/oportunidades.js");
  const { validateResearch } = require("../ferramentas/validar.js");
  const { ORDEM_OPORTUNIDADE } = require("../ferramentas/painel/quadro.js");

  // (a) canonico nas listas de codigo, e na POSICAO decidida: depois de `em_tarefa`, de onde a
  // aresta sai, e antes das duas que fecham o item.
  assert.ok(ESTADOS_OP.has(ESTADO), `'${ESTADO}' tem de ser estado canonico em oportunidades.js`);
  assert.deepEqual(ORDEM_OPORTUNIDADE, ["aberta", "aceita", "em_tarefa", ESTADO, "recusada", "encerrada"]);
  // A faixa do painel e `lateral` e nao `neutro`: `neutro` e o que a folha chama de "sem estado
  // conhecido", e este estado e conhecido. Lido da fonte porque `publico/` e IIFE de navegador.
  const formato = fs.readFileSync(path.join(PROJECT_ROOT, "research", "ferramentas", "painel", "publico", "formato.js"), "utf8");
  assert.match(formato, new RegExp(`${ESTADO}:\\s*"lateral"`), "o painel tem de pintar o estado novo, e nao cair em 'neutro'");

  // (b) o validador aceita o documento — e continua exigindo a tarefa que terminou sem resolver.
  const raizV = temporaryRoot(t);
  const opsV = path.join(raizV, "research", "oportunidades");
  fs.mkdirSync(opsV, { recursive: true });
  const documento = (corpo) => [
    "---", "id: OP-902", "tipo_documento: investigacao.oportunidade", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "tipo: defeito", `estado: ${ESTADO}`, "origem: fixture de T-170",
    "criado_em: 2026-09-07", "atualizado_em: 2026-09-07", "---", "", "# OP-902 — fixture", "", corpo, "",
  ].join("\n");
  const arquivoV = path.join(opsV, "OP-902-fixture.md");
  const historiaV = `${arquivoV.slice(0, -3)}.log.md`;
  const { appendHistory } = require("../ferramentas/historico.js");
  // So as queixas sobre o ESTADO. A raiz temporaria nao tem `RESERVAS.jsonl`, e essa queixa
  // aparece identica antes e depois do conserto — incluir o que nao muda dos dois lados
  // diluiria a asercao que importa.
  //
  // `rastro` escreve o `.log.md` como `oportunidades.js sem-desfecho` o escreve: uma entrada com
  // a origem do ato e a tarefa no motivo. E o que a guarda cobra desde `RC-T-170` achado 3 —
  // antes ela aceitava qualquer `T-NNN` em qualquer posicao, e 636 de 663 documentos do acervo a
  // satisfaziam por acidente (`outbox/codigo/medir-guarda-sem-desfecho.js`, 19:04:32-03:00).
  const problemas = (corpo, rastro) => {
    fs.rmSync(historiaV, { force: true });
    fs.writeFileSync(arquivoV, documento(corpo));
    if (rastro) {
      createHistory(arquivoV, { motivo: "fixture criada pelo proprio caso de teste", papel: "arquiteto", origem: "operacao.test.js", data: "2026-09-07", root: raizV });
      appendHistory(arquivoV, { motivo: rastro, papel: "revisor-integrador", origem: "oportunidades.js sem-desfecho", tipo: "reclassificacao" });
    }
    return validateResearch(raizV).issues
      .filter((i) => /OP-902/.test(i) && /estado de oportunidade invalido|exige o rastro do ato/.test(i));
  };
  assert.deepEqual(
    problemas("Encaminhada para T-902, que terminou sem resolver isto.", "T-902 chegou a 'concluida' sem resolver OP-902: respondeu outra pergunta"),
    [],
    `'${ESTADO}' com o rastro do ato nomeando a tarefa tem de passar no validador`,
  );
  assert.ok(
    problemas("Nada aqui nomeia tarefa alguma.").some((i) => /exige o rastro do ato/.test(i)),
    "rotulo sem referente e o mesmo defeito de 'em_tarefa' sem tarefa: o validador tem de pegar",
  );
  // A asercao que a guarda frouxa NAO passava: citar uma tarefa no corpo, sem o ato que moveu o
  // documento, e exatamente a afirmacao sem referente — o `T-NNN` pode ser qualquer um.
  assert.ok(
    problemas("Duplicata de T-902; nada aqui diz que alguma tarefa terminou sem resolver isto.")
      .some((i) => /exige o rastro do ato/.test(i)),
    "citacao solta no corpo nao e rastro: a guarda tem de cobrar a entrada de historico do ato",
  );

  // (d) a triagem NAO aceita a OP de volta, e isso vale dos dois lados do conserto: e a porta
  // que mantem o laco de recriacao fechado sem depender da guarda de duplicata, medida cega em
  // 29 de 29 casos por `T-167`.
  const candidata = { id: "OP-902", estado: ESTADO, oportunidade: "enunciado", morte: "criterio", tipo: "defeito" };
  assert.ok(triar(candidata, []).some((m) => /nao e candidato/.test(m)), "sem_desfecho nao pode voltar a fila do planejador");

  // (c) o despertar: bloqueio VIVO, e a frase que o explica nao afirma tarefa a caminho nem
  // que a oportunidade nao foi localizada.
  const raizD = temporaryRoot(t), rootD = path.join(raizD, "research", "tarefas");
  const opsD = path.join(raizD, "research", "oportunidades");
  fs.mkdirSync(opsD, { recursive: true });
  escreverOportunidade(opsD, "OP-9021", ESTADO);
  await bloquearParaTeste(rootD, "T-902", "montador-902", "OP-9021", "2026-09-07T10:00:00.000Z");
  const r = await despertar({ root: rootD, ator: "diretor-902" });
  assert.equal(r.ordem.tarefa, "T-902");
  assert.equal(r.ordem.estado_da_oportunidade, ESTADO);
  assert.equal(r.ordem.bloqueio_caiu, false, "nada resolveu a OP, entao a causa do bloqueio nao caiu");
  assert.doesNotMatch(r.ordem.porque, /nao foi localizada em research\/oportunidades/,
    `a OP esta no disco e foi lida: dizer o contrario e afirmacao falsa (${r.ordem.porque})`);
  assert.doesNotMatch(r.ordem.porque, /tem tarefa a caminho ou em curso/,
    `o rotulo afirma que a tarefa terminou: dizer que ela esta a caminho e afirmacao falsa (${r.ordem.porque})`);
  assert.match(r.ordem.porque, /NADA a resolveu/);

  // (e) a entrada no estado e ATO COM RASTRO, no molde de `encerrar`: front matter e historico
  // no mesmo ato. E so a partir de `em_tarefa`, e so com tarefa `concluida` — a faixa
  // `falhou`/`cancelada` e decisao aberta (`DEC-006` secao 6b) e o comando a NOMEIA em vez de
  // estende-la por analogia em silencio.
  const raizA = temporaryRoot(t);
  const rootA = path.join(raizA, "research", "tarefas");
  const opsA = path.join(raizA, "research", "oportunidades");
  fs.mkdirSync(opsA, { recursive: true });
  fs.mkdirSync(rootA, { recursive: true });
  const arquivoA = path.join(opsA, "OP-903-fixture.md");
  fs.writeFileSync(arquivoA, [
    "---", "id: OP-903", "tipo_documento: investigacao.oportunidade", "estado_documental: ativo",
    "autoria: Guilherme Farias Lima", "tipo: defeito", "estado: em_tarefa", "origem: fixture de T-170",
    "criado_em: 2026-09-07", "atualizado_em: 2026-09-07", "---", "", "# OP-903 — fixture", "",
    "## Decisao", "", "Aceita pelo planejador em 2026-09-07. Encaminhada para T-903.", "",
  ].join("\n"));
  createHistory(arquivoA, { motivo: "fixture criada pelo proprio caso de teste", papel: "arquiteto", origem: "operacao.test.js", data: "2026-09-07", root: raizA });

  // T-904 e cancelada: a faixa que DEC-006 secao 6b deixou em aberto. O comando recusa e diz por que.
  await createTask(rootA, { id: "T-904", title: "cancelada", role: "agente-cientifico", objective: "x", instructions: "x", morte: "x" });
  await transitionTask(rootA, "T-904", "cancelada", { ator: "ator-904", reason: "fixture: faixa cancelada" });
  assert.throws(
    () => marcarSemDesfecho("OP-903", { motivo: "a tarefa foi cancelada e nada resolveu isto", tarefa: "T-904", raiz: raizA }),
    /so trata 'concluida'|em aberto|norma nova/,
    "estender a 'cancelada' por analogia e norma nova, e a ferramenta tem de recusar dizendo isso",
  );
  assert.match(fs.readFileSync(arquivoA, "utf8"), /^estado: em_tarefa$/m, "recusa nao pode escrever no documento");

  // T-903 percorre o rito ate `concluida`; so entao o ato passa.
  await entregar(rootA, "T-903", "tarefa que terminou sem resolver OP-903", "agente-a");
  await transitionTask(rootA, "T-903", "em_revisao", { reason: "merito", ator: "agente-b" });
  escreverParecer(path.join(raizA, "research"), "T-903");
  await transitionTask(rootA, "T-903", "em_conformidade", { reason: "merito julgado", ator: "agente-b" });
  await transitionTask(rootA, "T-903", "concluida", { reason: "conformidade atestada", ator: "agente-c" });

  const antes = sha256(fs.readFileSync(arquivoA));
  const movida = marcarSemDesfecho("OP-903", {
    motivo: "T-903 respondeu a pergunta que tinha, e a pergunta nao era esta",
    tarefa: "T-903", papel: "revisor-integrador", raiz: raizA,
  });
  assert.equal(movida.estado_anterior, "em_tarefa");
  assert.equal(movida.estado, ESTADO);
  assert.notEqual(sha256(fs.readFileSync(arquivoA)), antes, "o documento tem de mudar: era isso que nao acontecia");
  assert.match(fs.readFileSync(arquivoA, "utf8"), new RegExp(`^estado: ${ESTADO}$`, "m"));
  const historia = fs.readFileSync(`${arquivoA.slice(0, -3)}.log.md`, "utf8");
  assert.match(historia, /T-903/, "o rastro nomeia a tarefa: estado sem rastro e o defeito, nao o conserto");
  assert.match(historia, /sem-desfecho/);

  // A aresta e uma so: de `em_tarefa`. Repetir o ato na OP ja movida e recusado, e a volta para
  // `aceita`/`aberta` nao existe aqui — `DEC-006` secao 5 a barra enquanto a guarda estiver cega.
  assert.throws(
    () => marcarSemDesfecho("OP-903", { motivo: "tentativa de mover de novo, ja fora de em_tarefa", tarefa: "T-903", raiz: raizA }),
    /unica aresta para 'sem_desfecho' sai de 'em_tarefa'/,
  );
});

// ---------------------------------------------------------------------------------------
// T-177 — a cobranca do quorum de nivel 3 na transicao. RC-T-176 achado 1: `linhagensDaTarefa`
// existia, estava exportada e ninguem a chamava fora da CLI da propria catraca, entao o
// quorum de nivel 3 era prosa. Os dois testes abaixo prendem as duas pontas: a cobranca
// DISPARA quando a entrega toca arquivo guardado por ancora, e NAO dispara quando nao toca.
// ---------------------------------------------------------------------------------------
test("T-177: a cobranca de quorum de nivel 3 e estreita — tarefa que nao toca arquivo ancorado transiciona como sempre", async (t) => {
  const { arquivosNivel3Tocados } = require("../ferramentas/tarefas.js");
  const proj = fs.mkdtempSync(path.join(os.tmpdir(), "research-t177-quorum-"));
  t.after(() => fs.rmSync(proj, { recursive: true, force: true }));
  const raiz = path.join(proj, "research"), root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  // A raiz E copia do repositorio (tem `AGENTS.md`), que e a condicao para a cobranca olhar.
  const agents = path.join(proj, "AGENTS.md");
  fs.copyFileSync(path.join(PROJECT_ROOT, "AGENTS.md"), agents);
  const antigo = new Date("2020-01-01T00:00:00Z");
  fs.utimesSync(agents, antigo, antigo);

  await entregar(root, "T-950", "entrega que nao toca nivel 3", "agente-a");
  await transitionTask(root, "T-950", "em_revisao", { reason: "abre merito", ator: "agente-b" });
  escreverParecer(raiz, "T-950");
  await transitionTask(root, "T-950", "em_conformidade", { reason: "fecha merito", ator: "agente-b" });
  assert.deepEqual(arquivosNivel3Tocados(proj, new Date(Date.now() - 60_000).toISOString()), [], "nenhum arquivo ancorado mudou na janela");
  // Um so rotulo de linhagem entre os tres atores (`agente-a|b|c` colapsam em `agente`), e
  // ainda assim passa: a cobranca de nivel 3 nao se aplica a esta entrega.
  await transitionTask(root, "T-950", "concluida", { reason: "conformidade atestada", ator: "agente-c" });
  assert.equal(readTask(root, "T-950").state.status, "concluida");
});

test("T-177: entrega que toca arquivo ancorado so fecha com 3 linhagens com papel", async (t) => {
  const proj = fs.mkdtempSync(path.join(os.tmpdir(), "research-t177-n3-"));
  t.after(() => fs.rmSync(proj, { recursive: true, force: true }));
  const raiz = path.join(proj, "research"), root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const agents = path.join(proj, "AGENTS.md");
  fs.copyFileSync(path.join(PROJECT_ROOT, "AGENTS.md"), agents);

  // Caso B — a entrega toca `AGENTS.md` e os tres atores sao a MESMA linhagem.
  await entregar(root, "T-951", "entrega que toca nivel 3", "agente-a");
  await transitionTask(root, "T-951", "em_revisao", { reason: "abre merito", ator: "agente-b" });
  escreverParecer(raiz, "T-951");
  await transitionTask(root, "T-951", "em_conformidade", { reason: "fecha merito", ator: "agente-b" });
  const agora = new Date();
  fs.utimesSync(agents, agora, agora);
  await assert.rejects(
    () => transitionTask(root, "T-951", "concluida", { reason: "conformidade atestada", ator: "agente-c" }),
    (e) => e.code === "QUORUM_N3_INSUFICIENTE" && /AGENTS\.md/.test(e.message),
  );
  // A mesma porta responde igual em conferencia: `--dry-run` exerce a cobranca.
  await assert.rejects(
    () => transitionTask(root, "T-951", "concluida", { reason: "so conferindo", ator: "agente-c", dryRun: true }),
    (e) => e.code === "QUORUM_N3_INSUFICIENTE",
  );

  // Caso C — mesma entrega de nivel 3, tres linhagens de verdade: passa.
  await entregar(root, "T-952", "entrega de nivel 3 com quorum", "agente-1");
  await transitionTask(root, "T-952", "em_revisao", { reason: "abre merito", ator: "auditoria" });
  escreverParecer(raiz, "T-952");
  await transitionTask(root, "T-952", "em_conformidade", { reason: "fecha merito", ator: "auditoria" });
  const agora2 = new Date();
  fs.utimesSync(agents, agora2, agora2);
  await transitionTask(root, "T-952", "concluida", { reason: "conformidade atestada", ator: "diretor" });
  assert.equal(readTask(root, "T-952").state.status, "concluida");
});

// T-307 (OP-1018, leitura C). `encerrarOportunidade` aceitava encerrar de qualquer estado e de
// qualquer papel (medido antes do conserto: 5 de 5 origens; 10 chamadas em `operacao.test.js`,
// nenhuma com papel, por `T-307/outbox/codigo/medir-chamadores-sem-papel.js`). A norma passa a
// escrever `aberta`, `aceita` e `em_tarefa` como origens e o `revisor-integrador` como unico
// papel. O teste trava: as tres origens aceitas COM o papel; as tres recusadas SEM papel e com
// OUTRO papel; `sem_desfecho` e `recusada` recusadas ate com o papel certo, nomeando aresta e
// secao; e que a OP recusada nao muda de estado nem ganha historico do ato.
test("T-307: encerrar so aceita aberta, aceita e em_tarefa, e so do revisor-integrador (oportunidades.md §5)", (t) => {
  const { encerrarOportunidade } = require("../ferramentas/oportunidades.js");
  const motivo = "T-307: o artefato resolveu a oportunidade e o criterio foi reconferido";
  const artefato = "research/ferramentas/oportunidades.js";
  const fixture = (estado) => {
    const raiz = temporaryRoot(t);
    const ops = path.join(raiz, "research", "oportunidades");
    fs.mkdirSync(ops, { recursive: true });
    const arquivo = path.join(ops, "OP-950-causa.md");
    fs.writeFileSync(arquivo, `---\nid: OP-950\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: ${estado}\norigem: fixture sem tarefa\ncriado_em: 2026-11-27\natualizado_em: 2026-11-27\n---\n\n# OP-950 causa\n`);
    const log = arquivo.replace(/\.md$/, ".log.md");
    fs.writeFileSync(log, "# Historico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------------|---------------|\n");
    return { raiz, arquivo, log };
  };
  const estadoDe = (arquivo) => (fs.readFileSync(arquivo, "utf8").match(/^estado: (.+)$/m) || [])[1];
  const intacta = (f, estado, rotulo) => {
    assert.equal(estadoDe(f.arquivo), estado, `${rotulo}: o estado nao pode mudar`);
    assert.doesNotMatch(fs.readFileSync(f.log, "utf8"), /oportunidades\.js encerrar/, `${rotulo}: recusa nao grava historico`);
  };

  for (const estado of ["aberta", "aceita", "em_tarefa"]) {
    const f = fixture(estado);
    // sem papel e com outro papel: recusa nomeando o papel exigido
    assert.throws(() => encerrarOportunidade("OP-950", { motivo, artefato, raiz: f.raiz }), (e) => /--papel revisor-integrador/.test(e.message) && /ausente/.test(e.message), `${estado} sem papel`);
    intacta(f, estado, `${estado} sem papel`);
    assert.throws(() => encerrarOportunidade("OP-950", { motivo, artefato, papel: "planejador", raiz: f.raiz }), (e) => /--papel revisor-integrador/.test(e.message) && /'planejador'/.test(e.message), `${estado} com outro papel`);
    intacta(f, estado, `${estado} com outro papel`);
    // com o papel certo: encerra e grava o historico do ato
    const feito = encerrarOportunidade("OP-950", { motivo, artefato, papel: "revisor-integrador", raiz: f.raiz });
    assert.equal(feito.id, "OP-950");
    assert.equal(estadoDe(f.arquivo), "encerrada", `${estado} -> encerrada tem de passar com o papel certo`);
    assert.match(fs.readFileSync(f.log, "utf8"), /revisor-integrador \| oportunidades\.js encerrar/, `${estado}: o ato grava historico com o papel`);
  }

  for (const estado of ["sem_desfecho", "recusada"]) {
    const f = fixture(estado);
    assert.throws(
      () => encerrarOportunidade("OP-950", { motivo, artefato, papel: "revisor-integrador", raiz: f.raiz }),
      (e) => e.message.includes(`aresta ${estado} -> encerrada`) && /oportunidades\.md secao 5/.test(e.message),
      `${estado} -> encerrada tem de ser recusada nomeando aresta e secao, ate com o papel certo`,
    );
    intacta(f, estado, estado);
  }

  // a guarda de duplicata continua antes da de origem: encerrada nao vira "aresta inexistente"
  const g = fixture("encerrada");
  assert.throws(() => encerrarOportunidade("OP-950", { motivo, artefato, papel: "revisor-integrador", raiz: g.raiz }), /ja esta encerrada/);
});

// T-308 (Z-109 parte a, OP-1018 leitura C). `aberta -> aceita` era a unica aresta da secao 5 de
// `oportunidades.md` sem comando: nenhum arquivo de `research/ferramentas/` escrevia
// `estado: aceita` (medido por `T-308/outbox/codigo/medir-escritores-aceita.js`). O teste trava
// a aresta nova: `aberta` aceita com `--papel planejador` e grava estado, data e historico no
// mesmo ato; as cinco outras origens, a falta de motivo, a falta de papel e outro papel sao
// recusadas sem tocar o arquivo nem o historico; parecer bloqueante aberto contra a origem
// recusa, e `--mesmo-com-parecer` o supera dizendo isso no historico.
test("T-308: aceitar so sai de aberta, so do planejador, com motivo, e escreve estado e historico no mesmo ato (oportunidades.md §5)", (t) => {
  const { aceitarOportunidade } = require("../ferramentas/oportunidades.js");
  const motivo = "T-308: criterio de DEC-004 satisfeito e destino tarefa";
  const fixture = (estado, origem = "fixture sem tarefa") => {
    const raiz = temporaryRoot(t);
    const ops = path.join(raiz, "research", "oportunidades");
    fs.mkdirSync(ops, { recursive: true });
    const arquivo = path.join(ops, "OP-951-causa.md");
    fs.writeFileSync(arquivo, `---\nid: OP-951\ntipo_documento: investigacao.oportunidade\nestado_documental: ativo\nestado: ${estado}\norigem: ${origem}\ncriado_em: 2026-11-01\natualizado_em: 2026-11-01\n---\n\n# OP-951 causa\n`);
    const log = arquivo.replace(/\.md$/, ".log.md");
    fs.writeFileSync(log, "# Historico\n\n## Entradas\n\n| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |\n|--:|------|-------|--------|--------------|--------------|---------------|\n");
    return { raiz, arquivo, log };
  };
  const estadoDe = (arquivo) => (fs.readFileSync(arquivo, "utf8").match(/^estado: (.+)$/m) || [])[1];
  const intacta = (f, estado, rotulo) => {
    assert.equal(estadoDe(f.arquivo), estado, `${rotulo}: o estado nao pode mudar`);
    assert.match(fs.readFileSync(f.arquivo, "utf8"), /^atualizado_em: 2026-11-01$/m, `${rotulo}: atualizado_em nao pode mudar`);
    assert.doesNotMatch(fs.readFileSync(f.log, "utf8"), /oportunidades\.js aceitar/, `${rotulo}: recusa nao grava historico`);
  };

  // aberta + planejador + motivo: aceita, e o ato escreve estado, data e a linha do historico juntos
  const ok = fixture("aberta");
  const feito = aceitarOportunidade("OP-951", { motivo, papel: "planejador", raiz: ok.raiz });
  assert.equal(feito.id, "OP-951");
  assert.equal(feito.estado_anterior, "aberta");
  assert.equal(feito.estado, "aceita");
  assert.equal(estadoDe(ok.arquivo), "aceita");
  assert.doesNotMatch(fs.readFileSync(ok.arquivo, "utf8"), /^atualizado_em: 2026-11-01$/m, "atualizado_em tem de avancar no mesmo ato");
  const historico = fs.readFileSync(ok.log, "utf8");
  assert.match(historico, /planejador \| oportunidades\.js aceitar \| reclassificacao \|/, "o ato grava historico com papel, origem e tipo");
  assert.ok(historico.includes(motivo), "o --motivo vai para a linha do historico");

  // as cinco origens que nao sao `aberta`: recusa nomeando aresta e secao, ate com o papel certo
  for (const estado of ["aceita", "em_tarefa", "sem_desfecho", "recusada", "encerrada"]) {
    const f = fixture(estado);
    assert.throws(
      () => aceitarOportunidade("OP-951", { motivo, papel: "planejador", raiz: f.raiz }),
      (e) => e.message.includes(`${estado} -> aceita`) && /oportunidades\.md secao 5/.test(e.message),
      `${estado} -> aceita tem de ser recusada nomeando aresta e secao`,
    );
    intacta(f, estado, estado);
  }

  // motivo ausente, curto ou so "true" da CLI: recusa
  for (const ruim of [undefined, null, "", "curto", "true"]) {
    const f = fixture("aberta");
    assert.throws(() => aceitarOportunidade("OP-951", { motivo: ruim, papel: "planejador", raiz: f.raiz }), /--motivo obrigatorio/, `motivo ${JSON.stringify(ruim)}`);
    intacta(f, "aberta", `motivo ${JSON.stringify(ruim)}`);
  }

  // papel ausente e papel diferente (rotulo declarado, comparado como texto): recusa nomeando o exigido
  for (const papel of [undefined, null, "", "revisor-integrador", "agente-cientifico", "Planejador"]) {
    const f = fixture("aberta");
    assert.throws(
      () => aceitarOportunidade("OP-951", { motivo, papel, raiz: f.raiz }),
      (e) => /--papel planejador/.test(e.message) && (papel ? e.message.includes(`'${papel}'`) : /ausente/.test(e.message)),
      `papel ${JSON.stringify(papel)}`,
    );
    intacta(f, "aberta", `papel ${JSON.stringify(papel)}`);
  }

  // id fora do formato e OP inexistente
  assert.throws(() => aceitarOportunidade("951", { motivo, papel: "planejador", raiz: ok.raiz }), /--id obrigatorio/);
  assert.throws(() => aceitarOportunidade("OP-952", { motivo, papel: "planejador", raiz: ok.raiz }), /nao encontrada/);

  // parecer bloqueante aberto contra a tarefa de origem: recusa como encerrar recusa; o contorno
  // exige --mesmo-com-parecer e deixa a marca no historico
  const bloqueada = fixture("aberta", "T-960 (diretor)");
  const revisoes = path.join(bloqueada.raiz, "research", "revisoes");
  fs.mkdirSync(revisoes, { recursive: true });
  fs.writeFileSync(path.join(revisoes, "RC-T-960.md"), "---\nid: RC-T-960\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nalvo_entidade: T-960\nseveridade: bloqueante\nestado: aberta\n---\n\n# RC-T-960\n");
  assert.throws(
    () => aceitarOportunidade("OP-951", { motivo, papel: "planejador", raiz: bloqueada.raiz }),
    (e) => /RC-T-960/.test(e.message) && /reavaliado/.test(e.message),
  );
  intacta(bloqueada, "aberta", "parecer bloqueante");
  const porCima = aceitarOportunidade("OP-951", { motivo, papel: "planejador", mesmoComParecer: true, raiz: bloqueada.raiz });
  assert.deepEqual(porCima.pareceres, ["RC-T-960"]);
  assert.equal(estadoDe(bloqueada.arquivo), "aceita");
  assert.ok(fs.readFileSync(bloqueada.log, "utf8").includes("RC-T-960"), "o parecer superado tem de ficar no historico");
});

## research/testes/planejar.test.js

// research-meta
// id: research.testes.planejar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-01
// atualizado_em: 2026-09-01
//
// Testes de `research/ferramentas/planejar.js` que nao cabem em `operacao.test.js` (5.099 linhas
// em 2026-09-01). Cada teste usa raiz temporaria e nunca escreve na fila real.
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const { criar } = require("../ferramentas/planejar.js");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");

test("Z-033: marcarEmTarefa preserva o que ja existe sob '## Decisão' ao gravar a marca do planejador", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-planejar-z033-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const arquivoOp = path.join(raiz, "OP-990-fixture.md");
  const decisaoRedigida = "Aceita: as duas medicoes conferem (21 bloqueadas; 14 atras de OP encerrada).";
  const notaFinal = "Nota posterior que tambem nao pode sumir.";
  fs.writeFileSync(arquivoOp, [
    "---",
    "id: OP-990",
    "tipo_documento: investigacao.oportunidade",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    "tipo: defeito",
    "estado: aberta",
    "criado_em: 2026-09-01",
    "atualizado_em: 2026-09-01",
    "---",
    "",
    "# OP-990 — fixture",
    "",
    "## Oportunidade",
    "",
    "uma frase falseavel",
    "",
    "## Decisão",
    "",
    decisaoRedigida,
    "",
    notaFinal,
    "",
  ].join("\n"), "utf8");
  try {
    const op = {
      id: "OP-990",
      tipo: "defeito",
      estado: "aberta",
      titulo: "fixture de Z-033",
      oportunidade: "uma frase falseavel",
      morte: "se a marca apagar o texto da decisao",
      // `marcarEmTarefa` resolve o arquivo por `path.join(PROJECT_ROOT, op.caminho)`, como
      // `lerOportunidades` o produz; a fixture fica fora do projeto e entra por caminho relativo.
      caminho: path.relative(PROJECT_ROOT, arquivoOp).split(path.sep).join("/"),
    };
    const r = await criar(op, { root, prioridade: 3, ator: "agente-teste" });
    assert.match(r.tarefa, /^T-\d+$/);
    const depois = fs.readFileSync(arquivoOp, "utf8");
    assert.match(depois, /^estado: em_tarefa$/m, "a OP e marcada em_tarefa");
    const iTitulo = depois.indexOf("## Decisão");
    const iMarca = depois.indexOf("**Aceita pelo planejador em");
    const iDecisao = depois.indexOf(decisaoRedigida);
    const iNota = depois.indexOf(notaFinal);
    assert(iMarca > iTitulo, "a marca fica abaixo do titulo");
    assert(iDecisao > iMarca, `a decisao redigida continua no arquivo, depois da marca:\n${depois}`);
    assert(iNota > iDecisao, "o resto do documento continua na mesma ordem");
    assert.equal(depois.indexOf("## Decisão", iTitulo + 1), -1, "o titulo nao e duplicado");
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("Z-038: titulo '## Decisão' na ultima linha sem quebra final recebe a marca depois dele, nao antes do front matter", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-planejar-z038-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const arquivoOp = path.join(raiz, "OP-992-fixture.md");
  fs.writeFileSync(arquivoOp, "---\nid: OP-992\nestado: aberta\natualizado_em: 2026-09-01\n---\n\n## Oportunidade\n\numa frase falseavel\n\n## Decisão", "utf8");
  try {
    await criar({
      id: "OP-992", tipo: "defeito", estado: "aberta", titulo: "fixture de Z-038",
      oportunidade: "uma frase falseavel", morte: "se a marca for parar antes do front matter",
      caminho: path.relative(PROJECT_ROOT, arquivoOp).split(path.sep).join("/"),
    }, { root, prioridade: 3, ator: "agente-teste" });
    const depois = fs.readFileSync(arquivoOp, "utf8");
    assert(depois.startsWith("---\nid: OP-992"), "o front matter continua na primeira linha:\n" + depois);
    assert(depois.indexOf("**Aceita pelo planejador em") > depois.indexOf("## Decisão"), "a marca vem depois do titulo");
    assert.match(depois, /## Decisão\n\n\*\*Aceita pelo planejador em/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("Z-033: sem titulo '## Decisão', a marca cria a secao no fim sem tocar o resto", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-planejar-z033b-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const arquivoOp = path.join(raiz, "OP-991-fixture.md");
  const corpo = "## Oportunidade\n\numa frase falseavel\n\n## Busca de duplicata\n\nnada encontrado\n";
  fs.writeFileSync(arquivoOp, `---\nid: OP-991\nestado: aberta\natualizado_em: 2026-09-01\n---\n\n${corpo}`, "utf8");
  try {
    await criar({
      id: "OP-991", tipo: "defeito", estado: "aberta", titulo: "fixture b de Z-033",
      oportunidade: "uma frase falseavel", morte: "se apagar a busca de duplicata",
      caminho: path.relative(PROJECT_ROOT, arquivoOp).split(path.sep).join("/"),
    }, { root, prioridade: 3, ator: "agente-teste" });
    const depois = fs.readFileSync(arquivoOp, "utf8");
    assert(depois.includes("## Busca de duplicata\n\nnada encontrado"), "o corpo anterior sobrevive");
    assert(depois.lastIndexOf("## Decisão") > depois.indexOf("nada encontrado"), "a secao nova vai para o fim");
    assert.match(depois, /\*\*Aceita pelo planejador em/);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

test("Z-060: o ator da triagem chega ao disco — carimbo da OP e entrada de historico — e criar() o exige", async () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "research-planejar-z060-"));
  const root = path.join(raiz, "tarefas");
  fs.mkdirSync(root, { recursive: true });
  const arquivoOp = path.join(raiz, "OP-993-fixture.md");
  const relativo = path.relative(PROJECT_ROOT, arquivoOp).split(path.sep).join("/");
  fs.writeFileSync(arquivoOp, [
    "---", "id: OP-993", "estado: aberta", "atualizado_em: 2026-09-07", "---", "",
    "# OP-993 — fixture", "", "## Oportunidade", "", "uma frase falseavel", "", "## Decisão", "",
  ].join("\n"), "utf8");
  // `appendHistory` recusa historico ausente, e e nele que a triagem passa a nomear o ator.
  fs.writeFileSync(arquivoOp.replace(/\.md$/, ".log.md"), [
    "---", "id: research.historico.op-993", "tipo_documento: operacao.historico_arquivo",
    "estado_documental: ativo", "autoria: Guilherme Farias Lima", "alvo: OP-993-fixture.md",
    "criado_em: 2026-09-07", "atualizado_em: 2026-09-07", "---", "",
    "# Histórico — OP-993-fixture.md", "", "## Entradas", "",
    "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
    "|--:|------|-------|--------|--------------|--------|---------------|",
    "| 1 | 2026-09-07 | zelador | fixture | criacao | fixture de Z-060 | 000000000000 |", "",
  ].join("\n"), "utf8");
  const op = {
    id: "OP-993", tipo: "defeito", estado: "aberta", titulo: "fixture de Z-060",
    oportunidade: "uma frase falseavel", morte: "se a triagem nao nomear quem a fez",
    caminho: relativo,
  };
  try {
    await assert.rejects(
      () => criar({ ...op }, { root, prioridade: 3 }),
      /--ator obrigatorio/,
      "sem ator, criar() recusa em vez de gravar triagem anonima",
    );
    await criar(op, { root, prioridade: 3, ator: "agente-medidor" });
    const depois = fs.readFileSync(arquivoOp, "utf8");
    assert.match(depois, /\*\*Aceita pelo planejador em \d{4}-\d{2}-\d{2} por `agente-medidor`\.\*\*/, depois);
    // O rastro que `evidencias/oportunidade-em-tarefa-sem-desfecho.js` le nao pode ter mudado.
    assert.match(depois, /Encaminhada para `T-\d{3,}`/);
    const log = fs.readFileSync(arquivoOp.replace(/\.md$/, ".log.md"), "utf8");
    assert.match(log, /triada por agente-medidor/, log);
  } finally {
    fs.rmSync(raiz, { recursive: true, force: true });
  }
});

## test/run.js

#!/usr/bin/env node
// Runner da suite. Existe por um motivo so: a lista de arquivos de teste incluia tres que
// moram DENTRO de `legacy/labs/_governanca/tests/`, e `node --test` nao carrega arquivo que
// nao existe — entao apagar a pasta legada quebrava `npm test` por ausencia de arquivo, nao
// por regressao. Registrado em `OP-414`.
//
// A regra aqui e estreita de proposito: so pula arquivo que NAO EXISTE, e diz em voz alta
// quais pulou. Teste que existe e falha continua reprovando. Silenciar falha seria trocar um
// portao por um enfeite.
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "..");

const ARQUIVOS = [
  "research/testes/nucleo.test.js",
  "research/testes/operacao.test.js",
  "research/testes/zeladoria.test.js",
  "research/testes/planejar.test.js",
  "research/testes/painel.test.js",
  "research/testes/rag-piloto.test.js",
  "research/testes/busca-literal.test.js",
  "research/testes/sobrepor-nota.test.js",
  "research/testes/montar-contexto.test.js",
  "research/testes/portao-precedencia-comparadores.test.js",
  "research/testes/corpus-semantico.test.js",
  "research/testes/catraca-normativa.test.js",
  "research/testes/aresta-contexto-pronto-executando.test.js",
  "research/testes/fontes-externas-raiz.test.js",
  "research/testes/guardas-superficie.test.js",
  "research/testes/claims-nativos.test.js",
  "research/testes/frente-cientifica.test.js",
  "research/testes/revisao-critica-indice.test.js",
  // Codigo VIVO, e por isso rodam sempre. Estiveram em DEPENDEM_DO_LEGADO ate 2026-08-26 so
  // porque liam entradas de `legacy/`; as entradas que importam foram preservadas em
  // `fontes-legadas/`, e o unico teste sem substituto se pula sozinho dizendo por que.
  "test/brain-file-backend.test.js",
  "test/registry-parser.test.js",
];

// Arquivos cujo OBJETO de teste vive dentro de `legacy/`. Enquanto a pasta existir eles rodam
// normalmente e reprovam como qualquer outro; quando ela sair, saem junto, porque nao sobra o
// que exercitar. A lista e explicita para que a dependencia fique declarada em vez de virar
// falha misteriosa no dia da exclusao.
//
// - os tres de `_governanca/tests` moram dentro da pasta e testam `lease-lock.js` e
//   `ledger-operacional.js`, que so existem la, entao nao sobra o que exercitar.
//
// `brain-file-backend` e `registry-parser` SAIRAM desta lista em 2026-08-26. Os 15 testes
// exercitam codigo VIVO (`brain.js`, `lib/registry-parser.js`) e nao o legado; estavam aqui
// so porque liam entradas de `legacy/`. Medido: `brain/REGISTRY.md` foi preservado em
// `fontes-legadas/` e `caminhoLegado` o encontra; `legacy/data/` nunca existe num clone limpo
// e o teste ja tratava a ausencia como a forma FORTE da garantia. Sobra um unico teste preso
// a uma CLI legada, e ele se pula sozinho dizendo por que.
//
// Deixa-los aqui custava 15 testes de codigo vivo no dia da exclusao — que e exatamente o
// tipo de perda silenciosa que o programa de exclusao existe para nao cometer.
const DEPENDEM_DO_LEGADO = [
  "legacy/labs/_governanca/tests/lease-lock.test.js",
  "legacy/labs/_governanca/tests/ledger-operacional.test.js",
  "legacy/labs/_governanca/tests/template_contract.test.js",
];

const legadoPresente = fs.existsSync(path.join(RAIZ, "legacy"));
const candidatos = legadoPresente ? [...ARQUIVOS, ...DEPENDEM_DO_LEGADO] : ARQUIVOS;

const presentes = candidatos.filter((rel) => fs.existsSync(path.join(RAIZ, rel)));
const ausentes = candidatos.filter((rel) => !presentes.includes(rel));

if (!legadoPresente) {
  console.log(`[suite] \`legacy/\` ausente: ${DEPENDEM_DO_LEGADO.length} arquivo(s) cujo objeto de teste vive la nao foram executados:`);
  for (const rel of DEPENDEM_DO_LEGADO) console.log(`  - ${rel}`);
}

if (ausentes.length) {
  console.log(`[suite] ${ausentes.length} arquivo(s) de teste ausente(s), pulados:`);
  for (const rel of ausentes) console.log(`  - ${rel}`);
}

if (!presentes.length) {
  console.error("[suite] nenhum arquivo de teste encontrado");
  process.exit(1);
}

// A SUITE NAO PUBLICA ESTADO. Medido em 2026-08-26, por reproducao dupla: `zeladoria.js`
// resolvia o destino da projecao por constante de modulo e escrevia em
// `research/projecoes/fila-zeladoria.md` seja qual for a raiz — entao a fixture de teste `Z-001`
// era publicada por cima da fila real a cada `npm test`, e o autocommit deste repositorio ja
// absorveu mudanca acidental como rotina duas vezes (`OP-113`, `OP-170`). Projecao divergente e
// DEFEITO pelo `MANIFESTO.md` §4.
//
// O conserto ficou em `zeladoria.js` (F11). Este portao e outra coisa: ele nao sabe nada sobre
// zeladoria, e por isso o PROXIMO vazamento — de qualquer ferramenta que escreva aqui — nasce
// vermelho em vez de silencioso. Selo de conteudo, nao de mtime: reescrever o mesmo byte nao e
// vazamento, e mtime muda sem que nada mude.
const PROJECOES = path.join(RAIZ, "research", "projecoes");

function selarProjecoes() {
  const selo = new Map();
  if (!fs.existsSync(PROJECOES)) return selo;
  for (const nome of fs.readdirSync(PROJECOES).sort()) {
    const arquivo = path.join(PROJECOES, nome);
    if (!fs.statSync(arquivo).isFile()) continue;
    selo.set(nome, crypto.createHash("sha256").update(fs.readFileSync(arquivo)).digest("hex"));
  }
  return selo;
}

const seloAntes = selarProjecoes();
const r = spawnSync(process.execPath, ["--test", ...presentes], { cwd: RAIZ, stdio: "inherit" });
const seloDepois = selarProjecoes();

const mexidas = [...new Set([...seloAntes.keys(), ...seloDepois.keys()])]
  .filter((nome) => seloAntes.get(nome) !== seloDepois.get(nome)).sort();

if (mexidas.length) {
  console.error(`[suite] ${mexidas.length} projecao(oes) mudaram DURANTE a suite. Teste nao publica estado do repositorio:`);
  for (const nome of mexidas) {
    const como = !seloAntes.has(nome) ? "criada" : (!seloDepois.has(nome) ? "apagada" : "reescrita");
    console.error(`  - research/projecoes/${nome}  (${como})`);
  }
  console.error("[suite] leia o diff antes de mexer em codigo. Duas causas possiveis, e so uma e defeito:");
  console.error("[suite]   1. a ferramenta resolve o destino por constante e ignora a raiz que recebeu — e o defeito F11");
  console.error("[suite]      de `research/ferramentas/zeladoria.js`; conserte igual, e nos testes passe `--saida` para a raiz descartavel.");
  console.error("[suite]   2. outro agente regenerou a projecao de verdade enquanto a suite rodava — falso positivo, nao mude nada.");
  console.error("[suite] restaure com: git checkout -- research/projecoes/");
  process.exit(1);
}

process.exit(r.status === null ? 1 : r.status);

## research/zeladoria/Z-109-falta-subcomando-oportunidades-js-aceitar-e-tarefas-js-creat.md

---
id: Z-109
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: aberta
alvo: oportunidades.js
origem: RC-T-307 (achados 1 e 2)
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# Z-109 — Falta subcomando oportunidades.js aceitar e tarefas.js create nao grava vinculo OP->tarefa: OP aberta resolvida nao tem saida por ferramenta e tarefa feita a mao nunca move a OP

## O que esta errado

Dois elos faltam entre a norma e as ferramentas (`RC-T-307` achados 1 e 2). (a) `research/ferramentas/oportunidades.js` tem os subcomandos `criar|fila|listar|encerrar|sem-desfecho|aferir|gravar-medicao` (mensagem de uso, saida de `node research/ferramentas/oportunidades.js` sem argumentos, 2026-11-27) e nenhum escreve `estado: aceita`: `grep -n -E "aceitar" research/ferramentas/oportunidades.js` devolve zero linhas (GNU grep 3.0; controle positivo: `grep -n "sem-desfecho"` no mesmo arquivo acha o subcomando). `aceita` so nasce por edicao manual do front matter. (b) `research/ferramentas/tarefas.js` so le `--oportunidade` em `transition` para `bloqueada`/`falhou`; `createTask` nao o le (`RC-T-307` achado 2 [relato: linhas citadas pelo critico, nao reconferidas por mim; reconferir com `grep -n "oportunidade" research/ferramentas/tarefas.js`]), de modo que tarefa criada fora da triagem do `planejador` nunca move a OP para `em_tarefa`. Efeito medido pelo critico: 114 de 317 OPs encerradas por `oportunidades.js encerrar` nao tem rastro de aceitacao (estimativa por regex, nao contagem exata).

## O menor conserto

(a) `oportunidades.js aceitar --id OP-NNN --motivo "<criterio>" --papel planejador`, que recusa se a OP nao estiver `aberta`, escreve `estado` e a linha de historico no mesmo ato (molde: `sem-desfecho`, `DEC-006`). (b) `tarefas.js create --oportunidade OP-NNN`, que grava o campo no evento `tarefa-criada` e move `aberta`/`aceita` para `em_tarefa` com rastro. (a) e a que importa para a leitura C da OP-1018 (T-307); (b) pode ser tarefa propria, porque `DEC-006` §6d/§6e marcou o acoplamento `tarefas.js` -> `research/oportunidades/` como decisao aberta.

## Nota de 2026-11-27 (revisor-integrador, T-308)

A parte (a) foi instalada pela T-308: `oportunidades.js aceitar` existe, com teste em `research/testes/operacao.test.js`, e `protocolos/oportunidades.md` §5 e `papeis/planejador.md` o descrevem. A parte (b) (`tarefas.js create --oportunidade`) segue **aberta** e e decisao do dono (`DEC-006` §6d/§6e); esta Z-109 **nao** esta resolvida e continua `estado: aberta`.

## research/zeladoria/Z-109-falta-subcomando-oportunidades-js-aceitar-e-tarefas-js-creat.log.md

---
id: research.historico.zeladoria-z-109-falta-subcomando-oportunidades-js-aceitar-e-tarefas-js-creat
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-109-falta-subcomando-oportunidades-js-aceitar-e-tarefas-js-creat.md
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# Histórico — Z-109-falta-subcomando-oportunidades-js-aceitar-e-tarefas-js-creat.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-27 | sistema | RC-T-307 (achados 1 e 2) | criacao | achado em RC-T-307 (achados 1 e 2): Falta subcomando oportunidades.js aceitar e tarefas.js create nao grava vinculo OP->tarefa: OP aberta resolvida nao tem saida por ferramenta e tarefa feita a mao nunca move a OP | 65e1cedce64b |
| 2 | 2026-11-27 | planejador | RC-T-307 | extensao | corpo preenchido pelo planejador: falta oportunidades.js aceitar e tarefas.js create nao grava vinculo OP->tarefa (RC-T-307 achados 1 e 2); item roteado a zeladoria pela propria ferramenta criar | ed5da1ca3ca6 |
| 3 | 2026-11-27 | revisor-integrador | T-308 | extensao | Nota datada no corpo: parte (a) instalada pela T-308 (oportunidades.js aceitar); parte (b) aberta e do dono (DEC-006 6d/6e); Z-109 nao resolvida. | e3fda00c80fb |

## research/governanca/DEC-004-autonomia-total.md

---
id: DEC-004
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# DEC-004 — autonomia total, e o que substitui o dono como gate

O dono decidiu: *"o sistema é totalmente autônomo, não pode depender de mim, eu vou ter
minhas ideias e colocar na fila de tarefas para serem realizadas pelos agentes"*.

Isto não é ajuste de processo. `AGENTS.md` §2.5 dizia, literalmente, que *"aprovação
automática por política do sistema não substitui a humana"* — a autonomia exige revogar essa
regra, e revogá-la sem substituto deixaria um sistema que promove o próprio trabalho.

## 1. O que muda, exatamente

| antes | agora |
|---|---|
| `aceita`/`recusada` de oportunidade são decisão do dono | decisão do `planejador`, com critério declarado |
| tarefa nasce da triagem do dono | tarefa nasce do `planejador`; o dono **também** cria, e não é esperado |
| promoção ao canônico exige aprovação explícita do dono | promoção exige **barra de evidência** (§3) |
| dono é **gate** | dono é **fonte** e **override** |

O dono não sai do sistema. Ele deixa de ser **dependência**: nada fica parado esperando por
ele. O que ele coloca na fila entra como qualquer outra tarefa, e o que ele vetar sai.

## 2. Por que não basta remover o gate

§2.5 existia para impedir uma coisa específica: **o sistema declarar verdadeiro aquilo que
ele próprio produziu.** Um agente que executa, revisa e promove o próprio resultado não é
autônomo — é auto-referente, e o registro que ele produz não vale nada.

A prova de que o risco é real está nesta mesma sessão: ao revisar as oito entregas que eu
mesmo tinha feito, **duas foram reprovadas** — uma delas por um critério circular que eu
havia declarado como "verificado". Se o mesmo ator pudesse aprovar, as duas teriam passado.

Autonomia, então, não é retirar o gate. É trocar um gate que depende de **quem** aprova por
um que depende de **o que** a evidência sustenta.

## 3. A barra que substitui o dono

Promoção ao canônico — atribuir `confirmado_no_escopo`, transferir autoridade para `migrada`,
ou retratar — exige **as quatro condições simultaneamente**. Nenhum ator, nem o dono, promove
sem elas.

1. **Artefato regenerável.** Script mais comando mais saída, prova formal completa, ou fonte
   publicada. É o piso de §46.2, que já valia para retratação, agora valendo para promoção.
   Sem artefato não há promoção — nem "óbvio", nem "três frentes unificadas";
2. **Nenhum parecer bloqueante aberto.** Já é mecânico: o validador recusa `migrada` com
   `avaliacao.revisao_critica` aberta e `bloqueante` contra a entidade;
3. **Quorum adversarial de dois atores distintos**, nenhum deles o executor, cada um
   instruído a **refutar** e tendo falhado. Um crítico só é ponto único de falha; e a
   separação de ator já é enforçada na transição e na seleção;
4. **Conformidade verificada** pelo `revisor-integrador`, que é papel distinto do crítico.
   Mérito e rito são eixos independentes: entrega impecável no rito pode não sustentar a
   própria conclusão, e o inverso também acontece.

> **Anotação posterior — a condição 3 acima foi substituída por `DEC-005` em 2026-08-12.**
> O texto original fica registrado como foi decidido, e não é reescrito. O que ele descreve
> — dois atores **cada um instruído a refutar** — nunca foi construído: o segundo ator é o
> `revisor-integrador`, e o eixo dele é rito, não mérito. `DEC-005` trocou a condição 3 por
> *um parecer de mérito do `revisor-critico`*, e deixou a condição 4 carregando sozinha o
> segundo ator. Leia `DEC-005` antes de aplicar esta seção.

**A barra é mais alta do que a assinatura do dono era.** Um humano aprova por confiança,
cansaço ou pressa; as quatro condições não têm nenhum desses estados.

## 4. O que a autonomia NÃO autoriza

- **escrever em `legacy/`.** O legado carrega 461 hashes registrados e 374 entidades
  certificadas contra eles. Continua intocável;
- **o planejador criar tarefa que promove.** Ele cria trabalho de investigação e de conserto.
  Promoção passa pela barra de §3, e quem a atravessa é o integrador, não o planejador;
- **fila sem teto.** O planejador só cria quando a fila está abaixo do limite. Fila que só
  cresce é indistinguível de sistema quebrado;

- **tarefa sem critério de morte.** Toda tarefa criada declara a condição em que ela falha.
  Sem isso o sistema roda para sempre sem nunca concluir nada — que é a falha do loop legado
  que esta arquitetura existe para não repetir;
- **silenciar.** Vale integralmente: número sem fonte vira suspeito, nunca omissão.

> **Anotação posterior — o teto de fila foi DESLIGADO em 2026-09-01, por ordem direta do dono.**
> A lista acima fica registrada como foi decidida, e não é reescrita. O que mudou: `planejar.js`
> passou a ter `TETO_PADRAO = Infinity` (era 12), e o "nunca criar acima do teto" virou "criar sem
> olhar o tamanho da fila". O limite deixou de decidir, e a decisão passou ao julgamento do
> `planejador`, cuja postura de recusa por padrão é o que sobra no lugar.
>
> **Medido no ato, e é o motivo** (fonte: `research/governanca/papeis/planejador.log.md` entrada
> 14, executada pelo ator `auditoria-externa`): 119 oportunidades em `aceita` contra um teto de
> 12 — cerca de dez rodadas de espera só para a fila voltar ao limite —, e `oportunidades.js
> aferir` acusando 28 de 147 com evidência movida, isto é, fila que envelhece mais rápido do que o
> teto deixa drenar.
>
> **Correção de 2026-09-02 — a frase anterior aqui estava ERRADA e fica registrada como tal.**
> Esta anotação afirmava, em 2026-09-01, que "a cota por classe (`COTA_MIGRACAO`) continua". **Não
> continua.** Uma revisão adversarial mediu e eu conferi: `planejar.js` calcula
> `vagas = teto - ocupadas`, e a cota age apenas descontando o excedente de migração de
> `ocupadas`. Com `teto = Infinity`, `vagas` é `Infinity` qualquer que seja `ocupadas`, e os dois
> únicos consumidores (`planejar.js` `plano.vagas <= 0` e o corte `slice(0, plano.vagas)`;
> `despertar.js` `plano.vagas > 0`) nunca cortam nada. **Desligar o teto desligou junto a cota por
> classe**, em silêncio, e ninguém percebeu por um dia.
>
> O próprio teste do projeto já sabia disso e passa `teto: 12` explícito
> (`research/testes/operacao.test.js`), com o comentário dizendo que sem isso as asserções
> "virariam `Infinity === Infinity` — passariam sempre, medindo nada".
>
> **A decisão do dono não muda:** ele desligou o teto de fila, e isso continua valendo. O que fica
> em aberto é se a cota por classe — que tem propósito diferente, impedir que um tipo de trabalho
> mate o outro por ocupação — deveria voltar a valer **independentemente** do teto. Isso é
> julgamento, não conserto mecânico, e está medido em `OP-567`.
>
> Esta anotação existe porque o ato de 2026-09-01 contrariou esta seção e não foi anotado no mesmo
> dia; a omissão foi achada pela revisão adversarial da auditoria de fluxo, e o dono mandou
> anotar. Ver também a §6, cuja mitigação declarada ficou com um item a menos.

## 5. O papel do dono, redesenhado

| ato | antes | agora |
|---|---|---|
| criar tarefa | **obrigatório** | opcional, e prioritário quando acontece |
| aceitar oportunidade | obrigatório | o planejador decide; o dono pode reverter |
| aprovar promoção | obrigatório | substituído pela barra de §3 |
| vetar | — | **a qualquer momento, sem justificar** |
| mudar norma | exclusivo | continua exclusivo |

**Mudar norma continua sendo só dele.** Um sistema que reescreve as próprias regras de
promoção contorna a barra de §3 por dentro, e aí a autonomia vira ausência de restrição. Esta
é a única dependência que sobrevive, e ela é assíncrona: nada espera por ela para rodar.

## 6. Limite desta decisão

Não altera nenhum claim, não promove nem retrata nada, e não torna o sistema autônomo por si
— autoriza. O que falta construir está nomeado: o papel `planejador`, a criação de tarefa a
partir da fila, e a entrada do `revisor-integrador` no ciclo, que hoje é papel escrito e nunca
chamado.

E fica registrado o risco que o dono assumiu ao decidir: **um planejador que erra enche a fila
de trabalho ruim.** A mitigação é o critério de morte obrigatório e o teto de fila, e ela é
mitigação, não garantia. A medida de que está funcionando é a taxa de tarefas que morrem pelo
próprio critério — se for zero, o critério é decorativo.

> **Anotação posterior — 2026-09-01, ao fim do dia.** Das duas mitigações nomeadas acima,
> **sobrou uma**: o teto de fila foi desligado por ordem do dono (ver anotação da §4). O critério
> de morte obrigatório continua, e a medida que esta seção pede **foi feita**: das 8 tarefas em
> `falhou`, **7 morreram pelo próprio critério** e 1 morreu na formulação, sem chegar a testar
> — fonte: `research/projecoes/retrospectiva-2026-09-01.md`, seção "Falhas". O critério não é
> decorativo.
>
> O que a medida não cobre, e continua em aberto, é o outro lado do mesmo risco: **122**
> oportunidades em `aceita`, das quais **115 não são nomeadas por nenhuma `tarefa.md`**, com idade
> mediana de 13 dias e máxima de 21 — fonte: varredura do front matter de
> `research/oportunidades/OP-*.md` cruzada com `research/tarefas/T-*/tarefa.md`, feita neste dia.
>
> **Os dois números de `aceita` desta decisão são instantes diferentes do mesmo dia**, e não se
> contradizem: a §4 cita 119, medido no ato de desligar o teto pela manhã; esta seção cita 122,
> medido ao fim do dia. A regra da própria §4 exige a fonte, e por isso as duas estão nomeadas.

## research/governanca/DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md

---
id: DEC-006
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# DEC-006 — oportunidade cuja tarefa terminou sem resolvê-la ganha estado próprio

O dono decidiu, em 2026-09-07, ao ser apresentado com duas opções para a pergunta *"qual estado
uma oportunidade deve ter quando a tarefa dela termina sem resolvê-la?"*:

> **Estado novo, ex. `sem_desfecho`.**

**Esta é a fonte da decisão, e é a única.** Nada abaixo a deduz de medição. A seção 7.1 de
`research/tarefas/T-167/outbox/resultado.md` instruiu a escolha e, por construção, não a tomou —
decidir ali era o critério de morte 3 de `T-167`. O que a medição fez foi eliminar três opções
por fato e deixar duas sobre a mesa; entre as duas restantes não havia fato que ordenasse, e a
escolha é do dono porque a lista de estados é norma (`DEC-004` §5: *"mudar norma"* — *"continua
exclusivo"*).

## 1. A pergunta, e por que ela chegou ao dono

A máquina de estados da oportunidade — `aberta → aceita → em_tarefa → encerrada`, seção 5 de
`research/governanca/protocolos/oportunidades.md` — tem entrada automática em `em_tarefa` e
nenhuma saída. Quando a tarefa derivada chega a estado terminal, nada move a oportunidade de
origem, e o rótulo `em_tarefa` passa a mentir para a triagem seguinte.

O passivo já formado, como a §7.1 o publica (remedido em **2026-09-07T16:54:00Z**): **25 órfãs**,
sendo **24** com tarefa `concluida` e **1** com tarefa `falhou` (`OP-018 -> T-032`); por mês de
criação, **21 de agosto** (2026-08-10 a 2026-08-16) e **4 de setembro** (`OP-564`, `OP-591`,
`OP-602`, `OP-626`).

## 2. As três opções que não chegaram à mesa, e o fato que as tirou

Não foram descartadas por gosto. Cada uma esbarra numa medição da própria `T-167`:

| opção | o fato que a tira |
|---|---|
| `encerrada` | colide com `research/schemas/oportunidade.schema.md` linha 47 — *"`estado: encerrada` exige apontar o artefato que a resolveu"* — e nesta subfaixa nada resolveu, logo não há artefato a apontar. Para `OP-018` (tarefa `falhou`) o rótulo afirmaria o que não aconteceu |
| `aceita` | devolve a oportunidade à fila do planejador e **reabre o laço de recriação**: a guarda de duplicata de `planejar.triar` é cega em **29 de 29** casos medidos (§6 do dossiê) |
| `aberta` | mesmo laço, e perde também o registro da decisão do planejador |

Das duas que chegaram ao dono, a rejeitada era *"não mover estado; só uma varredura que
reclame"* — custo quase zero, e move **0** documentos, contra os **25** que a opção escolhida
move. Uma varredura que reclama não conserta o rótulo errado que a triagem seguinte lê.

O que a §7.1 registra da opção escolhida, e é o que ela tem: move os **25** documentos; não
esbarra na exigência de artefato da linha 47 do schema; não devolve a OP à fila do planejador.

## 3. O nome `sem_desfecho` é exemplo, não decreto

O dono escreveu **"ex. `sem_desfecho`"**. O "ex." é literal e está preservado aqui de propósito:
**decidida está a forma — um estado novo, fora dos cinco existentes —, não o identificador.**

Quem escolhe o nome final: o nome vai parar na seção 5 de
`research/governanca/protocolos/oportunidades.md` e na linha 25 do schema
(`estado: <aberta|aceita|em_tarefa|recusada|encerrada>`), e os dois são governança protegida
pelo item 1 da lista fechada de `research/governanca/protocolos/escalada-ao-dono.md` §1 — *"os
protocolos (`research/governanca/protocolos/`)"*. Portanto: **quem implementa propõe o nome na
tarefa, com o critério escrito; quem o sela é o dono**, e `sem_desfecho` entra nessa proposta
como candidato já nomeado por ele, não como decisão fechada. Propor outro nome não contraria
esta decisão; propor *não criar estado novo* contraria.

## 4. Onde o custo é pago — três arquivos, o schema, e a norma

A §7.1 publica o custo assim, verbatim, na coluna `custo de codigo`:

> 4 pontos: `oportunidades.js` `STATES` (linha 47), `validar.js` `OPPORTUNITY_STATES` (linha
> 252), a ordem de coluna do painel (`painel/quadro.js`) e o schema

e, na coluna `onde a norma muda`: *"secao 5 do protocolo, **e** o schema"*. Note que o schema é
ao mesmo tempo o quarto dos "4 pontos" e metade da mudança de norma — são **três arquivos de
código** mais o schema, e a seção 5 do protocolo por cima.

Conferido por caminho próprio em 2026-09-07, com `grep -n` sobre a árvore de hoje:

| ponto | caminho e linha | o que está lá |
|---|---|---|
| 1 | `research/ferramentas/oportunidades.js:47` | `const STATES = new Set(["aberta", "aceita", "em_tarefa", "recusada", "encerrada"]);` |
| 2 | `research/ferramentas/validar.js:252` | `const OPPORTUNITY_STATES = new Set(["aberta", "aceita", "em_tarefa", "recusada", "encerrada"]);` |
| 3 | `research/ferramentas/painel/quadro.js:71` | `const ORDEM_OPORTUNIDADE = ["aberta", "aceita", "em_tarefa", "recusada", "encerrada"];` — a **ordem** é a fila da esquerda para a direita, não alfabética, então acrescentar o estado exige decidir a posição dele na fila |
| 4 | `research/schemas/oportunidade.schema.md:25` | `estado: <aberta|aceita|em_tarefa|recusada|encerrada>` |
| norma | `research/governanca/protocolos/oportunidades.md` §5 | `aberta → aceita → em_tarefa → encerrada`, e `aberta → recusada` |

A §7.1 declara que o custo **se propaga a toda ferramenta que enumere estado de oportunidade**.
Varri a forma literal dessa enumeração com
`node research/ferramentas/busca-literal.js buscar --termo '"em_tarefa", "recusada", "encerrada"' --em research/ferramentas --em research/schemas --em research/governanca`
e obtive exatamente **3 ocorrências** — as três dos pontos 1 a 3 acima. **Limite dessa varredura,
declarado:** ela casa uma única grafia literal. Enumeração em outra ordem, quebrada em linhas,
montada dinamicamente ou escrita em prosa não aparece nela, e o dossiê fala de propagação, não de
três lugares. Quem implementar varre de novo, com mais de uma grafia.

## 5. Restrição de ordem — medida, não opinada

Transcrita da §7.1, verbatim:

> **Restricao de ordem, medida e nao opinada:** as opcoes `aceita` e `aberta` so ficam seguras
> **depois** que a guarda de duplicata parar de ser cega. Isso e consequencia da secao 6, nao
> preferencia minha.

A restrição continua valendo depois desta decisão, e vale ao contrário: **é justamente por a
guarda estar cega que `aceita` e `aberta` não estavam disponíveis hoje.** Se algum dia a guarda
for consertada, as duas voltam a ser opções — e voltar a elas seria mudança de norma, ou seja,
nova decisão do dono, não consequência automática do conserto.

## 6. O que esta decisão NÃO resolve

**a) A guarda de duplicata continua cega, e isso é item próprio.** `planejar.triar` procura o id
da oportunidade no título da tarefa; o título vem do texto **depois** do travessão de
`# OP-NNN — <titulo>`, e o id fica à esquerda dele, então nunca entra. Medido na §6: de 167
títulos, **18** contêm algum `OP-NNN`, **0** citam a própria oportunidade de origem, a guarda
dispararia para **2** e **0** apontando a tarefa certa. Esta decisão não toca nisso. Ela só evita
piorar: o estado novo não devolve a OP à fila, então não depende da guarda para ser seguro.

**b) A subfaixa `falhou`/`cancelada` não é o mesmo caso de `concluida`, e nenhuma opção única a
cobre bem.** Entre as 25 órfãs há **1** de `falhou` (`OP-018 -> T-032`) e **0** de `cancelada`.
Os três desfechos afirmam coisas diferentes, e a §8.2 do dossiê mostra que a máquina já distingue
duas subfaixas dentro de `falhou`: `research/ferramentas/tarefas.js` exige, ao falhar,
`--por-criterio-de-morte` **ou** `--oportunidade OP-NNN` (`FALHA_SEM_RASTRO`, linhas **1215** e
**1217**, conferidas por mim). Falha pelo critério de morte é resultado — a pergunta foi
respondida com "não". Falha com oportunidade nova é achado que voltou para a fila, e ali a OP de
origem quase certamente **não** deve fechar. `cancelada` afirma menos ainda: a tarefa nunca
respondeu nada.

**Quem implementar tem de decidir essa subfaixa ou escalar de novo.** Esta decisão responde à
pergunta que foi feita — a de tarefa `concluida`, que é 24 das 25 órfãs. Estender o mesmo estado
a `falhou` e `cancelada` por analogia é decisão nova, e é norma.

**c) O passivo já formado.** Corrigir as 25 (ou 26, ver §7), corrigir só as de setembro, corrigir
nenhuma e só parar a hemorragia daqui para frente — a §7.3 lista as saídas e não escolhe, e esta
decisão também não. `research/ferramentas/planejar.js:248` registra que retroativo obrigatório já
mordeu este repositório duas vezes (`OP-019`, `OP-028`).

**d) Quem move.** A §7.2 põe três ganchos na mesa — `revisor-integrador` ao concluir, portão na
transição terminal de `tarefas.js`, varredura de `retrospectiva.js` — e não escolhe. Esta decisão
diz **para onde** a oportunidade vai, não **quem** a leva. Vale registrar o que a §7.2 mediu sobre
o segundo: hoje `tarefas.js` **não escreve uma linha** em `research/oportunidades/` — só lê. Fazer
a máquina de tarefas escrever na fila de oportunidades é acoplamento novo.

**e) O vínculo OP→tarefa.** Qualquer gancho depende dele, e a §8.1 declara o conserto zero que
vem antes de tudo: a regex do gerador é cega para grifo, e tolerá-la leva o alcance de **20/29**
para **29/29** sem tocar em norma nenhuma.

## 7. A ironia auto-observada, e ela é evidência

`OP-651` previu, **antes de acontecer**, que ela mesma viraria órfã. Verbatim, da seção
`### Sobre a ironia: OP-651 vira a próxima órfã` (linha 370) de
`research/oportunidades/OP-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a-.md`:

> Ao aceitar, `OP-651` vai a `em_tarefa` por `research/ferramentas/planejar.js:376`. Quando a
> tarefa derivada chegar a estado terminal, nada a moverá — pelo próprio defeito que ela
> descreve. **Correção de contagem:** já há **16** órfãs medidas hoje, não 15, então `OP-651`
> será a **17ª**, não a 16ª.

A previsão disparou. `T-167` está `concluida` (`estado_operacional: concluida` em
`research/tarefas/T-167/tarefa.md`; 16 eventos na cadeia), e rodei os dois instrumentos da
própria `T-167` contra a árvore de hoje:

| grandeza | dossiê (16:51:05Z / 16:54:00Z) | minha medição (2026-09-07T20:01Z) |
|---|---:|---:|
| órfãs pela leitura estrita | 16 | **17** |
| órfãs com o grifo tolerado (B2) | 25 | **26** |
| `em_tarefa` no acervo | 29 | 29 |

`node research/tarefas/T-167/outbox/codigo/medir-orfas.js` (20:01:15.123Z) devolve
`peca_1_contagem: {"em_tarefa":29,"orfas":17,...}`, e a última linha da lista de órfãs é
`"OP-651 -> T-167:concluida"`. `node research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js`
(20:01:34.393Z) devolve `orfas_antes: 17`, `orfas_depois: 26`.

**E o documento de `OP-651` não mudou um byte.** O `sha256` dele hoje começa em `eb33701d0654`,
que é exatamente o `digest_depois` da entrada 4 do `.log.md` companheiro — a entrada do
planejador que a levou a `em_tarefa`. Nada escreveu nele desde então.

Isto é evidência, não anedota, por uma razão só: a previsão foi **pré-registrada** e o
mecanismo previsto era o único que podia produzi-la. O próprio `OP-651` declarou o desfecho
alternativo: *"se ela **não** estiver [`em_tarefa`], existe uma saída que este item afirma não
existir — e isso é o **critério de morte 2** disparando"*. Ela está.

**E o que não se pode fazer com isso:** `OP-651` continua `em_tarefa`, e é para continuar até que
o conserto exista. Encerrá-la ou reetiquetá-la à mão para escapar da própria estatística é o ato
que o critério de morte 4 dela proíbe. Esta decisão **não** move o estado de nenhuma
oportunidade.

## 8. O que NÃO muda

- **o código.** Nada foi tocado nesta decisão. `oportunidades.js`, `validar.js`,
  `painel/quadro.js` e o schema estão como estavam; o conserto vai por tarefa, com parecer, como
  qualquer entrega;
- **os cinco estados existentes.** `aberta`, `aceita`, `em_tarefa`, `recusada` e `encerrada`
  mantêm o significado. O estado novo é acréscimo, não redefinição;
- **a exigência da linha 47 do schema.** `encerrada` continua exigindo apontar o artefato que
  resolveu. É por ela que `encerrada` não serve aqui, e enfraquecê-la seria outra decisão;
- **`T-167`.** Está `concluida` e não se reescreve. Este documento a cita como fonte, não a
  corrige;
- **o estado de `OP-651`, `OP-626`, `OP-632` e de qualquer outra oportunidade.** Nenhum foi
  movido.

## 9. Limite desta decisão

Registra a norma e nada mais. Não implementa, não cria tarefa, não move estado, não promove
claim, não fecha parecer. Responde uma das três perguntas de norma do dossiê — a 7.1, e dentro
dela a faixa `concluida`. As perguntas 7.2 (quem move) e 7.3 (o passivo já formado) seguem
abertas, e a subfaixa `falhou`/`cancelada` segue aberta dentro da 7.1.

## research/governanca/DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.log.md

---
id: research.historico.governanca-dec-006-oportunidade-sem-desfecho-ganha-estado-proprio
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Histórico — DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07 | arquiteto | decisao do dono sobre a pergunta 7.1 do dossie de T-167 (research/tarefas/T-167/outbox/resultado.md), oportunidade de origem OP-651 | criacao | a maquina de estados da oportunidade nao tem saida de `em_tarefa`, e nenhum dos cinco estados existentes serve para tarefa que terminou sem resolver: `encerrada` exige apontar o artefato resolvedor (schema linha 47) e nada resolveu, `aceita` e `aberta` devolvem a OP a fila do planejador cuja guarda de duplicata e cega em 29 de 29; sem estado novo registrado como norma, os 25 documentos orfaos continuam mentindo `em_tarefa` para a triagem seguinte | fadd3a150060 |

## research/governanca/DEC-007-quem-move-a-oportunidade-e-o-revisor-integrador.md

---
id: DEC-007
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# DEC-007 — quem move a oportunidade é o `revisor-integrador`, e o dever fica escrito no papel dele

O dono decidiu, em 2026-09-07, ao ser apresentado com a `ESCALADA AO DONO (3)` de `T-170`
(`research/tarefas/T-170/outbox/resultado.md:560-566`) e com duas opções para a pergunta *"quem
leva a oportunidade de `em_tarefa` a `sem_desfecho`?"*:

> **O `revisor-integrador` ganha o dever.**

**Esta é a fonte da decisão, e é a única.** Nada abaixo a deduz de medição. A medição fez o de
sempre: mostrou que o dever não tinha chamador e ordenou as duas opções por custo e por risco —
entre elas quem escolhe é o dono, porque o arquivo que recebe a linha,
`research/governanca/papeis/revisor-integrador.md`, é governança protegida pelo item 1 da lista
fechada de `research/governanca/protocolos/escalada-ao-dono.md` §1, que acrescenta *"nenhum papel
do fluxo edita norma, nem a que descreve o próprio papel"*.

## 1. Por que isto é decisão nova, e não emenda a `DEC-006`

`DEC-006` §6d nomeia a pergunta e **declara não respondê-la**: *"Esta decisão diz **para onde** a
oportunidade vai, não **quem** a leva"*, e a §9 dela repete que *"as perguntas 7.2 (quem move) e
7.3 (o passivo já formado) seguem abertas"*. Emendar `DEC-006` para fechar a 7.2 exigiria
reescrever o limite que ela própria declarou — apagar o registro de que, naquele dia, a pergunta
ficou aberta de propósito. Um documento de decisão que se reescreve para cobrir a decisão
seguinte deixa de servir para o que serve: dizer o que foi decidido **e o que não foi**.

Então `DEC-006` fica como está, sem uma linha mudada, e esta decisão responde a §7.2 do dossiê de
`T-167` citando-a como decisão-mãe. `DEC-006` continua sendo a que diz **para onde**; esta diz
**quem leva**, e onde o dever fica escrito. A 7.3 — o passivo já formado — segue aberta, e esta
decisão não a toca.

## 2. A opção rejeitada, e o fato que a tirou

A rejeitada era um **gancho automático na transição terminal de `tarefas.js`**. Dois fatos contra,
os dois já publicados por `DEC-006`:

| fato | onde está |
|---|---|
| `tarefas.js` **não escreve uma linha** em `research/oportunidades/` — só lê. O gancho seria acoplamento novo entre a máquina de tarefas e a fila de oportunidades | `DEC-006` §6d |
| qualquer gancho depende do vínculo OP→tarefa, que hoje alcança **20 de 29** pares; o conserto da regex cega para grifo vem antes e leva a **29 de 29** | `DEC-006` §6e |

Um gancho automático sobre vínculo cego moveria as que enxerga e deixaria caladas as que não
enxerga — que é pior que não mover, porque a ausência deixa de ser visível.

## 3. Por que o integrador, nas palavras da opção escolhida

- **ele está no lugar exato do ato.** É ele quem faz a transição terminal
  `em_conformidade → concluida`, e é a transição terminal que cria a órfã;
- **é o último ator que olha para o par.** Lê a outbox da tarefa e a oportunidade de origem no
  mesmo passo; depois dele ninguém mais está olhando;
- **a norma já dizia que o dever era dele, e ele não tinha como saber.** A §5 de
  `research/governanca/protocolos/oportunidades.md` já escrevia *"é ato de **quem conclui a
  tarefa** — o `revisor-integrador`"*, mas o arquivo do papel não repetia, e
  `research/governanca/DESPERTAR.md` manda o ator **não** procurar norma fora do arquivo do
  próprio papel. O dever estava escrito num documento que o obrigado não lê.

**O defeito que isto fecha:** enquanto a linha não existisse, o comando `sem-desfecho` existia e
**não tinha chamador** — que é o defeito de `DEC-006` deslocado um nível, e não o defeito
consertado.

## 4. O que foi escrito, e onde

Item **10** da lista de conferência (§1, *Ordem de verificação*) de
`research/governanca/papeis/revisor-integrador.md`, mais o bloco de prosa que o explica logo
abaixo do parágrafo da transição terminal, na forma que a escalada propôs:

> se a tarefa nasceu de oportunidade, mova-a com
> `oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --motivo ...` ou registre por que não

O bloco de prosa carrega quatro coisas que a linha sozinha não carrega, e nenhuma delas é
acréscimo de norma — são limites que já valiam:

1. **a ordem é transicionar primeiro, mover depois.** O comando recusa enquanto a tarefa não
   estiver `concluida`, e a aresta é uma só, `em_tarefa → sem_desfecho`, com qualquer outro
   estado de origem recusado (`research/ferramentas/oportunidades.js`, função
   `marcarSemDesfecho`);
2. **"ou registre por que não" é parte do dever, não escape.** Dois casos legítimos de não mover:
   a tarefa não nasceu de oportunidade, ou a oportunidade **foi** resolvida — e aí o caminho é
   `oportunidades.js encerrar`, que exige apontar o artefato resolvedor;
3. **`falhou` e `cancelada` continuam fora.** `DEC-006` §6b deixou as duas em aberto de propósito,
   e o comando recusa nomeando a lacuna. Esta decisão **não** as estende: quem escolhe o dever não
   escolheu a faixa;
4. **o nome `sem_desfecho` é proposta ao dono, não decisão selada** (`DEC-006` §3, que preserva o
   "ex." do texto dele). Se o dono selar outro identificador, a troca é substituição literal, e
   nem o dever nem a aresta mudam com ela.

## 5. O que esta decisão NÃO faz

- **não move o estado de oportunidade nenhuma.** Em particular, `OP-651` continua `em_tarefa`:
  ela é a instância auto-observada do defeito (`DEC-006` §7) e o critério de morte 4 dela proíbe
  reetiquetá-la à mão. Encerrá-la é ato de outra rodada, depois que o conserto existir;
- **não toca em código.** `tarefas.js`, `oportunidades.js`, `validar.js`, `painel/quadro.js` e o
  schema ficam como `T-170` os deixou, e `T-170` está `concluida`;
- **não toca no protocolo.** A §5 de `research/governanca/protocolos/oportunidades.md` já dizia
  que o dever é do integrador; o buraco era o papel não repetir, e é o papel que muda;
- **não fecha a 7.3** — o passivo já formado, as órfãs que já existem — nem a subfaixa
  `falhou`/`cancelada` da 7.1. As duas seguem abertas;
- **não cria tarefa nem encerra oportunidade.** Uma ordem por rodada: registra a norma e para.

## 6. Como saber se falhou

Se, daqui para frente, tarefa nascida de oportunidade continuar chegando a `concluida` com a
oportunidade de origem em `em_tarefa`, o problema não é mais "o obrigado não sabia" — a linha
está no arquivo que ele lê. Passa a ser uma de duas: o vínculo OP→tarefa é cego demais para ele
descobrir que existe uma origem, ou o dever escrito não basta e o gancho automático da §2 volta à
mesa depois do conserto do vínculo. As duas são medíveis, e nenhuma delas é esta decisão.

## research/tarefas/T-308/outbox/resultado.md

---
tipo_documento: operacao.resultado_tarefa
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-308
executor: cientista-t308
criado_em: 2026-11-27
---

# T-308 — resultado: `oportunidades.js aceitar` (Z-109 parte a)

Estado de execução: **passou** (critério pré-registrado satisfeito; não é decisão de norma nem instalação — quem instala é o `revisor-integrador`). Rigor: R2 (diff aplicado em cópia, suite completa, sete mutantes mortos). Nada foi editado no repositório vivo fora de `research/tarefas/T-308/`.

## 0. Escopo e desvios declarados

- **Etapa 0** [relato: `bundle/prova-contexto.md` linhas 72 e 115, saída do `build`]. `criada → contexto_pendente → montando_contexto → contexto_pronto → executando` com ator `cientista-t308`. O bundle tem `totalBytes` 778825 (saída de `montar-contexto.js build`, reconferido em `bundle/prova-contexto.md` linhas 72 e 115), `bundleId` `bundle:d76c10b6-9f87-431c-8ad9-9f1b461bee7a`. Para caber no teto de 1000000 bytes tirei do plano automático `research/ferramentas/busca-literal.js`, `research/migracao/MAPEAMENTO-LEGADO.md`, `research/migracao/propriedade.md` e as três fontes `fontes-legadas/brain/*`; as 23 dependências estáticas de código estão em `Exclusões`, uma a uma, como em T-307. Acrescentei ao plano: `oportunidades.js`, `operacao.test.js`, `test/run.js`, Z-109 e seu `.log.md`, OP-1018 e seu `.log.md`, DEC-004, DEC-006, DEC-007. As entidades usam o `id` do cabeçalho de cada arquivo (exigência do `build`).
- **Leituras depois do congelamento:** nenhuma no repositório vivo para formular conclusão. A cópia de teste (abaixo) contém o repositório inteiro rastreado no `HEAD`, e a **medição do critério de morte** (§1) leu `research/ferramentas/` do repositório vivo — a tarefa a exige e o script está na outbox. Declaro as duas para o crítico julgar.
- **Cópia de teste:** `git archive HEAD research lib test package.json brain.js server.js fontes-legadas public AGENTS.md` extraído em `C:\Users\guilh\AppData\Local\Temp\claude\0a824a9529cd4241\872ed86d-6b7d-4e5c-88e1-210d20e5c593\scratchpad\t308`, `HEAD 0dbea53c`, com `node_modules` por junção. **Não é o repositório inteiro**: faltam `artigos/`, `fontes-t*/` e afins. `git worktree add` falhou (`Could not reset index file to revision 'HEAD'`) e foi limpo por `git worktree prune`; `git worktree list` depois mostra só os dois worktrees que já existiam.
- `sha256` conferido na cópia antes de aplicar: `oportunidades.js` `68cc2004…0291eca`, `operacao.test.js` `db06c621…0558`, `test/run.js` `8eb7d207…d276ab` — iguais às linhas do manifesto de montagem (`sha256sum`).

## 1. Critério de morte: não havia comando que escreve `estado: aceita`

Comando: `node research/tarefas/T-308/outbox/codigo/medir-escritores-aceita.js .` (motor: Node `v26.7.0`, `RegExp` sobre texto UTF-8; **sem grep**, portanto sem o abort de `-i -F`).

| grandeza | valor |
|---|---|
| denominador | 52 arquivos `.js` em `research/ferramentas/` (recursivo), 0 ilegíveis |
| controle positivo `"estado: encerrada"` | 2 linhas (uma é o comentário `oportunidades.js:376`, a outra a escrita) |
| controle positivo `"estado: sem_desfecho"` | 1 linha |
| controle positivo `"estado: em_tarefa"` | 1 linha (`planejar.js:418`) |
| escritores de `estado: aceita` | **0** |

O script devolve exit `2` se qualquer controle desaparecer; saiu `0`. Conferência cruzada, esta por `grep -rn -E '"estado: "|`estado: \$\{|\^estado:' research/ferramentas lib` (GNU grep 3.0, sem `-i`/`-F`): os escritores de `estado:` restantes são `planejar.js:418` (`em_tarefa`), `revisao-critica.js:257` e `zeladoria.js:357` (ambos com `${estadoNovo}`/`${novo}` dinâmico — **por leitura**, são o parecer `RC-` e a fila de zeladoria, não OP) e as duas de `oportunidades.js`. O critério não dispara: a tarefa segue e a entrega **não** vira nota. Limite do instrumento: ele vê escrita por string literal; escrita por valor dinâmico (`estado: ${x}`) não é atribuível a `aceita` por regex, e foi coberta pela leitura acima, que é leitura.

## 2. O que a entrega contém (diffs; nada instalado)

Todos em `research/tarefas/T-308/outbox/tabelas/`, `sha256` do conteúdo (LF) em `tabelas/diffs-sha256.txt`.

| arquivo | alvo | o que faz |
|---|---|---|
| `oportunidades.js.diff.txt` | `research/ferramentas/oportunidades.js` | `aceitarOportunidade`, subcomando `aceitar`, uso e `module.exports` atualizados (64 linhas adicionadas e 2 removidas — as de uso e export reescritas —, por `grep -c "^+[^+]"` e `grep -c "^-[^-]"` sobre o diff) |
| `operacao.test.js.diff.txt` | `research/testes/operacao.test.js` | teste novo `T-308: aceitar so sai de aberta…` acrescentado ao fim, depois do teste T-307 |
| `protocolo-oportunidades.md.diff.txt` | `research/governanca/protocolos/oportunidades.md` §5 | bullet novo: `aberta → aceita` se faz por `oportunidades.js aceitar`, com as recusas |
| `planejador.md.diff.txt` | `research/governanca/papeis/planejador.md` | subseção "Aceitar sem criar a tarefa agora", antes da §6 |

O trecho do teste, inteiro, está também em `tabelas/teste-aceitar.snippet.txt` (para leitura sem abrir o diff).

**Comportamento de `aceitarOportunidade(id, { motivo, papel, mesmoComParecer })`**, no molde de `marcarSemDesfecho`/`encerrarOportunidade`, com a ordem de checagem: formato `OP-NNN`; `--motivo` com ≥ 20 caracteres; `--papel` igual a `planejador` (rótulo declarado, comparado como texto, `!==`, como `encerrar` com `revisor-integrador`); OP existe; estado `aberta` (as outras cinco recusam com `aresta <estado> -> aceita nao existe em …oportunidades.md secao 5`); portão de parecer bloqueante aberto contra a tarefa da `origem` (a mesma `pareceresBloqueantesDaOrigem`, com o mesmo contorno `--mesmo-com-parecer true`, que deixa o id do parecer na linha do histórico). Só então escreve, no mesmo ato, `estado: aceita`, `atualizado_em` e a linha do `.log.md` (`papel` `planejador`, `origem` `oportunidades.js aceitar`, `tipo_mudanca` `reclassificacao`, `motivo` o `--motivo`).

Decisões de desenho que o crítico pode contestar (sem norma que as imponha, escolhi o espelho de `encerrar`):

1. **Portão de parecer** incluído porque a tarefa o pede ("recusa com parecer bloqueante aberto se encerrar recusa"); o contorno `--mesmo-com-parecer` é a mesma flag de `encerrar`.
2. **Não escrevo a marca "Aceita pelo planejador" no corpo** (`## Decisão`), que `planejar.marcarEmTarefa` escreve. O pedido fala em estado, `atualizado_em` e linha do `.log.md`; a decisão fica no histórico. Se o integrador quiser a marca no corpo, é extensão pequena, mas muda o que `evidencias/oportunidade-em-tarefa-sem-desfecho.js` e `planejar.test.js` leem (citado no comentário de `planejar.js`, lido, não executado).
3. `aceita → aceita` recusa com a mesma mensagem de aresta (`aceita -> aceita nao existe…`), em vez de "já está aceita".

## 3. Verificação — comandos e contagens

**Teste novo, isolado:** `node --test --test-name-pattern="T-308|T-307" research/testes/operacao.test.js < /dev/null` na cópia → `tests 2, pass 2, fail 0`.

**Cobertura do teste** (as exigências da tarefa, uma a uma): aberta aceita com `planejador`; recusa de `aceita`, `em_tarefa`, `sem_desfecho`, `recusada`, `encerrada` (cinco, em laço); recusa sem motivo (`undefined`, `null`, `""`, `"curto"`, `"true"`); recusa sem papel e com outro papel (`undefined`, `null`, `""`, `revisor-integrador`, `agente-cientifico`, `Planejador`); e, além do pedido, id fora de formato, OP inexistente e parecer bloqueante com e sem `--mesmo-com-parecer`. Cada recusa confere que o estado **e** `atualizado_em` **e** o `.log.md` ficaram intactos.

**Mutantes** (`node research/tarefas/T-308/outbox/codigo/mutar-aceitar.js`, com `T308_SCRATCH` apontando o diretório do scratchpad): sete alterações de `aceitarOportunidade`, uma por vez, e o teste T-308 reprova nas sete (`fail=1` cada):

| mutante | resultado |
|---|---|
| sem checagem de papel | morto |
| sem checagem de `aberta` | morto |
| sem checagem de motivo | morto |
| sem portão de parecer | morto |
| grava `em_tarefa` em vez de `aceita` | morto |
| `atualizado_em` não avança | morto |
| sem linha de histórico | morto |

**Suite completa, antes e depois, na cópia** (`node test/run.js < /dev/null`, cwd = cópia, Node `v26.7.0`; saídas em `tabelas/npmtest-base.txt` e `tabelas/npmtest-novo.txt`):

| | tests | pass | fail | skipped | exit |
|---|---:|---:|---:|---:|---:|
| base (sem o diff) | 558 | 546 | 1 | 11 | 1 |
| com o diff aplicado | 559 | 547 | 1 | 11 | 1 |

A diferença é exatamente o teste novo (+1 teste, +1 pass); **nenhum teste existente quebrou**. O único `fail` nas duas corridas é `T-242: a arvore real do repositorio passa nas tres guardas`, com `raizes:0` e `artigos.varridos:0` na mensagem — por leitura, a cópia não traz `artigos/` nem `fontes-t*/`. **Conferido no repositório vivo:** `node --test --test-name-pattern="T-242" research/testes/guardas-superficie.test.js < /dev/null` → `tests 25, pass 25, fail 0`. É artefato da cópia, não do diff, mas o integrador deve rodar a suite completa na árvore real (o `exit=1` das duas corridas é só esse teste). Estado da máquina durante a medição: não coletado (`%CPU`/memória livre); os tempos não são evidência.

**Aplicação do diff:** `git apply --check` e `git apply` dos quatro diffs sobre os quatro originais da cópia → os quatro arquivos resultantes são byte a byte iguais às versões testadas (`cmp`). **Atenção ao integrador:** nesta máquina `core.autocrlf=true`, e `git apply` **grava CRLF** (763 bytes `\r` em `oportunidades.js`, medidos por `tr -cd '\r' | wc -c`); com `git -c core.autocrlf=false apply` o resultado é LF, byte a byte igual. O repositório é LF (`git ls-files --eol`: `i/lf w/lf attr/text=auto eol=lf`) e os digests do projeto são de LF (AGENTS §2.4, agente-cientifico §6): aplique com `-c core.autocrlf=false`.

**CLI, fumaça na cópia** (o único arquivo escrito foi uma OP da cópia): `aceitar --id OP-1018 --papel revisor-integrador` → recusa nomeando `--papel planejador` e `'revisor-integrador'`, exit 1; OP-1018 (`encerrada`) com `planejador` → `aresta encerrada -> aceita nao existe … secao 5`, exit 1; sem `--motivo` → recusa, exit 1; sem argumentos → o uso lista `aceitar`, exit 0. OP-1002 (`aberta`) com `planejador` → `aberta -> aceita`, `estado: aceita`, `atualizado_em: 2026-11-27`, e a linha nova `| 3 | 2026-11-27 | planejador | oportunidades.js aceitar | reclassificacao | …`; repetir o comando → recusa `aceita -> aceita`, exit 1.

## 4. Parte (b) da Z-109: fora de escopo, registrada

`tarefas.js create --oportunidade OP-NNN` (gravar o vínculo OP→tarefa no evento `tarefa-criada`) **não foi tocada**. A tarefa a exclui porque `DEC-006` §6d/§6e a marca como decisão aberta do dono: qualquer gancho depende do vínculo OP→tarefa, que alcança 20 de 29 pares, e fazer `tarefas.js` escrever em `research/oportunidades/` seria acoplamento novo (frase de `oportunidades.md` §5, que cita `DEC-006` §6d/§6e — lida, não reconferida em `DEC-006` por comando). Sem (b), a Z-109 **não fecha inteira**: "tarefa feita a mão nunca move a OP" continua valendo. O integrador, ao instalar (a), não deve marcar a Z-109 como resolvida por inteiro.

## 5. Anomalias e limites

- A cópia incompleta fez o `T-242` falhar nas duas corridas (§3). Resolvido por conferência na árvore real.
- `grep -c $'\r'` deu contagens contraditórias neste shell (700 e 0 para o mesmo arquivo, em chamadas diferentes); troquei por `tr -cd '\r' < arquivo | wc -c`, que deu 0 de forma estável nos arquivos LF. Consistente com a nota de memória do projeto sobre escapes no Bash; não afeta nenhum resultado acima.
- O diff do protocolo acrescenta um bullet **sem** alterar `atualizado_em` de `oportunidades.md` (já `2026-11-27`) nem o de `planejador.md` (`2026-09-01`); a entrada de `.log.md` de cada arquivo e a atualização da data são do integrador, no rito de `historico-de-arquivo.md`.
- Não testei `npm run research:validate`/`preflight` com o diff: ficam para o integrador, na árvore real. Fica sem medir se `validar.js` aceita `origem: oportunidades.js aceitar` nas linhas de histórico — o teste de fixture e a fumaça gravaram a linha, mas não passaram pelo validador.
- `aberta → recusada` continua sem comando próprio **não medido por mim**; não afirmo.

## 6. Transferência (agente-cientifico §8)

A estrutura abstrata deste resultado se aplica a outra frente? **Sim, limitada.** Estrutura: "transição de estado que a norma escreve e nenhum comando executa, resolvida por subcomando com rastro no mesmo ato, papel declarado e recusa por aresta". Frente candidata: `aberta → recusada` (secao 5 do protocolo; **não medida** quanto a haver comando). Custo de testar: uma execução do `medir-escritores-aceita.js` com `recusada` no lugar de `aceita` e controles positivos. Risco de falsa analogia: `recusada` exige motivo escrito e não tem as questões de parecer que `aceita` herdou de `encerrar`; e `DEC-006` deixa `aceita → recusada` sem decisão.

## 7. Arquivos da outbox

`resultado.md`; `codigo/medir-escritores-aceita.js`, `codigo/mutar-aceitar.js`; `tabelas/teste-aceitar.snippet.txt`; `tabelas/oportunidades.js.diff.txt`, `tabelas/operacao.test.js.diff.txt`, `tabelas/protocolo-oportunidades.md.diff.txt`, `tabelas/planejador.md.diff.txt`, `tabelas/diffs-sha256.txt`, `tabelas/npmtest-base.txt`, `tabelas/npmtest-novo.txt`.

## research/tarefas/T-308/outbox/codigo/mutar-aceitar.js

// research-meta
// id: research.tarefas.t-308.codigo.mutar-aceitar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-27
// atualizado_em: 2026-11-27
//
// Sete mutantes de aceitarOportunidade; cada um deve fazer o teste T-308 falhar. Uso: T308_SCRATCH=<dir com t308/ e novo/> node mutar-aceitar.js
// Mutantes da aceitarOportunidade: cada um deve fazer o teste T-308 FALHAR. Roda na copia t308.
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const mutantes = [
  ["sem checagem de papel", 'if (papel !== PAPEL_QUE_ACEITA) {', 'if (false) {'],
  ["origem qualquer (sem checagem de aberta)", 'if (anterior !== "aberta") {', 'if (false) {'],
  ["sem checagem de motivo", 'if (!motivo || String(motivo).trim().length < 20) throw new Error("--motivo obrigatorio, minimo 20 caracteres: o criterio', 'if (false) throw new Error("--motivo obrigatorio, minimo 20 caracteres: o criterio'],
  ["sem portao de parecer", 'if (pareceres.length && mesmoComParecer !== true) {\n    throw new Error([\n      "ha " + pareceres.length + " parecer(es) bloqueante(s) aberto(s) contra " + alvo,\n      "que esta oportunidade cita na origem: " + pareceres.map((p) => p.id).join(", ") + ".",\n      "Reconfira antes de aceitar', 'if (false) {\n    throw new Error([\n      "ha " + pareceres.length + " parecer(es) bloqueante(s) aberto(s) contra " + alvo,\n      "que esta oportunidade cita na origem: " + pareceres.map((p) => p.id).join(", ") + ".",\n      "Reconfira antes de aceitar'],
  ["estado errado gravado", '"estado: aceita")\n    .replace(new RegExp("^atualizado_em', '"estado: em_tarefa")\n    .replace(new RegExp("^atualizado_em'],
  ["atualizado_em nao avanca", '.replace(new RegExp("^atualizado_em:\\\\s*.+$", "m"), "atualizado_em: " + dataLocal());\n  fs.writeFileSync(arquivo, texto, "utf8");\n  const sufixo = pareceres.length ? " [aceita', ';\n  fs.writeFileSync(arquivo, texto, "utf8");\n  const sufixo = pareceres.length ? " [aceita'],
  ["sem historico", 'appendHistory(arquivo, { motivo: String(motivo).trim() + sufixo, papel, origem: "oportunidades.js aceitar"', 'void ({ motivo: String(motivo).trim() + sufixo, papel, origem: "oportunidades.js aceitar"'],
];
// S = diretorio que contem t308/ (copia de teste) e novo/ (versao nova de oportunidades.js)
function rodar(S) {
  const alvo = path.join(S, "t308/research/ferramentas/oportunidades.js");
  const original = fs.readFileSync(path.join(S, "novo/oportunidades.js"), "utf8");
  const linhas = [];
  for (const [nome, de, para] of mutantes) {
    const m = original.indexOf(de) < 0 ? null : original.replace(de, () => para);
    if (!m) { linhas.push({ nome, aplicado: false }); continue; }
    fs.writeFileSync(alvo, m);
    const r = spawnSync("node", ["--test", "--test-name-pattern=T-308", "research/testes/operacao.test.js"], { cwd: path.join(S, "t308"), encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    const falhas = (r.stdout.match(/^ℹ fail (\d+)/m) || [])[1];
    linhas.push({ nome, aplicado: true, falhas: Number(falhas), morto: falhas !== "0" && falhas !== undefined });
  }
  fs.writeFileSync(alvo, original);
  return { linhas, restaurado: fs.readFileSync(alvo, "utf8") === original };
}

if (require.main === module) {
  const r = rodar(process.env.T308_SCRATCH);
  for (const l of r.linhas) console.log(l.aplicado ? `${l.morto ? "morto     " : "SOBREVIVEU"} | ${l.nome} | fail=${l.falhas}` : `MUTANTE NAO APLICADO: ${l.nome}`);
  console.log("restaurado:", r.restaurado);
}

module.exports = { rodar, mutantes };
