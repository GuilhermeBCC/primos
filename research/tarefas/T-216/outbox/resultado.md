---
id: T-216-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-216
ator: agente-2
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# T-216 — `normalizar` separa comando LaTeX do vizinho (OP-824): instalado

Executor: `agente-2` (papel zelador), que montou o bundle na etapa 0. Toda contagem abaixo cita o
comando ou o arquivo de `tabelas/` que a produziu. Nenhum ramo do criterio de morte disparou
pelas medicoes listadas; a secao 8 diz o que isso **nao** cobre.

## 0. Pre-registro (gravado em 2026-10-05T02:31Z, ANTES de existir V2)

`sha256sum` (saida literal, tirada antes de editar o vivo; as copias em disco nao mudaram depois):

```
1f3fa6a84b95554c6edcc3097171d10dfef7076e6e70d4e6215f72a189a871b6 *research/tarefas/T-216/outbox/tabelas/termos-varredura.txt
f146c78d36daec094db500d0297b2113024a54836468aad1575627a1e5e0fba7 *research/tarefas/T-216/outbox/codigo/oraculo.js
d7c99e433de9368b9a4a4394f70c97e20668e4e5276a8f6b677900d911a523e1 *research/tarefas/T-216/outbox/codigo/varredura.js
f3547d84a6fa4b3dc88b8d8a7b4fec2824d940b75c9da5cf05cfdec83aa8fd76 *research/tarefas/T-216/outbox/codigo/controle-oraculo.js
```

- **Termos** (`tabelas/termos-varredura.txt`, 46 linhas por `wc -l`): as 20 consultas de T-092
  (transcritas de `research/tarefas/T-092/manifesto-montagem.md`, secao 4 — sao strings de
  consulta, nao medicoes), mais `ln zeta omega primo gap clique a_p S_r 1/2 Cramer Paley` e
  15 nomes de comando/grega (`log sqrt pi theta sigma gamma chi psi phi mu lambda alpha delta max sum`).
- **Oraculo** (`codigo/oraculo.js`): implementa o enunciado da tarefa (minusculas + remocao de
  marcas NFKD na linha crua e no termo cru; TOKEN INTEIRO se alguma ocorrencia tem fronteira fora de
  `[\p{L}\p{N}]` dos dois lados; senao PREFIXO/INTERIOR) e acrescenta um terceiro rotulo, declarado
  no cabecalho do arquivo: **SEM OCORRENCIA CRUA**, quando o termo cru nao aparece na linha crua
  (o hit veio de uma equivalencia de `normalizar`: virgula decimal, grega, `\frac`, separacao
  letra-digito, ou de prefixo que atravessa palavras). Separado para nao se esconder dentro de
  PREFIXO/INTERIOR.
- **Controle do oraculo** (`node codigo/controle-oraculo.js` -> `tabelas/controle-oraculo.txt`):
  PASSOU — os 7 hits LaTeX do criterio (1) saem TOKEN INTEIRO; `primo` em `primos`
  (`fontes-legadas/brain/.research/RETRACTIONS.md:9`) e `gap` em `gaps` (`RETRACTIONS.md:10`) saem
  PREFIXO/INTERIOR. Correcao antes de V2, registrada no cabecalho do script: a primeira versao
  procurava `primos`/`gaps` so em `REGISTRY.md`, nao achou linha sem o termo curto tambem como
  token, e o controle falhou; o escopo de busca passou a `fontes-legadas/brain/*.md`. `oraculo.js`
  nao mudou.

**Reempacotamento depois de V2, declarado.** A primeira tentativa de `resultado_entregue` foi
recusada por `tarefas.js` com `CODIGO_SEM_INTERFACE` (`barra-em-manifestos.js` sem exportacao).
Os scripts de `codigo/` sem `module.exports` e sem `require.main === module` foram reempacotados
sem mudar logica: `varredura.js` (agora 2a027b6a...) e `controle-oraculo.js` (agora 71745c30...)
divergem portanto do sha256 pre-registrado acima. **`oraculo.js` e `termos-varredura.txt` nao
mudaram** (`sha256sum` depois: f146c78d... e 1f3fa6a8..., iguais ao pre-registro). Conferencia de
que o reempacotamento nao mudou resultado: `node codigo/controle-oraculo.js | diff -
tabelas/controle-oraculo.txt` vazio; `varredura.js` reempacotado rodado de novo sobre V0, V1 e V2
da `hits` e `por_termo` identicos aos da primeira rodada (comparacao `JSON.stringify` por versao:
`true true` nas tres); `comparar.js` reempacotado reproduz `comparar-resumo.json` (diff vazio) e
as quatro tabelas `.md` (`sha256sum -c` OK); `barra-em-manifestos.js` reproduz a saida (diff vazio).
`efetiva.js` reempacotado da as mesmas efetivas; so muda o escape de `|` dentro da celula da
linha `\max\|\psi\|`, e a tabela publicada ficou a da primeira rodada.

