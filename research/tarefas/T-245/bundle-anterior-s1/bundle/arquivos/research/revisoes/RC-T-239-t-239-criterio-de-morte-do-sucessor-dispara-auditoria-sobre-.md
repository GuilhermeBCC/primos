---
id: RC-T-239
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-239
ator: critico-T239-s1
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-10-13T12:44:22-03:00
atualizado_em: 2026-10-13T12:44:22-03:00
---

# RC-T-239 — T-239: criterio de morte do sucessor dispara; auditoria sobre-conta afetados por caminho e deixa psiE indeterminado com fonte no repo

## Contrato e execução

Prometido (`tarefa.md`): sucessor com `a_p` igual à força bruta, 0 primos de divergência na faixa `13 <= p < 30000`, `p = 1 mod 3`, e auditoria dos consumidores. Medido pelo executor: guarda corrigida 1605/1609, com desambiguação 1607/1609, `p=13` e `p=181` devolvem 0; auditoria 74/103/6.

**Reprodução (cópia na pasta temporária do sistema, `g++ (MinGW-W64 ... r7) 15.2.0`, nada escrito na outbox):**
- Harness do executor refeito pelo comando de `resultado.md` §9: saída idêntica a `outbox/tabelas/medicao-ap-30000.txt`, exceto a linha de tempo (`diff` com a linha 40 como única diferença). Prova repetibilidade, não independência: o oráculo é o mesmo código.
- Oráculo meu, escrito do zero (`oraculo.cpp`: `a_p = p+1-#E(F_p)`, quadrados por tabela, nada do harness): `n = 1609`; `p=13: a_p=7`; `p=181: -26`; `p=11833: -122`; `p=12721: 209`; `p=28807: -260`. São os cinco "verdade" do executor.
- Driver meu contra o fonte intocado `m2_ec_fast.cpp` (`sha256 4a367ad3...`, compilado com `-Dmain=orig_main`): original `certos=1319 zeros=287 outros_errados=3`; com a linha 122 trocada por `sed` (guarda corrigida, mesma `cornacchia`): `certos=1605 zeros=0 outros_errados=4`. Bate com OO0 e FO0.
- Driver meu com `research/evidencias/cornacchia-v2.cpp` (`cmp` idêntico à cópia do bundle) e `compute-ap-sucessor.cpp`, faixa até `p < 100000`: `n=4783 certos=4781 zeros=2 errados_nao_nulos=0`; os zeros são `p=13` e `p=181`.
- Hipótese do executor sobre `p=181` ("não medi o expoente"): medi com o oráculo (lcm das ordens dos pontos afins): expoente 52 = mdc(156, 208); `p=13`: expoente 7 = mdc(7, 21). Confirmada: nenhum teste `[N]P = O` separa esses candidatos, com qualquer número de pontos.

## Achados

**A1 — critério de morte: dispara; leitura sem ambiguidade (decisão do crítico, sem severidade).** `tarefa.md`: "falha se o sucessor errar `a_p` em mais de 0 primos". `0` não é o `a_p` de nenhum primo `p = 1 mod 3` (`4p = 3b^2` é impossível, argumento do próprio fonte), então devolver 0 em `p=13` e `p=181` é errar o valor. O pré-registro (`outbox/tabelas/preregistro.txt`), escrito antes da primeira contagem, diz "Qualquer divergência de a_p na célula final". Ler "0 = não sei, não conta" seria reinterpretar o critério depois de ver o resultado (papel §10). Nunca devolver palpite errado é mérito de projeto (ver "O que não caiu") e não conserta o critério. Terminal: `falhou`, `--por-criterio-de-morte`; resultado legítimo.

