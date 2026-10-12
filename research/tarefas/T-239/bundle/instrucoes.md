---
id: bundle:8c757b96-ce76-43a3-af04-19db561df0c9:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:8c757b96-ce76-43a3-af04-19db561df0c9
---

# Instrucoes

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

## Equivalencias de caminhos legados

- `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` -> `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp` (sha256 `4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e`)
- `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md` -> `fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md` (sha256 `d0eaecbc0d3ef217b76c504c9edc4b7449298f9b0f2440013981a95a9eb2e3d3`)
- `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md` -> `fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md` (sha256 `a05e0051a470d48a2ed6c5e44b0b6802a0500fad8fe10caa23a03d6fe16eda1a`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