## 1. Estado medido e arquivos tocados

| arquivo | sha256 antes | sha256 depois | comando |
|---|---|---|---|
| `research/ferramentas/portao-precedencia.js` | `107a90fe990e935019eee4258e8d84702f911209d43845febf07e4914bf69305` | `ad1fba36b2cd49288b45b2764438c67e48adcff4e86a213c110bb3fd4e176dc9` | `sha256sum` |
| `research/testes/operacao.test.js` | `813481629570e64e12f25857db72a8db841a04816db38dc04a8822041bc171c0` | `c78852e0f318f905de8c215fa0260387c842927df3f3505aa1c6d1d3012bed00` | `sha256sum` |

O vivo antes era igual ao medido pelo planejador (107a90fe). `ls research/ferramentas/portao-precedencia*
research/testes/operacao.test*` nao lista `.log.md` companheiro; nenhum foi criado. Diff efetivamente
aplicado: `tabelas/instalacao-diff.txt` (`git diff` dos dois arquivos): **uma linha** em `normalizar`
(`.replace(/\\([A-Za-z]+)/g, "$1")` -> `" $1 "`, linha 24) e o teste novo; nada mais. Gregas,
subscritos e `\frac` nao foram tocados (secao 5).

Versoes: V0 = `git show 3a14280a~1:research/ferramentas/portao-precedencia.js` (sha256 2d5804c6...,
extraida para o scratchpad, fora do repositorio); V1 = vivo 107a90fe (copia no scratchpad);
V2 = consertada (ad1fba36, copia no scratchpad). Todas comparadas pela funcao `buscar` exportada,
com `projectRoot` = raiz do repositorio — nenhum `require` precisou ser ajustado.

## 2. Passo (1) — antes de tocar

| medicao | saida | arquivo |
|---|---|---|
| `node --test research/testes/operacao.test.js` | tests 194, pass 194, fail 0, exit 0 | `tabelas/antes-operacao-test.txt` |
| `npm test` | tests 382, pass 374, fail 0, skipped 8, exit 0 | `tabelas/antes-npm-test.txt` |
| `node research/ferramentas/catraca-normativa.js` | PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos | `tabelas/antes-catraca.txt` |
| `npm run research:preflight` | PASSOU: 7085 documentos | `tabelas/antes-preflight.txt` |
| 20 consultas de T-092, raiz viva (`sh codigo/t092.sh vivo`) | 3 arquivos, 10 hits, controles C-013 e 0.894 `true` | `tabelas/antes-precedencia-t092-vivo.txt` |
| idem, REGISTRY congelado de T-092 (`sh codigo/t092.sh congelado`) | 3 arquivos, 10 hits, controles `true` | `tabelas/antes-precedencia-t092-congelado.txt` |
| criterios (1)-(2) pelo CLI (`sh codigo/criterio1.sh`) | `ln` REGISTRY 12 hits sem 156/157; `zeta` MOTOR 11 hits sem 43/76/195/338; `omega` duas_forcas 1 hit (386) sem 382; `MAX_P` sem `REGISTRY.md` nas duas raizes | `tabelas/antes-criterio1.txt` |

Os 10 hits de T-092 no vivo antes: eisenstein REGISTRY.md:21, :23, :108; C-013 :21, :22, :101;
theta_EC :101; 0.894 :101; 0,894 :101; cornacchia :104 — iguais a
`research/tarefas/T-214/outbox/tabelas/hits-antes-depois.md`. Quorum de nivel 3:
`grep -a -o 'arquivo: "[^"]*"' research/ferramentas/catraca-normativa.js | sort | uniq -c`
(`tabelas/catraca-ancoras.txt`) nao lista `portao-precedencia.js` nem `operacao.test.js`; nao se aplica.

## 3. Passo (3) — teste novo

