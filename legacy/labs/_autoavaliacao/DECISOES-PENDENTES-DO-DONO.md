# Decisões pendentes do dono

O que nenhum agente do loop pode resolver sozinho — ou porque o arquivo é seu
(`constituicao.md`, `orcamento.md`), ou porque é decisão de escopo e gasto.

Aberto em 2026-07-30. **Nada aqui está aplicado.**

> **Varredura de 2026-07-30:** este arquivo nasceu só com o que a autoavaliação
> produziu e **estava incompleto** — havia escaladas abertas no `STV` desde
> **27/jul** que ele não listava. Consolidadas abaixo como §5–§7. Lição de
> processo: a seção "Pendências de escalada ao usuário" existe em cada
> `<lab>/pesquisa/estado.md` e **ninguém as agrega** — é preciso varrer os três
> labs, não confiar num arquivo central que só um agente alimenta.

---

## ✅ RESOLVIDAS EM 2026-07-30

| # | decisão | resposta do dono |
|---|---|---|
| **1** | 10 ou 20 ciclos/semana? | **removido por inteiro** — nem global, nem por lab. `MER` reativado. Ver `MU-007` |
| **2** | Artigo 3: coluna de estimativa + "nulos distintos" + escopo §27 | **aplicados** — constituição **v2.1.0**. Nenhum requisito enfraquecido; o defeito era de tipagem (`AV-001`) |
| **4** | O `IPR` deve continuar? | **sim, com TETO DE 3 CICLOS** para sair `IPR-P-002`; não saindo, arquiva a linha `δ_k` |
| **6** | `STV`: investigar a duplicação? | **sim, mas varredura ÚNICA e limitada — não vira lab.** Entregável e critério de descarte definidos na `OP-034` |
| **8b** | Que direção o `MER` recebe? | **`D-005`** — o null que absorve `π(x)` exato (`LT-002`). Última carta declarada do lab |
| **5** | `STV`: aplicar as 3 correções no `README.md`? | **"aplicar"** — as 3 aplicadas em 30/jul; as 2 do `LOG_PESQUISA.md` já haviam sido feitas pelo diretor. Cadeia `c₅`/`c₃(Γ)`/`K₅` agora declarada como **validação numérica de `C-075`** nos dois arquivos |

Texto original preservado abaixo (§43 — registro datado se clarifica com nota, não
se reescreve).

---

## 1. ~~Contradição viva de orçamento: 10 ou 20 ciclos por semana?~~ ✅ RESOLVIDA (removido)

| documento | diz |
|---|---|
| `_governanca/orcamento.md` | "**ciclos por semana: 20** por lab" |
| `_governanca/protocolo.md` | "O orçamento é **10 ciclos** não-ociosos por lab, por semana ISO, e só isso" |
| `_governanca/LABS-INSCRITOS.md` | tabela de inscritos: "**10 ciclos**" nos três labs |

O `orcamento.md` é o documento **autoritativo** sobre orçamento e é o que discorda dos
outros dois. Venho aplicando a leitura conservadora (**10**), que é a regra de desempate
do meu próprio prompt, mas isso é remendo: o `MER` está **pausado como 10/10** e, se o
número certo for 20, ele está parado sem motivo há dias.

**Decisão pedida:** qual vale. Depois disso, alinhar os outros dois documentos.

**Por que nenhum detector pegou:** `detectar-contradicoes.js` compara **status de claim**
(✅/retratado/OP em duas seções). Constantes numéricas de governança estão fora do escopo
dele. Registrado em `REGISTRO-MUDANCAS.md` como melhoria em fila.

## 2. ~~Artigo 3 — os dois esclarecimentos do `AV-001`~~ ✅ APLICADOS (constituição v2.1.0, 30/jul)

Detalhe e evidência em `AV-001-calibracao-dos-portoes.md`. Em uma linha cada:

1. **Coluna para afirmação de estimativa.** O Artigo 3.1 pede vitória preditiva entre
   modelos rivais; o resultado central do `IPR` (`δ_∞(3) ≈ 0,9293`) é uma **estimativa** e
   **não tipa**. Proposta: para estimativa, exigir *valor estável sob ≥2 métodos de
   estimação independentes, com discrepância menor que o efeito alegado* — que é
   **exatamente o que o Exp07 já fez** e o motivo de ele ter recebido R2.
2. **Definir "nulos distintos"** (Artigo 3.2): *diferem no que PRESERVAM, não em como são
   amostrados; canônico e microcanônico da mesma restrição são o mesmo nulo.* Custou ao
   `IPR` um item de exploração descobrir isso sozinho.
3. **(menor) Delimitar o escopo do §27** — controles para medição de dependência; razão de
   contagens está fora. Hoje toda nota re-argumenta a mesma isenção.

