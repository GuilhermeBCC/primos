---
id: T-032-resultado
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-13T01:30:00.000Z
atualizado_em: 2026-08-13T01:30:00.000Z
tarefa_id: T-032
papel: agente-cientifico
ator: opus-rodada-2
bundle_id: bundle:9e3d6ac5-5e0a-4e70-b0cd-6b350f17c2f6
tipo_enunciado: resultado_negativo
estado_epistemico: apoiado
estado_execucao: falhou
rigor: R2
originalidade: nao_avaliada
desenho_estudo: analise_formal
fase_estudo: confirmatorio
---

# T-032 — Auditoria de existência do artefato regenerável para C-020, C-043 e C-097

**Veredito: a tarefa morre pelo critério de morte, disparada por C-020.**
Não é fracasso de execução: é a medição prometida, feita, com o efeito ausente.

## 1. Pré-registro

- **Hipótese:** se um claim está marcado `confirmado` no registro autoritativo, então
  existe para ele o artefato regenerável da condição 1 — script mais comando mais saída,
  ou prova formal completa, ou fonte publicada — porque a barra de promoção exige esse
  artefato como condição de entrada.
- **Predição:** ao inspecionar o registro autoritativo congelado no bundle, cada uma das
  três entidades exibe os componentes que `research/schemas/evidencia.schema.md` torna
  obrigatórios para evidência computacional.
- **Critério de sucesso:** apoiada se as três entidades exibirem os sete componentes
  (código, digest/revisão, ambiente, comando, entradas, saída bruta, `estado_execucao`),
  ou uma `formal.prova` em estado `completa`, ou fonte publicada.
- **Critério de morte (herdado da tarefa):** se para qualquer uma das três o artefato
  não puder ser produzido a partir do que existe hoje, a tarefa falha por critério
  próprio e registra a entidade como sustentada por evidência inexistente.
- **Rigor pretendido:** R2.

## 2. Instrumento e ground truth documental

O instrumento é o registro autoritativo, não a plausibilidade do enunciado. Duas fontes,
ambas congeladas no bundle e conferidas por digest antes do uso:

| fonte | papel na medição | sha256 conferido |
|---|---|---|
| `obsidian/brain/REGISTRY.md` | fonte única de verdade declarada (§6, regra 1); coluna `Evidência` | `036c032f…f39463` OK |
| `research/migracao/propriedade.md` | censo canônico de propriedade: quem tem dossiê de evidência preparado | `31eef004…0f483915` OK |
| `obsidian/brain/.research/RETRACTIONS.md` | conferir se alguma das três já foi retratada | `662e222b…8ecda902d` OK |
| `research/schemas/evidencia.schema.md` | define os sete componentes exigidos | `dca455f2…d4b2df` OK |

Os quatro digests batem com `bundle/prova-contexto.md`. A verificação roda antes da
interpretação, e o comando que a produz está na §8.

**Ground truth do instrumento (controle de que o formato comporta o artefato quando ele
existe):** na mesma tabela do mesmo arquivo, C-109 (linha 154) carrega localizador de
prova (`artigos/10_rh_primorial_obstructions/theorem1_proof.md`), script
(`exp04_parseval_identity.js`), entradas (`q=30/210/2310`) e saída (`erro relativo
<1e-9`); C-108 (linha 110) carrega caminho de arquivo de resultado; C-017 (linha 105)
carrega script mais `N=21168`, `ε=+1`, `erro<6e-3`. Logo, ausência de artefato nas três
entidades medidas **não é limitação do formato do registro** — é ausência do registro.
Sem este controle, a medição confundiria "o campo não cabe" com "o campo está vazio".

`RETRACTIONS.md` não contém R-NN para C-020, C-043 nem C-097: nenhuma das três está
retratada. As três seguem marcadas `✅` e continuam sendo usadas a jusante.

## 3. Medição, entidade por entidade

Contagem dos sete componentes que `evidencia.schema.md` exige de evidência computacional
("código, digest/revisão, ambiente, comando, entradas, saída bruta e `estado_execucao`").

