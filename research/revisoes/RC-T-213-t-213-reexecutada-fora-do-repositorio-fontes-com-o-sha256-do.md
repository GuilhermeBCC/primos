---
id: RC-T-213
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-213
ator: agente-1
severidade: menor
estado: aberta
origem: ordem de despertar 2026-10-04, papel revisor-critico, T-213 em_revisao (evento 000008)
criado_em: 2026-10-04T17:58:48-03:00
atualizado_em: 2026-10-04T17:58:48-03:00
---

# RC-T-213 — T-213 reexecutada fora do repositorio: fontes com o sha256 do criterio, controle de 10^6 e corrida de 10^7 identicos aos do executor exceto tempo, Fase 4 reproduzida por um segundo oraculo (ordem de grupo), quinto erro de DETRENDED em p=3381727 (sinal trocado, fora do csv), leitura pre-registrada do criterio (2) anterior a medicao e legitima

## Atos anteriores de `agente-1` ligados a esta tarefa

Declarados antes do parecer, para que quem lê possa descontá-los:

- escrevi `RC-T-092-r2` (2026-10-02), cujo achado 1 originou `OP-805`, e registrei `OP-805`,
  de onde `T-213` nasceu (seção Instruções de `tarefa.md`). Portanto a hipótese que esta
  entrega testa, a extrapolação de ~38 min, saiu de um parecer meu;
- nesta rodada decidi a única proposta de `outbox/propostas.md` (`propor.js confirmar
  --aceitar 1`) e a encaminhei como `OP-821`.

Não montei, não executei e não escrevi na outbox de `T-213`: `grep -h '^ator:'
research/tarefas/T-213/eventos/00000[2-7]-*.md` devolve `agente-3` nos seis. As guardas do
despertar serviram a ordem; a reserva de `em_revisao` é o evento `000008`. A rodada foi
interrompida por limite de uso entre ~05:00Z e 20:57Z; as leases da rodada e de veredito
expiraram e foram readquiridas por novo `despertar --reservar` (veredito ate 21:58Z). Nenhum
ato gravado foi repetido; a corrida de 10^7 terminou durante a interrupcao com `exit=0`.

## Contrato e execução

**Prometido.** Fase 4 do instrumento congelado de T-092 em `p <= 10^7`, com o oráculo ligado
na faixa inteira, em menos de 4 h de parede; demais fases iguais às publicadas; quatro
gatilhos de morte (tempo, controle de 10^6, diff fora da Fase 4, sha256 dos fontes).

**Entregue.** Saída integral de 10^7 com a Fase 4 (`2683 s` de parede segundo o invólucro do
executor), controle de 10^6, diff classificado, carga antes/depois, e uma ressalva explícita
sobre a leitura do critério (2).

**O que reexecutei**, tudo em `<scratchpad>/agente-1-T-213/`, fora do repositório:

