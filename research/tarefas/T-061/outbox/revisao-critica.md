---
id: REV-CRITICA-T-061
tipo_documento: avaliacao.revisao_critica
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-061
ator: agente-2
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Parecer de mérito — T-061

Postura: refutar. **Severidade do parecer: `maior`.** A conclusão da entrega sobrevive — a
tarefa morre, e morrer aqui é o resultado bom; o escopo de uma das duas razões publicadas, não.

Parecer canônico: `research/revisoes/RC-T-061-o-nenhum-dos-tres-cpp-implementa-4p-l-2-27m-2-de-secao-0-e-s.md`.

Tudo abaixo foi remedido do disco por este ator: reexecutei `outbox/codigo/medicao.js` e
comparei byte a byte com a saída congelada; li `hecke_ap.js`, `m2_ec_detrended.cpp`,
`m2_ec_psiE.cpp`, `m2_ec_fast.cpp` e `formula_4p.js` do bundle; recortei `decompor4p` e
`eisenstein` verbatim do fonte congelado e os rodei um contra o outro; e rodei por conta
própria cada um dos cinco comandos de encaminhamento de `outbox/propostas.md`. Nenhum número
deste parecer foi reusado da entrega sem ser regenerado.

---

## Contrato e execução

**Ator deste parecer: `agente-2`.** Registro no corpo porque `revisao-critica.js criar` recebeu
`--ator agente-2` e não gravou o campo no frontmatter — é a anatomia que `OP-108` e `OP-139` já
medem, e não abro oportunidade nova por ela.

**O que a entrega promete.** `tarefa.md` fixa quatro cláusulas de morte sobre dois arquivos:
(1) `hecke_ap.js` não multiplica dois resíduos `< p`; (2) ele só roda abaixo de `9,49e7`;
(3) nenhum número da tabela de `C-012` depende dele; (4) os dois arquivos não existem mais.

**O que o artefato de fato mede.** Leitura estática de tipo por escopo sobre seis fontes
congelados (`outbox/codigo/medicao.js`), mais uma execução diferencial de `decompor4p` recortada
do fonte, mais um `grep` sobre os três `.cpp`. Reexecutei o instrumento: saída **byte-idêntica**
às 241 linhas de `outbox/tabelas/saida_medicao.txt`.

**A lacuna.** As cláusulas 1, 2 e 4 são decididas por medição direta e a decisão está certa. A
cláusula 3 é decidida por um `grep`, e o `grep` mede ausência de *string*, não ausência de
*algoritmo* — é o Achado 1. Cláusula 3 continua disparando pela escala, e por isso o veredito
final da entrega sobrevive.

**Nota de eixo, não achado.** §0 declara `Estado de execução: passou` enquanto §6 conclui que a
tarefa **morre** por duas cláusulas. Se `passou` é o rótulo certo para uma tarefa cujo critério
de morte disparou é conformidade, não mérito: fica para o `revisor-integrador`, e registro aqui
só para que não passe em silêncio.

## Achados

### Achado 1 — `maior` — a ausência medida é de string, e a conclusão é sobre algoritmo

§0 afirma, em negrito, como uma das duas razões pelas quais a tarefa morre: *"nenhum dos três
`.cpp` que produzem os números da tabela de `C-012` implementa `4p = L² + 27M²`"*. §5 repete
(*"**Nenhum dos três implementa `4p = L² + 27M²`**"*), §5 os classifica como *"outra rota
algébrica"*, e §7 anomalia 3 constrói sobre isso a afirmação de que *"Motor V9" nomeia dois
algoritmos diferentes*.

**O instrumento foi `grep -nE "27|cornacchia|eisenstein|Motor|V9|L\*L|4\*p|4LL\*p"`.** Ele mede
que a forma `L² + 27M²` não está escrita ali. Não mede que a decomposição não seja calculada.

**A evidência contrária estava dentro da própria saída do `grep`.** O padrão `4LL\*p` casa
`m2_ec_detrended.cpp:30`:

```
m2_ec_detrended.cpp:30:        long long disc=4LL*p-3LL*ss*ss; if(disc<0)break;
m2_ec_psiE.cpp:49:            i64 rem = 4 * p - u * u;          (+ rem%3, v2=rem/3, v=sqrt(v2))
m2_ec_fast.cpp:44:            i64 rem=4*p-u*u;                  (idem)
```

Os três resolvem **`4p = a² + 3b²`**. `4p = L² + 27M²` é o mesmo `4p = a² + 3b²` com `b = 3M`.

**Medido, não argumentado.** Recortei `decompor4p` (`hecke_ap.js:42-55`) e `eisenstein`
(`m2_ec_detrended.cpp:28-37`) verbatim do fonte congelado e comparei:

