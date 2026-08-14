---
id: montagem:T-034:1848052a-9ec0-4eca-9d76-1b3da4a76d80
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-14
atualizado_em: 2026-08-14
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-034
papel: diretor
tarefa_sha256: 2e147615e673b829fde3dc8113a791c202cb0ff7dbd95d10827ba08261580a14
outbox: [resultado.md, propostas.md]
---

# Plano de contexto — T-034

## Instrucoes

Oportunidade de origem: `OP-019` (`research/oportunidades/OP-019-16-de-18-labs-sem-objeto-declarado.md`),
limiar cruzado na retrospectiva de 2026-08-12. Dono nomeado pela medicao: `diretor`.

### O que este bundle pede

O projeto tem 18 labs. Dois ja tem objeto formulado; dezesseis nao tem. Lab sem objeto nao
admite tarefa com escopo conferivel, e formular o objeto e a primeira entrega do diretor
(`diretor` §2.1). Para cada um dos 16 labs ALVO: formular **o objeto** — UMA quantidade ou
pergunta — e **o criterio de encerramento**, a partir do material legado congelado neste
bundle. Nada mais.

Os dois labs que ja tem objeto (`LAB-INFORMACAO-CRIVO-GAPS`, `LAB-SATO-TATE-VERTICAL-CLIQUES`)
entram como **forma de referencia**, nao como alvo: eles mostram a granularidade esperada de
uma secao de objeto preenchida. Nao os altere.

### O que foi medido na montagem, e que voce nao precisa remedir

- **16 de 18** labs tem a secao de objeto com o marcador de nao-declarado da migracao. Os
  outros dois estao preenchidos. A contagem de `OP-019` confere com o repositorio hoje.
- **13 dos 16** labs alvo trazem, no material incluido, uma linha explicita de
  `Objetivo:` / `Objeto:` / `Tema:` / `Escopo:`. Os **3 sem** essa linha sao
  `inevitabilidade-estrutural-primos-ramsey`, `ramsey-paley-clique` e
  `unificacao-fine-structure-alpha` — o que **nao** os condena: os tres tem documento de
  estado com quantidades nomeadas. Linha de objetivo em README **nao e** objeto de lab; ela e
  ponto de partida, e a formulacao continua sendo sua.
- `obsidian/labs/mertens_oscilacao_segunda_ordem/README.md` declara literalmente um campo
  `Objeto:`. O comentario de migracao gravado em
  `research/labs/mertens-oscilacao-segunda-ordem/lab.md` afirma que o legado NAO declara
  objeto para o lab. **As duas coisas nao podem ser verdade.** A discrepancia esta registrada
  aqui e nao foi resolvida pela montagem — resolve-la e ler o README congelado e decidir.
- **Portao de precedencia:** cruzei o registro contra as 18 entidades `LAB-*` por constante e
  termo exato. **Zero** documentos de avaliacao ou entrega tem `alvo_entidade` ou titulo H1
  citando uma entidade `LAB-*`. Ausencia de precedente **nao** prova originalidade; ela diz
  que nenhum objeto de lab foi formulado antes neste registro, o que e consistente com
  `OP-019`. `REGISTRY.md` e `RETRACTIONS.md` estao no contexto: consulte-os antes de apontar
  um objeto para linha ja confirmada ou ja retratada.

### Conflito registrado, e a montagem NAO o resolveu

Dos 16 labs alvo, **11 estao `aberta`** e **5 estao `suspensa`**
(`caminho-b`, `ecdlp-orbit-investigation`, `ramsey-isomorfismo-5v`, `ramsey-paley-clique`,
`relacao-primo-quadrado-avancado` — todos sob `obsidian/labs_archive/`).

O papel `diretor` §1 abre com "voce e chamado quando **um lab esta aberto** e nao tem tarefa
viva". O escopo de `T-034` cobre os 16 sem objeto, o que inclui cinco labs que nao estao
abertos. A montagem **nao** estreitou o escopo da tarefa nem estendeu a sua autoridade: as
duas coisas sao decisao sua, e a entrega precisa dizer qual voce tomou e por que. Se concluir
que nao tem autoridade sobre lab suspenso, isso e **resultado** — registre por escrito, e
os 11 abertos continuam sendo a entrega cheia.

### Metodo, por lab

Para cada lab alvo, na ordem do papel `diretor` §2:

1. leia o material congelado daquele lab em `arquivos/` (mapa abaixo);
2. formule **o objeto**: UMA quantidade ou pergunta, em uma frase, com o simbolo nomeado;
3. formule **o criterio de encerramento**: como este lab morre;
4. preencha, se o material sustentar, **o escopo negativo** — os objetos vizinhos que
   pertencem a OUTROS labs, nomeados. Sem ele o lab absorve tudo que encosta nele, e o
   material deste bundle mostra pelo menos um caso real: o README de
   `langlands_geometric_bridge` registra que `W3(p)` saiu daquele lab para
   `sato_tate_vertical_cliques` por pertencer ao objeto de la;