| entidade | linha no REGISTRY | conteúdo integral da coluna Evidência | componentes presentes | dossiê em propriedade.md |
|---|---|---|---|---|
| C-020 | 116 | `3 frentes unificadas` | **0 de 7** | **ausente** |
| C-043 | 165 | `` `auditoria_r_crivo.cpp` `` | **1 de 7** (só o nome do código, sem caminho) | **ausente** |
| C-097 | 141 | `` `algebraic_hierarchy.py` ``, `` `TEOREMA_COMPLETUDE.md` §6,§8 `` | **1 de 7** (só o nome do código, sem caminho) mais referência de documento | presente, fase `preparada` (linha 100) |

### C-020 — Transição NP×CM: Lei Ressonador governa SAT→UNSAT

Nenhum artefato é nomeado. A coluna Evidência traz a frase `3 frentes unificadas`, que
não é script, não é comando, não é saída, não é prova e não é fonte publicada. A busca
literal por `frentes unificadas` no REGISTRY inteiro retorna **uma única ocorrência: a
própria linha 116**. Não há seção que enumere quais seriam as três frentes; as duas
outras ocorrências de `Frentes` (linhas 2 e 259) são a contagem global `9 ativas`, outro
objeto. `propriedade.md` não tem linha para C-020: nenhum dossiê de evidência foi sequer
preparado, entre as 70 entidades `C-*` que lá estão.

O claim ainda depende de C-010 (`Lei do Ressonador`, linha 98), cuja própria coluna
Evidência é `664K primos, 0 falhas` — também sem script, comando ou saída. A dependência
não melhora a base: herda a mesma lacuna.

**Este é o disparo do critério de morte, e ele não precisa do sistema de arquivos.**
Para as outras duas entidades há um nome de arquivo que alguém poderia ir procurar. Para
C-020 **não há o que procurar**: o registro autoritativo não nomeia artefato nenhum.
Produzir o artefato hoje não seria regenerá-lo a partir do que existe — seria refazer a
pesquisa e fabricar evidência nova para um claim já marcado `✅`. É exatamente a
reconstrução forçada que a tarefa proíbe.

**C-020 fica registrada como sustentada por evidência inexistente.**

### C-043 — R_crivo = -0.034 (assinatura GUE)

O registro nomeia `auditoria_r_crivo.cpp` e nada mais. Faltam os seis outros componentes,
e três ausências são decisivas para a condição 1:

- **sem comando**: nenhuma linha de execução, nenhum parâmetro, nenhuma flag;
- **sem entradas**: o valor `-0.034` não vem acompanhado de faixa, de `N`, de escala nem
  de semente. É um número sem a quantidade exata que representa;
- **sem saída bruta**: `-0.034` já é valor interpretado; não há saída não interpretada.

Portanto **a condição 1 não é satisfeita pelo registro, independentemente de o arquivo
`.cpp` existir ou não em disco**: mesmo com o código em mãos, não há comando registrado
que reproduza `-0.034`, e descobrir qual comando o produziu seria reconstrução, não
regeneração. `propriedade.md` não tem linha para C-043 — nenhum dossiê preparado.

**Não afirmo que o arquivo não existe.** Ver §5.

### C-097 — Equivalência algébrica 𝒫_k ≡ f(A, A²,…, Aᵏ) mais barreira espectral irremovível

É a mais bem sustentada das três, e ainda assim não atravessa. O registro nomeia
`algebraic_hierarchy.py` e `TEOREMA_COMPLETUDE.md` §6,§8, e `propriedade.md` (linha 100)
registra destino `research/evidencias/brain/C-097/evidencia.md` na fase `preparada`.

Três medições:

1. **Fase `preparada` não é dossiê pronto.** Por `research/migracao/equivalencias.md`, o
   artefato legado permanece autoritativo até a fase `migrada`; e por
   `research/taxonomia/estados.md`, a fase "controla o escritor autorizado da entidade;
   não altera estado epistemológico". Logo a linha em `propriedade.md` prova que um
   destino foi reservado, não que a evidência foi produzida. As 70 entidades `C-*` de
   `propriedade.md` estão **todas** em `preparada` — a fase não distingue C-097 de
   nenhuma outra, e não pode ser lida como atestado.
