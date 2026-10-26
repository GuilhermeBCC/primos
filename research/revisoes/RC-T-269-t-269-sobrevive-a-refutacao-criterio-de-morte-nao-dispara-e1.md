---
id: RC-T-269
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-269
ator: critico-T269-s1
severidade: menor
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-10-26T12:48:35-03:00
atualizado_em: 2026-10-26T12:55:01-03:00
---

# RC-T-269 — T-269 sobrevive a refutacao: criterio de morte nao dispara; E1=0 e em grande parte por construcao do laco, o par ordenado e a parte medida

## Contrato e execução

Prometido (tarefa.md e pré-registro): extrair (s',t') da cornacchia original por primo p=1 mod 3 em [5,10^8], cruzar com ao e av, e abandonar a hipótese se E1+E2 passar de 1000; atribuir só se R1-R4 valerem. Conferido por mim: (a) `tr -d '\r' | sha256sum` dos 6 arquivos congelados (preregistro, orig-t269.cpp, cmp-t269.cpp, gera-copias-t269.js, roda-t269.sh, stats-t269.js) bate com `tabelas/congelamento.txt` (6 de 6); (b) `node codigo/stats-t269.js agrega tabelas` sobre `cmp_chunks.txt` e `rec_chunks.txt` da outbox reproduz `stats_t269.txt` byte a byte (`diff` vazio; motor node do ambiente; o C++ não foi recompilado por mim, o agregador sobre as saídas brutas foi); (c) `tr -d '\r' < fontes-legadas/.../m2_ec_psiE.cpp | sha256sum` = 56570a3d..., igual ao do bundle e ao `gera-copias.log`; `gera-copias-t269.js` monta psie_rec.cpp como o corte por bytes da fonte até `int main(int argc, char** argv) {` (main único exigido) mais o driver, então cornacchia, eisenstein_bf e compute_ap_fast são verbatim por construção do gerador; li as linhas 40-140 do original e o driver (sequência cornacchia -> eisenstein_bf sob o mesmo guard inicial de compute_ap_fast): é a mesma chamada. O sentinela 486644 liga-se a T-248 linha 48 (`sed -n 48p` na cópia do bundle: "orig 10^8 = 486644 falhas de a_p devolvidas como 0"), como o resultado declara. Pergunta 9: nenhuma afirmação de ausência/ineditismo externa. Pergunta 10: li `bundle/prova-contexto.md`; não identifiquei fonte excluída que mediria o mesmo por outro caminho.

Respostas aos pontos pedidos:

1. **Âncora do par.** Verbatim: sim (acima). A âncora basta, e é mais forte do que a ressalva do §2 do resultado admite: a troca s'<->t' deixaria CTL2-CTL7 intactos, mas não deixaria A intacto. Com o par trocado, c0' seria s+2t e H = [av = -(2s'+t')] falharia nos zeros; A = 486644 de 486644 só ocorre com a ordem correta. A ordem é testada por H (inferência minha sobre o desenho, não experimento novo).
2. **Tautologia.** Por construção do laço (`m2_ec_psiE.cpp` linhas 130-136, lidas; o único arquivo do diretório legado com `c[i] == -c[0]` por `grep -l -E` é m2_ec_psiE.cpp, na linha 133): com via 1 ou 2 e ponto P achado, o original devolve 0 exatamente quando nenhum c[i] testado anula N*P; o a_p verdadeiro está nas seis classes e só -c0 é pulado (c[1] = -c[0]), logo zero implica a_p = -c0', salvo coincidência de ordem pequena. E1 = 0 é, portanto, em grande parte a leitura do laço, não confirmação independente de mecanismo. O que **não** é por construção: (i) que av (v2) é o a_p verdadeiro nos 486644 zeros: a igualdade av = -(2s'+t') em 486644 de 486644 corrobora v2 e o laço juntos; o oráculo independente de v2 segue sendo o de 25 primos de T-268 (limite declarado no §6); (ii) que nenhum zero vem de outro ramo (P.inf, via 3, cornacchia falha): via 3 = 0 e g_ap_fail_count = 486644 = Z, fato empírico a 10^8; (iii) a ordem do par e a partição g = via (cornacchia só devolve s'>t', eisenstein_bf só s'<=t'), que explica 416622 + 70022; (iv) E2 = 2. "Sustenta, não demonstra" subestima: dado o laço e v2 correto, a equivalência decorre da leitura; a medida valida v2 e a ausência de ramos de falha.
3. **Os 3 sinais trocados que não são E2** (ao = +c1', av = -c1'; p=181, 11833, 3381727). O resultado deixa como "juízo de leitura" e "não foi medido por que o ponto é de ordem pequena". Medi (script em tmpdir, BigInt, primeiro x<200 com rhs resíduo quadrático, ordem por soma iterada): ordem de P = 52 (p=181, x=2), 61 (p=11833, x=1), 487 (p=3381727, x=1), 26 (p=28807, x=1); nos quatro, p+1-a e p+1+a (a = 26, 122, 3409, 260) são múltiplos da ordem. Então N*P = inf para os dois sinais e o primeiro testado devolve (+c1' no índice 2 antes de -c1' no 3). Explicado para os 3 e para 28807. Não computei p=19399069 (p = 1 mod 4, sem Tonelli no meu script).
4. **Erro do pré-registro em P2.** Corrigido com honestidade: o resultado escreve que o parentético estava errado em parte (1 de 4 é E2, 3 caem em D), localiza as células de MAT2 e não altera critério nem a predição numérica (E2 <= 5, medido 2). Conferido contra as linhas MAT2 e LIST de `stats_t269.txt`. Nada a objetar.
5. **Reprodução e pós-hoc.** Hashes e agregador acima. `qui2-t269.js` está declarado como escrito depois do resultado, fora do congelamento, pós-hoc, fora de critério (§0 e §4); a constante 20,515 é digitada e marcada como relato. Declarado como exploratório: sim.
6. **"Transferência: sim".** Não sustentado como escrito: é analogia, sem medida em outro programa. Conferi `m2_ec_fast.cpp` linha 122: `if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;` (mesmo laço, grafia compacta, também usa cornacchia); `m2_ec_detrended.cpp` não tem. A frente existe, mas se a classe zerada ali depende de g da cornacchia dele é desconhecido.

