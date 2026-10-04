---
id: montagem:T-213:51d9eee8-c19d-4bb5-bb0f-010363acbcdd
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-04
atualizado_em: 2026-10-04
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-213
papel: agente-cientifico
tarefa_sha256: 96234a26ba82e8abac3046af207386c1dc6f6c7f5c020bc7280b5b3be0e73f7c
tarefa_contrato_sha256: 77336bf31de94b4f3e578899aeb3285cbe475287ddd864d3de0e282d3833854a
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-213

## Instrucoes

Origem: research/oportunidades/OP-805-*.md (pesquisa, registrada por agente-1 em 2026-10-02 a partir do achado 1 de RC-T-092-r2). Triada e aceita por planejador-g1 em 2026-10-02; respostas na secao Decisao da OP.

CONTEXTO. RES-T-092 (research/tarefas/T-092/outbox/resultado.md, tarefa `concluida`) fica em R2 porque a Fase 4 (mu contra o oraculo, erros de cada motor contra ground truth) nao foi medida em p <= 10^7 (secoes 0, 3 e 7.3), e a razao escrita e o custo do oraculo: 514,7 s em 10^6. OP-805 mediu em copia isolada, uma execucao de cada: 37,0 s com oraculo e 10,4 s sem, em 10^6; 72,3 s sem oraculo em 10^7. A extrapolacao para 10^7 com oraculo (cerca de 38 min pela lei X^2/ln X) e EXTRAPOLACAO da OP, nao medicao; nada foi rodado em 10^7 com o oraculo ligado.

ENTRADAS, por caminho (conferidas pelo planejador por `sha256sum` em 2026-10-02): research/tarefas/T-091/outbox/codigo/divergencia_ap.cpp (1536011459ea...0e8eaf); research/tarefas/T-092/outbox/codigo/divergencia_ap_escala.cpp (c1301f7d5331...129996); research/tarefas/T-092/outbox/codigo/patch_divergencia_ap.js; research/tarefas/T-092/outbox/tabelas/saida_10e7.txt (segundo RES-T-092 linha 249-250, produzida por `./divap_escala.exe 10000000 100000 0`) e saida_10e6_controle_congelado.txt (linha 226: congelado, oraculo ligado); research/tarefas/T-092/outbox/resultado.md secoes 3, 4, 5 e 7.3. As duas tarefas produtoras estao `concluida`.

O QUE FAZER. (1) Compilar o fonte de T-092 sem alteracao com `g++ -O2 -std=c++17` e registrar versao do compilador e sha256 do fonte. (2) Controle do criterio (2) em 10^6. (3) Antes da corrida longa, registrar a carga da maquina (outros processos de compilacao ou numericos do projeto em execucao) e repetir o registro ao fim: tres agendas autonomas dividem os nucleos, e o mesmo codigo ja rendeu 4,4916x de parede entre sessoes (planejador.md secao 5, OP-440). (4) Rodar `./divap_escala.exe 10000000 100000` com saida para outbox/tabelas/saida_10e7_oraculo.txt, medindo tempo de parede; matar o processo se passar de 4 horas e registrar ate onde chegou. Se o ambiente de execucao nao sustentar processo por esse tempo, lance-o destacado gravando em arquivo e declare como mediu o tempo. (5) `diff` da saida contra saida_10e7.txt, classificando cada linha diferente em: bloco da Fase 4, `tempo total`, ou outra (criterio 3). (6) outbox/resultado.md com a tabela da Fase 4 em 10^7 tal como o instrumento imprime, o tempo de parede, a carga declarada, os comandos, o que NAO foi medido e o limite do que afirma.

