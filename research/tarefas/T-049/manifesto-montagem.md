---
id: montagem:T-049:cae3f3a3-97fd-4fb1-9efb-08b5672fc770
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-25
atualizado_em: 2026-08-27
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-049
papel: agente-cientifico
tarefa_sha256: f235cdc4e056f5e06af4b62fbf7826bfc43a39e81cd3de472e7863b455768561
tarefa_contrato_sha256: a7fd46c5320c321093edffb583441d9e9f8cb36bc0ed2835acd17f3c197faa0c
outbox: [resultado.md, propostas.md]
outbox_opcional: []
---

# Plano automático de contexto — T-049

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-057-linha-101-do-registry-cita-como-evidencia-o-achado-que-inval.md (OP-057). Por que vale: **É a metade de `OP-033` que sobreviveu**, e ninguém a separou até agora. Custo estimado pela oportunidade: **Baixo em execução; a decisão é científica.** Três saídas, e a escolha entre elas não é de NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Ler a base de `C-013` e responder: o achado *"Drift residual é logarítmico"* **substitui** `0.894` ou **convive** com ele?  Se a base tratar `0.894` (detrend linear) e `θ_LOG = 0.547` como duas medições legítimas de objetos diferentes, esta oportunidade morre — a célula de Evidência estaria apenas incompleta, não contraditória, e isso é `menor`.  Se a base classificar o detrend linear como **insuficiente** e apresentar `θ_LOG` como a correção, então a linha 101 declara um valor que a sua própria evidência aposenta, e o defeito é real. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Reescopo vigente

Esta rodada nao repete as nove medicoes da entrega e nao decide a convencao da coluna
`Evidencia`. O evento 000010 reescopou a tarefa para o menor conserto de `RC-T-049`:

1. partir da copia congelada de `RES-T-049`;
2. no penultimo paragrafo da secao 4, separar medicao de interpretacao;
3. declarar as duas leituras possiveis da coluna `Evidencia`;
4. exibir que as quatro linhas nao-aprovadas `C-004`, `C-012`, `C-034` e `C-046` praticam a
   leitura em que a coluna justifica o status, nao necessariamente o valor;
5. registrar que decidir qual convencao vale e medicao ainda nao feita;
6. preservar o veredito "substitui" e as nove medicoes verbatim, que o parecer declara terem
   sobrevivido.

Os achados menores de `RC-T-049` podem ser corrigidos no mesmo arquivo: distinguir `0.893`
medido de `0.894` publicado e retirar ou justificar o rigor `R2` sem lastro no front matter.
Nenhuma edicao em `legacy/`, nenhuma reexecucao e nenhuma promocao de claim.

### Saida e aceite

- obrigatorio: `outbox/resultado.md`, alterado apenas nos pontos nomeados;
- opcional: `outbox/propostas.md`;
- a entrega cita o diff textual e declara explicitamente que nenhum numero foi remedido;
- o executor nao resolve o parecer: apos a reentrega, outro ator confere o conserto e roda
  `revisao-critica.js resolver` se o achado tiver de fato caido.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 4dabc19036e25dd9a1642ea0e80d9a88577c61b8850e1729c4777e4a551b8d33 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 1880b834c16dd5e5a304c9cbaae614aade0cf47beed9b0eed39a833f7873c739 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 91eb30e9a11b39a1191fb231a07c2f8c266dc4edfd6b53dc13fe213656d3bbfa | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e453065be7f816f1f63116059e76e1647b14c6aa81d86a4d69e77bd94c7d5309 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | e6b7c219f8fe63518706e3c2a08d814f11d41e3f36edf808346758da50e260c0 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | f5085811192b5bda4d2e40514c531c13740c44cb913ebb417f9e08527f4205ce | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 61e461af0d8269320e974579fa79b14c6ea0f4f4fd70541bf321f98abf5d111e | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | b558037fe0f217a127ddd88168cafdfe7465f99c4d35347f34429936028d5aac | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | cb3b4fc9c5a5dd1465aa53712e209b99f72bc20efa561ee3eb6ef45dbe49f27d | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| RES-T-049 | research/tarefas/T-049/outbox/resultado.md | 6969a480a213967bee8d26aecb5e7e030507a93ee3fa2fa0b7847080aaceb89f | entrega existente a corrigir, congelada antes da nova rodada | montando_contexto |
