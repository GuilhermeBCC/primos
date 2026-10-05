---
id: bundle:81ce0d9a-986e-4081-9dd0-9cee2b649ddc:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:81ce0d9a-986e-4081-9dd0-9cee2b649ddc
---

# Instrucoes

Tarefa de MEDICAO, sem escrita em superficie canonica. Origem: research/oportunidades/OP-819-a-linha-o-original-declara-de-149-das-374-linhagens-validada.md (defeito de rastreabilidade: afirmacao de ausencia gravada no cabecalho das linhagens; medido por agente-4 com script de scratchpad nao versionado, e por research/tarefas/T-133/outbox/codigo/censo.js secao [10], exploratoria). Triada e aceita por planejador-g1 em 2026-10-04; respostas as seis perguntas na secao Decisao da OP.

OBJETIVO EM UMA FRASE FALSEAVEL: a linha `o original declara:` do cabecalho de pelo menos uma linhagem `validada` omite declaracao de status ou rigor que o corpo da origem em fontes-legadas/ traz, por leitura direta do corpo.

ESTADO MEDIDO pelo planejador em 2026-10-04: `sha256sum research/ferramentas/preparar-linhagem.js` -> acad415e...df82 (igual ao que a OP cita); `transcrever` exportado na linha 578. `grep -o '| *validada *|' research/migracao/propriedade.md | wc -l` -> 374; o mesmo para preparada -> 261. Reconfira na etapa 0; se o scanner mudou, registre e use o vivo.

PROCEDIMENTO. (1) Script versionado em outbox/codigo/ (nao em scratchpad), lendo propriedade.md, resolvendo cada origem por lib/legado.js (nunca escreva a raiz a mao), rodando `transcrever` sobre a origem e comparando com a linha `o original declara:` gravada no destino. Publique por fase (validada, preparada): total, linhas divergentes, cabecalhos 'nada' em que o scanner acha declaracao, e a lista nominal. (2) Para os cabecalhos 'nada' com declaracao achada na fase validada (56 segundo a OP), leia o corpo de cada origem e classifique: DECLARACAO REAL (cite a linha, com numero) ou FALSO POSITIVO do scanner (diga por que). Se forem mais de 60, leia todos assim mesmo e declare o tempo gasto; nao amostre. (3) Repita (1) na fase preparada, so contagem e lista, sem leitura de corpo (fica para quem decidir). (4) Declare a versao do scanner com que cada linha gravada parece ter sido escrita, se o git permitir (`git log -S` sobre a linha), e o que nao foi medido.

SAIDAS na outbox: resultado.md com comandos e saidas, as tabelas de (1) e (3), a tabela de leitura de (2) com linha citada, e o limite do que afirma; outbox/codigo/ com o script; outbox/propostas.md com a recomendacao entre regenerar, anotar ou deixar, endereçada a quem tem autoridade sobre research/linhagens/ (propriedade.md diz quem), SEM executa-la.

NAO FACA. Nao escreva em research/linhagens/, em research/migracao/ nem em fontes-legadas/. Nao regenere nenhum cabecalho, nem um como exemplo. Nao altere preparar-linhagem.js. Nao reabra T-133 nem T-142 (T-142 tem decisao propria em OP-820). Nao promova, nao classifique claim. Nao trate as 56 por amostra. Nao execute git que altere arvore ou historico.

Criterio de aceitacao: script versionado roda e reproduz (ou publica a divergencia de) 149/374 e 56/248; cada um dos cabecalhos 'nada' com declaracao achada na fase validada tem classificacao por leitura com linha citada; contagem da fase preparada publicada; propostas.md com recomendacao e destinatario.

Notas da montagem (agente-2, 2026-10-05T03:0xZ, etapa 0; cada fato com o comando que o produziu):

