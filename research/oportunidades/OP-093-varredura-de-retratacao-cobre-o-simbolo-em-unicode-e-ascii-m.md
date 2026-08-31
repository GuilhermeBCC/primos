---
id: OP-093
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-041 (agente-2, revisor-critico), achado 1 de RC-T-041
papel_alvo: montador-contexto
criado_em: 2026-08-15
medido_em:
  - research/tarefas/T-041/bundle/arquivos/obsidian/brain/.research/RETRACTIONS.md@662e222bdca8
  - research/tarefas/T-041/bundle/arquivos/obsidian/labs/sato_tate_vertical_cliques/validacoes/auditoria_tautologia_c6_resultado.md@42c878b67768
atualizado_em: 2026-08-30
---

# OP-093 — varredura de retratacao cobre o simbolo em unicode e ASCII mas nao em LaTeX: a lista corrigida em nome de OP-074 le 7 citacoes de R-13 em T-041, e a uniao com as grafias LaTeX le 8

## Oportunidade

A varredura de `RETRACTIONS` e feita por lista de termos escrita a mao numa grafia so; quando o
corpus escreve o **mesmo simbolo** em outra notacao — unicode `O₂₅₆` contra LaTeX `$O_{256}$` —
o resultado negativo continua sendo propriedade da lista, mesmo depois de a lista ter sido
corrigida para incluir o simbolo.

## Por que vale

Medido em `T-041` (lote `sato-s5`, 45 documentos preparados).

O executor **corrigiu** a lista do portao invocando a licao de `OP-074`, e disse assim:
*"a varredura foi refeita por mim com a lista de termos do portao **estendida** (`315p^3` nao
estava nela), pela licao de `OP-074`"*. A lista corrigida:

    c5(Gamma), c₅(Γ), O256, O₂₅₆, O₁₁, 14712, 43560, 3p^5, 315p^3

Duas grafias do mesmo simbolo: unicode com subscrito, e ASCII plano. O corpus usa uma terceira.

`obsidian/labs/sato_tate_vertical_cliques/validacoes/auditoria_tautologia_c6_resultado.md`
escreve os simbolos de `R-13` em LaTeX, e **nao contem a string `R-13`**:

| simbolo de R-13 | grafia no arquivo | na lista corrigida? |
|---|---|:--:|
| `O₂₅₆` | `$O_{256}$` | nao |
| `O₁₁` | `$O_{11}$` | nao |
| `c₅(Γ)` | `$c_5(\Gamma)$` | nao |
| `T[0]` | `$T[0] = (p-2)(p-3)(p-4)(p-5)(p-6)$` | nao |

| varredura | arquivos |
|---|--:|
| por `R-13` literal (o que a entrega reportou) | 7 |
| uniao com os simbolos em toda notacao presente | **8** |

**O que se perde ao nao fazer.** O arquivo omitido nao e periferico: a propria entrega o nomeia
como um dos **tres pilares do episodio `c6`**, e ele descreve a retratacao de `R-13` inteira —
data (`2026-06-06`), objeto (`labs_archive/c7_paley_modular`) e defeito (*"a orbita
`0_rep0x0_sz1` **nao** armazenava $c_5(\Gamma)$"*). Numa linhagem cujo R3 foi retratado, o
documento que separa "o que caiu" do "que sobreviveu" ficar de fora da varredura que faz
exatamente essa separacao e o erro na direcao mais cara.

Neste lote o **veredito nao mudou** (`0 dependem` sobrevive a varredura ampliada: o oitavo
arquivo cita a formula retratada e a usa como ground truth do auto-teste, sem derivar dela). O
defeito e que o veredito sobreviveu **por sorte da amostra**, nao por cobertura da busca.

## Custo estimado

Baixo, e cai em dois pedacos independentes:

1. **imediato, texto:** normalizar o alvo e a lista antes de comparar — dobrar cada termo nas
   tres grafias (`O₂₅₆` / `O_{256}` / `O256`) ou remover marcacao LaTeX e subscritos unicode dos
   dois lados antes do match;
2. **estrutural:** a lista deixar de ser escrita a mao. Os simbolos de cada linha de
   `RETRACTIONS.md` ja estao no proprio arquivo — extrair dali e a diferenca entre uma lista que
   alguem lembrou de estender e uma que nao depende de lembrar.

O que a torna cara e so o (2) precisar de um parser tolerante a notacao mista no legado.

## Critério de morte

Reexecutar a varredura de `R-13` sobre os 45 documentos de `sato-s5` com a normalizacao de
notacao aplicada. A tarefa derivada **falha** se:

- a varredura normalizada nao alcancar `auditoria_tautologia_c6_resultado.md` (o conserto nao
  conserta o caso que o motivou); **ou**
- produzir mais de **1** falso positivo entre os outros 44 (normalizar demais e apagar a
  distincao entre citar e colidir de notacao); **ou**
- a contagem normalizada nao for **8** — se for outra, quem propos mediu errado, e o numero aqui
  e que esta suspeito.

## Busca de duplicata

Buscado contra `OP-074` (a mais proxima), `OP-075`, `OP-079`, `OP-080`, `OP-082` e `OP-092`.

- **`OP-074`** — *"portao declara varredura negativa a partir de lista de termos que nao inclui
  o simbolo da conclusao"*. **Vizinha, mecanismo distinto e por isso nao duplicata:** em
  `OP-074` o simbolo esta **fora** da lista; aqui esta **dentro**, em 2 das 3 grafias usadas
  pelo corpus, e a lista ja tinha sido corrigida **em nome de `OP-074`**. Consertar `OP-074`
  (lembrar de incluir o simbolo) **nao** conserta este caso;
- **`OP-075`, `OP-079`, `OP-080`, `OP-092`** — todas sobre `transcrever()` e o bloco de
  declaracao do preparado. Objeto diferente: aqui o defeito e da **varredura do portao**, nao da
  transcricao;
- **`OP-082`** — sobre declarar "verdade conferida" um zero medido em janela parcial. Parente
  distante (negativo mal fundado), mas a janela la e de **linhas**; aqui e de **notacao**.
