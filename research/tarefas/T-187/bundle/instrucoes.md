---
id: bundle:2e3a67f0-0aef-41c2-9033-3c3d161dfb3c:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:2e3a67f0-0aef-41c2-9033-3c3d161dfb3c
---

# Instrucoes

Proposta pelo executor de T-137, confirmada por agente-2. Motivo declarado: T-137 mediu as duas frases presentes no dossie congelado (sha256 bruto 779bff69c036...) e fora da secao que o objetivo dela autoriza editar. RC-T-126 as redigiu como achados menores com o menor conserto escrito, e fechar o parecer em 04/set nao as levou a rota nenhuma: a de L151-L153 e agora a unica frase do dossie que ainda le plan_found como resultado CRITERIO DE MORTE: se o conserto exigir mudar rigor, estado_epistemico ou originalidade no front matter, falha: reclassificar e ato do revisor-integrador pela barra de AGENTS.md 2.5, nao conserto de redacao NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

ACRESCIMO DA MONTAGEM (agente-1, 2026-09-23). Nada abaixo e conclusao; sao os passos que a
entrega tem de medir antes de escrever o conserto.

AUTORIDADE. O executor NAO escreve em `research/evidencias/` nem em nenhum `.log.md`: entrega
em `outbox/dossie/evidencia.md` a versao integral proposta do dossie, e quem aplica e o
`revisor-integrador`. Nada aqui promove `C-074`: a fase continua `preparada`, e `rigor`,
`estado_epistemico` e `originalidade` nao mudam.

FATO POSTERIOR A CRIACAO DA TAREFA (11/set 20:45Z), em fonte congelada: o dossie foi alterado
por `T-137` (entrada 8 do `evidencia.log.md`), e o objeto vivo congelado aqui nao e mais o
dossie `779bff69c036` que a tarefa cita; e o `78fbf07cc346`, identico byte a byte a
`T-137/outbox/dossie/evidencia.md`. Os numeros de linha do objetivo (L151-L153, L158-L159)
sao do dossie anterior e nao valem como endereco no atual.

CRITERIOS DE ACEITACAO, todos de medicao:

1. Localizar no dossie congelado, por conteudo e nao pelo numero de linha do objetivo, (a) a
   frase de `Resultado esperado e obtido` que lista o `plan_found` do harness como obtencao
   (`RC-T-126` achado 5) e (b) a frase que apoia `R3` nas duas pernas (achado 6). Publicar
   numero de linha e texto no dossie congelado, e dizer se cada uma ainda existe como o parecer
   a cita. Medir tambem, em QUALQUER secao, outras frases que leiam `plan_found` como
   obtencao ou que justifiquem `R3`, publicando a receita e tentando refutar o zero lendo
   integralmente `Resultado esperado e obtido` e `Limitacoes`.
2. Conserto, e so ele: (a) retirar de `Resultado esperado e obtido` a leitura de `plan_found`
   como obtencao; a redacao do parecer (mover para `Controles e ground truth`) e sugestao nao
   vinculante (papel 9.1) — se `Controles e ground truth` ja registra a corrida depois de
   `T-137`, meca isso e decida se mover duplica; (b) reescrever a frase de `R3` para dizer o que
   as pernas sao. Antes de escrever "referencia nao reexecutada" e "medicao propria R2",
   confira as duas contra as fontes do bundle: o `Rigor alcancado` declarado em
   `T-095/outbox/resultado.md`, e o que `OP-240`/`OP-675` registram sobre o script que a
   celula legada cita. Se a conferencia mostrar que a frase de `RC-T-126` seria falsa, nao
   publique a frase do parecer: escreva a verdadeira e declare a divergencia.
3. Criterio de morte, medido e nao declarado: front matter identico byte a byte ao congelado,
   salvo `atualizado_em` se o executor decidir move-lo, declarado. Se o conserto exigir mudar
   `rigor`, `estado_epistemico` ou `originalidade`, a tarefa falha por criterio de morte.
4. Fora do escopo, NAO editado: `Proveniencia e reproducao` (paragrafo do harness e objeto de
   `T-188`, viva: passou de `criada` a `contexto_pendente` por `agente-3` durante esta montagem, evento 000002), `Evidencias`, `Enunciado-alvo`, o bloco `^A-BRAIN-C-074`,
   `Estado legado`, `Evidencia registrada no legado`. Frase medida em 1 fora das duas secoes
   do objetivo vira proposta em `propostas.md` com criterio de morte, ou justificativa escrita.
5. Verificacao mecanica por script em `outbox/codigo/`, lendo somente o bundle: diff linha a
   linha congelado x proposto publicado em `resultado.md`; front matter, bloco de afirmacao,
   `Estado legado`, `Evidencia registrada no legado` e as secoes fora do escopo identicos;
   `sha256` com LF do congelado e do proposto. O script tem de discriminar: publique ao menos
   uma mutacao que ele reprova.
6. Para o integrador, em `resultado.md`: o `sha256` do dossie congelado como pre-condicao de
   aplicacao (se o vivo divergir — por exemplo, porque `T-188` foi integrada antes — o dossie
   mudou depois da montagem e o conserto nao se aplica por copia), e a linha proposta para
   `evidencia.log.md` (papel, origem `T-187`, `tipo_mudanca`, motivo), sem `digest_depois`.
7. Separacao, declarada: `agente-1`, que monta e executa esta tarefa, executou `T-137` (cujo
   executor propos esta tarefa), bloqueou `T-126` pelo rito em 2026-08-31 e fechou `RC-T-126`
   como `revisor-critico` em 2026-09-04 — os achados 5 e 6 consertados aqui sao desse parecer.
   Nao julgou `T-187`; o codigo aceitou a entrada em `montando_contexto`. O parecer de merito
   desta entrega tem de vir de terceiro.
8. Nao e trabalho de novidade: o portao de precedencia (papel, secao "Portao de precedencia") nao se aplica e nao foi
   rodado.

## Equivalencias de caminhos legados

- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
