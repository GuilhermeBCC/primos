# Registro de mudanças no loop

Cada mudança pré-registra **o que espera** e **o que a refutaria**, antes de ser
aplicada. Medição contra `BASELINE-2026-07-30.md`, que é congelado.

**Regra de honestidade:** mudança que não moveu a métrica é declarada **neutra ou
revertida**. Não se reinterpreta o resultado para salvá-la — é o Artigo 2.3
aplicado a nós mesmos.

---

## MU-001 — Artigo 6.4 mecânico (converter ou arquivar)

**Aplicada em:** 2026-07-30 · **Onde:** `_governanca/ferramentas/verificar-loop.js`,
`protocolo.md` ("Orientação a resultado")

**Problema medido:** 5 notas do `IPR` abertas, 2 vencidas, 0 propostas em 7 ciclos.
O Artigo 6.4 ("nota não convertida em 3 ciclos é arquivada com motivo") existia e
nunca disparou, porque **emitir briefing novo não fechava a nota anterior**.

**Mudança:** o verificador lê `## Desfecho` de cada `N-*.md`. Aberta com ≥ validade
notas posteriores ⟹ aviso; com ≥ 2× validade ⟹ **ERRO, bloqueia o preflight**.
Contagem por **notas posteriores**, não por data (data é ambígua — há dois ciclos
no mesmo dia — e notas posteriores medem exatamente o encadeamento).

**Hipótese:** força a decisão *converter ou arquivar* a cada 3 ciclos. A razão
notas/propostas do `IPR` sai de ∞ e a primeira proposta aparece em ≤ 3 ciclos, **ou**
a linha é arquivada com motivo escrito — os dois desfechos são aceitáveis; o atual
(nenhum dos dois) não é.

**O que a refuta:** se em 6 ciclos o `IPR` continuar sem proposta **e** sem linha
arquivada, o gargalo não é falta de forçamento — é a barra da proposta (ver
`AV-001`), e esta mudança foi cosmética.

**Risco declarado:** vira ritual — o diretor arquiva tudo por reflexo para limpar o
preflight. Detecção: se ≥ 3 notas seguidas forem arquivadas com motivo genérico
(sem citar medida), a mudança está sendo contornada.

**Estado:** aplicada e testada. Backlog fechado no mesmo dia: `N-001` e `N-002`
arquivadas com motivo (decisão já documentada — ramo Paley encerrado por duas vias,
`IPR-P-001` retirada em 28/jul). `N-003`/`N-004`/`N-005` seguem abertas **dentro do
prazo**. **Medir em: 2026-08-06.**

---

## MU-002 — Slot de achado não previsto

**Aplicada em:** 2026-07-30 · **Onde:** `TEMPLATE-nota.md` e `TEMPLATE-briefing.md`
dos **3** labs; `protocolo.md`

**Problema medido:** as bifurcações pré-decididas são a melhor defesa do loop, e
custam isto: **o desfecho que ninguém listou não tem casa**. A `N-004` deixou duas
observações fora das bifurcações num rodapé como "menores"; a `N-005` mediu
`|z(W)| ≪ |z(R)|` — o **oposto** do que o briefing antecipava — e o número sobreviveu
só porque a executora o escreveu por conta própria.

**Mudança:** seção obrigatória em todo briefing e toda nota, respondida mesmo que
com "nenhum". Não promove, não redireciona o ciclo em curso; **obriga o diretor
seguinte a endereçá-la por escrito** (acatar / virar `OP-NNN` / dizer por que não).

**Hipótese:** achados fora do script deixam de morrer em rodapé. Esperado: ≥ 1
`OP-NNN` ou item de fila originado em achado não previsto, em 10 ciclos.

**O que a refuta:** 10 ciclos com "nenhum" em todas as notas ⟹ ou o campo virou
formalidade, ou o desenho dos briefings já é exaustivo e a seção é ruído. Nos dois
casos, retirar.

**Estado:** aplicada. **Medir em: 2026-08-13.**

---

## MU-003 — Pré-parecer (revisão consultiva de esboço)

**Aplicada em:** 2026-07-30 · **Onde:** `protocolo.md`, ciclo passo 3b