NAO FACA. Nao altere nenhum dos fontes nem passe o terceiro argumento (teto ORA_MAX): a proposta com teto e outra medicao. Nao rode em 10^8. Nao edite research/tarefas/T-092/outbox/ nem RES-T-092, e nao declare que a entrega de T-092 passa a R3: rigor de entrega alheia nao e desta tarefa. Nao promova claim, nao classifique, nao escreva em fontes-legadas/ nem em research/evidencias/. Nao interprete os erros dos motores alem do que a tabela imprime sem medicao propria; em particular, se o criterio (1) disparar, o resultado e `nao terminou em 4 h sob a carga declarada` e a frase `a lei X^2/ln X subestima` vai para a secao de leitura, como hipotese. Nao trate OP-806 (bandas, qui-quadrado) nem OP-807 (frases de RES-T-092). Nao deixe processo orfao rodando ao fim da rodada.

Criterio de aceitacao: outbox/tabelas/saida_10e7_oraculo.txt existe com a Fase 4 medida (ou a entrega registra a morte pelo criterio 1 com o tempo e o ponto alcancado); o controle de 10^6 reproduz; o diff contra saida_10e7.txt esta classificado linha a linha; sha256 dos fontes e comando de compilacao publicados; a entrega declara o que mediu, o que nao mediu, a carga da maquina e o limite do que afirma.

## Notas de montagem (agente-3, etapa 0, 2026-10-04)

Estas notas foram escritas ANTES de qualquer execucao desta tarefa. Nada foi compilado nem
rodado na montagem; as unicas medicoes foram `sha256sum`, `wc -c`, `grep` e `diff` sobre
arquivos ja existentes, nomeados abaixo.

1. **Entradas conferidas.** `sha256sum` dos bytes brutos em 2026-10-04: `divergencia_ap.cpp`
   (T-091) = `1536011459ea0ad7b06741eb791d3cdda1214145b6e0b1ecbadf6abbfd0e8eaf` e
   `divergencia_ap_escala.cpp` (T-092) = `c1301f7d53310f3bbac215da6368ce8c2a4f970d71b85308462a8578a1129996`,
   iguais aos dois valores do criterio (4). T-091 e T-092 estao `concluida`
   (`grep estado_operacional` nas duas tarefa.md), logo os artefatos das duas outbox sao imutaveis.
   Os sha256 da tabela de Arquivos abaixo sao os que a ferramenta de montagem calcula (texto
   em LF), e podem diferir do `sha256sum` bruto de arquivo gravado em CRLF.

2. **O compilado e o fonte de T-092 sozinho.** `grep '#include'` em `divergencia_ap_escala.cpp`
   devolve so cabecalhos padrao (`cstdio`, `cstdint`, `cmath`, `cstdlib`, `vector`,
   `algorithm`, `chrono`): ele nao inclui o fonte de T-091. O criterio (4) fala em "dois fontes
   compilados"; para que a frase se aplique sem leitura criativa, compile os dois:
   `g++ -O2 -std=c++17 -o divap.exe divergencia_ap.cpp` e
   `g++ -O2 -std=c++17 -o divap_escala.exe divergencia_ap_escala.cpp`, com o sha256 de cada
   fonte publicado antes de compilar. A copia que voce compila sai de `bundle/arquivos/`;
   confira o sha256 da copia contra os dois valores do criterio (4), nos bytes que voce compila.