**Nenhum dos três afrouxa exigência.** O `AV-001` mostra que os portões **não** são
impassáveis; o defeito é de **tipagem**, não de dureza. Afrouxar destruiria o que funciona
sem consertar o que trava.

## 3. Compactação física do `estado.md` do `IPR` — spec pronta, não aplicada

`MU-004` criou a regra (≤150 linhas); a cirurgia no arquivo **não** foi feita porque
`T-007` estava `em execucao` em 30/jul e reestruturar o arquivo sob o executor arriscaria
corromper a leitura da seção "Tarefa delegada" — a mesma classe de bug que originou o
`verificar-loop.js`.

Spec para o próximo diretor aplicar, em ordem, **com tarefa parada**:

1. mover tudo sob `## Historico de tarefas encerradas` para `pesquisa/estado-historico.md`,
   deixando no `estado.md` um ponteiro de uma linha (**−450 linhas**);
2. fundir as **4** seções "Portão do brain" (ciclos 4, 5, 6, 7) numa tabela única
   `ciclo · termos buscados · IDs achados · ausências registradas` (**−120 linhas**);
3. fundir as **4** seções "Decisão de direção" mantendo só a mais recente por extenso e
   uma linha por ciclo anterior, com ponteiro para o `diario.md`, que é o registro
   cronológico (**−200 linhas**);
4. conferir que a seção `## Tarefa delegada` continua sendo **a primeira** e a **única**
   com campo `- status:` — rodar `verificar-loop.js` depois.

Alvo: **1 084 → ~150 linhas**, sem perder nada de disco.

## 4. ~~Escopo: o `IPR` deve continuar?~~ ✅ DECIDIDO: sim, com teto de 3 ciclos (ver `IPR/pesquisa/estado.md`, topo)

**Não é recomendação de encerrar** — é o pedido de que alguém decida, porque hoje
ninguém tem esse papel.

A favor de continuar: a `N-005` produziu o **primeiro dado positivo do lab** (resíduo
contra o nulo `R` em 12/12 células, `z` = +2,16 a +4,30, sinal positivo em 12/12); o
holdout `n ∈ {80,100,120}` segue **intacto**; e o `B-007` está atacando um confundidor
bem identificado.

Contra: são **7 ciclos, 0 propostas**, e a `N-005` já localizou o resíduo na
**viabilidade de produto** — restrição de tamanho, que é o desfecho de teto de recompensa
**mais baixo** dos três que a escada previa. Se o `B-007` confirmar, a linha `δ_k` pode
ter chegado ao fim do que rende, e o certo é arquivar com nota em vez de continuar.

**Pedido concreto:** um teto de ciclos para a linha `δ_k` — *"mais N ciclos; se não sair
proposta, arquiva"*. Hoje só existe o Artigo 7.4 (5 ciclos **sem ganho**), e como cada
ciclo entrega negativo de qualidade, ele **nunca dispara**. É a lacuna que permite a
esteira de confundidores continuar indefinidamente com trabalho impecável.

---

## 5. ~~`STV` — aplicar as 3 correções no `README.md`?~~ ✅ APLICADA em 2026-07-30

Autorização dada pelo dono. Aplicadas as **3** do `README.md` (linhas 47, 66 e 104,
com a redação exata que a `N-001` deixou pronta); as **2** do `LOG_PESQUISA.md` já
haviam sido feitas pelo diretor, que podia editá-lo. Conferido depois: não sobrou
nenhuma alegação de "sem precedente" que não esteja qualificada como **externa**.
A contradição declarada entre `README` e `LOG_PESQUISA` **acabou**.

Texto original abaixo.

`AGENTS.md` §11 proíbe o agente de modificar `README.md` sem autorização explícita,
então o diretor **não** editou — deixou a redação pronta na seção "Correção de
linguagem sugerida" da nota `STV/pesquisa/lab/notas/N-001-validacao-numerica-c075-*.md`
(linhas 47, 66 e 104 do `README.md`).

**O que muda:** os três trechos dizem hoje que a cadeia `c₅`/`c₃(Γ)`/`K₅` não tem
precedente direto localizado. É **falso** — o precedente é `C-075`, **interno**,
confirmado desde 24/mai/2026. Só linguagem de originalidade; **nenhum resultado
computacional muda**.

**Custo de não decidir:** o `README.md` fica em contradição **declarada** com o
`LOG_PESQUISA.md` (já corrigido). A contradição é conhecida e intencional, mas quanto
mais durar, maior a chance de alguém citar o `README` como se fosse corrente.

## 6. ~~`STV` — só corrigir a linguagem, ou investigar?~~ ✅ DECIDIDO: as duas; (b) como varredura única, não lab