**Problema medido:** em 5 ciclos o diretor do `IPR` decidiu 5 vezes *"proposta hoje
seria devolvida"* — sempre por julgamento próprio, **nunca testado**. A barra da
revisão adversarial nunca foi medida, então o diretor adivinha conservadoramente
para sempre. É o loop se auto-bloqueando com uma estimativa não verificada.

**Mudança:** `tipo: pre-parecer` — esboço de 1 página (tese, quantidade medida,
faixa limpa, nulo previsto). O revisor responde **só** *"seria devolvido? por quê?"*
e *"qual o menor conserto que o tornaria aprovável?"*. **Não escreve critérios, não
aprova** ⟹ Artigo 1 intacto. **Não consome tentativa do Artigo 6.3.**

**Hipótese:** troca 3+ ciclos de adivinhação por 1 ciclo de informação. Esperado:
a primeira proposta de uma linha sai em ≤ 2 ciclos após o primeiro pré-parecer.

**O que a refuta:** se pré-pareceres forem emitidos e as propostas seguintes forem
devolvidas pelos mesmos motivos que o pré-parecer não apontou, o formato de 1 página
é insuficiente e ele só adicionou um ciclo.

**Risco declarado:** virar revisão em duas etapas, dobrando o custo em vez de
reduzir. Detecção: se o pré-parecer passar de 1 página ou começar a escrever
critérios, está contaminado — é violação do Artigo 1, não otimização.

**Estado:** aplicada, **nunca usada ainda**. **Medir em: 2026-08-13.**

---

## MU-004 — Tetos de tamanho

**Aplicada em:** 2026-07-30 (regra) · **Onde:** `protocolo.md`

**Problema medido:** `estado.md` do `IPR` com **1 084** linhas contra `avancos.md`
com **9**; diretor lê ~2 000 linhas/ciclo; teto de CPU existia e foi usado a 1,0 %.
O orçamento protegia o recurso abundante e deixava o escasso livre.

**Mudança:** `estado.md` ≤ 150 linhas (histórico vai para `estado-historico.md`, que
o diretor não lê); portão do brain vira **uma tabela** com uma linha por ciclo;
"O que NÃO fazer" ≤ 15 itens; briefing ≤ 250 linhas.

**Hipótese:** linhas lidas por ciclo caem de ~2 000 para < 900, sem perda de decisão
rastreável (o histórico continua em disco, só sai do caminho de leitura).

**O que a refuta:** se aparecer um ciclo em que o diretor repete erro já registrado
**porque** o registro saiu do `estado.md`, o teto cortou músculo e não gordura —
nesse caso o item volta, e vai para o `LOG_PESQUISA.md`, que é o lugar curado.

**Estado:** regra aplicada; **compactação física do `IPR` PENDENTE** — `T-007`
estava `em execucao` em 30/jul e reestruturar o arquivo sob o executor arriscaria
corromper a leitura da "Tarefa delegada". Spec em
`DECISOES-PENDENTES-DO-DONO.md` §3, para o próximo ciclo aplicar.
**Medir em: 2026-08-06.**

---

## MU-005 — Passe de consolidação a cada 5 ciclos

**Aplicada em:** 2026-07-30 · **Onde:** `protocolo.md`

**Problema medido:** em 4 dias, "O que NÃO fazer" foi de 9 → 15, `LT` de 9 → 15,
`LD` de 3 → 9, seções de portão do brain de 1 → 4. **Zero remoções ou fusões.**
Crescimento catraca: regra que ninguém segura na cabeça não governa.

**Mudança:** a cada 5 ciclos não-ociosos, o ciclo seguinte **não delega nada** e
funde/reescreve/retira. Não conta como ciclo sem ganho (Artigo 7.4) e não consome
orçamento de exploração.

**Hipótese:** as coleções estabilizam. Esperado em 10 ciclos: `LT` ≤ 15 e "O que NÃO
fazer" ≤ 15 por lab, com ≥ 2 fusões registradas.

**O que a refuta:** se os passes acontecerem e as contagens continuarem subindo, o
problema é a taxa de geração, não a falta de poda — aí o conserto é exigir que toda
lição nova declare **qual existente ela substitui**.

**Estado:** aplicada. Primeiro passe previsto no ciclo 10 do `IPR`.
**Medir em: 2026-08-13.**

---

