---
id: bundle:f5e1e43c-ff06-4b01-af9b-f428953a23bf:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:f5e1e43c-ff06-4b01-af9b-f428953a23bf
---

# Instrucoes

ORIGEM: OP-1066 (aceita pelo planejador sub-plan-p em 2026-12-08). Delta servido: research/labs/clique-maximo-espacos/fronteira.md secao 4, marco 2 (omega(C1000.9) <= 114 certificado, prazo 2027-01-31); a tarefa so tira a condicao H1 do dossie C-114, nao move numero novo. ENTRADAS (referencie no bundle): research/labs/clique-maximo-espacos/cholesky-ieee-sem-higham-2026-12-07.md; research/labs/clique-maximo-espacos/experimentos/cholesky-ieee-cota.js; research/labs/clique-maximo-espacos/experimentos/theta-escala.js (choleskyOk, l. 135-142; tetoTheta); research/labs/clique-maximo-espacos/experimentos/arvore-c1000/ (cholesky-ieee-cota.saida.txt, rodada-alvo115.tsv); OP-1066 e OP-1065. PASSOS: (1) reexecutar cholesky-ieee-cota.js e citar comando, versao do Node, saida e sha256; (2) refazer a prova da secao 3 passo a passo, cada passo escrito, e apontar o primeiro passo que nao fecha, se houver; (3) teste independente de refutacao: em matrizes simetricas pequenas e adversariais (inclusive quase singulares e com escalas extremas) gerar casos em que choleskyOk devolve true e conferir em racional exato (BigInt) que lambda_min(A~) >= -B; declarar quantos casos e a semente; (4) conferir os controles de (E) (Math.sqrt e ausencia de contracao FMA) e declarar o que a amostra nao cobre; (5) tentar abrir por rota extraivel Demmel LAWN 14, Rump-Jeannerod 2014 (SIMAX) e Rump 2006; cada fonte com marcador de leitura (AGENTS.md 2.11); fonte nao aberta e vao de literatura, registre e nao conclua nada que dependa dela; (6) escrever outbox/resultado.md separando definicao, proposicao, prova, evidencia e o que segue condicional (hipotese E: o Node cumpre a ECMA-262). NAO FACA: nao emendar C-114 nem criar C-NNN, nao escrever em research/evidencias/ (isso e do integrador pelo rito da FLUXO secao 12); nao editar o rascunho do lab (so ler; achados vao no outbox); nao afirmar originalidade (AGENTS.md 2.12); nao chamar a proposicao de teorema nem declarar a prova correta (o merito e do revisor-critico); nao afirmar ausencia em fonte sem ter lido o corpo. Todo numero cita o comando que o produziu (AGENTS.md 2.4). Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu e o limite do que afirma, com a conta rederivada e os casos exatos regeneraveis.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Dados transcritos 1 — niveis do TSV, gerado na montagem

Fonte: `research/labs/clique-maximo-espacos/experimentos/arvore-c1000/rodada-alvo115.tsv`, sha256 `d3437aac5d34eb03d3f394c9634fe94efd3a54f37fc3bedef7f2c8ae7141fc29` (bytes do disco; confere com o alvo_sha256 do sidecar). Comando: `node <scratchpad>/tsv.js rodada-alvo115.tsv` (agrupa por `a` e `status`: contagem, minimo e maximo de `m`; script de 6 linhas, sha256 `4e517a0d38d4098a0f3b2825e8b616343233e7689cbed150ddba4a10bd91979d`). Saida integral (coluna 1 = a, coluna 2 = status):

```
linhas de dados 75314 cabecalho chave,m,a,status,dsatur,lambda,iteracoes,ms
112	dsatur nos 15964 m_min 113 m_max 296
112	livre nos 10531 m_min 0 m_max 112
112	theta nos 47819 m_min 253 m_max 771
113	dsatur nos 173 m_min 114 m_max 284
113	falhou nos 11 m_min 829 m_max 836
113	grande nos 77 m_min 810 m_max 874
113	livre nos 120 m_min 0 m_max 113
113	theta nos 619 m_min 269 m_max 809
```

Observacao de montagem, sem interpretar: a=113 tem 11 nos `falhou` (m 829 a 836) e 77 `grande`; a tarefa nao os cobre.

### Dados transcritos 2 — cholesky-ieee-cota.saida.txt, integral

Fonte: `research/labs/clique-maximo-espacos/experimentos/arvore-c1000/cholesky-ieee-cota.saida.txt`, sha256 `1637e306c8870474314138bc447a30a6c5d4481225e45e43189b81517a7bdf62` (bytes do disco, 762 B; confere com o sidecar).

