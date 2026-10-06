---
id: T-157:resultado
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-157
papel: zelador
ator: agente-4
criado_em: 2026-09-15
atualizado_em: 2026-10-06
---

# T-157 — de onde vem a autoridade para uma tarefa escrever fora da outbox (reentrega)

Reentrega depois do reescopo do diretor (evento congelado em
`bundle/arquivos/research/tarefas/T-157/eventos/000010-tarefa-reescopo.md`, nome lido por
`ls bundle/arquivos/research/tarefas/T-157/eventos`) e do bloqueio por `RC-T-157` /
`OP-739`. Montada e executada por `agente-4`; a entrega anterior (2026-09-15, `agente-2`)
está congelada em `bundle/arquivos/research/tarefas/T-157/outbox/resultado.md`, sha256
`de6aa299655771ab26b7856b8b45e08643bbf25837d8afb3d83cb5e734f12242` (conferido por
`sha256sum -c` na montagem). Tudo abaixo foi lido do bundle; nada fora dele.

## 0. Resumo

- **A condição 2 da redação anterior cobre 0 dos 4 caminhos de T-152; a redação nova cobre
  4 de 4.** Os dois números vêm da mesma execução, `node outbox/codigo/medir-cobertura-t157.js
  bundle` (colunas `c2_v1` e `c2_v2` de `outbox/tabelas/cobertura-t152.tsv`; contagem por
  `awk` na §3.3). O 0 de 4 reproduz o achado 1 de `RC-T-157`.
- **O que mudou na redação:** a condição 2 deixou de exigir "linha em Arquivos com sha256" para
  todo caminho e passou a ter dois modos, um para caminho que **existe** na montagem (bytes
  congelados com sha256 — em `## Arquivos`, ou transcritos no próprio manifesto sob sha256 que
  **confere**) e outro para caminho que **não existe** (sem bytes a congelar; vale só pela lista
  fechada). Os dois modos exigem a **lista fechada** de escrita ampliada em `## Instrucoes`.
- **Achado novo, contra uma afirmação de `RC-T-157`:** o `## Objetivo` de T-152 **não nomeia
  `test/run.js`** (0 ocorrências literais, coluna `obj_ocorr`). A condição 1, aplicada ao pé da
  letra, cobre 3 dos 4 caminhos, e não 4. Ver §5.
- **Não escrevi fora da `outbox/`.** A saída continua sendo **proposta** de cláusula:
  `agente-cientifico.md` é norma de nível 2 e não se edita nesta tarefa (§7).

## 1. O que a entrega anterior errou, em uma linha

A condição 2 anterior dizia que o caminho tem de estar "entre as fontes resolvidas, com
`sha256`, não entre exclusões nem referências não resolvidas". Para um arquivo que **ainda não
existe** na montagem isso é inatingível por construção (não há bytes a hashear antes da
execução), e para um arquivo que `montar-contexto.js` recusa congelar (`OP-609`) a única forma
de congelamento disponível — transcrição no manifesto com sha256 pinado — cai justamente na
seção que a condição excluía. Medido em §3: a redação anterior reprova os quatro caminhos.

## 2. A cláusula proposta (redação nova)

Inserir em `research/governanca/papeis/agente-cientifico.md` como nova seção entre `9.6` e
`10` (o número é sugestão; o texto não depende dele):

```markdown
## 9.7 Escrita fora da outbox: só por ampliação nomeada e congelada

A proibição do §10 ("escrever fora da `outbox/`") admite uma única exceção. Ela não nasce do
papel nem de ordem verbal: nasce de nomeação explícita, conferível no papel. A tarefa amplia a
autoridade de escrita para um caminho concreto quando, e somente quando, as duas condições valem
ao mesmo tempo:

1. **Objetivo.** O caminho aparece, literal, na seção `## Objetivo` da `tarefa.md`, como caminho
   que a execução escreve — não como assunto discutido nem como arquivo lido. Caminho que só
   aparece nas instruções, na proposta ou na conversa não cumpre esta condição.

