---
id: RC-T-303
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-303
ator: critico-t303
severidade: maior
estado: aberta
origem: T-303
criado_em: 2026-11-27T13:12:39-03:00
atualizado_em: 2026-11-27T13:40:00-03:00
---

# RC-T-303 — Nenhum citante lido restringe o Teorema 3, mas a frase de L1 conta Sanna v1 como citante lido e esconde que só 2 de 5 reenunciam o teorema

## Contrato e execução

**Prometido** (`tarefa.md`): listar os citantes de Sander, Crelle 430 (1992); ler no corpo os abertos; decidir por obra se corrige, restringe, estende ou só usa o Teorema 3 na faixa do C-113 (J=1, P=⌊√N⌋, x ≥ θ0 N); listar as não obtidas; entregar a frase de L1. Critério de morte: restrição achada vira bloqueante contra o C-113.

**Medido e conferido por mim** (nenhum parecer anterior foi reutilizado; fontes em `scratchpad\t303\fontes\`, Crelle em `scratchpad\crelle430\c430.pdf`):

- `sha256sum` dos 5 PDFs lidos, do `c430.pdf` e dos JSON das listas: todos iguais a `tabelas/fontes-sha256.tsv` e ao `[LIDO - imagem]` do resumo (`c430.pdf` = `d50c8b71...`).
- Teorema 3 de Crelle 430, p. 14, `[LIDO - imagem da página]`: `2 ≤ P ≤ x^(1/J)`, `0 < σ_j ≤ 1`, `D(σ) = σ_1⋯σ_J π(P) + O(P^(1−cΛ(P,x)) + P^((J+2)/2+ε) x^(−1/2))(log x)^(4J)`, com `Λ(X,Y) = (log X/log Y)²` e "todas as constantes só dependem de J" (p. 2, imagem).
- Mathematika 39, p. 26, Lema 1 `([10], Theorem 3)`, `[LIDO - imagem]`: mesma hipótese `2 ≤ P ≤ n^(1/J)`, mesmo termo `P^((J+2)/2+ε) n^(−1/2)`, mesmo `(log n)^(4J)`, expoente `1 − c1 (log P/log n)²` = `1 − c1 Λ(P,n)`.
- Granville 1999, p. 5, Lema 2, `[LIDO - imagem; não o OCR]`: `y ≤ n^(1/J)`, `y^(1−c2(log y/log n)²) + y^(J/2+1+ε) n^(−1/2)`, `(log n)^(4J)`; `J/2+1 = (J+2)/2`. O OCR não trocou expoente algum no lema nem no uso `J=1` (`y^(3/2+ε)`).
- Reproduzi `sh codigo/varrer-citacoes.sh <fontes>` (GNU grep 3.0, `-E`, nunca `-i` com `-F`): saída idêntica a `tabelas/controles.txt` salvo o prefixo de caminho (`diff` vazio, `IGUAL`).
- OpenAlex (`oa-citantes.json`, `node` sobre o arquivo): `count 11`; abertos (`green`/`bronze`) 6, fechados 5, como o resultado diz. `cr-sander.json`: `"is-referenced-by-count":0`; `oc-coci.json`: `[]`.

**Lacuna entre o prometido e o medido:** a classificação por obra e a ausência de restrição entre as lidas sobrevivem. O que não sobrevive como escrito é a **frase de L1** (achado 1).

## Achados

**1. maior — a frase de L1 conta Sanna 2020 como citante lido e não diz que só 2 das 5 obras lidas tratam o Teorema 3.**
A frase proposta (`resultado.md` §7) diz "13 citantes… 5 foram lidos no corpo… e nenhum corrige ou restringe o Teorema 3". Pelo próprio resultado (§4, `tabelas/trechos.tsv`) e pelo que conferi:
- `arXiv 2004.05376 v1` (Sanna) **não cita Sander 1992**: `grep -c -E "Sander|Sárk|Sark" text.txt` devolve `0` (11 itens de bibliografia; controles `Erd` e `Kolesnik` presentes). A atribuição vem só do Semantic Scholar (`s2.json`, `DOI 10.2989/16073606.2020.1775156`, versão publicada, não a do arXiv). É uma obra lida que **não é citante confirmado**: dos 13, os citantes confirmados no texto são 4, não 5;
- `arXiv 2606.29062` só **menciona** `[15]` numa lista (`text.txt:163`, `[20, 15, 16, 17, 18, 14]`); não usa o teorema;
- `Cambridge 1993` usa o Lema 1 "(see [6])" (`p. 226`, imagem), que é a estimativa de somas exponenciais com termo `t^(5/6)M²`, não o Teorema 3 (o resultado diz isso na tabela, mas a frase de L1 omite);
- só `Mathematika 39` (de Sander: não independente) e `Granville 1999` (preprint do autor, por OCR) **reenunciam** o Teorema 3 e o usam. Um único terceiro, e em preprint.
Lida sem esse desdobramento, a frase soa como "5 trabalhos citantes examinaram o teorema". A evidência é "2 reenunciam sem alteração (1 deles independente do autor), 1 usa outro resultado de Sander 1992, 1 só menciona, 1 não cita na v1 do arXiv".
**Menor conserto:** reescrever a frase separando as quatro classes acima, e trocar "5 foram lidos" por "5 foram lidos, dos quais 4 citam Sander 1992 no texto (Sanna v1 não cita; a atribuição é do Semantic Scholar e a versão publicada não foi obtida)". Nada disso derruba a conclusão "sem restrição achada"; muda o escopo que a frase sugere.

**2. menor — a transcrição do Teorema 3 em `resultado.md` §2 desloca o fator logarítmico e a dependência das constantes.**
`resultado.md` §2 escreve `O(P^(1−cΛ) + P^((J+2)/2+ε) x^(−1/2) (log x)^(4J))` (log só no segundo termo, dentro do `O`) e diz que "o termo de erro vira… igual ao que as obras reenunciam". Na imagem de `c430.pdf` p. 14 o `(log x)^(4J)` está **fora** do `O( )` e multiplica os dois termos, como nas duas reenunciações (`Mathematika` p. 26, `Granville` p. 5). Além disso, em Crelle as constantes dependem só de J (p. 2), enquanto Mathematika e Granville escrevem `c1`/`c2` dependendo de `ε` (e J): é leitura **mais fraca** que a de Crelle, portanto compatível, mas "sem alteração" é apertado. Não afeta o C-113 (o fator `log` é absorvido pela convenção `x^(1−c) log x ≪ x^(1−c)` da p. 2; em `P=√N`, `x ≥ θ0 N`, `Λ → 1/4`). **Menor conserto:** copiar a forma da p. 14 e dizer que as reenunciações pedem `c` dependente de `ε`.

**3. menor — o controle positivo para o Cambridge 1993 e o Mathematika 39 é parcialmente espúrio e as citações de corpo não saem do script.**
Em `controles.txt`, as linhas `11:`, `52:`, `178:` (Cambridge) e `4:`, `43:` (Mathematika 39) são **cabeçalhos correntes** "J. W. SANDER" (o autor do próprio artigo), não citações. O que reencontra Sander 1992 de fato é a linha de referência (`376`, `553`) e, em Granville/2606.29062, as linhas de corpo e referência. As citações de corpo `(see [6])` e `([10], Theorem 3)` **não** casam o padrão do script; o `resultado.md` §5 as lista como controle, mas quem as achou foi a leitura manual. Verifiquei por `grep -n -E "\[10\]|Lemma 1" text.txt` (Mathematika: linhas 16 e 74) e por imagem (Cambridge p. 226). O controle vale; o script sozinho não o demonstra. Além disso, o script lê `text.txt`/`ocr.txt` já gerados, e o `ocr.ps1` está no scratchpad, fora da outbox: a reprodução parte do texto, não dos PDFs. Também: o resultado diz que o mesmo caminho "deu zero em Sanna"; deu duas linhas (192, título de Erdős–Kolesnik, que coincide com o de Sander; 202, Kummer), nenhuma de Sander. **Menor conserto:** corrigir a frase de §5 e anexar o `ocr.ps1`.

**4. menor — "5 fechadas" é afirmação sobre o flag, não sobre a existência de cópia aberta.**
O resultado reconhece que o flag do OpenAlex falhou em Granville 1999 (fechada no flag, preprint aberto). Para Granville–Ramaré 1996 só foram tentados UCL Discovery (404) e citeseerx (429); o sítio de Granville só foi consultado para `powerful.pdf` (`granville-site/papers.html` tem 262 bytes). Granville–Ramaré, a obra mais próxima do tema por ser a outra citante de Sander sobre somas exponenciais, ficou "fechada" por flag. Não é achado contra a conclusão (a obra está declarada não lida), mas a frase "cinco fechados" vira "cinco fechados pelo flag; só duas vias foram tentadas para um deles". **Menor conserto:** dizer isso na frase ou na proposta.

**5. observação (não gravada como parecer) — evidência de uniformidade em σ que o resultado não aproveitou.**
Granville usa o Lema 2 com `σ_1 = k/y` e depois `σ_2 = 1/k` (`ocr.txt:249,287`), isto é, `σ` **dependente de `n`**, e Sander (Mathematika, Corolário) com `σ_j = p_j…`. A dependência de leitura do C-113 é "uniformidade em σ do O(·)". Uso por terceiro com `σ` variável é evidência de aceitação, não de verificação. Vai para oportunidade, não para bloqueio.

## Explicação rival

A explicação mais barata para "nenhum citante lido restringe o Teorema 3" é que **ninguém lido o contesta porque ninguém lido o examina**: das 5 obras, 2 reenunciam (uma de Sander), 1 o reaproveita por outro lema, 1 o menciona numa lista e 1 não cita. Zero restrições entre obras que só o repetem é o resultado esperado também se o teorema tivesse defeito não detectado. A frase proposta já diz "ausência parcial, não estabelecida", o que mantém a leitura correta; o achado 1 pede que o desdobramento fique visível, para a explicação rival não passar pela contagem. Não foi excluída, e não precisa ser: a nota não afirma ausência.

## O que não caiu

- **Os reenunciados batem com o Teorema 3 na faixa do C-113.** Hipótese `P ≤ x^(1/J)`, definição de `Λ`, expoente `(J+2)/2+ε` e `x^(−1/2)` e `(log x)^(4J)` conferidos por imagem nas três páginas. `J=1`, `P=⌊√N⌋`, `x ≥ θ0 N` cumpre `P ≤ x`; o erro vira `N^(1/4+ε/2)`, menor que `π(√N)`.
- **O OCR de Granville não trocou expoentes** no Lema 2 nem no uso (imagem da p. 5).
- **Não achei no corpo das 4 obras citantes** comentário de limitação, errata ou ressalva sobre `c(ε)` ou uniformidade; a varredura lexical dá zero, e as releituras de `Mathematika` (Lema 1, Corolário, prova do limite inferior), `Granville` (Lema 2, Seção 3, J=2) e `Cambridge` (Lema 1, nota "constantes implícitas absolutas") não contêm ressalva. O Corolário e Granville usam o teorema no limite `P ≈ n^(1/J)` (`y=2k ≤ n^(1/2)` com `J=2`), que não restringe nem estende além do enunciado.
- **A União 13 e o denominador reproduzem** (`count 11` do OpenAlex; 2 só no Semantic Scholar; Crossref/OpenCitations zero).
- **A correção a `RC-T-301` A2 procede:** a lista daquele achado ("abertos 5") contava o arXiv 2606.29062 e omitia Mathematika 39 (`W2151203634`, `green`); são 6 abertos. O texto vigente de L1 no C-113 ("10 não lidos: 5 fechados e 5 abertos") estava numericamente certo; o erro era do parecer. **Granville 1999 está fechada no flag e tem preprint aberto (HTTP 200)**, também certo.
- **Sanna:** `arxiv2004.05376-meta/api.xml` mostra só `v1` (`updated 2020-04-11`, `totalResults 1`); não cita Sander na v1, e a v1 é a única versão do arXiv. A versão publicada (Quaestiones Math. 2020) **não foi obtida**; a afirmação certa é "v1 não cita", como o resultado escreve, não "Sanna não cita".
- **Conformidade (rede após congelamento, eixo de mérito):** o pré-registro (item 7 do `manifesto-montagem.md`) foi gravado em 12:57 -0300 e o bundle congelou em `contexto_pronto` às 15:58:12Z; os downloads começam às 12:59 -0300 (arquivos `file.bin`, hash em `fontes-sha256.tsv`), isto é, **depois do congelamento e já em `executando`**, e o papel (`agente-cientifico.md` linha 15) diz "não usa rede". O contrato manda obter citantes por via pública, o que só cabe depois da lista; a tensão foi declarada **antes** de abrir qualquer citante, a rede ficou nas fontes nomeadas, nenhum captcha foi contornado e os hashes estão no disco. Pela letra do papel é um desvio; a mérito não muda nada (cada fonte tem hash e o ground truth foi lido por imagem). A classificação como falha de rito ou não cabe ao `revisor-integrador`, eixo que não é o meu.

## Oportunidades

1. **Rota humana** para Kolesnik 2001, Erdős–Kolesnik 1999 e Acta 174: já proposta pelo executor; confirmar.
2. **Obter a versão publicada de Sanna (Quaestiones Math. 2020)** e conferir se cita Sander 1992 (resolve o único citante do Semantic Scholar sem confirmação) e testar o sítio de Granville para o preprint de Granville–Ramaré 1996. Registro de vão, sem bloqueio.
3. **Uniformidade em σ por uso de terceiro** (achado 5): registrar para a leitura de `Theorem 2`/`Theorem 3` que o C-113 declara como dependência.

## Juízo explícito sobre o rigor

**Nenhum bloqueante.** A conclusão "nenhum dos 5 corrige nem restringe" se sustenta como leitura, com profundidade declarada, motor, denominador e controle (com a ressalva do achado 3). O que está acima da evidência é a **apresentação** do número "5 lidos": 4 citam, 2 reenunciam, 1 independente do autor. Com o achado 1 aplicado, L1 continua "ausência parcial, **não estabelecida**"; R0, leitura de literatura, sem hipótese numérica. O estado `passou` do resultado é de execução, não prova de ausência de restrição.
