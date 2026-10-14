---
id: RC-T-260
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-260
ator: critico-T260-s1
severidade: menor
estado: aberta
origem: revisao critica de T-260
criado_em: 2026-10-14T13:49:44-03:00
atualizado_em: 2026-10-14T13:49:44-03:00
---

# RC-T-260 — v3 igual a forca bruta em 2100 primos ate 1e9 sobrevive a refutacao; ressalvas de escopo (D=7, p<=1e9, sinal)

## Contrato e execução

Prometido: compute_ap_fast_v3 = a_p da contagem O(p) em 2000 primos 1 mod 3 amostrados (seed 20261014) em [4e5,1e9] + 100 de borda; 0 divergencias, 0 abstencoes. Medido por mim (tmpdir, g++ 15.2 MinGW, node):

1. Independencia: lendo teste-v3-escala.cpp, o oraculo (ap_bruta: bitset de quadrados + cubo por diferencas finitas; ap_euler: criterio de Euler por multiplicacao) nao chama nenhum simbolo de v3 (v3_*, ez_*, cornacchia); v3 so entra via #include e a chamada compute_ap_fast_v3 por primo. Os sha256 de research/evidencias/compute-ap-v3.cpp e da copia do bundle sao identicos (e9426b30...), harness eeab483e... e tsv 8c876f23... conferem (sha256sum).
2. Curva: oraculo usa v=cubo+7, v3 declara y^2=x^3+D com T246_D=7 (l.9, l.29-30) e m2_ec_fast_v2.cpp tem D=7 (l.119, l.180). Mesma curva.
3. Amostra: reimplementei o sorteio (mt19937_64 seed 20261014, mesmos estratos, borda disjunta, crivo proprio) em C++ proprio: conjunto regenerado de 2100 primos == conjunto da tsv (igual=1). Ordem: manifesto-montagem.md mtime 09:52:17, harness 09:53:11, tsv/saida 10:57:35 (ls --time-style=full-iso); eventos: contexto_pronto 12:52:26Z antes de executando 12:52:32Z. Pre-registro (criterio, leitura estrita, estado por gate) esta no manifesto anterior ao codigo. Limite: mtime/eventos provam ordem local, nao inviolabilidade.
4. Reproducao: script node sobre a tsv inteira: 2100 linhas, 2100 p distintos, estratos 500x4+100, todos p=1 mod 3, a_bruta==v3 em todas, Hasse a^2<=4p, 4p-a^2=3b^2 inteiro, a!=0: bad=0. Forca bruta propria (tabela de quadrados + mulmod i128, sem reaproveitar codigo do executor) em p=421417, 5092693, 102200533, 999999937: a_p = -1271, -3322, 4985, -47810, todos iguais a tsv (o ultimo levou 5 min com a maquina cheia).
5. Limites declarados em resultado §3 (D=7, p<=1e9, ez_norm i64 com margem ~9x em p^2, amostra nao prova, R2): conferem com o que foi medido.

## Achados

1. (menor) G3 ((4p-a^2)/3 quadrado) e G2 sao invariantes sob a -> -a: nao validam o SINAL do oraculo. O sinal fica ancorado so por a_13=7, a_181=-26 (vindos de T-257/T-246) e pela definicao a_p=-soma chi. Nao altera a conclusao (um erro de sinal no oraculo geraria divergencia em massa com v3, que foi calibrada independentemente), mas o texto nao deveria listar G3 como confronto do sinal. Menor conserto: dizer em resultado §1/§3 que G2/G3 nao testam sinal.
2. (menor) Pre-registro e ordem sustentados por mtime e eventos locais, sem commit anterior a execucao (autocommits). Menor conserto: declarar o limite, como o resultado ja faz para amostra e D.
3. (menor) resultado §3 reconhece que o maior g do laco do nao-cubo (v3_raiz_w) nao foi medido; ausencia de risco medido, nao de risco. Nao altera 2100/2100.
4. (menor) resultado §6 diz que a transferencia para y^2=x^3+Dx e "sim"; nao testada aqui (so D=7, e Dx tem outra estrutura). Menor conserto: reescrever como hipotese.

## Explicação rival

Rival 1: oraculo e v3 compartilham erro (mesma formula errada). Excluido: oraculo e contagem direta O(p), sem v3, com G1 (Euler = bitset em 1609 primos e nos 20 menores de A) e reproduzido por mim com codigo proprio em 4 primos incluindo 999999937. Rival 2: acerto por v3 ser quase sempre um valor de a_p plausivel (Hasse + CM deixam poucos candidatos por p): excluido em parte, v3 nao escolhe entre candidatos (por desenho, sem [N]P=O) e igualdade exata em 2100 primos com a~1e4 torna acerto casual impossivel na pratica. Rival 3: amostra viesada que evita casos dificeis: a amostra regenerada e estratificada com borda; casos como p onde g do nao-cubo e grande sao raros e nao foram forcados (achado 3).

## O que não caiu

A afirmacao central: 2100/2100 iguais, 0 abstencoes, independencia do oraculo, mesma curva, amostra regenerada identica a declarada, gates G2/G3/G4 re-executados sobre a tsv, quatro a_p recomputados por mim (um em 1e9). Nao encontrei contraexemplo nem artefato de implementacao. Isto nao e endosso: e apoio numerico (R2) para D=7 e p<=1e9.

## Oportunidades

Nenhuma nova; o teste com D parametrizado (resultado §6) e de quem propuser, com critério de morte.