A linha `c₅`/`S_512`/`K₅(P_p)` do `STV` — dezenas de itens de fila, `S1-146` a
`S1-227`, ~2 meses — é **algebricamente idêntica** ao claim `C-075`, confirmado por um
lab arquivado (`ramsey_paley_clique`). Nenhum dos dois soube do outro.

- **(a)** corrigir a linguagem e seguir a fila normalmente — **já feito** neste ciclo
  via `B-001`; ou
- **(b)** investigar por que a mesma fórmula surgiu em dois threads independentes do
  projeto sem cruzamento — **lição de processo possivelmente maior**, e é a hipótese de
  que existem mais casos não descobertos.

Registrada como `OP-034` no `ROADMAP.md`. **Não é gatilho formal do Artigo 7** (não é
promoção, não contradiz `avancos.md`, não anula veredito) — por isso está aqui e não
como parada dura.

**Nota da autoavaliação:** (b) é da mesma família do que esta pasta encontrou no `IPR`
(regra existia, ninguém aplicava). O padrão comum não é "agente errou" — é **ausência
de superfície compartilhada de status entre fluxos**.

## 7. `STV` — o lab tem dois fluxos que não se veem (informativo, 29/jul)

Entre 27 e 28/jul o `SCHEDULER_PESQUISA.md` próprio do `STV` executou **20 tarefas**
(`S1-229`–`S1-248`) sem consultar `pesquisa/estado.md`, e por isso a consolidação de
precedência de 28/jul fechou com "originalidade não provada" **sem citar `C-075`** —
que estava registrado no `estado.md` desde 27/jul.

A `LABS-INSCRITOS.md` prevê a convivência (scheduler manda na agenda, loop manda no
rito de promoção), mas **não prevê propagação de achado de um fluxo para o outro**.
Não bloqueia nada hoje; registrado porque é a causa raiz de §6.

---

## Sinalização — texto obsoleto que pode enganar um ciclo futuro

A seção "Pendências de escalada" do `MER/pesquisa/estado.md` ainda descreve o
**impasse do Artigo 6.1** ("1 exploração a cada 2 confirmações consumiu a única
exploração permitida"). Essa regra **foi removida** da constituição em 26/jul —
`orcamento.md` e `protocolo.md` registram a remoção e o motivo. O texto do `MER` é
histórico e **não** foi marcado como superado.

Não é decisão sua; é limpeza para o próximo diretor que atender o `MER`. Registrado
aqui para não se perder.

---

## 8. NOVA (surgiu ao remover o orçamento) — `MER` está a UM ciclo do Artigo 7.4

Remover o teto **despausou** o `MER`, mas destravou um lab que **não tem linha viva**:
as duas ideias dele estão esgotadas sob o Artigo 6.3 (residual absoluto P-001/P-002;
erro de contagem P-003/P-004, esta **REFUTADA** por veredito mecânico).

E o contador de ciclos sem ganho consecutivos está em **4 de 5**. O próximo ciclo sem
ganho **dispara a escalada obrigatória** do Artigo 7.4.

**Duas decisões, e a primeira estava aberta desde 26/jul sem carregar peso — agora
carrega:**

1. ~~**Refutação conta como "ciclo sem ganho"?**~~ ✅ **RESOLVIDA em 2026-07-30:
   NÃO conta.** Decisão do dono. `MER` recontado de **4/5 para 0/5** — o ciclo mais
   recente dele é o veredito de `P-004`, agora ganho, e o contador é de consecutivos.
   **Aplicado junto, e era obrigatório:** "ganho" ganhou definição **positiva** em
   `protocolo.md` — **ganho é FECHAMENTO, não informação**. Sem isso, aceitar só a
   primeira metade teria removido um freio sem substituí-lo, e o 7.4 viraria decorativo
   (quase todo ciclo produz informação — foi assim que o `IPR` fez 5 notas e 0 propostas
   com o gatilho parado em 0). Divisão resultante: **6.4 cobra por nota**, **7.4 cobra
   por lab**. Ver `MU-009`.
2. **Que direção o `MER` recebe?** Despausar não fornece hipótese. O aprendizado do
   veredito é reutilizável e vale mais que as duas linhas mortas: *as estatísticas testadas
   até agora não distinguem primos de sequências aleatórias de mesma densidade*. Uma linha
   nova só vale o esforço se a estatística tiver poder discriminante contra as nulas **por
   construção** (`LT-002`).
   **Opções:** (a) o diretor abre linha nova sob esse critério; (b) o lab entra em ciclos
   ociosos de backlog/bibliografia até haver candidato; (c) arquiva-se o lab.

**Por que isto está aqui e não foi decidido por mim:** (1) é convenção de contagem que
muda quando o Artigo 7 dispara — supervisão sua; (2) é decisão de escopo e gasto.
