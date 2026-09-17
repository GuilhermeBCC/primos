---
id: montagem:T-172:1f1479a3-f357-4ee7-8818-09dc8b518eee
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-17
atualizado_em: 2026-09-17
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-172
papel: agente-cientifico
tarefa_sha256: 3346e5ca10d79b86e0ddf83355b6168bd9988f9b63e4271afbbd66e86804112f
tarefa_contrato_sha256: 88498256268dacf12b70f6addfce6b16ea6761cd575d19f2bb37a50919a0624b
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-172

## Instrucoes

Proposta pelo executor de T-170, confirmada por agente-1. Motivo declarado: e o pre-requisito declarado de qualquer gancho automatico (`DEC-006` secao 6e e dossie de T-167 secao 8.1) e do passo 1 da migracao do passivo (RES-T-170 secao 8). T-170 entregou o estado e o comando; sem este conserto, quem move continua sendo pessoa. O caminho D fica FORA: ele produzia vinculo falso e foi retirado na rodada 2 de T-167. CRITERIO DE MORTE: falha se o alcance medido depois do conserto for menor que 29 de 29 nos pares hoje conhecidos, ou se a regex nova casar tarefa inexistente em qualquer documento do acervo. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Escopo — o alvo do conserto, resolvido pela montagem

O `RE_B2` (`/(?:[Ee]ncaminhad[ao]s? para|[Tt]arefas? derivadas?:?)\s*[*_\`\s]{0,6}(T-\d{3,})/g`) ja
existe, medido, em `research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js` (congelado no bundle,
imutavel — T-167 esta `concluida`). Esse arquivo e evidencia de tarefa encerrada, **nao** o
instrumento que roda em producao. O instrumento que roda em producao — o "gerador de OP-651" citado
pelo proprio `medir-orfas.js` — e `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`,
funcao `vinculosPorCarimbo` (linhas 95-100), com a regex SEM tolerancia a grifo:
`/[Ee]ncaminhada para\s*\`?(T-\d{3,})\`?/g` no corpo, e uma segunda variante SEM `[Ee]`
(so minusculo) para o `.log.md` companheiro (linha 98). **O alvo do conserto e este arquivo.**
`medir-orfas.js`/`medir-orfas-v2.js`/`auditar-caminhos-vinculo.js` entram no bundle como
REFERENCIA (o regex ja medido, o caminho A/B originais, e o caminho D retirado — para nao
reintroduzi-lo por engano), nao como alvo de edicao.

`research/ferramentas/planejar.js` e o ESCRITOR do carimbo. Nao entra no bundle (arrasta 7
dependencias estaticas locais so por uma linha; ver `## Exclusoes` do manifesto de montagem) —
a linha exata, ja transcrita por mim na montagem, direto do arquivo em disco em
2026-09-17T19:2xZ (`sha256` do arquivo vivo hoje: `52fcc87b30e17699ce557a66f89fcb223e09626b2d1f3170f7bb9b0d64e0d4f2`,
nao congelado no bundle): `` const decisao = `\n**Aceita pelo planejador em ${dataLocal()} por \`${ator}\`.** Encaminhada para \`${tarefaId}\`.\n`; ``.
Confirma que a convencao escrita pela ferramenta **nao usa grifo** no `T-NNN` — o grifo aparece
so em edicao manual de OP (como `OP-003` e `OP-105`, ambas no bundle como controle positivo).

### Divergencia de denominador, registrada e NAO resolvida por esta montagem

`RES-T-170` secao 2 (linha 291, no bundle) mede, em 2026-09-07: `em_tarefa` tinha **29**
oportunidades no acervo, das quais 20 eram alcancadas por A ou B (sem grifo) e 29 por A+B+B2. O
criterio de morte de `tarefa.md` congela esse numero ("29 de 29 nos pares hoje conhecidos").
**Medido por mim, agora, em 2026-09-17T19:2xZ, rodando os dois instrumentos congelados contra o
acervo vivo** (leitura, sem escrita — mesma classe de comando que `RES-T-170` §1 e `RES-T-183`
rodam contra a arvore viva antes/depois de editar; nao e "pesquisar contexto novo", e medir o
objeto de uma tarefa de medicao):

```
$ node research/evidencias/oportunidade-em-tarefa-sem-desfecho.js
  em_tarefa: 4 (antes do conserto, alcance_A_ou_B ja e 4 de 4 hoje)
$ node research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js
  em_tarefa.total: 4, orfas_depois: 1 (OP-681 -> T-176:falhou), vivas_depois: 3
```

