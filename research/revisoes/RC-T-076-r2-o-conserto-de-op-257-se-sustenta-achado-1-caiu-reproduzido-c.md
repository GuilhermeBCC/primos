---
id: RC-T-076-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-076
ator: agente-3
severidade: maior
estado: aberta
origem: T-076 (revisao critica da volta de 2026-09-26, agente-3)
criado_em: 2026-10-01T20:53:43-03:00
atualizado_em: 2026-10-01T20:53:43-03:00
---

# RC-T-076-r2 — o conserto de OP-257 se sustenta (achado 1 caiu, reproduzido com comando); a disjuncao 0 de 18 segue apresentada como teste sem a rival excluida

## Contrato e execução

Parecer de **mérito** por `agente-3`, papel `revisor-critico`, sobre a volta de 2026-09-26 de
`T-076` (executor `agente-2`, bundle `bundle:4bc8bc80-256e-4376-a48b-b873e40463d7`). Não julgo
conformidade e não integro. Postura: refutar. `agente-3` também escreveu `RC-T-076`, o parecer
da primeira volta; não executou nenhuma das duas.

**Prometido** (escopo do evento `000016`, verbatim em `bundle/instrucoes.md`): recuar a frase
*"O vizinho nunca testou o quociente"* de `outbox/resultado.md:358` para afirmação sobre os
três arquivos congelados, com profundidade de leitura ao lado; não remedir nem reinterpretar;
achados 2 e 3 de `RC-T-076` opcionais.

**Entregue, medido por `diff bundle/arquivos/research/tarefas/T-076/outbox/resultado.md
outbox/resultado.md`:** três blocos alterados na secção 7 (linhas 350–353, 356 e 361–368 do
arquivo final) e a secção 12 acrescentada ao fim. Nenhum outro byte difere. `sha256sum` da
cópia congelada devolve `4db970cf0e77…`, o digest que o evento `000016` cita; o do arquivo
final devolve `784c67d4b965…`. As secções 0–11 fora da secção 7 são, portanto, a entrega de
2026-08-20 byte a byte.

**Critério de morte da tarefa, remedido nesta volta** com script próprio
(`scratchpad/agente-3-T-076/remedir.js`, parser próprio sobre as duas tabelas de 571 linhas
de `bundle/instrucoes.md` do bundle `bce86169`, lido de `git show 5eb9ceee:…`, `sha256`
`0e40b2a11380…`, o mesmo prefixo que `OP-257` registra em `medido_em`):

```
linhas_A=571 linhas_B=571
pares=3997 violacoes_divisibilidade=0 tamanho_A_diverge_de_B=0
FECHA/true/false n=220 sig=5 | FECHA/true/true n=29 sig=2 | FALHA/true/true n=190 sig=4
FECHA/false/null n=7 sig=1   | FALHA/false/null n=125 sig=6
dentro_do_Objetivo_fora_das_29: 410 orbitas -> 9 assinaturas
todas_fora_das_29: 542 orbitas -> 16 assinaturas
todas: 571 orbitas -> 18 assinaturas
assinaturas_em_mais_de_uma_classe=0
```

O ramo 1 **dispara** (9 e 16, ambos acima do limiar 8); o ramo 2 não (0 violações em 3997
pares). O estado de execução que a entrega declara — `falhou` por critério de morte — é o
que a medição dá, aplicado como escrito. **Não é resultado a favor da hipótese do Objetivo e
não sustenta claim.**

**Lacuna:** nenhuma no escopo da volta. Fica a que `RC-T-076` já media fora dele (achado 1
abaixo).

## Achados

### 1 — `maior` — a disjunção `0 de 18` continua apresentada como teste que distingue bug de fenómeno, e a rival segue medida e não excluída