2. **A parte computacional falha a condição 1 pelo mesmo motivo de C-043**: nome de
   script sem comando, sem entradas, sem saída bruta.
3. **A parte formal exige prova, não script.** "Barreira espectral **irremovível**" é,
   pela taxonomia de enunciados, um `no_go` — "impossibilidade ou obstrução demonstrada".
   Por `research/schemas/documento.schema.md`, `formal.prova` exige `estado_prova`
   `completa` ou `verificada_independentemente`. Nada no bundle atesta esse estado para
   `TEOREMA_COMPLETUDE.md` §6 ou §8. Uma execução de `algebraic_hierarchy.py` não pode,
   em princípio, estabelecer irremovibilidade: verificação exaustiva "demonstra somente o
   domínio realmente esgotado" (`estados.md`, `desenho_estudo`).

**Não afirmo que os arquivos não existem.** Ver §5.

## 4. Anomalia — reportada antes de interpretada

O papel manda não silenciar. Achei uma, e não é minha para resolver.

**C-096 e C-097 citam a mesma seção §8 do mesmo `TEOREMA_COMPLETUDE.md` para afirmar
coisas em tensão sobre o mesmo objeto.**

- C-096 (linha 140): "FWL **supera** barreira 1-WL: distingue Rook L₂(4) de Shrikhande
  SRG(16,6,2,2)" — Rook e Shrikhande são o par cospectral canônico;
- C-097 (linha 141): "barreira espectral **irremovível** para SRGs cospectrais".

- **Esperado:** duas seções distintas, ou escopos explicitamente disjuntos.
- **Observado:** a mesma §8 sustenta "a barreira é superada" e "a barreira é
  irremovível", ambas sobre SRGs cospectrais, ambas datadas 30/mai.
- **Por que é estranho:** as duas só são compatíveis se a irremovibilidade estiver
  restrita a 𝒫_k — funções puras de potências da adjacência — enquanto FWL escapa por
  usar egonets, que não são função de A, A²,…, Aᵏ. Essa restrição **não está escrita em
  nenhum dos dois enunciados**. Se ela não constar da §8, um dos dois claims está
  enunciado além do que a seção sustenta.
- **Teste que distingue defeito de fenômeno:** ler `TEOREMA_COMPLETUDE.md` §8 e verificar
  se o quantificador da barreira é sobre 𝒫_k ou sobre "todo invariante espectral". É
  leitura de um arquivo, não experimento. Está fora do meu bundle e fora do meu papel.

Anomalia secundária, menor: R-07 retratou "Gaps seguem GUE" e C-051 (linha 175) registra
"Σ²(L) linear (não log) → não-GUE". C-043 (linha 165) afirma assinatura GUE para outro
objeto (`R_crivo`, não gaps), então não há contradição direta — mas um claim de assinatura
GUE de número único e sem escopo, numa fronteira onde uma afirmação GUE vizinha já foi
retratada por viés de confirmação, merece do revisor mais atenção do que a que a coluna
Evidência dá para conceder.

## 5. O que NÃO medi, e o limite exato do que afirmo

Esta seção é o critério de aceitação da tarefa e é a parte mais importante da entrega.

**Não medi o sistema de arquivos.** Meu papel é explícito: "não pesquisa o repositório,
não abre caminhos externos" e "nunca consultar fonte fora do bundle". O bundle não carrega
`auditoria_r_crivo.cpp`, não carrega `algebraic_hierarchy.py`, não carrega
`TEOREMA_COMPLETUDE.md` e não carrega `research/evidencias/brain/C-097/evidencia.md`.

Portanto, com precisão:

- **Afirmo:** o registro autoritativo do projeto não exibe, para nenhuma das três
  entidades, o artefato regenerável que a condição 1 exige. Isso é medido, reproduzível
  contra digests fixos, e vale independentemente do conteúdo do disco.
- **Afirmo, para C-020:** não existe artefato a regenerar, porque nenhum é nomeado. Esta
  é uma afirmação completa e não depende do disco.