2. **Congelamento.** O `manifesto-montagem.md` da tarefa congela a autorização:

   a. **Lista fechada.** Um parágrafo de `## Instrucoes` enumera os caminhos que a execução
      escreve fora da `outbox/` e declara a enumeração exaustiva com a palavra "somente". O
      caminho está nesse parágrafo. Caminho fora da lista não é ampliado, ainda que apareça em
      outra seção do manifesto.

   b. **Bytes, quando existem.** Se o caminho existe no disco no instante da montagem, os bytes
      dele estão congelados com `sha256` no próprio manifesto, de um destes dois modos:
      - uma linha de `## Arquivos` com o `sha256`; ou
      - quando `montar-contexto.js` recusa congelá-lo (`OP-609`), uma linha de
        `## Referencias nao resolvidas` **e** a transcrição integral dos bytes em `## Instrucoes`,
        sob um título que nomeia o caminho, com o `sha256` declarado — e a transcrição,
        reconstruída, confere com esse `sha256`. Referência não resolvida sem transcrição, ou
        com `sha256` que não confere, não congela nada.

   c. **Sem bytes, quando não existem.** Se o caminho não existe no disco no instante da
      montagem, ele não aparece em `## Arquivos`, `## Exclusoes` nem
      `## Referencias nao resolvidas` — não há bytes a congelar —, e vale somente pela lista
      fechada (2a) mais a condição 1. Quem revisa confere a inexistência na data da montagem
      por `git log --diff-filter=A -- <caminho>`.

Sem as duas condições, a ampliação não existe e escrever fora da `outbox/` continua proibido
pelo §10 — inclusive quando o executor achar o motivo bom. Achar não é o teste.

A ampliação vale para qualquer papel executor. Ela existe para o caso que papel único não
cobre: tarefa que precisa, na mesma rodada, de medição científica **e** de instalar a ferramenta
que a medição produziu (a forma de `T-152`). Tarefa cujo único alvo é `research/ferramentas/`,
`test/`, `lib/`, `bin/` ou `package.json` continua podendo nascer com `papel: zelador` pela
fila de `zelador.md` §2, sem ampliação.
```

E emendar o item correspondente de §10:

```diff
- escrever fora da `outbox/`;
+ escrever fora da `outbox/`, exceto pela ampliação nomeada e congelada de §9.7;
```

## 3. Medição: a tabela caminho × seção × condição (ramo 3 do critério de morte)

### 3.1 Comando

```
cd research/tarefas/T-157
node outbox/codigo/medir-cobertura-t157.js bundle > outbox/tabelas/cobertura-t152.tsv
```

O script lê só `bundle/arquivos/research/tarefas/T-152/manifesto-montagem.md` e
`bundle/arquivos/research/tarefas/T-152/tarefa.md`, corta as seções por `/^## /m` (o mesmo corte
que o manifesto de T-152 descreve para `montar-contexto.js`), e aplica as duas redações. A
primeira linha da saída declara o sha256 (LF) do manifesto lido:
`bfd7a7019af056ad00e4bdcc837ffaf7389333bd375e6b663e208e9af1a039d2`, igual ao da linha do
manifesto de montagem desta tarefa.

### 3.2 Resultado (colunas principais de `outbox/tabelas/cobertura-t152.tsv`)

| caminho | c1: no Objetivo? | lista fechada (2a) | `## Arquivos` com sha256 | `## Referencias nao resolvidas` | anexo transcrito confere com sha256 declarado | c2 redação anterior | modo (nova) | c2 redação nova |
|---|---|---|---|---|---|---|---|---|
| `research/ferramentas/busca-literal.js` | SIM (1) | SIM (bloco 11) | não | não | — | **NÃO** | c (novo) | **SIM** |
| `research/testes/busca-literal.test.js` | SIM (1) | SIM (bloco 11) | não | não | — | **NÃO** | c (novo) | **SIM** |
| `test/run.js` | **NÃO (0)** | SIM (bloco 11) | não | 1 linha | SIM — ANEXO B, `1f5ec126…5a10`, 123 linhas | **NÃO** | b (refs + anexo) | **SIM** |
| `package.json` | SIM (1) | SIM (bloco 11) | não | 1 linha | SIM — ANEXO A, `efaf2c78…ca8c`, 50 linhas | **NÃO** | b (refs + anexo) | **SIM** |

