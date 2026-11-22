---
id: RC-T-287
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-287
ator: critico-T287-s1
severidade: menor
estado: aberta
origem: T-287
criado_em: 2026-11-22T20:40:16-03:00
atualizado_em: 2026-11-22T20:40:16-03:00
---

# RC-T-287 — N1 e N2 sustentam-se; cinco ressalvas menores de texto e de congelamento

## Contrato e execução

Prometido (`RES-T-287`): duas notas datadas prontas para aplicar, N1 em C-073 e N2 em C-094, sem tocar enunciado, `estado_epistemico`, `rigor` nem `legado_*`, incorporando os achados maiores 1 e 2 de `RC-T-286`. Critério de morte: a nota afirma mais que `RES-T-286`, `RC-T-286` e `alfa-dois-pontos` sustentam, ou a densidade do script de C-094 não é a do Corolário 1 e a diferença muda o expoente.

Medido por mim, motor Node v26.7.0 e GNU grep 3.0 (sem `-i` e sem `-F`):

- **N1, 1,44.** `25_densidade_nula_3d.py` tem `sha256` `4a825308…fb81` (`sha256sum`, igual ao citado); linha 59 `scales = [10, …, 120]`, linha 66 `alpha` com `densities[-1]` e `densities[3]` (N=120 e N=40): dois pontos. O objeto (x+y+z ≤ N, valoração de Legendre, `p ≤ s`) é o mesmo do `alfa-dois-pontos.js`, lido linha a linha. `node research/labs/crivagem-kummer-altas-dimensoes/experimentos/alfa-dois-pontos.js 360` (1,1 s) e `... 1500` (1 min 43 s): alpha(40,120)=1,4359, 7,4305 % e 1,5343 %, e a série até (500,1500) idêntica à da nota: 1,0933; 1,4021; 1,4359; 1,7839; 1,7007; 1,8017; 1,8299; 1,8006; 1,8151; 2,0391; 2,0005; 2,0782. O (600,1800) = 2,0568 não foi recorrido por mim; fica sobre o `sha256` da saída guardada.
- **N1, decomposição.** A(40)=917 (7,4305 % × C(43,3)=12341) e A(120)=4643 (1,5343 % × 302621): ln(4643/917)/ln 3 = 1,4764 e ln(C(123,3)/C(43,3))/ln 3 = 2,9124; 2,9124 − 1,4764 = 1,436. É identidade, e bate.
- **N2, 0,415.** Recuperei os três blobs por `git cat-file -p`: script 19 (`50f813f2…`), Rota 23 (`314909bf…`) e CSV (`a5e83c13…`). A Rota 23 escreve `D_sf(2^m) ≤ N_4(2^m)/[2^m(2^m+1)/2] = (3/4)^m(1+(m−1)/9)·2/(1+2^−m)` e, dela, `O(ln N · N^{log₂(3/4)}) ≈ O(ln N · N^{-0,415})`; `log₂(4/3)` = 0,415037. O script 19 não tem `polyfit`, `linregress`, `curve_fit`, `np.log`, `math.log`, `erro`, `0.01`, `1e7`: `grep -c -E` dá 0 em 1 arquivo de 165 linhas; controle positivo `total_count|density_sf|bound = ` dá 17 (reproduz `script19-busca.saida.txt`). `node research/tarefas/T-287/outbox/codigo/c094-conferencia.js`: 10/10 linhas do CSV, `N_4` = fórmula e `SF ≤ N_4` para m=1..10, os três blobs com `confere=true`, expoentes locais e OLS iguais aos da nota (1,0436 em m=10; OLS m=1..10 da densidade SF 0,6264). Nenhum ajuste dá 0,415 (OLS da densidade da cota m=1..10: 0,2533). **A leitura "0,415 = `log₂(4/3)`, expoente da base da cota analítica, não medição" é confirmada.**
- **Densidade.** O script usa `rows = 2**m`, `for n in range(rows): for k in range(n+1)`, `density_sf = sf / total`: contagem sobre o triângulo de N(N+1)/2 pares. É o objeto que o Corolário 1 conta, a menos de uma linha. O critério de morte (b) não dispara.
- **Lugar de aplicação.** Nos dois dossiês `grep -n '^## '` dá Limitações na linha 42 e Proveniência na linha 46, `wc -l` 48, `sha256sum` como na nota (`ce792e79…`, `66108f50…`). A posição entre as linhas 44 e 46 é a de `T-233` em C-081 (`## Nota datada …` entre Limitações e Proveniência). A §7 de `FONTES-E-ESCRITA.md` (marcadores de comentário) é de `artigos/` e C-081 não os usa. A nota não toca enunciado, `estado_epistemico`, `rigor`, `tipo_enunciado` nem `legado_*`; a tabela da §4 do resultado os preserva.
- **Achados maiores 1 e 2 de `RC-T-286`.** (1) entrou, e melhor: N1 não diz "pré-assintótico" por palavra, diz o que o 1,44 é (dois pontos, 40 e 120) e que não é o 1,3591; (2) entrou: a definição de densidade está dentro de N2 e o D=2 é atribuído ao Corolário 1, com a frase de que a condição da Proposição não se aplica a C-094.
- **Profundidade (§2.11).** Toda frase sobre Granville–Ramaré leva `[LIDO — enunciado(s), pp. 2–4; provas não lidas]` e a nota diz que o PDF não foi aberto por `T-287`. Baixei o PDF (`sha256` `2fc57e71…ad63`, igual ao citado), mas `pdftotext` devolve texto ilegível (fonte sem mapa de caracteres); **não reconferi o texto do Corolário 1**. A profundidade segue herdada de `RES-T-286` e `RC-T-286`.
- **Autoria e vocabulário.** Nenhuma frase de autoria indevida; `grep -c -i -E 'trivial|óbvi|claramente|consequência direta|basta ver|descobri|percebi'` no resultado dá 0.

