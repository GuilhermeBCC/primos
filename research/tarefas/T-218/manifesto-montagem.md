---
id: montagem:T-218:cd9cdd51-fb8c-4071-bc23-b39778de5fa8
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-04
atualizado_em: 2026-10-04
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-218
papel: agente-cientifico
tarefa_sha256: b342f003150ccd4195ccd27ef74b9f896d9e4103a2efb419a1eb5764874bf7da
tarefa_contrato_sha256: 6a81e78b1aee68274f7acc042509d6a8d8e5a8770db4a40384ee753379b3b84b
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-218

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| OP-819 | research/oportunidades/OP-819-a-linha-o-original-declara-de-149-das-374-linhagens-validada.md | 1efc9ad986be1ea36dec3fb19274c9a1c182f5d55b2e5e934c5c2c3b83eaaf02 | linha manual: origem da tarefa, numeros 149/374 e 56/248 a reproduzir |  |
| research.ferramentas.preparar-linhagem | research/ferramentas/preparar-linhagem.js | acad415ee8819cca06c790afff040e50973768bc1a66d57c2bc8002dae4adf82 | linha manual: scanner vivo cujo transcrever a entrega roda (copia congelada) |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | linha manual: dependencia estatica do scanner (require ./metadata) |  |
| research.ferramentas.historico | research/ferramentas/historico.js | c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742 | linha manual: dependencia estatica do scanner (require ./historico) |  |
| T-133.censo | research/tarefas/T-133/outbox/codigo/censo.js | 274d667f14814fddfb793d147eb4e20a59f090615abd7b3e3f60a50adaacd947 | linha manual: script que produziu a secao [10] (T-133 concluida, imutavel) |  |
| T-133.censo-saida | research/tarefas/T-133/outbox/tabelas/censo-saida.txt | cc50318bf983df87a6acb0837cc88d5a0e057458672b023d2c44b720e742c94c | linha manual: saida com a secao [10], numeros a reproduzir (T-133 concluida, imutavel) |  |
| T-133.resultado | research/tarefas/T-133/outbox/resultado.md | 7733e91afa23ce46bb5e33b98a965756ca64d2f8d9e705cd7c9a3dcd50f2beae | linha manual: limites declarados da medicao de T-133 (T-133 concluida, imutavel) |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/linhagens/ | CORPUS DA MEDICAO, fora por volume (Instrucoes M2): os destinos das 635 linhas validada+preparada somam 5210875 bytes contra o teto de 1000000. Nao truncado nem amostrado: lido inteiro na etapa 1 por objeto git no pino 03af18d1, arvore 391d2115 (lista fechada M2 ii) |
| fontes-legadas/ | CORPUS DA MEDICAO, fora por volume (Instrucoes M2): as origens das mesmas 635 linhas somam mais de 7 MB. Nao truncado nem amostrado: lido inteiro na etapa 1 por objeto git no pino 03af18d1, arvore c2158edc (lista fechada M2 iii e v) |
| lib/legado.js | nao resolve pelo manifesto de propriedade (build de 2026-10-05: `entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/`); entra pela lista fechada M2 (vi), do vivo com sha256 conferido 718a8bad... |
| research/tarefas/T-142/ | a tarefa manda nao reabrir T-142; decisao propria em OP-820 |
| research/oportunidades/OP-820-* | trata de T-142, outro objeto (Decisao da OP-819, pergunta 4) |
| research/tarefas/T-133/outbox/tabelas/censo-374.csv | tabela por documento de T-133; a entrega regenera a sua propria, e comparar com a de T-133 alem da secao [10] nao e pedido |
| research/tarefas/T-133/outbox/tabelas/amostra-25.csv | amostra de T-133; a tarefa proibe tratar por amostra |
| research/tarefas/T-133/outbox/tabelas/adendo-pre-registro.txt | pre-registro de T-133, sobre outra pergunta (classificacao proposta); a secao [10] se declara nao pre-registrada |
| research/tarefas/T-133/outbox/propostas.md | proposta 4 dela ja esta transcrita na OP-819, que esta em Arquivos |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-819-a-linha-o-original-declara-de-149-das-374-linhagens-validada.md | OP-819 | titulo | OP-819 — a linha 'o original declara:' de 149 das 374 linhagens validada difere do que o s |