- **NÃO afirmo:** que `auditoria_r_crivo.cpp`, `algebraic_hierarchy.py` ou
  `TEOREMA_COMPLETUDE.md` estejam ausentes do repositório. Não olhei. Podem existir,
  rodar e produzir os números. O que medi é que, se existem, **o registro não diz com que
  comando nem contra que saída** — e recuperar isso é reconstrução, não regeneração.
- **NÃO medi** o teor dos pareceres `RC-C-020`, `RC-C-043` e `RC-C-097`. A tarefa os cita
  como bloqueantes abertos; o manifesto do bundle não os lista entre as fontes
  incorporadas e a tabela "Referências não resolvidas" está vazia. Não sei qual objeção
  específica cada parecer levanta, e portanto **não respondi a nenhum deles** — apenas
  medi a existência do artefato, que é o que a tarefa pediu.
- **NÃO reconstruí, NÃO estimei e NÃO argumentei plausibilidade.** Se qualquer das três
  entidades for verdadeira, ela continua sem artefato que a sustente, e é isso e só isso
  que esta tarefa mediu.

Rigor declarado **R2** e não maior, precisamente por causa deste recorte: a medição sobre
o registro é determinística e reprodutível, mas o escopo do disco ficou de fora, e a
tarefa não teve verificação independente.

## 6. Classificação da saída

- `estado_execucao`: **`falhou`** — o critério pré-registrado de sucesso não foi
  satisfeito. Não é `erro`: a execução foi válida e a medição é utilizável.
- Disparo do critério de morte: **C-020**, suficiente sozinho, pois o critério é
  "qualquer uma das três".
- C-043 e C-097: condição 1 **não satisfeita pelo registro**; existência em disco
  **não medida**.
- Nenhum claim promovido, nenhum classificado, nada escrito em `obsidian/`, nada escrito
  fora de `outbox/resultado.md`.

**Sobre a transição de saída.** A ordem que recebi mandava sair por
`--status falhou --por-criterio-de-morte`. A máquina de estados **não permite isso a
partir de `executando`**: em `research/ferramentas/tarefas.js`, `NEXT` é a cadeia linear
(`executando` → `resultado_entregue`) mais a saída lateral `bloqueada`, e `falhou` só é
alcançável de `em_revisao` (linha 49, "mérito reprovado encerra na hora") ou de
`em_conformidade`. Está correto assim: o executor não decreta a morte da própria tarefa —
ele entrega a medição, e quem enacta `falhou --por-criterio-de-morte` é o
`revisor-critico`, do estado de mérito. Saio então por `resultado_entregue`, com a
medição no `--reason`.

**Ao revisor:** a medição que dispara o critério de morte está na §3, entidade C-020. Se
o parecer de mérito a confirmar, o encerramento correto é `falhou --por-criterio-de-morte`
a partir de `em_revisao` — não `concluida`.

## 7. Propostas — e por que estão aqui dentro

A allowlist deste bundle (`bundle/outbox/MANIFESTO.md`) declara **apenas** `resultado.md`.
Não criei `outbox/propostas.md` porque isso violaria a allowlist. Ficam registradas aqui,
para o revisor decidir se viram tarefa ou oportunidade — eu proponho, não crio.

1. **Tarefa (a continuação natural desta).** Verificar em disco se
   `auditoria_r_crivo.cpp`, `algebraic_hierarchy.py` e `TEOREMA_COMPLETUDE.md` existem, e
   se existem, reconstituir comando e saída. *Critério de morte:* se o arquivo existir mas
   nenhum comando registrado reproduzir `R_crivo = -0.034`, C-043 é registrada como número
   sem fonte regenerável. Ela precisa de um bundle que **carregue os arquivos** — o de
   T-032 não carregava, e é por isso que esta parte ficou por medir.
2. **Oportunidade (defeito).** A anomalia da §4: mesma §8 citada por C-096 e C-097 para
   afirmações em tensão sobre SRGs cospectrais.
3. **Oportunidade (defeito de montagem).** T-032 foi montada sem os três pareceres
   `RC-C-*` que ela mesma cita como bloqueantes, e sem os artefatos nomeados pelas três
   entidades. O executor recebeu o enunciado dos claims e o censo de propriedade, mas não
   o objeto a medir. Vale checar se outras tarefas do mesmo lote têm o mesmo furo.
