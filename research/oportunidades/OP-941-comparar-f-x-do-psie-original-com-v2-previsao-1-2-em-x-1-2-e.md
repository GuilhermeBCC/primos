---
id: OP-941
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: RC-T-266 juizo sobre x=0.5
papel_alvo: agente-cientifico
criado_em: 2026-10-14
atualizado_em: 2026-10-14
---

# OP-941 — Comparar f+(x) do psiE original com v2: previsao 1/2 em x<1/2 e 2/3 em x>=1/2 pelo guarda que nunca testa -c[0]

## Oportunidade

No psiE original, a fração f+(x) de a_p>0 em faixas finas de x=|a_p|/(2*sqrt p) é 1/2 em x<1/2 e 2/3 em x>=1/2 (quatro traços grandes menos -c[0]), enquanto em v2 (sinais corretos) é 1/2 em toda faixa e sem zeros extras com p=1 mod 3.

## Por que vale

RC-T-266 mostrou por álgebra (s,t>=0: (2s+t)^2>=p, (s+2t)^2>=p, (t-s)^2<p; 0 violações em 39231 primos até 10^6) que a fronteira x=1/2 separa os traços grandes do pequeno, e o guarda de compute_ap_fast nunca testa -c[0]. Medido: f+ 0.49981 em x<1/2 e 0.67004 em x>=1/2 (out_perm.txt, linha DESC). A comparação com v2 decide se o viés de sinal é do defeito ou de a_p, e fecha a rival que T-266 deixou aberta. Sem ela, T-266 e T-263 seguem sem atribuição de causa.

## Custo estimado

Ordem de 80 s de parede a 10^8 (T-266 tempos.txt, total parede_s=78) para o original; v2 do mesmo porte ou maior; sem GPU.

## Critério de morte

Previsão pré-registrada antes de rodar: morre se f+ do original em x>=1/2 cair fora de [0.66;0.68] (faixa de +-0.01 em torno de 2/3, escolha minha [juizo], lida de 0.67004 = out_perm.txt DESC, conferido por node -p), ou f+ de v2 em x>=1/2 cair fora de [p2,5;p97,5] da Binomial(n,1/2), ou v2 apresentar zeros extras com p=1 mod 3 acima de 1e3.

## Busca de duplicata

Proposta 1 de T-266/outbox/propostas.md (faixas de 0.01 só no original) cobre a localização mas tem critério de morte sobre números já vistos e não compara v2; esta é diferente por ter predição prévia e v2. Busca em research/oportunidades por "f+" e "x=0.5" não feita com varredura formal; tratar como não conferida.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
