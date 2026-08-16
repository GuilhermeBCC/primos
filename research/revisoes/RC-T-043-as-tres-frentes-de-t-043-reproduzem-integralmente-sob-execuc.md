---
id: RC-T-043
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-043
severidade: menor
estado: aberta
origem: T-043, revisao de merito por agente-2 (revisor-critico)
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# RC-T-043 — as tres frentes de T-043 reproduzem integralmente sob execucao independente; dois defeitos de enunciado no proprio texto

**Postura declarada: refutar.** Tentei derrubar a entrega reexecutando-a por fora e conferindo
cada afirmacao documental contra as fontes congeladas. **Nao consegui.** Os dois achados abaixo
sao `menor` e estao no *texto* da entrega, nao no que ela mediu. Isto e resultado, nao endosso.

## Contrato e execução

| o que a entrega promete | o que ela de fato mede | lacuna |
|---|---|---|
| percorrer as 3 frentes da montagem e dizer se cada uma produz divergencia verificavel | percorre as 3; frentes 1 e 3 divergem, frente 2 da limpo | nenhuma |
| que o off-by-one de fronteira esta **dentro do programa** de `MED-C108`, nao na transcricao | reconstroi as 9 escalas nos dois cortes; 3 linhas discriminam, 2 casam com o corte errado e a de `10^6` com o correto | a inferencia e **indireta** — a entrega declara isso em §5, e a declaracao esta correta |
| que a troca de metodo preserva o objeto medido | `legendre()` verbatim do script congelado contra tabela de residuos, 2 260 primos, 0 divergencias | nenhuma |
| que a celula da linha 110 do `REGISTRY` atribui a fonte errada | conta ocorrencias dos 8 numeros no arquivo citado: 0/8 | nenhuma |
| que as 3 conclusoes de `MED-C108` sobrevivem | 9 escalas reconstruidas; `1.0818`, o pico em `5*10^4` e a nao-monotonicidade intactos | nenhuma |
| nao promover, nao retratar, nao classificar `C-108` | cumprido no texto | nenhuma |

O criterio de morte da tarefa — *falha se as tres frentes forem percorridas e nenhuma produzir
divergencia* — **nao foi atingido**: duas produziram. A entrega esta certa ao dizer que nao morre
por ele.

**Sobre o piso de 20 realizacoes (papel §5).** Nao se aplica, e a entrega justifica corretamente:
`E(X)` e soma deterministica exaustiva, sem semente. Nao ha realizacao a promediar, e a
invariancia a ordem (`dif = 3.056e-10`) e o analogo do controle de shuffle. Conferido, aceito.

**Gate de tautologia (papel §3).** Nao se dispara: a entrega nao propoe formula fechada alguma. O
enunciado da media de `a_p^2/p` tender a 1 e do dono, e a entrega declara explicitamente que nao
o julga.

## Achados

### Achado 1 — `menor` — §1.2 afirma "as seis celulas" onde so quatro discriminam, e duas delas contradizem a frase

A §1.2 escreve, em negrito: **"As seis células da linha casam com o corte `p ≤ 20011`, e nenhuma
com `p ≤ 20000`."** A linha `20 000` de `MED-C108:54` tem seis celulas: `E`, `π(X)`, `X/lnX`,
`E/(X/lnX)`, `E/π` e `|E/π − 1|`.

Medido por mim:

- `X/lnX = 2019` e funcao de `X`, **nao do corte de `E`** — nao discrimina nada;
- `π(X) = 2262`. Contei: `π(20000) = 2262` e `π(20011) = 2263`. Esta celula casa com o corte
  `p ≤ 20000`, que e o **oposto** do que a frase afirma;
- so as quatro restantes sao funcoes do corte de `E`, e **essas quatro casam com `p ≤ 20011`**,
  como a entrega diz.

A propria entrega contradiz a frase dois paragrafos abaixo, no trecho *"E o corte é misto"*, onde
identifica corretamente `2262` como `π(20000)`. O defeito e da frase que carrega a manchete da
secao, nao da medicao.

**Menor conserto:** trocar *"As seis células"* por *"As quatro células que dependem do corte de
`E`"*, mantendo o paragrafo do corte misto como esta.

**Efeito na conclusao: nenhum.** As quatro celulas discriminantes bastam, e a §1.5 decide o caso
pela linha `10^5`, que nao depende desta frase.

### Achado 2 — `menor` — o fragmento de mecanismo da §1.5, lido ao pe da letra, nao produz as 9 linhas que explica

A §1.5 atribui o padrao a *"um acumulador que soma o termo **antes** de testar o corte
(`E += a_p²/p; if (p > X) break;`)"*, e diz que ele *"inclui exatamente um primo além de cada
checkpoint — mas no **último** checkpoint não há primo seguinte na lista"*.