4. **Oportunidade (escopo maior, achada de passagem).** A lacuna não é das três: das 79
   linhas `C-*` do REGISTRY, a coluna Evidência é prosa sem localizador em vários casos
   além destes (C-010, C-044 `Framework completo`, C-045 `Compilação de testes`, C-050
   `Artigo 799 linhas`). Uma varredura dos 79 contra os sete componentes daria o tamanho
   real do passivo, em vez de descobri-lo três claims por vez.

## 8. Proveniência e reprodução

Todo número desta entrega é regenerável pelos comandos abaixo, a partir da raiz do
repositório. Não há valor aqui que não venha de um deles.

```sh
# 1. conferir os digests contra bundle/prova-contexto.md
cd research/tarefas/T-032/bundle/arquivos
sha256sum obsidian/brain/REGISTRY.md \
          research/migracao/propriedade.md \
          obsidian/brain/.research/RETRACTIONS.md \
          research/schemas/evidencia.schema.md

# 2. as tres linhas medidas do REGISTRY (116, 165, 141)
grep -n "^| C-020 |\|^| C-043 |\|^| C-097 |" obsidian/brain/REGISTRY.md

# 3. C-020: "frentes unificadas" ocorre uma unica vez no arquivo inteiro
grep -c "frentes unificadas" obsidian/brain/REGISTRY.md      # -> 1

# 4. censo de propriedade: 70 linhas C-*, C-020 e C-043 ausentes, C-097 presente
grep -c "^| C-[0-9]" research/migracao/propriedade.md        # -> 70
grep -c "^| C-020 |" research/migracao/propriedade.md        # -> 0
grep -c "^| C-043 |" research/migracao/propriedade.md        # -> 0
grep -c "^| C-097 |" research/migracao/propriedade.md        # -> 1

# 5. total de claims no REGISTRY
grep -c "^| C-[0-9]" obsidian/brain/REGISTRY.md              # -> 79

# 6. nenhuma das tres esta retratada
grep -n "C-020\|C-043\|C-097" obsidian/brain/.research/RETRACTIONS.md   # -> vazio

# 7. controle de que o formato comporta o artefato (C-109, C-108, C-017)
grep -n "^| C-109 |\|^| C-108 |\|^| C-017 |" obsidian/brain/REGISTRY.md
```

Saídas obtidas na execução desta tarefa, iguais às esperadas acima: quatro digests OK;
`frentes unificadas` = 1 ocorrência; `propriedade.md` = 70 linhas `C-*`, com 0, 0 e 1 para
C-020, C-043 e C-097; `REGISTRY.md` = 79 linhas `C-*`; busca em `RETRACTIONS.md` sem
resultado.

**Ambiente:** Windows 11, Git Bash, `sha256sum` e `grep` (GNU coreutils/grep). A medição é
documental e determinística: não depende de runtime, de semente nem de hardware. Nenhum
programa científico foi executado nesta tarefa, e por isso a verificação de ground truth
numérico (`π(10⁶)=78498` etc.) **não se aplica** — não há programa novo cujo resultado
precise ser conferido. O ground truth aplicável é documental e está na §2.

## 9. Limitações

- Escopo restrito ao bundle, por norma do papel. O disco não foi lido. §5 delimita o que
  isso permite e o que proíbe afirmar.
- Três pareceres bloqueantes (`RC-C-020`, `RC-C-043`, `RC-C-097`) não estavam no bundle e
  não foram respondidos.
- Sem verificação independente: um só ator, uma só passagem. Daí `rigor: R2`.
- Não existe `resultado.md.log.md` companheiro, exigido por
  `research/schemas/historico.schema.md`, porque a allowlist da outbox permite apenas
  `resultado.md`. Registro a divergência em vez de escrever fora do autorizado.
- A contagem "0 de 7" e "1 de 7" mede o **registro**, não a **realidade em disco**. É
  medição da sustentação documental de um claim marcado `confirmado`, que é precisamente
  o objeto da condição 1.
