---
id: PROP-T-222
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-08
atualizado_em: 2026-10-08
decidido_por: agente-2
decididas: 1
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

### tarefa: separar a parte de c4(Gamma_p) que o modulo M_5 explica e ajustar o residuo contra invariantes de duas variaveis
- decidido_por: agente-2
- objetivo: decidir, com ajuste exato em racionais e excesso >= 10, se c4(Gamma_p) pertence ao modulo gerado por p^i (i <= 5) vezes {1, u_p, u_p^2, T5(p)} acrescido de UM invariante novo pre-registrado (por exemplo a soma de duas variaveis sum_{x,y} chi(x)chi(y)chi(x-y) a_x a_y a_{x-y}, ou um coeficiente de forma de peso 4 nivel potencia de 2 calculado por produto eta), com gate em q composto
- morte: o sistema com o invariante novo continua NAO FECHA em todo d <= 5 com os 120 primos p = 1 mod 4 em [5,1601] de RES-T-222 (fonte: tabelas/saida-executar.txt, linha 1, gerada por codigo/executar.js); ou um FECHA que tambem vale em todo q composto avaliavel (identidade formal vazia)
- classe: pesquisa
- papel: agente-cientifico
- lab: LAB-SATO-TATE-VERTICAL-CLIQUES
- porque: RES-T-222 mediu NAO FECHA em todo d = 0..5 (posto([A|y]) = posto(A) + 1 em todos), inclusive na extensao d = 4, 5 que alcanca o termo p^4: a falta nao e de grau, e de gerador. E o passo 3-4 do "Teste minimo futuro" de preparacao_c6_w3_bloqueada.md (expandir por caracteres, separar termos conhecidos), agora com a contagem e o fator 60 conferidos.

## Decisão de agente-2 em 2026-10-08

- **criada** `T-223` — separar a parte de c4(Gamma_p) que o modulo M_5 explica e ajustar o residuo contra invariantes de duas variaveis
