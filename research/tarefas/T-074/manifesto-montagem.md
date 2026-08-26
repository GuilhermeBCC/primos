---
id: montagem:T-074:9b32053b-9988-4777-b413-6c86a4526f27
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-26
atualizado_em: 2026-08-26
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-074
papel: agente-cientifico
tarefa_sha256: 3890d500afefcfed5c45dd5c8a080e588d034bbda4db9cb344ca1da65c869f70
tarefa_contrato_sha256: 1ebe3a75f05a443aeeddd2a8ba9ada5be861aeb6ca01efb52e398dbd3737abd8
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-074

## Instrucoes

Proposta pelo executor de T-053, confirmada por agente-3. Motivo declarado: T-053 mediu que 220 dos 256 fechamentos sao identidade formal no sentido exato de R-13 e que 29 dos 36 restantes tem forma fechada em (p,u^2) predizendo 4 de 4 primos cegos, sobrando 7 para os quais nao ha forma fechada nenhuma; sao o unico residuo da familia pre-registrada, e a base com u de expoente impar e a extensao natural seguinte, que esta tarefa nao podia inventar depois de ver residuo. CRITERIO DE MORTE: falha se toda uma das 7 couber exatamente numa base com potencia impar de u, ajustada em 16 primos e predizendo 4 primos cegos enumerados depois do ajuste, porque entao sao forma fechada em Z[p,u] como as outras 29 e o residuo desta linha e zero; falha tambem se, estendida a base ate grau total 6 em (p,u), nenhuma das 7 for predita corretamente em nenhum primo cego, porque ai o que falhou foi o metodo de ajuste e nao ha achado sobre as orbitas. NAO promover claim e nao escrever em obsidian/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Escopo

Um objetivo unico: decidir, contra o criterio de morte pre-registrado acima, se as 7 orbitas
`102, 103, 224, 479, 491, 517, 547` admitem forma fechada exata numa base de monomios
`p^i u^j` que inclua `j` IMPAR, onde `u` e o membro impar de `p = u^2 + v^2` normalizado por
`u = 1 mod 4`. Nada fora disso.

### Entradas

- `arquivos/research/evidencias/dados/TO-7-orbitas-residuais.md` — a tabela 7 x 20 de `T_O`.
  E o unico dado de entrada. Os 16 primos de ajuste e os 4 cegos estao nomeados la, e os
  cegos foram enumerados ANTES desta montagem e DEPOIS da hipotese de T-053: nao os
  reescolha, nao os reordene, nao ajuste com eles;
- `arquivos/research/tarefas/T-075/outbox/` — resultado, codigo e saida congelados de T-075
  (concluida). Traz a parametrizacao `u_C = 2u_T^2 - p`, as formas fechadas das 29 orbitas
  irmas e o invariante `rho`. E precedente e ferramenta, nao gabarito;
- `arquivos/research/oportunidades/OP-419...md` e `OP-372...md` — achados ABERTOS contra o
  dado desta tarefa. Leia os dois antes de ajustar qualquer coisa. OP-419 mede uma identidade
  exata na propria tabela de entrada; se ela se sustentar sob a sua verificacao, ela muda
  quantos casos de teste independentes a tarefa realmente tem, e isso tem de aparecer no seu
  resultado. Nao a assuma verdadeira: recompute-a.

### Saidas

Obrigatoria: `outbox/resultado.md`. Opcionais tipadas: `outbox/codigo/*.js`, `*.py`, `*.cpp`,
`*.sh`; `outbox/tabelas/*.txt`, `*.csv`, `*.tsv`, `*.json`; `outbox/propostas.md`.

### Criterios de aceitacao

1. **Ground truth antes de resultado** (§3 do papel). O programa confere, no proprio output,
   as 7 colunas `T_61..T_113` da tabela de entrada contra os valores que `verifica.js` de
   T-075 carrega embutidos, e as formas fechadas das 29 orbitas de T-075 contra os valores
   congelados em `saida_verificacao.txt`. Falhou qualquer conferencia, nenhum numero daquele
   programa vale;
2. **Contagem de graus de liberdade, explicita e antes do ajuste.** Declare, para cada base
   tentada, quantos termos ela tem contra os 16 pontos de ajuste. Base com numero de termos
   maior ou igual a 16 ajusta 16 pontos exatamente por construcao e o ajuste nao mede nada;
   se voce usar uma base assim, diga isso na mesma linha em que reporta o ajuste. A base ate
   grau total 6 em (p,u) que o criterio de morte nomeia tem 28 monomios: conte antes;
