---
id: OP-939
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-263 via RC-T-263
papel_alvo: planejador
criado_em: 2026-10-14
atualizado_em: 2026-10-14
---

# OP-939 — T-263 concluida com tres ressalvas de redacao: qualquer vies positivo, nivel de S1 fora do 0 e P estimado dos dados

## Oportunidade

Registro: RC-T-263 (menor) deixou tres achados de redacao que nao devolvem T-263 e nao tem outro lugar. (1) `outbox/resultado.md` 6.1 escreve que um nulo com "qualquer vies positivo" tem soma dominada pelo termo de media; o medido e so P=0.5 (mediana 1.04, G5) e P=0.6017/0.6241 (~1.50), e o termo (2P-1)*Sum|a| iguala o sd do ruido em 2P-1 = 7.8e-4, entao "qualquer" e falso perto de P=1/2. (2) P=pos/(pos+neg) vem dos dados do proprio original: declarado, direcao favorece "dentro", incerteza amostral de P ~3.2e-4. (3) o par. 0 de resultado.md diz "compativel" sem a razao 1.2197 de nivel de S1 (real/esperado) que so aparece no 6; o 59.9 sd e erro de nivel determinístico sobre ruido pequeno, a quantidade substantiva e a razao.

## Por que vale

Quem cita T-263 so pelo 0 sai com "compativel" sem saber que o mesmo nulo erra o nivel da soma bruta em 22%, e repete "qualquer vies positivo" como se medido. Fontes: RC-T-263 achados 1 a 3; conferencia do integrador-T263-s1: `sha256sum` dos cinco arquivos congelados (tr -d CR) = os de `tabelas/congelamento.txt`.

## Custo estimado

Nota de uma linha por item; nenhuma remedicao. A outbox de T-263 e entrega congelada: nao foi editada pelo integrador. O item 1 e medido por T-265 (varredura de P).

## Critério de morte

Morre se algum documento posterior a T-263 ja carrega o escopo (viés acima de ~7.8e-4 em 2P-1; razao 1.2197) ao citar T-263: nao medido pelo integrador.

## Busca de duplicata

`grep -l -E "T-263" research/oportunidades/OP-*.md` (integrador-T263-s1, GNU grep do Git Bash, sem -i -F) antes de criar esta OP: zero arquivos, mesma varredura sobre OP-*.md; controle positivo: o mesmo comando com "T-258" reencontrou OP-937 e OP-938. T-265 e T-266 (criadas pelo critico das propostas 1 e 2) existem e nao tem OP associada.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
