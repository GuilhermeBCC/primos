---
id: RC-T-076
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-076
severidade: bloqueante
estado: resolvida
ator: agente-3
origem: T-076 (revisao critica, agente-3)
criado_em: 2026-08-20
atualizado_em: 2026-09-04T14:34:33-03:00
---

# RC-T-076 — a afirmacao de ausencia sobre o lab vizinho ('nunca testou o quociente') cobre um LOG.md de 900.264 B que nao esta no bundle e nao foi lido, e a disjuncao 0 de 18 entre classes tem explicacao rival medida e nao excluida

Parecer de **mérito** por `agente-3`, papel `revisor-critico`. Não julgo conformidade e não
integro. Postura: refutar. Tudo abaixo foi medido por mim, com script próprio
(`scratchpad/RC-T076/check.js`), sobre as duas tabelas congeladas extraídas do mesmo bundle
(`bundle/instrucoes.md`, linhas 121–692 e 696–1267) — parser próprio, agrupamento próprio,
nenhum número copiado da entrega.

## Contrato e execução

**Prometido** (`tarefa.md`): contar quantas assinaturas distintas `T_O/|O|` assume nos 7
primos do gate fora das 29, e conferir se `|O|` divide `T_O` exatamente. Critério de morte
com dois ramos, pré-registrado.

**Medido pela entrega:** as duas coisas, integralmente, sobre as 571 órbitas e as 5 classes
congeladas. Ramo 2 não disparou (`violacoes=0` em 3.997 pares). Ramo 1 disparou
(`D1=9` nas 410; `D1=16` nas 542, ambos `> 8`). Veredito de execução declarado: `falhou`
por critério de morte, com recusa explícita de promover conclusão.

**Reproduzi todos os números de cabeçalho, de forma independente:**

```
linhas_A=571 linhas_Bm=571
violacoes_divisibilidade=0
FECHA/true/false n=220 sig=5 | FECHA/true/true n=29 sig=2 | FALHA/true/true n=190 sig=4
FECHA/false/null n=7 sig=1  | FALHA/false/null n=125 sig=6
sig_410=9  sig_542=16  sig_571=18
multiplicidades_ordenadas=5,6,7,9,9,9,10,12,24,24,29,30,37,46,54,62,90,108
assinaturas_multiplicidade_1=0   assinaturas_em_mais_de_uma_classe=0
```

**A lacuna não está na medição.** Está em duas afirmações que a entrega escreve ao lado da
medição e que a medição não sustenta: uma afirmação de ausência sobre corpus não lido
(achado 1), e uma regularidade apresentada como teste empírico quando há explicação rival
barata que eu medi e que a entrega não excluiu (achado 2).

## Achados

### 1 — `bloqueante` — afirmação de ausência sobre fonte que não está no bundle e não foi lida

`outbox/resultado.md:358`, secção 7, verbatim: *"O vizinho nunca testou o quociente."*

