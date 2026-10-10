---
id: RC-T-229
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-229
ator: critico-T229-s1
severidade: menor
estado: aberta
origem: T-229
criado_em: 2026-10-10T10:58:13-03:00
atualizado_em: 2026-10-10T10:58:13-03:00
---

# RC-T-229 — T-229 se sustenta: direcao n(p) inferior x Corolario 1.2 superior sobrevive a busca alternativa; anomalia Cornacchia reproduz e e defeito de codigo em duas causas

Ator `critico-T229-s1`, distinto do executor `cientifico-T229-s1`. Postura: refutar. Julga
`RES-T-229` (`research/tarefas/T-229/outbox/resultado.md`), bundle
`bundle:a5fe97ae-0ff1-429a-a890-956253c5eeee`. Hipótese de Guilherme Farias Lima via `OP-879`.

## Contrato e execução

**Prometido:** classificar cada afirmação do projeto sobre `n(p)` contra o Corolário 1.2 de
openai/math 003a (`n(p) ≤ C(log p)^A`), com trecho do manuscrito e do projeto; critério de morte:
falha se nenhuma afirmação sobre `n(p)` existir além de citação de Graham–Ringrose.

**Entregue:** 14 classificações (7 `complementada`, 7 `intocada`, 0 nas três classes fortes),
argumento de direção (§2), anomalia lateral em `m2_ec_fast.cpp` (§6), 3 propostas.

**Reprodução (cwd `research/tarefas/T-229`, Node v26.7.0, g++ 15.2.0 MinGW-W64 UCRT, saídas no
scratchpad do crítico e comparadas por `diff` com a outbox):**

| comando | resultado |
|---|---|
| `node outbox/codigo/verifica-trechos.js` | sai `0`; `diff` com `tabelas/verifica-trechos.txt`: idêntico |
| `node outbox/codigo/tabela.js` | idêntico; `complementada = 7`, `intocada = 7`, `total_classificacoes = 14` |
| `node outbox/codigo/a09-cubo-do-nao-residuo.js 1000000` | idêntico |
| `node outbox/codigo/a09-gera-cornacchia-verbatim.js <m2_ec_fast.cpp do bundle> <scratch>/a09.cpp` | `.cpp` idêntico ao da outbox; sha256 da fonte `4a367ad3ab25...` |
| `g++ -O2 -std=c++17 ... && a09.exe 1000000` | idêntico: `primos_na_faixa = 39231`, `cornacchia_false_total = 33553`, `..._com_g_cubo = 13042`, `..._com_g_nao_cubo = 20511` |

Cópias do bundle contra o vivo (`sha256sum`, 12 primeiros hex): REGISTRY `c11f467aa6b2`, MED-C081
`b04d06a4d1b8`, `ramsey-paley-clique/lab.md` `b3fc2f9a5a9a`, `m2_ec_fast.cpp` `4a367ad3ab25`,
`n-menor-nao-residuo.js` `1972cfc5c6b6` — iguais nos dois lados. Os trechos verbatim valem também
para o repositório de hoje.

## Achados

### A1 — `menor`: a "causa não diagnosticada" dos 20511 é defeito de código, e diagnosticável

`RES-T-229` §6 e a proposta 1 deixam 20511 falhas de `cornacchia` como "causa não diagnosticada na
redução euclidiana". Diagnóstico do crítico: `diag.cpp` = linhas 1-79 da cópia congelada de
`m2_ec_fast.cpp` (inclui `cornacchia` e `eisenstein_bf` sem edição) + o `main` abaixo, compilado com
`g++ -O2 -std=c++17` e rodado com `1000000`. Saída:

```
total=39231 fail=33553 failCube=13042 failNonCube=20511
okCube=0 okNonCube=5678
failNonCube: p=b^2+3y^2 com b da reducao do codigo=20511 ; so com reducao padrao ate sqrt(p)=0 ; outro=0
falhas onde Cornacchia padrao (sqrt(-3) correta, reduz ate sqrt p, testa p-b^2=3y^2) tambem falha=0
eisenstein_bf correto=39231 incorreto_ou_false=0
```

