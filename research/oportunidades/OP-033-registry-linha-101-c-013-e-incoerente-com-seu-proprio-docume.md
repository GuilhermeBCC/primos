---
id: OP-033
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-033
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-033 — REGISTRY linha 101 (C-013) e incoerente com seu proprio documento-base: datada 14/mai contra base de 17/mai, guarda 0.894 que a base chama insuficiente

## Oportunidade

A linha 101 do REGISTRY (C-013) esta incoerente com o documento que se declara sua base, independentemente da contradicao prosa contra tabela: e datada 14/mai enquanto a base e de 17/mai, guarda 0.894 (detrend LINEAR, que a base classifica como insuficiente) e cita como evidencia Drift residual e logaritmico, que e o achado que substitui esse valor por theta_LOG = 0.547.

## Por que vale

E separavel da decisao de merito sobre C-012/C-013: mesmo que o dono decida manter as duas linhas como confirmadas, a linha continua errada contra a sua propria fonte. Registrar em separado impede que o defeito seja enterrado junto com a decisao de merito, que e o que aconteceu ate agora. Alem disso os dois documentos-base discordam entre si na mesma corrida de 50.8M primos: o de 16/mai reporta theta_raw = 1.10 e detrended = 0.894; o de 17/mai reporta RAW = 1.200 e LINEAR = 0.893.

## Custo estimado

Baixo em execucao, alto em autoridade: uma linha do REGISTRY, que vive em obsidian/. Escolher qual valor vale (0.894, 0.893 ou 0.547) e revisao cientifica do dono, nao conserto de registro.

## Critério de morte

Comparar os dois documentos-base linha a linha para a mesma corrida. Se a diferenca 1.10 contra 1.200 e 0.894 contra 0.893 tiver explicacao declarada em algum dos dois (corridas distintas, arredondamento declarado), a incoerencia e aparente e esta oportunidade morre.

## Busca de duplicata

Buscado por C-013, por 0.894, por 0.893 e por linha 101 nas 47 fontes do bundle de T-033 e na fila OP-001..OP-030. OP-020 cobre a contradicao prosa contra tabela; este defeito e o que sobra depois de ela ser resolvida em qualquer direcao.

## Decisão

**Encerrada em 2026-08-14. A acusação como escrita cai; o defeito ao lado dela é real e foi
consertado.**

**O que cai.** A oportunidade afirma que a linha 101 é *"datada 14/mai contra base de
17/mai"*. A premissa é que a coluna `Data` registra quando a linha foi **escrita**, e o
próprio `REGISTRY` a refuta: `C-014`, três linhas abaixo, tem `13→21/mai`. Uma linha escrita
uma vez não tem duas datas de escrita; uma **medição** tem. `OP-038` já havia registrado
isso, e tem razão.

**O que é real, e nenhuma das duas viu.** O mesmo arquivo se contradizia: a linha 22 declara
*"Claims retratados: C-012, C-013"* enquanto a linha 100 mostrava `C-012` com **✅**. A
convenção de retratação existe e é aplicada em `C-004`, `C-034` e `C-046` — texto riscado,
`❌`, e o `R-NN`. `C-012` não a tinha. Agora tem:

> `| C-012 | ~~Σa_p/√p é soma correta para M₂ EC~~ | ❌ R-09 | … |`

O instrumento é mais duro que o registro: `m2_ec_psiE.cpp` imprime *"θ_EC (Σa_p/√p,
**ANTIGO**): 0.894 (era soma **ERRADA**!)"*. `R-09` retratou exatamente o enunciado de
`C-012`, em 17/mai.

**A varredura das 13, e dois falso-positivos meus.** Das 13 retrações, 6 citam claim. Três
estavam marcadas. Das outras três, **só `C-012` era defeito**:

| claim | por que não é defeito |
|---|---|
| `C-051` | `R-07` retrata *"Gaps seguem GUE"*; `C-051` diz *"não-GUE"* e *"Refuta GUE"*. É a **prova** da retração, não o retratado |
| `C-044` | `R-12` é retratação **parcial** da 4ª lei, e a linha de `C-044` já a documenta em texto. Leis 1–3 intactas |