`OP-824/T-216: normalizar separa comando LaTeX do vizinho, e a fronteira de token volta a casar`,
em `operacao.test.js` logo depois do teste de OP-804/T-214. Corpus temporario com
`k\ln k`, `b\zeta_3`, `\Omega\left` e `\max\|\psi\|`; exige `ln@1 zeta@2 omega@3`, `MAX_P` com zero
hits sobre `\max\|\psi\|` e `ln` com 1 hit na mesma linha.

- contra V1 (vivo 107a90fe restaurado por copia, sha256 conferido na primeira linha do arquivo):
  `node --test --test-name-pattern=OP-824` -> pass 0, fail 1, `actual: []` (`tabelas/teste-novo-contra-v1.txt`);
- contra V2: pass 1, fail 0 (`tabelas/teste-novo-contra-v2.txt`).

Erro meu durante a rodada, corrigido antes das medicoes acima: a primeira insercao do teste
passou pelo shell e perdeu as barras (`"\ln"` virou `"ln"` no fonte JS), e o teste falhava em V1
**e** em V2 pelo motivo errado. Reescrito com `String.raw` pela ferramenta de edicao; as duas
saidas acima sao da versao corrigida.

## 4. Passo (4) — conserto e varredura ampla

Universo: todo `.md/.txt/.tex` de `fontes-legadas/` que decodifica como UTF-8 estrito —
632 arquivos varridos, 0 nao UTF-8, nas tres versoes (`node codigo/varredura.js <versao>
tabelas/termos-varredura.txt <saida>`; `maxHits = Infinity`). Comparacao por
`node codigo/comparar.js v0.json v1.json v2.json tabelas` (`tabelas/comparar-resumo.json`):

| medida | valor | arquivo |
|---|--:|---|
| hits V0 (2d5804c6) | 36924 | `tabelas/contagens-por-termo.md` |
| hits V1 (107a90fe) | 14709 | idem |
| hits V2 (consertada) | 14885 | idem |
| **V1 menos V2** (hit do vivo que some) | **0** | `tabelas/v1-menos-v2.md` |
| V2 menos V1 (hits novos) | 176 | `tabelas/v2-menos-v1.md` |
| V0 menos V2 | 22039 | `tabelas/v0-menos-v2.md` |
| dos quais TOKEN INTEIRO | **0** | idem |
| dos quais PREFIXO/INTERIOR | 12328 | idem |
| dos quais SEM OCORRENCIA CRUA | 9711 | idem |

V2 menos V1, por termo: ln 81, sqrt 27, gamma 17, delta 10, log 10, sum 8, theta 4, psi 4, zeta 4,
pi 3, chi 3, omega 3, alpha 1, mu 1; o oraculo classifica os 176 como TOKEN INTEIRO (coluna
`oraculo` da tabela, contada com `awk`). Cada um vem com a linha crua.

SEM OCORRENCIA CRUA em V0 menos V2, por termo (tabela, secao *Por termo e classe*): a_p 6278,
S_r 2086, 1/2 1202 (efetivas `a p`, `s r`, `1 2` casando por substring atravessando palavras ou
numeros em V0); omega 36, pi 30, gamma 26, sigma 21, theta 11 (letra grega colada a vizinho,
ver secao 5); MAX_P 13 (inclui `REGISTRY.md:157`, o falso positivo que T-214 removeu); e 0,894 2,
0.894 1, ln 2, psi 2, divergencia_ap 1. Lidas as linhas cruas de `ln` (2), `0,894`/`0.894` e
`divergencia_ap`: sao `\n` literal em diagrama mermaid, `20 894` e `divergência aparece` —
nenhuma e o termo como token.

## 5. Gregas, subscritos e `\frac` — nao tocados, e por que

O contrato so autorizava tocar outra substituicao com hit TOKEN INTEIRO perdido medido pelo
oraculo, e o oraculo mediu zero. Mas o oraculo e **cego** a uma classe: compara o termo cru com a
linha crua, e `omega` nunca ocorre cru em `c +dω`. As 124 linhas SEM OCORRENCIA CRUA de omega,
pi, gamma, sigma e theta sao, nas amostras lidas, letra grega colada a vizinho
(`node -e` com `normalizar` de V2: `"c +dω" -> "c domega"`, `"e2πi/3" -> "e 2 pii 3"`,
`"u∈ VΓ− V∆" -> "u vgamma v"`, `"ΣR(n)" -> "sigmar n"`, `"θis taken" -> "thetais taken"`). Essas
perdas ja existiam em V1 (V1 menos V2 e vazio, entao V2 contem V1) e vem de T-214, nao deste
conserto. Registradas em **OP-826** (defeito, residuo-de-conserto, papel_alvo zelador), com a
contagem declarada como teto, nao como contagem de hits legitimos.