| medição | resultado |
|---|---|
| primos `p ≡ 1 (mod 3)` em `[7, 200 000]` | `8 988` |
| `(s,t)` de `eisenstein` reproduz o `(L,M)` de `decompor4p` | **`8 988/8 988`** |
| `±L` está no vetor `c[6]` que `compute_ap` itera (`m2_ec_detrended.cpp:81`) | **`8 988/8 988`** (0 falhas) |
| **todos** os pares `(s,t)` com `s²+st+t² = p`, `p ≤ 50 000` (qualquer associado que `cornacchia` ou `eisenstein_bf` devolva) | `30 672` pares |
| exatamente um de `{(2s+t, t), (s+2t, s), (t−s, s+t)}` tem `3 \| b` e reproduz `(L, M)` | **`30 672/30 672`**, zero contraexemplos |

Isto é: `m2_ec_detrended.cpp` **calcula** a decomposição que `4p = L² + 27M²` nomeia — `L` é
literalmente um dos seis candidatos que `compute_ap` percorre —, apenas em outra coordenada e sem
o nome. A afirmação de §5 é falsa como escrita.

**Anatomia.** É a pergunta 9 do papel transposta para artefato interno: afirmação de **ausência**
sobre um texto inteiro, sustentada por instrumento que só vê parte dele. Aqui, ao contrário do
caso externo, o corpo estava no bundle e podia ter sido lido.

**Por que `maior` e não `bloqueante`.** O veredito da tarefa sobrevive: a cláusula 2 dispara sem
ambiguidade (`LIMIT = 5000n`, `const`, não lido de `argv` — conferi em `hecke_ap.js:57`), e a
cláusula 3 continua disparando pela escala (`5 000` contra `10^8`/`10^9`), que é argumento
independente do `grep`. O que cai é o escopo: a entrega mede *"a fórmula não está escrita nos
`.cpp`"* e publica *"os `.cpp` usam outra rota algébrica"*.

**Menor conserto.** Trocar, em §0, §5 e na proposta 3, *"nenhum dos três implementa
`4p = L² + 27M²`"* por *"nenhum dos três escreve a forma `L² + 27M²`; os três resolvem
`4p = a² + 3b²`, da qual `(L, M)` sai por mudança de coordenada elementar"*, e apoiar a cláusula
3 apenas na escala. Nenhuma reexecução é necessária.

### Achado 2 — `menor` — §6.1 diz que a lacuna de `T-056` foi medida; §9 recusa afirmar sobre a versão que a lacuna descreve

§6.1: *"a lacuna que `T-056` §6.1 declarou como 'a única que impede fechar com certeza total' foi
medida"*. §9: *"os bytes medidos são os de hoje (…) **não afirmo nada sobre a versão que produziu
a tabela**"*.

A lacuna de `T-056` é sobre o **produtor** de `C-012`, isto é, sobre a versão de maio/2026. O que
foi medido é a versão congelada hoje (`sha256 6ece5c5f…`). As duas frases apontam em direções
opostas sobre o mesmo objeto, e um leitor futuro que só encontrar §6.1 lerá a lacuna como fechada.

A entrega não promove nem retrata claim nenhum com base nisso — `C-012` sai como entrou,
retratado por `R-09` —, e por isso o defeito é documental e não altera conclusão.

**Menor conserto.** Em §6.1, qualificar: *"a lacuna foi medida **na versão congelada neste
bundle**; sobre a versão de maio/2026 nada foi medido"*. Uma linha.

### Achado 3 — `menor` — 3 dos 5 comandos "prontos" de `propostas.md` não rodam

§7 e §10 declaram que as propostas vêm *"com o comando de encaminhamento pronto"*. Rodei os
cinco: os três de `--tipo defeito` falharam com `--classe obrigatoria em tipo 'defeito'`. A
consequência real é que a **classe** — campo pelo qual a fila é triada — acabou escolhida por
mim, que admiti, e não por quem mediu o defeito.

**Menor conserto.** Nada a corrigir nesta entrega além do rótulo "pronto"; a lacuna de ferramenta
está registrada em `OP-291`.

## Explicação rival

A explicação mais barata que produziria a mesma saída: **os bytes congelados não são os bytes que
rodaram.** O baseline versionado é dois meses posterior às corridas de 16/mai/2026 (`OP-153`), e
uma versão de maio de `hecke_ap.js` poderia ter outro `LIMIT` e outro tipo no caminho modular —
o que reabriria exatamente a hipótese que a tarefa declarou morta.

**Ela não foi excluída, e não é excluível com o bundle que existe.** Não é bloqueante porque a
entrega a declara em §9 e escopa *cada* afirmação de escala ao `sha256` congelado, e porque
nenhum claim é promovido, retratado ou enfraquecido a partir dela.

**Mas o Achado 1 empurra essa rival para cima, não para baixo.** O argumento da entrega para
separar `hecke_ap.js` da produção era *"os `.cpp` usam outra rota algébrica"*. Se os `.cpp`
calculam a **mesma** decomposição, a leitura de proveniência que §5 declarou indecidível — *"a
fórmula foi validada ali antes de ser reimplementada"* — fica **mais** plausível, não menos:
protótipo em JS a `5 000` e reimplementação em C++ a `10^8` é exatamente o que se esperaria ver.
Isto não derruba a cláusula 3 na leitura mensurável que a entrega adotou; torna a outra leitura
mais viva, e é a tarefa `T-084` (admitida nesta rodada) que pode decidi-la.

## O que não caiu