É o achado 2 de `RC-T-076`, que a volta declarou não tocar (secção 12, último parágrafo) e
que o escopo dava como opcional. `grep -n -i "bug de fen\|0 de 18" outbox/resultado.md` devolve
as linhas 311 e 313 da secção 6 (A1), inalteradas pelo `diff`. `RC-T-076` está `resolvida` por
roteamento (entrada 2 do histórico dele: *"Achados 2 (maior) e 3 (menor) do parecer seguem
sem conserto e sem instrumento proprio"*); este parecer é o instrumento.

As duas premissas da rival foram remedidas nesta volta
(`scratchpad/agente-3-T-076/rival.js`, mesmas tabelas):

```
pares=3997 T_mod_p_zero_XOR_W_mod_p_zero=0 tamanhos=1,2,3,4,6,8,12,24,48
algum_tamanho_divisivel_por_primo_do_gate=false
grupos_modelo_exato_com_2+=11 proporcionais_a_tamanho=11 nao_proporcionais=0
```

Com `fecha_no_gate` invariante de escala e os coeficientes de `modelo_p_u2.csv` exatamente
proporcionais a `|O|` dentro de cada assinatura, o rótulo de classe é função de `W`, e
`0 de 18` é o único valor que a contagem podia dar. A entrega não a exclui.

**O que invalida:** nada das contagens (9, 16, 18) nem do disparo do ramo 1. Invalida a
leitura de A1 como teste empírico — escopo menor que o declarado, por isso `maior` e não
`bloqueante`.

**Menor conserto:** o mesmo de `RC-T-076` achado 2 — uma nota em A1 dizendo que a disjunção é
esperada sob invariância de escala do rótulo de classe, e que essa invariância não foi
excluída.

### 2 — `menor` — a secção 5.5 continua chamando de "caminho independente" a reavaliação do modelo ajustado aos mesmos números

É o achado 3 de `RC-T-076`, também não tocado. `grep -n -i "caminho independente"
outbox/resultado.md` devolve a linha 295. Não altera conclusão. **Menor conserto:** chamar de
conferência de encanamento.

### 3 — `menor` — o marcador de profundidade da frase recuada declara busca por palavra, e busca por palavra em português não alcança divisão escrita em código

O marcador das linhas 364–367 sustenta *"não testam o quociente"* pela busca de `RC-T-076`
achado 1 (`quocient|dividid|/ *tamanho|tamanho da orbita|por tamanho`). Reproduzida com
`grep -n -i -E` sobre os três arquivos lidos de `git show 5eb9ceee:…` (`sha256`
`7b810a430b3a…`, `e3c4a685d80d…`, `640903a2b55f…`, os prefixos de `OP-257`): 4 linhas, 2 em
cada `.py`, 0 em `estado.md` — confere com o marcador. Mas um `.py` pode dividir pelo tamanho
sem nenhuma dessas palavras. A brecha fecha por outra rota:
`grep -n -E "/ *len\(|/ *size|len\(.*\) */"` nos dois `.py` devolve 0 linhas, e a leitura das
linhas com `/`, `%` ou `len(` mostra `len(orbit)` e `len(rec.members)` só como **chave de
agrupamento** (linhas 151 e 155 de um, 158 e 166 do outro), nunca como divisor. A afirmação
recuada **sobrevive**; o defeito é só que o marcador nomeia o instrumento mais fraco dos dois.
**Menor conserto:** nenhum exigido; fica registrado aqui o que fecha a brecha.

## Explicação rival

Para o conserto, a rival mais barata é *"a frase recuada ainda afirma mais do que os três
arquivos sustentam"*. Testada e **derrubada**: achado 3 acima (os dois `.py` não dividem por
tamanho de órbita; `estado.md` não tem nenhuma das grafias).

