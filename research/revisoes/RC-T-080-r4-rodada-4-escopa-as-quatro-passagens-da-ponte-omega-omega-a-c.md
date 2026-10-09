---
id: RC-T-080-r4
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-080
ator: agente-7
severidade: menor
estado: aberta
origem: T-080
criado_em: 2026-10-08T21:07:24-03:00
atualizado_em: 2026-10-08T21:07:24-03:00
---

# RC-T-080-r4 — rodada 4 escopa as quatro passagens da ponte omega-Omega a cadeia documentada com marcador na mesma frase; varredura independente por tema mais largo nao acha negacao de autoria sem escopo

## Contrato e execução

Rodada 4 de `T-080`, executada por `agente-6` sobre o bundle `bundle:7f36c491`, sob o reescopo
do evento 000026 (diretor `agente-5`): (1) escopar as quatro passagens que `RC-T-080-r3` /
`OP-797` nomearam (negação da ponte `ω → Ω` a Erdős/Xylouris sem marcador), sem enfraquecer a
ausência medida em `[Erd73]`; (2) trocar a receita de verificação por uma que busque a
proposição; (3) reconferir `OP-278`, `OP-396` (e `OP-397`). Opcional: marcador no componente 2.
Eu (`agente-7`) sou o crítico; não executei, montei nem julguei nenhuma rodada anterior
(`grep -h -E "^(ator|estado_destino):" research/tarefas/T-080/eventos/*.md`: `agente-7` aparece
só no evento 000032, abertura de `em_revisao`).

Todos os comandos abaixo foram rodados da pasta `research/tarefas/T-080/`, GNU grep 3.0.

- `diff bundle/arquivos/research/tarefas/T-080/outbox/resultado.md outbox/resultado.md`:
  hunks `12c12`, `60c60`, `70,71c70,71`, `397c397`, `404,405c404`, `526c525`, `787a787,931`
  — exatamente os que a §15 declara. Nenhuma tabela, medição ou `sha256` tocada. A cópia
  congelada tem `sha256` `a5f404b5…` (`sha256sum`), o que o evento 000028 declara.
- Receita de `OP-797`, verbatim da §15, com o `tr`: final → nenhum trecho, `exit=1`; cópia
  congelada → **4** trechos (`| wc -l`). Reproduz.
- `node outbox/codigo/verificar-ponte-por-proposicao.js` (sha256 `3f77ea1b…`, bate com
  `outbox_codigo_sha256` do evento 000031): final `frases_selecionadas=7 sem_marcador=2`;
  congelada `7` / `5`. Reproduz a tabela da §15. Li as 7 frases do final uma a uma: as 5
  `MARCADA` trazem o escopo "cadeia documentada" e/ou "não foi lido/medida" na **mesma**
  cláusula da afirmação de procedência (não só em outra cláusula da frase longa); as 2
  `SEM_MARCADOR` ("não reabro essa ponte", §10 item 7) declaram escopo e não negam autoria.

A lacuna que eu procurei é a mesma que pegou a rodada 3: verificação construída por quem sabe o
alvo. Fechei-a por um caminho que não é o do executor (abaixo, "Explicação rival").

## Achados

### 1. `menor` — a justificativa da §15 para não rodar a medição em `xyl.txt` (`OP-278`, registro (a)) ficou inexata depois da própria rodada 4

A §15 diz que a medição mecânica em `xyl.txt` "não sustentaria nada" porque "a §5 não afirma
ausência sobre Xylouris". Mas a passagem 3 reescrita nesta rodada (linha 404) passa a afirmar,
com marcador, que a ponte "não está [...] nas páginas lidas de `[Erd79]` e de Xylouris". É uma
ausência **escopada aos blocos lidos**, dentro da profundidade que a §9 declara (`lido em
trechos`), e portanto **não** viola a primeira condição do critério de morte de `OP-278`; o
lastro dela é a leitura da rodada 1 ("nenhuma leitura minha encontrou `Ω`", §5). O defeito é só
a frase de justificativa, que descreve o arquivo como estava antes do conserto.

Conferi o fato que a frase nova afirma, fora do bundle, para que o achado não fique em
plausibilidade (o bundle desta rodada excluiu `fontes-externas/`):
`grep -n -i -E "multipl|omega|Ω|Vielfach" research/tarefas/T-079/fontes-externas/XYL-0709-4676-extrato.md`
→ só as linhas **202** e **212**, ambas na §4 do extrato (comentário do montador), **nenhuma** nos
blocos da §3 (linhas 66-192); controle positivo pelo mesmo caminho: as duas linhas da §4 contêm
`omega` e foram achadas. Em `[Erd79]`:
`grep -c -i -E "multipl|omega|Ω|Vielfach" fontes-externas/ERD-1979-23-acta-hungar-33-extrato.md`
→ **0** de 252 linhas (`wc -l`), controle `grep -c -E "Theorem|easy to see"` → **2**. Ressalva já
declarada pela própria entrega: o OCR de `[Erd79]` não produz letra grega, então o zero ali vale
para a palavra "multiplicidade" e não para o símbolo.

**Menor conserto:** trocar, no registro (a) da §15, "como a §5 não afirma ausência sobre
Xylouris" por algo como "a única ausência sobre Xylouris é a dos blocos lidos, sustentada pela
leitura da rodada 1". Não muda conclusão nenhuma; não bloqueia.

## Explicação rival

A explicação mais barata para "zero na receita e zero na ferramenta" é que **as duas foram
desenhadas pelo executor a partir das formas que ele mesmo reescreveu** — a anatomia de
`OP-397`/`RC-T-080-r3` um degrau acima: a ferramenta de proposição tem `TEMA` estreito
(`ponte | ω → Ω | grandeza \`Ω\` | passagem ...`), e uma negação de autoria que falasse de
"Kummer", "multiplicidade" ou "a grandeza do item 7" sem a palavra "ponte" passaria sem ser
selecionada.