**A2 — maior: `m2_ec_psiE.cpp` classificado `indeterminado` ("fonte não está no bundle") tem a fonte no repositório e a guarda é a mesma (pergunta 10).** `resultado.md` §6; CSV, grupo `outro-programa`. Comando: `grep -n -E "c\[i\] *== *c\[0\] *\|\| *c\[i\] *== *-c\[0\]" fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/*.cpp` (motor: grep do Git Bash; denominador: os 3 `.cpp` da pasta; controle positivo: `m2_ec_fast.cpp:122` reencontrado pelo mesmo caminho). Devolve `m2_ec_fast.cpp:122` e `m2_ec_psiE.cpp:133`; `m2_ec_detrended.cpp` não tem. O `psiE` monta o mesmo `c[6]` e o mesmo laço (leitura de `m2_ec_psiE.cpp` l.109-136: `c[6]` na l.113 e o laço de candidatos na l.133). A grafia do `psiE` tem espaços; a busca sem espaços não a pegaria. Efeito: um dos 6 indeterminados vira "mesma guarda por leitura estática" (efeito numérico em `a_p` do `psiE` segue não medido), o que muda a leitura das linhas S1/psi_E/S3 de `resultados_m2_ec_2026-05-16.md` (5,76M primos, 10^8). A exclusão pesou: fonte que "mediria o mesmo por outro caminho". Menor conserto: reclassificar `psiE` como `afetado (guarda idêntica; efeito não medido)`, citando a linha 133.

**A3 — maior: "74 afetados" é contagem de arquivos por regra de pasta, não de artefatos que publicam número derivado de `a_p`.** `classifica-consumidores.js` aplica uma regra por pasta de tarefa com a mesma `evidencia` para todos. Conferi 5 dos 56 `execucao-theta`: `T-087/outbox/codigo/compilar-e-medir.sh` (procede: compila e roda `m2_ec_fast.cpp` a 10^9), `T-090/outbox/tabelas/saida_baseline.txt` (procede: `mu_linear = 0.12853071`, `S2=10089.40`, iguais ao `EFEITO`), `T-104/outbox/tabelas/saida_dd_ambas_1e9.txt` (procede), `T-087/manifesto-montagem.md` (instrumento de montagem; não publica `a_p`; "afetado" só por pasta) e `T-096/outbox/codigo/restringir-janelas.sed` (editor de texto sobre fonte, não calcula nada; vale também para os `find_theta_refinado.patch` de T-093/094/096/097/104). 3 de 5 se sustentam, 2 de 5 não pelo critério declarado. Os 10 arquivos de T-091/T-092 entram em "afetado" no CSV enquanto o texto diz "não invalidados". O nível de tarefa/documento (T-087, T-089, T-090, T-093, T-094, T-096, T-097, T-104 e os documentos de resultados) procede; o **número 74** é um majorante por regra de pasta. Menor conserto: declarar "74 = arquivos de 8 tarefas e 3 documentos (mais espelhos), majorante por regra de pasta" e separar a classe `mede-o-defeito`.

Cinco `nao-afetado` conferidos contra o resultado integral no repositório (o bundle os excluiu): T-045 (L250: rodar o programa é o que faltaria), T-049, T-056, T-061 e T-088 ("Não compilei e não executei", L56). Procedem. Comando: `grep -n -E "m2_ec_fast|m2fast|compute_ap_fast|m2_ec_logdetrend" research/tarefas/T-0{45,49,56,61,88}/outbox/resultado.md`; nenhum executa o programa nem publica `a_p`, `theta` ou `mu` próprios.

**A4 — menor: `mu_orig/mu_suc = 53,2598` é razão com denominador no ruído, e o precedente (T-091/T-092, no bundle) não é citado onde o número aparece.** `resultado.md` §5. `S2_suc = 189,4375` fica abaixo de `sqrt(78498) = 280,17` (`T-092/outbox/resultado.md` §7.1 usa `280,1749`), então `mu_suc` é compatível com 0 e o quociente é mal condicionado. `T-092` §7.1 mostra `mu_detrended` mudando de sinal entre 10^6 (`+0,00248652`) e 10^7 (`-0,00072766`); §7.2 já lê `mu_fast` (`0,12853071` para `0,12569862`) como "viés constante somado sobre mais termos". `T-091` (título) já reportava razão 53 para o `mu` de `m2_ec_fast`, e `T-092` cita `53,257`. A medição de T-239 confere em ordem, mas o texto não diz que repete o que T-091/T-092 mediram com oráculo próprio. Não é reivindicação de ineditismo (o `resultado.md` não a faz). Menor conserto: citar T-091 (título) e T-092 §7.1-7.2 em §5 e dizer que o quociente é viés sobre ruído, não grandeza estável.