## MU-006 — Dois labs por despertar quando há resultado esperando

**Aplicada em:** 2026-07-30 · **Onde:** `protocolo.md`, `LABS-INSCRITOS.md`

**Problema medido:** 3 labs, 1 lab por despertar, diretor a cada 6 h ⟹ decisão a
cada ~18 h por lab, enquanto a computação termina em 53–396 s. No ciclo 6 o `STV`
tinha tarefa concluída esperando e não foi atendido.

**Mudança:** máximo 2 labs por despertar, e **só** se o segundo tiver tarefa
`concluida`/`falhou` não processada. Não vale para fila nem ociosidade, nem para
dois briefings no mesmo lab.

**Justificativa de custo:** o despertar é dominado por ler governança, que já está
carregada quando o segundo lab chega.

**Hipótese:** tempo médio entre entrega de nota e decisão do diretor cai
materialmente, sem aumento proporcional de custo por despertar.

**O que a refuta:** se o segundo lab passar a receber decisões visivelmente piores
(devolução por defeito formal, briefing com métrica inexistente), a economia de
contexto era ilusória e a regra volta a 1.

**Risco declarado:** o segundo atendimento vira despacho apressado. Detecção:
falhas `FORMAL:` concentradas em segundos-atendimentos.

**Estado:** aplicada. **Medir em: 2026-08-06.**

---

## Mudanças consideradas e NÃO feitas

| mudança | por que não |
|---|---|
| Afrouxar o Artigo 3 | **Não é minha para fazer** (constituição = dono) e provavelmente errada: `AV-001` mostra que o problema não é dureza, é **tipagem**. Afrouxar destruiria o que funciona sem consertar o que trava |
| Orçar linhas lidas/escritas formalmente | O teto de ritmo vive em `orcamento.md`, que é do dono. Registrado em `DECISOES-PENDENTES` |
| Detector de contradições cobrir constantes numéricas | Vale, mas é integridade e não vazão. Fila, depois de medir `MU-001`…`MU-006` |
| Compactar `LICOES-TRANSFERIVEIS.md` (708 linhas) agora | Seria fazer à mão o que `MU-005` deve fazer por regra. Se eu podar agora, meço a minha poda, não o mecanismo |

---

## MU-007 — Teto de ciclos REMOVIDO por inteiro (decisão do dono)

**Aplicada em:** 2026-07-30, por instrução explícita do dono ·
**Onde:** `orcamento.md`, `protocolo.md`, `LABS-INSCRITOS.md`, `_governanca/README.md`,
`SKILL.md` do diretor, `MER/pesquisa/estado.md`

**Problema medido:** o teto estava contraditório entre três documentos (20 / 10 / 10) e a
leitura conservadora mantinha o **`MER` pausado como 10/10** — pesquisa parada por um
freio que discordava de si mesmo. E o `BASELINE` mostrou que o gargalo nunca foi
velocidade: **7 ciclos do `IPR`, 0 propostas**.

**Mudança:** nenhum teto de ritmo — nem global, nem por lab. O diretor **não conta ciclos**
para decidir se pode delegar; o contador vira informativo. `MER` reativado.

**Mantidos de propósito, e isto importa:** as 2 tentativas do Artigo 6.3, os 5 ciclos sem
ganho do 7.4, os mínimos de **1000 réplicas e 20 seeds** (§28) e o limite computacional por
experimento. São pisos de **rigor** e de **custo de máquina**, não de ritmo. **Nada aqui
afrouxa controle estatístico** — a leitura oposta seria desfazer o §28, que é o contrário do
que a autoavaliação recomendou.

**Hipótese:** o limite do loop passa a ser **conclusão** em vez de relógio. Lab que fecha o
que abre roda quanto precisar; lab que só empilha exploração trava sozinho no Artigo 6.4
(`MU-001`), que é um freio **melhor** porque discrimina — o teto por ciclos parava o lab
produtivo e o improdutivo do mesmo jeito.

**O que a refuta:** se em 4 semanas o custo subir materialmente **sem** aumento de
propostas/vereditos, o teto estava fazendo trabalho que eu atribuí ao 6.4, e volta —
provavelmente como teto por **lab sem linha viva**, não por lab.