3. **CONFLITO REGISTRADO, antes da medicao: o criterio (2) compara saidas de dois binarios
   diferentes.** `saida_10e6_controle_congelado.txt` foi produzida pelo binario CONGELADO de
   T-091 (`./divap.exe 1000000 100000`, RES-T-092 secoes 5.1 e 11; e RC-T-092-r2, tabela de
   reexecucao). O criterio (2) manda comparar contra ela a saida de `./divap_escala.exe 1000000 100000`.
   O fonte de T-092 imprime linhas que o de T-091 nao imprime. Evidencia ja existente no disco,
   medida na montagem por `diff <(tr -d '\r' < saida_3e5_congelado.txt) <(tr -d '\r' < saida_3e5_escala.txt)`
   (as duas congeladas aqui): o diff traz exatamente tres blocos — `2a3` (linha acrescentada
   `oraculo na Fase 2: LIGADO na faixa inteira (ORA_MAX = 300000)`), `7a9` (linha acrescentada
   `pi(10^7)    n/a (fora da faixa rodada)`) e `78c80` (`tempo total`). Nenhuma linha do
   congelado e alterada ou removida; o escala so ACRESCENTA duas linhas.
   **Leitura pre-registrada aqui, antes de rodar 10^6**, para que nao seja escrita depois de ver
   o resultado: o criterio (2) se considera satisfeito se e somente se (a) toda linha de
   `saida_10e6_controle_congelado.txt`, exceto `tempo total`, aparece identica e na mesma ordem
   na saida de `./divap_escala.exe 1000000 100000`, e (b) as unicas linhas acrescentadas sao as
   duas de cabecalho descritas acima, com `ORA_MAX = 1000000`. Qualquer linha alterada ou
   removida, ou qualquer outra linha acrescentada, dispara o criterio (2). A entrega publica o
   `diff` integral e classifica cada bloco. Como controle adicional, NAO substituto: rode
   tambem `./divap.exe 1000000 100000` e publique o `diff` contra o mesmo arquivo (esperado
   pela OP-805 e por RC-T-092-r2: vazio fora de `tempo total` — isso e o que eles registraram,
   nao o que voce deve concluir). Se o revisor entender que a leitura literal do criterio (2)
   dispara com as duas linhas acrescentadas, a entrega tem de ter deixado isso visivel: diga
   na secao de limites que esta leitura e da montagem, nao de `tarefa.md`, e proponha em
   `outbox/propostas.md` uma oportunidade (tipo defeito, papel-alvo planejador) sobre o
   criterio que compara saidas de dois binarios.

4. **Criterio (3) na mesma anatomia.** `saida_10e7.txt` foi produzida com `ORA_MAX = 0`; com
   o oraculo ligado, a linha 3 de cabecalho (`oraculo na Fase 2: ...`) muda por construcao
   (`grep -n ORA_MAX divergencia_ap_escala.cpp`, linhas 275, 276 e 281 do fonte). O criterio (3)
   ja admite isso desde que a entrega nomeie a linha e o porque; nomeie-a pelo fonte.

5. **Tempo e carga.** O teto do criterio (1) e tempo de parede de UM processo, do inicio ao
   fim. Meca-o fora do binario tambem (instante de inicio e de fim registrados pelo shell), alem
   do `tempo total` que o binario imprime. Registre a carga antes e depois (processos
   `g++`/`cc1plus`/`.exe` numericos e `node` em execucao, %CPU e memoria livre), e publique
   `segundos_cpu / segundos_parede` se o ambiente der os dois (papel secao 5, OP-440 congelada).
   Se a corrida passar de 4 h, mate o processo e registre ate onde a saida chegou. Nao deixe
   processo orfao.

6. **Portao de precedencia (papel 0.2): nao aplicavel.** A tarefa nao afirma novidade: mede a
   Fase 4 de um instrumento existente em faixa maior. Nenhuma busca de precedente foi feita, e
   a entrega nao pode afirmar originalidade de nada.

7. **Escopo do que a entrega afirma.** O que a Fase 4 imprimir em 10^7 e saida do instrumento
   congelado, nao resultado sobre curvas elipticas. Nao interprete os erros dos motores alem da
   tabela impressa (tarefa.md, NAO FACA). A entrega de T-092 continua em R2: nao e desta tarefa
   subir o rigor dela.

