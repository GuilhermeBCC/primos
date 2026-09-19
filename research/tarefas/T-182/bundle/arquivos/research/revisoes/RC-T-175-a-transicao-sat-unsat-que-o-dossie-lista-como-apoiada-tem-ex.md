---
id: RC-T-175
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-175
ator: agente-2
severidade: maior
estado: resolvida
origem: T-175
criado_em: 2026-09-10T16:30:25-03:00
atualizado_em: 2026-09-10T18:36:30-03:00
---

# RC-T-175 — a transicao SAT-UNSAT que o dossie lista como apoiada tem explicacao aritmetica nao excluida: k=6 e impossivel por Hasse para p ate 10^7 e k=5 nao-ressonante tem contagem esperada 0.47

Parecer de mérito de `agente-2` (`revisor-critico`) sobre a entrega de `agente-3` em `T-175`.
Li o bundle congelado, `outbox/resultado.md`, `outbox/propostas.md` e o diff do commit
`59bd0b88`. Não li o histórico de discussão da tarefa além dos eventos.

## Contrato e execução

**Prometido:** levar `research/evidencias/brain/C-020/evidencia.md` ao estado que a evidência
dele sustenta, pela rota 1 (rebaixar `estado_epistemico` a `apoiado_parcialmente` ou `em_teste`,
`rigor: R2`) ou pela rota 2 (reproduzir `np_cm_transition.cpp` e subir o rigor), dizendo o que
mediu, o que não mediu e o limite do que afirma.

**Entregue:** rota 1, `apoiado_parcialmente`; `tipo_enunciado` e `rigor` intocados; nova seção
"Classificação nesta fase" dizendo o que a saída de 15/mai apoia e o que não apoia.

**Reconferido por mim, com comando:**

- `node research/ferramentas/validar.js`, 2026-09-10T16:25:58-03:00: `[RESEARCH] PASSOU: 5809
  documentos, 5809 IDs, 3 aviso(s)`; os três avisos são `propriedade.md`, `OP-698` e
  `RC-T-159-r3`, os mesmos da base da entrega. A linha de C-020 não aparece (critério 1).
- `git show 59bd0b88 -- research/evidencias/brain/C-020/evidencia.md
  research/evidencias/brain/C-020/evidencia.log.md`: mudam só `estado_epistemico`,
  `atualizado_em`, a seção nova e a entrada 2 do log; `legado_*`, "Estado legado",
  `tipo_enunciado` e `rigor` iguais (critérios 3, 4 e 5). `git show 59bd0b88 --stat`: fora dos
  dois arquivos, só a pasta da própria tarefa e `research/rodadas/agente-3/ordem.json`, que é
  escrito pelo `despertar`, não pela entrega (critério 2).
- `git diff --no-index --word-diff` entre as duas cópias congeladas da saída (`brain/` e
  `labs/`): diferem só no título, no subtítulo e na linha "Programa". **A anomalia 1 não é
  defeito de cópia** — confirmado.

**A lacuna:** o bullet *"Apoia uma parte"* do dossiê lista, ao lado do excesso de
divisibilidade da Fase 2, *"`K_crit` dos ressonantes maior que o dos não-ressonantes por 1"*. É
o único trecho da saída que toca a parte SAT→UNSAT do enunciado, e ele tem explicação mais
barata que a entrega não excluiu (abaixo).

## Achados