## Achados

1. **menor** — título e §3.3 apresentam "486644 de 486644" como medida que sustenta o mecanismo, mas zero <=> a_p = -c0' é implicação do laço (ponto 2). O resultado reconhece a construção em uma frase, depois do veredito. Menor conserto: separar no §3.3 (a) por construção do laço, (b) corroboração de v2 e ausência de zeros por ramo de falha, (c) medido: ordem do par, g = via, E2 = 2.
2. **menor** — §3.2 diz que não foi medido por que o ponto é de ordem pequena; o ponto 3 mede em 4 de 5 casos (ordens 52, 61, 487, 26). Menor conserto: registrar a medição com comando, ou manter como leitura e não chamá-la de mecanismo.
3. **menor** — "Transferência: sim" (§7) é analogia com risco de falsa analogia declarado. Menor conserto: "hipótese de transferência, não medida", com `m2_ec_fast.cpp` linha 122 como candidato.
4. **menor** — a ressalva de ancoramento do §2 diz que a troca s'<->t' é invisível; é invisível a CTL2-CTL7 mas visível a H (ponto 1). Menor conserto: dizer que H ancora a ordem. Não altera a conclusão.

Nenhum bloqueante. A conclusão (critério de morte não dispara, E1 = 0, E2 = 2, R1-R4, "sustenta" no escopo 10^8, D = 7, m2_ec_psiE.cpp) sobrevive; reduzo a força aparente do "sustenta": a parte nova é o par ordenado e g = via, não E1.

## Explicação rival

A mais barata é a própria leitura do laço: dado v2 correto e P achado, ao = 0 <=> a_p = -c0'. O resultado a incorpora (§3.3), então não contradiz a conclusão; é a conclusão. Rival 2 (par gravado trocado): excluído por H (A = 486644). Rival 3 (v2 errado coincidindo com -(2s'+t')): improvável, v2 deriva por cornacchia_v2 própria e passa Hasse e cm em 5761453 primos (CTL4); limite herdado: oráculo de 25 primos. Rival 4 (E2 e sinais trocados como erro do original): excluído para 4 de 5 pela ordem pequena do ponto.

## O que não caiu

- Critério de morte: E1 + E2 = 0 + 2 = 2 contra 1000, aplicado como escrito. Não dispara.
- CTL1-CTL8 e agregador reproduzido (diff vazio); hashes 6 de 6; funções verbatim.
- P1, P2 (com correção honesta), P3a, P3b, P5, R1-R4.
- Achado lateral 14,15% / 85,85%: `stats_t269.txt` K via|g mostra via 1 = 407649 todos g=1, via 2 = 2472867 todos g=0, via 3 = 0; reproduzido no agregador. O resultado declara não ter medido por que o ramo `min,max` não atua.
- Limites declarados: só 10^8, só D = 7, sem modelo nulo.

## Oportunidades

- Proposta 1 (independência g x classe de v2 por qui-quadrado): **recusada**. O critério de morte (qui-quadrado < 20,5 "em dados regenerados") é vazio no mesmo intervalo, porque primos e g são determinísticos e o 921,9 se reproduz bit a bit; só teria poder em outro intervalo, que a proposta não nomeia; o outro braço ("desvio não comum aos 40 pedaços") não tem limiar. O 921,9 também é pós-hoc e supõe amostra independente num conjunto determinístico.
- Proposta 2 (registro: a cornacchia original tem êxito em 14,15% e sempre devolve s'>t'): **aceita** como registro. A frase sobre tempo do original ser dominado pelo fallback O(sqrt p) é leitura do código, não medida (sem cronometragem por via); registrar como leitura.