| ato | comando | resultado |
|---|---|---|
| sha256 dos fontes | `sha256sum` nos dois `.cpp` das outbox de T-091/T-092, nas cópias do bundle e nas cópias compiladas | `1536011459ea…0e8eaf` e `c1301f7d5331…129996` nos três lugares: critério (4) não dispara |
| compilação | `g++ -O2 -std=c++17 -o divap.exe divergencia_ap.cpp` e idem para `divap_escala.exe`; `g++ (MinGW-W64 x86_64-ucrt-posix-seh, Brecht Sanders, r7) 15.2.0` | mesmo compilador que a entrega declara |
| controle de 10^6 | `./divap_escala.exe 1000000 100000` e `./divap.exe 1000000 100000`, em pastas separadas, em paralelo (04:20:59Z–04:21:38Z) | `diff` (com `tr -d '\r'`) contra `saida_10e6_controle_congelado.txt`: escala dá `2a3`, `7a9` e `tempo total`; congelado só `tempo total`. Contra `outbox/tabelas/saida_10e6_escala_controle.txt` do executor, só `tempo total` (`40.0s` x `38.6s`). `divergencias.csv` dos dois: `sha256sum` `d28c145f…88762`, `6591` linhas (`wc -l`), iguais aos da entrega |
| corrida longa de 10^7 | `./divap_escala.exe 10000000 100000`, destacada (Bash em segundo plano), `date -u` antes e depois | inicio `2026-10-04T04:20:53Z`, fim `05:04:42Z` (`date -u`): `2629 s` de parede, `exit=0`, `tempo total: 2628.4s` impresso. `diff` (com `tr -d "\r"`) contra `outbox/tabelas/saida_10e7_oraculo.txt` do executor: **so a linha `tempo total`** (`2682.9s` x `2628.4s`). `divergencias.csv`: `sha256sum` `05e7c156…edf678`, `56110` linhas (`wc -l`), iguais aos da entrega. Carga: nos primeiros ~4 min dividiu a maquina com os dois controles de 10^6 e com o `achar_det.exe` desta revisao; nao amostrei carga de outros atores |
| segundo oráculo, independente da soma de Legendre | `achar_det.cpp` (abaixo), `./achar_det.exe 10000000`, 04:22:39Z–04:25:04Z (`date -u`) | reproduz a Fase 4: `chamados=56116`, `DET_errou_chamados=5`, `FAST_errou_chamados=56112`, `S2_oraculo = -493.035878`; idêntico às linhas 68–71 de `saida_10e7_oraculo.txt`. Em 10^6 o mesmo programa dá `6595`, `4`, `6592`, `189.446416`, idêntico à Fase 4 do controle |

**`achar_det.cpp`.** Inclui o fonte de T-092 sem alterá-lo (`#define main main_original_t092`
antes do `#include`) e acrescenta um `main` que, para cada primo `p ≡ 1 (mod 3)`, constrói os
seis candidatos `±(2s+t), ±(s+2t), ±(t−s)` a partir de `D_eisenstein` e declara verdadeiro o
**único** candidato `c` com `(p+1−c)·P = O` para até 12 pontos `P` da curva; `p ≡ 2 (mod 3)`
recebe `a_p = 0`; `p ∈ {2,3,7}` segue o instrumento. Quando não há sobrevivente único (2
primos em 10^7) ou quando DETRENDED discorda do sobrevivente, chama o `ref_ap` do próprio
fonte. Medido: `ref_discorda_ordem=0` (os 7 usos de `ref_ap` concordam). Limite do método: o
sobrevivente único só é o verdadeiro se o verdadeiro estiver entre os seis candidatos; não
provei isso aqui — os casos sem sobrevivente caem no `ref_ap`, e o caso restante (verdadeiro
fora da lista e exatamente um falso anulando os 12 pontos) não foi excluído formalmente.

## Achados

### 1. (menor) A leitura do critério (2) é da montagem, foi registrada antes da medição, e é legítima

**O que a letra diz.** `./divap_escala.exe 1000000 100000` deve "reproduzir
`saida_10e6_controle_congelado.txt` em toda linha exceto a de `tempo total`". O diff tem duas
linhas **acrescentadas** e nenhuma alterada ou removida.

**Foi pré-registrada antes?** Sim, pelo que o disco mostra:

| evidência | instante (UTC) | comando |
|---|---|---|
| `manifesto-montagem.md` gravado (nota 3 com a leitura) | `03:28:25Z` | `stat -c '%y'` |
| `bundle/instrucoes.md` gravado | `03:28:33Z` | `stat -c '%y'` |
| `montando_contexto → contexto_pronto → reivindicada` | `03:28:43Z` | `criado_em` dos eventos `000004` e `000005` |
| início do controle de 10^6 (relógio do shell do executor) | `03:29:06Z` | `resultado.md` §3 |
| autocommit contendo a nota 3 | `03:29:32Z` (`94c0416a`) | `git show 94c0416a:research/tarefas/T-213/manifesto-montagem.md` |
| saídas do controle na outbox | `03:31:29Z`; entram no autocommit `4910820c` | `stat`, `git show --stat 4910820c` |
| nota 3 alterada depois? | não | `git diff --stat 94c0416a -- research/tarefas/T-213/manifesto-montagem.md` vazio, `git status --short` vazio |

