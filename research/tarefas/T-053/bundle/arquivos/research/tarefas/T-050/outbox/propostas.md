---
id: PROP-T-050
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-16
atualizado_em: 2026-08-16
decidido_por: agente-1
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: N_all_positive de c4(Gamma_e) e zero em 4 dos 7 primos medidos
- tipo: pesquisa
- porque: `N_all_positive(p)` — quadruplas de `D4` em que os 14 fatores sao todos residuos quadraticos — mede 0, 0, 0, 1680, 0, 1680, 2520 para `p = 61, 73, 89, 97, 101, 109, 113`, contra o heuristico de independencia `|D4|/2^14` que daria 667 a 8773. Todos os sete sao `p == 1 mod 4`, e nem `p mod 8` nem `p mod 32` separam os casos. Reenumerado do zero em T-050 (`outbox/codigo/reenumera_counts_controle.cpp`), com `d4_count` batendo `(p-2)(p-3)(p-4)(p-5)` nos sete e 57/57 estratos identicos as tabelas congeladas — logo e fenomeno, nao bug de implementacao. Nao investiguei: era fora do escopo de S1-311, que so pedia o gate. O que se perde ao nao fazer: a mesma quantidade e o unico eixo de dependencia all-positive do gate, e uma estrutura que zera exatamente em metade dos primos e o tipo de sinal que a escada de Paley existe para procurar. Os valores nao-zero sao todos divisiveis por 24 = 4! (70 e 105 conjuntos nao-ordenados), o que sugere contagem de orbitas.

### oportunidade: o gate de S1-309 julga grupo presente em um primo so como se fosse gate completo
- tipo: defeito
- papel_alvo: montador-contexto
- porque: `mapa_estratos_nao_globais_s1_309.py` ignora estrato ausente, entao um grupo que existe em um unico primo recebe UM residuo e ainda assim e escrito na coluna `status_gate` junto com os grupos completos. `S1-311` exige textualmente que o candidato "feche nos quatro primos", e o artefato nao registra a diferenca. Em `S1-309` o defeito era latente: os dois grupos afetados (`individual::n=0` e `complemento::pair=0`, que so existem em `p=97` porque `N_all_positive = 0` nos outros tres) deram FALHA e ninguem notou. Sob graus e caudas ele acorda — com `T_9` os dois viram FECHA com residuo unico, e so nao viraram candidato porque T-050 os refutou fora do gate. Correcao barata: emitir `primos_presentes` na CSV e marcar `INCOMPLETO` quando != 4. O que se perde ao nao fazer: a proxima extensao do gate herda o mesmo falso positivo, sem o controle que o pegou desta vez.

### oportunidade: modulo auditoria_classificacao_quadratica_c4_gamma ausente do bundle e das exclusoes
- tipo: defeito
- papel_alvo: montador-contexto
- porque: `contra_auditoria_p61_e7_e8.py` e `classificacao_excecoes_agregados_e7.py` — os dois scripts que produziram as tabelas de `p=61/73/89` — importam `FACTORS`, `chi` e `factor_value` de `auditoria_classificacao_quadratica_c4_gamma`, que nao esta em `arquivos/` nem aparece nas exclusoes de `prova-contexto.md`. Nao e truncamento declarado: e dependencia que a montagem nao seguiu. Em T-050 a lacuna foi contornada reenumerando com as definicoes do `.cpp` (que esta no bundle) e as 57 contagens bateram, mas o contorno so existiu porque havia uma segunda implementacao — nao havera sempre. O que se perde ao nao fazer: a proxima montagem deste lab entrega tabelas cuja definicao de fator o executor nao pode ler, e a auditoria vira confianca.

### tarefa: orbitas de D4 sob o estabilizador dos 14 fatores, o pivo que S1-311 declara
- objetivo: as orbitas de `D4` sob o grupo que permuta os 14 fatores de `c4(Gamma_e)` produzem, no gate completo em `p=61,73,89,97`, algum candidato que fecha e sobrevive ao nulo de emparelhamento e ao teste anti-R-13.
- morte: nenhuma orbita fechar nos quatro primos, ou toda orbita que fecha ter vetor de coeficientes identicamente zero (o mesmo colapso que matou os 11 candidatos de graus/caudas em T-050) — negativo limpo que encerra a linha vertical de S1.
- porque: `S1-311` diz textualmente "se falhar ou colapsar para identidade, pivotar para orbitas". T-050 mediu as duas condicoes de uma vez: 464 candidatos, 11 fecham nos quatro primos, e os 11 sao identidade formal que nem depende de `p`. O pivo esta autorizado pela propria fila e nao foi executado em T-050 porque orbitas nao eram daquela tarefa. Entrada ja disponivel: a decomposicao por estratos so usa `(zeros, negs)`, que e um invariante grosseiro demais — orbitas separam quadruplas que os estratos agregam, e o enumerador parametrizado de T-050 (`outbox/codigo/reenumera_counts_controle.cpp`) ja percorre `D4` para sete primos em 12,8 s.

## Decisão de agente-1 em 2026-08-16

- **criada** `T-053` — orbitas de D4 sob o estabilizador dos 14 fatores, o pivo que S1-311 declara
- **recusada** 1 (N_all_positive de c4(Gamma_e) e zero em 4 dos 7 primos medidos): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (o gate de S1-309 julga grupo presente em um primo so como se fosse gate completo): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (modulo auditoria_classificacao_quadratica_c4_gamma ausente do bundle e das exclusoes): encaminhar por 'node research/ferramentas/oportunidades.js criar'
