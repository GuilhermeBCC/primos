---
id: RC-T-272
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-272
ator: critico-T272-s1
severidade: maior
estado: resolvida
origem: revisao critica avulsa
criado_em: 2026-10-26T21:42:17-03:00
atualizado_em: 2026-10-27T18:32:33-03:00
---

# RC-T-272 — T-272: veredito B e ganho de A medidos em transicoes; em rodadas B cai a 7-15 e A e teto

## Contrato e execução

Prometido (tarefa.md T-272, pré-registro sha256 LF `5362856b…5cbd` / `20f61dfd…4e61`): medir por script regenerável, por candidata A-G, ganho e risco às quatro condições de AGENTS.md §2.5, e rejeitar quando o número não sustenta. Conferido por mim, motor `node v26.7.0`, sobre o disco vivo (271 tarefas, 3430 transições, 4928 arquivos, 0 ilegíveis):

- `sha256sum` dos dois arquivos do pré-registro bate com o resultado.md §1. Rodei `medir_fluxo_t272.js --saida <tmp>` com cópia dos dois arquivos: exit 0, `diff` contra `saida_medir_fluxo.txt` e `medicao_t272.json` só no relógio (`instante_corrida` e idade das OPs, 0,01 d). Com 1 byte acrescentado ao JSON de regras, o script sai com 3 e `PRE_REGISTRO_ALTERADO` (recusa conferida). `medir_poshoc_t272.js`, `delta_cp_reiv_t272.js`, `medir_bloqueios_t272.js` e `reproduz_preliminar_t272.js` reproduzem as saídas byte a byte (diff vazio nos quatro e no JSON pós-hoc).
- Leitura de `tarefas.js` (linhas 986-991, 1000-1002, 1036, 1065, 83-84): confirma o que o resultado.md §4 diz. A guarda `montou !== ator` existe só no ramo `reivindicada`; o ramo `executando` só barra `julgadoresDaEntrega`; `QUORUM_INSUFICIENTE` na linha 1036 vale para `concluida` e `devolvida`, não para `falhou`.
- Meus scripts (`rounds.js`, `hrs.js`, `elig.js`, no scratchpad da sessão, NÃO versionados; leem os mesmos eventos) são o instrumento do que está rotulado "rodadas" abaixo. É medição minha, reproduzível por quem reescrever o agrupamento; não sustenta nada além deste parecer.

A lacuna não está na reprodução; está na unidade. O pré-registro fixou `limiar = ceil(0,005 × 3430) = 18 transições` e o próprio resultado.md §3.5 admite que "1 transição = 1 ordem de despertar" é falso em B. Ela também superestima A e subestima o peso do bloqueio.

## Achados

**[não-verificado: script fora do repositório]** Números de rodadas e de horas deste documento (2161/1728 rodadas; B 15/7/6 de 195; A 42 de 2161 e 6 de 81; 953/2161 e 246; horas 30 812, 47,66% e 26,89%; 38,8% sem as cinco tarefas) vêm de `rounds.js` (sha256 `64b51730151a5fbb66766f571cd28ea358be44655a18a0c97d07452fe8212ef1`), `hrs.js` (`772f30653b9ab27d78bbc5d440c9492b2c1819097e90df71e376e637cd300020`) e `elig.js` (`7643216306ce37ae89411a83b4fb6bb94cea17f14d0f836eb0c17f8f7da96cf4`), em `C:UsersguilhAppDataLocalTempc272`, não versionados: nem `FONTES-E-ESCRITA.md` nem o schema de revisões admitem anexo de código a parecer. Por AGENTS.md §2.4 não sustentam nada até alguém versionar o script; o que sustenta os vereditos sem eles é o que o cientista publicou (A 42 teto; B 195 transições, 169 em ≤300 s) e a leitura de `tarefas.js`. Divergência 44 × 42: `rounds.js` conta as devoluções com `crit_fechou_sem_bloq=true` (44) e não filtra `repasse=true`; `elig.js` filtra os dois e dá 42 (o valor usado aqui e igual a `A.elegiveis` de `medicao_t272.json`; as 2 a mais têm fechamento do crítico sem bloqueante mas sem sinal de repasse).