5. se o legado **nao** sustentar UMA quantidade ou pergunta, **nao invente objeto**. Proponha
   encerramento com desfecho `abandonada` e escreva o que procurou e onde.

### Criterio de morte, pre-registrado

Por lab: se o legado nao registrar material suficiente para formular UMA quantidade ou
pergunta em uma frase, aquele lab NAO recebe objeto inventado — e proposto para encerramento
com desfecho `abandonada`, escrevendo o que foi procurado. **A tarefa falha por criterio
proprio se mais da metade dos labs (9 ou mais de 16) cair nesse caso**, porque ai o defeito
nao e falta de diretor: e a migracao ter trazido entidades sem conteudo que as sustente.

Nesse caso a saida e `falhou --por-criterio-de-morte`, e ela e **resultado**, nao fracasso.

### Escrita autorizada

Objeto e criterio de encerramento vao para `research/labs/<slug>/lab.md`, pela ferramenta do
papel — `diretor` §6 nomeia esta saida:

    node research/ferramentas/labs.js atualizar --lab <slug> --objeto "<UMA quantidade ou pergunta>" --encerramento "<como este lab morre>"

Aceita tambem `--nao_e`, `--dados`, `--descartar` (append-only) e `--estado`.

Tarefas, oportunidades e propostas de encerramento **nao** sao criadas por voce: vao para
`outbox/propostas.md`, um bloco por proposta, e quem cria e o revisor ao confirmar.

    node research/ferramentas/propor.js iniciar --task-dir research/tarefas/T-034

Toda proposta de tarefa exige o campo de morte; sem ele a confirmacao recusa.

### Saidas

- `outbox/resultado.md` — obrigatorio. **Criterio de aceitacao: declare o que mediu, o que
  nao mediu, e o limite do que afirma.** Por lab: objeto formulado (ou por que nao), criterio
  de encerramento, e a fonte congelada que sustentou cada um. Traga a contagem final: quantos
  dos 16 receberam objeto, quantos foram propostos para `abandonada`, e como isso se compara
  ao criterio de morte acima.
- `outbox/propostas.md` — quando houver tarefa, oportunidade ou encerramento a propor.

### Voce NUNCA

- **promove claim, classifica ou conclui tarefa.** A barra e `AGENTS.md` §2.5 e quem a
  atravessa e o `revisor-integrador`;
- **escreve em `obsidian/`.** O legado carrega 461 hashes registrados e 374 entidades
  certificadas contra eles. Todo o material legado deste bundle esta congelado em
  `arquivos/`; leia de la;
- **executa a tarefa que criou**, nem altera os dois labs que ja tem objeto;
- **inventa objeto** para lab cujo legado nao o sustenta.

### Mapa: lab alvo para material congelado em `arquivos/`

| lab (slug em `research/labs/`) | estado | material legado incluido |
|---|---|---|
| caminho-b | suspensa | `obsidian/labs_archive/caminho_B/` — README, RESULTADOS_CAMINHO_B |
| crivagem-kummer-altas-dimensoes | aberta | `obsidian/labs/crivagem_kummer_altas_dimensoes/` — README, LOG_PESQUISA, 01_topologia_p_adica_kummer |
| crivo-tensorial-bridge | aberta | `obsidian/labs/crivo_tensorial_bridge/` — README, LOG_PESQUISA |
| curvas-elipticas-schoof | aberta | `obsidian/labs/curvas_elipticas_schoof/` — README, RESUMO, RESULTADOS, SINTESE_E_PROXIMOS_PASSOS, ROADMAP, R3_REVIEW |
| ecdlp-orbit-investigation | suspensa | `obsidian/labs_archive/ecdlp_orbit_investigation/` — README, status_2026_05_22, exp19_alternative_paths_report |
| generalizacao-espectral-algebrica | aberta | `obsidian/labs/generalizacao_espectral_algebrica/` — README, LOG_PESQUISA, 01_hipotese_espectral_aneis |
| generalizacao-ruido-central | aberta | `obsidian/labs/generalizacao_ruido_central/` — README, LOG_PESQUISA, 01_modelo_ruido_k_central |
| inevitabilidade-estrutural-primos-ramsey | aberta | `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/` — README, primos_ramsey_inevitabilidade_estrutural, compilado_literatura, LOG_HISTORICO |
| langlands-geometric-bridge | aberta | `obsidian/labs/langlands_geometric_bridge/` — README, LOG_PESQUISA, gaitsgory_conexao, impacto_gaitsgory_completo |
| mertens-oscilacao-segunda-ordem | aberta | `obsidian/labs/mertens_oscilacao_segunda_ordem/` — README, LOG_PESQUISA |
| p007-lei-parabolica-r3 | aberta | `obsidian/labs/p007_lei_parabolica_r3/` — README, LOG_PESQUISA |
| ramsey-isomorfismo-5v | suspensa | `obsidian/labs_archive/ramsey_isomorfismo_5v/` — README, validacao_e_proximos_passos |
| ramsey-paley-clique | suspensa | `obsidian/labs_archive/ramsey_paley_clique/` — RESUMO |
| relacao-primo-quadrado-avancado | suspensa | `obsidian/labs_archive/relacao_primo_quadrado_avancado/` — 00_Hub_Pesquisa, 05_Roadmap_Completo_Pesquisa, PROXIMOS_PASSOS |
| survey-3-faces-crt | aberta | `obsidian/labs/survey_3_faces_crt/` — README, RESUMO |
| unificacao-fine-structure-alpha | aberta | `obsidian/labs/unificacao_fine_structure_alpha/` — README |