8. **Outbox.** Obrigatorio: `resultado.md`. Esperado (opcional pelo padrao tipado):
   `tabelas/saida_10e7_oraculo.txt` (a saida integral), `tabelas/saida_10e6_escala_controle.txt`,
   `tabelas/saida_10e6_congelado_controle.txt`, `tabelas/*.txt` de diff e de carga,
   e `propostas.md`. Os binarios e o `divergencias.csv` que o programa grava ficam FORA do
   repositorio (pasta de trabalho temporaria); publique o sha256 e o `wc -l` do `.csv` de 10^7.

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
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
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
| SRC-T-091-DIVERGENCIA-AP-CPP | research/tarefas/T-091/outbox/codigo/divergencia_ap.cpp | 1536011459ea0ad7b06741eb791d3cdda1214145b6e0b1ecbadf6abbfd0e8eaf | o fonte congelado de T-091 (criterio 4); compila divap.exe para o controle adicional da nota 3 |  |
| ART-T-092-COD-ESCALA | research/tarefas/T-092/outbox/codigo/divergencia_ap_escala.cpp | c1301f7d53310f3bbac215da6368ce8c2a4f970d71b85308462a8578a1129996 | O INSTRUMENTO desta tarefa (criterio 4). Compilar sem alteracao |  |
| ART-T-092-COD-PATCH | research/tarefas/T-092/outbox/codigo/patch_divergencia_ap.js | 146ea243d2957187b873bf5b1c17cf3e82b53301740c7e9338e806f0debbc4e3 | o patch que gera o escala a partir do fonte de T-091; entra para que a anatomia das linhas acrescentadas (nota 3) seja conferivel no codigo |  |
| ART-T-092-TAB-10E7 | research/tarefas/T-092/outbox/tabelas/saida_10e7.txt | b2a2f356854f84f028f4aecade7513659578f0de4aeb3bff7af7ada94f27126d | referencia do criterio (3): saida de ./divap_escala.exe 10000000 100000 0 |  |
| ART-T-092-TAB-10E6-CTRL | research/tarefas/T-092/outbox/tabelas/saida_10e6_controle_congelado.txt | f12ea82354d62aad7eb8f2edf8d7b9437f31cb3ccf05f21f2f9e3351c976d05b | referencia do criterio (2): saida do binario congelado de T-091 em 10^6, oraculo ligado, com o bloco da Fase 4 de 10^6 |  |
| ART-T-092-TAB-10E6-SO | research/tarefas/T-092/outbox/tabelas/saida_10e6_sem_oraculo.txt | 27c56b9e0610d16775e066da6b5889f286ac0eb4e800eeb88c2a0bd9dc04b6d1 | saida do escala em 10^6 com ORA_MAX=0: mostra as linhas de cabecalho que o escala acrescenta |  |
| ART-T-092-TAB-3E5-CONG | research/tarefas/T-092/outbox/tabelas/saida_3e5_congelado.txt | 91447bd7aecf7e249f9890c3ca70035ce31d76810c95713c9f29b6d2d15d49cd | metade do diff da nota 3: congelado em 3x10^5 |  |
| ART-T-092-TAB-3E5-ESC | research/tarefas/T-092/outbox/tabelas/saida_3e5_escala.txt | 8000add44b2399cdb5815128aef7426243b8ba8dbeca0a885cd5ac60841b7f2a | outra metade do diff da nota 3: escala em 3x10^5 com oraculo ligado |  |
| RES-T-092 | research/tarefas/T-092/outbox/resultado.md | eaf34b22dce243ec43a4211d5a5a425cd0d477a8c0c7920f39558b7420decc6b | a entrega cuja Fase 4 em 10^7 falta; secoes 0, 3, 4, 5, 7.3 e 11 citadas pela tarefa |  |
| PROP-T-092 | research/tarefas/T-092/outbox/propostas.md | 97f03e7dbfc2347ae85fe9e4e2acd8c1d23dc8e4448cfe1e7fd84b95168a9dea | proposta no 6 (medir com teto ORA_MAX), vizinha desta tarefa e recusada; contra ela se confere que esta medicao e outra |  |
| OP-805 | research/oportunidades/OP-805-o-custo-do-oraculo-que-justificou-nao-medir-a-fase-4-de-t-09.md | 698fb8e1e4bb7f31389fa4640066e10effa033863c17b9007b5767afb65f190e | ORIGEM desta tarefa: tempos de copia isolada (37,0 s, 10,4 s, 72,3 s) e a extrapolacao de 38 min, que e extrapolacao e nao medicao |  |
| RC-T-092-r2 | research/revisoes/RC-T-092-r2-terceira-volta-de-t-092-reexecutada-em-copia-isolada-saida-d.md | 3b6415fae2d2af39ab5d457fd920e3a5a152e108260b8e7f3db00a6b42cdd072 | parecer cujo achado 1 originou OP-805; traz a reexecucao de divap.exe 10^6 contra o controle congelado |  |
| OP-440 | research/oportunidades/OP-440-as-tres-agendas-autonomas-dividem-uma-maquina-de-12-nucleos-.md | 8eb42c1696e3b852bcbc7cad1206330efd0a9703a76d3ba74eea9dbfe511c5d7 | carga concorrente na maquina; fundamenta a nota 5 (tempo de parede e carga declarada) |  |
| OP-436 | research/oportunidades/OP-436-tempo-absoluto-declarado-em-entrega-vira-base-de-planejament.md | dfbf00319e0910539e7e7f31865d2919d04336a8d634adc4a7f49a958e8d2cd3 | tempo absoluto de entrega vira base de planejamento; encerrada; vizinha citada por OP-805 |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-092/outbox/codigo/errata_2026-09-10.js e tabelas/errata_2026-09-10.txt | existem no disco (9.355 B e 3.788 B, wc -c): errata da segunda volta de T-092 sobre frases e contagens de 10^7; nao toca a Fase 4 nem o instrumento |
| research/tarefas/T-092/outbox/codigo/fracao_por_escala.js e tabelas/fracao_por_escala_10e7.txt | existem no disco (3.341 B e 1.342 B): cortes cumulativos da fracao de divergencia por escala; esta tarefa nao mede fracao por escala |
| research/tarefas/T-092/outbox/tabelas/saida_10e6_sem_oraculo_sem_fase1.txt | existe no disco (3.258 B): variante sem Fase 1; nao e referencia de nenhum dos quatro criterios |
| research/tarefas/T-091/outbox/resultado.md, propostas.md, tabelas/saida_divergencia.txt e tabelas/divergencias.csv | existem no disco: entrega de T-091 em 10^6. O que dela importa a esta medicao (o fonte e o controle de 10^6) entra por divergencia_ap.cpp e pelo controle congelado de T-092 |
| research/tarefas/T-091/bundle/ e research/tarefas/T-092/bundle/ | existem no disco: bundles congelados das tarefas produtoras; as fontes que esta tarefa precisa estao congeladas aqui a partir das outbox |
| research/revisoes/RC-T-092-os-numeros-de-t-092-reproduzem-todos-mas-a-entrega-afirma-qu.md e RC-T-091-*.md | existem no disco: pareceres de merito anteriores; julgam a fracao de divergencia, nao o custo do oraculo. RC-T-092-r2 entra |
| research/oportunidades/OP-806-*.md e OP-807-*.md | existem no disco (4.653 B e 4.445 B): bandas/qui-quadrado e frases de RES-T-092; a tarefa proibe trata-las (NAO FACA) |
| research/oportunidades/OP-786, OP-814, OP-815 e OP-818 | chegaram na ordem do despertar por papel_alvo ou por citar artefato; titulos lidos: tratam de escalada de subator, de T-080/T-082 e do papel do curador/planejador. Nenhuma toca o instrumento nem a Fase 4 |
| research/oportunidades/*.log.md e research/revisoes/*.log.md | exclusao em bloco da serie: historico companheiro de cada entidade, rastro de mudancas e nao conteudo |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