## Achados

Nenhum bloqueante, nenhum maior. Cinco menores.

1. **menor, N1, "O que cai" cita `P-008` como não lida, mas ela está no disco.** `grep -n -E '1[.,]44|converg'` em `fontes-legadas/brain/propostas_arquivadas/P-008_densidade_nula_multidimensional/PROPOSTA.md` dá a linha 22 ("o expoente assintótico para trinomiais squarefree converge para α ≈ 1.44") e a 34 ("lei de potência O(N^-1.44)"); a linha 20 diz "A curva ajusta-se a uma lei de potência". A conclusão da nota está certa; o recuo ("a frase é a que a nota do lab lhe atribui") é desnecessário, e a nota diz "Não é ajuste sobre as 12 escalas" sem avisar que `P-008` o descreve como ajuste. Menor conserto: citar a linha 22 de `P-008` e dizer que ela chama de ajuste o que o script faz com dois pontos.
2. **menor, N2, observação sobre `P-012`.** A frase "erro < 0,01" é da seção C-094 (linha 69 de `PROPOSTA.md`); a "N ≤ 10⁷" (linha 76) está num parágrafo conjunto sobre os picos de Riemann da FFT e a densidade, e pode referir-se à FFT. A nota atribui as duas ao C-094 e não diz, no corpo, que só 1 arquivo foi varrido e que a evidência pode estar em outro script (a ressalva existe em `outbox/propostas.md`). Menor conserto: limitar a nota ao "erro < 0,01", dizer que a outra frase é conjunta e acrescentar "só o script 19 foi varrido (1 arquivo, GNU grep 3.0, controle positivo 17)". Fora isso a observação é justa.
3. **menor, N2, "o expoente medido sobe para 1".** Os locais são 0,7605; 0,5646; 0,8505; 0,7596; 0,9564; 1,0436 (m=5..10): não monótonos, e o último passa de 1. É o padrão que N1 declara sobre o 2 e N2 não declara. Menor conserto: "oscila e em m=10 está em 1,0436; seis pontos, N ≤ 1024".
4. **menor, N2, "O(N^-0,415) segue verdadeiro como cota" sem a condição.** A Rota 23 sozinha dá o fator `ln N` (a nota o diz); a cota limpa vem do Corolário 1, lido só no enunciado. Um parágrafo adiante a nota diz que não afirma o limite 1 sem a condição, e este parágrafo não a repete. Também "a diferença n < N contra n ≤ N não muda o expoente" é dito sem a conta (O(1) binomiais squarefree a mais por linha sobre ~τ₇N, e o total muda por fator 1+O(1/N)). Menor conserto: "sob o Corolário 1 como transcrito" em "O que fica de pé" e a conta numa linha.
5. **menor, N2, fontes não congeladas (`FONTES-E-ESCRITA.md` §8, itens 4 e 7).** A nota cita os blobs `50f813f2…` e `314909bf…` por hash **fora de um bundle**; pela §8 os bytes são então a evidência, e a cópia `fontes-tNNN/` com sidecar é da etapa 0 da tarefa que cita. A dívida é de `T-287`, não só de "tarefa que a crie", como diz a proposta 1. Mitiga e não bloqueia: `c094-conferencia.js` recupera por `execFileSync`, confere os três blobs, e eu os recuperei, iguais. A nota abrevia o commit (`329f324e`); a §8 item 7 pede o por extenso, `4dcad5c430476578a5aa6779f8776a7ff8592e62` (o pai, segundo o resultado §3.2). Menor conserto: pôr o hash inteiro em N2 e declarar "não congelado". A conformidade da §8 é do `revisor-integrador`.

