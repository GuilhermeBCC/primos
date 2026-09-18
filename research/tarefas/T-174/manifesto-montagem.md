---
id: montagem:T-174:7fd71878-a91b-48bd-bbc0-41a7f0743c6f
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-17
atualizado_em: 2026-09-17
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-174
papel: agente-cientifico
tarefa_sha256: bdf94db42abef219aae17ce8ec2446adec64b3ee69aca1d8fe71daaedad248fa
tarefa_contrato_sha256: 8457c3b062e428f4809caa93776063091e057fb0a590be6a257123a6f6cc5844
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-174

## Instrucoes

### Fonte e limite

Esta tarefa implementa o item 1 de `research/governanca/DEC-008-piloto-de-frente-cientifica.md`. Leia a decisão inteira antes de tocar em arquivo: os itens 1, 2, 3, 7 e 8 são restrições de contrato, não contexto. A proposta que a decisão executa é `research/avaliacoes/fluxo-ciencia-2026-09-07/proposta-final.md`, §6 e §7, e o parecer `revisao-adversarial-proposta-final.md` na mesma pasta, achados B2 e M1, explica por que o modo vinculado `--tarefa` não basta.

Esta tarefa é a **preparação** do piloto. Ela tem cota própria de 12 rondas de ator responsável (DEC-008, item 4) e recebe atendimento dirigido por subatores vinculados (DEC-008, item 8; `DESPERTAR.md` §5.6). Não é a frente científica: não admite frente, não cria `piloto-frente-admitida.md`, não escolhe caso.

### E1. O arquivo da frente

`research/governanca/piloto-frente-admitida.md` é escrito só pelo dono. Defina e documente no código o formato mínimo que o seletor lê: front matter com `tarefa: T-NNN` e `lab: LAB-...`, mais campos livres que o seletor ignora. Ausência do arquivo, arquivo ilegível ou `tarefa` inexistente na raiz significam **sem frente**, com aviso em `console.error` no caso ilegível, e o seletor segue exatamente como hoje. Nunca crie esse arquivo nesta tarefa; os testes usam fixture.

### E2. Seleção: frente primeiro se elegível

Antes da verificação de zeladoria em `selecionar`, e só quando houver frente:

- **tarefa não terminal:** servir a próxima etapa elegível da tarefa da frente ao ator, qualquer que seja o estado, com as guardas de separação, lease, congelamento e montagem que valem hoje. Para os estados do array `PRIORIDADE`, reaproveite a filtragem que o modo `tarefaAlvo` já faz. Para `bloqueada`, reaproveite `bloqueadasElegiveis` e `servirBloqueada`, tanto com causa caída quanto com causa viva, com a guarda que recusa o ator que produziu o bloqueio;
- **tarefa terminal:** servir o lab da frente ao `diretor`, na forma da ordem "lab aberto sem tarefa viva" que já existe, mesmo que o lab tenha outras tarefas vivas, com `porque` dizendo que é a decisão de continuidade do piloto. Enquanto o arquivo existir e a tarefa estiver terminal, essa ordem é a etapa elegível da frente;
- **sem etapa elegível para este ator:** registrar recusa com motivo pelo mesmo mecanismo de `registrarRecusa` no diretório da tarefa da frente, e seguir para a escada atual sem nenhuma alteração nela;
- **ordem servida à frente:** anexar uma linha a `<diretório da tarefa da frente>/piloto.jsonl` com `ator`, `estado`, `papel` e hora, para que a contagem de rondas do DEC-008 item 3 tenha fonte exata.

Nada de estado global: nenhum contador de vez, nenhuma alternância, nenhum arquivo fora do diretório da tarefa da frente. O modo `--tarefa` de subator não muda. A linha 0 da zeladoria e o array `PRIORIDADE` não mudam; a tabela de `FLUXO.md` é do dono e ele a atualiza depois da integração.

### E3. Testes, com fixture e sem tocar na fila viva

Cada critério abaixo vira um teste em `research/testes/`, e a entrega mostra a saída do teste **com** e **sem** o conserto, com comando e hora:

1. frente em `criada` e tarefa de manutenção em `em_conformidade`: a frente é servida;
2. frente em `em_revisao`: o crítico distinto do executor recebe; o executor é recusado com motivo registrado;
3. frente sob lease viva: não é duplicada;
4. frente sem etapa elegível para o ator: recusa registrada em `tentativas.jsonl` e a fila ordinária é servida como hoje;
5. frente em `bloqueada` com causa viva: servida ao `diretor`, exceto ao ator que produziu o bloqueio;
6. frente terminal: o lab é servido ao `diretor`;
7. arquivo ausente: a saída de `selecionar` é idêntica à do código anterior nas mesmas fixtures, comparada por igualdade estrutural;
8. modo `--tarefa` de subator: saída idêntica à anterior.