M1. ESTADO RECONFERIDO. `sha256sum research/ferramentas/preparar-linhagem.js` -> acad415ee8819cca06c790afff040e50973768bc1a66d57c2bc8002dae4adf82, igual ao da triagem; `grep -n "module.exports" research/ferramentas/preparar-linhagem.js` -> linha 578, exporta `transcrever`. `grep -c "| *validada *|" research/migracao/propriedade.md` -> 374; o mesmo para preparada -> 261. sha256 de propriedade.md vivo = c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e (linha da tabela Arquivos, gerada pelo plan). O scanner exige `./metadata` e `./historico` (`grep -n "require(" research/ferramentas/preparar-linhagem.js`, linhas 38-39), e por isso os dois entram congelados ao lado dele: o script da entrega carrega o `transcrever` da COPIA CONGELADA em `bundle/arquivos/research/ferramentas/preparar-linhagem.js` e aborta se o sha256 dela nao for acad415e...df82.

M2. O CORPUS NAO ESTA NO BUNDLE. ELE E PINADO POR COMMIT. ESTE E O LIMITE DECLARADO DA MONTAGEM (desenho de T-133 M2, mesmo motivo). As 635 linhas validada+preparada apontam origens que somam ~7,3 MB e destinos que somam 5210875 bytes (soma de `stat -c%s` por linha, script de rascunho da montagem; a soma de origens deixou de fora 1 arquivo cujo nome tem espacos — `fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md`, entidade PSQ-bacias-compostas-induzidas-por-crt — porque o rascunho apagava espacos; `git ls-tree -r --name-only HEAD fontes-legadas/brain/pesquisas/primos_gaps` mostra que o arquivo existe), contra o teto `DEFAULT_MAX_BYTES = 1000000`. Nao cabem; nada foi truncado nem amostrado: o corpus ficou inteiro fora (Exclusoes) e e lido por objeto git no pino:
- commit: 03af18d1529443b5eaaf6c298e8ab193a7c4f71c (`git rev-parse HEAD`, 2026-10-05T02:56Z);
- arvore `research/linhagens` nesse commit: 391d211551fda05f987e5118d7b45f83bae550ca (`git rev-parse HEAD:research/linhagens`) — a MESMA arvore que T-133 pinou em 1c853935, logo os destinos nao mudaram desde aquela medicao;
- arvore `fontes-legadas` nesse commit: c2158edcad2f7cce06d5330ee56886ad888e157d (`git rev-parse HEAD:fontes-legadas`);
- `git status --short research/linhagens research/migracao fontes-legadas research/ferramentas/preparar-linhagem.js lib/legado.js | wc -l` -> 0 na montagem.

LISTA FECHADA do que a etapa 1 pode ler fora do bundle, sempre por objeto git com `execFileSync("git", [...])` (papel §6.5) e nunca pela arvore de trabalho (autocommit muda `main` a cada poucos minutos):
(i) o blob `03af18d1:research/migracao/propriedade.md` — o script confere que o sha256 dele e igual ao da copia congelada em `arquivos/research/migracao/propriedade.md` e aborta se nao for;
(ii) os blobs `03af18d1:<Destino>` das 635 linhas validada+preparada — o script aborta se `git rev-parse 03af18d1:research/linhagens` nao devolver 391d2115...;
(iii) os blobs `03af18d1:<Origem legada>` das mesmas 635 linhas. O caminho vem da coluna `Origem legada`; a tarefa manda resolver por lib/legado.js: o script importa `lib/legado.js` conferido (item vi) e usa `RAIZES` para reconhecer e recortar o prefixo de raiz (`legacy|obsidian|fontes-legadas`), recompondo por `relativoLegado` sobre a raiz do projeto — nunca escreve `fontes-legadas/` a mao — e le o blob no pino; o script aborta se `git rev-parse 03af18d1:fontes-legadas` nao devolver c2158edc...;
(iv) para o passo (4): `git log` (somente leitura: `-S`, `--format`, `--follow` ou `-- <destino>`) sobre os destinos de research/linhagens/ ate o pino, e `git show <rev>:research/ferramentas/preparar-linhagem.js` para versoes antigas do scanner, extraidas para pasta descartavel fora do repositorio;
(vi) `lib/legado.js` do vivo, por `require`, SO depois de o script conferir que o sha256 dele e 718a8bad76137a5358206b6f46381819eb5de6fa1c547b88eac2458074277dbe (`sha256sum lib/legado.js` na montagem) e abortar se nao for; ele nao entra na copia congelada porque o build o recusa como referencia nao resolvida (primeiro build desta montagem, descartado). O uso e `relativoLegado(raiz, ...partes)` para recompor o caminho da origem; o conteudo e sempre lido do blob no pino, nunca da arvore;
(v) a LEITURA HUMANA dos corpos de origem do passo (2) e feita sobre os mesmos blobs de (iii), por `git show 03af18d1:<origem>` com numero de linha (o numero citado e o da linha no blob).
Nada alem disso: nao a arvore de trabalho, nao outro commit para o corpus, nao a rede. Se o objeto do pino nao existir, a tarefa e devolvida — nao se troca o pino depois de ver numero. Por que pinar e nao bloquear por teto (o que OP-729 fez com T-142): o censo e mecanico, por script, e a leitura humana e so dos documentos que o script aponta; a pergunta 10 do revisor-critico pode derrubar esta escolha.