1. **maior** — **B está "SUSTENTA COM GUARDA" por ganho medido em transições (195) que, em rodadas de agente, vira 7 a 15.** Rodada = corrida de eventos consecutivos do mesmo ator (linhagem sem `-sK`) com intervalo ≤ G entre eles. G = 300 s: 3430 transições = 2161 rodadas (1,59 transição por rodada); G = 900 s: 1728 rodadas. Dos 195 pares `contexto_pronto → reivindicada` do mesmo ator depois de 25/ago, o `reivindicada` fica numa rodada **separada** da de `executando` em 15 (G = 300), 7 (G = 900) e 6 (G = 3600); só nesses o passo de claim custa uma invocação. Limiar equivalente (0,5%): 11 rodadas (G = 300) ou 9 (G = 900). B atinge o limiar com G = 300 e **não** com G = 900. O que resta de B é de outra natureza: o defeito OP-935/OP-937 (lease de 5 min vencida; 56 de 294 depois de 25/ago, 1 de 31 desde 14/out; T-262#6 é o único bloqueio por TTL, leitura do próprio cientista) e o pré-registro que só pode ser escrito depois de `executando` (vivido em T-272). Isso justifica a tarefa como **correção de defeito**, não como simplificação medida. Menor conserto: reescrever o veredito de B para "sustenta como correção de OP-935/OP-937; ganho de simplificação 7 a 15 rodadas, no limiar ou abaixo conforme G"; T-273 (criada com o critério de morte do cientista) segue válida.
2. **maior** — **Explicação rival de B não excluída: elevar `CLAIM_TTL_MS` (5 min, `tarefas.js:30`) ou permitir renovar a lease de reivindicação antes de `executando`.** Resolve OP-935/OP-937 sem tocar `exigirSeparacao` nem migrar as três guardas (`montou !== ator`, `julgadoresDaEntrega`, lease única). A aresta nova também **não remove** a lease de 5 min: `devolvida → reivindicada` (conserto) continua usando-a (`tarefas.js:1324`, 1468), então o defeito persiste nesse caminho. Menor conserto: T-273 deve comparar a aresta com a alternativa de TTL/renovação antes de implementar. Não bloqueia: o cientista rotula o que é leitura.
3. **maior** — **O ganho de A (42) é teto, e a faixa "21 a 42" ainda é larga; mas em rodadas A pesa mais do que o cientista lê.** (i) Teto: o repasse do integrador é identificado por regex (`rc-t-?\d+|achado|parecer`) no motivo da devolução e pelo fechamento do crítico; 41 dos 42 citam `RC-T-NNN` no motivo completo, mas citar não é repassar. Em T-268#10 (uma das devoluções recentes que li), o item (2) é defeito do integrador que não está no parecer: busquei `80 primos|ate 80|até 80` no RC-T-268 (1 arquivo, `node` com `RegExp`, 0 ocorrências; controle positivo: o padrão `z=4|4[.,]151|SE de cadeia` reencontrou o achado no RC-T-264). Aí a aresta A não evitaria a rodada do integrador. (ii) Peso: nas tarefas T-258..T-271 (14 tarefas, 81 rodadas com G = 300), tarefa sem devolução custa 4 rodadas (9 transições) e tarefa com devolução 7 ou 8 rodadas (15 transições); as 7 devoluções do período (T-264..T-270) formam laços de 6 transições e 3 rodadas, e 6 delas estão na lista de 42. A tira de uma rodada do integrador por devolução elegível: no máximo 6 de 81 rodadas (7,4%) nesse período, contra 42 de 2161 (1,9%) no histórico inteiro. Conclusão: o veredito A mantém, com o escopo "teto de 42 = 1,9% das rodadas (2,4% com G = 900), 6 de 14 tarefas recentes; mínimo desconhecido".
4. **menor** — **Limiar e métrica.** 18 transições (0,5%) é escolha pré-registrada, defensável porque anterior ao dado; o problema é a métrica (achados 1 e 3). Em rodadas, G é parâmetro e os vereditos reagem a ele: A mantém em G = 300 e 900 (42 de 2161 = 1,94%; 42 de 1728 = 2,43%); B muda como no achado 1. C, D, E, F e G não mudam: C é −5 em transições e continuaria negativo; D e E ficam abaixo do limiar também em passos manuais (D1 pós-hoc: 16 réplicas + 1 omissão = 17 < 18); F e G dependem de classificador, não de unidade.
5. **menor** — **Achado lateral: sustentado no que diz, mas sensível a era e a método.** Reproduzi 41,84%/29,88% com o script do cientista. Refiz a conta por conta própria: 199 concluídas, 30 812 h (contra 27 728 h: o script dele perde o intervalo que termina num evento `tarefa.reescopo`), `bloqueada` = 47,7% e `criada` = 26,9%. Cinco tarefas (T-080, T-082, T-072, T-089, T-119) são 32% das horas bloqueadas e 15% do total; sem elas, `bloqueada` = 38,8%. Por era: T-1..120 `bloqueada` 58,1%; T-121..200 37,6%, com `criada` 49,7% (fila, não bloqueio); T-201..271: 8 de 60 concluídas passaram por `bloqueada`, 1517 h no total. Horas de relógio não são trabalho de agente; em rodadas, as 96 tarefas que passaram por `bloqueada` têm 953 de 2161 (44,1%) e as rodadas que entram em ou saem de `bloqueada` são 246 (11,4%), contra ≤ 42 de A e ≤ 15 de B. O achado muda a prioridade: o maior custo medido do fluxo está fora de A-G. Menor conserto no texto: dizer "relógio" em vez de "custo" e estratificar por era. Vai para OP-946.
6. **menor** — **E: a alternativa "exigir corpo antes de sair de `aberta`" já existe.** `planejar.js:236` recusa na triagem "sem secao 'Oportunidade' preenchida" (leitura de `research/ferramentas/planejar.js` com `grep` sem `-i`/`-F`); coerente com o cientista: 0 OPs aceitas com seção vazia, 2 abertas, e as 7 outras encerradas ou recusadas (recusa e encerramento não passam pelo gate). O desenho "recusar na criação" quebra o fluxo dominante (89,81% preenchem depois); o gate na saída de `aberta` para `aceita` já está em vigor. Veredito E mantém, e a ressalva do §4.E ("`planejar.js` não está no bundle e não o executei") fica resolvida por esta leitura.
7. **menor** — **C: o cientista leu o texto certo; a justificativa "o código já permite" é verdadeira hoje, mas merecia a evidência.** O texto da candidata (tarefa.md) diz "o critico para em em_conformidade", isto é, acrescenta a passagem `em_revisao → em_conformidade` antes do `falhou` do integrador; o −5 é essa transição extra, e a leitura está correta. Não era "só fixar no papel": hoje o crítico fecha `em_revisao → falhou` em 8 casos medidos, 5 depois de 25/ago (`NEXT.em_revisao` inclui `falhou`, `tarefas.js:83`; `QUORUM_INSUFICIENTE`, linha 1036, não cobre `falhou`). A dúvida sobre quem fecha aparece em 3 bloqueios (T-050#12, T-066#9, T-200#10), e o último decorre de uma cópia antiga de `tarefas.js` (OP-783), não do código vivo; U = 3, abaixo de qualquer limiar. Veredito C mantém.
8. **menor** — **D1: o instrumento pré-registrado reprovou no controle positivo (não viu T-268 → OP-941), e o "NÃO SUSTENTA" é pela regra, não pela medição.** O cientista registra isso, e a medição pós-hoc (26/16/1) virou Z-101, criada por mim com o corpo. Mantém, com o rótulo "inconclusivo pela regra; 17 passos manuais de 43 < 18 na unidade pós-hoc".

Nenhum achado é `bloqueante`. Pergunta 9 (ausência/ineditismo): as ausências do resultado.md são sobre o repositório (0 devoluções de `em_revisao`; 0 ator diferente depois de 26/ago; 0 aceitas vazias); cada uma carrega o denominador (271 tarefas, 3430 transições, 942 OPs) e o controle positivo (325 transições `em_revisao → em_conformidade` visíveis) no resultado.md §1, e reproduzi as duas primeiras pelos meus scripts. Pergunta 10: o bundle excluiu os pareceres RC-T-* (manifesto); o efeito é que "crítico declarou sem bloqueante" é o texto do evento, não o do parecer; nas cinco devoluções recentes cujos pareceres abri, o parecer sustenta isso, e a lacuna do achado 3 nasce justamente dali.

## Explicação rival

Para A: o aumento de devoluções por tarefa (12/70, 23/79, 34/88 por tercil) pode vir de a barra de linguagem ter subido, não de faltar a aresta. A move o ato de devolver de um ator a outro, mas o integrador continua dono do item 7 (linguagem) e acha o que o crítico deixar; o ganho aparece só quando ele repassa o mesmo achado. Não excluída; o critério de morte de T-274 (queda de 30% na taxa) mede exatamente isso.

Para B: elevar o TTL (achado 2). Não excluída.

Para o achado lateral: bloqueio longo é cauda de poucas tarefas antigas mais do que regime do fluxo (achado 5). Excluída em parte: os 246 cruzamentos de `bloqueada` em rodadas e as 8 tarefas recentes mostram que o regime existe, mas é menor do que as horas fazem crer.

## O que não caiu

- Reprodução: os cinco scripts reproduzem as saídas; o pré-registro recusa alteração.
- A "SUSTENTA COM GUARDA" (direção): mantida em G = 300 e 900, com mais peso em rodadas nas tarefas recentes.
- A leitura das guardas de B (`tarefas.js:986-991` só no ramo `reivindicada`; 19 de 214 com ator diferente, todos entre 25 e 26/ago).
- C, D1, D2, E, F, G: não sustentam, por razões independentes da unidade; G fica a 1,17 ponto do limiar com o classificador v1, e o cientista declara a instabilidade (28% a 81%).
- A correção dos números do arquiteto (264/39 era comparação errada para B; 73 arquivos não reproduz; só T-262#6 é lease de 5 min).
- A estrutura do resultado.md: rótulos [medição]/[leitura]/[juízo]/[hipótese] presentes, e não vi afirmação de fato do repositório sem comando.

## Oportunidades

- OP-946 (bloqueios, com a medida em rodadas e a estratificação por era) criada por mim a partir da proposta 5 do executor.
- OP-945 (re-teste de G com codificação pré-registrada) criada por mim.
- Z-101 (frequência 26/16/1 de OP aceita sem passagem; completa Z-100) criada na zeladoria porque o título nomeia só `tarefas.js`.
- T-273 (aresta B) e T-274 (aresta A) criadas pela confirmação; os achados 1 a 3 pedem ao executor de cada uma que leia este parecer antes de implementar.
