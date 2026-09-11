---
id: bundle:e6e1e0d0-e611-42fb-915b-5808da253c49:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:e6e1e0d0-e611-42fb-915b-5808da253c49
---

# Instrucoes

Proposta pelo executor de T-134, confirmada por agente-3. Motivo declarado: e o unico item desta linha que esta escrito em superficie CANONICA e nao em outbox: um leitor futuro le em research/evidencias/brain/C-074/evidencia.md um controle que nao controla nada. Exige ator distinto do autor do dossie, que sou eu. Tipo: defeito, classe conclusao-alem-da-amostra. CRITERIO DE MORTE: se o conserto exigir remover o harness da secao, falha — o parecer e explicito em que basta ele deixar de ser lido como controle de merito; remover apagaria o registro de que a corrida aconteceu. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

ACRESCIMO DA MONTAGEM (agente-1, 2026-09-11). Nada abaixo e conclusao; sao os passos que a
entrega tem de medir antes de escrever o conserto.

AUTORIDADE. O executor NAO escreve em `research/evidencias/` nem em nenhum `.log.md`: entrega
em `outbox/dossie/evidencia.md` a versao integral proposta do dossie, e quem aplica e o
`revisor-integrador`. Nada aqui promove `C-074`: a fase continua `preparada`, e `rigor`,
`estado_epistemico` e `originalidade` nao mudam.

TRES FATOS POSTERIORES A CRIACAO DA TAREFA (31/ago), todos em fonte congelada:
(i) o dossie recebeu correcao em 2026-09-01 (`evidencia.log.md` entrada 7, `OP-556`) que
consertou o achado 2 de `RC-T-126`, mas nao o achado 1; (ii) `RC-T-126` foi resolvido em
2026-09-04 (`.log.md` do parecer, entrada 3), registrando que a corrida B deixou de reproduzir
no motor da epoca, que uma adulteracao de um digito ainda passava, e que a linha de
`Limitacoes` pedida pelo achado 1 continuava ausente; (iii) `T-181` removeu o motor e todo
`research/ferramentas/harness/` em 2026-09-10, e declarou `T-137` intocada porque o contrato
proibe apagar o harness do dossie.

CRITERIOS DE ACEITACAO, todos de medicao:

1. Medir o estado atual do dossie congelado: listar, em QUALQUER secao, cada frase que leia o
   veredito do harness, ou o par caso/controle, como conteudo ou controle de merito sobre
   `c4(P_p)`. Publicar numero de linha e texto, a receita lexical usada e a leitura integral
   das secoes `Controles e ground truth` e `Resultado esperado e obtido`, para tentar refutar o
   zero da busca fora dela. Nao assumir que a frase citada por `RC-T-126` ainda existe: o que a
   correcao de 01/set mudou e o que sobrou tem de ser medido.
2. Conserto, e so ele: dentro de `Controles e ground truth`, trocar a frase de conteudo medida
   em 1 por uma de estrutura, e acrescentar em `Limitacoes` UMA linha sobre a invariancia do
   veredito a verdade do efeito declarado. A redacao do parecer e sugestao nao vinculante
   (papel, 9.1). A linha tem de ser verdadeira contra os tres fatos acima: diga para qual versao
   do motor a invariancia foi medida, e confronte a frase "saida identica" com a entrada 3 do
   log de `RC-T-126` antes de escreve-la.
3. Criterio de morte, medido e nao declarado: a tabela da corrida (linhas caso e controle) e o
   paragrafo que a apresenta continuam na secao depois do conserto. Se o conserto exigir tira-los,
   a tarefa falha por criterio de morte.
4. Frases medidas em 1 que estejam FORA de `Controles e ground truth` (por exemplo
   `Resultado esperado e obtido`, achado 5 do parecer; a justificativa de `R3`, achado 6; e
   `Como regenerar a corrida do harness`, em `Proveniencia`, que depois de `T-181` aponta para
   motor removido) NAO sao editadas. Para cada uma, meca se esta presente e registre proposta em
   `propostas.md` com criterio de morte, ou diga por escrito por que nao.
5. Verificacao mecanica por script em `outbox/codigo/`, lendo somente o bundle: (a) diff linha a
   linha entre o dossie congelado e o proposto, publicado em `resultado.md`; (b) front matter
   identico byte a byte, salvo `atualizado_em` se o executor decidir move-lo, declarado; (c) o
   bloco de afirmacao `^A-BRAIN-C-074` e as secoes `Estado legado` e `Evidencia registrada no
   legado` identicos; (d) os tres `legado_*_sha256` identicos; (e) `sha256` com LF do congelado e
   do proposto.
6. Para o integrador, em `resultado.md`: o `sha256` do dossie congelado como pre-condicao de
   aplicacao (se o vivo divergir, o dossie mudou depois da montagem e nao se aplica), e a linha
   proposta para `evidencia.log.md` (papel, origem `T-137`, `tipo_mudanca`, motivo), sem
   `digest_depois`, que so existe depois de aplicar.
7. Separacao, declarada: `agente-1`, que monta esta tarefa, bloqueou `T-126` pelo rito em
   2026-08-31 e fechou `RC-T-126` como `revisor-critico` em 2026-09-04. Nao julgou `T-137`; o
   codigo aceitou a entrada em `montando_contexto`. O parecer de merito desta entrega tem de
   vir de terceiro.
8. Nao e trabalho de novidade: o portao de precedencia (papel, 0.2) nao se aplica e nao foi
   rodado.

## Equivalencias de caminhos legados

- `legacy/brain/REGISTRY.md` -> `fontes-legadas/brain/REGISTRY.md` (sha256 `c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