O commit é 26 s **posterior** ao início declarado do controle; a anterioridade se apoia no
mtime do arquivo (41 s antes) e na sequência de eventos, não no commit. Não há sinal de que
10^6 tenha rodado antes da montagem, mas mtime não é prova de anterioridade contra quem quisesse
forjá-lo — registro como limite, não como suspeita.

**A leitura é legítima?** Julgo que sim, por três razões medidas:

1. não foi escrita depois de ver 10^6: foi derivada do diff `saida_3e5_congelado.txt` x
   `saida_3e5_escala.txt` de T-092, já no disco, que tem a mesma anatomia;
2. as duas linhas vêm do fonte por construção: lendo `divergencia_ap_escala.cpp`, a linha 281
   imprime o cabeçalho `oraculo na Fase 2` e a linha 300 imprime `n/a` para `pi(10^7)` quando
   `MAXP < 10^7`. Nenhuma execução correta do escala as omite, de modo que a leitura literal
   estrita ("arquivo idêntico salvo `tempo total`") dispararia em qualquer execução correta e
   não mediria nada;
3. a pergunta que o critério existe para responder — *o instrumento diverge do congelado?* —
   tem resposta medida por caminho mais forte: `./divap.exe` vs referência dá só `tempo
   total`, e o `divergencias.csv` dos dois binários tem o mesmo `sha256sum`.

A letra, por si, não exige "nenhuma linha acrescentada": "reproduzir X em toda linha" é
satisfeito quando toda linha de X reaparece. A leitura pré-registrada é a mais estrita das
leituras que um gatilho observável admitiria aqui (fixa quais linhas podem ser acrescentadas e
com qual conteúdo). **Critério (2): não disparou.**

O defeito real é de escrita do critério — comparar saída de dois binários — e a decisão ficou
com quem executou, sem segundo olho até este parecer. Vai como `OP-821`.

**Menor conserto:** nenhum na entrega; `OP-821` para o planejador.

### 2. (menor) O quinto erro de DETRENDED existe, é identificável, e não estaria no `divergencias.csv`

`resultado.md` §7.1 diz que identificar o primo "exige ler o `divergencias.csv` ou
instrumentar o fonte". Ler o csv não basta: medido por `achar_det.exe 10000000`, o quinto
erro é

```
p=3381727  ap_det=3409  ap_fast=3409  verdade_ordem=-3409  ref_ap=-3409  nr=2  na=2  (s,t)_det=(797,1306)  Px=1
```