O acervo mudou: `OP-651` (a propria oportunidade que motivou T-167/T-170) e `OP-105` (o controle
positivo do grifo, citado por `medir-orfas-v2.js`) **saíram de `em_tarefa`/`encerrada` e foram
para `sem_desfecho`** entre 2026-09-07 e hoje — o mecanismo que `T-170` instalou moveu boa parte
do passivo que `T-167`/`T-170` mediam. Isso significa que o "29" escrito no criterio de morte
**nao e mais o tamanho da populacao `em_tarefa` de hoje** (que e 4), e a comparacao literal
"29 de 29" pode nao ter mais referente. **Nao decido essa leitura na montagem** (§0.6 do papel
proibe formular conclusao ou escolher hipotese aqui). O que fica registrado, para a etapa 1
decidir com o bundle: (a) se o criterio deve ser lido como "todos os pares hoje conhecidos,
qualquer que seja o numero" — nesse caso `4 de 4` ja passava mesmo sem o conserto, na populacao
filtrada por estado, e a medicao relevante muda de alvo: testar o grifo tem de olhar TODO o
acervo de oportunidades (qualquer estado), nao so `em_tarefa`/`encerrada`, porque e la que
`OP-003` e `OP-105` (os dois casos que o grifo afeta de verdade) estao hoje; ou (b) o numero
"29" e literal e a tarefa mede contra a fotografia de `RES-T-170`, que ja nao e reproduzivel
sobre o acervo vivo. `OP-003` e `OP-105` continuam sendo os dois controles positivos conhecidos
onde o carimbo tem grifo (`**`/negrito) ou a redacao "Tarefa derivada:" — ambos no bundle,
corpo e `.log.md`, para que a etapa 1 confira a regex nova contra eles sem reabrir o
repositorio.

### Entradas

`tarefa.md`, `papel.md` (agente-cientifico), este `contexto.md`/`prova-contexto.md`, e em
`arquivos/`: o alvo de edicao (`oportunidade-em-tarefa-sem-desfecho.js`), o escritor do carimbo
(`planejar.js`), os tres instrumentos de T-167 (`medir-orfas.js`, `medir-orfas-v2.js`,
`auditar-caminhos-vinculo.js`), o roteiro de migracao (`RES-T-170` — resultado.md), e os quatro
documentos de controle (`OP-651`, `OP-105`, `OP-003`, com seus `.log.md`).

### Saidas e permissoes

Escrever so em `research/tarefas/T-172/outbox/`: `resultado.md` (obrigatorio) e,
opcionalmente, `codigo/*.js` e `tabelas/*.json|.txt|.csv|.tsv` pelos padroes ja declarados no
front matter (`outbox_opcional`). Nao editar `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js`
diretamente pela etapa 1 deste papel — este papel **mede e propoe**; ele nao e o
`revisor-integrador` nem tem autorizacao de escrita fora da propria `outbox/` (papel §10:
"escrever fora da outbox/" e um dos "Nunca"). Se a medicao mostrar que o conserto deveria ser
instalado no arquivo de producao, a entrega registra o diff proposto (`outbox/codigo/*.js` ou
prosa em `resultado.md`) e propoe a tarefa/oportunidade de instalacao por `outbox/propostas.md`
(papel §9.5) — nao edita `research/evidencias/` a partir da propria outbox.

### Criterios de aceitacao

