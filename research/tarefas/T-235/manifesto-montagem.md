---
id: montagem:T-235:8a6462a3-8ca8-44d9-add2-968fbb70455d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-11
atualizado_em: 2026-10-11
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-235
papel: agente-cientifico
tarefa_sha256: a1497bf879691e1751187d4928e05dbf5cd4791462812fe1835046f4dfbef0ee
tarefa_contrato_sha256: 64bfdcd145a52839bb06260770ac86c7441aa871822f2c95d9745ab56b2a8b74
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-235

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-11: 'pode seguir com as OPs abertas'. Origem: OP-893 (ler inteira; diagnostico completo em RC-T-229 achado A1, scripts em research/tarefas/T-229/outbox/codigo/ e no parecer). fontes-legadas/ e copia byte a byte e nao se edita: o sucessor vai na outbox e o integrador o coloca onde FONTES-E-ESCRITA.md manda (precedente: sucessor declarado em research/evidencias/ com comentario 'sucessor de...'). Ground truth antes de medir. g++ existe no ambiente; python nao.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T235-s1`, 2026-10-11, etapa 0)

Tarefa de conserto de codigo com medicao, nao de afirmacao de novidade (portao de precedencia nao
se aplica: nada aqui reivindica resultado matematico; Cornacchia e algoritmo publicado). O mesmo ator
monta e executa; nao julga a entrega. Edicao autorizada: somente `research/tarefas/T-235/outbox/`.
Obrigatoria: `resultado.md`. Opcionais: `codigo/*.cpp`, `codigo/*.js`, `codigo/*.sh`,
`tabelas/*.txt|*.csv|*.json`, `propostas.md` (via `node research/ferramentas/propor.js`).
`fontes-legadas/` e copia byte a byte e NAO se edita.

### 2. OBJETO

A funcao `cornacchia` (l.16-66) de `m2_ec_fast.cpp` (copia congelada, sha256 `4a367ad3ab25...`)
e o fallback `eisenstein_bf` (l.68-78). Diagnostico de partida: `OP-893` e `RC-T-229` achado A1
(congelados): 33553 de 39231 primos `p = 1 mod 3`, `7 <= p <= 10^6`, caem no fallback; causas
(1) l.22 usa nao-residuo QUADRATICO como se fosse CUBICO (13042), (2) o laco l.39-64 nunca testa
`u = 2b` (20511). Os scripts de T-229 (`a09-gera-cornacchia-verbatim.js`,
`a09-cornacchia-verbatim.cpp`, T-229 concluida, imutaveis) sao o modelo de extracao verbatim.

### 3. O QUE O EXECUTOR FAZ

1. Escreve hipotese, predicao, criterio de sucesso e de morte (papel §2) ANTES de compilar.
2. Gera, por script (nao por copia a mao), um programa de medicao que contem: as l.1-78 da copia
   congelada de `m2_ec_fast.cpp` VERBATIM (`cornacchia` original e `eisenstein_bf`), o sucessor
   corrigido, e um `main` de contagem. O sucessor e funcao NOVA (outro nome) — a original fica
   intacta para dar a contagem "antes" no mesmo binario.
3. Ground truth no output, antes de qualquer contagem: `pi(10^6) = 78498`, contagem de
   `p = 1 mod 3` reproduzindo 39231 e a contagem "antes" reproduzindo 33553/13042/20511 de OP-893.
   Falhou, nada do programa vale.
4. Mede sobre `p = 1 mod 3`, `7 <= p <= 10^6` (mesmo dominio de OP-893): quantos primos o sucessor
   devolve `false` (= cairia no fallback) e quantos divergem de `eisenstein_bf` (representacao
   `p = s^2 + st + t^2`, comparada como par normalizado; declarar a normalizacao). Tambem conta
   divergencias da `cornacchia` ORIGINAL quando ela devolve `true`.
5. Tenta refutar: controle independente (Cornacchia padrao escrito de outro jeito, ou faixa maior
   que 10^6) e checagem `s^2+st+t^2 = p` de toda saida `true`.
6. Tempo: so informativo (papel §0.4/§5), com estado da maquina. O criterio de OP-893 sobre tempo de
   parede de `m2_ec_fast` ate 10^8 NAO e criterio desta tarefa (o da tarefa e o pre-registrado no
   front matter); se medido, vai como numero informativo.
7. Entrega no `resultado.md` a instrucao de onde o integrador coloca o sucessor: arquivo em
   `research/evidencias/` com cabecalho `research-meta` e comentario "Sucessor de ..." (precedente
   congelado: `research/evidencias/detector-tautologia-v2.js`, l.11-12), conforme
   `FONTES-E-ESCRITA.md`. O executor nao escreve em `research/evidencias/`.

### 4. CRITERIO DE MORTE (pre-registrado no front matter da tarefa, transcrito)

Falha se o sucessor corrigido ainda cair no fallback em mais de 1 por cento dos primos
`p = 1 mod 3` ate 10^6, ou se divergir de `eisenstein_bf` em qualquer primo (fonte: saida do script
de medicao da outbox). Uma tentativa; se falhar, registra e propoe, nao itera sobre o criterio.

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
| SRC-M2-EC-FAST | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | objeto: funcao cornacchia (l.16-66) e eisenstein_bf (l.68-78) a extrair verbatim (fonte legada nao declarada no ledger; raiz legada autoritativa) |  |
| OP-893 | research/oportunidades/OP-893-m2-ec-fast-cpp-cornacchia-devolve-false-em-33553-de-39231-pr.md | d769e81b5c928dd2cfd2184c36369773ebbb88c8f77da355d7bebb16a8a2cf53 | origem da tarefa: diagnostico, contagens de partida e criterio de OP-893 |  |
| RC-T-229 | research/revisoes/RC-T-229-t-229-se-sustenta-direcao-n-p-inferior-x-corolario-1-2-super.md | 53339603da060fa302fe616849689f3311fbd97d4cd9ea99e5ffca88e9ad5477 | achado A1: diagnostico das duas causas e diag.cpp transcrito |  |
| OP-329 | research/oportunidades/OP-329-m2-ec-fast-cpp-159-declara-corn-ok-e-corn-fail-e-nunca-os-in.md | 4b5b44665a3a42dff2bf25ea65c874b0c7c4199b3057fcbd443f1ea43e9c4a03 | contadores corn_ok/corn_fail nunca contados (complemento de OP-893) |  |
| research.tarefas.t-229.a09-gera-cornacchia-verbatim | research/tarefas/T-229/outbox/codigo/a09-gera-cornacchia-verbatim.js | c60258a7cd8c2efb081579f54573aba75082a2a28daa2242ed29a7aa3635e5bb | modelo de extracao verbatim (T-229 concluida, imutavel) |  |
| T-229-a09-cornacchia-verbatim | research/tarefas/T-229/outbox/codigo/a09-cornacchia-verbatim.cpp | c5ce89face27eeabfb6ed1b3f1c9e37cc83483717e382d377f1cc83f4e645c99 | programa de contagem 'antes' de T-229 (T-229 concluida, imutavel) |  |
| research.governanca.fontes-escrita.v1 | research/governanca/FONTES-E-ESCRITA.md | 0611ced4f3c51f9dc3aabff7c8eb7eb83a39183f6b6cd0a5dd54329dd2687473 | onde o integrador coloca o sucessor |  |
| research.evidencias.detector-tautologia-v2 | research/evidencias/detector-tautologia-v2.js | 9f3377710c1dc027766c5f4cdfd380e83d786d7764fae8a9a33abeef8a3c15d0 | precedente de cabecalho 'Sucessor de ...' em research/evidencias/ |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-229/outbox/resultado.md e demais arquivos da outbox de T-229 (tabela.js, verifica-trechos.js, a09-cubo-do-nao-residuo.js, tabelas/) | classificacao de afirmacoes sobre n(p), fora do objeto; o §6 (anomalia Cornacchia) esta reproduzido e superado por RC-T-229 A1 e OP-893, congelados |
| research/oportunidades/OP-152 (m2_ec_psie.cpp), OP-326, OP-893.log.md, OP-329.log.md | outro arquivo (m2_ec_psie.cpp) ou historico de mudanca; nao mudam o conserto nem a medicao |
| demais .cpp de fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/ (variantes m2_ec_*) | a tarefa trata so de m2_ec_fast.cpp; se outra variante copia a mesma funcao, isso e oportunidade, nao escopo |
| research/tarefas/T-001 a T-234, T-236 a T-238 (serie) | regra de serie (OP-367): outras tarefas; T-232..T-238 rodam em paralelo e nao sao tocadas |
| research/projecoes/, research/avaliacoes/ | vistas geradas |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