## Explicação rival

Para o 1,44: "o expoente real é ~1,44 e a subida a 2 é artefato da escala 3N". Excluída: o mesmo `alfa-dois-pontos.js` dá 2,00 a 2,08 em N ≥ 300, A(N)/N fica limitado em N até 16000 (`RC-T-286`), e a decomposição mostra que o 1,44 vem de A(N)/N ainda crescendo entre 40 e 120. A oscilação de ±0,04 a ±0,08 é descrita, não explicada, e a nota diz isso.
Para o 0,415: "é o ajuste empírico que o REGISTRY e a `P-012` dizem". Excluída: nenhum ajuste dos dados do script dá 0,415 (0,63 a 0,92 na densidade, 0,25 a 0,33 na da cota), e a Rota 23 o deriva em forma fechada. Sobra do rival só que o REGISTRY chamou de "fit" o que é cota; N2 diz isso sem retratar nada.

## O que não caiu

- Critério de morte (a) e (b): não disparam. Reproduzi a série alpha e a decomposição, e a definição de densidade é lida no código.
- A tese de N1 (o 1,44 é inclinação de dois pontos, não ajuste de 12; o mesmo estimador vai a ~2) e a de N2 (0,415 = `log₂(4/3)` da cota, não medida; limite 1 pelo Corolário 1, não pela Proposição).
- Escopo de escrita: enunciado, `estado_epistemico`, `rigor`, `legado_*` e `relacoes` ficam; lugar de inserção correto; `atualizado_em` é o único campo que a nota muda.
- Perguntas 9 e 10: as ausências ("o script não calcula expoente") levam motor, denominador e controle positivo, que reproduzi. A exclusão do script 19, da Rota 23 e do CSV do bundle foi compensada pela leitura por blob e por `c094-conferencia.js`; a exclusão de `P-008` é o achado 1.
- Gate de tautologia: sem fórmula nova sobre quantidade aritmética além de `log₂(4/3)` e da identidade de decomposição, que refiz.

## Oportunidades

- **Proposta 1 (copiar script 19, Rota 23 e CSV em `fontes-tNNN/`): confirmada**, sob o enquadramento do achado 5: é a etapa 0 da §8, e a tarefa que a fizer sana a dívida de `T-287`. Não é motivo para devolver a tarefa.
- **Proposta 2 (`P-012` descreve para C-094 evidência que o script 19 não produz): confirmada**, com o achado 2: a "N ≤ 10⁷" é frase conjunta, e a medição cobriu 1 arquivo.
- Registro: o PDF de Granville–Ramaré não tem camada de texto extraível por `pdftotext` neste ambiente; a releitura do Corolário 1 só se faz visualmente.