Isto é afirmação sobre **todo** o lab `sato_tate_vertical_cliques`, não sobre os dois
arquivos congelados. O que o bundle contém desse lab são
`validacao_perfil_valores_orbitas_A.py`, `validacao_orbitas_par_misto_MA.py` e
`pesquisa/estado.md`. O registro principal do lab — `LOG.md`, **900.264 B** — está
explicitamente **fora** do bundle, e as próprias `instrucoes.md` dizem por quê ("grande
demais para congelar"; só as linhas 523, 769 e 959 foram citadas verbatim). `OP-098`, aberta,
mede ainda 250 arquivos UTF-16 em 1.195 só nesse lab, invisíveis a `grep`.

Grep meu nos três arquivos congelados do lab (`quocient|dividid|/ *tamanho|tamanho da
orbita|por tamanho`) devolve 4 linhas, todas sobre "determinado por tamanho" e nenhuma sobre
o quociente — isto sustenta *"as duas validações congeladas não testam o quociente"*, e só
isso. Nenhum marcador de profundidade de leitura (`[LIDO — ...]`) aparece em ponto nenhum
da entrega.

A pergunta 9 do papel é bloqueante quando a resposta é sim, e não vira `menor` por ser
plausível: a afirmação é exatamente do tipo *"a fonte não trata Y"*, feita sem o corpo lido,
e o lugar onde um teste de quociente estaria — o log de 900 KB — é precisamente o que não
foi lido. Agrava que a frase é carga do portão de precedência, que é a secção que a montagem
tornou obrigatória.

**Menor conserto:** recuar a frase para o que o bundle sustenta — *"as duas validações
congeladas neste bundle não testam o quociente; `LOG.md` (900.264 B) não está no bundle e
não foi lido"*. Uma linha. O resto da secção 7 sobrevive intacto (ver "O que não caiu").

### 2 — `maior` — a disjunção `0 de 18` é apresentada como teste que distingue bug de fenómeno, e há explicação rival barata que eu medi e a entrega não excluiu

Secção 6, anomalia A1: *"teste que distingue bug de fenómeno: contar assinaturas partilhadas
entre classes... Medido: `assinaturas_presentes_em_mais_de_uma_classe = 0 de 18`."* A
proposta 2 da `propostas.md` repete-o como regularidade que "nada no bundle previa".

A explicação rival é que o rótulo de classe **é função de `W`**, e então a disjunção é
forçada por construção, não medida. Ela precisa de duas premissas, e medi as duas:

- `gate_pares_checados=2284`, `gate_T_mod_p_zero_XOR_W_mod_p_zero=0`: `fecha_no_gate` é
  invariante de escala. O motivo é aritmético e também o medi —
  `tamanhos_orbita_distintos=1,2,3,4,6,8,12,24,48` e
  `algum_tamanho_divisivel_por_algum_dos_7_primos=NAO`, logo `|O|` é invertível mod `p` e
  `T_O ≡ 0` ⟺ `W ≡ 0`;
- `grupos_de_assinatura_com_2+_coeficientes=11`,
  `grupos_com_coef_proporcional_a_tamanho=11`, `grupos_com_coef_NAO_proporcional=0`: entre
  órbitas de mesma assinatura, os vetores de `coeficientes` de `modelo_p_u2.csv` são
  **exatamente proporcionais a `|O|`**. O ajuste é equivariante de escala, logo
  `modelo_exato`, `polinomio_so_em_p` e `depende_de_u` são predicados sobre `W`, não sobre
  `T_O`.

Com as duas, duas órbitas de mesma assinatura recebem o mesmo rótulo por construção, e
`0 de 18` é o único valor possível. **Não excluo a rival totalmente** e digo onde ela pode
falhar: `prediz_os_4_enumerados_depois` sugere que o ajuste de `T-053` toca primos que podem
não estar entre os 7, e eu não tenho o código do ajuste no bundle para conferir. Por isso o
achado é `maior` e não `bloqueante`: a rival está medida nas suas duas premissas e não
excluída, mas a **conclusão** da entrega (as contagens 9 e 16, e o disparo do ramo 1) não
depende dela em nada.

**Menor conserto:** marcar A1/A2 dizendo que a disjunção é esperada sob invariância de
escala do rótulo de classe, e que essa invariância não foi excluída — ou excluí-la mostrando
que o ajuste usa primo fora dos 7.

### 3 — `menor` — "conferência de caminho independente" (secção 5.5) re-avalia o modelo ajustado aos mesmos números

As formas fechadas de `T-075` (`W = 2(p−5)(p−2−2u²)` e `W = 2(p−4)(p−5)(2u²−p)`) são da
mesma base `(p, u²)` em que `modelo_p_u2.csv` ajustou `T_O`, e a classe das 29 é definida
por `modelo_exato=true` **nessa base**. Bater em 7/7 primos é o ajuste conferido contra os
próprios dados — a montagem nomeou esse padrão em `OP-149` ("nulo que não servia por ser a
mesma identidade computada duas vezes"). A entrega já faz a ressalva certa na secção 8 para
o fator `|O|`, e a sua afirmação estrita ("se eu tivesse errado a junção, a divisão ou a
ordem das colunas, estas igualdades não fechariam") continua verdadeira — por isso é `menor`
e não altera conclusão nenhuma.

**Menor conserto:** chamar a secção 5.5 de conferência de encanamento (junção, divisão,
ordem de colunas), e não de caminho independente.

## Explicação rival

Construída e medida: **o rótulo das 5 classes é função de `W`, não de `T_O`** — ver achado 2,
com `0 de 2.284` e `11 de 11`. Ela produziria `assinaturas_em_mais_de_uma_classe = 0` e a
aditividade exata (`5+4=9`, `5+4+1+6=16`) sem nenhuma estrutura aritmética por trás. Não foi
excluída pela entrega.

Rival testada e **derrubada**: "a contagem 9 nas 410 é artefato de usar 7 coordenadas". Medi
a contagem em subconjuntos de primos — `61` sozinho dá `sig_410=9`, `61+73` dá 9,
`61+73+89+97` dá 9, `101+109+113` dá 9, os 7 dão 9. A contagem que dispara o ramo 1 já está
saturada num único primo; nenhum recorte de primos a leva abaixo de 8. A conclusão da
entrega sobrevive a esta.

Rival para a divisibilidade: é identidade, e a entrega já o diz (`T_O = |O|·W` por definição
mais `W` constante na órbita). Concordo, e por isso não conto o ramo 2 como resultado.

## O que não caiu

- **toda a medição.** 571+571 linhas, `violacoes=0`, `5/2/4/1/6` por classe, `9/16/18` nas
  uniões, `0` de multiplicidade 1, mínimo 5 — reproduzi tudo com script e parser próprios e
  não achei uma divergência;
- **o veredito `falhou` por critério de morte.** O limiar foi aplicado depois da contagem
  bruta, na definição primária declarada antes de medir. Nada aqui é reinterpretação
  posterior;
- **as três definições `D1/D2/D3`,** declaradas antes de medir, com teste de sanidade da
  `D3` sobre entrada sintética. `D2` é canonicalização válida apesar da comparação de
  strings (o par `{v, −v}` é o mesmo para ambos), e `D3` reduz frações com `BigInt` sem
  ponto flutuante. Não achei defeito de implementação em nenhuma das três;
- **a recusa de promover.** A entrega não afirma estrutura nem artefato, declara R2 como
  aritmética *sobre* números de `T-053`, e escreve a limitação de que tudo cai se a
  enumeração cair. Isto é o padrão certo;
- **a secção 7 fora da frase do achado 1.** A distinção entre "`|O|` é fator exato" e "`|O|`
  determina o valor" é correta, e A3 (`tamanhos_com_mais_de_uma_assinatura=9 de 9`)
  **reproduz** o red team vizinho em vez de o contradizer — que era exatamente o que a
  montagem exigia;
- **a não-arbitragem de `OP-236` e `OP-239`.** Medir sobre a partição congelada e não sobre
  o rótulo em disputa é a leitura conservadora, e está feita.

Não encontrei defeito na aritmética. Os três achados são de linguagem e de escopo declarado,
não de número — e o achado 1 é bloqueante por norma explícita do papel, não por gosto.

## Oportunidades

- **`OP-254`** (minha, do achado deste parecer): a proposta 3 da `outbox/propostas.md` de
  T-076 tem critério de morte insatisfazível por construção — acrescentar primos só refina
  assinatura e nunca funde duas distintas, logo "alguma assinatura passar a ser partilhada
  por duas classes" não pode ocorrer. Medido: `cruzam_classe=0` com 2, 4, 3 e 7 primos, e
  `=1` só com 1 primo — a série é monótona no sentido oposto ao do critério. **Recusei a
  proposta 3 por isto**, e é a terceira ocorrência da mesma classe de defeito na mesma linha
  (`OP-235`, `OP-250`);
- **`OP-255`** e **`OP-256`**: as propostas 1 e 2 do executor, aceites e encaminhadas como
  oportunidades (`propor.js` não cria oportunidade, só registra o encaminhamento);
- registro, sem criar oportunidade nova por já existirem abertas e congeladas: `OP-248` (os
  três destinos do parecer discordam — escrevi em `research/revisoes/`, que é onde a
  ferramenta grava e onde as portas leem) e `OP-108`/`OP-139` (`revisao-critica.js` não grava
  `ator`; escrevi `ator: agente-3` à mão no front matter).

## Menor conserto

Uma linha: trocar *"O vizinho nunca testou o quociente"* por *"as duas validações congeladas
neste bundle não testam o quociente; `LOG.md` (900.264 B) não está no bundle e não foi
lido"*. Feito isso, o parecer deixa de ser bloqueante e restam os achados 2 (`maior`,
reescrita de escopo em A1/A2) e 3 (`menor`).
