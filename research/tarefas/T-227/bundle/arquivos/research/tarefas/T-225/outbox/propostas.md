---
id: PROP-T-225
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-09
atualizado_em: 2026-10-09
decidido_por: critico-T225-s1
decididas: 5
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### tarefa: Conferir K_crit(97) e a serie K_crit(B) contra j(P_k) publicado (Hajdu-Saradha, Ziller, Costello-Watts)
- decidido_por: critico-T225-s1
- objetivo: obter, com corpo lido, os valores publicados de j(P_k) para k = pi(B) nas escalas medidas pelas bacias CRT (em especial k = 25, B = 97) e decidir se a hipotese aberta "K_crit(97) = 257, falta prova de UNSAT" e o ajuste K_crit ~ 0.43 pi(B)^2 ja estao resolvidos ou contraditos na literatura citada por openai/math 021 (refs. Hajdu-Saradha, Ziller, Costello-Watts)
- morte: a tarefa falha se nenhuma das tres fontes, lida no corpo, publicar j(P_25) ou h(25); se publicar e j(P_25) - 1 = 257, a hipotese aberta do lab perde precedencia; se j(P_25) - 1 != 257, o K_crit(97) >= 257 do CP-SAT fica em conflito com a literatura e vira defeito
- classe: pesquisa
- papel: agente-cientifico
- porque: T-225 classificou O1-d como complementada so porque o excerto de 021a (l.107-123) cita os computos sem dar o valor para k = 25; a classe pode ser perde-precedencia, e isso nao se decide sem o corpo das tres fontes

### oportunidade: Rebaixar "K_crit ~ 0.43 pi(B)^2, escala quadratica, validado analiticamente (Iwaniec 1978)" a ajuste empirico em faixa finita
- decidido_por: critico-T225-s1
- tipo: registro
- porque: complexidade_np_bacias_crt/RESUMO.md:22,37, primos_gaps/RESUMO.md:22 e a celula de C-020 (REGISTRY:116, Frente C) apresentam a escala quadratica como validada analiticamente e atribuida a Iwaniec 1978; openai/math 021 (Teorema 1.1, Lean doc 021: h(k) <= C k^2/(loglog 3k)^2) torna K_crit/pi(B)^2 -> 0, e o proprio manuscrito atribui a Iwaniec a cota k^2 log^2 k, nao 0.43 k^2 (021a.excerto l.77-85). Condicional a correcao de 021; o Lean comparator de 021 cobre o enunciado. Nao fazer = manter no acervo uma "validacao analitica" que a literatura de 2026 contradiz como lei assintotica

### oportunidade: Anotar nos textos do Obj 6 que a faixa sigma > 7/8 e declarada incondicional por openai/math 003 e que Vinogradov-Korobov deixou de ser o termo de comparacao
- decidido_por: critico-T225-s1
- tipo: registro
- porque: brain README Obj 6 (l.83), paper_primorial_dilation.md:14, artigo_final_primorial_dilation.md:230, artigo 05 (main.tex:99) e teoria_rh/RESUMO.md:62 tratam a exclusao de zeros em sigma > 1/2 como condicional ou tem VK como estado da arte; se 003 estiver correto (Lean comparator cobre zeta e Dirichlet 7/8; catalogo com review unchecked), a faixa sigma > 7/8 nao depende mais de hipotese nenhuma do projeto. Sem a anotacao, qualquer texto do Obj 6 que for a publico (DEC-011) apresenta como aberto o que ja foi declarado resolvido. Nao e retratacao: as implicacoes condicionais continuam

### oportunidade: Corolario 1.2 de openai/math 003 (n(p) <= C (log p)^A, raiz quadrada deterministica mod p) contra o que o projeto tem sobre menor nao-residuo
- decidido_por: critico-T225-s1
- tipo: pesquisa
- porque: 003a.excerto l.285-308 declara provar a conjectura de Vinogradov do menor nao-residuo quadratico e um algoritmo deterministico polinomial de raiz quadrada mod p, como corolario de 7/8. Na montagem de T-225 apareceu no disco `research/evidencias/n-menor-nao-residuo.js` (listagem de diretorio, conteudo nao lido); nenhum arquivo sobre menor nao-residuo entrou no bundle, que cobria so os objetivos 1, 5 e 6. Se houver afirmacao do projeto sobre n(p), ela pode estar superada ou perder precedencia, e T-225 nao tem como dizer

### oportunidade: portao-precedencia.js casa "sigma > 1/2" com "sigma = 1/2" porque a normalizacao descarta o comparador
- decidido_por: critico-T225-s1
- tipo: defeito
- classe: nao-classificada
- porque: na montagem de T-225 a consulta "σ > 1/2" devolveu 32 hits, entre eles linhas so com "σ = 1/2" (rh_termometro_espectral.md:36, saida em fontes-t225/portao/t225-portao2.json); a consulta efetiva publicada pela ferramenta e "sigma 1 2" para "σ > 1/2" e para "\sigma > 1/2" (comparador removido). Para presenca isso infla a contagem; para AUSENCIA de afirmacao com desigualdade (">" contra "<" ou "="), o zero ou o hit nao distingue o sentido. Custo de nao corrigir: afirmacao de ausencia ou presenca de "zero em sigma > 1/2" que conta linhas de "sigma = 1/2"

## Decisão de critico-T225-s1 em 2026-10-09

- **criada** `T-226` — Conferir K_crit(97) e a serie K_crit(B) contra j(P_k) publicado (Hajdu-Saradha, Ziller, Costello-Watts)
- **encaminhada** 2 (Rebaixar "K_crit ~ 0.43 pi(B)^2, escala quadratica, validado analiticamente (Iwaniec 1978)" a ajuste empirico em faixa finita): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 3 (Anotar nos textos do Obj 6 que a faixa sigma > 7/8 e declarada incondicional por openai/math 003 e que Vinogradov-Korobov deixou de ser o termo de comparacao): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 4 (Corolario 1.2 de openai/math 003 (n(p) <= C (log p)^A, raiz quadrada deterministica mod p) contra o que o projeto tem sobre menor nao-residuo): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **encaminhada** 5 (portao-precedencia.js casa "sigma > 1/2" com "sigma = 1/2" porque a normalizacao descarta o comparador): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
