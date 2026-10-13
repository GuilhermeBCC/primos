---
id: RC-T-241
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-241
ator: critico-T241-s1
severidade: maior
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-10-12T20:58:47-03:00
atualizado_em: 2026-10-13T12:42:59-03:00
---

# RC-T-241 — T-241 sobrevive; dois ajustes de escopo: formulacao do lab vem do artigo e nao de Bacias, e o comentario LaTeX nao rotula as duas atribuicoes como inferidas

## Contrato e execução

Prometido: associar (ou não) o 1200 s do draft e o 4 h do lab a corridas, com o grau de cada associação; registrar Hagedorn 2009 como fecho do vão de T-226. Medido: `node research/tarefas/T-241/outbox/codigo/verifica-t241.js` reexecutado por mim, `falhas: 0`, saída idêntica byte a byte a `outbox/tabelas/verifica-t241.txt` (`diff`, "IGUAL"). A entrega se declara R1, `passou`, associação INFERIDA; o rótulo é honesto. Lacuna: ver achados.

## Achados

**1. (maior) A formulação "8 threads, one-hot, phi_2 = 0" é atribuída ao "experimento do lab" de Bacias, mas Bacias §14 (Experimento 10, l.594-613; K=255 9 s, K=256 670 s, K=257 713 s, lidos por mim com sed -n 596,612p) não a contém.** Comando: `grep -n -E "thread|one-hot|phi_2|phi2|ortools|OR-Tools"` sobre `bundle/.../primos_gaps/Bacias Compostas Induzidas por CRT.md` devolve 0 linhas (o próprio texto diz só "solver CP-SAT", B=97, tabela K=255..258). A formulação vem do **artigo da Frente G** (Experimento 9, l.269-271), texto posterior que repete a mesma tabela. O bloco LaTeX (nota 1) diz "4 h is the limit reported for the lab experiment (8 threads, one-hot ..., phi_2 fixed to 0), the model of solver_bs_multi.py", o que funde duas fontes e sugere que o relato do lab descreve o modelo. Além disso `solver_bs_multi.py` mira B=101..109 com 300 s (não B=97, não K=258): a semelhança é de formulação, não de uso. Menor conserto: no comentário LaTeX e nos PSQ, escrever que a formulação vem do artigo da Frente G (l.271), que Bacias não a descreve, e que a ligação ao script é por semelhança.

**2. (maior) O bloco LaTeX afirma as duas atribuições em voz direta; o rótulo "inferência" aparece só numa frase final e a explicação rival H1' não aparece no draft.** "1200 s is timeout_sec=1200 ... of orquestrador" e "4 h is ... the model of solver_bs_multi.py" são frases de identidade; a hipótese rival (a legenda tomou o 1200 s do orquestrador para descrever um K = 258 que veio da corrida de 4 h; `RESUMO.md` da mesma Frente C, l.24, diz 4 h) está só em `nota-datada.md` e nos PSQ. O draft é o texto que um leitor de artigo verá. Menor conserto: no comentário `%`, trocar as duas frases para "is, by code constant (inferred)" e "is, by text and similarity (inferred)" e citar H1' numa linha. O texto dos PSQ já está correto.

**3. (menor) Escopo da ausência de log é um commit.** A varredura S1-S5 é sobre a árvore de `4dcad5c4`; um log apagado antes disso passaria. Fechei eu: `git log --all --name-only --format= -- '*complexidade_np_bacias_crt*' '*primos_gaps*'` (Git 2.47.1, 'grep -E' sem -F), filtrado por `-v '\.(md|tex|py|cpp)$'`, devolve 0 caminhos em toda a história; `git log --all --name-only | grep -E -i 'curva_transicao|bs_multi|orquestrador'` reencontra só os dois scripts (controle positivo) e nenhum CSV/log. Ausência confirmada na história inteira. Menor conserto: a nota dizer "história inteira" ou manter "árvore de 4dcad5c4" sem generalizar (as relações de encerramento dizem "nenhum log existe no git", o que a minha checagem sustenta).

**4. (menor) Numeração de experimento.** O mesmo experimento é "Experimento 10" em Bacias e "Experiment 9" no artigo da Frente G (as tabelas coincidem: 255=9 s, 256=670 s, 257=713 s). O bloco LaTeX cita os dois números sem dizer que são o mesmo experimento. Conserto: uma frase.

## Explicação rival

H1' (a legenda do draft tomou a constante do orquestrador para um K = 258 que veio da corrida de 4 h) está declarada pelo executor e não é excluída; eu também não a excluo. Contra H1': a tabela do draft traz UNSAT em K_crit+1 para B de 13 a 71, saída de um script que varre K monotonicamente com tempo limite, compatível com o orquestrador (`start_K` por B, para no primeiro TIMEOUT). Isso favorece H1 sem decidir. A entrega não diz que decide.

## O que não caiu

- `verifica-t241.js` reproduz (acima). Ausência de log: motor Git 2.47.1, denominador 13512 caminhos, controle positivo presente, e minha varredura da história inteira concorda (achado 3).
- Critério de morte da **tarefa**, lido no texto literal de `tarefa.md`: "nenhum registro de execucao do projeto permitir associar algum dos dois limites a uma corrida concreta". "Registro de execução do projeto" não restringe a log: a tabela do Experimento 10 (K, status, tempo, B = 97) é o registro do projeto de uma corrida identificada pelo próprio lab, e o critério pede associar **algum** dos dois limites. O 4 h associa-se a essa corrida por relato; o 1200 s não tem registro, só constante. O critério **não dispara**. A leitura foi declarada em `bundle/instrucoes.md` §4 antes do resultado (bundle congelado, hash no `prova-contexto.md`), e o executor registrou a bifurcação ("se só log contar, vira falhou"). Fragilidade que mantenho visível: a parte do 1200 s e a identificação de qual corrida produziu o K = 258 **do draft** ficam sem registro; é por isso que o veredito é `passou` com associação inferida, não identificação.
- Critérios de morte de OP-904 e OP-905 não atingidos: coerente com o que li; a varredura de OP-905 é relato de segunda mão e está rotulada assim.
- Hagedorn 2009: profundidade `[LIDO — texto completo de cópia do Internet Archive, sem conferência byte a byte com o ams.org]` ao lado da afirmação; sem afirmação de prioridade absoluta; sem afirmar que a Frente G leu Hagedorn (cita-o em l.317, 358, 376, 383-384, conferido por `verifica-t241.js` seção F). Não encontrei afirmação de ausência sem profundidade.

## Alerta (não é prova) — sobreposição com a T-240

`T-240/outbox/propostas.md` cria `T-244`, que aplica nota no **mesmo draft** (linhas 23, 76, 190) e nos **dois RESUMO** (primos_gaps, complexidade) PSQ, mais errata das notas de T-232. Conflitos mecânicos prováveis com a nota 1 e a nota 2 da T-241: (a) ambas criam `draft_artigo_fase1.tex.log.md` (T-241 como entrada 1 `criacao`, digest `babf8bb551a4` que muda com a primeira nota aplicada); (b) o ponto de inserção da T-241 (entre l.73 e l.74) desloca as linhas 76 e 190 citadas pela T-244; (c) a ordem de entrada nos PSQ. Não há contradição de conteúdo (Iwaniec × timeout), mas o integrador deve serializar: aplicar uma, recalcular digest e linhas, depois a outra.

## Oportunidades

- Registrar as propostas do executor via `propor.js confirmar` (ver encaminhamento no relato).
