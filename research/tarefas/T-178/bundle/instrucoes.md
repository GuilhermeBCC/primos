---
id: bundle:3e0e4839-b335-47c0-8753-20b50434384a:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:3e0e4839-b335-47c0-8753-20b50434384a
---

# Instrucoes

Oportunidade de origem: research/oportunidades/OP-693-o-gate-de-tautologia-confere-p-nao-primo-e-nao-confere-se-o-.md (OP-693). Por que vale: **Alinhamento à diretriz 1 (`DEC-009` §7), e é direto:** `DEC-011` §2.b define "resolvido" como Custo estimado pela oportunidade: **Pequeno em texto, médio em rito.** Um parágrafo em `revisor-critico.md` (e, se o integrador NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: 1. **Morre por refutação:** alguém exibe, com arquivo e linha, passo do rito que **já** obriga a    comparação entre enunciado provado e enunciado externo. A medição acima devolve zero; se    estiver errada, esta oportunidade encerra apontando a linha; 2. **A tarefa derivada falha** se o gate for acrescentado e, aplicado a um claim-teste que nomeia    problema externo — o artigo 10 de `artigos/INDEX.md`, marcado *"NÃO SUBMETER"* porque o    teorema-âncora já é conhecido, é candidato natural —, não produzir a linha (3). Gate que não    acha diferença num claim que o próprio acervo já sabe que não resolve RH é recitação; 3. **A tarefa derivada falha** se o gate aceitar paráfrase do enunciado externo no lugar do    verbatim com fonte. Paráfrase é onde a alternativa atingida desaparece: "resolveu    Navier–Stokes" no lugar de "(C) e (D), com força suave". Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Notas da montagem (volta 2, agente-1, 2026-10-06, depois do bloqueio por OP-753 e do reescopo do evento 000006):

1. O Objetivo de `tarefa.md` termina truncado em "com arq". O enunciado falseavel integral esta na secao "Oportunidade" de OP-693, congelada neste bundle em `arquivos/research/oportunidades/OP-693-...md`. O escopo do rito sob teste sao os dois arquivos que ele nomeia, ambos congelados aqui: `research/governanca/papeis/revisor-critico.md` e `research/governanca/protocolos/revisao-critica.md` (este ultimo faltava na volta 1 e entrou por linha manual).
2. Os bytes de origem dos dois arquivos estao em CRLF (medido na montagem com `grep -c $'\r$'`: 278 de 278 linhas em revisor-critico.md e 59 de 59 em revisao-critica.md). Busca por regex ancorada em fim de linha com `busca-literal.js` no motor `auto` pode devolver zero com controle passando nesse tipo de arquivo (OP-846). Se usar regex, use `--motor node` e um controle positivo por consulta.
3. Zero produzido por lista de termos vale "zero hits para estas consultas", nao "nenhum passo do rito". Criterio de aceitacao adicional: tente refutar o zero fora do instrumento - leia os dois arquivos integralmente e confira se ha passo em prosa, sem os termos buscados, que obrigue o critico a comparar o enunciado provado ou medido com o enunciado externo do problema (por exemplo, item que mande conferir o que o claim afirma, o escopo da afirmacao ou o alvo da evidencia). Publique a lista de passos lidos e, para cada um, por que obriga ou nao obriga a comparacao.
4. Os criterios de morte 2 e 3 sao da tarefa derivada (acrescentar o gate). `artigos/INDEX.md` e `artigos/10_rh_primorial_obstructions/` ficaram fora (ver Exclusoes): `montar-contexto.js` nao resolve propriedade para `artigos/`. A linha 19 de `artigos/INDEX.md` aparece transcrita em OP-693 (criterio 2 e ressalva 1 da Decisao). Se a entrega propuser o gate e quiser aplica-lo ao artigo 10 ou a outro claim-teste, isso vai como proposta em `propostas.md`, sem pesquisa fora do bundle; e a edicao de `revisor-critico.md` nao e da outbox desta tarefa.
5. Portao de precedencia rodado na montagem: `node research/ferramentas/portao-precedencia.js buscar --termo "gate de enunciado" --termo "enunciado oficial" --termo "enunciado externo" --termo "problema mirado" --em research/oportunidades --em research/governanca/papeis --em research/governanca/protocolos --controle "gate de enunciado::<OP-693>" --max-hits 400` -> 1737 arquivos varridos, controle passou, 44 ocorrencias: OP-693 31, OP-692 12 (em_tarefa; programa do alvo do milenio, objeto distinto), OP-697 1 (encerrada; cita OP-693 como complementar). Nenhuma oportunidade ou tarefa viva duplica esta. As quatro consultas nao tiveram hit em `research/governanca/papeis/` nem em `research/governanca/protocolos/`: isso e "zero hits para estas consultas" do portao, nao o resultado do Objetivo.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