M3. HIPOTESE E CRITERIOS PRE-REGISTRADOS (antes de qualquer medicao; a montagem NAO rodou o scanner sobre o corpus).
- Hipotese (da OP-819, autoria de Guilherme Farias Lima pelo projeto): se o scanner vivo for aplicado ao corpo da origem, entao em ao menos uma linhagem validada cujo cabecalho diz `nada sobre status ou rigor` ele achara declaracao que a leitura confirma como do proprio documento, porque o cabecalho foi gravado por versao anterior do scanner que reconhecia menos formas.
- Ramo (1) do criterio de morte: o script publica, para validada, "linha diferente" e "nada com declaracao achada" e compara com 149/374 e 56/248. Reproduzir = os dois numeros identicos. Qualquer diferenca e publicada com os documentos que a causam; nao se ajusta o script para bater.
- Comparacao: "linha que o scanner escreveria" = a forma da linha 300 do scanner (`> - **o original declara:** ` seguido das declaracoes de `transcrever` no formato `*"d"*` unidas por ` · `), ou a forma negativa do ramo nulo do mesmo trecho; o script extrai a linha gravada do destino por prefixo `> - **o original declara:**` (ou a forma negativa que o scanner escreve) e compara byte a byte. Destino com zero ou mais de uma linha e publicado em contagem propria, nunca forcado.
- Ramo (2), leitura: para CADA documento validada com cabecalho nulo e declaracao achada, ler o blob da origem e classificar cada declaracao achada como DECLARACAO REAL (a linha declara status, estado ou nivel de rigor DO PROPRIO DOCUMENTO; citar numero da linha no blob) ou FALSO POSITIVO (a linha fala de outro objeto, e exemplo, legenda, template, citacao, tabela de outros itens, ou o casamento cortou o sentido; dizer por que). O documento conta como "omissao real" se ao menos uma declaracao achada for real. A hipotese morre se zero documentos forem omissao real.
- Tentar refutar fora do instrumento: o criterio NAO pede aceitar o zero do scanner. A entrega declara que os cabecalhos nulos em que o scanner vivo nada acha nao foram lidos (fora do escopo) e que ali "zero" e zero do scanner, nao ausencia no corpo.
- Preparada (passo 3): so contagem e lista nominal, sem leitura de corpo.

M4. AUTORIDADE SOBRE research/linhagens/. A copia congelada de propriedade.md (cabecalho e tabela) e a fonte para o destinatario da proposta; se ela nao nomear quem tem autoridade, a entrega declara a lacuna em vez de escolher destinatario.

Use somente o bundle, mais a LISTA FECHADA de M2. Nao escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
