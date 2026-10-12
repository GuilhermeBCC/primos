---
id: montagem:T-239:804a5077-c93c-4389-b5ee-f948ba82b17d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-12
atualizado_em: 2026-10-12
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-239
papel: agente-cientifico
tarefa_sha256: 591071fdc5840bd00521bd525a2b440e63da5a1c2be95decc9e3eaa83d7db3bf
tarefa_contrato_sha256: 3cfb957173dc5a0b3b1ea68e67def54c3c6fa14c75c4bb6e25eb81f10f73bae4
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-239

## Instrucoes

Ordem direta do dono (Guilherme): seguir com as OPs abertas ('pode seguir', 'CONTINUE', 2026-10-11/12). Origem: OP-899 (no bundle); diagnostico em RC-T-235 achado 1 e em T-235/outbox (no bundle). fontes-legadas nao se edita: sucessor na outbox, o integrador coloca em research/evidencias/ (precedente: cornacchia-v2.cpp). g++ existe; python nao. NAO retratar claim: afetado vira proposta em outbox/propostas.md. Scratch SO na pasta temporaria do sistema (os.tmpdir()/t239), nunca no repositorio. Edicao autorizada: somente research/tarefas/T-239/outbox/. Obrigatoria: resultado.md. Opcionais: codigo/*.cpp|js|sh, tabelas/*.txt|csv|json, propostas.md.

### 1. NATUREZA E ESCOPO (montagem por `cientifico-T239-s1`, 2026-10-12, etapa 0)

Duas partes num objetivo so (conserto + auditoria de consumidores). Nao afirma novidade matematica (portao de precedencia nao se aplica: Cornacchia e contagem de pontos sao tecnica publicada). O mesmo ator monta e executa; nao julga a entrega.

### 2. OBJETO (fatos do repositorio na montagem; cada um com o comando)

- `compute_ap_fast` = `m2_ec_fast.cpp` l.96-127 (`git grep -n -F "c[i]==-c[0]" -- fontes-legadas` -> so `m2_ec_fast.cpp:122`; a guarda e `if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;`). Como `c[1]==-c[0]` sempre, o candidato `-c[0]` nunca e testado: se o a_p verdadeiro e `-c[0]`, a funcao devolve outro candidato ou 0. Curva `y^2=x^3+7` (`D=7`), candidatos `c={2s+t,-(2s+t),s+2t,-(s+2t),t-s,-(t-s)}`, teste `[p+1-c]P = O` para UM ponto P.
- `m2_ec_logdetrend.cpp` (copia recuperada em `T-211/outbox/codigo-recuperado/`, no bundle) tem `compute_ap_fast` com a mesma guarda (`git grep -n -E "c\[i\]==" -- research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp` -> l.116). Ele nao esta mais em fontes-legadas, so em git e nessa outbox. Logo o universo de consumidores inclui os dois programas. `m2_ec_psiE.cpp` tem outra `compute_ap_fast` (OP-152) sem esta guarda (`git grep -l -F "c[i]==c[0]" -- fontes-legadas` -> so `m2_ec_fast.cpp`): fora do objeto.
- Diagnostico de partida (NAO verificado por quem monta; e o que a tarefa mede): OP-899 diz 1319 de 1609 antes, 1605 de 1609 com a guarda corrigida (`p = 1 mod 3`, `13 <= p < 30000`), e sensibilidade a ordem de (s,t) de cornacchia. T-091/T-092 (no bundle) ja mediram divergencia entre `compute_ap_fast` e outro motor e citam esta guarda (`T-092/resultado.md`).

### 3. O QUE O EXECUTOR FAZ

Parte A — sucessor e medicao. Antes de medir, escrever hipotese, predicao, criterio de sucesso e de morte (papel §2) e congelar em `outbox/tabelas/preregistro.txt` ANTES da primeira corrida de contagem.
1. Programa de medicao gerado por script (nao copia a mao) a partir da copia congelada de `m2_ec_fast.cpp`: `mulmod/powmod/modinv`, `cornacchia` original e `eisenstein_bf` VERBATIM (l.10-78), `Pt/padd/smul`, `compute_ap_fast` ORIGINAL verbatim (l.96-127) e SUCESSOR `compute_ap_fast_v2` (unica mudanca de logica: guarda `c[i]==-c[0]` removida, i.e. `if(i>0&&c[i]==c[0])continue;`), mais `cornacchia_v2` de `research/evidencias/cornacchia-v2.cpp` (copia em `T-235/outbox/codigo/cornacchia-sucessor.cpp`, bytes identicos a `research/evidencias/cornacchia-v2.cpp`, sha256 82eb6a18f819...; confira la o nome da funcao e o contrato de saida; o gerador `T-235/outbox/codigo/gera-medicao.js` e `main-medicao.inc` estao no bundle como modelo de extracao verbatim). Matriz 2x2: {guarda original, guarda corrigida} x {cornacchia original, cornacchia_v2}. Cada celula chama a mesma logica parametrizada pela funcao de Cornacchia (copia nomeada, sem editar a original).
2. Ground truth no OUTPUT, antes de qualquer contagem (papel §3): `pi(10^6)=78498` por crivo proprio; contagem de primos `p=1 mod 3` com `13<=p<30000` (OP-899 afirma 1609: reproduzir ou reportar o valor medido); verificacao do instrumento de forca bruta: `a_p = p+1-N`, `N = 1 + sum_x (1 + (x^3+7 | p))` com o simbolo de Legendre por TABELA DE QUADRADOS (independente do Euler `powmod` usado no programa), reconferido por Euler em amostra; `|a_p|<=2*sqrt(p)` em todo p; `a_p=0` em todo `p=2 mod 3`; e `a_p` dentro do conjunto `c` em todo `p=1 mod 3` (checagem estrutural da CM). Falhou algo, nada do programa vale.
3. Contagens por celula da matriz, sobre `p=1 mod 3`, `13<=p<30000`: acertos de `a_p` contra forca bruta, erros, e quantos devolvem 0. Tambem uma celula com a ORDEM de (s,t) trocada antes de montar `c` (mede a sensibilidade a ordem declarada em OP-899). Lista dos primos que ainda erram (se houver) e a causa classificada por teste (ex.: ponto P de ordem pequena aceita mais de um candidato; Cornacchia devolveu false e caiu no fallback).
4. Regra de tentativas (pre-registrada): tentativa 1 = so a guarda. Se restar erro, UMA tentativa 2 e permitida, somente se o diagnostico por primo mostrar causa distinta (p.ex. desambiguacao do candidato testando um segundo ponto); entra no relatorio como segunda tentativa, com a lista de primos da tentativa 1. Depois disso, nao itera: registra e propoe.
5. Extensao informativa (nao e criterio): forca bruta ate `p<100000` na celula final; e `S2(X)=sum a_p/sqrt(p)` e `mu=S2/pi(X)` ate `X=10^6` com `compute_ap_fast` original e sucessor, para dar o tamanho do efeito (o programa original acumula `S2` sobre TODOS os primos, `m2_ec_fast.cpp` l.157-200). Tempo so informativo (papel §5, `OP-440`), com `segundos_cpu/segundos_parede`.

Parte B — auditoria dos consumidores (so com o bundle):
6. Lista de candidatos: `research/tarefas/T-239/outbox/tabelas/varredura-consumidores.txt` (no bundle; motor, denominador 21860 rastreados e controle positivo no cabecalho). Para cada artefato abaixo, classificar `afetado | nao-afetado | indeterminado`, com a EVIDENCIA (linha ou comando do documento no bundle). Regra. **afetado** = o artefato publica numero (S2, mu, theta, a_p, divergencia) cujo produtor declarado ou comprovado (comando que compila e roda) e `m2_ec_fast.cpp` ou `m2_ec_logdetrend.cpp` (ambos com a guarda), ou depende diretamente dele (claim cuja evidencia e esse numero). **nao-afetado** = cita ou le o programa (hash, linha, estrutura, comparacao estatica) sem usar a_p calculado por ele, ou usa outro programa. **indeterminado** = o texto nao permite decidir; diga o que faltaria. Nao classifique por nome de arquivo ou proximidade: pelo comando ou pelo trecho.
   Artefatos a classificar (todos no bundle): `resultados_m2_ec_2026-05-14.md`, `resultados_m2_ec_2026-05-16.md`, `resultados_m2_ec_logdetrend_2026-05-17.md`, `resultados_m2_ec_logdetrend_v2_2026-05-17.md`, `verify_r09_wall_resultado.md`; tarefas T-087, T-089, T-090, T-091, T-092, T-093, T-094, T-096, T-097 (resultado.md e scripts) e T-104 (scripts; resultado.md fora do bundle por teto de bytes, ver Exclusoes), T-211, T-235; as linhas C-012 e C-013 de `REGISTRY.md` (l.100-101); e, por TABELA (pelos trechos de `varredura-consumidores.txt`), os demais candidatos de classe `tarefa` e `doc/codigo` listados la. Os espelhos `research/linhagens/psq|ces/*` e `research/tarefas/T-021/outbox/linhagens` herdam a classificacao do original legado que espelham (declare isto, nao reclassifique).
7. TENTE REFUTAR a classificacao `nao-afetado`: para cada uma, procure no bundle declaracao em prosa de que numero do artefato veio da execucao do programa. NAO e permitido declarar uma classificacao como verdade conferida por concordar com a lista.
8. Para cada `afetado`, uma proposta (nao retratacao) em `outbox/propostas.md` via `node research/ferramentas/propor.js iniciar --task-dir research/tarefas/T-239`, com criterio de morte. Claims nao se retratam aqui. C-013 consta retratado/incoerente no cruzamento do manifesto (OP-033, OP-053, OP-294): registre o estado, nao o altere.
9. Entrega: no `resultado.md`, onde o integrador coloca o sucessor (`research/evidencias/m2-ec-fast-v2.cpp` ou nome equivalente, com research-meta e comentario "Sucessor de compute_ap_fast em fontes-legadas/.../m2_ec_fast.cpp"; o executor nao escreve la) e a tabela de classificacao.

### 4. CRITERIO DE MORTE (pre-registrado no front matter da tarefa, transcrito)

Falha se o sucessor errar a_p em mais de 0 primos da faixa contra a forca bruta, ou se a auditoria nao conseguir determinar, para nenhum artefato consumidor, se usou compute_ap_fast (fonte: saidas dos scripts da outbox). Leitura operacional: "erro" = divergencia de `a_p` entre sucessor e forca bruta em qualquer `p=1 mod 3`, `13<=p<30000`, na celula final declarada (guarda corrigida + cornacchia_v2); a segunda alternativa dispara so se TODOS os candidatos ficarem `indeterminado`. Se a tentativa 1 deixar erros (OP-899 preve 4) e a tentativa 2 zerar, o resultado e `passou` com as duas tentativas reportadas; se a tentativa 2 nao zerar, o criterio dispara e o executor entrega `resultado_entregue` declarando que a medicao disparou (nao tenta `falhou`). O criterio de OP-899 ("subir de 1319 para >=1600 de 1609") e reportado a parte.

### 5. LIMITES

Nao ha modelo nulo (nao e estatistica candidata) nem dado aleatorio. A forca bruta cobre ate 30000 (100000 informativo): o sucessor nao fica provado para p maior; `|a_p|<=2sqrt(p)` e pertencimento ao conjunto `c` sao so triagem. Consumidor que nao contem nenhum dos tokens da varredura e invisivel a esta auditoria.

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
| artefato:research/tarefas/T-087/outbox/resultado.md | research/tarefas/T-087/outbox/resultado.md | fae6ec035c4b76b2a7d1746858747b891cd46d99f99609313909d53abf32a0a0 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-087/outbox/codigo/compilar-e-medir.sh | research/tarefas/T-087/outbox/codigo/compilar-e-medir.sh | 6d5fdd86ef68e96fdf2abb72f8e370049abd2293186560ffcd071a9f1eac2d84 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-087/outbox/tabelas/saida_m2_ec_fast.txt | research/tarefas/T-087/outbox/tabelas/saida_m2_ec_fast.txt | eeab5350f93c1ceaa74e2c47ee5122805d14e530923cf8a79addc9b74251f92b | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-089/outbox/resultado.md | research/tarefas/T-089/outbox/resultado.md | 41f002c37a5a741f1233c813965fa0dd9fd257862e9b751bd35fc2da26bdc440 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-089/outbox/codigo/alargar.js | research/tarefas/T-089/outbox/codigo/alargar.js | 7f41310052a8e833ad6fb069b1589b618780e19b9d352f344fdfbcda41f5a84a | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-089/outbox/codigo/compilar-e-rodar.sh | research/tarefas/T-089/outbox/codigo/compilar-e-rodar.sh | 6cda34096a1807b4055ed35c0f2cd95087cfccdcdd1e26d46938f30fb6284e8d | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-090/outbox/resultado.md | research/tarefas/T-090/outbox/resultado.md | 5d4c09553b08685b3d3b30be5fb4ff3adfbdebfbb1525bca1f488ff867f13a3f | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-090/outbox/codigo/decompor-separacao.sh | research/tarefas/T-090/outbox/codigo/decompor-separacao.sh | 297c1d086171c98b75da03666f37d537e019c9c61db2548f535cb18587b6d423 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-091/outbox/resultado.md | research/tarefas/T-091/outbox/resultado.md | 10ef69e6947bed363c931b931ffce5e974c8ef332956a5b2698f2905bdc02a62 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-092/outbox/resultado.md | research/tarefas/T-092/outbox/resultado.md | eaf34b22dce243ec43a4211d5a5a425cd0d477a8c0c7920f39558b7420decc6b | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-092/outbox/codigo/divergencia_ap_escala.cpp | research/tarefas/T-092/outbox/codigo/divergencia_ap_escala.cpp | c1301f7d53310f3bbac215da6368ce8c2a4f970d71b85308462a8578a1129996 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-093/outbox/resultado.md | research/tarefas/T-093/outbox/resultado.md | a28b6c56ee7c55a0e944bc18f615f7373bf85f2afc39d01e23f469683cea7d7e | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-093/outbox/codigo/refinar-minimizador.sh | research/tarefas/T-093/outbox/codigo/refinar-minimizador.sh | d2b8948c51d94e3c78affdd2f4848916062e2bd8bd05f9fd95607c49d3e9aafa | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-094/outbox/codigo/medir-terceira-escala.sh | research/tarefas/T-094/outbox/codigo/medir-terceira-escala.sh | f02f23f45946ac5e59c1b2891c2ff5d2f6420454fb9ef6f0f8e96576ba25a508 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-096/outbox/resultado.md | research/tarefas/T-096/outbox/resultado.md | b9a038e821cd7d563cafbdd25c3b924dfc0e4ea645aaf42bd7112dfef9645cc5 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-096/outbox/codigo/medir-janelas-comuns.sh | research/tarefas/T-096/outbox/codigo/medir-janelas-comuns.sh | 501215d63987882a330f8dee3828d9725f072d04db6dc81064996bdc06fb93f3 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-097/outbox/resultado.md | research/tarefas/T-097/outbox/resultado.md | 442f92efcd292d20970f4fec8f787ecd530a0c2ca6253c565bb6d9ad087b37d4 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-097/outbox/codigo/medir-escalas-intermediarias.sh | research/tarefas/T-097/outbox/codigo/medir-escalas-intermediarias.sh | 331a4f7c2ec4d93edcbf55a7665e0b257698f81b1e10780fa5845aebf1490615 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-104/outbox/codigo/medir-duplamente-restrito.sh | research/tarefas/T-104/outbox/codigo/medir-duplamente-restrito.sh | 07dff45d0f7894dfeb75f7808b9f74fc3fcb9a62f656b03f8938fe32c9fbe115 | consumidor candidato / fonte de proveniencia (ver Instrucoes) | bloqueada |
| artefato:research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a | copia recuperada do git (T-211) de m2_ec_logdetrend.cpp: contem a MESMA compute_ap_fast com a mesma guarda (l.92-116); consumidor candidato |  |
| artefato:research/tarefas/T-235/outbox/resultado.md | research/tarefas/T-235/outbox/resultado.md | 05aeaa5fd033a871dea8391fa5ac4513340759dc89643bb8b69e0c7ff8aa1181 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | 82eb6a18f8195947749a5780808fa0ca638d624c27feb589c979b7eee03dbaa0 | cornacchia_v2 (sucessor de cornacchia, T-235) |  |
| artefato:research/tarefas/T-235/outbox/codigo/gera-medicao.js | research/tarefas/T-235/outbox/codigo/gera-medicao.js | 5358c820b13882c419a3c9d66534b56440f8ca500793593c9342c00aed721cd2 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-235/outbox/codigo/main-medicao.inc | research/tarefas/T-235/outbox/codigo/main-medicao.inc | fec4b9f34cb61490b74bc91e784e39b9bdddc1e473642c146a799fe5d24db991 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| RC-T-235 | research/revisoes/RC-T-235-medicao-do-sucessor-cornacchia-v2-sobrevive-recomendacao-de-.md | 72a3363a0a74bb56b6bb68701a082b718f790a3448b6c0a90fd1eecfaeae4a51 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| OP-899 | research/oportunidades/OP-899-compute-ap-fast-em-m2-ec-fast-cpp-nunca-testa-c-0-e-erra-a-p.md | aaab1be5903e9658fdf6b6a73ec29bd08b275d9548d649269e1820d6455a4e66 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| OP-893 | research/oportunidades/OP-893-m2-ec-fast-cpp-cornacchia-devolve-false-em-33553-de-39231-pr.md | 5ff01125b7f4ff3be25083542ec0e56150b3e6f9e34a39382699a1011961a83a | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | OBJETO: compute_ap_fast (l.96-127), guarda na l.122; cornacchia l.16-66; eisenstein_bf l.68-78 |  |
| artefato:fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-14.md | 3bcd27e773f61a61513d76a78b0ad639e151c5a6ae16daa219c0739edc8fd9c8 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md | d0eaecbc0d3ef217b76c504c9edc4b7449298f9b0f2440013981a95a9eb2e3d3 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md | a05e0051a470d48a2ed6c5e44b0b6802a0500fad8fe10caa23a03d6fe16eda1a | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:fontes-legadas/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md | fontes-legadas/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md | 62a1e2b203458f32eda4da9353ba8fad22d19d2571914f088ab53e36cef34549 | consumidor candidato / fonte de proveniencia (ver Instrucoes) |  |
| artefato:research/tarefas/T-239/outbox/tabelas/varredura-consumidores.txt | research/tarefas/T-239/outbox/tabelas/varredura-consumidores.txt | 40d2d0518703087d4098aa0483e994104044d0a234adba328bb839d349de0018 | varredura regeneravel (script ao lado) dos candidatos a consumidor; fonte da lista de candidatos | montando_contexto |
| artefato:research/tarefas/T-239/outbox/codigo/varredura-consumidores.js | research/tarefas/T-239/outbox/codigo/varredura-consumidores.js | a6e07e066b3849449e9aeee3c75bd773b90233b0759dfe58eafada0271b97624 | script que gera a varredura de candidatos | montando_contexto |

## Exclusoes

| caminho | motivo |
|---|---|
| C-012 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| C-013 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| research/tarefas/T-045, T-049, T-056, T-061, T-066, T-084, T-085, T-088, T-129, T-141, T-173, T-184, T-200, T-214, T-216, T-218, T-229, T-230 (outboxes que so LEEM o programa ou so o citam) | regra de serie (OP-367) e teto de bytes (o nucleo normativo ja consome ~550 kB de 1.000.000); entram apenas pelas linhas de hit em `outbox/tabelas/varredura-consumidores.txt`. Classificar so pelo trecho; `indeterminado` quando o trecho nao basta |
| research/tarefas/T-001 a T-238 nao nomeadas acima | nao contem os tokens da varredura (ou so em classe excluida), ver `outbox/tabelas/varredura-consumidores.txt` |
| tabelas/*.txt brutas de T-087, T-089, T-090, T-093, T-094, T-096, T-097, T-104 (80 kB cada) e T-104/outbox/resultado.md (34 kB; T-104 bloqueada; classificar por varredura e pelos scripts) | saidas brutas; os resultado.md e scripts que as geram entram (exceto T-087 saida_m2_ec_fast.txt, que entra) |
| research/tarefas/T-091/outbox/codigo/divergencia_ap.cpp | teto de bytes; T-092/outbox/codigo/divergencia_ap_escala.cpp e a versao em escala do mesmo motor e T-091/resultado.md descreve o experimento |
| fontes-legadas/brain/propostas_arquivadas/P-009_hecke_eisenstein_m2_scale10/PROPOSTA.md e research/linhagens/prp/PRP-propostas-arquivadas-p-009-hecke-eisenstein-m2-scale10-proposta.md | citam `m2_ec_logdetrend_scale10.cpp` (variante nao presente); entram so pela varredura |
| fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp, m2_ec_detrended.cpp | outras `compute_ap*` sem esta guarda (`git grep -l -F "c[i]==c[0]" -- fontes-legadas` -> so m2_ec_fast.cpp); fora do objeto |
| research/oportunidades/OP-* e research/revisoes/RC-* (exceto OP-893, OP-899, RC-T-235) | pareceres e registros, nao produzem a_p; aparecem na varredura como classe `OP/RC` |
| research/linhagens/psq/*, research/linhagens/ces/CES-verify-r09-wall-resultado.md, research/linhagens/prp/*, research/tarefas/T-021/outbox/linhagens/* | espelhos migrados dos documentos legados incluidos; herdam a classificacao do original |
| research/projecoes/, research/avaliacoes/, research/rodadas/, research/migracao/inventario-bruto/, research/testes/, tarefas/*/bundle, tarefas/*/eventos, *.log.md | vistas geradas, ordens, inventario, testes, copias congeladas de outras tarefas e historicos |
| research/tarefas/T-240 a T-243 e T-239/lease | outras tarefas em paralelo; nao tocadas |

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
| research/oportunidades/OP-153-bundle-congela-o-fonte-de-um-produtor-sem-congelar-provenien.md | C-012 | titulo | OP-153 — bundle congela o fonte de um produtor sem congelar proveniencia: o baseline de ve |
| research/oportunidades/OP-156-o-objetivo-de-t-058-e-o-enunciado-verbatim-de-c-013-claim-re.md | C-013 | titulo | OP-156 — o objetivo de T-058 e o enunciado verbatim de C-013, claim RETRATADO: REGISTRY li |
| research/oportunidades/OP-198-theta-raw-1-200-da-base-de-c-013-e-o-teto-exato-da-grade-de-.md | C-013 | titulo | OP-198 — theta_RAW=1.200 da base de C-013 e o teto exato da grade de find_theta em m2_ec_l |
| research/oportunidades/OP-200-m2-ec-logdetrend-cpp-produziu-os-quatro-theta-de-c-013-sem-c.md | C-013 | titulo | OP-200 — m2_ec_logdetrend.cpp produziu os quatro theta de C-013 sem conferir nenhum valor  |
| research/oportunidades/OP-201-criterio-de-morte-de-t-049-preve-so-claim-vivo-substitui-ou-.md | C-013 | titulo | OP-201 — criterio de morte de T-049 preve so claim vivo (substitui ou convive) e o acervo  |
| research/oportunidades/OP-202-a-convencao-da-coluna-evidencia-do-registry-nunca-foi-escrit.md | C-012 | titulo | OP-202 — a convencao da coluna Evidencia do REGISTRY nunca foi escrita: nas quatro linhas  |
| research/oportunidades/OP-203-o-id-r-14-tem-tres-reivindicantes-distintos-e-nenhum-enactad.md | C-013 | titulo | OP-203 — o ID R-14 tem tres reivindicantes distintos e nenhum enactado: P-017 (preprint co |
| research/oportunidades/OP-294-registry-md-linhas-21-22-listam-c-013-entre-os-claims-retrat.md | C-012, C-013 | titulo | OP-294 — REGISTRY.md linhas 21-22 listam C-013 entre os claims retratados e a linha 101 ma |
| research/oportunidades/OP-297-as-linhas-30-e-61-do-documento-base-de-c-012-pareiam-theta-r.md | C-012 | titulo | OP-297 — as linhas :30 e :61 do documento base de C-012 pareiam theta_raw 0.918 com theta_ |
| research/oportunidades/OP-304-o-documento-que-se-declara-base-de-c-013-registra-linear-0-8.md | C-013 | titulo | OP-304 — o documento que se declara base de C-013 registra LINEAR 0.893 e LOG 0.547 e nao  |
| research/oportunidades/OP-315-c-013-esta-retratado-em-f-02-frontmatter-retracted-c-012-c-0.md | C-013, C-012 | titulo | OP-315 — ENCERRADA COMO DUPLICATA DE OP-136 — C-013 esta retratado em F-02 e o REGISTRY:10 |
| research/oportunidades/OP-834-fronteira-igualdade-x-limiar-de-t-139-e-tipografica-vs-aprox.md | C-013 | titulo | OP-834 — fronteira igualdade x limiar de T-139 e tipografica (= vs aproximadamente; C-013  |
| research/revisoes/RC-T-045-a-entrega-conta-tres-lugares-afirmando-a-retratacao-de-c-013.md | C-013 | titulo | RC-T-045 — a entrega conta tres lugares afirmando a retratacao de C-013 e sao quatro: REGI |