3. **Modelo nulo obrigatorio** (§0.4 e §4 do papel). O ajuste tem parametros livres, entao
   `predisse os 4 cegos` so significa alguma coisa contra um nulo. Meça o MESMO procedimento,
   com a MESMA base e os MESMOS 16 pontos de ajuste, em pelo menos um nulo — por exemplo
   permutar os valores de `T_O` entre os 20 primos, ou substituir a coluna por inteiros de
   mesma ordem de grandeza — e reporte quantos dos 4 cegos o nulo acerta. Nulo que tambem
   acerta 4 de 4 invalida a leitura do ajuste, e isso e resultado, nao falha;
4. **Aritmetica exata.** Todo veredito de `cabe na base` e igualdade exata em inteiros, nao
   residuo pequeno. Se usar ponto flutuante em qualquer etapa, prove a igualdade em inteiros
   depois. Reporte qualquer valor que saia de `Number.isSafeInteger`;
5. **Todo numero cita a fonte** (§6 do papel): script que o gera e a quantidade exata que
   representa;
6. Nao promover claim, nao escrever em `legacy/` nem em `obsidian/`, nao editar nada fora da
   `outbox/`.

### Portao de precedencia — o que a montagem olhou (§0.2)

Busca por termo e constante exatos, nao por tema:

- `C-074` — claim **CONFIRMADO** no REGISTRY: formula fechada `c4(P_p)` polinomial em
  `(p, u)` por Somas de Jacobi. Toca a mesma parametrizacao, e por isso entra no bundle pela
  entidade-nucleo. **Nao cobre esta tarefa**: T-075 ja mediu que as orbitas irmas nao reduzem
  a `c4(P_p)`, e o objeto aqui e `T_O` das 7 residuais;
- `R-13` — retratacao **CONFIRMADA**: a relacao exata anterior era identidade formal em
  `Z[p]`, sem conteudo aritmetico. O objetivo desta tarefa invoca esse mesmo sentido de
  identidade formal como discriminador, nao como enunciado a ressuscitar. A linha nao esta
  morta por R-13, mas **R-13 e o modo de falha mais provavel deste resultado**: se a base
  ajustada reproduzir `T_O` por identidade em `Z[p]` sem depender de `u` de fato, o achado e
  vazio. Teste isso explicitamente;
- as 7 orbitas `102, 103, 224, 479, 491, 517, 547` e a pergunta da base com `u` impar **nao
  aparecem** em nenhum claim, tarefa concluida ou linhagem. Ausencia de precedente nao prova
  originalidade, e isto fica registrado como o que e: eu olhei.

### O que ficou de fora, e por que nao bloqueia

