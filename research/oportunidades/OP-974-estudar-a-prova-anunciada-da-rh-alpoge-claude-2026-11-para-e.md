---
id: OP-974
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: research/avaliacoes/estudo-prova-rh-2026-11-22/nota-de-leitura.md
destino: lab
papel_alvo: curador
criado_em: 2026-11-22
atualizado_em: 2026-11-22
---

# OP-974 — Estudar a prova anunciada da RH (Alpoge + Claude 2026-11) para extrair mecanismo que sirva aos labs abertos

## Oportunidade

**Direção do Guilherme (2026-11-22):** estudar a prova para gerar algo mais útil para o projeto.

**Hipótese falseável:** ao menos um mecanismo da prova, isolado e enunciado sozinho, melhora ou prova uma quantidade que já é objeto de um lab aberto, além do que se obtém citando GRH como teorema.

Leitura registrada em [[research/avaliacoes/estudo-prova-rh-2026-11-22/nota-de-leitura.md]]. Condicional à correção da prova de Alpöge + Claude, que este projeto não verificou.

Candidatos de partida [hipótese], nenhum testado contra lab:

- "divisível contra pequeno" com inclinações, contra as somas de valuação de `crivagem-kummer-altas-dimensoes` e `p007-lei-parabolica-r3`;
- o orçamento repetição contra custo (erro x/m + m) como desenho de prova nas mesmas somas;
- o lema de janela p-ádico (polinômio no peso, poucos valores com valuação alta), contra densidade K-free;
- a cola de vários caracteres num só inteiro, contra as somas de caracteres da escada de Paley.

**Primeiro passo:** escolher um candidato, escrever o lema sozinho com hipóteses completas, buscar precedência e testar contra a quantidade do lab.

**Por que ainda não foi explorada:** a fonte saiu em 2026-11-20 e não tem exposição legível, só nota curta e Lean.

## Por que vale

Usar o teorema final dá consequências que qualquer um tira. O ganho próprio, se houver, está em um mecanismo reaproveitado num objeto deste projeto. Sem registro, a leitura e os buracos se perdem.

## Custo estimado

Alto para entender a prova inteira. Médio por candidato: a parte cara é achar a versão usada no Lean entre variantes quase iguais e buscar a precedência. Compilar pede ambiente isolado e não é necessário para o primeiro passo.

## Critério de morte

Morre se, para cada candidato listado, ocorrer um de três: (a) o lema isolado já é clássico e não melhora a quantidade do lab; (b) suas hipóteses não valem no objeto do lab, com contraexemplo ou cálculo; (c) o ganho é igual ao obtido citando só o teorema final. Morre também se a fonte for retratada e nenhum lema isolado sobreviver sozinho.

## Busca de duplicata

`git grep -l -I -E "Alp(ö|o)ge|riemannHypothesis|theta lift" -- research` em 2026-11-22: citações de outros trabalhos, nenhuma oportunidade sobre esta prova. Vizinhas: `OP-022` (ZETA23, outro resultado), `OP-876` (release openai/math), `OP-692` (escolha de alvo do milênio, não estudo de método).

## Andamento (2026-11-22, arquiteto, em chat)

Candidato "lema de janela p-ádico" contra `crivagem-kummer-altas-dimensoes`: **morto pelo critério (a)**; não melhora a quantidade do lab. A busca de precedência que ele exigiu rendeu, sem usar a prova da RH, um corolário de Granville–Ramaré 1996 para o expoente squarefree. Registro: [[research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md]]. Os outros candidatos seguem sem teste.

Candidato "somas de valuação" contra `p007-lei-parabolica-r3` (2026-11-23): a forma do brinquedo ASK0 (soma de log p contra função de x/p^i) sugeriu tratar o ruído de Kummer como integral de Mellin. Saiu uma forma fechada candidata para C_inf(θ) e para multinomiais, com testes fora da amostra e revisão adversarial: [[research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md]], levada à barra por OP-981. **Nada da prova é usado**, só o teorema dos números primos: como no caso de Kummer, o ganho veio da leitura, não do mecanismo. Pelo critério (c) desta OP, o candidato não conta como mecanismo da prova.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