Tentei derrubar e não consegui:

- **os quatro sítios de multiplicação de `hecke_ap.js` são BigInt.** Conferi por leitura direta
  do fonte congelado, sem passar pelo instrumento: `L29` (`powerMod`), `L36` (`calcularAp`),
  `L113` e `L205` (`modInv`). A cláusula 1 **não** dispara, e está certo;
- **`LIMIT = 5000n` (`L57`) é `const` e o arquivo não lê `argv`.** Conferido. A cláusula 2
  dispara, e sozinha já mata a tarefa;
- **o teto de `2^51` de §4 é derivação válida, não extrapolação.** `L·L ≤ 4p` e `27·M·M ≤ 4p` pela
  própria identidade `L² + 27M² = 4p`; ambos cabem em `2^53`. A entrega mediu só até `10^9` e
  declara os `2^51` como derivados — leitura honesta do que tem;
- **o instrumento é reprodutível.** `node research/tarefas/T-061/outbox/codigo/medicao.js`
  devolveu saída **byte-idêntica** às 241 linhas congeladas;
- **a correção de escopo de §2.1 é real e foi bem registrada.** `L` é `Number` em `decompor4p` e
  `BigInt` no laço principal; um classificador por linha inverteria a resposta. Reconhecer isso
  em vez de esconder é o que torna o rótulo conferível;
- **§8 está certo ao dispensar modelo nulo.** `0/820` e `185/820` varrem exaustivamente um
  intervalo fechado, sem amostragem: é propriedade determinística da grade IEEE-754, não
  estatística candidata;
- **o gate de tautologia (§3 do papel) não se aplica.** Nenhuma fórmula fechada sobe a R2+ nesta
  entrega, nenhum claim é promovido, e `C-012` sai retratado por `R-09` como entrou. Registro que
  o gate foi conferido e passou por não-aplicabilidade, não por aprovação.

E o achado central da tarefa sobrevive inteiro: **o tipo que `T-056` procurava não está em
`hecke_ap.js`** — não no caminho modular, que é BigInt, e não no caminho em `double`, cujos dois
produtos são `O(p)` e não `O(p²)`. Morrer aqui é o resultado bom, e a entrega está certa nisso.

## Oportunidades

Confirmei as 6 propostas de `outbox/propostas.md` — 5 aceitas, 1 recusada:

| # | tipo | decisão | destino |
|---|---|---|---|
| 1 | oportunidade | **aceita** | `OP-288` (`defeito`/`passivo-cientifico`) |
| 2 | oportunidade | **aceita** | `OP-289` (`defeito`/`passivo-cientifico`) |
| 3 | oportunidade | **recusada** | — |
| 4 | oportunidade | **aceita** | `OP-290` (`defeito`/`residuo-de-conserto`) |
| 5 | oportunidade | **aceita** | `OP-287` (`registro`) |
| 6 | tarefa | **aceita** | `T-084` |

**Motivo da recusa da 3** (*"o rótulo Motor V9 nomeia dois algoritmos diferentes"*): o `porque` da
proposta e o título que ela gravaria na fila afirmam *"NENHUM implementa `4p = L^2 + 27M^2`"* — a
medição refutada pelo Achado 1. A ambiguidade do rótulo "Motor V9" pode muito bem ser real, mas
entraria na fila permanente apoiada numa afirmação falsa, e quem a triasse leria o título como
medição. Não reescrevo a proposta: propor é do executor, e refilá-la exige remedir.

**Aberta por mim nesta rodada:** `OP-291` — `propor.js confirmar` manda encaminhar toda proposta
de tipo `oportunidade` por `oportunidades.js criar`, mas `propostas.md` não tem campo `classe` e
`oportunidades.js` recusa `--tipo defeito` sem ela (Achado 3).

**Não abro oportunidade** para o Achado 1: ele é sobre esta entrega, e o parecer é o veículo. O
Achado 2 é conserto de uma linha. O eixo de conformidade de `passou` × *"a tarefa morre"* fica
para o `revisor-integrador`.

## Menor conserto

Este parecer é `maior`, não bloqueante: **não impede integração**, e exige reescrita de escopo.
Basta, e nesta ordem:

1. **§0, §5 e a proposta 3** — trocar *"nenhum dos três implementa `4p = L² + 27M²`"* por
   *"nenhum dos três escreve a forma `L² + 27M²`; os três resolvem `4p = a² + 3b²`"*, e apoiar a
   cláusula 3 **apenas na escala** (`LIMIT = 5000n` contra `10^8`/`10^9`);
2. **§7 anomalia 3** — recuar de *"nomeia dois algoritmos diferentes"* para *"nomeia duas
   coordenadas do mesmo algoritmo, e a atribuição da fórmula ao arquivo errado permanece"*;
3. **§6.1** — acrescentar *"na versão congelada neste bundle"* à frase sobre a lacuna de `T-056`;
4. **§7/§10** — retirar o adjetivo "pronto" dos comandos de `--tipo defeito`.

Nenhum dos quatro exige reexecutar nada. O veredito da tarefa — morre pelas cláusulas 2 e 3 — não
muda.
