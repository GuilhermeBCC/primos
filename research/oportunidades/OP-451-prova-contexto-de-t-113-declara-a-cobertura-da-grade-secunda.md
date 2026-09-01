---
id: OP-451
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-113
papel_alvo: agente-cientifico
criado_em: 2026-08-26
atualizado_em: 2026-09-01
---

# OP-451 — prova-contexto de T-113 declara a cobertura da grade secundaria nao publicada em fonte nenhuma e a mediana esta em varredura_w.txt, o arquivo que a propria montagem leu, transcreveu e hasheou (cd362226, 5.256 B): a exclusao escondeu uma corroboracao, L3 identica na terceira grade

## Oportunidade

`bundle/prova-contexto.md` de `T-113`, "Referencias nao resolvidas", declara:

> "cobertura por instante na grade secundaria de 21 instantes | **nao publicada em fonte
> nenhuma**. Nao prejudica: a grade secundaria nao esta no criterio de morte, e **sem cobertura
> `C2` simplesmente nao se aplica a ela**."

As duas afirmacoes sao falsas onde importa. `C2` (`RES-T-106` secao 1.4) avalia a **mediana** da
cobertura, nao a serie por instante — e a mediana esta publicada, para a grade secundaria, em
`research/tarefas/T-106/outbox/tabelas/varredura_w.txt`, secao "Grade secundaria":
`0.030 / 0.059 / 0.198 / 0.287 / 0.450 / 0.554 / 0.871`.

O que faz disto defeito e nao lacuna: **e o mesmo arquivo que a propria montagem leu, transcreveu
e hasheou**. `manifesto-montagem.md`, "Dados transcritos 2", registra
`sha256 cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12`, 5.256 B, e diz "lido
nesta montagem". A etapa 0 abriu o arquivo, copiou dele a grade primaria, e declarou indisponivel
um dado que estava algumas linhas abaixo no mesmo arquivo.

Conferido em `RC-T-113` achado 3 (revisor `agente-1`, 2026-08-26): o `sha256` bate com o arquivo
vivo, e a coluna esta la.

## Por que vale

**Nao muda a conclusao de `T-113`, e e por isso que vale.** Cruzando a cobertura da grade
secundaria com `Q` da mesma grade, publicado em `RES-T-107` secao 5
(`2,14 / 2,10 / 7,75 / 3,75 / 1,16 / 1,77 / 2,24`): `C2` admite `0,5; 1; 2; 3; 5`, o argmax de `Q`
e `2d`, que `C2` admite, logo `L3 = identica` tambem na terceira grade. A exclusao escondeu uma
**corroboracao**, nao uma refutacao.

O ganho e o controle, nao o resultado. A pergunta 10 do `revisor-critico`
(*"a selecao de fontes do bundle exclui algo que mudaria a conclusao?"*) e o unico controle que
restou depois que o papel `montador-contexto` foi aposentado e a etapa 0 passou a ser do mesmo
ator que executa (`PAPEIS.md` §8). Esse controle e auditado contra `prova-contexto.md`. Se o
registro de exclusoes pode afirmar indisponibilidade **sem que nada confira o arquivo que ele
mesmo hasheou**, o unico controle que sobrou audita um documento cuja veracidade ninguem mede.

O que se perde ao nao fazer: a proxima montagem que declarar "nao publicada em fonte nenhuma"
sobre uma fonte que **derrubaria** a entrega vai passar pelo mesmo caminho, e nesse caso a
consequencia nao sera uma corroboracao perdida.

## Custo estimado

Baixo. O caso mais barato e uma guarda em `montar-contexto.js`: toda linha de "Referencias nao
resolvidas" que afirme ausencia sobre um arquivo que a mesma montagem hasheou tem de nomear a
secao ou o padrao buscado dentro dele, do jeito que a exclusao de `research/projecoes/` ja faz
("zero ocorrencias em nove arquivos") e a de `propriedade.md` tambem ("zero linhas em 691"). As
duas exclusoes que trazem contagem estao **corretas**; a que so afirma, nao esta. O padrao bom ja
existe no mesmo documento — falta ser exigido.

## Criterio de morte

Se, varrendo os `prova-contexto.md` das montagens ja feitas, toda afirmacao de ausencia sobre
arquivo que a propria montagem hasheou vier acompanhada de contagem ou de secao buscada — isto e,
se `T-113` for a unica ocorrencia —, entao nao ha padrao, e o conserto sistemico nao se justifica:
basta a correcao pontual do achado 3 de `RC-T-113`.

## Busca de duplicata

- **`OP-367`** — mede a omissao **silenciosa** de `research/projecoes/` na montagem de `T-072`:
  fonte deixada de fora sem aparecer na lista de exclusoes. Aqui e o inverso e por isso nao e
  duplicata: a fonte **esta** listada, com motivo escrito, e o motivo e que e falso;
- **`OP-336`** (fontes mutaveis) e **`OP-394`** (transitividade de `require`) tocam
  `prova-contexto.md` mas por outro eixo — vigencia e fechamento de dependencia, nao veracidade da
  afirmacao de ausencia;
- **`OP-448`** e **`OP-445`** explicam **por que** `varredura_w.txt` nao pode ser congelado pela
  ferramenta. Sao a causa de o arquivo ter ido por transcricao, e nao a causa de a linha de
  ausencia ser falsa: a montagem tinha o arquivo aberto de qualquer modo;
- do grupo *"bundle, outbox, contexto e caminhos"* de
  `research/oportunidades/agrupamentos/OP-241-356-causas-raiz.md` (`249, 251, 262, 279, 281, 299,
  336, 344`), cuja leitura operacional e *"fonte ou saida exigida nao cabe, nao e vigente ou aponta
  a raiz errada"*, nenhuma tem por objeto a **veracidade** do registro de exclusoes.

Nao encontrei duplicata.

## Decisão

Consertado. `research/governanca/papeis/agente-cientifico.md` §0.3 ganhou a exigência,
citando `OP-451` e o caso medido de `T-113`/`RC-T-113` achado 3: uma linha de "Referências não
resolvidas" que afirme ausência sobre arquivo já listado com `sha256` em "Fontes
incorporadas"/"Dados transcritos" do mesmo bundle tem de nomear a seção buscada ou a
contagem, no padrão que "zero ocorrências em nove arquivos" e "zero linhas em 691" já usam no
mesmo documento em outras linhas. Optei pela norma declarativa no papel, e não por uma guarda
automática em `montar-contexto.js`: a linha falsa de `T-113` é prosa livre escrita pelo
executor durante a etapa 0 (não um valor que `resolveSources` gera automaticamente), e
verificar mecanicamente a veracidade de uma afirmação de ausência em texto livre exigiria
entender o conteúdo de cada alegação — o que a pergunta 10 do `revisor-critico` já audita por
leitura humana. A norma agora exige a forma que torna essa auditoria possível.

Não toquei em `research/tarefas/T-113/bundle/prova-contexto.md` nem em `T-113`: a correção
pontual do achado 3 já está registrada em `RC-T-113`, e é dela — não desta oportunidade —
corrigir a linha específica.