**A5 — hipótese do drift (pergunta 4): marcada como hipótese, sem linguagem de conclusão.** `resultado.md` §8 "é **hipótese**"; §5 "informativo". Passa. Evidência indireta forte (`T-087`: `S2=6433402.87` e `mu_linear=0.12652340` idênticos nos dois programas, mesma guarda; a 10^6 `mu_orig = 0.12853071` reaparece em `T-090/saida_baseline.txt`), mas não há medição a 10^8/10^9 com o sucessor, e o executor o diz.

**A6 — T-091/T-092 "não invalidados": procede.** Medem a divergência com oráculo por contagem de pontos (`T-091` L220: oráculo chamado em 6595 de 78498). O número descreve o defeito. Ressalva: usam como segundo motor o `compute_ap` de `m2_ec_detrended.cpp`, que T-239 não mediu contra a força bruta; `T-092` §7.1 registra 4 erros em 9589 primos desse motor.

**A7 — pergunta 10, bundle a 995158 B.** Excluídos por teto: T-045, T-049, T-056, T-061, T-066, T-084, T-085, T-088 (`bundle/prova-contexto.md` L111). Li os resultados integrais (comando em A3 e leitura de T-084/T-085/T-088). Nenhum muda uma classe `nao-afetado`. T-084/T-085/T-088 fazem o inverso: sustentam a atribuição de `0.894` e 50,8M primos a `m2_ec_fast.cpp` (`T-088` L26; `T-087` §0 rodou o programa a 10^9 e obteve `theta_lin = 0.8938`), o que reforça `afetado` para `resultados_m2_ec_2026-05-14/16.md`. Ressalva que o executor não pôde ver: `T-085` §4 deixa NÃO DECIDIDO se a lista de "arquivos técnicos" é proveniência ou repetição da tabela; a atribuição por declaração do documento é fraca, e o `theta = 0.8938` reproduzido por T-087 a fecha. Sem mudança de classe.

## Explicação rival

Para "o critério dispara": a rival é "0 é sentinela, não erro" (OP-152 trata 0 como falha). Excluída: critério e pré-registro dizem "errar `a_p`" e "divergência"; se o dono quiser a leitura sentinela, é decisão de norma.
Para "a guarda é o efeito dominante": a rival é a `cornacchia` original dominar. Excluída pela matriz do executor e pela minha reprodução: só trocar a guarda leva de 1319 a 1605; só trocar `cornacchia`, a 1330 (OV0 do harness; a OO0 e a FO0 eu refiz).
Para "mu 53x": a rival é ruído no denominador (A4). Não derruba a ordem de grandeza do viés, que T-092 §7.2 mostra estável, mas derruba a precisão do quociente.

## O que não caiu

- 1319 / 1605 / 1607 e os 4 resíduos reproduzem com oráculo e fonte intocado escritos por mim. `p=13` e `p=181` são irresolúveis por `[N]P = O` (expoente do grupo divide o mdc): medido.
- O defeito dominante é a guarda, `m2_ec_fast.cpp:122`: +286 acertos só pela troca.
- O sucessor nunca devolve valor não nulo errado até `p < 100000` (4781 certos, 2 zeros, 0 errados).
- Auditoria: nível de tarefa/documento, as leitoras e T-211/T-229/T-235 `nao-afetado` conferidos; T-091/T-092 não invalidados; critério de morte da auditoria não disparou (74 mais 103 determinados).
- A exclusão de leitoras por teto não muda classe (A7); a que importa é a de `psiE` (A2).

## Oportunidades

Propostas do executor: confirmadas ou recusadas por `propor.js` (ver histórico). Registrado à parte como oportunidade `pesquisa`: `m2_ec_psiE.cpp:133` tem a mesma guarda; re-medição de theta e mu com o sucessor (pergunta científica central) vira tarefa.
