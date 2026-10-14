---
id: RC-T-258
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-258
ator: critico-T258-s1
severidade: menor
estado: aberta
origem: T-258
criado_em: 2026-10-14T13:48:10-03:00
atualizado_em: 2026-10-14T13:48:10-03:00
---

# RC-T-258 — T-258 sobrevive a refutacao; ressalvas de escopo e registro

## Contrato e execução

Prometido (criterio de morte de T-258): f_min para 80% de deteccao em theta_psiE a 10^8 na grade {0; 0,01; 0,02; 0,05; 0,10; 0,20}, M>=1000; morte se f_min > 0,10. Medido: f_min = 0,01 (fracao 0,9990), M=2000; 0,005 na grade refinada. O criterio de morte nao dispara. A lacuna entre prometido e medido e pequena e declarada: o resultado vale para UM alternativo (vies uniforme, sinais independentes, mesma f para todo p).

Conferido por mim, com comando:
- `node codigo/stats-t258.js <stats_t256.txt> out_poder_A.txt out_poder_B.txt out_poder_C.txt` rodado com node local (v26.7.0), saida redirecionada para tmpdir: `diff` contra `tabelas/stats_t258.txt` vazio (IGUAL). Denominador: 3 arquivos out_poder, M=2000 por f. Linhas G2 (6 theta e 2 R2 de v2 contra T-248, OK), G5 (f=0 contra o FIX de T-256 a 4 casas nas 6 celulas, OK), G3 (pior |z| = 1,556 em f=0,2, linha 43 de stats_t258.txt, conferida por grep -n) e `CRITERIO DE MORTE` (f_min = 0.01) reproduzidas. Controle positivo: G2 e G5 reencontram valores conhecidos pelo mesmo caminho.
- sha256 (LF, `tr -d '\r' | sha256sum`) de preregistro.txt e dos 4 arquivos de codigo = os de `congelamento.txt`. A linha de sinal em `nulo-t258.cpp` (l.146: `bit = ((u >> 11) < THR) || (u & 1)`, THR = floor(f*2^53)) implementa P(+) = (1+f)/2 e, em f=0, `u&1` como o FIX.

## Achados

1. (menor) Escopo de "exclui". `resultado.md` §6.4 escreve que "compativel com o nulo" em T-256 "exclui vies uniforme maior que 0,005". O medido e poder >= 80% (nao 100%) a nivel 5% bilateral por celula, para uma unica realizacao real. "Exclui" supera isso. Menor conserto: trocar por "teria detectado em >= 80% das replicas" (a frase de §0/§4 ja esta correta; so §6.4 exagera).
2. (menor) Horario. `congelamento.txt` declara 12:53:19Z; o mtime do arquivo e 09:53:35 -03 (12:53:35Z), igual ao de `gera-copias.log`, isto e, a linha de hash de psie_pod.cpp foi acrescentada apos a geracao da copia (o proprio texto diz isso). O sha256 do preregistro bate. Menor conserto: nota de que 12:53:19Z e o horario do preregistro, nao do ultimo write.
3. (menor) `bundle/prova-contexto.md` tem `## Exclusoes` vazia; as exclusoes reais estao so em `manifesto-montagem.md` (resultado §1 declara). Pergunta 10: nenhuma exclusao muda a conclusao. T-259 usa |a_p| do compute_ap original (outro objeto); T-262 mede potencia de theta_lin (outra estatistica); T-255/T-257 sao outros programas; T-256/out_nulo.txt e coberto por stats_t256.txt (G5 reproduz a 4 casas); T-252/T-248 cobertos por resumo.tsv (G2). Nao bloqueante; o defeito de registro e de conformidade.

## Explicação rival

(a) Artefato do gerador de vies: afastado por G3 e pela identidade bit a bit em f=0 (G5). (b) Deteccao por mudanca de escala e nao de inclinacao: a mudanca de modelo e uma linha e f=0 reproduz T-256; S1 final medio ~ f*sum|a_p| (G3). (c) Numeros aleatorios comuns inflando a curva: afeta a independencia entre pontos, nao a fracao por f; declarado em §6.3. (d) Teste bilateral em vez de unilateral: conservador, declarado. Nenhuma rival mais barata foi encontrada.

## O que não caiu

- Ponto 4 (lease): a corrida com a tarefa em `reivindicada` e defeito de CONFORMIDADE, nao de merito. O pre-registro anterior a corrida segue verdadeiro por evidencia independente do estado da tarefa: o sha256 do preregistro bate com o congelamento; o commit `1add020a` (2026-10-14 10:06:59 -03) ja contem preregistro.txt com o mesmo sha256 (`git show 1add020a:research/tarefas/T-258/outbox/tabelas/preregistro.txt | tr -d '\r' | sha256sum`), enquanto out_poder_A/B/C tem mtime 10:11:26 e so entram no git em `fd6157f4`. O evento 6 declara o atraso sem esconder. Quem julga o rito e o integrador.
- Ponto 2: o refinamento {0,0001..0,005} esta no preregistro congelado, declarado antes da curva e ligado a P1; o f_min da grade da tarefa (0,01) fecha o criterio de morte e e reportado separado do da grade completa (0,005). Nao ha reinterpretacao de criterio.
- Ponto 1: titulo e §6.4 escopam o resultado ao vies uniforme independente; §6.2-6.3 dizem que S1_real/sum|a_p| nao e estimativa de f e que correlacao entre primos e vies dependente de p nao foram medidos. A conclusao "poder >= 80% a partir de f entre 0,002 e 0,005; sem poder abaixo de ~0,002" sobrevive; nao diz nada sobre o Hecke real e nao o afirma (salvo o "exclui" do achado 1). A proposta em propostas.md ja cobre p>10^7 e correlacao.
- Predicoes P1-P3 relatadas com a ressalva honesta sobre P1.

## Oportunidades

- Texto que cite "compativel com o nulo" de T-256 deve carregar o escopo "vies uniforme, f > 0,005 teria sido detectado com poder 80%" [juizo; nao mapeado a uma entidade].
- O defeito de lease (5 min) ja foi registrado pelo executor em propostas.md; confirmo so que afeta o rito, nao a medicao.