A tabela de Exclusoes deste manifesto e integral. O ponto que mais pesa: o
`outbox/resultado.md` de **T-053**, que e a origem do enunciado desta tarefa, nao pode ser
congelado porque T-053 esta em `em_conformidade` e o portao `artefatoOutboxConcluida` de
`montar-contexto.js` so aceita outbox de tarefa `concluida` (mesmo defeito ja registrado em
OP-448). Ele nao e critico: o enunciado, a base de monomios e os 20 primos estao em
`tarefa.md` e no dado de entrada, e as formas fechadas das 29 estao no resultado de T-075,
que esta no bundle. Se, executando, voce concluir que faltou justamente ali, **devolva ou
bloqueie** (§9 do papel) em vez de reabrir o repositorio.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | 4dabc19036e25dd9a1642ea0e80d9a88577c61b8850e1729c4777e4a551b8d33 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 1e693143e54f4406940adb97cbd0dc991266825e3807b943475f5ae1c4d4fd52 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 1880b834c16dd5e5a304c9cbaae614aade0cf47beed9b0eed39a833f7873c739 | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 3e7aa07685b9de1f791253e7af6d38dde40dc666c552691bf5dbb7d77562a403 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 3882ea46f057ad0370f36aa1504140a7c7ea8f79ca666d9f374c5bc33e117f22 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | cb3b4fc9c5a5dd1465aa53712e209b99f72bc20efa561ee3eb6ef45dbe49f27d | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | e6b7c219f8fe63518706e3c2a08d814f11d41e3f36edf808346758da50e260c0 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | f5085811192b5bda4d2e40514c531c13740c44cb913ebb417f9e08527f4205ce | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 61e461af0d8269320e974579fa79b14c6ea0f4f4fd70541bf321f98abf5d111e | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | ca9aac3ac3e2ec06afa5bf17e96f9ca579c27dcbdc3ea029a7579d41ef6a6c52 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | b558037fe0f217a127ddd88168cafdfe7465f99c4d35347f34429936028d5aac | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| research.evidencia.dados.to-7-orbitas-residuais.v1 | research/evidencias/dados/TO-7-orbitas-residuais.md | ee7c8a93c75f0235b0d2c79acb38162fe2d4f7666e51176d95950b9404a73c2d | DADO DE ENTRADA: T_O das 7 orbitas nos 20 primos (16 de ajuste + 4 cegos) |
| research.historico.evidencias-dados-to-7-orbitas-residuais | research/evidencias/dados/TO-7-orbitas-residuais.log.md | 96bc2a53208a2aaf2c27b11d841cc1e648aa00a8c6872bab9468795a81fd4319 | proveniencia do dado de entrada |
| T-075:outbox:resultado | research/tarefas/T-075/outbox/resultado.md | d2aa9f6543b2467ae48d1e75898e63972592f16b6b2fc507d43ece33afd32344 | precedente medido: formas fechadas das 29 orbitas irmas, transformacao u_C = 2u_T^2 - p, invariante rho |
| T-075:outbox:codigo/verifica.js | research/tarefas/T-075/outbox/codigo/verifica.js | 4ab27420417c54ae74fb3a0b01d5f1fc96f47a7ca800e2842cf6b7a3b46f0fe4 | codigo congelado que reproduz o precedente, com os dados embutidos verbatim |
| T-075:outbox:tabelas/saida_verificacao.txt | research/tarefas/T-075/outbox/tabelas/saida_verificacao.txt | b48bb1436907ceeae51215c7c87e1bcff03c8321343c88ddb6f634dd5204229d | saida congelada do codigo acima, para conferencia |
| OP-419 | research/oportunidades/OP-419-as-7-orbitas-residuais-de-t-074-sao-uma-so-coluna-vezes-7-es.md | d560593dcb340f0868ead673d5a7f571ed22e971226e068a3870d9b520840c08 | achado aberto contra o dado de entrada desta tarefa |
| OP-372 | research/oportunidades/OP-372-t-074-exige-ajuste-em-16-primos-e-4-cegos-e-so-7-colunas-de-.md | d15404c6b675a7a162e905b50de2321aacaa21a6c291587cb148c6ef162da8c7 | historico do obstaculo de montagem e da variante de persistencia escolhida |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-053/outbox/resultado.md | T-053 esta em em_conformidade, nao concluida; artefatoOutboxConcluida de montar-contexto.js so aceita outbox de tarefa concluida, entao a fonte de origem do enunciado desta tarefa nao pode ser congelada. NAO e fonte critica: o enunciado, a base de monomios e os 20 primos estao em tarefa.md e em TO-7-orbitas-residuais.md, e as formas fechadas das 29 estao no resultado de T-075, que esta no bundle. Mesmo portao ja registrado em OP-448 |
| research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv | mesmo portao; alem disso as 7 colunas que ele carrega ja foram conferidas celula a celula contra TO-7-orbitas-residuais.md (49 de 49), que traz as 20 |
| research/tarefas/T-053/outbox/tabelas/hist_sinais_p*.csv | 5.185.649 B em 20 arquivos, 5,19x o teto de 1.000.000 B (OP-372). Sao a entrada bruta da qual T_O foi derivado; T_O ja esta persistido em texto, entao a exclusao nao tira nenhum valor da tabela desta tarefa, so a possibilidade de reconstruir T_O do zero |
| C-074 | entidade registrada em propriedade.md com origem_atual=obsidian; o caminho autoritativo dela e fontes-legadas/brain/REGISTRY.md, que ja entra no bundle como entidade-nucleo SRC-BRAIN-REGISTRY. O dossie em research/evidencias/brain/C-074/evidencia.md nao e autoritativo e pedi-lo daria OWNERSHIP_MISMATCH |
| R-13 | idem: o enunciado retratado esta em fontes-legadas/brain/.research/RETRACTIONS.md e no REGISTRY, os dois entidades-nucleo ja incluidas |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

| caminho | entidades | via | titulo |
|---|---|---|---|
| fontes-legadas/brain/REGISTRY.md | C-074 | portao de precedencia (busca por termo exato) | claim CONFIRMADO: formula fechada c4(P_p) via Somas de Jacobi, polinomial em (p,u) com p = a^2 + b^2 |
| fontes-legadas/brain/.research/RETRACTIONS.md | R-13 | portao de precedencia (busca por termo exato) | retratacao CONFIRMADA: relacao exata em c5(Gamma) era identidade formal em Z[p]; e o sentido de identidade formal que o objetivo desta tarefa invoca |
| research/tarefas/T-075/outbox/resultado.md | T-053, C-074 | portao de precedencia (busca por orbita e por constante) | T-075 (concluida) mediu que as 29 orbitas irmas NAO reduzem a C-074 e exibiu as formas fechadas delas em u_T; a anomalia A1 dela propoe exatamente recomputar T_O nas 7 restantes |
| research/oportunidades/OP-419-as-7-orbitas-residuais-de-t-074-sao-uma-so-coluna-vezes-7-es.md | T-074 | achado aberto contra o dado de entrada | mede que T_O = tamanho da orbita vezes f(p) nas 140 celulas, logo os 7 alvos dao o mesmo veredito |