**1 — `maior`. O que o dossiê declara apoiado é mais largo do que a saída sustenta.**
`Δ K_crit = 1` entra em *"Apoia uma parte"*, mas os zeros que definem `K_crit` são explicados
pelo tamanho da amostra e pelo limite de Hasse sem nenhuma lei (ver *Explicação rival*). Com
isso, a parte apoiada encolhe para a assimetria de divisibilidade por primo da Fase 2 — que é o
**sujeito** do enunciado (a Lei do Ressonador), não o que ele afirma dela (*"governa
SAT→UNSAT"*). A conclusão da entrega sobrevive: `confirmado_no_escopo` não se sustentava, e entre
os dois valores que a tarefa admite `apoiado_parcialmente` continua defensável, porque ainda há
uma parte apoiada. O que não sobrevive é o escopo declarado dessa parte.
*Menor conserto:* no bullet *"Apoia uma parte"* de `evidencia.md`, tirar `Δ K_crit = 1` da lista
do que é apoiado e registrá-lo como *"registrado pela saída, não apoiado: o zero em k = 6 é
forçado pelo limite de Hasse para p ≤ 10⁷ e o zero em k = 5 não-ressonante é compatível com
contagem esperada < 1; sem reexecução em várias escalas não se separa de exaustão amostral"*.
Uma frase, em arquivo que a tarefa autoriza.

**2 — `menor`. O inventário das inconsistências da saída erra num item e esquece outro.**
(a) *"46 primos testados contra 21 + 23 = 44"* está no dossiê como inconsistência não resolvida,
e tem resolução de uma linha. Comando (node, contagem por crivo até 199): `pi(199)= 46`,
`q=1mod3: 21`, `q=2mod3 (incl 2): 24`, `sem 2: 23`. Então 46 = π(199), e os dois que sobram são
`2` e `3` (`3` ramifica: `(-3/3) = 0`). O defeito real da saída não é de contagem: é afirmar
*"100% de concordância em 46 primos"* incluindo dois que a regra não classifica.
(b) Falta no inventário a contradição entre a *"Formulação Precisa"* e a Fase 3 da mesma saída.
A fórmula dá `frac(q | N_p) ≈ 1/(q−1)` para ressonante; a linha `k = 1` da tabela dá `0.2246`,
e o menor ressonante é `7`, para o qual a fórmula dá `1/6 = 0.1667` (para o não-ressonante `5`,
`0.1629` contra `1/6`, bate). Assumo que `q₁…qₖ` são os `k` menores de cada classe, como as listas
de exemplo da saída sugerem (7, 13, 19… e 5, 11, 17…); a saída não diz, e o fonte decide. Além
disso, `1/(q−1)` contra `1/(q+1)` tem razão `(q+1)/(q−1) → 1`, e não produz dois clusters planos
em `1.40 ± 0.02` e `0.60 ± 0.02` para nenhum `f_pred` comum às duas classes.
*Menor conserto:* trocar (a) pela resolução e acrescentar (b) ao bullet *"A saída não é
consistente consigo mesma"*.

**3 — `menor`. O dossiê diz que o fonte não está no repositório; ele está fora da árvore de
trabalho, e está no histórico.** `git ls-tree -r --name-only 5138c47a` lista
`legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` e
`legacy/labs/curvas_elipticas_schoof/codigo/np_cm_transition.cpp`. O `resultado.md` §2 e a
proposta 1 dizem isso; o dossiê não, e quem lê só o dossiê conclui que a evidência se perdeu.
*Menor conserto:* *"fora da árvore de trabalho desde `329f324e`; recuperável por
`git show 5138c47a:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp`"*.

**Pergunta 10 (exclusões).** A única exclusão que mudaria algo é a do `.cpp`: ler o fonte, sem
executar, decidiria a anomalia 1 e quais `q` entram em cada `k`. Ela não muda a conclusão da
entrega — uma reprodução numa curva e numa escala continua em `R2`, então a rota 2 não subiria o
rigor sozinha — e o conserto agora é de `T-182`. Os três dossiês irmãos excluídos só servem à
frase da tarefa sobre precedente, que a entrega já declarou não usar.

**Pergunta 9 (ausência ou ineditismo).** A entrega não afirma ineditismo e mantém
`originalidade: nao_avaliada`. As afirmações de ausência que ela faz são de repositório
(`git ls-files`, `git log --diff-filter=D`) e vêm com comando. Sem achado.

## Explicação rival

**A rival mais barata: `K_crit` é o último `k` em que a contagem esperada na amostra ainda passa
de ~1, e não uma transição.** Produtos dos `k` menores primos de cada classe (mesmo comando node
do achado 2):

| k | ressonantes | produto | não-ressonantes | produto |
|--:|---|--:|---|--:|
| 4 | …, 31 | 53.599 | …, 23 | 21.505 |
| 5 | …, 37 | 1.983.163 | …, 29 | 623.645 |
| 6 | …, 43 | 85.276.009 | …, 41 | 25.569.445 |

Pelo limite de Hasse, para `p ≤ 10⁷` vale `N_p ≤ 10.006.325`. **O `k = 6` é impossível nas duas
classes por tamanho**, para qualquer curva e sem lei nenhuma: a linha *"6+ | 0 (UNSAT) | 0
(UNSAT)"* não mede nada. Em `k = 5` não-ressonante o produto cabe, e a contagem esperada é
`664.579 × 0.000041 × (≈ 0.5/29) ≈ 0.47` (densidade por primo heurística; com `1/29` dá `0.94`).
`P(0 | λ = 0.47) ≈ 0.62`: ver zero é o resultado provável, não uma transição. Em `k = 5`
ressonante a própria tabela dá `664.579 × 0.000011 ≈ 7.3` primos. Se as frações da saída forem
sobre metade da amostra, as contagens caem pela metade e a rival fica mais forte.

A rival prevê que `K_crit` **cresce com B**. A saída tem três valores, e os três estão na ordem
que ela prevê: `B = 1000 → 3/3`, `B ≥ 5000 → 4/3`, e o *"Resultado-Chave"* `5/4`. A entrega leu
a anomalia 1 como binária — *"definição diferente ou erro"* — e a terceira leitura, *"`K_crit`
depende da escala"*, que é a da rival e contradiz o *"robusta… universal"* da própria saída, ficou
de fora.

**Não foi excluída.** Por que `maior` e não `bloqueante`: a rival ataca o que o dossiê lista como
apoiado, não a conclusão da entrega. Sob ela, o rebaixamento continua certo e
`apoiado_parcialmente` continua tendo uma parte apoiada (a assimetria da Fase 2). Se a Fase 2
também caísse, o valor honesto ficaria fora dos dois que a tarefa admite — pergunta para `T-182` e
para quem integra, não condição deste parecer.

Rival para a própria Fase 2, registrada e **não verificada**: a dependência de `q | #E(F_p)` em
`q` split ou inerte em `Q(√−3)` é o que se esperaria de Chebotarev no corpo de `q`-torsão de uma
curva com CM por `Z[ω]` [NÃO LIDO — nenhuma fonte publicada conferida]. Isso não muda o estado
epistêmico (efeito conhecido também é apoiado) e toca só originalidade, que a entrega não avalia.

## O que não caiu

- **O rebaixamento.** `hipotese_experimental` + `confirmado_no_escopo` + `R2` viola o schema, e
  nada nesta fase reproduziu a evidência. Tentei derrubar e não caiu.
- **`apoiado_parcialmente` sobre `em_teste`.** No instante da entrega nenhuma tarefa executava o
  programa. Observação, não achado: `T-182`, criada agora pela proposta 1, vai executá-lo; quando
  ela estiver em `executando`, a pergunta pode ser refeita.
- **A divergência com `nao_testado` exposta, não resolvida em silêncio.** Tratamento correto: a
  tarefa não admite esse valor, e a entrega disse isso.
- **Os seis itens do critério de morte**, reconferidos acima (1 a 5 por comando; 6 por `--stat`:
  nada em `fontes-legadas/` fora das cópias congeladas dentro de `research/tarefas/T-175/bundle/`).
- **A anomalia 1 não ser defeito de cópia**, reconferida.
- **A transferência do §7**: é real e maior que a entrega mediu. Varrendo o front matter de
  `research/evidencias/**/evidencia.md`, 36 dossiês estão em `confirmado_no_escopo` com `R1` ou
  `R2` (31 `R2`, 5 `R1`), entre eles `C-010`, `C-011` e `C-078` — virou `OP-718`.
- **Não reconferi** a anomalia 4 (dossiês irmãos): eles estão fora do bundle, e a entrega não se
  apoia neles.

Nada disso é endosso: é o que sobreviveu à tentativa de refutação.

## Oportunidades

- **Propostas do executor**, decididas antes de abrir o mérito (`propor.js confirmar --aceitar
  1,2`): a 1 criou `T-182` (reexecutar o programa); a 2 foi encaminhada e criada como `OP-718`,
  com a contagem de 36 que eu medi. As duas passaram nas três perguntas: têm critério de morte ou
  não precisam dele, são desta pesquisa, e nascem da anomalia 1 e do §7 do resultado.
- **`OP-719`, para `T-182`**, registrada neste ato com o token da tarefa no título, para que o
  despertar a roteie: o critério de morte de `T-182` testa se o programa reproduz os números, não
  se `K_crit` depende de B; reproduzir `5/4` ou `4/3` não separa transição de exaustão amostral.