### E4. O que não fazer

Não edite nada em `research/governanca/`. Não crie `piloto-frente-admitida.md`. Não reescope T-149 nem qualquer tarefa. Não implemente cotas, relógio, alternância ou relatório final: a cota é conferida pelo relatório, não pelo seletor. Não mude `AGENTS.md` nem o preflight. Se descobrir que o mínimo exige reforma ampla, entregue o diagnóstico com medição e pare: esse é o desfecho "não viabilizado" que a decisão previu.

### E5. Entrega

Diff completo, lista das funções tocadas com linha no commit-base, saída de `npm test` antes e depois, saída dos oito testes dos dois lados, e uma nota dizendo o que **não** foi coberto. A integração segue o rito normal e o item 6 de DEC-008: com o portão de rodada vermelho por causa alheia, a entrega fica como rascunho revisado, sem integrar, e a rodada registra o impedimento.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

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
| DEC-008 | research/governanca/DEC-008-piloto-de-frente-cientifica.md | 46071a93dc44e8975f2b1b0fe76cd80a57107900332f0ab911b92c68fc6e98c5 | decisao que esta tarefa implementa (item 1 da secao 2); tarefa.md cita por caminho, adicionada a mao porque o plano automatico so segue wikilink em par de colchetes duplos, nao prosa |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | d8f9ba950a9ea3b9015140de32eca9bf3863bde0b61170349e533bc752434c6a | norma citada por DEC-008 §3 (paragrafo da precedencia da frente); adicionada a mao pelo mesmo motivo acima |  |
| research.avaliacoes.fluxo-ciencia-2026-09-07.proposta-final | research/avaliacoes/fluxo-ciencia-2026-09-07/proposta-final.md | b1f39b7356e5b101a50f1632c1e2c8b08eb744527d5d5224dfba206170077091 | proposta que a decisao executa, secoes 6 e 7 (tarefa.md, Fonte e limite); adicionada a mao |  |
| research.avaliacoes.fluxo-ciencia-2026-09-07.revisao-adversarial-proposta-final | research/avaliacoes/fluxo-ciencia-2026-09-07/revisao-adversarial-proposta-final.md | 522580ba6e3fefe262c8be947edb593b6b841a914c3c30a8887c82e341567c8d | achados B2 e M1, que a tarefa.md cita como razao para o modo --tarefa nao bastar; adicionada a mao |  |
| research.avaliacoes.fluxo-ciencia-2026-09-07.revisao-adversarial-proposta | research/avaliacoes/fluxo-ciencia-2026-09-07/revisao-adversarial-proposta.md | e3662b4289a4ab548c36dc258797097e8c96600c269caca960ffdc30ba65713d | primeiro parecer adversarial, citado por DEC-008 como origem da decisao junto ao final; adicionada a mao para o contexto da linhagem ficar completo | |
| research.ferramentas.despertar | research/ferramentas/despertar.js | a784c05c1d09594ddbe66be0540caa1e83dafc508a8c2bfb925671bfca1c90cf | objeto desta tarefa: o arquivo que E1/E2 modificam; adicionada a mao porque nao e ferramenta do papel agente-cientifico (busca-literal/extrair-declaracao), e nada no plano automatico o alcancaria |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/tarefas.js | dependencia estatica de despertar.js (`require("./tarefas")`), congelada FORA do bundle: e biblioteca vizinha ja lida na etapa 0 (define TERMINAL, listTasks, transitionTask etc.), nao e o objeto do diff, e trazer o fecho transitivo inteiro (com o dele proprio) estouraria o proposito do bundle sem mudar o que a entrega mede |
| research/ferramentas/revisao-critica.js | idem: `require("./revisao-critica")`, usado por despertar.js para `bloqueios`/`pareceresEm`, ja reaproveitados sem alteracao por `servirEtapaDaFrente` |
| research/ferramentas/metadata.js | idem: `require("./metadata")`, fornece `parseMarkdownFile` usada por `frenteAdmitida` sem alteracao |
| research/ferramentas/planejar.js | idem: `require("./planejar")`, chamado por `selecionar` para a faixa de planejamento, nao tocado nesta entrega |
| research/ferramentas/labs.js | idem: `require("./labs")`, fornece `ler`/`semTarefaViva` usados por `servirEtapaDaFrente` (ramo terminal) sem alteracao |
| research/ferramentas/zeladoria.js | idem: `require("./zeladoria")`, faixa 0 da escada, nao tocada |
| research/ferramentas/papeis.js | idem: `require("./papeis")`, fornece `resolverPapel`, nao tocado |
| research/ferramentas/lease.js | idem: `require("./lease")`, leases de rodada/veredito, nao tocado |
| research/ferramentas/propor.js | idem: `require("./propor")`, reavaliacao condicional, nao tocado |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