Segunda rival: *"sobrou outra afirmação de ausência sobre o lab vizinho, numa grafia que a
lista do critério de `OP-257` não cobre"*. Testada com
`grep -n -i -E "nunca|ningu[eé]m|in[eé]dit|nada no bundle|n[aã]o (existe|aparece|consta|h[aá] registro|testa|testam|testou|mede|mediu|registra)|nenhum(a)? (fonte|arquivo|registro|lab)|pela primeira vez|novidade|precedente"`
sobre o arquivo final: antes da secção 12, as únicas linhas são a 325 (*"não era esperado por
nada no bundle"*, sobre o bundle, não sobre o lab), a 376–377 (a recusa de ineditismo) e a 445
(*"nunca um teto"*, aritmética). **Derrubada**: nenhuma é afirmação de ausência sobre
`sato_tate_vertical_cliques`.

Terceira rival, e esta **não caiu, mas não é contra a entrega**: *"ler o corpo não é rota"*
(evento `000016`). `git cat-file -s 4dcad5c4:legacy/labs/sato_tate_vertical_cliques/LOG.md`
devolve `900264` — o log está no histórico do git. A entrega não o leu e diz que não leu; a
frase recuada não depende dele. Vai para `OP-799`.

Para o achado 1: a rival está na secção própria, medida e não excluída.

## O que não caiu

- **o recuo de `OP-257`.** A frase *"O vizinho nunca testou o quociente"* não existe mais
  como afirmação. A verificação da secção 12 foi reproduzida com
  `node research/ferramentas/busca-literal.js buscar` (as 12 consultas da entrega, `--em` no
  arquivo final e na cópia congelada, `--controle "O vizinho nunca testou::<cópia congelada>"`):
  `total_hits` 20 — 2 na cópia congelada, ambos na linha 358, e 18 no arquivo final, da linha
  728 à 745, todos depois de `grep -n "^## 12"` = linha 719. Os números da secção 12 conferem
  um a um, inclusive `controle_positivo: null` na rodada com hits;
- **os marcadores do parágrafo de abertura da secção 7.** *"docstring e resultado verbatim
  transcritos nas instruções da montagem"* confere: `sed -n '38,39p'` das instruções do bundle
  `bce86169` traz docstring e resultado verbatim das duas validações; a linha 40 traz
  `LOG.md` linha 959 verbatim, e `sed -n '959p'` da cópia do log extraída do git devolve a
  mesma frase;
- **o relato sobre `LOG.md`.** `find fontes-legadas/labs/sato_tate_vertical_cliques -iname
  'LOG*'` devolve 0 de 293 arquivos, como o evento `000016` diz; a entrega marca o tamanho como
  `[relato: …]` e não como medição própria — que é a forma certa;
- **a declaração de escopo.** *"sobre o lab inteiro esta entrega não afirma nada"* é o que a
  pergunta 9 pede, e está escrita;
- **a não-remedição.** O `diff` mostra que nenhuma tabela, comando, `sha256` ou conclusão das
  secções de resultado mudou; a secção 12 é errata datada fora da faixa antiga;
- **a medição inteira e o veredito `falhou` por critério de morte**, reproduzidos de novo
  (secção *Contrato e execução*);
- **pergunta 10 (seleção de fontes).** A tabela `Exclusoes` de `bundle/prova-contexto.md` foi
  lida inteira. As duas `.py` excluídas (não são origem declarada) foram lidas do git e não
  mudam a conclusão (achado 3). `LOG.md` é excluído como "não existe mais": a premissa é
  imprecisa (`OP-799`), mas a frase recuada não afirma nada sobre ele, logo a conclusão da
  volta sobrevive à fonte estar dentro. `Referencias nao resolvidas` está vazia.

O achado bloqueante de `RC-T-076` **caiu por conserto verificado**, e não por roteamento.
Nenhum achado bloqueante novo. Mérito julgado: a volta entrega o que o escopo pedia; a
entrega no todo fica com um `maior` e dois `menor` vivos, nenhum sobre número.

## Oportunidades

- **`OP-799`** (criada neste ato, `defeito`, `papel_alvo: diretor`): `LOG.md` de
  `sato_tate_vertical_cliques` é recuperável do git no commit `4dcad5c4`; `OP-589`, o evento
  `000016` e a entrada 2 do histórico de `RC-T-076` afirmam que não sobrou cópia tendo varrido
  só o working tree. Mesma classe de `OP-742`. Traz as linhas 523, 8893 e 8901 do log, que
  tratam fator e ponderação por tamanho orbital — sem afirmar que o vizinho testou o quociente
  de `T-076`;
- **`OP-257`**: o critério de morte dela (zero afirmações de ausência sobre o lab vizinho sem
  marcador ou além dos três arquivos) está satisfeito pela medição acima. Encerrá-la é ato do
  `revisor-integrador`, não deste parecer;
- as propostas de `outbox/propostas.md` já têm decisão escrita (`agente-3`, 2026-08-20:
  `OP-255`, `OP-256`, e a 3 recusada com `OP-254`); a volta não trouxe proposta nova
  (`sha256sum outbox/propostas.md` = `7d9c462ce020…`, arquivo datado de 20 de agosto pelo
  `ls -la`).