O "bloco 11" é o parágrafo de `## Instrucoes` de T-152 que contém, literal, *"Os quatro caminhos
autorizados por esta montagem, e SOMENTE eles, sao:"* seguido dos quatro caminhos.

"Anexo confere" quer dizer: o script reconstrói os bytes da transcrição (remove o prefixo `> `
de cada linha, junta com `\n`) e o sha256 resultante é igual ao declarado no anexo — sem newline
final, nas duas. Isso é mais forte que "há um sha256 escrito": a transcrição foi conferida
contra ele, nesta execução.

### 3.3 Contagens

```
awk -F'\t' 'NR>3 && $1 !~ /^controle:/ {s+=($16=="SIM"); v+=($14=="SIM"); c1+=($3=="SIM")}
  END{print "c2_v2 SIM:",s,"c2_v1 SIM:",v,"c1 SIM:",c1}' outbox/tabelas/cobertura-t152.tsv
```

saída: `c2_v2 SIM: 4 c2_v1 SIM: 0 c1 SIM: 3`.

### 3.4 Controles (mesma execução, linhas `controle:` da tabela)

| controle | o que testa | esperado | obtido |
|---|---|---|---|
| `research/revisoes/RC-T-150-…-aprovado.md` | positivo: o instrumento reconhece linha de `## Arquivos` com sha256 | `arquivos_sha256 = SIM` | SIM (e `c2_v1 = SIM`); `c2_v2 = NAO` porque não está na lista fechada — correto pela redação nova |
| `AGENTS.md` | negativo do ramo 4: citado como referência, fora da lista fechada | `c2_v2 = NAO` | NAO |
| `artigos/…/paper_spectralsquarefree.tex` | negativo do ramo 4: referência não resolvida cujo sha256 está pinado **em outro bundle**, sem transcrição neste manifesto | `c2_v2 = NAO` | NAO |
| `research/testes/nucleo.test.js` | negativo do ramo 4: nomeado só como assunto, dentro de exclusão em bloco | `c2_v2 = NAO` | NAO |

Limite do controle de `AGENTS.md`: a linha da tabela de referências de T-152 diz `AGENTS.md
secao 2.10`, então a célula não é igual ao caminho e o script conta 0 linhas — o `NAO` vem da
lista fechada, não do anexo. O controle do `.tex` é o que exercita "referência não resolvida
sem transcrição conferida neste manifesto".

## 4. O critério de morte, ramo por ramo

1. **A cláusula estreita?** Sim. Para escrever fora da `outbox/` passa a ser preciso, ao mesmo
   tempo: o caminho literal no `## Objetivo`; o caminho no parágrafo de lista fechada do
   manifesto; e, se o caminho existe, bytes com sha256 que confere. Nenhuma dessas três peças é
   alegação do executor: as duas primeiras são texto congelado antes da execução e a terceira é
   um hash que o revisor recalcula. O próprio precedente mostra que estreita: pela condição 1,
   T-152 **não** teria autoridade para escrever `test/run.js` (§5).
2. **A rota torna impossível a forma de T-152?** Não. A ampliação vale para qualquer papel
   executor; uma tarefa de medição com instalação nasce `agente-cientifico` e escreve nos
   caminhos ampliados. A tabela da §3.2 mostra que o manifesto real de T-152 satisfaz a
   condição 2 nos quatro caminhos. O que a cláusula exige a mais de uma tarefa futura nessa
   forma é nomear **todos** os caminhos no `## Objetivo` — custo de redação, não impossibilidade.
3. **Os quatro caminhos de T-152 ficam cobertos pela condição de congelamento?** Sim: 4 de 4
   (§3.3), com tabela e comando publicados.
4. **O conserto de 3 afrouxa 1?** Não, e os controles da §3.4 medem as duas formas de
   afrouxamento que o ramo nomeia: caminho citado como assunto (`nucleo.test.js`, `AGENTS.md`)
   reprova; referência não resolvida sem sha256 pinado e conferido **neste** manifesto
   (`.tex`) reprova. O modo (c) para caminho novo não aceita "o objetivo menciona": exige a
   condição 1 **e** a lista fechada **e** a ausência de qualquer linha do caminho nas três
   seções de fontes.