A entrega declara: (1) qual leitura do denominador adotou, (a) ou (b) acima, com a medicao que
sustenta a escolha; (2) o alcance medido pela regex nova (RE_B2 ou equivalente) contra a
populacao escolhida, com contagem exata e formula regeneravel; (3) confirmacao de que a regex
nova NAO casa `T-NNN` inexistente em nenhum documento tocado (rodar contra `OP-651`, `OP-105`,
`OP-003` no minimo, e contra a saida de `oportunidade-em-tarefa-sem-desfecho.js --verboso` para
os que estiverem no bundle); (4) o que ficou fora do escopo (nao editar arquivo de producao
diretamente, nao mexer em norma, nao mexer em `legacy/`/`fontes-legadas/`).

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
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 5d9c215a03ffd5fb18944d9743c24905dcd76799ada11ccef698906bd5cf9da1 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| research.evidencias.oportunidade-em-tarefa-sem-desfecho | research/evidencias/oportunidade-em-tarefa-sem-desfecho.js | b342cdbb935772f0913dcee7bce2fd891695e153e5b548374843ddaa0c3e3aef | alvo do conserto: o gerador de producao com a regex antiga (sem grifo) |  |
| research.tarefas.T-167.medir-orfas | research/tarefas/T-167/outbox/codigo/medir-orfas.js | d1952bd5a7661c6d77bc6d11cf4ce8ebc03ab24bba9b912c4ec58ad7a96ffed5 | referencia: caminhos A e B originais, medidor independente (T-167 concluida, imutavel) |  |
| research.tarefas.T-167.medir-orfas-v2 | research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js | e01bfec244e528d7cbeb5da618b0470c17d5179d92c032d0af015e5e8f94cea0 | referencia: RE_B2 ja medido e o alcance 29/29 de 2026-09-07 (T-167 concluida, imutavel) |  |
| research.tarefas.T-167.auditar-caminhos-vinculo | research/tarefas/T-167/outbox/codigo/auditar-caminhos-vinculo.js | 25bf4f17391dc7e1c9a6db4e9f07b63ca389452991536de111ddfe9e113dc3cb | referencia: caminho D, retirado por RC-T-167 — para nao reintroduzir por engano (T-167 concluida, imutavel) |  |
| research.tarefas.T-170.resultado | research/tarefas/T-170/outbox/resultado.md | 69f102c0d535a694770839b7fc87cdeceea7078098cdfe4aec376462a05bb864 | roteiro de migracao (secao 8, os 4 passos) e a origem da proposta desta tarefa (T-170 concluida, imutavel) |  |
| OP-651 | research/oportunidades/OP-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a-.md | 7794c8530300fab6d69d1b050925aea5e67d7e9ce3749aa98ecc19d1e094c059 | oportunidade de origem da linhagem T-167/T-170/T-172; hoje sem_desfecho |  |
| research.historico.oportunidades-op-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a- | research/oportunidades/OP-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a-.log.md | 822ed7159086aec9cdfeb958368625a34c431126cba7361784b90860bd6e1853 | historico companheiro de OP-651 |  |
| OP-105 | research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md | 025fa27b0dc4bda742b3e44ed4b9337fe0b98fb8d2769988218aa701a2b43dc5 | controle positivo: carimbo em NEGRITO, redacao "Tarefa derivada:" |  |
| research.historico.oportunidades-op-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem | research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.log.md | 102750eb19faa157fa940732877acbb5b2e710010d6bda9709a86e0cba51dfc8 | historico companheiro de OP-105 |  |
| OP-003 | research/oportunidades/OP-003-duas-causas-distintas-para-o-mesmo-sobreajuste-de-w3.md | 6076b502202bfa21be6bebb168fbe9a602204f80663e0030ac3fd8b6f8a0b0a3 | controle positivo: carimbo em NEGRITO com crase, "Encaminhada para **`T-012`**" |  |
| research.historico.oportunidades-op-003-duas-causas-distintas-para-o-mesmo-sobreajuste-de-w3 | research/oportunidades/OP-003-duas-causas-distintas-para-o-mesmo-sobreajuste-de-w3.log.md | 66ca9b7c3ce48387dd8d003f8e22d6753ff71ae25749f807551ff85031b6bf32 | historico companheiro de OP-003 |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/testes/operacao.test.js | 398994 bytes — grande demais frente ao orcamento (468130 bytes de folga apos o nucleo) para o ganho: o criterio de morte desta tarefa exige alcance medido e ausencia de match falso, nao um caso novo em `node --test`; se a etapa 1 decidir que o conserto precisa de teste automatizado, isso e achado para propor (outbox/propostas.md), nao motivo para reabrir a montagem |
| research/oportunidades/** (exceto OP-651, OP-105, OP-003, congeladas acima) | classe inteira: e o corpus AO VIVO que o proprio criterio de morte manda medir ("nao casar tarefa inexistente em qualquer documento do acervo"). Congelar copia de ~747 documentos estouraria o orcamento e, pior, desincronizaria a medicao do estado real — a etapa 1 mede contra o acervo vivo rodando os instrumentos congelados em `arquivos/`, do mesmo jeito que RES-T-170 §1 e RES-T-183 rodam `npm test`/`validar.js` contra a arvore viva sem congelar `research/` inteiro no bundle |
| research/testes/painel.test.js | nao tocado por este conserto (so o regex de vinculo OP-tarefa; painel nao le esse carimbo) |
| research/ferramentas/planejar.js | e o escritor do carimbo, mas arrasta 7 dependencias estaticas locais (tarefas.js, metadata.js, evidencia.js, historico.js, papeis.js, retrospectiva.js, revisao-critica.js) so para confirmar uma linha; a linha exata ja esta transcrita em `contexto.md` ("Encaminhada para `T-NNN`.", sem grifo, `dataLocal()` + `${ator}` antes) e nao e alvo de edicao |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