A coluna de referência de uma retração mistura *o claim retratado* com *a evidência que a
sustenta*, e só ler o enunciado distingue os dois. Quase marquei `C-051` como retratado.

**O que ficou aberto:** `C-013` é declarado retratado **só no resumo** — a linha de `R-10`
retrata outra frase e cita `m2_generic_run.cpp`, não `C-013`. Marcá-lo com base só no resumo
seria afirmar mais do que a evidência sustenta. Registrado como `OP-053`, com as três saídas
possíveis e o critério que decide entre elas.

84 entidades recertificadas (`recertificar.js`).

---

## Verificação posterior — a marcação de `C-012` não escolheu nada, e o `REGISTRY` era o único fora de passo

Registrado em 2026-08-14, depois de a revisão independente de `OP-038` levantar a dúvida de
se marcar `C-012` teria antecipado uma escolha que a §3.8 da entrega de `T-033` reservava ao
dono. **Não antecipou**, e a verificação mostra algo mais forte.

**As três opções da §3.8, e o que cada uma faz com `C-012`:**

| opção | `C-012` | `C-013` |
|---|---|---|
| **A** | `❌ R-09` | `❌ R-10` |
| **B** | retira da lista de retratados | idem |
| **C** | `❌ R-09` | rebaixado por cláusula |

`A` e `C` fazem **a mesma coisa** com `C-012`. Marcá-lo é a interseção das duas, e a escolha
real entre elas — que segue do dono — é sobre `C-013`, deixado intacto e rastreado por
`OP-053`.

**A opção `B` está praticamente vedada, e não por opinião minha.** Ela exigiria, cumulativamente:

1. editar `obsidian/brain/.research/RETRACTIONS.md`, cuja linha 19 diz *"REGRA: Para adicionar,
   APENAS adicionar nova linha no final. **NUNCA editar linhas existentes**"*;
2. reverter `obsidian/brain/fronteiras/F-02_curvas_elipticas.md:27`, que **já** escreve
   o claim riscado como wikilink, seguido de *"Σa_p/√p é a soma correta para M₂ EC — RETRATADO"* — a fronteira aplicava a
   convenção há meses;
3. retratar `C-108`, que está `✅` e diz *"Explica R-09/R-10"* (`REGISTRY.md:110`).

**Ninguém no acervo defende que `R-09` está errada.** A busca por quem afirme hoje que
`Σa_p/√p` é a soma correta devolve apenas citações da frase **retratada**. Em sentido oposto,
`obsidian/brain/propostas_arquivadas/P-009_.../PROPOSTA.md:15` trata `R-09` como vinculante e
**condiciona a enação** de uma proposta a demonstrar que o estimador remove o termo trivial.

**E o defeito já tinha sido nomeado, há quase três meses.** A auditoria de 19/mai — integrada
ao canônico hoje mesmo, como `research/linhagens/ces/CES-auditoria-m2-ec-2026-05-19.md:49` —
registra: *"`obsidian/brain/REGISTRY.md` **ainda lista `C-012` como confirmado**"*, ao lado de
`R-09` em `RETRACTIONS.md`. É a mesma auditoria cujo bloqueio o cabeçalho da preparação
apagava (`OP-042`).

Ou seja: `RETRACTIONS.md`, `F-02` e uma auditoria de maio já tratavam `C-012` como retratado.
**O `REGISTRY` era o único fora de passo**, e a marcação o pôs em linha com os três — não
resolveu mérito científico nenhum.

**O que continua aberto, e é de mérito:** se a verificação de `C-108` a `X ≤ 20000` autoriza
retratar claims medidos a `10⁸`–`10⁹` (§3.5-B3). Essa pergunta tem oportunidade própria e
anterior — `OP-031`, sobre a razão de `C-108` não se manter fora da década testada — e a
marcação de `C-012` não a decide nem a impede.

**A revisão adversarial que eu havia encomendado para tentar derrubar este raciocínio não
chegou a concluir** (limite de sessão). A verificação acima foi feita por leitura direta dos
arquivos citados, e cada afirmação traz o caminho e a linha.