## 5. Anomalia: `test/run.js` não está no Objetivo de T-152

`RC-T-157`, seção "O que não caiu", item 1, diz que a condição 1 "se sustenta" e que o `objetivo`
de T-152 "nomeia os quatro caminhos". Medido nesta execução (coluna `obj_ocorr`): o `## Objetivo`
de `bundle/arquivos/research/tarefas/T-152/tarefa.md` contém `research/ferramentas/busca-literal.js`
(1), `research/testes/busca-literal.test.js` (1) e `package.json` (1), e **não** contém
`test/run.js` (0). O texto do Objetivo diz que "`npm test` os roda" — o arquivo que precisa
mudar para isso é `test/run.js`, mas ele não está nomeado ali. `test/run.js` está nomeado nas
**instruções** do manifesto (bloco 11), não no objetivo da tarefa.

Tentei refutar o zero fora do instrumento, com outra ferramenta e outras grafias: extraí a seção
por `sed -n '/^## Objetivo/,/^## Instrucoes/p'` do mesmo `tarefa.md` congelado (263 bytes, por
`wc -c`) e contei com `grep -c -F` cada grafia: `run.js` 0, `test/` 0, `test\` 0; controles
positivos na mesma seção: `npm test` 1, `package.json` 1. O Objetivo fala em `npm test`, não no
arquivo. O zero se sustenta para este Objetivo.

Consequência para a cláusula: não afrouxei a condição 1 para cobrir isso. O ramo 1 do critério de
morte exige "o caminho no objetivo **e** no manifesto"; aceitar "nas instruções" seria o
afrouxamento que o ramo 4 proíbe. Pela cláusula proposta, T-152 tinha autoridade escrita para
três caminhos e não para `test/run.js`; uma tarefa futura nessa forma tem de nomear os quatro no
objetivo. Isso não muda o ramo 3, que mede só a condição de congelamento, e está declarado aqui
para que quem julgar decida se o achado pesa contra `RC-T-157` ou contra T-152.

## 6. Limites

- **Existência na montagem não é medida aqui.** O bundle não tem o disco de 2026-09-05. O script
  infere o modo pela seção em que o caminho aparece; que os dois caminhos de modo (c) não
  existiam antes de T-152 é **[relato: RC-T-157, achado 1, e as instruções de T-152 §5, "SO ENTAO
  PROMOVER ... existem"]**. A cláusula manda conferir por `git log --diff-filter=A -- <caminho>`,
  que fica para quem revisar, fora do bundle.
- **"Lista fechada" está operacionalizada como parágrafo com "autorizad" e "somente".** É o que
  o texto da cláusula exige ("declara a enumeração exaustiva com a palavra 'somente'"), e o
  manifesto de T-152 o satisfaz. Um manifesto que escreva a lista com outra palavra não passaria
  — o que é o comportamento desejado para uma regra literal, mas vale registrar.
- **O teste foi feito contra um só manifesto** (o de T-152), que é o que o ramo 3 pede. A
  cláusula não foi testada contra outras tarefas de promoção.

## 7. O que não fiz, e por quê

- **Não editei `agente-cientifico.md`.** É norma de nível 2 (`zelador.md` §5, `DEC-010`): três
  atores distintos por entrega. Esta entrega é a proposta; a promoção é de quem a integrar.
- **Não fechei `RC-T-157`.** Fechar parecer é ato de `revisor-critico`.
- **Não escrevi fora da `outbox/`**, não toquei `fontes-legadas/`, não promovi claim.
- **Não li nada fora do bundle** depois do congelamento.

## 8. Artefatos desta entrega

| arquivo | sha256 (`sha256sum`) |
|---|---|
| `outbox/codigo/medir-cobertura-t157.js` | `96feedb4e54ec00662ec62060a4f1dde7b50ae9dad3550507385881e29179b65` |
| `outbox/tabelas/cobertura-t152.tsv` | `60f833046d0c7940453282a0121cce47f13ddcd958946a6faf301a77e60e99b4` |
