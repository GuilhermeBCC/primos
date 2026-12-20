---
id: RC-T-104-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-104
ator: sub-wf1210-10
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-12-20T16:42:44-03:00
atualizado_em: 2026-12-20T16:42:44-03:00
---

# RC-T-104-r2 — a atribuicao do deslocamento ao residuo 3 via mu confunde troca de estimador (incremento R2 contra razao global R1) com restricao a janelas, e o proprio ponto 1e6 mostra que as janelas nao entram

## Contrato e execução

Julguei a segunda entrega de T-104 (`outbox/resultado.md`, posterior a `RC-T-104`). O objetivo pergunta se o residuo 3 de
`T-096:resultado` §10 (`mu`, `A`, `B` ajustados sobre a faixa inteira, em vez de so sobre as 4 janelas) explica a diferenca entre a
serie restrita e a livre. O criterio de morte pre-registrado (4 pontos dentro de 1e-5) foi aplicado como escrito: 3 de 4 fora, nao
disparou. Isso eu confirmei: recalculei `|dd - restrito|` com `node` sobre `tabela_serie_dd.txt` (1.707e-3, 9.892e-6, 2.407e-3,
2.767e-4). A segunda entrega absorveu os achados 1 e 3 de `RC-T-104`: a secao 3.1 existe e seus numeros batem com o meu recalculo
(`|dd-livre|` 1.707e-3, 5.73e-5, 1.02e-3, 5.51e-4), e a faixa de `mu_R2 - mu_R1` em §5.1 (1.92e-4 a 5.57e-4, 0.150% a 0.440%) bate
com o meu `node` sobre `tabela_coeficientes.txt`. Falta o que segue.

## Achados

1. **maior. §0 e §4 atribuem o deslocamento ao residuo 3 ("ajuste sobre as janelas em vez da faixa inteira"), mas a troca R1 -> R2
   muda o estimador de `mu`, nao so a faixa de amostras.** Lendo `codigo/m2_ec_logdetrend_dd.cpp` linhas 232-252: `mu_R1 = S2 /
   total_p` (razao global desde 0, todos os primos) e `mu_R2 = (last->s2r - first->s2r) / (last->pi_x - first->pi_x)` (inclinacao
   entre a primeira e a ultima amostra da uniao). R2 descarta os primos abaixo de `X_primeira = 503` e acima de `X_ultima` e
   troca razao por incremento de dois extremos. A propria entrega mostra que a 1e6 a restricao de janelas e no-op
   (`amostras_na_uniao=1130` e `[503, 993683]` em `saida_dd_baseline_1e6.txt`) e mesmo assim `mu_R2` difere de `mu_R1` em 0.15% a
   0.21% e o contraste se move 1.707e-3. Logo o efeito de 1e6 e do estimador, e nada nele mede "janelas contra faixa inteira". O
   deslocamento a 1e8 (2.407e-3) tem a mesma origem possivel e a entrega nao separa a parte devida a janelas da parte devida ao
   estimador. O texto "o deslocamento ... e produzido por `mu`, e `mu` e parte do residuo 3 (o ajuste sobre as janelas em vez da
   faixa inteira, R2 contra R1)" e "e atribuivel ao residuo 3" (§0) dizem mais do que o controle sustenta: o controle prova que o
   deslocamento vem de `mu` (versao estimador R2 contra R1), nao que vem da escolha de janelas. Menor conserto: reescrever §0 e §4
   para "o deslocamento vem de `mu`; a leitura R2 e um estimador diferente de R1 (incremento entre extremos contra razao global),
   e o efeito de restringir as amostras as janelas, separado do efeito do estimador, nao foi medido".
2. **maior (o mesmo defeito, lado A e B).** A conclusao "o residuo 3 e nulo via `A` e `B` no LINEAR" sobrevive, e e a parte mais
   forte da entrega: `A` e `B` mudam de 26301.5938 (T-096) para 2661.1909 a 1e8 baseline, e `alpha` LINEAR reproduz T-096 em 12
   digitos (`tabela_controle_muR1.txt`, conferi). Mas §0 a emparelha com "o residuo 3 contribui via `mu`" como se fossem a mesma
   natureza de conclusao. A primeira e medicao que isola janelas (A e B mudam so por janelas); a segunda nao isola janelas. Menor
   conserto: escrever as duas como de forca diferente.
3. **menor. §5.1 "efeito de ordem 1e-3 a 8e-3 no nivel" contra a faixa de §tabela_comparacao.** Os niveis de `tabela_comparacao_t096.txt`
   vao de 4.964e-3 a 8.893e-3 em modulo (8 valores); "1e-3" nao aparece. Menor conserto: "5e-3 a 9e-3".

## Explicação rival

A mais barata para "3 de 4 pontos fora": nao o residuo 3 (janelas), mas o fato de `mu_R2` ser outro estimador. Prova interna: 1e6,
onde janelas = faixa inteira, ja sai FORA por 1.707e-3. A entrega reconhece o ponto e o chama de "leitura R2 de `mu`", mas depois
reabsorve a leitura no residuo 3. Nao foi excluida: exigiria um controle com a razao global de R1 restrita as amostras das janelas
(ou o incremento de R2 sobre a faixa inteira), que a entrega nao tem. Isso e oportunidade, nao condicao deste parecer.

## O que não caiu

O criterio de morte e o veredito de 3 de 4 fora. O aparato (controle `mu = R1` reproduz T-096 em 12 digitos nas 8 corridas; `_repro`
com 0 linhas diferentes em 6 corridas, `saida_diffs.txt`; `total_primos` bate `pi(10^k)`). A secao 3.1 (nao afirma que a restricao
dupla aproxima o livre). A limitacao declarada sobre o modo LOGFIT. A classificacao `passou` com R1 e instrumento. Nada disso exige
refazer medicao: o conserto e de escopo do texto.

## Oportunidades

O controle que falta (razao global restrita as janelas, ou incremento sobre a faixa inteira) separaria janelas de estimador e
responde a pergunta do objetivo para o modo LINEAR. Fica como oportunidade se o integrador aceitar a entrega com escopo reescrito;
nao a registro agora porque ja ha OP aberta ou candidata de mesma linha a verificar pelo planejador.
