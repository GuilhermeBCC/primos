---
id: RES-T-190
tipo_documento: operacao.resultado
estado_documental: em_revisao
criado_em: 2026-09-23
atualizado_em: 2026-09-24
autoria: Guilherme Farias Lima
tarefa_id: T-190
papel: agente-cientifico
ator: codex-ator-c
bundle_id: bundle:5b2b2b2f-6c35-42eb-88ee-6b1c4edf1248
estado_execucao: inconclusivo
rigor: R2
---

# T-190 — amplitude k-livre em escala ampliada

## Hipótese e critério anterior à medição

Hipótese: se o sinal assintótico dos polos em `Re(s)=1/(2k)` dominar os termos de menor escala, então o expoente de amplitude no recorte final tenderá a `1/(2k)` ao ampliar `N`. Predição: entre `N=10^9` e `N=2·10^9`, a inclinação do terço final sobe para `k=3,4` e se aproxima, respectivamente, de `1/6` e `1/8`. Critério de sucesso operacional previsto: subida compatível com o erro da **diferença entre escalas** e estimativas consistentes com os alvos. Critério de morte: o campo `criterio_de_morte` congelado em `bundle/tarefa.md` exige abandonar a hipótese se, após dobrar o maior `N` desta execução, a subida estancar ou reverter fora do erro padrão. A execução calculou apenas erros marginais das inclinações; por isso não quantifica a incerteza da diferença requerida pelo critério. Rigor pretendido: R2, medição própria sem demonstração analítica nem estimador independente da frequência.

## Método e controles

Comando: `C:\Users\guilh\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe -u research/tarefas/T-190/outbox/codigo/expoente-segmentado.py`. A saída integral está em `outbox/tabelas/expoente-segmentado.txt`. O script conta exatamente os inteiros `k`-livres em blocos de 5.000.000 até cada ponto de um grid logarítmico, importa do bundle congelado de T-149 as rotinas de regressão por janelas deslizantes e bootstrap por blocos, e usa `seed=20260915` da rotina congelada. O recorte é o terço final do domínio `log(x)` com limite inferior original `x=10^3`. As larguras testadas são 1,0; 1,5; e a largura 2,0 limitada a um terço da extensão do recorte, segundo a regra do script congelado. O Python bundled usa NumPy 2.3.5 (`python -c "import numpy; print(numpy.__version__)"`).

Antes da primeira medição, o programa exigiu `pi(10000)=1229` e conferiu sua contagem segmentada com a contagem integral de T-149 em `x=10^4,10^5,10^6` para os dois `k`; os asserts passaram e aparecem na saída. Essa conferência exercita o crivo segmentado e os valores de `Q_k`, mas as duas implementações compartilham a definição de `k`-livre. A repetição em `N=10^8`, com a largura original do terço final, devolveu `a_3=0,22253612` e `a_4=0,07403812`, iguais aos valores brutos congelados de T-149 dentro da precisão impressa. As grandezas são inclinações absolutas de uma regressão log-log, não porcentagens.

## Resultado

Os valores abaixo são gerados por `expoente-segmentado.py`, linhas `RESULT` da saída. `a` é inclinação `d log mediana(|E_k|) / d log x`; `SE` é o desvio padrão das inclinações reamostradas por bootstrap. A largura indicada é em unidades de `log(x)`.

| `N` | `k` | largura | `a` | `SE` | IC95 bootstrap | janelas / blocos |
|---:|---:|---:|---:|---:|---:|---:|
| `10^8` | 3 | 1,279 | 0,2225 | 0,1968 | [-0,0665; 0,7210] | 8 / 3 |
| `10^8` | 4 | 1,279 | 0,0740 | 0,0808 | [-0,2016; 0,2996] | 8 / 3 |
| `10^9` | 3 | 1,5 | 0,1437 | 0,0852 | [-0,1570; 0,2747] | 9 / 3 |
| `10^9` | 4 | 1,5 | 0,0690 | 0,0390 | [0,0548; 0,2475] | 9 / 3 |
| `2·10^9` | 3 | 1,5 | 0,1603 | 0,0239 | [0,1058; 0,2418] | 9 / 3 |
| `2·10^9` | 4 | 1,5 | 0,0841 | 0,0398 | [-0,0383; 0,2126] | 9 / 3 |

Do maior `N` inicial ao dobro, `a_3` sobe `0,0166` e `a_4` sobe `0,0152` (diferenças calculadas das linhas `RESULT`, arredondadas). Os `SE` da tabela são **marginais**, calculados separadamente para cada inclinação. Não houve reamostragem conjunta dos domínios aninhados; portanto a significância estatística dessas diferenças não foi estimada. O alvo de `k=3` é `0,1667`; o de `k=4` é `0,1250`. Além disso, `k=3` desce de `0,2225` no baseline T-149 para `0,1437` em `10^9`. A significância dessa queda também não foi estimada. A sequência de estimativas pontuais não é monótona.

Na largura 1,0, os pares `10^9 → 2·10^9` sobem para ambos os `k`: `k=3`, `0,1380 → 0,1654`; `k=4`, `0,0681 → 0,0961`. Na maior largura permitida, `k=3` sobe `0,1380 → 0,1870`, mas `k=4` muda só `0,0602 → 0,0634`. Esses números vêm das respectivas linhas `RESULT` do mesmo script. Essa sensibilidade e os apenas 3 ou 4 blocos de bootstrap impedem afirmar convergência ou refutação.

## Classificação e limite

`inconclusivo`, R2. A cláusula literal de queda das estimativas pontuais ao dobrar `N` não foi observada nas larguras 1,0 e 1,5. Sua qualificação pelo erro padrão não pôde ser avaliada, pois a incerteza da diferença não foi estimada. A sequência inteira inclui reversão pontual de `k=3` entre `10^8` e `10^9`. `PASSOU` não seria confirmação da hipótese, e não há base para promover claim. O recorte muda seu limite inferior quando `N` cresce; a comparação mede o protocolo de T-149, não uma faixa fixa de `x`. O bootstrap reamostra poucas unidades efetivas e seu IC95 é frágil. Não foi feito controle explícito de frequência `gamma_1/k`; o teste usa o módulo do erro agregado como T-149. Não foi feita segunda implementação independente da regressão.

Transferência: sim. A estrutura abstrata é uma inclinação estimada em janelas sobrepostas que parece mudar com o recorte; pode ser testada em outras frentes de erros aritméticos oscilatórios. O custo real aqui foi uma varredura segmentada até `2·10^9` e bootstrap; o risco é confundir mudança de composição do recorte com expoente assintótico. Isso gera hipótese de método, não evidência para outra frente.