### O que ficou de fora, e por que

O material de nivel 1 dos 16 labs legados soma **918.733 B**. Com a norma, os schemas, os 18
arquivos `lab.md` e o manifesto de propriedade, o bundle passaria do teto de 1.000.000 B e a
montagem falharia — `montador-contexto` §5 proibe truncar em silencio. Entao a selecao e
explicita: por lab entraram os documentos **declarativos** (README/RESUMO/Hub/status) e o
**log do que ja falhou**, que e o que o papel `diretor` §2.3 usa para nao repetir tentativa
morta.

Ficaram de fora: preprints, teoremas fechados, rotas individuais ja indexadas por um Hub, e
tres logs muito grandes. **A tabela de exclusoes deste manifesto lista cada arquivo excluido
com o motivo e o tamanho.** Se voce concluir que a formulacao de algum lab depende de arquivo
excluido, **nao pesquise no repositorio**: registre a lacuna em `resultado.md` nomeando o
arquivo. Devolver a tarefa por falta de contexto e falha da montagem, nao sua.

Use somente o bundle. Nao leia o repositorio fora dele, e nao escreva fora da `outbox/` e das
secoes de `lab.md` que a ferramenta do papel edita. Se faltar contexto, registre a lacuna sem
pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | obsidian/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | obsidian/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | b274433a52faf0287502589110bd62195d53d41f9213a58994ff5616600b31e6 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 23f69c66722dd48d5975bbafaa75b65d025ebcdee570c502ff45e44519853734 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | e4a3bcc33b141fed052591eee9fa92c9c51e83b395a6568c05db92837581d9f4 | perfil normativo e papel |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | b9145456e8f80026cbecd471e2c395108c7d3f3b8f9a084d86f8e225764620f2 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | cf723e7fd881a99ffed18b91a436e65730200de6ac9e99d5f798201b1901d769 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 0203c88dbd598d27973f4f82f6567dd0dbb8804bf38026a98cc23f4e74212406 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | e29371097107240abc8eae1d68a9067eae3bf2535bb29b06ad9db779d2be7a1b | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 2bbb0d51b0b687c4b25a8d6c3a003520157a8ab19a8c9f7cfe8b3eb70400c802 | Wikilink normativo de research/governanca/papeis/planejador.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| LAB-CAMINHO-B | research/labs/caminho-b/lab.md | feed40dab9a5cf09e1c9716cfd30985019ad918f07801a502119bb823361b4ed | ALVO: lab sem objeto declarado |
| LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES | research/labs/crivagem-kummer-altas-dimensoes/lab.md | b9c9ded28c38264c42f6d1c185e989d27149b0c098c41444280fc0fcb6a11ee4 | ALVO: lab sem objeto declarado |
| LAB-CRIVO-TENSORIAL-BRIDGE | research/labs/crivo-tensorial-bridge/lab.md | 99a579e0e054c98528c5fa9264b2f5c9e791a9d3c013d71a3f544e65717b58f3 | ALVO: lab sem objeto declarado |
| LAB-CURVAS-ELIPTICAS-SCHOOF | research/labs/curvas-elipticas-schoof/lab.md | 22b5f477b699b11b03479f1e0fb3a43d8293ae01ab8cf82582baaeeb1cc4cd61 | ALVO: lab sem objeto declarado |
| LAB-ECDLP-ORBIT-INVESTIGATION | research/labs/ecdlp-orbit-investigation/lab.md | 100d78203c12cfef9bb069f30a50235108d2af983a67f4daeaba4e84668ae49d | ALVO: lab sem objeto declarado |
| LAB-GENERALIZACAO-ESPECTRAL-ALGEBRICA | research/labs/generalizacao-espectral-algebrica/lab.md | 590663c41df53059b98fa7e2cca24607dd39aca6cba5261d851e02653c719933 | ALVO: lab sem objeto declarado |
| LAB-GENERALIZACAO-RUIDO-CENTRAL | research/labs/generalizacao-ruido-central/lab.md | 4eac300ce53b062505ecf9dd17490bdd9d0560e40aaf06736230d15bdfa43c98 | ALVO: lab sem objeto declarado |
| LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY | research/labs/inevitabilidade-estrutural-primos-ramsey/lab.md | 7f67e9486f5732584febe8e4d04d7455cc8e7d72674dc97c2d1b5b9aa0219311 | ALVO: lab sem objeto declarado |
| LAB-INFORMACAO-CRIVO-GAPS | research/labs/informacao-crivo-gaps/lab.md | 0ac8f21676c754ce8285549c7fbec374b45270b0ad7ac2a2908811d071c7f73b | lab JA com objeto formulado — forma de referencia, nao alvo |
| LAB-LANGLANDS-GEOMETRIC-BRIDGE | research/labs/langlands-geometric-bridge/lab.md | 41e86341d3a3cec56c9d35b0e447b7acb99db47ca1ebf8ca6a927fc78e89ef98 | ALVO: lab sem objeto declarado |
| LAB-MERTENS-OSCILACAO-SEGUNDA-ORDEM | research/labs/mertens-oscilacao-segunda-ordem/lab.md | 101dc19dcf6b5e244d8bfa05050d7035653faee6a6e7ba2e90dadfa53fc0f2dc | ALVO: lab sem objeto declarado |
| LAB-P007-LEI-PARABOLICA-R3 | research/labs/p007-lei-parabolica-r3/lab.md | 36674174362105985a05c0d065a75a26ba025b1e604074075961213aa28b974a | ALVO: lab sem objeto declarado |
| LAB-RAMSEY-ISOMORFISMO-5V | research/labs/ramsey-isomorfismo-5v/lab.md | d236559db3080778a863e9eadf59836fd984f7fbec4696d0b9bc8acb9f99f5fe | ALVO: lab sem objeto declarado |
| LAB-RAMSEY-PALEY-CLIQUE | research/labs/ramsey-paley-clique/lab.md | cedb9f2270c6a7654aac641ce46207b7f18ef5a8f67fb69e83f78cb752de83b7 | ALVO: lab sem objeto declarado |
| LAB-RELACAO-PRIMO-QUADRADO-AVANCADO | research/labs/relacao-primo-quadrado-avancado/lab.md | ea7d62c8c6b1deef15abcdbb30df5bb9ad16ae86014d4941eed16340bd789cb3 | ALVO: lab sem objeto declarado |
| LAB-SATO-TATE-VERTICAL-CLIQUES | research/labs/sato-tate-vertical-cliques/lab.md | 344041a8907d2e38c3893a31951b3d82d73669b4e8bea9cbefbc9529912f0329 | lab JA com objeto formulado — forma de referencia, nao alvo |
| LAB-SURVEY-3-FACES-CRT | research/labs/survey-3-faces-crt/lab.md | fd43561055fa73d776bc3cc2774ebec1d5f98a7af6bfba2c158b274ffe847462 | ALVO: lab sem objeto declarado |
| LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA | research/labs/unificacao-fine-structure-alpha/lab.md | d6fdcadb59d5e108d029b5e5189b51243a2da7400092107271901a86149b2a39 | ALVO: lab sem objeto declarado |
| LEGADO-CRIVAGEM-KUMMER-ALTAS-DIMENSOES-README | obsidian/labs/crivagem_kummer_altas_dimensoes/README.md | 5fb2c10ba3780782d352928c3cf12870ce0c6da83d3c3a4effafe3430d81b4a4 | material legado de crivagem-kummer-altas-dimensoes |
| KUM-LOG-PESQUISA | obsidian/labs/crivagem_kummer_altas_dimensoes/LOG_PESQUISA.md | 34efda7f9b2838bfe94a2c3de27baf5053dec67f2d4f30c27513f4a505ae775d | material legado de crivagem-kummer-altas-dimensoes (entidade registrada em propriedade.md) |
| KUM-01-TOPOLOGIA-P-ADICA-KUMMER | obsidian/labs/crivagem_kummer_altas_dimensoes/01_topologia_p_adica_kummer.md | 8dccb7c6a398ed997bf02bbc095988428ffeebc70ee7c67a4b707586ebe27765 | material legado de crivagem-kummer-altas-dimensoes (entidade registrada em propriedade.md) |
| LEGADO-CRIVO-TENSORIAL-BRIDGE-README | obsidian/labs/crivo_tensorial_bridge/README.md | 038abf7da3875a34afca45757b8b18bf419463b7f1e1af49a1eb7acd64100caf | material legado de crivo-tensorial-bridge |
| LEGADO-CRIVO-TENSORIAL-BRIDGE-LOG-PESQUISA | obsidian/labs/crivo_tensorial_bridge/LOG_PESQUISA.md | ee0c55bb2e4496021130574cb211905cf15edd4e40bb7881208e4d303b05384c | material legado de crivo-tensorial-bridge |
| LEGADO-CURVAS-ELIPTICAS-SCHOOF-README | obsidian/labs/curvas_elipticas_schoof/README.md | c10c8c11c8a4fb3568c09960d6c44b8a6cc9373dc259a0bcdd15cf18253a3859 | material legado de curvas-elipticas-schoof |
| LEGADO-CURVAS-ELIPTICAS-SCHOOF-RESUMO | obsidian/labs/curvas_elipticas_schoof/RESUMO.md | 39cf10fcdfea24f333b9e1eec0bc7044beb165ed9342ab5091f1e48aa257ca53 | material legado de curvas-elipticas-schoof |
| CES-RESULTADOS | obsidian/labs/curvas_elipticas_schoof/RESULTADOS.md | faeb7f914b21deb82d0286245ff5ca43770c58d4e1761660a2c447b7a0665a4a | material legado de curvas-elipticas-schoof (entidade registrada em propriedade.md) |
| CES-SINTESE-E-PROXIMOS-PASSOS | obsidian/labs/curvas_elipticas_schoof/SINTESE_E_PROXIMOS_PASSOS.md | 84c2fd9e2e2cd0a40cd9969a63ae3ca06b84d446d1b728f1ec3609e39a0efc36 | material legado de curvas-elipticas-schoof (entidade registrada em propriedade.md) |
| LEGADO-CURVAS-ELIPTICAS-SCHOOF-ROADMAP | obsidian/labs/curvas_elipticas_schoof/ROADMAP.md | 4c0f38d15962215ede3ed9919d9e807bdfb9ad2235e902e7938cba8790aac860 | material legado de curvas-elipticas-schoof |
| CES-R3-REVIEW | obsidian/labs/curvas_elipticas_schoof/R3_REVIEW.md | 47ccf9ec23eb8a44a5a645fcd065a711d44ef910cc74028c1306a754dcbb48e6 | material legado de curvas-elipticas-schoof (entidade registrada em propriedade.md) |
| LEGADO-GENERALIZACAO-ESPECTRAL-ALGEBRICA-README | obsidian/labs/generalizacao_espectral_algebrica/README.md | 579506eea2c2ea4795be8354c74238d038bb0a7913479b7c2f4acc3963e655a4 | material legado de generalizacao-espectral-algebrica |
| LEGADO-GENERALIZACAO-ESPECTRAL-ALGEBRICA-LOG-PESQUISA | obsidian/labs/generalizacao_espectral_algebrica/LOG_PESQUISA.md | 31b7f8f04a72741111264d2f3b913b83776a10e70bf7179b0a2746b6f4e99352 | material legado de generalizacao-espectral-algebrica |
| LEGADO-GENERALIZACAO-ESPECTRAL-ALGEBRICA-01-HIPOTESE-ESPECTRAL-ANEIS | obsidian/labs/generalizacao_espectral_algebrica/01_hipotese_espectral_aneis.md | a8c84f9410a00423ea4f63c713daf2014e1f8ca17e256a31a60fbb7b6fc99a15 | material legado de generalizacao-espectral-algebrica |
| LEGADO-GENERALIZACAO-RUIDO-CENTRAL-README | obsidian/labs/generalizacao_ruido_central/README.md | f574c858f9646e14b3b13b419ebb4c7a1a4f100524a2018fdb8d5cc46f9db52a | material legado de generalizacao-ruido-central |
| LEGADO-GENERALIZACAO-RUIDO-CENTRAL-LOG-PESQUISA | obsidian/labs/generalizacao_ruido_central/LOG_PESQUISA.md | d4eb481291b82aba368d58c808284acbe38a5b72d416681c680cde0ffb97eb5a | material legado de generalizacao-ruido-central |
| LEGADO-GENERALIZACAO-RUIDO-CENTRAL-01-MODELO-RUIDO-K-CENTRAL | obsidian/labs/generalizacao_ruido_central/01_modelo_ruido_k_central.md | adcffbf209381038b9c3d785b0f846d06492135fa659040d5921227095a8c897 | material legado de generalizacao-ruido-central |
| LEGADO-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY-README | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/README.md | 28b82e83d8b4e14824dc649c3e14dd3809a66a1436fd2c6bd13f4a5cbabfe761 | material legado de inevitabilidade-estrutural-primos-ramsey |
| IPR-PRIMOS-RAMSEY-INEVITABILIDADE-ESTRUTURAL | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/primos_ramsey_inevitabilidade_estrutural.md | 77ec4de11c9e2923945b059825f20d4d7fe4fa3a12bd5a3c4792dc81d2f79923 | material legado de inevitabilidade-estrutural-primos-ramsey (entidade registrada em propriedade.md) |
| IPR-COMPILADO-LITERATURA | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/compilado_literatura.md | 646498084c282ef2597ae7e5d7a99c5230649ac7c6ffe3a139adba7c59c94213 | material legado de inevitabilidade-estrutural-primos-ramsey (entidade registrada em propriedade.md) |
| LEGADO-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY-LOG-HISTORICO | obsidian/labs/inevitabilidade_estrutural_primos_ramsey/LOG_HISTORICO.md | 3981dab5f8d7f4e10efba0276085aeb9507ba31ca002778e099f8fda75859b77 | material legado de inevitabilidade-estrutural-primos-ramsey |
| LEGADO-LANGLANDS-GEOMETRIC-BRIDGE-README | obsidian/labs/langlands_geometric_bridge/README.md | f6ecb1a1fb139947caee55d6712c527abe018a972a689670f18f26a47e125e0b | material legado de langlands-geometric-bridge |
| LEGADO-LANGLANDS-GEOMETRIC-BRIDGE-LOG-PESQUISA | obsidian/labs/langlands_geometric_bridge/LOG_PESQUISA.md | 972d978df8a68ffcf676753f4fb15a4933d8b9b410fc76f9926cac7ba77e58bc | material legado de langlands-geometric-bridge |
| LGB-GAITSGORY-CONEXAO | obsidian/labs/langlands_geometric_bridge/gaitsgory_conexao.md | 9666b3abe5133842825fb786ca9111b566434be6b9a460fba68ceef5f063c6fa | material legado de langlands-geometric-bridge (entidade registrada em propriedade.md) |
| LGB-IMPACTO-GAITSGORY-COMPLETO | obsidian/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md | 4d79d2dc33088cdde3dd0c38b211d6df9e44c7a506cd614d309fbad251d4aae5 | material legado de langlands-geometric-bridge (entidade registrada em propriedade.md) |
| LEGADO-MERTENS-OSCILACAO-SEGUNDA-ORDEM-README | obsidian/labs/mertens_oscilacao_segunda_ordem/README.md | da0e198f1dc6eba70620f8142645f8849516b067bc5c3d8b6d19bc088a1e8016 | material legado de mertens-oscilacao-segunda-ordem |
| LEGADO-MERTENS-OSCILACAO-SEGUNDA-ORDEM-LOG-PESQUISA | obsidian/labs/mertens_oscilacao_segunda_ordem/LOG_PESQUISA.md | 75cc92dc034d66b80e8b2de56b3a36b239997605255571a49d85ce38ac82c8ef | material legado de mertens-oscilacao-segunda-ordem |
| LEGADO-P007-LEI-PARABOLICA-R3-README | obsidian/labs/p007_lei_parabolica_r3/README.md | 3244376bbe9899d89aa2a7ed8a7d152af9306ef9a14f9c6f3cb0626c8f0af768 | material legado de p007-lei-parabolica-r3 |
| LEGADO-P007-LEI-PARABOLICA-R3-LOG-PESQUISA | obsidian/labs/p007_lei_parabolica_r3/LOG_PESQUISA.md | 349718d4c58ae6e73f8bcf78b1e28e0957cf1d0456da93543b3fd7537ffbb164 | material legado de p007-lei-parabolica-r3 |
| LEGADO-SURVEY-3-FACES-CRT-README | obsidian/labs/survey_3_faces_crt/README.md | 75ce51e6a44253b840e05d9ea4ccdcc09b4ca1873defa2918a97ba5a960d641d | material legado de survey-3-faces-crt |
| LEGADO-SURVEY-3-FACES-CRT-RESUMO | obsidian/labs/survey_3_faces_crt/RESUMO.md | 9c6f278b2103452d6d424f793de7f062d4e6812764c68e85da069bcf49c1fd17 | material legado de survey-3-faces-crt |
| LEGADO-UNIFICACAO-FINE-STRUCTURE-ALPHA-README | obsidian/labs/unificacao_fine_structure_alpha/README.md | c25496cfdac8dd0302cfa35c961b8069838bafdc522c914a7101f189d166528f | material legado de unificacao-fine-structure-alpha |
| LEGADO-CAMINHO-B-README | obsidian/labs_archive/caminho_B/README.md | b797b6eb957a4ac4602be1afe86c79281f3121d7ebd12996726da3b7be7a2c07 | material legado de caminho-b |
| LEGADO-CAMINHO-B-RESULTADOS-CAMINHO-B | obsidian/labs_archive/caminho_B/RESULTADOS_CAMINHO_B.md | 0d7d2eb5a0ef765f41815fb32efb28d2558a4ed00243e128cde9ef6e613d134d | material legado de caminho-b |
| LEGADO-ECDLP-ORBIT-INVESTIGATION-README | obsidian/labs_archive/ecdlp_orbit_investigation/README.md | 7c717d7719750b36303ee3373f4dbbc2696e61bc0ceba047df30efcbb2d1f5ff | material legado de ecdlp-orbit-investigation |
| LEGADO-ECDLP-ORBIT-INVESTIGATION-STATUS-2026-05-22 | obsidian/labs_archive/ecdlp_orbit_investigation/status_2026_05_22.md | f3d951e3b64cc4d79b0d05be3a629a7cb9f980bd2979bfa18929e83b6be3c703 | material legado de ecdlp-orbit-investigation |
| LEGADO-ECDLP-ORBIT-INVESTIGATION-EXP19-ALTERNATIVE-PATHS-REPORT | obsidian/labs_archive/ecdlp_orbit_investigation/exp19_alternative_paths_report.md | 95ff4be608bf69d896e2a7ffc03f9edceafb8d3088e2fd0b0fa27dd236b4eb60 | material legado de ecdlp-orbit-investigation |
| LEGADO-RAMSEY-ISOMORFISMO-5V-README | obsidian/labs_archive/ramsey_isomorfismo_5v/README.md | 17e70e8672f4cd7e38d862fa652e89c1b81432acf6671c27eb3fed5a357fd6f3 | material legado de ramsey-isomorfismo-5v |
| LEGADO-RAMSEY-ISOMORFISMO-5V-VALIDACAO-E-PROXIMOS-PASSOS | obsidian/labs_archive/ramsey_isomorfismo_5v/validacao_e_proximos_passos.md | 7ca9d1e8e83fa6be0cb85c77f25207d5d134104eee0d0c07930a56c1a0ffd79b | material legado de ramsey-isomorfismo-5v |
| LEGADO-RAMSEY-PALEY-CLIQUE-RESUMO | obsidian/labs_archive/ramsey_paley_clique/RESUMO.md | dabbde2e058d463ad8e92087e175699c5081a4084272c79d9cd6889ac0832451 | material legado de ramsey-paley-clique |
| LEGADO-RELACAO-PRIMO-QUADRADO-AVANCADO-00-HUB-PESQUISA | obsidian/labs_archive/relacao_primo_quadrado_avancado/00_Hub_Pesquisa.md | b4c145dd83a6b6805b6fe461a86870ff3a51e2cba76d9d3a4d8cedad50f1fb36 | material legado de relacao-primo-quadrado-avancado |
| LEGADO-RELACAO-PRIMO-QUADRADO-AVANCADO-05-ROADMAP-COMPLETO-PESQUISA | obsidian/labs_archive/relacao_primo_quadrado_avancado/05_Roadmap_Completo_Pesquisa.md | 69a453c18e6f78bf57e75bb66ccacdb68a43072b13145648cf9c59bc4add2d56 | material legado de relacao-primo-quadrado-avancado |
| LEGADO-RELACAO-PRIMO-QUADRADO-AVANCADO-PROXIMOS-PASSOS | obsidian/labs_archive/relacao_primo_quadrado_avancado/PROXIMOS_PASSOS.md | ca68893e303265305ee791cb616c506049bd523b2f124ec0901e187153da4904 | material legado de relacao-primo-quadrado-avancado |