| RC-T-049 | research/revisoes/RC-T-049-a-entrega-le-a-celula-evidencia-da-linha-101-como-suporte-do.md | ac2ab68b3e2b9776633a669295ea67cbd56ecc82dafa9fa1cb86852e90a7f4d8 | parecer bloqueante e especificacao do menor conserto |  |
| OP-202 | research/oportunidades/OP-202-a-convencao-da-coluna-evidencia-do-registry-nunca-foi-escrit.md | 90491acbdc1c54800055136d7ef88980230778ab1a06bffd1c3fbdbc424e3293 | causa-raiz da ambiguidade de convencao |  |

## Exclusoes

| caminho | motivo |
|---|---|
| C-013 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| research/tarefas/T-049/outbox/resultado.md | fonte de tarefa nao concluida; congelada no sha256 acima especificamente para ser alvo do conserto e comparacao de diff |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-033-registry-linha-101-c-013-e-incoerente-com-seu-proprio-docume.md | C-013 | titulo | OP-033 — REGISTRY linha 101 (C-013) e incoerente com seu proprio documento-base: datada 14 |
| research/oportunidades/OP-053-resumo-do-registry-declara-c-013-retratado-por-r-10-mas-a-r-.md | C-013 | titulo | OP-053 — resumo do REGISTRY declara C-013 retratado por R-10, mas a R-10 retrata outra fra |
| research/oportunidades/OP-120-validar-js-resolve-wikilink-dentro-de-citacao-verbatim-no-ma.md | C-013 | titulo | OP-120 — validar.js resolve wikilink dentro de citacao verbatim no manifesto-montagem e re |
| research/oportunidades/OP-136-a-retratacao-de-c-013-e-afirmada-em-4-lugares-e-registrada-e.md | C-013 | titulo | OP-136 — a retratacao de C-013 e afirmada em 4 lugares e registrada em 0: F-02 traz enunci |
| research/oportunidades/OP-156-o-objetivo-de-t-058-e-o-enunciado-verbatim-de-c-013-claim-re.md | C-013 | titulo | OP-156 — o objetivo de T-058 e o enunciado verbatim de C-013, claim RETRATADO: REGISTRY li |
| research/oportunidades/OP-198-theta-raw-1-200-da-base-de-c-013-e-o-teto-exato-da-grade-de-.md | C-013 | titulo | OP-198 — theta_RAW=1.200 da base de C-013 e o teto exato da grade de find_theta em m2_ec_l |
| research/oportunidades/OP-200-m2-ec-logdetrend-cpp-produziu-os-quatro-theta-de-c-013-sem-c.md | C-013 | titulo | OP-200 — m2_ec_logdetrend.cpp produziu os quatro theta de C-013 sem conferir nenhum valor  |
| research/oportunidades/OP-201-criterio-de-morte-de-t-049-preve-so-claim-vivo-substitui-ou-.md | C-013 | titulo | OP-201 — criterio de morte de T-049 preve so claim vivo (substitui ou convive) e o acervo  |
| research/oportunidades/OP-203-o-id-r-14-tem-tres-reivindicantes-distintos-e-nenhum-enactad.md | C-013 | titulo | OP-203 — o ID R-14 tem tres reivindicantes distintos e nenhum enactado: P-017 (preprint co |
| research/oportunidades/OP-294-registry-md-linhas-21-22-listam-c-013-entre-os-claims-retrat.md | C-013 | titulo | OP-294 — REGISTRY.md linhas 21-22 listam C-013 entre os claims retratados e a linha 101 ma |
| research/oportunidades/OP-304-o-documento-que-se-declara-base-de-c-013-registra-linear-0-8.md | C-013 | titulo | OP-304 — o documento que se declara base de C-013 registra LINEAR 0.893 e LOG 0.547 e nao  |
| research/oportunidades/OP-315-c-013-esta-retratado-em-f-02-frontmatter-retracted-c-012-c-0.md | C-013 | titulo | OP-315 — ENCERRADA COMO DUPLICATA DE OP-136 — C-013 esta retratado em F-02 e o REGISTRY:10 |
| research/revisoes/RC-T-045-a-entrega-conta-tres-lugares-afirmando-a-retratacao-de-c-013.md | C-013 | titulo | RC-T-045 — a entrega conta tres lugares afirmando a retratacao de C-013 e sao quatro: REGI |