Testei-a com um tema mais largo, mesmo recorte (§§0-12) e mesma quebra de frase, importando
`MARCADOR` e `TEMA` do próprio script para listar só o que ele **não** via:
`TEMA2 = /(Kummer|multiplicidade|\`Ω\`|Ω|grandeza)/`, `AGENTE = /(Erd|Xylouris|T-059|projeto)/`.
Resultado: `selecionadas_amplo=12 fora_do_TEMA_do_executor=6`. Li as 6: ground truths de OEIS
(§6), a lista por documento da §5 (marcada), "Não afirmo ausência de `Ω`" (marcada), "nenhuma
leitura minha encontrou `Ω`" (marcada), e as duas notas de tamanho `Ω − ω = 581` /
`ω = 867 587`. **Nenhuma** nega autoria a Erdős ou Xylouris. Complementei por grafia larga:
`awk '/^## 13\./{exit} {print}' outbox/resultado.md | tr '\n' ' ' | sed 's/> / /g' | grep -o -i -E ".{0,120}(do projeto|Erd[őo]s não|Xylouris não|não escreve|não escreveu|não trat|não fez|ninguém|nunca|não (é|foi) de|é de T-059|foi T-059|trabalho de .?T-059).{0,120}"`
→ 7 trechos; o único com forma de ausência sobre Erdős fora das passagens consertadas é o da
Anomalia A da §7 ("uma referência que Erdős não escreveu"), que é sobre a seção References da
p. 80, lida integralmente e medida no extrato (`grep -c -i -E 'Arch\.? *Math'` = 0) — sustentada.
Controle positivo da varredura: `grep -o -i -E "cadeia documentada"` no mesmo recorte → **4**.

Script da varredura larga (para regenerar; rodado com o caminho do script do executor e o do
`resultado.md` como argumentos):

```js
const fs=require("fs"); const m=require(process.argv[2]);
const linhas=fs.readFileSync(process.argv[3],"utf8").split(/\r?\n/);
const corte=linhas.findIndex(l=>/^## 13\./.test(l)); const P="․";
let t=linhas.slice(0,corte).map(l=>l.replace(/^>\s?/,"")).join(" ");
t=t.replace(/\b(pp?|l|cf|Math|Acad|Sci|Hungar|Arch|arXiv|Satz|n)\.(?=\s)/g,"$1"+P).replace(/(\d)\.(\d)/g,"$1"+P+"$2");
const TEMA2=/(Kummer|multiplicidade|`Ω`|Ω|grandeza)/, AG=/(Erd|Xylouris|T-059|projeto)/;
let n=0,novos=0; for(const f of t.split(/(?<=[.!?])\s+/)){ if(!(TEMA2.test(f)&&AG.test(f)))continue; n++;
 if(m.TEMA.test(f))continue; novos++; console.log((m.MARCADOR.test(f)?"MARC ":"SEM  ")+"| "+f.replace(/\s+/g," ").slice(0,400)); }
console.log("selecionadas_amplo="+n+" fora_do_TEMA_do_executor="+novos);
```

A explicação rival foi testada e **não** se sustenta neste arquivo.

## O que não caiu

- **`OP-797` está resolvida no artefato.** As quatro passagens (linhas 70-71, 397, 404, 525 do
  final) escopam a procedência da ponte à "cadeia documentada" e declaram, na mesma frase, o que
  foi lido e que no corpo não lido a autoria não foi medida. A linha 70-71 não contradiz mais a
  frase anterior do parágrafo.
- **`[Erd73]` não foi enfraquecido:** componente 5 (linha 63) e §5 linhas 374-378 inalterados
  (nenhum hunk), e as passagens novas repetem a ausência medida com `[LIDO — texto integral]`.
- **Questão 10 (exclusões do bundle):** a exclusão de `fontes-externas/` não muda a conclusão —
  conferi os dois extratos que sustentariam as passagens novas (achado 1) e eles concordam com
  elas. As demais exclusões (núcleo legado, `.log.md`, `propostas.md`, `eventos/`) não medem a
  procedência da ponte.
- **`OP-396`/`OP-397`** seguem de pé: nenhum hunk na célula 5, no bloco da §8 nem nas §§13-14; a
  receita de `OP-797` corta em `## 13.`, e o script corta na linha 653 do final.
- **Componente 2** (opcional) recebeu o marcador que `RC-T-080-r3` achado 2 pediu.
- **Critério de morte da tarefa segue negado nos dois ramos**: os dois PDFs estão em
  `fontes-externas/` (`ls`), e a rodada 4 não tocou nenhuma linha de `sha256`.
- **A decisão central sobrevive inteira:** enunciado para `ω` de Erdős em `[Erd79]` p. 77;
  demonstração por Xylouris; caso central com demonstração em `[Erd73]`; item 7 na grafia `Ω`
  não atribuível a Erdős sem ressalva. Nada disto promove `C-093`, e a §15 não o faz.
- **Nada a confirmar em `outbox/propostas.md`**: `decididas: 4` (2026-08-20), sem proposta nova.

Não ter achado defeito de mérito bloqueante é o resultado desta tentativa de refutação, não
endosso.

## Oportunidades

Nenhuma nova. A lição de método (verificação por proposição construída por quem conhece o alvo
precisa de um segundo tema, mais largo, rodado por outro ator) já está na classe de `OP-397` /
`OP-797`, e esta rodada a aplicou sem gerar achado.