## Exclusoes

| caminho | motivo |
|---|---|
| obsidian/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md | 6867 B; aprofundamento de linha ja descrita nos documentos incluidos de crivo-tensorial-bridge |
| obsidian/labs/crivo_tensorial_bridge/analise_asintotica_cun.md | 7055 B; aprofundamento de linha ja descrita nos documentos incluidos de crivo-tensorial-bridge |
| obsidian/labs/crivo_tensorial_bridge/crivo_tensorial_bridge_log_beta.md | 9524 B; aprofundamento de linha ja descrita nos documentos incluidos de crivo-tensorial-bridge |
| obsidian/labs/curvas_elipticas_schoof/COMPILADO_DESCOBERTAS.md | 19925 B; aprofundamento de linha ja descrita nos documentos incluidos de curvas-elipticas-schoof |
| obsidian/labs/curvas_elipticas_schoof/LOG_PESQUISA.md | 102756 B — 10% do teto para 1 de 16 labs; direcao e lacunas cobertas por ROADMAP/SINTESE_E_PROXIMOS_PASSOS/R3_REVIEW do mesmo lab |
| obsidian/labs/curvas_elipticas_schoof/MOTOR_SEA_CM_KERNEL.md | 23119 B; aprofundamento de linha ja descrita nos documentos incluidos de curvas-elipticas-schoof |
| obsidian/labs/curvas_elipticas_schoof/PREPRINT_SCHOOF_M2.md | 5706 B; aprofundamento de linha ja descrita nos documentos incluidos de curvas-elipticas-schoof |
| obsidian/labs/curvas_elipticas_schoof/RELATORIO_FINAL_ECDLP_PATTERNS.md | 6021 B; aprofundamento de linha ja descrita nos documentos incluidos de curvas-elipticas-schoof |
| obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md | 3366 B; aprofundamento de linha ja descrita nos documentos incluidos de curvas-elipticas-schoof |
| obsidian/labs_archive/ecdlp_orbit_investigation/investigacao_orbita_eliptica.md | 18988 B; lab suspenso (ecdlp-orbit-investigation) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs/inevitabilidade_estrutural_primos_ramsey/LOG.md | 45255 B; LOG_HISTORICO.md do mesmo lab entrou e cobre o registro do que ja falhou |
| obsidian/labs/inevitabilidade_estrutural_primos_ramsey/LOG_PESQUISA.md | 45351 B; LOG_HISTORICO.md do mesmo lab entrou e cobre o registro do que ja falhou |
| obsidian/labs_archive/ramsey_isomorfismo_5v/LOG_PESQUISA.md | 34240 B; lab suspenso (ramsey-isomorfismo-5v) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/ramsey_isomorfismo_5v/PREPRINT.md | 25937 B; lab suspenso (ramsey-isomorfismo-5v) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/ramsey_isomorfismo_5v/TEOREMA_COMPLETUDE.md | 22174 B; lab suspenso (ramsey-isomorfismo-5v) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/ramsey_paley_clique/ISOMORFISMO_PRIMO_CLIQUE.md | 21919 B; lab suspenso (ramsey-paley-clique) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/ramsey_paley_clique/LOG_DE_PESQUISA.md | 37244 B; lab suspenso (ramsey-paley-clique) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/ramsey_paley_clique/do_endereco_a_formula.md | 17754 B; lab suspenso (ramsey-paley-clique) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/ramsey_paley_clique/pascal_combinadic_grafos.md | 11162 B; lab suspenso (ramsey-paley-clique) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/01_Rota_Paradoxo_Fatoracao_Bipartida.md | 1777 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/02_Rota_Goldbach_Quadratico.md | 1914 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/03_Rota_Triangulo_Primorial_Quadrado.md | 3151 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/06_Rota_Sintese_Combinadica_Grafos.md | 2931 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/07_Rota_Unificacao_Draft_beta.md | 28361 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/08_Rota_Constante_Hardy_Littlewood.md | 2172 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/09_Rota_Conexao_Riemann_Mobius.md | 3681 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/10_Rota_Geometria_Pascal_P2.md | 2581 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/11_Rota_Fatoracao_Bipartida.md | 3778 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/12_Rota_Super_Chebyshev.md | 4892 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/13_Rota_Equivalencia_Media_Singular.md | 4769 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/14_Rota_Triangulo_Primorial_Damped.md | 4003 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/15_Rota_Grande_Sintese_Ponte.md | 3702 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/16_Rota_Teorema_Carry_Unico_Kummer.md | 6988 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/17_Rota_Teorema_Geral_Carries_Kummer.md | 6257 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/18_Rota_Teorema_Carry_Linha_Kummer.md | 6318 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/19_Rota_Teorema_Soma_Valoracoes_Kummer.md | 5696 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/20_Rota_Teorema_Valoracao_Acumulada_Kummer.md | 6086 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md | 5152 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md | 5721 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/23_Rota_Teorema_Densidade_Nula_Squarefree_Kummer.md | 6222 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |
| obsidian/labs_archive/relacao_primo_quadrado_avancado/24_Rota_Fatoracao_Central_Kummer_Preprint.md | 21863 B; lab suspenso (relacao-primo-quadrado-avancado) — entraram so os documentos de estado/sintese, ver Instrucoes |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
