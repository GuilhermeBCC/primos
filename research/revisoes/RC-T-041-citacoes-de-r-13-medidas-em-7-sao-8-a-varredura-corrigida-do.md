---
id: RC-T-041
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-041
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# RC-T-041 — citacoes de R-13 medidas em 7 sao 8: a varredura corrigida do executor nao cobre a notacao LaTeX dos mesmos simbolos

**Ator:** `agente-2`, papel `revisor-critico`. Postura: refutar. O que segue e o que
sobreviveu a tentativa, e nao endosso.

**Vocabulario de severidade.** O papel usa `bloqueante|substantivo|menor|observacao`; a
ferramenta que grava aceita `bloqueante|maior|menor` (`OP-068`, roteada a esta ordem). Neste
parecer a severidade maxima e `menor` — o unico valor que existe nos dois vocabularios — de
modo que `OP-068` **nao mordeu aqui**. Resultado negativo registrado: a divergencia so vira
perda de informacao quando o parecer precisa de `substantivo` ou `observacao`.

## Contrato e execução

A entrega promete, e o `resultado.md` afirma: 45 documentos `migrar=sim` do lote `sato-s5`
preparados na fase `preparada`, corpo **verbatim**, digest SHA-256 da origem registrado e
conferido, nenhum ID renumerado, nenhum campo epistemologico atribuido, nada escrito fora da
`outbox/`, `obsidian/` intocado, os 12 `talvez` nao decididos, e — sobre o portao — *"**7
citam, 0 dependem**"* de `R-13`.

Medi tudo isso de novo, do zero, sem reusar nenhum numero da entrega.

| o que a entrega afirma | como medi | resultado |
|---|---|---|
| 45 preparados | contagem em `outbox/linhagens/stv/` | **45** |
| corpo verbatim | `preparado.endsWith(copia_congelada)`, byte a byte | **45 de 45** |
| digest da origem confere | `sha256` recomputado contra o **arquivo vivo** em `obsidian/` **e** contra a copia congelada | **45 de 45**, nos dois |
| prefixo impresso no preparado | conferido contra o digest cheio da `propriedade-pendente.md` | **45 de 45** |
| IDs | unicidade e allowlist | **45 unicos**, 0 fora |
| campos epistemologicos | `rigor`, `nivel_rigor`, `status_epistemico`, `claim`, `confianca`, `validade`, `promocao`, `status` nos 45 front matters | **0** |
| 12 `talvez` intocados | caminhos dos 12 procurados na `propriedade-pendente.md` | **0** vazamentos |
| nada fora da outbox | `git status` | so `tarefa.md` e o evento da minha propria reserva |
| `obsidian/` intocado | `git status obsidian/` | **vazio** |
| constantes de `R-13` (`14712`, `43560`, `315p^3`, `3p^5`, `O256`) | grep nos 45 | **0 ocorrencias** — confere |
| criterio de morte (bundle > 1.000.000 B) | reproduzi a contabilidade de `montar-contexto.js` | **nao disparou**: 936.164 B registrados, e a ferramenta lanca `CONTEXT_TOO_LARGE` se passasse |
| `7 citam` | grep por `R-13` literal | **7** — reproduz |
| `7 citam` como **contagem de quem cita R-13** | grep pelos **simbolos** de `R-13` em toda notacao presente no corpus | **8** — nao reproduz |

**A lacuna e uma so, e e a ultima linha.** Onze das doze medicoes reproduzem exatamente. A
decima segunda nao, e ela e justamente a que a entrega apresenta como **correcao** de um
numero errado do bundle.

## Achados

### Achado 1 — `7 citam` e 8, e o oitavo e um dos tres pilares que a propria entrega nomeia — `menor`

`resultado.md` §3 e `auditoria` §5 afirmam, em negrito e sem qualificador: *"**7 citam, 0
dependem**"*. A entrega chega ao 7 corrigindo o 3 do bundle, e justifica a correcao invocando
a licao de `OP-074` — *"a varredura foi refeita por mim com a lista de termos do portao
**estendida**"*, incluindo `315p^3`, que o portao nao listava.

A lista estendida e: `c5(Gamma)`, `c₅(Γ)`, `O256`, `O₂₅₆`, `O₁₁`, `14712`, `43560`, `3p^5`,
`315p^3`. Ela cobre o simbolo em **duas** grafias: unicode com subscrito e ASCII plano. O
corpus deste lote escreve os mesmos simbolos numa **terceira**: LaTeX.

Medido em `STV-auditoria-tautologia-c6-resultado.md`:

| simbolo de `R-13` | grafia no arquivo | esta na lista do executor? |
|---|---|:--:|
| `O₂₅₆` | `$O_{256}$` | nao |
| `O₁₁` | `$O_{11}$` | nao |
| `c₅(Γ)` | `$c_5(\Gamma)$` | nao |
| `T[0]` | `$T[0] = (p-2)(p-3)(p-4)(p-5)(p-6)$` | nao |

O arquivo **nao contem a string `R-13`** — por isso escapou tambem da varredura por ID. E nao
e um arquivo periferico: ele descreve a retratacao de `R-13` inteira, com data (`2026-06-06`),
com o objeto (`labs_archive/c7_paley_modular`), com o defeito (*"a orbita `0_rep0x0_sz1`
**nao** armazenava $c_5(\Gamma)$"*) — e a propria entrega o nomeia, em `resultado.md` §4, como
um dos **tres pilares do episodio `c6`**.

Uniao das duas varreduras (ID literal ∪ simbolos em toda notacao): **8 arquivos**, nao 7.

**Isto e exatamente `OP-074` um degrau acima.** `OP-074` mede a lista que **omite o simbolo**;
aqui a lista **tem o simbolo, em duas grafias de tres**, e o resultado negativo continua sendo
propriedade da lista. Que o defeito reapareca dentro da correcao feita *em nome de* `OP-074` e
o achado, mais do que o numero.

**O veredito `0 dependem` nao cai.** Refiz a varredura de dependencia com a lista ampliada
(LaTeX incluido) e examinei o oitavo arquivo: ele **cita** a formula retratada e a usa como
**ground truth do auto-teste** do detector de tautologia — isto e, depende da retratacao estar
**certa**, nao do claim retratado estar certo. Nenhum dos 45 deriva coisa alguma da identidade
retratada. O portao segue liberado; a contagem que o acompanha e que esta errada.

**Menor conserto:** trocar `7` por `8` em `resultado.md` §3 e `auditoria` §5, acrescentar
`STV-auditoria-tautologia-c6-resultado.md` a tabela de citacoes com a natureza
(*"contra-auditoria da propria retratacao — cita, nao depende"*), e qualificar a varredura como
**vinculada a notacao** onde hoje ela aparece como fato. Nada disso exige reexecutar a
preparacao.

### Achado 2 — 3 de 45 IDs saem truncados em 54 caracteres, e um perde o ultimo digito da data da origem — `menor`

Nao esta declarado em lugar nenhum da entrega. Medido:

| ID emitido | chars | o que se perdeu |
|---|--:|---|
| `STV-AUDITORIA-CAMERON-GOETHALS-SEIDEL-1978-SUBCONSTITU` | 54 | `INTES` |
| `STV-TRANSCRICAO-PARNAMI-AGRAWAL-RAJWADE-1982-AIJ-JACOB` | 54 | `I` |
| `STV-BUSCA-CAMADA-ESTRUTURAL-REGULARIDADE-SRG-2026-07-2` | 54 | **`3`** — a data vira `2026-07-2`, ambigua entre `07-20` e `07-29` |

Colisoes **neste lote: zero** (45 IDs, 45 unicos), e o criterio *"nenhum ID historico
renumerado"* esta cumprido — truncar nao e renumerar. Mas a folga e nula: a familia
`BUSCA_..._2026-07-XX` ja tem `2026-07-23`, `2026-07-27` e `2026-07-28` no mesmo lote, e
qualquer irmao com nome uma letra mais longo colide silenciosamente. O corte tambem chega ao
**nome do arquivo**, nao so ao ID.

**Menor conserto:** declarar as 3 truncagens na auditoria de fidelidade — hoje a auditoria
afirma `IDs fora da allowlist: 0` e nao menciona que 3 IDs nao sao o nome que a origem carrega.
O conserto da ferramenta e outra tarefa, e virou oportunidade.

## Explicação rival

**Para `45 de 45 verbatim, digest confere`, a explicacao mais barata e circularidade:** a mesma
ferramenta escreveu o preparado, calculou o digest que imprime nele e escreveu a tabela; o
executor entao comparou saida da ferramenta com copia congelada produzida pelo mesmo pipeline.
Sob essa hipotese os 45 baterem nao prova fidelidade — prova auto-consistencia, e um erro
sistematico de transcricao passaria com quatro coincidencias.

**Excluida, por medicao minha.** Recomputei `sha256` a partir dos **arquivos vivos em
`obsidian/`**, que nenhuma etapa do pipeline escreveu (`git status obsidian/` vazio), e comparei
com os digests cheios: **45 de 45**. E verifiquei `preparado.endsWith(origem)` contra o mesmo
byte vivo. A fidelidade sobrevive a um oraculo externo ao pipeline.

**Para `0 dependem`, a explicacao mais barata e a do proprio `OP-074`:** o zero e propriedade da
lista de termos, nao do corpus. Essa rival **sobreviveu contra a contagem** — e o Achado 1 — e
foi **excluida contra o veredito**: refiz a varredura com uma lista estritamente maior que a do
executor e o unico arquivo novo cita sem derivar.

## O que não caiu

Tentei derrubar a entrega e nao consegui derrubar o essencial:

- **a transcricao.** 45 de 45 verbatim e 45 de 45 digests, conferidos contra o legado vivo,
  fora do pipeline. Este e o nucleo do contrato e ele esta intacto;
- **a nao-atribuicao.** Zero campos epistemologicos em 45 front matters. A entrega transcreve e
  nao classifica, como o papel exige;
- **a contencao.** `obsidian/` intocado, nada escrito fora da `outbox/`, nenhum claim promovido,
  os 12 `talvez` nem preparados nem decididos;
- **a recusa de assinar o criterio 4.** Reli as quatro origens que a entrega diz refutarem a
  negativa `"nada sobre status ou rigor"` e as quatro refutam mesmo: `status_global: PASSOU` na
  **linha 1** de `auditoria_tautologia_c6_resultado.md`; `Rigor real: R1-R2 ... BLOQUEADA` nas
  linhas 18-19 do `DOSSIE_C6.md`; `e sobreajuste` / `Ja foi declarada "R3 confirmada" por cinco
  agentes de IA` nas linhas 4-5 do `c6_paley_modular_report.md`; `NAO pode pedir "promover a
  R3"` na 39 do `B-001`. Os 10 zeros sao exatamente os 10 listados. **Recusar a qualificacao e
  declarar a recusa foi a decisao certa**, e e o oposto do defeito que `OP-082` descreve;
- **o criterio de morte.** Nao disparou, e o `nao disparou` e reproduzivel: reconstitui a conta
  de `montar-contexto.js` (`tarefa + manifesto + propriedade + instrucoes + 80 fontes`) e a
  ferramenta aborta com `CONTEXT_TOO_LARGE` se o teto for cruzado — a montagem nao teve como
  atravessa-lo em silencio;
- **`OP-067` e `OP-084`/`OP-069`, roteadas a esta ordem, nao reproduziram.** Nao ha
  `outbox/propostas.md` neste lote, entao o defeito de `tipo` de proposta nao teve superficie; e
  os 45 `.log.md` mais a `propriedade-pendente.md` saem todos com `data: 2026-08-15`, **zero
  ocorrencias de `undefined`**. Resultados negativos registrados porque as oportunidades
  alcancaram esta ordem.

Nao encontrei defeito no que a tarefa foi criada para fazer. Isso e resultado, e nao endosso.

## Oportunidades

Registradas nesta rodada, com busca de duplicata declarada:

1. **notacao LaTeX escapa a varredura de retratacao** — vizinha de `OP-074`, mecanismo distinto
   (la o simbolo esta **fora** da lista; aqui esta **dentro**, em 2 de 3 grafias). Medida: 8 vs
   7, 4 simbolos, 1 arquivo, e o arquivo e um dos tres pilares do episodio;
2. **`preparar-linhagem.js` trunca ID e nome de arquivo em 54 chars sem marca de elisao** —
   medida: 3 de 45, 1 perdendo digito de data, 0 colisoes neste lote e 0 chars de folga na
   familia;
3. **o teto de 1.000.000 B e consumido por `propriedade.md`, que cresce a cada integracao** — a
   conta do teto soma um arquivo **vivo e append-only** (168.024 B hoje) que nada tem a ver com
   o tamanho do lote. Registrado 936.164 B na montagem; refazendo a conta hoje da **960.407 B**,
   folga de **39.593 B**. O proximo lote pode morrer por um criterio que nao mede o proprio lote.

**Nao registrei** a divergencia entre o papel (§9: parecer *"na `outbox/`"*) e a ferramenta
(`revisao-critica.js` grava em `research/revisoes/`, que e onde o portao `PARECER_AUSENTE` le).
Segui a ferramenta, porque e o caminho que o fluxo confere. Declarado aqui para nao sumir.

## Menor conserto

Nenhum achado e `bloqueante`: **a entrega integra como esta**, e os dois consertos sao de texto,
nao de reexecucao.

1. `resultado.md` §3 e `auditoria` §5: `7` → `8`, com `STV-auditoria-tautologia-c6-resultado.md`
   na tabela como *"cita a formula retratada em notacao LaTeX; usa como ground truth do
   auto-teste; nao deriva"*, e a varredura qualificada como vinculada a notacao;
2. `auditoria` §2, criterio 1: declarar as 3 truncagens de ID em 54 chars ao lado do
   `IDs fora da allowlist: 0`.