**Risco declarado, e ele é real:** sem freio de ritmo, um lab pode queimar as 2 tentativas
do Artigo 6.3 muito mais rápido. Detecção: linhas arquivadas por 6.3 em < 3 dias.

**Estado:** aplicada. **Medir em: 2026-08-27.**

---

## MU-008 — Ordem de atendimento por proximidade de fechamento

**Aplicada em:** 2026-07-30, por instrução do dono ·
**Onde:** `LABS-INSCRITOS.md`, `SKILL.md` do diretor

**Problema medido:** a ordem anterior priorizava "lab com tarefa `concluida` não
processada" **sem distinguir o que havia concluído** — uma nota de exploração que pede mais
exploração competia de igual para igual com uma confirmação esperando veredito. Isso
alimenta a esteira de confundidores: **o loop começa coisas mais rápido do que termina.**

**Mudança:** ordem em 9 degraus por quantos passos faltam para um resultado — veredito
pendente (1) até briefing novo (9). **O degrau 6 acima do 7 é o coração da mudança:** nota
cuja recomendação é *"propor"* passa na frente de nota que pede *"explorar mais"*.

**Hipótese:** trabalho quase-terminado deixa de esperar atrás de trabalho recém-começado.
Esperado: o tempo entre "nota recomenda propor" e "proposta escrita" cai para ≤ 1 ciclo.

**O que a refuta:** se propostas passarem a ser escritas cedo demais e devolvidas na
revisão por imaturidade, a ordem está empurrando o loop a concluir antes da hora — o
conserto seria exigir pré-parecer (`MU-003`) antes do degrau 6, não voltar a ordem antiga.

**Interação com `MU-006`:** o segundo lab do despertar é escolhido pela **mesma** tabela.

**Estado:** aplicada. **Medir em: 2026-08-13.**

---

## MU-009 — "Ciclo sem ganho" definido: ganho é FECHAMENTO, não informação

**Aplicada em:** 2026-07-30, por decisão do dono (*"refutação não é ciclo sem ganho"*) ·
**Onde:** `protocolo.md`, `SKILL.md` do diretor, `MER/pesquisa/estado.md`

**Problema medido:** o Artigo 7.4 escala após 5 ciclos sem ganho e **"ganho" nunca foi
definido**. Cada diretor escolhia a leitura conservadora por prudência, e no `MER` isso
produziu o resultado errado: o veredito **REFUTADO** de `MER-P-004` — a única confirmação
concluída da história do projeto, e a que gerou a `LT-001` — foi contado como *sem ganho*,
deixando o lab a **1 ciclo** da escalada obrigatória.

**Mudança, em duas partes.** A decisão do dono resolve a primeira; a segunda é obrigatória
para não deixar o artigo sem dentes:

1. **refutação é ganho.** Refutação pré-registrada é resultado científico legítimo;
2. **"ganho" definido positivamente como FECHAMENTO** — veredito emitido, linha ou ramo
   encerrado, célula de controle preenchida que decide entre rivais, nota convertida ou
   arquivada, proposta aceita ou retirada, devolução que nomeia defeito corrigível.
   **Não** é ganho: nota que só pede mais exploração, troca de um confundidor por outro,
   briefing emitido.

**Por que a parte 2 é indispensável.** Se "ganho" fosse "produziu informação", o 7.4 nunca
dispararia — e foi exatamente isso que aconteceu: o `IPR` acumulou **5 notas excelentes,
0 propostas**, e o gatilho ficou em 0 o tempo todo. Aceitar só a parte 1 teria removido um
freio sem substituí-lo.

**Divisão de trabalho resultante, e ela é limpa:** o **6.4** cobra por nota (converta ou
arquive em 3 ciclos); o **7.4** cobra por lab (5 ciclos sem fechar nada). Não se
sobrepõem — o 6.4 pega quem fecha sub-perguntas mas nunca conclui a linha, o 7.4 pega quem
não fecha nem sub-pergunta.

**Efeito imediato:** `MER` sai de **4/5** para **0/5** (o ciclo mais recente dele é o
veredito, e o contador é de consecutivos). `IPR` e `STV` já estavam em 0.

**Hipótese:** o 7.4 deixa de punir o lab que conclui e passa a pegar o lab que gira. Nos
próximos 10 ciclos, espera-se **≥1 ciclo marcado explicitamente como "sem ganho"** por um
diretor — hoje isso nunca aconteceu, apesar de vários ciclos que só pediram mais
exploração.