```
TSV rodada-alvo115.tsv: 75314 linhas; nós theta por nível a: a=113: 619 nós, maior |S| 809; a=112: 47819 nós, maior |S| 771
NIVEL a=112 L=113 n=771: t̂=112.999887 d̂=111.999887 folga L−(d̂+1)=1.130000e-4 B(s=2^-53)=7.410742e-9 razão folga/B=1.5248e+4 OK | maior s=2^-k que ainda cobre: k=31
NIVEL a=113 L=114 n=809: t̂=113.999886 d̂=112.999886 folga L−(d̂+1)=1.140000e-4 B(s=2^-53)=8.231095e-9 razão folga/B=1.3850e+4 OK | maior s=2^-k que ainda cobre: k=31
SQRT 200008 valores (expoente de -70 a 19, mais 8 bordas; semente 20261208): 0 fora do arredondamento correto
FMA 5e6 chamadas quentes de a·b − c: 0 resultados fundidos (esperado 0); primeira chamada 0
Node v26.7.0
RESULTADO OK: a folga cobre B em todo nível, e os controles passaram
```

### Dados transcritos 3 — leitura de fontes externas na montagem (2026-12-08), notas em parafrase

A instrucao 5 da tarefa manda abrir as fontes; isso exige rede, que a etapa 1 nao tem. Por isso a leitura foi feita aqui, na etapa 0, e so a parafrase e os hashes entram. PDF baixado por WebFetch (bytes brutos) e texto extraido por `pdftotext -layout`.

- **Rump 2006**, BIT 46:433-452, https://www.tuhh.de/ti3/paper/rump/Ru06c.pdf, sha256 do PDF `68cc0e5fc9ed984f28d6ec8ead8c39dfbe4041f7afae5a80bb8bddcd26764b8e`. Marcador: [LIDO — §1 e §2 ate o Corolario 2.4, incluindo o Teorema 2.3 e sua prova; o restante (secoes 3 em diante) nao foi lido]. Modelo (1.1): fl(a op b) com |delta| <= eps e |eta| <= eta (unidade de underflow 2^-1074) para × e /; sqrt com erro relativo eps; soma e subtracao sem correcao de underflow. Texto declara que todas as operacoes sao calculadas e guardadas em uma so precisao de trabalho, citando o risco de precisao estendida. Teorema 2.3: A simetrica real ou complexa qualquer (nao se supoe semidefinida; underflow permitido); se a Cholesky em ponto flutuante "roda ate o fim" (todas as raizes reais), entao lambda_min(A) > -||Delta(A)||_2, com Delta(A)_ij = gamma_{s(i,j)+2} d_i d_j + M·eta, d_j = ((1 - gamma_jj)^-1 a_jj)^(1/2), M = 3(2n + max a_jj), gamma_k = k·eps/(1 - k·eps), exigindo gamma_jj < 1. Corolario 2.4: subtraindo c >= ||Delta||_2 da diagonal (arredondando para baixo), se a Cholesky roda ate o fim, a matriz e definida positiva.
- **Demmel, LAWN 14 (1989)**, https://wwwuser.gwdguser.de/~parallel/parallelrechner/scalapack/lawns/lawn14.pdf, sha256 `0bfccb05b45a51288aa5a565d48d3adeaf61766ad60022423d97b689ce27f47f`. Marcador: [LIDO — resumo, §2 Algoritmo 2.1, Lema 2.1 e Teorema 2.1, com a extracao de texto ruidosa nas formulas; §3 nao lido]. O Algoritmo 2.1 e declarado para H simetrica definida positiva; o Lema 2.1 limita LL^T = H + E com |E_ij| de ordem (n+1)·eps/(1 - (n+1)·eps)·sqrt(H_ii H_jj), sob essa hipotese; sem tratamento de underflow no trecho lido. A formula exata do Lema 2.1 nao foi confirmada pela extracao.
- **Rump-Jeannerod 2014**, SIMAX 35(2):684-698, doi 10.1137/130927231: [NAO ABERTO — SIAM paywall; sem PDF aberto em tore.tuhh.de nem no site do autor (tentativas: epubs.siam.org via busca, RuJe14.pdf e RuJe13.pdf devolveram HTML, tore.tuhh.de so metadados)]. **VAO DE LITERATURA.** O que existe e uma citacao de segunda mao: Rump, NOLTA 6(1):1-4 (2015), https://www.tuhh.de/ti3/paper/rump/Ru14c.pdf, sha256 `54086dc9b77ca4fae24c2d5cf09bf2d449cf63237d551784223f864bda5c30ad`, [LIDO — resumo e §1, trechos legiveis], cita o resultado como |A - G G^T| <= (n+1)·u·|G||G^T| para a Cholesky calculada, e afirma, **sob a hipotese declarada de que nao ha overflow nem underflow**, que ele vale em qualquer ordem e sem restricao de dimensao. Isso e a citacao de outro artigo, nao a leitura do teorema original.

## Equivalencias de caminhos legados

- `obsidian/brain/ROADMAP.md` -> `fontes-legadas/brain/ROADMAP.md` (sha256 `bd7f1a0a6b8a38e0fd5e0fa797930a054febcb3cfee695a7c3edd0987cb8aa52`)
- `obsidian/brain/shared/teorias/organizacao_teorias_v2.md` -> `fontes-legadas/brain/shared/teorias/organizacao_teorias_v2.md` (sha256 `ecbe84677406e64b4d5d59c2648aa484eab16b24a422b108f4050cd2f9c34c34`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
