---
id: bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018
---

# Instrucoes

ORIGEM: `OP-591` (aceita pelo planejador em 2026-09-04), dirigida a `agente-2` por ordem
direta do dono em 2026-09-04. O objeto e o achado do `LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA`.

PORTAO DE PRECEDENCIA — RESULTADO, E ELE MUDA O ENQUADRAMENTO DA TAREFA. A busca executada
na montagem (`portao-precedencia.js buscar`, 12 termos, 5 raizes, 2 controles positivos, 95
hits) achou **claim CONFIRMADO** cobrindo o caso `k=2`:

  C-090 — "Ressoancias de Riemann na FFT do residuo de crivo squarefree normalizado
  x^{-1/4}", status CONFIRMED, F-08, 30/mai, `fontes-legadas/brain/REGISTRY.md` linha 206,
  com a nota do proprio legado: "Tipo: verificacao numerica (freq. gamma/2 preditas a priori
  pela estrutura zeta(s)/zeta(2s) = formula de Weil), nao teorema novo".

Logo, pelo §0.2 do papel: **esta tarefa e validacao numerica de `C-090`, estendida a k != 2 —
nao e descoberta**. A secao "Busca de duplicata" de `OP-591` afirma o contrario ("nenhum
`C-ID` cobre os picos em `gamma/2` do crivo squarefree"); a afirmacao esta ERRADA e a entrega
tem de dizer isso com a linha do REGISTRY citada. O que `C-090` NAO cobre e a dependencia em
`k` (k=3, k=4), que continua sendo o unico eixo possivelmente novo desta medicao — e nem esse
pode ser promovido aqui.

O QUE FAZER — reproduzir e TENTAR QUEBRAR. Nao confirme por leitura; rode.

1. RODE OS DOIS GERADORES CONGELADOS, sem editar, a partir de `bundle/arquivos/`:
   - `research/labs/unificacao-fine-structure-alpha/codigo/espectro-squarefree-gamma-meio.py`
   - `research/labs/unificacao-fine-structure-alpha/codigo/espectro-k-livre-gamma-sobre-k.py`
   Publique a saida bruta em `outbox/tabelas/`. Requisito de memoria em `N = 10^9`: ~9 GB de
   pico (bool de 1 GB + cumsum int64 de 8 GB). Se nao couber, DECLARE e reduza `N`, nao
   trunque em silencio — mas o criterio de morte 1 e 2 e enunciado em `N = 10^9` e so vale
   ali.

2. CONFIRA OS PINOS. `OP-591` publica `sha256` (16 primeiros digitos) `dd93150e60c09ac0`
   (squarefree) e `aa90d070883d600a` (k-livre). Recalcule sobre os bytes congelados no bundle
   e diga se conferem. Se nao conferirem, publique o digest verdadeiro e as formas de bytes
   testadas — pino que nao reproduz nao autentica nada.

3. ATAQUE 1 — ROBUSTEZ AOS PARAMETROS LIVRES. Os numeros dependem de escolhas que ninguem
   variou: janela (Hann), `X_MIN = 10^3`, `M = 2^20`, `PAD = 2^26`, faixa de busca de picos,
   e a lista de 20 (resp. 15) zeros. Varie **um de cada vez** e refaca o placar de `k`.
   O placar sobrevive? Diga em quantas das variantes.

4. ATAQUE 2 — A ATRIBUICAO APERTADA EM `k=3`. O pico medido em 7,0066 fica a 0,13 largura de
   `gamma_1/2 = 7,0674` e a 0,00 de `gamma_2/3 = 7,0073`. Os DOIS alvos estao dentro da
   tolerancia de 0,15 largura um do outro: a atribuicao e por desempate, nao por separacao.
   Meça quantos dos alvos `gamma_n/j` colidem entre si dentro da tolerancia e diga quantos
   dos "acertos" do placar sao decididos por desempate em vez de por exclusividade.

5. ATAQUE 3 — E O QUE MAIS PROVAVELMENTE DERRUBA O PLACAR. A regra de casamento aceita
   qualquer `gamma_n/j`, `j` em {2,3,4}, dentro de 0,15 largura de lobulo. Com 20 zeros e tres
   divisores sao ~52 alvos numa faixa de largura 26. **Meça a taxa de acerto ao acaso**:
   sorteie conjuntos de 8 frequencias na mesma faixa (>= 10^5 sorteios) e publique a
   distribuicao nula do placar por divisor — media, p95, p99 — e o p-valor de cada numero
   observado (8/8 em `/2` no `k=2`; 6/8 em `/3` e 0/8 em `/2` no `k=3`). Reporte separado
   para "0 acertos em `/2` no k=3", que e ausencia e pode ser trivialmente provavel.
   Este e o teste que decide se o placar significa alguma coisa.

6. ATAQUE 4 — A DERIVACAO DE PERRON. Confira o ARGUMENTO, nao so os numeros. A tese e:
   sum_{n k-livre} n^{-s} = zeta(s)/zeta(ks) para Re(s) > 1; por Perron,
   Q_k(x) = x/zeta(k) + termos dos polos de zeta(s)/(zeta(ks) s) a esquerda de Re(s)=1;
   os zeros nao-triviais de zeta(ks) em ks = 1/2 + i*gamma dao s = 1/(2k) + i*gamma/k, com
   residuo de ordem x^{1/(2k)} e frequencia gamma/k em u = log x. Escreva a derivacao,
   nomeie as hipoteses que ela usa (simplicidade dos zeros, convergencia do deslocamento de
   contorno, ausencia de zero de zeta(ks) sobre o caminho) e diga se a localizacao dos polos
   se sustenta. O criterio de morte 3 mora aqui.

7. ESCOLHA MAIS ATAQUES ALEM DESSES CINCO. O criterio de aceitacao cobra iniciativa
   adversarial, nao a lista.

8. §4 DO PAPEL (controles) e §5 (benchmark): a maquina NAO esta quiescente — ha outras
   agendas rodando nos mesmos 12 nucleos logicos. Se publicar tempo de parede, declare o
   estado da maquina no instante da medicao e nao use tempo de outra sessao como
   denominador.

CRITERIO DE MORTE (pre-registrado, de `OP-591`; NAO reescrever depois de ver o resultado):
1. Em `N = 10^9`, o placar de `k=3` deixar de separar — `gamma/2` casar com 1 ou mais dos 8
   maiores picos em `k=3`, ou `gamma/3` casar com menos de 4. (Medido pela OP: 0 e 6.)
2. Em `k=2`, menos de 7 dos 8 maiores picos casarem com `gamma_n/2` dentro de 0,15 largura de
   lobulo. (Medido pela OP: 8.)
3. A derivacao de Perron para `zeta(s)/zeta(ks)` nao localizar os polos oscilatorios em
   `s = 1/(2k) + i*gamma/k`.
4. Aparecer fonte publicada que ja enuncie exatamente a dependencia em `k` medida aqui **e**
   o lab for encerrado como se fosse achado deste projeto.

O QUE NAO FAZER: nao promover claim (a barra e `AGENTS.md` §2.5 e quem a atravessa e o
`revisor-integrador`); nao decidir o desfecho do lab; nao editar `lab.md`, `OP-591`,
`OP-087`, `C-090` nem `propriedade.md`; nao escrever em `fontes-legadas/`; nao escrever fora
da `outbox/`; nao rodar `git commit/add/stash/checkout`.

CRITERIO DE ACEITACAO — a entrega tem de MEDIR, nao concordar:
(a) traz a saida bruta dos dois geradores congelados, com o digest deles recalculado;
(b) traz a distribuicao nula do placar (item 5) com o numero de sorteios e o p-valor de cada
    numero observado — este e o item que pode derrubar a tese e nao pode faltar;
(c) traz a varredura de parametros (item 3) dizendo em quantas variantes o placar sobrevive;
(d) traz a derivacao de Perron escrita, com as hipoteses nomeadas;
(e) declara explicitamente o que NAO mediu (literatura publicada externa NAO e acessivel:
    a etapa 1 nao usa rede — declare isso como limite, nao o contorne);
(f) declara o achado de precedencia `C-090` e o erro da "Busca de duplicata" de `OP-591`;
(g) declara o estado de execucao (`passou`/`falhou`/`inconclusivo`/`erro`), o rigor alcancado,
    e se o criterio de morte foi atingido — item por item, 1 a 4.


### ANEXO A — codigo-fonte dos dois geradores, transcrito verbatim

POR QUE ESTA TRANSCRITO EM VEZ DE CONGELADO EM `arquivos/`. `montar-contexto.js` recusou os
dois `.py`: `resolveSources` so aceita caminho sob `research/` quando `parseMarkdownFile`
devolve `metadata.id` igual a entidade pedida, e `metadata.js` reconhece bloco de cabecalho
de codigo apenas na forma `// research-meta` (`RX_RESEARCH_META`, linha 149). Python comenta
com `#`, entao o cabecalho `# research-meta` que os dois arquivos carregam nao e lido,
`metadata.id` volta `null` e a linha cai em `Referencias nao resolvidas` com o motivo
"entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/".
E o mesmo defeito de `OP-141` (front matter `---` nao lido em `.js`) e `OP-197` (prosa
comentada depois do cabecalho em `.c`), com um terceiro caractere de comentario. O conflito
fica DECLARADO no manifesto e nao foi omitido para tornar a tarefa executavel; o que a
transcricao faz e tornar o bundle autossuficiente sem passar por cima da recusa da ferramenta.

O QUE A ETAPA 1 TEM DE FAZER COM ISTO, e e obrigatorio:

1. reescrever cada bloco abaixo, byte a byte, em `outbox/codigo/<nome>.py` (LF, UTF-8, sem
   BOM, com quebra de linha final);
2. calcular `sha256` do arquivo reescrito e conferir contra o pino publicado abaixo, que foi
   calculado na montagem ANTES de qualquer medicao;
3. rodar a copia da outbox, nao o arquivo do lab. Se o digest nao bater, a transcricao esta
   corrompida e nenhum numero produzido por ela vale — pare e declare.

Os pinos sao `sha256` dos bytes do arquivo como esta no disco (LF; `git hash-object` confirma
que ha uma unica versao commitada de cada um, em `adaa9b6109053ad7338e15e28af2edcd8ba9439d`).

### A.1 — `espectro-squarefree-gamma-meio.py`

- caminho de origem: `research/labs/unificacao-fine-structure-alpha/codigo/espectro-squarefree-gamma-meio.py`
- `sha256` (bytes do disco, LF): `fc92f775afdff1afcd43e134570fddef337bc027d0c8c0757f29374243f3e479`
- bytes: 4958

```python
# -*- coding: utf-8 -*-
# research-meta
# id: research.labs.unificacao-fine-structure-alpha.espectro-squarefree-gamma-meio
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-09-04
# atualizado_em: 2026-09-04
"""
Versao 2. A v1 tinha dois defeitos meus, e os dois importam:

1. RESOLUCAO. U = log(N/x_min) = 9.21 dava passo de frequencia 0.68, e os "picos" que achei
   caiam todos em multiplos exatos do passo — eu estava lendo indice de bin, nao posicao de
   pico. Corrigido com zero-padding de 64x, que interpola a DTFT exatamente (nao inventa
   resolucao, mas localiza o maximo do lobulo com precisao muito melhor que a largura dele).

2. CONTROLE ERRADO. Embaralhar mu^2 preserva a densidade mas transforma Q num passeio
   aleatorio, cujo erro vai como sqrt(x) — MUITO maior que x^{1/4}. Dividir por x^{1/4}
   entao explode, e o "controle" deu SNR MAIOR que o real. Isso nao refuta nada, so mede que
   passeio aleatorio e grande. Substituido por dois controles que discriminam de verdade:
     (a) o espectro em gamma_n/2 contra o espectro em frequencias de controle sorteadas na
         mesma faixa — testa se a posicao dos picos e especial;
     (b) o espectro em gamma_n (NAO dividido por 2) — se a tese zeta(s)/zeta(2s) estiver
         certa, os picos estao em gamma/2 e NAO em gamma.

TESE: sum mu^2(n) n^-s = zeta(s)/zeta(2s); os polos oscilatorios vem dos zeros de zeta(2s),
em s = 1/4 + i*gamma/2. Logo E(x)=Q(x)-x/zeta(2), normalizado por x^{1/4}, oscila com
frequencias gamma/2 em log x. Se confirmado, os picos do lab sao TEORIA CLASSICA reproduzida.
"""
import numpy as np, time

N = 10**9
X_MIN = 10**3
M = 1 << 20          # amostras do sinal
PAD = 1 << 26        # comprimento apos zero-padding -> grade de frequencia 64x mais fina
t0 = time.time()

lim = int(N**0.5) + 1
s = np.ones(lim + 1, dtype=bool); s[:2] = False
for i in range(2, int(lim**0.5) + 1):
    if s[i]: s[i*i::i] = False
primes = np.flatnonzero(s)

sf = np.ones(N + 1, dtype=bool); sf[0] = False
for p in primes:
    p2 = int(p)*int(p)
    if p2 > N: break
    sf[p2::p2] = False
Q = np.cumsum(sf, dtype=np.int64)
del sf
zeta2 = np.pi**2/6.0
print(f"N={N:.0e}  densidade {Q[N]/N:.10f}  vs 1/zeta(2)={1/zeta2:.10f}  ({time.time()-t0:.1f}s)")

u = np.linspace(np.log(X_MIN), np.log(N), M)
x = np.exp(u)
E = Q[x.astype(np.int64)].astype(np.float64) - x/zeta2
g = E / x**0.25
g -= g.mean()
g *= np.hanning(M)
U = u[-1] - u[0]
print(f"U={U:.4f}  largura natural do lobulo 2pi/U={2*np.pi/U:.4f}  grade apos padding={2*np.pi/(U*PAD/M):.5f}")

esp = np.abs(np.fft.rfft(g, n=PAD))
freqs = 2.0*np.pi*np.arange(len(esp))/(U*PAD/M)
del g

GAMMA = np.array([14.134725142,21.022039639,25.010857580,30.424876126,32.935061588,
                  37.586178159,40.918719012,43.327073281,48.005150881,49.773832478,
                  52.970321478,56.446247697,59.347044003,60.831778525,65.112544048])

faixa = (freqs > 5.0) & (freqs < 35.0)
fr, ep = freqs[faixa], esp[faixa]
piso = np.median(ep)

# maximos locais, ordenados por altura
loc = (ep[1:-1] > ep[:-2]) & (ep[1:-1] > ep[2:])
pf, pe = fr[1:-1][loc], ep[1:-1][loc]
ordem = np.argsort(pe)[::-1][:10]
tops = sorted(zip(pf[ordem], pe[ordem]))

print("\n=== 10 MAIORES PICOS entre f=5 e f=35 ===")
print(" posicao do pico | altura/piso | gamma_n/2 mais proximo | erro | erro em larguras")
larg = 2*np.pi/U
for f_, e_ in tops:
    d = GAMMA/2.0 - f_
    j = int(np.argmin(np.abs(d)))
    err = f_ - GAMMA[j]/2.0
    print(f"   f={f_:8.4f}  {e_/piso:9.1f}x   gamma_{j+1}/2={GAMMA[j]/2:8.4f}  {err:+.4f}  ({err/larg:+.3f} larg)")

def altura(alvo):
    j = int(np.argmin(np.abs(freqs - alvo)))
    w = max(1, int(round(0.5*larg/(freqs[1]-freqs[0]))))
    return esp[j-w:j+w+1].max()

print("\n=== TESTE (a): gamma_n/2 contra frequencias de CONTROLE sorteadas ===")
rng = np.random.default_rng(4)
ctrl = rng.uniform(5.0, 35.0, 400)
hc = np.array([altura(c) for c in ctrl])
ha = np.array([altura(a) for a in GAMMA/2.0 if 5.0 < a < 35.0])
print(f"  altura mediana em gamma_n/2      : {np.median(ha)/piso:9.1f}x piso   (n={len(ha)})")
print(f"  altura mediana em controle       : {np.median(hc)/piso:9.1f}x piso   (n={len(hc)})")
print(f"  razao                            : {np.median(ha)/np.median(hc):9.2f}")
print(f"  percentil de cada gamma_n/2 na distribuicao de controle:")
for a in GAMMA/2.0:
    if not (5.0 < a < 35.0): continue
    pct = 100.0*(hc < altura(a)).mean()
    print(f"    gamma/2={a:8.4f}  altura={altura(a)/piso:9.1f}x  percentil {pct:5.1f}")

print("\n=== TESTE (b): gamma_n (NAO dividido por 2) na mesma faixa ===")
hg = np.array([altura(a) for a in GAMMA if 5.0 < a < 35.0])
print(f"  altura mediana em gamma_n        : {np.median(hg)/piso:9.1f}x piso   (n={len(hg)})")
print(f"  percentil mediano de gamma_n no controle: {np.median([100.0*(hc<altura(a)).mean() for a in GAMMA if 5.0<a<35.0]):5.1f}")
print(f"\ntempo {time.time()-t0:.1f}s")
```

### A.2 — `espectro-k-livre-gamma-sobre-k.py`

- caminho de origem: `research/labs/unificacao-fine-structure-alpha/codigo/espectro-k-livre-gamma-sobre-k.py`
- `sha256` (bytes do disco, LF): `63e2758debf21e03896deaff58da946eb12878b623ff900518b4b106a8cbc1e1`
- bytes: 4703

```python
# -*- coding: utf-8 -*-
# research-meta
# id: research.labs.unificacao-fine-structure-alpha.espectro-k-livre-gamma-sobre-k
# tipo_documento: evidencia.codigo
# estado_documental: ativo
# autoria: Guilherme Farias Lima
# criado_em: 2026-09-04
# atualizado_em: 2026-09-04
"""
O teste que decide. A tese e:

    sum_{n k-livre} n^{-s} = zeta(s)/zeta(ks)

Os termos oscilatorios de Q_k(x) = #{n<=x : n k-livre} vem dos ZEROS de zeta(ks), isto e
ks = rho = 1/2 + i*gamma, logo s = 1/(2k) + i*gamma/k.

PREVISAO FALSEAVEL, e ela e forte porque muda com k:
   k=2 (livre de quadrado): picos em gamma/2, amplitude x^{1/4}
   k=3 (livre de cubo)    : picos em gamma/3, amplitude x^{1/6}
   k=4                    : picos em gamma/4, amplitude x^{1/8}

Se k=3 der picos em gamma/3 e NAO em gamma/2, a explicacao classica esta confirmada e os
picos que LAB-UNIFICACAO-FINE-STRUCTURE-ALPHA mediu sao reproducao de teoria conhecida.
Se k=3 der picos em gamma/2 tambem, minha tese esta errada e ha algo nao explicado.

Cada k e testado contra as previsoes de TODOS os k, para que a resposta seja discriminante e
nao so confirmatoria.
"""
import numpy as np, time
from math import pi

N = 10**9
X_MIN = 10**3
M = 1 << 20
PAD = 1 << 26
t0 = time.time()

lim = int(N**0.5) + 1
s = np.ones(lim + 1, dtype=bool); s[:2] = False
for i in range(2, int(lim**0.5) + 1):
    if s[i]: s[i*i::i] = False
PRIMES = [int(p) for p in np.flatnonzero(s)]

GAMMA = np.array([14.134725142,21.022039639,25.010857580,30.424876126,32.935061588,
                  37.586178159,40.918719012,43.327073281,48.005150881,49.773832478,
                  52.970321478,56.446247697,59.347044003,60.831778525,65.112544048,
                  67.079810529,69.546401711,72.067157674,75.704690699,77.144840069])

def zeta(k):
    # zeta(k) exata o suficiente para k=2,3,4 via serie rapida
    return float(np.sum(1.0/np.arange(1, 4_000_000, dtype=np.float64)**k)) + (1.0/((k-1)*4_000_000.0**(k-1)))

def rodar(k):
    print(f"\n{'='*72}\nk = {k}  ({'livre de quadrado' if k==2 else 'livre de cubo' if k==3 else 'livre de 4a potencia'})")
    free = np.ones(N + 1, dtype=bool); free[0] = False
    for p in PRIMES:
        pk = p**k
        if pk > N: break
        free[pk::pk] = False
    Q = np.cumsum(free, dtype=np.int64)
    del free
    dens_teo = 1.0/zeta(k)
    print(f"  densidade medida {Q[N]/N:.9f}   1/zeta({k}) = {dens_teo:.9f}   dif {Q[N]/N - dens_teo:+.2e}")

    u = np.linspace(np.log(X_MIN), np.log(N), M)
    x = np.exp(u)
    E = Q[x.astype(np.int64)].astype(np.float64) - x*dens_teo
    del Q
    g = E / x**(1.0/(2*k))          # amplitude prevista pela tese
    g -= g.mean(); g *= np.hanning(M)
    U = u[-1] - u[0]; larg = 2*pi/U
    esp = np.abs(np.fft.rfft(g, n=PAD)); del g
    freqs = 2.0*pi*np.arange(len(esp))/(U*PAD/M)

    faixa = (freqs > 4.0) & (freqs < 30.0)
    fr, ep = freqs[faixa], esp[faixa]
    piso = np.median(ep)
    loc = (ep[1:-1] > ep[:-2]) & (ep[1:-1] > ep[2:])
    pf, pe = fr[1:-1][loc], ep[1:-1][loc]
    top = sorted(zip(pf[np.argsort(pe)[::-1][:8]], pe[np.argsort(pe)[::-1][:8]]))

    print(f"  8 maiores picos (f entre 4 e 30). Para cada um, o melhor gamma_n/j entre j=2,3,4:")
    acertos = {2: 0, 3: 0, 4: 0}
    for f_, e_ in top:
        linha = f"    f={f_:8.4f}  {e_/piso:7.1f}x piso  |"
        melhor = None
        for j in (2, 3, 4):
            alvo = GAMMA/j
            i = int(np.argmin(np.abs(alvo - f_)))
            err = (f_ - alvo[i])/larg
            linha += f"  g{i+1}/{j}:{err:+.2f}larg"
            if abs(err) < 0.15 and (melhor is None or abs(err) < abs(melhor[1])):
                melhor = (j, err)
        if melhor: acertos[melhor[0]] += 1
        print(linha + (f"   <== casa com /{melhor[0]}" if melhor else "   (nenhum)"))
    print(f"  PLACAR dos 8 picos: /2 -> {acertos[2]}   /3 -> {acertos[3]}   /4 -> {acertos[4]}")

    def altura(a):
        i = int(np.argmin(np.abs(freqs - a)))
        w = max(1, int(round(0.5*larg/(freqs[1]-freqs[0]))))
        return esp[i-w:i+w+1].max()/piso
    rng = np.random.default_rng(7)
    ctrl = np.array([altura(c) for c in rng.uniform(4.0, 30.0, 300)])
    print("  altura mediana e percentil-no-controle, por divisor:")
    for j in (2, 3, 4):
        alvos = [a for a in GAMMA/j if 4.0 < a < 30.0]
        h = np.array([altura(a) for a in alvos])
        pct = np.median([100.0*(ctrl < altura(a)).mean() for a in alvos])
        marca = "   <== PREVISTO PARA ESTE k" if j == k else ""
        print(f"    gamma/{j}: mediana {np.median(h):6.2f}x   percentil mediano {pct:5.1f}   (n={len(alvos)}){marca}")
    print(f"  ({time.time()-t0:.0f}s)")

for k in (2, 3, 4):
    rodar(k)
print(f"\ntempo total {time.time()-t0:.0f}s")
```

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