**O que a refuta:** se em 10 ciclos nenhum diretor marcar um único ciclo como sem ganho, a
definição está sendo inflacionada na prática (todo mundo acha que fechou algo) e o 7.4
continua decorativo — nesse caso, o conserto é tornar o marcador **mecânico**, como foi
feito com o 6.4 no `MU-001`.

**Risco declarado:** o inverso — diretor marca "sem ganho" com rigor excessivo e dispara
escalada por lab saudável. Detecção: escalada do 7.4 num lab que converteu nota em
proposta no período.

**Estado:** aplicada, com recontagem. **Medir em: 2026-08-13.**

---

## MU-010 — Inscrição de 6 labs novos (3 → 9)

**Aplicada em:** 2026-07-30, por decisão do dono ·
**Onde:** `LABS-INSCRITOS.md` + esqueleto `pesquisa/` completo em 6 labs

**O que foi feito:** inscritos `SCH`, `CTB`, `KUM`, `GEA`, `GRC`, `PLP`. Cada um recebeu os
7 arquivos que o `verificar-loop.js` exige, mais `lab/{briefings,notas,scratch}`,
`propostas/`, `vereditos/` e os três templates — **sem isso o preflight falharia com ERRO e
travaria o loop inteiro, não só o lab novo.** Contadores em **zero** nos seis (mesmo
precedente de `IPR`/`STV` em 26/jul); nenhum resultado histórico foi promovido, alterado ou
re-rotulado.

**`c6_paley_modular` NÃO foi inscrito** — não existe como lab. É o `exploratorio_c6` dentro
do `STV`, já coberto pela inscrição dele. E `c₆` está **deliberadamente bloqueada** por
gates (`OP-018R`), com a fórmula vizinha retratada em `R-13`; inscrever "c6" como lab
próprio teria o efeito prático de destravar o que foi trancado de propósito.

**Cada esqueleto carrega as restrições herdadas, escritas ANTES do 1º briefing** — é o que
impede um ciclo desperdiçado logo na estreia: `SCH` não reabre M₂ EC (`R-09`/`R-10`); `GRC`
não reusa `C_k = O(k)` (`R-04`, retratado); `CTB` não re-pesquisa `q` fixo (`C-109` fechou
por teorema); `KUM` não herda a linguagem forte de `C-094` (🟡, fit empírico sem forma
fechada); `PLP` cai no §44 por construção (a palavra "lei"); `GEA` tem proposta arquivada no
brain (`P-006`) que precisa ser lida antes de propor.

**A classificação de qualidade do dono virou desempate operacional** no degrau 9 da ordem de
fechamento (grupo 1 → 2 → 3). **Não é passe livre:** só decide entre labs que estão *todos*
sem nada em andamento. Lab do grupo 3 com confirmação esperando veredito passa na frente de
lab do grupo 1 parado — **fechamento vence qualidade**, porque resultado a um passo do fim
vale mais que começo promissor.

**Hipótese:** mais labs = mais chances de um resultado, sem custo proporcional, porque a
ordenação por fechamento serve primeiro quem está perto de concluir e o custo do despertar é
dominado por ler governança (já carregada quando o 2º lab chega).

**O que a refuta, e é o risco real:** 6 labs novos → 6 primeiros briefings → 6 notas de
exploração novas, cada uma com relógio de 3 ciclos do Artigo 6.4. **A maquinaria
anti-esteira tem 1 dia de idade e nunca foi medida sob carga.** Se em 4 semanas a razão
notas/propostas do conjunto **piorar** em vez de melhorar, a inscrição diluiu atenção em vez
de multiplicar chances — e o conserto seria suspender os labs do grupo 3, não desinscrever
tudo.

**Métrica de vigilância, além da principal:** número de notas **abertas** somado nos 9 labs.
Baseline hoje: **3** (todas do `IPR`, todas dentro do prazo). Se passar de ~8 sem nenhuma
proposta no conjunto, a esteira escalou junto com o número de labs.

**Estado:** aplicada; preflight verde (**21 ok, 0 erros**, contra 9 ok antes).
**Medir em: 2026-08-27.**