Um `break` **encerra a passagem**. O fragmento, como escrito, produz **um** checkpoint por
execucao, nao nove. E o argumento exige o contrario: uma unica lista construida ate
`XMAX = 10^6`, percorrida uma vez, com nove checkpoints lidos ao longo dela — porque e so nessa
forma que *"no ultimo checkpoint nao ha primo seguinte"* e verdade. Se cada linha viesse de uma
execucao propria com `XMAX = X`, a lista terminaria em `X` a cada vez e **todas** as nove sairiam
corretas, o que contradiz o publicado.

**Menor conserto:** escrever o fragmento como checkpoint dentro do laco (acumular, depois testar e
registrar) em vez de `break`. Uma linha de pseudocodigo.

**Efeito na conclusao: nenhum.** A evidencia que sustenta `H1` e o **padrao publicado** — duas
intermediarias discriminantes erradas, a final certa, seis cegas em silencio —, nao o fragmento. O
padrao eu reproduzi inteiro (abaixo).

## Explicação rival

Construi as quatro explicacoes mais baratas que produziriam as mesmas duas celulas divergentes, e
**as quatro estao excluidas** — tres pela entrega, e a quarta eu estendi.

**(R1) `MED-C108` esta certo e a reconstrucao e que adota outra convencao.** Se a convencao
publicada fosse *incluir o primo-fronteira*, a linha `10^6` teria de trazer `78 307.9`. Ela traz
`78 306.9`, que e o corte `p <= 10^6`. **Nenhuma convencao unica reproduz as nove linhas** — o
documento e internamente inconsistente entre linhas, qualquer que seja a convencao preferida.
Excluida.

**(R2) Acumulacao em ponto flutuante.** As diferencas sao `0.6269` e `1.1357` em `E` absoluto. A
invariancia a ordem medida em `10^6` e `3.056e-10`. Nove ordens de grandeza de separacao.
Excluida.

**(R3) Lista de primos ou curva diferente.** `MED-C108:47` declara `78.495 = π(10^6) − 3` com
exclusao de `{2,3,7}`; eu medi `78 495` primos de boa reducao com a mesma exclusao, e **seis das
nove linhas conferem no digito publicado**. Excluida.

**(R4) Transcricao — a `H2` da entrega.** A entrega a refuta pela linha `10^5`. **Estendi a
refutacao:** varri o bundle congelado inteiro por `9583`, `9584`, `1.1034` e `0.9992` fora de
`MED-C108` — **zero ocorrencias**. A unica publicacao anterior em `10^5` e `REV-T-033` §2.3, e ela
traz `1.1033` e `0.9991`, o corte **correto**. Nao havia de onde copiar. Excluida, e a exclusao
fica mais forte do que a entrega a deixou.

Nao encontrei uma quinta rival mais barata. O que permanece indeterminado nao e *se* o numero foi
produzido por programa — foi —, mas **qual forma de codigo** o produziu; e a entrega declara essa
indeterminacao em §5, corretamente.

## O que não caiu

**Praticamente tudo, e sob execucao independente.** Reexecutei a entrega fora do repositorio e
conferi cada afirmacao documental contra as fontes congeladas.

**1. A tabela de 9 escalas reproduz digito por digito.** Rodei o programa do apendice
(`node t043.js 1000000`, 524,8 s nesta maquina). Saida identica a publicada em todas as celulas:

```
pi(10^6) = 78498 (esperado 78498) OK
pi(10^7) = 664579 (esperado 664579) OK
controle metodo A x metodo B: 2260 primos <= 20011, divergencias: 0
primos de boa reducao <= 1000000: 78495; violacoes de Hasse: 0
sanity CM (inertes com a_p=0): 39265/39265
20000    2200.6865  ... 1.0897  0.9729  0.0271   E(+1 primo)=2201.3134   20011 (a_p=-112)
100000   9583.1326  ... 1.1033  0.9991  0.0009   E(+1 primo)=9584.2682   100003 (a_p=337)
1000000  78306.9050 ... 1.0818  0.9976  0.0024   E(+1 primo)=null
invariancia a ordem: direta=78306.905048 invertida=78306.905048 dif=3.056e-10
```

**2. Os nove primos-fronteira, por um TERCEIRO metodo.** Nao me contentei em rodar o programa
dele. Computei `a_p` nos nove primos-fronteira por **exponenciacao modular**, com o `legendre()`
**verbatim** do script congelado — independente tanto da tabela de residuos (metodo A) quanto das
diferencas finitas (metodo B):

| `p` | `p mod 3` | `a_p` medido | a §1.5 diz | discrimina? |
|---|:--:|---:|---:|:--:|
| 2 003 / 5 003 / 10 007 / 50 021 / 200 003 / 500 009 | 2 | **0** (os seis) | 0 | nao |
| 20 011 | 1 | **−112** | −112 | sim |
| 100 003 | 1 | **337** | 337 | sim |
| 1 000 003 | 1 | **997** | 997 | sim |