Leitura: (i) em **todos** os 20511 casos, o `b` a que a redução do próprio código chega já satisfaz
`p = b² + 3y²`; a solução de `4p = u² + 3v²` é `u = 2b, v = 2y`, e o laço de candidatos (l.41-63)
testa `u ∈ {b, p−b, 2p−b}` e o resto anterior `a`, **nunca `2b`**. (ii) Os 13042 vêm de l.21-23
usarem não-resíduo quadrático como se fosse cúbico (`okCube=0`: com `g` cubo nunca acerta).
(iii) A entrada está **no domínio** da função (`p ≡ 1 mod 3`, o mesmo filtro que `compute_ap_fast`
aplica), então não é artefato de medição. (iv) O fallback `eisenstein_bf` acerta nos 39231 — a
§6 dizia "não foi medido se `eisenstein_bf` acerta"; agora está medido nesta faixa: o defeito é de
**custo**, não de valor.

Não altera nenhuma classificação (A-09a/A-09b dependem só das l.21-22 e l.110). **Menor conserto:**
nenhum na entrega; o diagnóstico foi levado ao corpo de `OP-893` (proposta 1 encaminhada).

`main` de `diag.cpp` (transcrito integralmente; após as l.1-79 de `m2_ec_fast.cpp`):

```cpp
#include <cstdlib>
static bool isq(i64 x,i64&r){if(x<0)return false;r=(i64)llround(sqrt((double)x));while(r*r>x)r--;while((r+1)*(r+1)<=x)r++;return r*r==x;}
int main(int argc,char**argv){
  i64 PMAX=argc>1?atoll(argv[1]):1000000;
  std::vector<char> c(PMAX+1,0);c[0]=c[1]=1;
  for(i64 i=2;i*i<=PMAX;i++)if(!c[i])for(i64 j=i*i;j<=PMAX;j+=i)c[j]=1;
  i64 tot=0,fail=0,failCube=0,failNC=0,ncB3=0,ncA3=0,ncOther=0,bfOk=0,bfBad=0,okNC=0,okCube=0,fixFail=0;
  for(i64 p=7;p<=PMAX;p++){ if(c[p]||p%3!=1)continue; tot++;
    i64 g=2;while(powmod(g,(p-1)/2,p)!=p-1)g++;
    bool cube=powmod(g,(p-1)/3,p)==1;
    int s,t; bool ok=cornacchia(p,s,t);
    int s2,t2; bool bf=eisenstein_bf(p,s2,t2); if(bf&&(i64)s2*s2+(i64)s2*t2+(i64)t2*t2==p)bfOk++; else bfBad++;
    if(ok){ if(cube)okCube++; else okNC++; continue;}
    fail++; if(cube){failCube++; }
    i64 w,r;
    if(!cube){ failNC++; w=powmod(g,(p-1)/3,p);}
    else { i64 h=2; while(powmod(h,(p-1)/3,p)==1)h++; w=powmod(h,(p-1)/3,p);}
    r=(2*w+1)%p; if(mulmod(r,r,p)!=p-3) r=p-r;
    i64 a=p,b=r; i64 lim=(i64)(sqrt((double)p)*1.16)+1; while(b>lim){i64 tt=a%b;a=b;b=tt;}
    i64 y; bool viaB = ((p-b*b)%3==0)&&isq((p-b*b)/3,y);
    i64 A=p,B=r; i64 sq=(i64)sqrtl((long double)p); while(B>sq){i64 tt=A%B;A=B;B=tt;}
    i64 y2; bool std3=((p-B*B)%3==0)&&isq((p-B*B)/3,y2);
    if(!cube){ if(viaB)ncB3++; else if(std3) ncA3++; else ncOther++; }
    if(!std3) fixFail++;
  }
  printf("total=%lld fail=%lld failCube=%lld failNonCube=%lld\n",tot,fail,failCube,failNC);
  printf("okCube=%lld okNonCube=%lld\n",okCube,okNC);
  printf("failNonCube: p=b^2+3y^2 com b da reducao do codigo=%lld ; so com reducao padrao ate sqrt(p)=%lld ; outro=%lld\n",ncB3,ncA3,ncOther);
  printf("falhas onde Cornacchia padrao (sqrt(-3) correta, reduz ate sqrt p, testa p-b^2=3y^2) tambem falha=%lld\n",fixFail);
  printf("eisenstein_bf correto=%lld incorreto_ou_false=%lld\n",bfOk,bfBad);
}
```