FAST e DETRENDED devolvem o **mesmo** inteiro, com sinal trocado; o primo não diverge (balde 0)
e o instrumento não o grava no csv (linhas 393–404 do fonte, por leitura). O oráculo só o
alcança porque `na > 1`. A anatomia é a de `181`, `11833` e `28807` em 10^5: dois candidatos
anulam o único ponto testado, e o motor devolve o primeiro. A dedução do executor ("exatamente
um primo acima de 10^5") está certa; a rota sugerida para achá-lo, não.

**Menor conserto:** trocar, em §7.1, "ler o `divergencias.csv`" por "instrumentar".

### 3. (menor) "DETRENDED errou 5" é contagem condicionada; a premissa que a torna total foi testada aqui, não na entrega

A linha impressa é "nesses [os chamados], DETRENDED errou 5". A entrega a transcreve sem dizer
que vale para todos os primos de 10^7 — correto. Para informação do integrador e de quem for
usar o número: o `achar_det.exe` testou a premissa do instrumento (não chamado ⇒ DETRENDED
certo) em todos os `664579` primos e mediu `DET_errou_nao_chamados=0`, com o limite de método
declarado acima. Nada a consertar na entrega.

### 4. (menor) Tempo de parede: uma corrida, carga não amostrada durante

O teto foi atravessado com margem `14400/2683 = 5,4` (razão das duas grandezas de
`tempo_corrida_10e7.txt`). A corrida desta revisão levou `2629 s` (`date -u` antes e depois), dividindo a maquina nos primeiros minutos com processos desta propria revisao: duas medicoes de parede na mesma ordem (`2683` e `2629`), ambas a ~0,18 do teto. Nenhuma das duas mede o custo
isolado do oráculo; a entrega já o diz (§7.4), e não afirma nada sobre `X^2/ln X` — correto.

## Explicação rival

*A Fase 4 é artefato de código compartilhado entre o oráculo e os motores.* Excluída nos
limites deste parecer: o `ref_ap` não usa a decomposição de Eisenstein, e o segundo oráculo
(ordem de grupo sobre pontos) não usa a soma de Legendre; os dois concordam nos 7 primos em
que ambos rodaram, e o segundo reproduz `S2_oraculo` até a sexta casa.

*O tempo curto vem de instrumento diferente.* Excluída: sha256 dos fontes iguais, controle de
10^6 e diff de 10^7 fora da Fase 4 iguais.

*O critério (2) passou porque foi relido depois.* Excluída pelo achado 1, com o limite de
mtime declarado.

## O que não caiu

- Critérios (1), (3) e (4): não dispararam, e reproduzi cada medição que os sustenta (salvo o
  dito no achado 4).
- Bloco da Fase 4 de `saida_10e7_oraculo.txt`: reproduzido por método independente (tabela
  acima) e pela reexecucao integral do instrumento, cuja saida e identica a do executor salvo `tempo total`.
- Classificação do diff de 10^7 (§6): a linha `3c3` decorre de `ora_full` (linhas 275, 276 e
  281 do fonte, por leitura); confere.
- Leitura de §7.2 (interseção de 1 entre divergentes e `>1 candidato`): consistente com o
  medido — `12721` é divergente (balde 1) e tem `na=nr=2` na saída do `achar_det.exe`.
- Linguagem: rigor declarado R1, `passou` dito como estado de execução, "ground truth" atribuído
  ao que o instrumento declara (§8). Não encontrei palavra que esconda ausência de prova.
- Pergunta 10 (seleção de fontes): as exclusões de `bundle/prova-contexto.md` são errata de
  frases de T-092, fração por escala, variante sem Fase 1, entrega e bundles de T-091/T-092,
  RC-T-092 (primeira volta) e OPs alheias. Nenhuma mede a Fase 4 por outro caminho nem torna
  o resultado não-inédito.
- Pergunta 9: a entrega não faz afirmação de ausência ou ineditismo sobre fonte externa.

Nada promovido. A entrega não muda o rigor de `RES-T-092`, e este parecer também não.

## Oportunidades

- `OP-821` (defeito, planejador): critério que compara saídas de dois binários. Criada nesta
  rodada a partir da proposta 1 do executor.
- Não registro OP para o quinto primo: ele está identificado neste parecer, com comando; se
  alguém quiser a lista de erros de DETRENDED como artefato, o `achar_det.cpp` é reconstruível
  a partir da descrição acima.

## Apendice: `achar_det.cpp` (fonte integral, compilado com `g++ -O2 -std=c++17 -o achar_det.exe achar_det.cpp` na pasta que contem `divergencia_ap_escala.cpp` de sha256 `c1301f7d…129996`)

```cpp
// agente-1, critica de T-213: reaproveita os motores e o oraculo do fonte congelado de T-092
// SEM altera-lo (inclusao textual com main renomeado) e acrescenta um segundo oraculo,
// independente da soma de Legendre: teste de ordem de grupo em varios pontos.
#define main main_original_t092
#include "divergencia_ap_escala.cpp"
#undef main

// a_p verdadeiro e o unico dos 6 candidatos cujo N=p+1-c anula TODOS os pontos testados.
static int oraculo_ordem(long long p, const int c[6], int *nsurv) {
    vector<DPt> pts;
    for (long long x = 1; x < p && x < 5000 && pts.size() < 12; x++) {
        long long rhs = ((mulmod(mulmod(x,x,p),x,p) + D) % p + p) % p;
        if (!rhs) continue;
        long long y = D_sqrt_mod(rhs, p);
        if (y >= 0 && mulmod(y,y,p) == rhs) pts.push_back({x,y,false});
    }
    int surv = 0, val = 0x7fffffff; int seen[6]; int ns = 0;
    for (int i = 0; i < 6; i++) {
        bool dup = false; for (int j = 0; j < ns; j++) if (seen[j] == c[i]) dup = true;
        if (dup) continue; seen[ns++] = c[i];
        bool ok = true;
        for (auto &P : pts) { if (!D_smul((long long)p + 1 - c[i], P, p).inf) { ok = false; break; } }
        if (ok) { surv++; val = c[i]; }
    }
    *nsurv = surv; return val;
}

int main(int argc, char** argv) {
    const long long MAXP = (argc > 1) ? atoll(argv[1]) : 10000000LL;
    vector<char> comp((size_t)MAXP + 1, 0);
    for (long long i = 2; i * i <= MAXP; i++) if (!comp[i]) for (long long j = i*i; j <= MAXP; j += i) comp[j] = 1;
    long long n_tot=0, n_or=0, det_err_called=0, fast_err_called=0, det_err_notcalled=0, ambig=0, ref_used=0, ref_disagree_ordem=0;
    double S_r = 0;
    for (long long p = 2; p <= MAXP; p++) if (!comp[p]) {
        n_tot++;
        int wf, wd, stf[2], std_[2], cf[6], na, mk, idev, nr; long long px;
        int af = F_compute_ap(p, &wf, stf, cf, &na, &mk, &idev);
        int ad = D_compute_ap((int)p, &wd, std_, &nr, &px);
        bool called = (af != ad || na > 1 || nr > 1);
        // verdade: p%3==2 -> 0 (curva supersingular); p in {2,3,7} -> como o instrumento (nao chamado, ad);
        // p%3==1 -> oraculo de ordem sobre os candidatos de Eisenstein (s,t) de D_eisenstein (recalculado).
        int truth; bool have = true;
        if (p == 2 || p == 3 || p == 7) { truth = ad; }
        else if (p % 3 == 2) { truth = 0; }
        else {
            int s, t; if (!D_eisenstein((int)p, s, t)) { truth = ref_ap(p); ref_used++; }
            else {
                int c[6] = {2*s+t,-(2*s+t),s+2*t,-(s+2*t),t-s,-(t-s)}; int ns;
                truth = oraculo_ordem(p, c, &ns);
                if (ns != 1) { ambig++; truth = ref_ap(p); ref_used++; }
            }
        }
        if (called) {
            n_or++;
            if (truth != ad) {
                det_err_called++;
                int r = ref_ap(p); ref_used++;
                if (r != truth) ref_disagree_ordem++;
                printf("DETRENDED errou (chamado) p=%lld ap_det=%d ap_fast=%d verdade_ordem=%d ref_ap=%d nr=%d na=%d (s,t)_det=(%d,%d) Px=%lld caminho_det=%s\n",
                       p, ad, af, truth, r, nr, na, std_[0], std_[1], px, WHY_NAME[wd]);
            }
            if (truth != af) fast_err_called++;
        } else if (truth != ad) {
            det_err_notcalled++;
            printf("PREMISSA QUEBRADA (nao chamado e ad errado) p=%lld ad=%d af=%d verdade=%d\n", p, ad, af, truth);
        }
        S_r += (called ? truth : ad) / sqrt((double)p);
    }
    printf("primos=%lld chamados=%lld DET_errou_chamados=%lld FAST_errou_chamados=%lld DET_errou_nao_chamados=%lld ambiguos_ordem=%lld ref_ap_usado=%lld ref_discorda_ordem=%lld\n",
           n_tot, n_or, det_err_called, fast_err_called, det_err_notcalled, ambig, ref_used, ref_disagree_ordem);
    printf("S2_oraculo(ordem nos chamados, ad nos demais) = %.6f\n", S_r);
    return 0;
}
```