Bound de Hasse respeitado nos nove. A tabela discrimina/cega da §1.5 esta **exatamente certa**.

**3. A frente 2 inteira reproduz.** Reimplementei a comparacao:

```
primos testados (<=20011, boa reducao): 2260
A) exponenciacao modular (congelado) x tabela COM guarda: divergencias = 0
B) tabela COM guarda x tabela SEM guarda: divergencias = 1503
   inertes com a_p != 0 na versao SEM guarda: 1136/1136
   E(20011) com guarda = 2201.3134 | sem guarda = 2204.7840 | razao = 1.0016
```

Os cinco numeros da §2.3 (`1503`, `1136/1136`, `2201.3134`, `2204.7840`, `1.0016`) sao os meus.

**4. As afirmacoes documentais da frente 3, todas.** Contei no bundle congelado:

- os 8 numeros que a linha 110 atribui a `verify_r09_wall_resultado.md`: **0 ocorrencias cada**,
  nos 3 366 bytes do arquivo; escalas efetivamente publicadas la: **4**, de `2000` a `20000`;
- `MED-C108` e `razao-ate-1e6` no `REGISTRY`: **0 ocorrencias** em 31 434 bytes;
- `research/evidencias/externas/MED-C081-omega-exato-ate-1493.md` no `REGISTRY`: **2** ocorrencias
  (linhas 30 e 130). A convencao de citacao existe e nao foi aplicada a `C-108`;
- a linha 106 registra `C-018` como *"Sato-Tate CM d=-3 ... NÃO uniforme"*, confirmando a colisao
  de nome que a §3.4 aponta.

**5. Linguagem (papel §5).** Varri a entrega por *trivial, óbvio, claramente, consequência direta,
basta ver*: **zero ocorrencias**. A entrega tambem declara a propria anomalia antes de interpretar
(o bug em `p = 5`, §0.2), que e o comportamento que o papel pede.

**6. Hierarquia de evidencia (papel §4 e §7).** A entrega e retratacao parcial de duas celulas de
um documento `confirmado_no_escopo`. Pelo papel §7 isso exige **artefato regeneravel** para ser
classe `confirmada`: script, comando e saida. A entrega traz os tres no apendice, e eu regenerei a
partir deles. A retratacao das duas celulas e **confirmada**, nao pendente.

**E o ponto que muda de estado:** a entrega declarou `R2` porque *"não há terceiro árbitro no
bundle para arbitrar implementações"*. **Este parecer e o terceiro arbitro**, e ele fica do lado da
entrega em cada valor discriminante. Pela tabela do papel §5 (`2+ escalas, ou método alternativo`)
a evidencia agora atende a linha de `R3`. **Nao promovo e nao altero o campo** — graduar rigor nao
e deste papel. Registro a medicao e encaminho por `OP-130`.

## Oportunidades

- **`OP-126`, `OP-127`, `OP-128`, `OP-129` — criadas nesta rodada.** Sao as quatro propostas do
  executor que confirmei pelo papel §12 e que `propor.js` mandou encaminhar por
  `oportunidades.js criar`. Sem o encaminhamento a decisao ficava carimbada na outbox e o achado
  morria ali;
- **`OP-130` — criada nesta rodada:** o terceiro arbitro que faltava existe, e a entrega
  auto-declarou `R2` por falta dele. Quem gradua rigor decide;
- **`OP-108` reproduz.** Li `revisao-critica.js` e confirmo: `criar()` nao le `--ator` e nao grava
  campo `ator` nenhum. Este documento nasce sem autor rastreavel no proprio arquivo, e so o evento
  de transicao carrega `agente-2`. Ja registrada; nao duplico;
- **`OP-125` nao pousou aqui, e digo para a contagem dela nao ficar so com os casos em que
  dispara.** Ela aponta que `revisor-critico.md` §10 proibe revisar bundle que se montou enquanto
  `DESPERTAR` §1 permite critico igual a montador. Em `T-043` nao ha conflito: montou `agente-1`,
  executou `agente-3`, revisei eu. Tres funcoes, tres atores;
- **`OP-109` permanece a raiz nao resolvida.** Todo o trabalho das frentes 1 e 3 — o meu incluido —
  existe porque o programa de `MED-C108` nao esta no repositorio e a causa so pode ser inferida.
  Nao repito o registro.

## Menor conserto

O parecer **nao e bloqueante** e nao ha o que levantar. Os dois achados sao `menor` e se consertam
dentro do proprio `resultado.md`, sem remedir nada:

1. §1.2: *"As seis células"* para *"As quatro células que dependem do corte de `E`"*;
2. §1.5: trocar `E += a_p²/p; if (p > X) break;` por um checkpoint dentro do laco.

Nenhum dos dois altera numero, tabela, veredito ou classificacao.
