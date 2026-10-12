---
id: montagem:T-233:e654d660-1dbb-4167-8e53-567688e820ad
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-11
atualizado_em: 2026-10-11
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-233
papel: agente-cientifico
tarefa_sha256: ed1c9253cf1f2b2f9a9db1fc4e1e1bbe7ade2600eb5185b5a0602da7d8da740f
tarefa_contrato_sha256: 201603f0ab2a0f103e448deb7de7452c9f48ec34e08706e86d55049e62fb811e
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-233

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-11: 'pode seguir com as OPs abertas'. Origens: OP-894, OP-895 (ler inteiras). Entradas: T-229 (outbox, RC-T-229), memoria do projeto sobre omega(P_p) = O(log p) ser falso (OP-105/OP-106, MED-C081). Notas datadas: registro historico nao se reescreve (AGENTS.md 2.4); texto pronto na outbox com lugar exato de aplicacao segundo research/governanca/FONTES-E-ESCRITA.md e research/migracao/propriedade.md; quem aplica e o revisor-integrador. Toda referencia externa com marcador de profundidade (2.11). Modelo: T-227 e T-228. NAO escrever em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T233-s1`, 2026-10-11, etapa 0)

Tarefa de registro, nao experimento: redigir, prontas para aplicar, as notas datadas pedidas por
`OP-894` (preprint 09) e `OP-895` (F-03 e C-081), com trecho verbatim do alvo e da fonte, e dizer
para cada nota o LUGAR EXATO de aplicacao. O executor NAO aplica nada: escreve so na outbox; quem
aplica e o `revisor-integrador`, depois da barra de `AGENTS.md` §2.5. O mesmo ator monta e executa;
nao julga a entrega.

Edicao autorizada: somente `research/tarefas/T-233/outbox/`. Obrigatoria: `resultado.md` (as notas,
o lugar de cada uma, o criterio de morte aplicado, as entradas de `.log.md` prontas onde o alvo tem
historico companheiro, e o comando de regeneracao). Opcionais: `propostas.md` (via
`node research/ferramentas/propor.js`), `codigo/*.js`, `tabelas/*.txt|json`. Os arquivos
`outbox/tabelas/oam-commit-2026-10-11.txt` e `outbox/tabelas/busca-src-brain-registry-etapa0.json`
foram escritos NA ETAPA 0 (estado `montando_contexto`) e entram no bundle como fonte congelada; o
executor nao os reescreve.

### 2. ESTADO DE openai/math NA DATA (medido na etapa 0, unica fase com rede)

`curl https://api.github.com/repos/openai/math/commits/main` em 2026-10-11T21:30Z: HTTP 200,
`main = fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb`, o mesmo commit em que T-225 congelou
`fontes-t225/openai-math/` e que T-228 reconferiu em 2026-10-09 (saida integral em
`tabelas/oam-commit-2026-10-11.txt`). Por isso as copias congeladas (`003a.excerto.txt`,
`003b.excerto.txt`, `lean-docs/003.md`, `formalization-extrato.yaml`, `README-openai-math.md`) valem
como estado de 2026-10-11. Nada alem do JSON do commit foi baixado.

### 3. OS ALVOS E A SUPERFICIE DE ESCRITA DE CADA UM (resolvido na etapa 0)

Norma: `FONTES-E-ESCRITA.md` §2 — legado: "sem reescrita; apenas overlay/relacao"; registro
canonico: escrito pelo `revisor-integrador`. Linha do texto-alvo = linha no arquivo congelado.

- **N1 e N2 — `artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex`, l.146 e l.857**
  (`OP-894`). `artigos/` e nascido neste repositorio: fora do ledger de migracao, superficie e o
  proprio arquivo, sem `.log.md` (mesmo regime de A2/A4 de T-228, cujo `resultado.md` esta no
  bundle como modelo do bloco LaTeX). O executor mede por script as linhas exatas de insercao
  (fim do paragrafo da l.146; fim do ambiente `proposition` que contem a l.857) e a lingua da nota
  (a do artigo). O PDF ao lado do `.tex` nao entra: so muda se recompilado, e isso e do dono.
- **N3 — C-081, `REGISTRY.md` l.130** (`OP-895`). Entidade `C-081`, fase `preparada`
  (`propriedade.md`, linha 138), legado autoritativo em `fontes-legadas/brain/REGISTRY.md`, que nao
  se edita. Superficie de overlay: o dossie `research/evidencias/brain/C-081/evidencia.md` (no
  bundle), com historico `evidencia.log.md` (ultima entrada #7, 2026-08-31). Modelo: a secao 3 de
  `research/tarefas/T-227/outbox/nota-datada.md` (overlay da celula de C-020, aplicado por
  `integrador-T227-s2`).
- **N4 — F-03, `REGISTRY.md` l.30** (`OP-895`). F-03 e secao do REGISTRY, nao claim: nao tem dossie.
  A copia preparada da entidade `SRC-BRAIN-REGISTRY` e `research/linhagens/src/SRC-BRAIN-REGISTRY.md`
  (NAO entra no bundle: incluir as duas pontas da mesma entidade e dual-write, papel §0.1). Estrutura
  medida na montagem (`node` lendo o arquivo, sha256 `69e7ff032ca81158b808b87b61c0b4f8b8c119e979e2a1ef265d5ce2584c98f1`):
  front matter l.1-8; bloco de citacao de cabecalho l.10-34 (aviso de fase `preparada` e
  "Classificacao proposta" de 2026-08-31, ultima linha l.34 comecando por
  `> - **verificação pendente:** documento de referência/compilação`); l.35 vazia; `---` na l.36 abre
  o corpo verbatim; `### F-03` na l.63 e a linha de "Próximos passos" na l.67 (= l.30 da origem + 37);
  a celula de C-081 na l.167 (= l.130 + 37). Historico `SRC-BRAIN-REGISTRY.log.md` (sha256
  `b291fa0be5dbac84023c89ae8d4f2a5359dbbd5f58793259057e305196c07acb`), ultima entrada #2, 2026-08-31,
  arquiteto. Precedente de aplicacao: rota (a) de `RES-T-228` §4.3 (nota no fim do bloco de
  cabecalho da copia preparada + entrada no `.log.md`), adotada por `integrador-T228-s2` (evento de
  conclusao de T-228). Busca no arquivo inteiro na etapa 0 (`tabelas/busca-src-brain-registry-etapa0.json`,
  `busca-literal.js`, motor node v26.7.0, 1 arquivo, termos `Corol`, `003a`, `openai`, `Ankeny`,
  `Nota datada`, `T-229`, `OP-895`, `incondicional`, sem caixa): 2 hits, l.179 (C-112) e l.192
  (C-109), ambos no corpo e alheios ao tema; os hits provam que o instrumento leu o arquivo.
  Nenhum hit nas l.1-36.

### 4. CONTEUDO OBRIGATORIO DE CADA NOTA

Datada (2026-10-11), assinada pela tarefa (`T-233`, origem `OP-894`/`OP-895`, base `RES-T-229` e
`RC-T-229`). Nao escrever "provado", "resolvido" ou "fato" como voz do projeto.

- **N1/N2 (OP-894):** que o projeto registra `omega(P_p) = O(log p)` como falso POR CITACAO, pela
  cadeia `omega(P_p) >= n(p)` (verificada pelo projeto, `MED-C081`) + Graham-Ringrose; e, com a
  mesma forca, a ressalva de `OP-333`/`OP-209`: Graham-Ringrose nunca foi lido na fonte por esta
  cadeia, e a perna esta como contestada, nao como retratacao executada. Em N1: que "close to
  2 log2 p" implica `O(log p)` e cai sob o mesmo registro; o lab cita a cota superior provada
  `sqrt(p/2)(1+o(1))` (Hanson-Petridis 2021, citada pelo lab, nao lida). Em N2: que a nota nao
  retrata a implicacao condicional (premissa falsa nao invalida implicacao), mas registra que a
  premissa e a que o projeto marca como falsa, e que o item (i) incondicional nao e tocado.
- **N3/N4 (OP-895):** condicional a correcao de openai/math 003a (Corolario 1.2, l.285-308 do
  excerto, citado verbatim com `[LIDO — excerto de 003a ...]`), `n(p) <= C(log p)^A` para todo `p`
  impar, logo a rota `omega >= n(p)` nunca refuta `omega = O(polylog p)`; a ressalva de `RC-T-229`
  A2 com a forca dela: sob GRH a mesma conclusao ja valia por Ankeny [nao lido — conhecimento geral
  do revisor], e 003a a torna INCONDICIONAL, nao a cria (o proprio 003a l.282 chama as consequencias
  de "classical"); atribuicao de 003b l.81-84 a Rodosskii / Montgomery-Vaughan; estado de
  verificacao (Corolario fora do Lean, `lean-docs/003.md` l.12; `review: status: unchecked`); que
  "falso por citacao" de `O(log p)` nao muda (RES-T-229 §2.1) e que a nota nao limita `omega` por
  cima (RES-T-229 §2.2).

### 5. HIPOTESE, PREDICAO, CRITERIO (papel §2)

- **Hipotese:** se nenhum dos alvos (preprint 09; celula C-081, F-03 e o dossie C-081) ja carrega
  o aviso ou a anotacao pedidos, entao as notas sao acrescimo e nao duplicata.
- **Predicao:** escrita pelo executor no inicio de `resultado.md`.
- **Criterio de morte (o de `tarefa.md`, sem reescrita):** "a tarefa falha se o preprint 09 ja
  trouxer aviso sobre omega = O(log p) ser falso, ou se F-03/C-081 ja trouxer a anotacao do
  Corolario 1.2, medido por busca com controle positivo". O executor mede sobre as copias
  congeladas com `busca-literal.js` (no bundle) e controle positivo por arquivo, E tenta refutar o
  zero fora do instrumento: le as regioes l.140-150 e l.850-865 do `.tex` e as celulas inteiras
  (aviso em prosa sem as palavras buscadas tambem conta). Nao pre-julgado aqui.
- **Rigor pretendido:** R1. **Estado:** `passou` se o criterio nao disparar; `falhou` se disparar.

### 6. CONTROLES

- Todo trecho citado (alvo e fonte) conferido VERBATIM por script na outbox
  (`String.prototype.includes` por linha, na linha declarada), com controle negativo (trecho
  fabricado da zero) e positivo; comando e saida em `tabelas/`.
- Afirmacao de ausencia so com motor, denominador e controle positivo, sobre os arquivos congelados.

### 7. PROIBICOES

Sem rede. Nao aplicar nenhuma nota. Nao escrever em `fontes-legadas/`, `fontes-t225/`, `artigos/`,
`research/linhagens/`, `research/evidencias/`, REGISTRY, nem em pastas de T-232, T-234..T-238. Nao
criar pasta na raiz. Nao retratar implicacao nenhuma. Nao julgar se 003a esta correto. Nao usar
`grep -i -F` juntos. Autoria de toda hipotese do projeto: Guilherme Farias Lima. Claim token:
`lease/`, unica leitura operacional fora do bundle.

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
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | db74adb4d2c49d1e33b4368289a86be2b00bdd476ccfaee339d46539a2435c63 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 4f75874a7d773190f0d6c3641680e9b3140155e41a6c381f731c975fb3e510bf | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| research.governanca.fontes-escrita.v1 | research/governanca/FONTES-E-ESCRITA.md | 0611ced4f3c51f9dc3aabff7c8eb7eb83a39183f6b6cd0a5dd54329dd2687473 | norma: superficie de escrita por classe (legado: so overlay/relacao) |  |
| OP-894 | research/oportunidades/OP-894-preprint-09-paley-clique-ramsey-l-146-e-l-857-repetem-omega-.md | c7b190b0c6903dd01ba2e5805823fb49c22bcff09fb5bcbe412ce308d68aa4e7 | origem da tarefa (ler inteira) |  |
| OP-895 | research/oportunidades/OP-895-anotar-em-f-03-c-081-que-condicional-a-openai-math-003a-cor-.md | d0f62c0a0ac5e21c47582d215a2f4080bb031c322ca78954cadce2c15f253dd1 | origem da tarefa (ler inteira) |  |
| OP-879 | research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md | aada086370bf27397ea07138b9bdd39fe635cc51a0695bd070ef4c169ecf800a | origem de T-229 |  |
| OP-106 | research/oportunidades/OP-106-omega-p-p-o-log-p-e-falso-por-citacao-graham-ringrose-e-a-me.md | 0947af75399e8b18e5a6f91fa31d3490f24fea35700ed613ca956166a42ae29c | registro de que omega=O(log p) e falso por citacao |  |
| OP-105 | research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md | 025fa27b0dc4bda742b3e44ed4b9337fe0b98fb8d2769988218aa701a2b43dc5 | registro sobre o 1,17 de C-081 |  |
| OP-209 | research/oportunidades/OP-209-med-c081-secao-6-sustenta-o-passo-graham-ringrose-com-a-fras.md | 790733587f81e14ba733a1634960a1683bb13eecdf4a408c5a4c678905bfa622 | ressalva: Graham-Ringrose nao lido |  |
| OP-333 | research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md | 25be12e47dda80427dbc45ed9b299f227381ad5c38c444101b52e6b0ec98df9d | ressalva sobre a nota de alerta ja publicada na celula de C-081 |  |
| MED-C081-omega-exato-ate-1493 | research/evidencias/externas/MED-C081-omega-exato-ate-1493.md | b04d06a4d1b8b9ab55f44f296338c428dd4725345c0ba9670ee40c0591936a26 | medicao omega exato (cadeia omega>=n(p)) |  |
| RES-T-229 | research/tarefas/T-229/outbox/resultado.md | 5e6d30bc9862e7dbb92c716df82c72fc96bba415642b4064210544bb06b6412e | base das notas: classificacao A-01..A-11 e demonstracao de direcao | concluida |
| T-229.propostas | research/tarefas/T-229/outbox/propostas.md | 8f136d2a6e414efa939f6f5a7a661acab576580df50f38eeb32c81e3add4423d | propostas 2 e 3 de T-229, que viraram OP-894 e OP-895 | concluida |
| RC-T-229 | research/revisoes/RC-T-229-t-229-se-sustenta-direcao-n-p-inferior-x-corolario-1-2-super.md | 53339603da060fa302fe616849689f3311fbd97d4cd9ea99e5ffca88e9ad5477 | parecer de merito de T-229 (ressalva Ankeny) |  |
| EVD-A-BRAIN-C-081 | research/evidencias/brain/C-081/evidencia.md | de149197062f0f08abab06a632f4facdcf20053ca067cbfa2b061281e7adc275 | superficie de overlay de N3 (dossie preparado de C-081) |  |
| research.historico.evidencias-brain-c-081-evidencia | research/evidencias/brain/C-081/evidencia.log.md | a7a04b99c23cac98f9a12be100cdfe16b3d3a11257f6a76b2a8e06cd78ee9685 | historico companheiro do dossie (ultima entrada) |  |
| LAB-RAMSEY-PALEY-CLIQUE | research/labs/ramsey-paley-clique/lab.md | b3fc2f9a5a9aec3fb9d2f09b0fd825e5be81201e31ce76263f8fc43c5828a017 | l.29 e l.48: cota provada sqrt(p/2)(1+o(1)), Hanson-Petridis 2021 |  |
| ART-09-PREPRINT | artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex | 6cfc4a11ccebb5f5fcc0f126e6e320198b0769bbf3e00d59dc7976f3eae9e828 | alvo de N1 e N2: l.146 e l.857 (nascido no repositorio) |  |
| EXT-T225-README | fontes-t225/README.md | a36aef0c249761a9cf790f696f06aaeb84293bbd64cfafcf5eca80040dd7d3d8 | proveniencia das copias openai/math e regra do excerto |  |
| EXT-OAM-README | fontes-t225/openai-math/README-openai-math.md | 5e8878ee04866f52ec942852552b9c28db278f65691c7ab49a87c9e93a9199fd | README do release (ressalva de verificacao) |  |
| EXT-OAM-FORMALIZACAO | fontes-t225/openai-math/formalization-extrato.yaml | 43aa0fe2b366ff1242c96a5bf193100540da7dce4ec7dcb08ce9269c7b24ca0c | extrato do catalogo Lean (status: unchecked) |  |
| EXT-OAM-SHA-DOWNLOADS | fontes-t225/openai-math/SHA256SUMS-downloads.txt | 19744e09e72054f1905c9c995ab9ab8ded36815df413f3b61cf52e19c19b8b72 | sha256 congelados por T-225 |  |
| EXT-OAM-LEAN-003 | fontes-t225/openai-math/lean-docs/003.md | 41e52ed718260e6feb1db218f8e97287e703cb63c6f16e6c36f5563e6e2395ce | escopo declarado da formalizacao de 003 (l.12: aplicacoes fora) |  |
| EXT-OAM-003a | fontes-t225/openai-math/excertos/003a.excerto.txt | 86acd6533b5d129e0549cd84ecde65e48f54d044966f6e81b9cd6938f255a6fa | excerto de 003a: Corolario 1.2 (l.285-308) e l.282 |  |
| EXT-OAM-003b | fontes-t225/openai-math/excertos/003b.excerto.txt | a6c32ea22ff0323457dd24e95dcab00e55606156b2d1c0ff22e841f045a88e8e | excerto de 003b: atribuicao a Rodosskii / Montgomery-Vaughan (l.81-84) |  |
| T-227.nota-datada | research/tarefas/T-227/outbox/nota-datada.md | 6c2ad3580b75000318766644930d86dc004ee930899b319ace8e4fa228e4f3b6 | modelo de nota datada e de overlay de celula (secao 3) | concluida |
| T-228.resultado | research/tarefas/T-228/outbox/resultado.md | ac7aedbfbdf040597116ae37c180dd5a32171b5b25674db6c6717e462a21d251 | modelo: bloco LaTeX de nota em artigo e rota (a) para copia preparada | concluida |
| T-233.oam-commit | research/tarefas/T-233/outbox/tabelas/oam-commit-2026-10-11.txt | 6698e4e250a12701dd3853d0fc7df6a5891cde7323e44864bffe7415fe92a539 | etapa 0: main de openai/math em 2026-10-11 | montando_contexto |
| T-233.busca-src-brain-registry | research/tarefas/T-233/outbox/tabelas/busca-src-brain-registry-etapa0.json | fa74d6e3d1b720e5f7af2628030b3a454cf42a7f16ae1a61d289f3331940dea3 | etapa 0: busca em SRC-BRAIN-REGISTRY (copia preparada) | montando_contexto |

## Exclusoes

| caminho | motivo |
|---|---|
| research/linhagens/src/SRC-BRAIN-REGISTRY.md (e .log.md) | copia preparada da entidade SRC-BRAIN-REGISTRY, cuja ponta autoritativa (fontes-legadas/brain/REGISTRY.md) ja esta no bundle; as duas pontas seriam dual-write (papel 0.1). A estrutura (linhas do bloco de cabecalho, sha256) esta medida em instrucoes 3, N4 |
| artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.pdf | binario; so muda se recompilado, o que e do dono; as linhas-alvo sao do .tex |
| fontes-t225/openai-math/excertos/003c.integral-colapsado.txt e integral/ | 003a l.282-308 e 003b l.81-84 bastam ao objeto; o texto integral nao e necessario para citar o Corolario 1.2 |
| fontes-legadas/brain/.research/ (alem de STATE e RETRACTIONS ja listados) e research/tarefas/T-229/bundle/ | caminhos dentro do bundle de outra tarefa; o que importa de T-229 entra por outbox e parecer |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/evidencias/externas/MED-C081-omega-exato-ate-1493.md | C-081 | alvo_entidade | Medição — `ω(P_p)` exato para todo primo `p ≡ 1 (mod 4)`, `p ≤ 1493` |
| research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md | C-081 | titulo | OP-105 — C-081 registra 1,17 como medida de 95 primos mas o valor vem dos 5 primos de C-07 |
| research/oportunidades/OP-203-o-id-r-14-tem-tres-reivindicantes-distintos-e-nenhum-enactad.md | C-081 | titulo | OP-203 — o ID R-14 tem tres reivindicantes distintos e nenhum enactado: P-017 (preprint co |
| research/oportunidades/OP-321-shadow-read-voltou-a-rodar-e-isolou-3-divergencias-reais-ent.md | C-081 | titulo | OP-321 — shadow read voltou a rodar e isolou 3 divergencias reais entre dossie preparado e |
| research/oportunidades/OP-333-a-nota-de-alerta-ja-publicada-na-celula-de-c-081-registry-li.md | C-081 | titulo | OP-333 — a nota de alerta ja publicada na celula de C-081 (REGISTRY linha 130) afirma sem  |
| research/oportunidades/OP-334-o-texto-que-substitui-a-celula-de-c-081-declara-amostra-de-1.md | C-081 | titulo | OP-334 — o texto que substitui a celula de C-081 declara amostra de 116 primos e reporta d |
| research/oportunidades/OP-535-o-ramo-a-do-criterio-de-morte-de-t-134-nunca-teve-poder-disc.md | C-081 | titulo | OP-535 — o ramo (a) do criterio de morte de T-134 nunca teve poder discriminante: plan_fou |
| research/oportunidades/OP-834-fronteira-igualdade-x-limiar-de-t-139-e-tipografica-vs-aprox.md | C-081 | titulo | OP-834 — fronteira igualdade x limiar de T-139 e tipografica (= vs aproximadamente; C-013  |
| research/oportunidades/OP-845-indicespropriedade-de-t-155-outbox-indexar-corpus-js-e-medir.md | SRC-BRAIN-REGISTRY | titulo | OP-845 — indicesPropriedade de T-155 (outbox indexar-corpus.js e medir-dedup-t155.js) guar |
| research/oportunidades/OP-879-corolario-1-2-de-openai-math-003-n-p-c-log-p-a-contra-o-que-.md | C-081 | titulo | OP-879 — Corolario 1.2 de openai/math 003 (n(p) <= C (log p)^A) contra o que o projeto tem |
| research/oportunidades/OP-895-anotar-em-f-03-c-081-que-condicional-a-openai-math-003a-cor-.md | C-081 | titulo | OP-895 — anotar em F-03/C-081 que, condicional a openai/math 003a Cor. 1.2, n(p) <= C (log |
| research/revisoes/RC-T-052-o-texto-proposto-para-a-celula-de-c-081-declara-a-amostra-de.md | C-081 | titulo | RC-T-052 — o texto proposto para a celula de C-081 declara a amostra de 116 primos e repor |
| research/revisoes/RC-T-134-os-dois-unicos-resultados-empiricos-da-entrega-nao-tem-caso-.md | C-081 | titulo | RC-T-134 — os dois unicos resultados empiricos da entrega nao tem caso.json em lugar nenhu |
| research/revisoes/RC-T-155-r2-indicespropriedade-guarda-um-registro-por-origem-legada-e-89.md | SRC-BRAIN-REGISTRY | titulo | RC-T-155-r2 — indicesPropriedade guarda um registro por origem_legada e 89 entidades divid |
