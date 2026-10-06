---
id: research.tarefas.T-160.outbox.resultado
tipo_documento: operacao.entrega
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-2
tarefa_id: T-160
papel: agente-cientifico
bundle_id: bundle:e58f9929-def1-45a7-917c-631fba2c59be
criado_em: 2026-09-15
atualizado_em: 2026-09-15
---

# T-160 — nenhum dos dois artefatos existe no repositório; critério de morte disparou; C-083 ganha `tipo_enunciado` derivável, os outros quatro campos permanecem não-deriváveis

## 0. Estado de execução em uma linha

**Estado de execução:** `passou` no sentido estrito do papel §8 — a medição pré-registrada foi
executada e produziu exatamente o desfecho que o objetivo previa para este ramo ("se nenhum dos
dois existir, declarar por medição que os dois claims não têm evidência localizável"). **Não
produz classificação nova para nenhum dos dois claims além do que T-127 já tinha medido.** O
critério de morte da tarefa **disparou**: nem `docs/CONJECTURA_REPULSAO_FORMAL.md` (C-083) nem o
artefato-base de "Framework completo" (C-044) existem em disco. Esta entrega **não** transiciona
a tarefa a `falhou`: fica em `resultado_entregue`, e a transição terminal por
`--por-criterio-de-morte` é ato do `revisor-critico` (instrucoes.md, e papel §8 — quem julga
mérito não é este papel).

**Rigor alcançado:** R2 — medição por ferramenta com controle de leitura do corpus (609 hits
positivos provam que o motor lê os arquivos-fonte), sem experimento numérico e sem segunda via
independente de busca.

## 1. Hipótese, predição e critérios (papel §2)

- **Hipótese:** se os artefatos citados pelas células do REGISTRY para C-044 e C-083
  (`docs/CONJECTURA_REPULSAO_FORMAL.md`, e a trinca `entropia_salto_quadratico.js` /
  `horizonte_eventos_primos.md` / `objetivos/obj_5_fisica_termodinamica/README.md` nomeada pela
  proposta arquivada P-015) existirem em algum lugar do repositório hoje, então a leitura desses
  artefatos supre `rigor` e `modo_sustentacao` (e, para C-044, também `tipo_enunciado`) que T-127
  marcou como não-deriváveis, porque o conteúdo do artefato forneceria a graduação/evidência que
  falta na célula do REGISTRY.
- **Predição:** a busca por nome de arquivo e por termo exato, sobre `fontes-legadas/`,
  `research/`, `docs/`, `lib/`, `codigo/`, devolve zero ocorrências do arquivo real (mantendo o
  estado que T-127 já tinha medido) ou ao menos uma ocorrência, que permitiria a derivação.
- **Critério de sucesso:** pelo menos um dos dois artefatos citados é localizado em disco, e sua
  leitura permite atribuir `rigor` e/ou `modo_sustentacao` (e `tipo_enunciado` para C-044) sem
  inventar.
- **Critério de morte (pré-registrado em `tarefa.md`):** "se a busca por caminho e por termo
  exato não achar nenhum dos dois artefatos em `fontes-legadas/` nem no restante do repositório,
  a tarefa não produz classificação — entrega o negativo com as consultas registradas e devolve
  os dois claims para decisão do dono."
- **Rigor pretendido:** R2.

## 2. A medição — já executada na etapa 0, transcrita aqui sem repetição

`instrucoes.md` explicita que quem montou o bundle já rodou as duas buscas cobrindo o repositório
inteiro, e que o executor da etapa 1 **não tem autorização** para refazer a varredura (essa
autorização terminou no congelamento). Reporto os dois resultados exatamente como o bundle os
entrega, porque nenhuma afirmação de estado do repositório pode ficar sem o comando que a produziu
(papel §6, AGENTS.md 2.10):

**Busca 1 — existência em disco por nome de arquivo** (`find`, raiz = repositório inteiro exceto
`node_modules/` e `.claude/worktrees/`), cinco padrões: `CONJECTURA_REPULSAO_FORMAL`,
`entropia_salto_quadratico`, `horizonte_eventos_primos`, `obj_5_fisica_termodinamica`,
`verifica_gamma.cpp`. **Resultado: zero ocorrências para os cinco.**

**Busca 2 — citação em conteúdo por termo exato** (`research/ferramentas/busca-literal.js`,
motor `rg-harness`/ripgrep 14.1.1, 15.005 arquivos sob `fontes-legadas`, `research`, `docs`,
`lib`, `codigo`), quatro termos: `CONJECTURA_REPULSAO_FORMAL`, `entropia_salto_quadratico`,
`horizonte_eventos_primos`, `obj_5_fisica_termodinamica`. **Resultado: 609 ocorrências, todas
citações do nome em prosa** (`fontes-legadas/brain/REGISTRY.md` linhas 132 e 232,
`fontes-legadas/brain/propostas_arquivadas/P-015_correcao_C044_gamma_nicolas/PROPOSTA.md`, e
cópias congeladas dessas duas fontes em bundles de outras tarefas) — **nunca o próprio arquivo
existindo com esse caminho**. Os 609 hits também funcionam como controle positivo do mecanismo de
busca: prova que o motor está lendo o corpus, e não devolvendo zero por falha silenciosa.

**Leitura conjunta:** os dois artefatos que sustentariam a classificação — o `.md` de C-083 e a
trinca de C-044 — **não existem em nenhum lugar do repositório hoje**. O critério de morte
disparou.

## 3. O julgamento desta etapa — C-083

A ausência do artefato **não** derruba tudo: `tipo_enunciado` de C-083 não depende do artefato
ausente, porque a própria célula do REGISTRY (linha 132) já carrega a palavra e a forma que o
identificam — e isso T-127 já tinha registrado como nota, não como classificação fechada. Confirmo
aqui, dentro do bundle congelado, sem precisar do artefato:

- **`tipo_enunciado`: `conjectura_matematica` — DERIVÁVEL.** A célula diz *"Conjectura de Repulsão
  de Cliques: `C_V(M_1)² ≤ C·ω(P_p)`, limitando o excesso"*: a palavra "Conjectura" no próprio
  enunciado e a desigualdade formal que ele traz encaixam literalmente na definição do valor
  canônico (`research/taxonomia/enunciados.md`: *"afirmação matemática formal ainda não
  demonstrada"*). Nada aqui pede o artefato — pede o texto da célula, que está congelado no
  bundle.
- **`rigor`: NÃO-DERIVÁVEL.** Conferido dentro do bundle (`grep -n
  "R0\|R1\|R2\|R3\|R4\|rigor\|Rigor" fontes-legadas/brain/REGISTRY.md`, restrito às linhas que
  citam C-083): nenhuma linha grada C-083. A linha 35 só o lista entre "Claims confirmados", sem
  letra — ao contrário de F-08 (linha 70), que grada C-092/C-093/C-094 nominalmente. Sem o
  artefato (busca 1 e 2 acima), não há segunda via para obter o número.
- **`modo_sustentacao`: NÃO-DERIVÁVEL.** O único artefato citado é um `.md` ausente do disco.
  `demonstracao_formal` está excluído por construção — conjectura é, por definição, o que ainda
  não foi demonstrado. Sem o artefato não há como saber se a sustentação seria argumento teórico,
  computação, ou nenhuma das duas.

## 4. O julgamento desta etapa — C-044

`instrucoes.md` deixa explícito que a leitura da proposta arquivada P-015 (congelada no bundle,
não enactada) é o material que **poderia** mudar o veredito de T-127 para C-044, e que decidir se
ela basta é trabalho desta etapa, não da montagem. Fiz essa leitura completa. Ela **não** muda o
veredito, pelos três motivos abaixo — um por campo:

- **`tipo_enunciado`: continua NÃO-DERIVÁVEL, e a razão independe do artefato.** A célula (linha
  167) empacota "4 Leis" sob um único ID, e nenhuma das quatro tem tipo próprio declarado —
  `research/taxonomia/enunciados.md` exige que *"cada um recebe ID e classificação próprios quando
  sustenta decisão ou claim"*. Mesmo que P-015 seja lida integralmente (o que fiz), ela discute
  **uma correção algébrica na 4ª lei** (o expoente de `H·T ~ (ln ln X)^n`); ela não atribui um tipo
  único às quatro leis como conjunto, e escolher um tipo para o pacote continuaria escolhendo pelos
  quatro. A leitura documental resolve a pergunta "o expoente está certo?", não a pergunta "qual é
  o tipo de C-044?".
- **`rigor`: continua NÃO-DERIVÁVEL.** R-12 (retratação parcial, congelada em
  `RETRACTIONS.md`/REGISTRY linha 232) registra que o expoente corrigido (2, não 3) foi conferido
  por *"3 vias: leis 1ª+2ª; eq. de estado linha 115; código"*. Isso é evidência **da correção de um
  número dentro da 4ª lei**, não uma nota de rigor das quatro leis como claim. Além disso, as três
  vias citadas por R-12 dependem de `entropia_salto_quadratico.js` e
  `horizonte_eventos_primos.md:115/119` — **exatamente os dois artefatos que a busca 1/2 acima
  confirma ausentes do disco hoje.** Mesmo se P-015 fosse aceita como suficiente para gradar a 4ª
  lei isoladamente, não há como conferir a álgebra citada contra o artefato original: a leitura é
  de segunda mão sobre um script que não existe mais. `research/taxonomia/estados.md` não permite
  inventar um rigor a partir de uma citação não verificável.
- **`modo_sustentacao`: continua NÃO-DERIVÁVEL,** pelo mesmo motivo — os artefatos que
  sustentariam qualquer modo (`evidencia_computacional` para o código, `demonstracao_formal` para
  a álgebra da eq. de estado) estão ausentes, e P-015 é leitura documental sobre eles, não os
  artefatos em si.

## 5. Classificação final — tabela

| claim | `tipo_enunciado` | `rigor` | `modo_sustentacao` | mudou vs. T-127? |
|---|---|---|---|---|
| C-083 | `conjectura_matematica` | não-derivável | não-derivável | **`tipo_enunciado` fechado** (T-127 só tinha anotado como "eu derivaria", sem fechar) |
| C-044 | não-derivável | não-derivável | não-derivável | nenhuma mudança — os três permanecem como T-127 mediu |

**Nenhum artefato foi encontrado; portanto o critério de morte da tarefa disparou**, mesmo com o
fechamento de `tipo_enunciado` de C-083 sendo possível sem o artefato. A instrução do objetivo é
clara sobre o ramo negativo: *"se nenhum dos dois existir, declarar por medição que os dois claims
não têm evidência localizável"* — é o que esta entrega faz. Os dois claims voltam para decisão do
dono, conforme o próprio critério de morte manda.

## 6. Anomalia (papel §7) — continuidade, não achado novo

Não há anomalia nova nesta tarefa: a ausência dos artefatos de C-044 e C-083 é a mesma anomalia
que T-127 §5 já reportou (8 de 8 artefatos citados pelas 8 células daquela tarefa ausentes do
disco, porque `fontes-legadas/` só preserva as origens **documentais** declaradas em
`propriedade.md`, e código nunca esteve declarado). C-044 e C-083 são dois novos pontos de dados
que confirmam o mesmo padrão, não um fenômeno distinto.

## 7. Limitações

- Não repeti a busca da etapa 0 — o papel proíbe reabrir o repositório depois do congelamento.
  Toda afirmação sobre "o arquivo não existe" nesta entrega se apoia nos dois comandos publicados
  em `instrucoes.md`, transcritos na seção 2;
- a leitura de P-015 é análise de um documento congelado no bundle, não uma nova busca;
- não contei, sobre os 80 claims do REGISTRY, quantos citam artefato ausente de
  `fontes-legadas/` — T-127 §5 já nomeou esse teste como pendente e ele exige varrer o repositório
  fora do bundle, que esta etapa não autoriza;
- o fechamento de `tipo_enunciado` para C-083 é uma leitura textual da própria célula (congelada),
  não uma medição computacional — é o tipo de derivação mais fraco dos três campos revisitados
  aqui, e digo isso de propósito.

## 8. Transferência (papel §8)

**Sim.** A estrutura abstrata é a mesma já nomeada por T-127 §7: *quando um pipeline de migração
preserva apenas os artefatos de uma classe declarada em `propriedade.md` (documentos) e a
classificação de um destino depende de ler o artefato de uma classe não preservada (código),
qualquer claim cujo REGISTRY não gradou a célula diretamente fica preso — nem a graduação existe
no destino, nem a fonte existe para derivá-la.* C-044 e C-083 são instâncias novas do mesmo
padrão que C-020 (RC-C-020) e as três pendências de T-127 já mediram.

**Frentes candidatas:** o teste que T-127 §7 já propôs e não executou — contar, dos 80 claims do
REGISTRY, quantos citam artefato hoje presente em `fontes-legadas/` — continua sendo a medição que
decide se isto é regra estrutural do recorte de migração (hipótese corrente, reforçada por 10 de
10 casos observados até aqui: 8 de T-127 mais C-044/C-083 desta tarefa) ou coincidência de amostra.

**Custo real de testar:** baixo — uma passada sobre o REGISTRY (80 linhas) contra o manifesto de
`fontes-legadas/`, sem execução científica.

**Risco de falsa analogia:** a amostra observada (10 claims) foi toda selecionada por já ter
entrado em tarefa de preparação/classificação — não é amostra aleatória dos 80. Um claim nunca
escolhido para preparação pode citar artefato presente; a taxa de 10/10 não se estende
automaticamente à população inteira sem a contagem completa.

## 9. Reprodução

Ambiente: busca executada na etapa 0 (montagem), não nesta etapa. Comandos publicados em
`instrucoes.md` do bundle (`bundle:e58f9929-def1-45a7-917c-631fba2c59be`):

```
find . -iname "*CONJECTURA_REPULSAO_FORMAL*" -not -path "*/node_modules/*" -not -path "*/.claude/worktrees/*"
find . -iname "*entropia_salto_quadratico*" -not -path "*/node_modules/*" -not -path "*/.claude/worktrees/*"
find . -iname "*horizonte_eventos_primos*" -not -path "*/node_modules/*" -not -path "*/.claude/worktrees/*"
find . -iname "*obj_5_fisica_termodinamica*" -not -path "*/node_modules/*" -not -path "*/.claude/worktrees/*"
find . -iname "*verifica_gamma.cpp*" -not -path "*/node_modules/*" -not -path "*/.claude/worktrees/*"

node research/ferramentas/busca-literal.js buscar \
  --termo "CONJECTURA_REPULSAO_FORMAL" --termo "entropia_salto_quadratico" \
  --termo "horizonte_eventos_primos" --termo "obj_5_fisica_termodinamica" \
  --em fontes-legadas --em research --em docs --em lib --em codigo
```

Conferência independente feita nesta etapa, dentro do bundle já congelado (não é nova varredura do
repositório, é leitura da cópia de `REGISTRY.md` já incluída em `bundle/arquivos/`):

```
grep -n "C-083\|C-044" bundle/arquivos/fontes-legadas/brain/REGISTRY.md
grep -n "R0\|R1\|R2\|R3\|R4\|rigor\|Rigor" bundle/arquivos/fontes-legadas/brain/REGISTRY.md
```
