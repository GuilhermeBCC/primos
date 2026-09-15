---
id: bundle:e58f9929-def1-45a7-917c-631fba2c59be:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:e58f9929-def1-45a7-917c-631fba2c59be
---

# Instrucoes

Proposta pelo executor de T-127, confirmada por agente-3. Motivo declarado: T-127 mediu que as duas celulas do REGISTRY declaram titulo e nada mais — C-044 nao cita caminho nenhum ("Framework completo"), C-083 cita um .md ausente do disco — e por isso `rigor` e `modo_sustentacao` nao sao derivaveis sem inventar. Os dois sao o resto da diferenca entre os 80 claims do REGISTRY e os dossies de `research/evidencias/brain/`. CRITERIO DE MORTE: se a busca por caminho e por termo exato nao achar nenhum dos dois artefatos em `fontes-legadas/` nem no restante do repositorio, a tarefa nao produz classificacao — entrega o negativo com as consultas registradas e devolve os dois claims para decisao do dono. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Busca ja executada na etapa 0 (montagem) — nao repita

As buscas abaixo ja foram rodadas por quem montou este bundle, cobrindo `fontes-legadas/`, `research/`, `docs/`, `lib/` e `codigo/` do repositorio inteiro (a autorizacao de ler o repo completo termina no congelamento; o executor da etapa 1 NAO tem essa autorizacao e usa os resultados abaixo em vez de refazer a varredura).

**Celulas do REGISTRY (`fontes-legadas/brain/REGISTRY.md`), transcritas integrais:**
- linha 132: `| C-083 | Conjectura de Repulsão de Cliques: C_V(M_1)² ≤ C·ω(P_p), limitando o excesso | ✅ | `docs/CONJECTURA_REPULSAO_FORMAL.md` | 30/mai |`
- linha 167: `| C-044 | 4 Leis Termodinâmicas Primorial | ✅ | Framework completo; **4ª lei corrigida H·T~(ln ln X)²** (era ³) — retratação parcial R-12 | mai |`
- linha 232 (retratacoes): `| R-12 | "4ª lei de C-044: H·T ~ (ln ln X)³" (parcial) | 16/jul | Duplicação do fator assintótico na substituição 115→119 (`horizonte_eventos_primos.md`): log₂(1/p)~ln ln X contado 2×. Expoente correto = 2 (3 vias: leis 1ª+2ª; eq. de estado linha 115; código). Leis 1ª–3ª e fenomenologia intactas. | P-015; §29 |`

**Busca 1 — existencia em disco (nome de arquivo), comando `find`, raiz = todo o repositorio exceto `node_modules/` e `.claude/worktrees/` (esta ultima e um worktree git paralelo de outra tarefa, fora do escopo de propriedade desta montagem):**
```
find . -iname "*CONJECTURA_REPULSAO_FORMAL*" -not -path "*/node_modules/*" -not -path "*/.claude/worktrees/*"
find . -iname "*entropia_salto_quadratico*" -not -path "*/node_modules/*" -not -path "*/.claude/worktrees/*"
find . -iname "*horizonte_eventos_primos*" -not -path "*/node_modules/*" -not -path "*/.claude/worktrees/*"
find . -iname "*obj_5_fisica_termodinamica*" -not -path "*/node_modules/*" -not -path "*/.claude/worktrees/*"
find . -iname "*verifica_gamma.cpp*" -not -path "*/node_modules/*" -not -path "*/.claude/worktrees/*"
```
Resultado: **zero ocorrencias** para os cinco padroes. Nenhum arquivo com esses nomes existe no disco, nem em `fontes-legadas/` nem no restante do repositorio.

**Busca 2 — citacao em conteudo (termo exato), via `research/ferramentas/busca-literal.js` (motor `rg-harness`, ripgrep 14.1.1), 15.005 arquivos varridos sob `fontes-legadas`, `research`, `docs`, `lib`, `codigo`:**
```
node research/ferramentas/busca-literal.js buscar \
  --termo "CONJECTURA_REPULSAO_FORMAL" --termo "entropia_salto_quadratico" \
  --termo "horizonte_eventos_primos" --termo "obj_5_fisica_termodinamica" \
  --em fontes-legadas --em research --em docs --em lib --em codigo
```
Resultado: **609 ocorrencias**, e **todas** sao citacoes do nome dentro de texto em prosa — nunca o proprio arquivo existindo com esse caminho. As fontes primarias das citacoes sao `fontes-legadas/brain/REGISTRY.md` (linhas 132 e 232), `fontes-legadas/brain/propostas_arquivadas/P-015_correcao_C044_gamma_nicolas/PROPOSTA.md` (linhas 14, 35, 39, 43, 61, 100, 115) e copias congeladas dessas duas fontes dentro de bundles de outras tarefas (`research/tarefas/T-1xx/bundle/...`), que herdam a citacao por serem fotografias do REGISTRY, nao por conterem o artefato. Nao houve necessidade de controle positivo separado (`controle_positivo` so e computado pela ferramenta quando `total_hits == 0`; aqui os proprios 609 hits ja provam que o mecanismo de busca esta lendo o corpus).

**Leitura:** os dois artefatos citados pelas celulas — `docs/CONJECTURA_REPULSAO_FORMAL.md` (C-083) e a trinca que sustenta "Framework completo" de C-044 (`entropia_salto_quadratico.js`, `horizonte_eventos_primos.md`, `objetivos/obj_5_fisica_termodinamica/README.md`, todos nomeados pela propria proposta P-015 arquivada, fonte congelada acima) — **nao existem em nenhum lugar do repositorio hoje**. O criterio de morte da tarefa disparou: a busca por caminho e por termo exato nao achou nenhum dos artefatos.

**O que o bundle NAO resolve, e fica para a etapa 1 decidir dentro do que ja foi congelado:** a proposta P-015 (arquivada, nao enactada — ver seu proprio cabecalho "Decisao: Revisada por Guilherme, findings aceitos. Enacao pendente") documenta que o "³" de C-044 nasceria de um slip algebrico em `horizonte_eventos_primos.md:119`, hoje tambem ausente do disco. Isso e leitura documental sobre um artefato que nao existe mais — nao e o artefato. Se essa leitura basta para derivar `tipo`/`rigor`/`modo_sustentacao` de C-044, ou se a ausencia do proprio artefato mantem os tres nao-derivaveis (como T-127 ja concluiu para C-044), e julgamento da etapa 1, nao desta montagem.

**Pista ja registrada por T-127 (outbox/resultado.md §3, congelada abaixo) para nao refazer trabalho:** para C-083, T-127 ja notou que `tipo` **seria** derivavel como `conjectura_matematica` pela palavra "Conjectura" no proprio enunciado e pela desigualdade formal que ele traz — mas `rigor` e `modo_sustentacao` T-127 marcou como nao-derivaveis por falta do artefato, o mesmo estado medido de novo por esta montagem. Para C-044, T-127 marcou os tres (`tipo_enunciado`, `rigor`, `modo_sustentacao`) como nao-derivaveis, porque a celula empacota "4 Leis" sob um so ID sem tipo proprio para nenhuma delas e a evidencia declarada e so a frase "Framework completo".



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