### A2 — `menor`: a §2.3 / §9 apresenta como razão nova o que, sob GRH, já era clássico

§2.3 diz que "sobrevive intacta" (`Q16`) "passa a ter, para essa rota, uma razão provada
(condicional a 003a)". A explicação rival mais barata: a mesma conclusão — a rota `ω ≥ n(p)` não
refuta `ω = O(polylog p)` — já valia **sob GRH** pela cota de Ankeny, `n(p) = O(log² p)`
[não lido — conhecimento geral do revisor; nem Ankeny nem Bach estão no bundle]. O que 003a acrescenta,
se correto, é tornar isso **incondicional**. A entrega registra zero hits para `Ankeny` sem controle
(§3, "Afirmações não encontradas") e não tira essa consequência. A classificação `complementada`
sobrevive (o projeto nunca escreveu nem a versão sob GRH: busca abaixo, padrões `bach` e `grh_nr`,
zero hits), mas o delta deve ser lido como "incondicional", não como "razão nova".
**Menor conserto:** nenhum na entrega (já fechada); a ressalva foi escrita no corpo de `OP-895`, que
é onde a anotação em F-03/C-081 seria feita.

### A3 — `menor`: dois sítios com a mesma afirmação ficaram fora da tabela

`research/evidencias/brain/C-076/evidencia.md:72` ("Graham–Ringrose 1990: `n(p) = Ω(log p · log log
log p)` …") e `research/evidencias/brain/C-081/evidencia.md` foram excluídos por "dual-write evitado"
(`prova-contexto.md`, Exclusões). Ambos repetem cota **inferior** — mesma classe de A-02/A-06. Não
muda contagem de classes fortes; a exclusão está declarada e motivada. **Menor conserto:** nenhum.

## Explicação rival

Para o resultado principal ("nada superado/contradito/perde-precedência"), a rival mais barata
seria **buraco de busca**: o portão tirou `n(p)` e `Vinogradov` da consulta 2 por ruído (`OP-880`),
e uma afirmação de cota superior de `n(p)`, ou de "polylog de `n(p)` é aberto/nosso", poderia ter
passado. Testada e **excluída**:

`busca-np.js` (escrito pelo crítico, scratchpad; regex JavaScript, **sem** normalização de
parênteses, literal `n\(p\)` sensível a caixa), motor Node v26.7.0, mesmas 8 raízes do portão
(`fontes-legadas/brain`, `fontes-legadas/labs`, `research/{evidencias,labs,linhagens,oportunidades,revisoes}`,
`artigos`), **4444 arquivos UTF-8 lidos, 82 ignorados** (não-UTF-8, mesmo número do portão).

| padrão | hits | leitura |
|---|--:|---|
| `n(p)` literal | 222 linhas em 67 arquivos | todos listados e lidos por linha: usos de `n(p)` como menor não-resíduo são todos cota **inferior** (`ω ≥ n(p)`, GR `Ω(...)`), coluna numérica, ou `OP-879` em si; os demais são `ln(p)`, `n(p)` de MER (outra quantidade) |
| `n(p)` seguido de `≤ < \le \ll ≪ = O \lesssim \sim` | 7 | todos `n(p) = Omega(...)` (GR) ou `OP-879` — nenhuma cota superior do projeto |
| `n(p)` perto de `polylog`, `(log p)^`, `log²`, `p^{1/…}`, `√` | 12 | `pi−li` de MER (falso positivo) e `OP-879` |
| `menor não-resíduo` | 13 | MED-C081, lab, OP-105/106/206, RC-T-052, RC-T-225, OP-879: só cota inferior / produtor |
| `least/smallest … non-residue` | 3 | texto de terceiros (Kiritchenko et al.) e a referência [GR90] do rascunho |
| `Vinogradov` + conjectura/não-resíduo | 4 | todos Bombieri–Vinogradov |
| `Bach` | 0 | — |
| GRH perto de não-resíduo/`n(p)` | 0 | — |

**Controles positivos** (mesma varredura, mesmo caminho): `n(p)` reencontrado em
`research/evidencias/n-menor-nao-residuo.js` = `true`; `menor não-resíduo` reencontrado em
`MED-C081` = `true`. Para os padrões de cota superior não há ocorrência conhecida no corpus;
controle **sintético**: as frases `n(p) ≤ C(log p)^A` e `n(p) = O(p^{1/4})` casam
`np_literal+np_cota_sup+np_assint`, `least quadratic nonresidue` casa `least_nr`, `Vinogradov
conjecture on non-residue` casa `vinog_conj`. Isso prova que os regex casariam a forma procurada e
que o instrumento lia; não prova ausência fora das 8 raízes.

**Direção (pergunta 2 do despacho).** "A rota `ω ≥ n(p)` nunca pode refutar o alvo polylog" está
correta como dedução condicional: refutar `ω = O(polylog p)` exige `ω` acima de toda potência de
`log p` em infinitos `p`; a rota só entrega `ω ≥ n(p) ≤ C(log p)^A`. A afirmação vale para o
segmento inicial `{0,…,n(p)−1}` e não para outras construções de clique, e a entrega a restringe
assim ("rota do segmento inicial"). §2.1 assume `A ≥ 2`; como (K) é existencial em `A` e 003a dá
`A = 32` (`Q06`), não há lacuna (e GR exclui `A ≤ 1`, o que é compatível).

## O que não caiu

- Direção: nenhuma afirmação do projeto usa `n(p)` como cota superior nem trata cota polilog de
  `n(p)` como aberta ou original (busca alternativa acima, com controles). As 7+7 classificações
  sobrevivem; nenhuma deveria estar em `superada`/`contradita`/`perde-precedencia`.
- Critério de morte: não disparou; as quatro afirmações próprias listadas (§5) existem e foram
  reencontradas (`menor_nr`/`np_literal` nos mesmos arquivos).
- Trechos verbatim: `verifica-trechos.js` reproduz (`0` falhas), e as cópias do bundle batem com o
  vivo por sha256.
- `tabela.js`: reproduz 7/7/14.
- Anomalia: reproduz exatamente (39231 / 33553 / 13042 / 20511) por dois caminhos (C++ verbatim e
  porte JS da entrega), e o crítico a explica inteira (A1).
- Linguagem: a entrega declara profundidade de leitura em cada afirmação externa (`[LIDO — 003a
  excerto, §1 …]`), separa "zero hits para esta consulta" de "ausência", e marca toda classificação
  como condicional à correção de 003a. Pergunta 9: nenhuma afirmação de ausência sem corpo.
- Pergunta 10: as exclusões de `prova-contexto.md` foram lidas; nenhuma mediria a mesma coisa por
  outro caminho de modo a mudar a conclusão (a busca alternativa varreu as raízes onde estão).

## Oportunidades

Propostas do executor confirmadas (`propor.js confirmar --aceitar 1,2,3`) e encaminhadas:
`OP-893` (Cornacchia: dois defeitos de código, com o diagnóstico de A1; complementa `OP-329`),
`OP-894` (preprint 09 l.146/l.857; `grep -n -i -E "Graham|Ringrose|falso|false|retract"` no `.tex`
não acha aviso), `OP-895` (anotação condicional em F-03/C-081, com a ressalva de A2).