## 6. Passo (5) — depois, comparado hit a hit

| medicao | saida | arquivo |
|---|---|---|
| `node --test research/testes/operacao.test.js` | tests 195, pass 195, fail 0, exit 0 | `tabelas/depois-operacao-test.txt` |
| `npm test` | tests 383, pass 375, fail 0, skipped 8, exit 0 | `tabelas/depois-npm-test.txt` |
| nomes de teste antes x depois | so entra o teste OP-824/T-216, nas duas suites; nenhum sai | `tabelas/diff-nomes-de-teste.txt` |
| `node research/ferramentas/catraca-normativa.js` | PASSOU: 28 ancoras em 6 arquivos | `tabelas/depois-catraca.txt` |
| 20 consultas de T-092, vivo e congelado | 10 hits, controles `true`; `diff` contra a saida de antes: vazio nas duas raizes | `tabelas/depois-precedencia-t092-*.txt` |
| criterios (1)-(2) | `ln` REGISTRY 14 hits, com 156 e 157; `zeta` MOTOR 15, com 43, 76, 195, 338; `omega` duas_forcas 2 (382, 386); `MAX_P` em `fontes-legadas/brain/` 26 hits e no congelado de T-092 12, nenhum em `REGISTRY.md` (`grep "^MAX_P" ... \| grep -c REGISTRY` -> 0) | `tabelas/depois-criterio1.txt` |
| `npm run research:preflight` | PASSOU: 7087 documentos, exit 0 (antes 7085, `tabelas/antes-preflight.txt`; [juizo] a diferenca de 2 e compativel com OP-826 e seu `.log.md`, nao conferida documento a documento) | `tabelas/depois-preflight.txt` |

## 7. Passo (6) — so reporte

**Consulta efetiva publicada** (`node codigo/efetiva.js <V1> <V2>` -> `tabelas/efetiva-latex.md`):
muda quando o comando LaTeX esta colado a uma letra — `k\ln k` `kln k` -> `k ln k`; `b\zeta_3`
`bzeta 3` -> `b zeta 3`; `\Omega\left` `omegaleft` -> `omega left`; `x\log x` `xlog x` -> `x log x`.
Nao muda para `\ln`, `\max\|\psi\|` (`max psi`), `\frac{1}{2}` (`1 2`), `\sqrt{p}`, `\theta_{EC}`,
`a_p/\sqrt{p}`.

**Provas de precedencia gravadas com termo com barra invertida**
(`node codigo/barra-em-manifestos.js` -> `tabelas/barra-em-manifestos.txt`): 26
`research/tarefas/*/manifesto-montagem.md` citam `portao-precedencia`. Nenhum passa ao portao um
`--termo` com barra seguida de letra (`grep -n -- "--termo"` nos que tem barra: so T-077, linhas
105-106, termos sem barra). O unico termo com barra numa lista de precedencia e `\mathcal{O}` em
T-077 linha 173 — lendo a linha, aquela lista rodou por `node -e`, nao pelo portao — e a efetiva
de `\mathcal{O}` e `mathcal o` em V1 e em V2 (`normalizar` das duas copias chamada por script no
scratchpad: `"\\mathcal{O}" "mathcal o" "mathcal o"`). Nenhuma
tarefa foi remontada nem reentregue.

## 8. O que NAO foi medido, e o limite do que se afirma

- A varredura cobre `.md/.txt/.tex` de `fontes-legadas/`, nao `.cpp/.py/.js/.html` (o portao
  varre qualquer arquivo UTF-8 que a raiz contenha; os de codigo ficaram fora do universo
  pre-registrado) nem `research/`.
- Os 46 termos sao uma lista escolhida, nao exaustiva. "V1 menos V2 vazio" vale **para estes
  termos neste universo**.
- O oraculo nao reconhece grafia equivalente (grega x nome, virgula x ponto); o criterio (4)
  passar nao cobre essas classes — OP-826.
- As 12328 PREFIXO/INTERIOR de V0 menos V2 sao a semantica declarada de T-214 (flexoes, OP-825),
  nao foram lidas uma a uma; sao classificadas so pelo oraculo.
- Comando LaTeX seguido de digito ou `*` foi conferido so em duas strings, nao na varredura:
  `k\ln2` -> V1 `kln 2`, V2 `k ln 2`; `\sum*` -> `sum` nas duas (mesmo script do scratchpad).
