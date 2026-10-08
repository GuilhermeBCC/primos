---
id: REG-T-095
tipo_documento: evidencia.procedimento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-095
criado_em: 2026-08-21
---

# Como regenerar tudo em `RES-T-095`

Terceiro que rodar isto tem de obter os mesmos inteiros. Não há semente, não há
ponto flutuante em nenhum veredito, não há paralelismo que altere resultado — as
threads apenas dividem os primos, e cada primo é medido isoladamente.

## Ambiente da corrida registrada

| item | valor |
|---|---|
| SO | Windows 11 Home, 10.0.26200 |
| compilador | `g++ (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0` |
| node | `v26.7.0` |
| python (só para a conferência independente do §4) | `3.14.7` |
| threads de hardware | 12 |
| tempo de parede da contagem completa | **6,706 s** (`time ./contagem 409 409`) |

O programa em C++ usa `__int128` e `__builtin_popcountll`/`__builtin_ctzll` (GCC/Clang).
Sem eles, trocar por equivalentes; nada mais é específico do compilador.

## Ordem exata dos comandos

Rodar de dentro de `research/tarefas/T-095/outbox/`.

**1. Compilar e contar** (gera `dados-contagens.csv`):

```bash
g++ -O2 -std=c++17 -pthread -o contagem codigo-contagem.cpp
./contagem 409 409 > dados-contagens.csv
```

`./contagem <PMAX> [M0MAX]`. O segundo argumento é o teto para o método M0 (o direto,
mais caro); acima dele só M1 e M2 rodam. `./contagem 409 409` roda os três em tudo, que
é o que a entrega usou. Para uma passada rápida: `./contagem 200 200` (~0,1 s).

**2. Converter para JSON** (o passo 3 lê JSON; conversão trivial, inclusa aqui para não
depender de ferramenta externa):

```bash
python -c "import csv,json; R=list(csv.DictReader(open('dados-contagens.csv'))); json.dump({'gerado_por':'codigo-contagem.cpp','convencao_a':'p = a^2+b^2, a impar, b par, sinal de a fixado por a = 1 (mod 4)','faixa':'p = 1 mod 4, 5 <= p <= 409','linhas':[{'p':int(r['p']),'a':int(r['a']),'b':int(r['b']),'c3':int(r['c3_M0']),'c4':int(r['c4_M0']),'c5':int(r['c5_M0']),'c6':int(r['c6_M0'])} for r in R]}, open('dados-contagens.json','w'), indent=1)"
```

**3. Cross-check independente + `T_5`** (acrescenta `T5` e `u` ao JSON):

```bash
node codigo-contagem.js 113 409
```

`node codigo-contagem.js <PMAX_CROSSCHECK> <PMAX_T5>`. O primeiro argumento é o teto da
reimplementação independente em JS, que é `O(p^2)` na construção e serve de conferência,
não de fonte: 113 leva ~0,3 s, 409 levaria minutos e não acrescenta conferência nova.

**4. Ajuste exato e controles** (gera `dados-ansatz.json`):

```bash
node codigo-ajuste.js dados-contagens.json
```

**5. Gate de tautologia** (roda também a v2 congelada do bundle):

```bash
node codigo-gate-tautologia.js
```

Este passo resolve `../bundle/arquivos/research/evidencias/detector-tautologia-v2.js` por
caminho relativo, então tem de ser rodado de dentro da `outbox/`. Ele escreve um JSON
temporário no diretório temporário do SO (fora do repositório) para alimentar a v2 pela
linha de comando, e o remove em seguida.

## Conferência independente do portão de instrumento

Reproduz o §4 e o §5 de `resultado.md` em aritmética inteira exata, direto do CSV, sem
usar nenhum dos programas acima:

```bash
python -c "
import csv
R=list(csv.DictReader(open('dados-contagens.csv')))
b3=b4a=b4b=b4c=0
for r in R:
    p=int(r['p']); a=int(r['a']); b=int(r['b']); u=a*a-b*b
    assert a*a+b*b==p and a%2 and b%2==0 and (a%4+4)%4==1
    c3=int(r['c3_M0']); c4=int(r['c4_M0'])
    if c3*48!=p*(p-1)*(p-5): b3+=1
    if c4*1536!=p*(p-1)*((p-9)**2-4*b*b): b4a+=1
    if c4*384!=p*(p-1)*((p-5)*(p-9)+12*u): b4b+=1
    if c4*1536!=p*((p-1)*(p*p-20*p+81)+2*u*(p-1)): b4c+=1
print('primos',len(R))
print('c3 != p(p-1)(p-5)/48        :',b3)
print('c4 != preprint EPS1981      :',b4a)
print('c4 != FORMULA_C5_FROB:169   :',b4b)
print('c4 != c4_corrected.js       :',b4c)
"
```

Saída esperada, e a que a entrega registra:

```
primos 39
c3 != p(p-1)(p-5)/48        : 0
c4 != preprint EPS1981      : 0
c4 != FORMULA_C5_FROB:169   : 39
c4 != c4_corrected.js       : 0
```

## O que confirmar, se algo divergir

1. **Divergência em `c_3` contra `p(p−1)(p−5)/48`** é o ramo (a) do critério de morte: a
   implementação está errada e nada mais na entrega vale.
2. **`M0`, `M1` e `M2` têm de coincidir** nos quatro `k` e nos 39 primos (colunas
   `concord_*` do CSV). São três reduções diferentes da mesma quantidade; divergência entre
   elas é bug, não fenômeno.
3. **O JS de `codigo-contagem.js` não compartilha código com o `.cpp`**: a adjacência lá vem
   do critério de Euler (`chi(d) = d^((p−1)/2) mod p`), não de tabela de quadrados, e a
   contagem é por laços sobre listas de vizinhos, não por bitset. Se os dois concordam, um
   erro comum teria de estar nos dois.
4. **`|a_x| ≤ 2√p` (Hasse)** tem de valer para todo `x` e todo `p`; é o portão de instrumento
   de `T_5`, e sai impresso no bloco (B).
