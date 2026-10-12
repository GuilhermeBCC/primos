---
id: RC-T-235
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-235
ator: critico-T235-s1
severidade: maior
estado: resolvida
origem: T-235 resultado_entregue
criado_em: 2026-10-11T22:51:46-03:00
atualizado_em: 2026-10-11T22:59:02-03:00
---

# RC-T-235 — Medicao do sucessor cornacchia_v2 sobrevive; recomendacao de troca em compute_ap_fast nao

## Contrato e execução

Prometido: sucessor cai no fallback em <=1% dos 39231 primos p=1 mod 3 (7<=p<=10^6) e coincide com `eisenstein_bf`. Medido: 0 e 0; R2. Reproduzi no scratchpad (`critico-t235/`): `node gera-medicao.js <m2_ec_fast.cpp> cornacchia-sucessor.cpp medicao.cpp` (sha256 da fonte 4a367ad3... confere), `g++ 15.2.0 -O2 -std=c++17`, `medicao.exe 1000000` e `medicao.exe 10000000`: saída idêntica a `tabelas/medicao-1e6.txt` (`diff` sem diferença) e a `medicao-1e7.txt` (única diferença: as linhas `real/user/sys` coladas na tabela). Selftest 12 primos: `selftest_falhas=0`. Lacuna: o contrato é só sobre `cornacchia`; o uso recomendado em `resultado.md` §6 (trocar por `cornacchia_v2` em `compute_ap_fast`) vai além do que foi medido.

## Achados

1. **maior — a troca recomendada em §6 piora a_p em parte dos primos.** `compute_ap_fast` é sensível à ORDEM de (s,t): o laço `if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;` nunca testa `-c[0]`, com `c[0]=2s+t`. O original às vezes devolve s>t (5677 pares ordenados divergentes até 10^6, tabela do executor); `cornacchia_v2` devolve sempre s<=t. Teste meu (`t2.cpp`, scratchpad; `compute_ap_fast` verbatim vs mesma função com `cornacchia_v2`, vs contagem de pontos por força bruta, 1609 primos p=1 mod 3, 13<=p<30000): original correto em 1319, v2 correto em 1330, **regressões (original certo, v2 errado) = 33**, melhorias = 44; exemplo p=3547: original `(58,3)` dá a_p=-64 (correto), v2 `(3,58)` dá `c[0]=64`, `-64` é pulado, retorna 0. Removendo só essa guarda de `-c[0]` (`t3.cpp`), original e v2 ficam ambos em 1605/1609 e regressões = 0: a causa é a guarda do chamador, não o sucessor. O resultado diz que a troca é "nota de uso"; sem aviso, quem a aplicar degrada a_p em ~2% dos primos testados. Menor conserto: acrescentar em §6 que a troca exige também corrigir/revisar a guarda `-c[0]` (ou que v2 não é drop-in), sem exigir experimento novo.
2. **menor — "diverge 0 como par ordenado" é verdade só contra `eisenstein_bf`, não contra o original.** O texto da tarefa e a tabela (A, ORIG) deixam isso claro, mas a frase pode ser lida como "mesma ordem que o código que o chamador usa hoje". Menor conserto: dizer explicitamente que a ordem de referência é a do fallback `eisenstein_bf` (s<=t) e que a do `cornacchia` original difere em 5677 de 39231.
3. **menor — oráculo.** `eisenstein_bf` é verbatim do original, algoritmo independente (busca exaustiva em s), sem código compartilhado com o sucessor; o que compartilham é `rep_ok` (conferência s²+st+t²=p), que é a definição, e a unicidade da representação com 0<=s<=t. Não encontrei defeito; registro porque a unicidade não foi declarada no resultado.

## Explicação rival

Que a "0 de 39231" seja artefato de medir contra o oráculo errado ou de contagem: excluída (reproduzi as contagens; oráculo independente; `rep_invalida=0`). Que o ganho venha só da raiz e não do critério de parada: o executor já declara que não isolou (§5), e isso não afeta a conclusão.

## O que não caiu

Contagens de 10^6 e 10^7 reproduzidas bit a bit. Bordas: p=7 (1,2), p=13 (1,3), p=19 (2,3) e 3 primos 1 mod 3 perto de 2^31 (2147483629, 2147483587, 2147483563) idênticos a `eisenstein_bf`; 3000 primos pseudoaleatórios em [10^6, 2,1·10^9] com 0 falhas, maior não-resíduo cúbico h=19 (`t2.exe`). Sem overflow observado. H-A (os dois consertos literais de OP-893 não bastam: 13082) confere. Lugar de aplicação: `research/evidencias/cornacchia-v2.cpp` ainda não existe (`ls research/evidencias | grep -i cornac` vazio); o arquivo traz bloco `research-meta`; `.log.md`/sidecar ficam com o integrador (conformidade, fora do meu eixo).

## Oportunidades

`compute_ap_fast` descarta `-c[0]` e devolve a_p errado ou 0 em ~18% (1609-1319=290 de 1609 incorretos no teste acima, incluindo 0 espúrios) dos primos testados, independente de cornacchia; registrar como defeito.
