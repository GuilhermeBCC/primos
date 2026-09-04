---
id: T-120
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-120
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se POS_A, POS_Q e a intersecao ficarem os tres a no maximo uma grade de distancia dos valores de resolucao 1 casa (isto e, POS_A entre 13 e 15, POS_Q entre 13 e 15, intersecao entre 11 e 13), entao o piso de `0,1 h` nao decide nenhum veredito desta linhagem, a secao 7.1 de RES-T-116 e a de RES-T-118 medem uma coincidencia sem consequencia, e a tarefa **falha** por medir uma sensibilidade que nao existe.
criado_em: 2026-08-27T06:56:45.491Z
atualizado_em: 2026-09-04T18:05:15.882Z
---

# T-120 — refazer o replay das 25 grades com a resolucao de horas() em 3 casas em vez de 1, e medir quantas das 14 sobrevivem sob

## Objetivo

`horas()` arredonda a UMA casa (`Math.round(ms/HORA * 10) / 10`), e esse piso de `0,1 h` e a causa comum medida em RES-T-116 secao 7.1 (11 de 14 argmax de `A` com `min_t s = 0,1`) e em RES-T-118 secao 7.1 (3 de 12 argmax de `Q` com `p25 = 0,1`); a resolucao NAO e dado, e sim uma escolha do instrumento aplicada a duracoes em milissegundos que a cadeia congelada ja contem — recomputar as MESMAS 25 grades e a MESMA cadeia congelada com `horas()` a 3 casas, e reportar POS_A, POS_Q e a intersecao sob a resolucao fina, contra os valores `14`, `14` e `12` medidos na resolucao de 1 casa.

## Instrucoes

Proposta pelo executor de T-118, confirmada por agente-3. Motivo declarado: e o unico teste que ataca a CAUSA em vez de trocar de sintoma, e custa o mesmo replay. RES-T-116 propos `Q` como remedio ao piso; RES-T-118 secao 7.1 mede que `Q` herda o piso sempre que dois de `m <= 5` valores caem nele (regra aritmetica: `p25` cai na posicao `h = (m-1)/4`, logo `h <= 1` para `m <= 5`). Trocar de estatistica move o limiar de quantas observacoes no piso sao precisas; nao remove o piso. O ganho concreto: a cadeia congelada guarda timestamps em milissegundos, entao a resolucao fina NAO precisa de dado novo — muda uma linha do instrumento congelado (`* 10) / 10` para `* 1000) / 1000`) e reroda. O que se perde ao nao fazer: `RES-T-116` (14 de 25), `RES-T-118` (12 de 14) e o proprio `T-119` (a curva do piso) continuam todos condicionados a uma escolha de arredondamento que nunca foi variada, e nenhum deles pode dizer se mede a fila ou a regua. ATENCAO ao montar: o ground truth publicado de 82 celulas e da resolucao de 1 casa e NAO vale como conferencia da resolucao fina — a tarefa tem de reproduzir 82 de 82 na resolucao de 1 casa PRIMEIRO, e so entao trocar a constante, senao nao ha como distinguir efeito de bug. CRITERIO DE MORTE: se POS_A, POS_Q e a intersecao ficarem os tres a no maximo uma grade de distancia dos valores de resolucao 1 casa (isto e, POS_A entre 13 e 15, POS_Q entre 13 e 15, intersecao entre 11 e 13), entao o piso de `0,1 h` nao decide nenhum veredito desta linhagem, a secao 7.1 de RES-T-116 e a de RES-T-118 medem uma coincidencia sem consequencia, e a tarefa **falha** por medir uma sensibilidade que nao existe. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
