# B-006. Objeto de sobreviventes e residual após Buchstab

Emitido em: 2026-08-03
Executor: Sonnet
Entregável: `N-006-objeto-sobreviventes-residual-buchstab.md` em
`pesquisa/lab/notas/`
Nível: R0→R1 — formalização do instrumento; nenhuma alegação de originalidade

## Declaração de contexto

Foram consultados `STATE.md`, `REGISTRY.md`, o `LOG_PESQUISA.md` deste lab e as
notas `N-003`, `N-004` e `N-005`. Três resultados devem permanecer separados:

1. o objeto matemático correto é o conjunto de inteiros `y`-rough, não o
   “próximo primo” isolado;
2. a reconstrução de `B_excesso` refutou uma constante estrutural dentro de seu
   próprio pipeline, mas o `E6` original permaneceu inconclusivo;
3. Mertens–Buchstab fornece um baseline conhecido para a passagem do período CRT
   completo à janela `[1,x]`; qualquer novidade só pode estar num residual que
   sobreviva a esse desconto e aos controles locais.

`C-109` continua sendo um no-go: reorganizar resíduos/CRT em caracteres é uma
mudança unitária de base e não constitui rota nova para RH. O briefing não pode
converter uma estimativa de variância em alegação sobre RH ou GRH.

## Objeto matemático

Defina

\[
P(y)=\prod_{p\le y}p,\qquad
S(x,y)=\{n\le x:\gcd(n,P(y))=1\},
\]

\[
\Phi(x,y)=|S(x,y)|,\qquad
M(x,y)=x\prod_{p\le y}\left(1-\frac1p\right),\qquad
u=\frac{\ln x}{\ln y}.
\]

O baseline conhecido no regime apropriado é

\[
\frac{\Phi(x,y)}{M(x,y)}\approx e^\gamma\omega(u).
\]

Em `u=2`, `Phi(x,sqrt(x))=1+pi(x)-pi(sqrt(x))` e o fator de
correção é `e^gamma/2`. A quantidade global a organizar é

\[
E_{\mathrm{janela}}(x,y)=
\frac{\Phi(x,y)}{M(x,y)}-e^\gamma\omega(u).
\]

Ela não deve ser confundida com o residual preditivo local de `mask8`, medido em
bits/candidato depois do nulo pareado.

## Pergunta aberta

É possível especificar, antes de tocar novas faixas, um experimento que:

1. meça a taxa de `E_janela(x,y)` em vários `u` sem apresentar Buchstab como
   novidade;
2. use uma coorte comum `y_max`-rough para comparar máscaras truncadas sem mudar
   simultaneamente a feature e a população;
3. teste se existe residual local real−nulo estável depois de posição, `spoke`,
   `dead_count` e da correção conhecida de janela;
4. exija um termo teórico explícito, sem parâmetro ajustado, antes de interpretar
   qualquer curva residual como mecanismo novo de cancelamento?

## Hipóteses rivais a preservar no desenho

- **H0 — baseline suficiente:** `E_janela` é erro finito conhecido/transiente e
  o residual local permanece dentro da banda dos nulos; trocar a representação
  modular não cria cancelamento.
- **H1 — termo residual estruturado:** existe um termo explícito, fixado antes da
  confirmação, que prevê sinal e escala do residual em todos os `u`, posições e
  escalas, sem parâmetro livre.

O executor não escolhe H1 depois de ver uma curva. Se nenhum termo explícito for
derivável antes de novas faixas, a recomendação correta é arquivar ou manter R0.

## Faixas de dados autorizadas

Somente artefatos já contaminados:

- `N-003`, `N-004`, `N-005` e seus JSON/checkpoints;
- a tabela reconstruída da varredura de `y` já registrada no LOG;
- cálculos simbólicos ou constantes conhecidas independentes de novas contagens.

É proibido tocar novas faixas de primos neste briefing. A nota deve reservar
faixas limpas exatas para uma eventual proposta `ICG-P-001`.

## Orçamento da exploração

- máximo de 45 minutos;
- no máximo um script descartável em `pesquisa/lab/scratch/`, apenas para reler
  resultados existentes ou conferir fórmulas;
- nenhuma busca de constante por proximidade numérica;
- literatura primária de Buchstab/de Bruijn/rough numbers deve ser identificada
  antes de recomendar proposta.

## Formato da nota esperada

A nota `N-006` deve entregar:

1. dicionário inequívoco entre `S`, `Phi`, `M`, `u`, `E_janela` e o residual
   local em bits;
2. separação entre resultado clássico, refutação interna e hipótese ainda aberta;
3. desenho mínimo com coorte comum, `u in {2,3,4,6}`, pelo menos duas escalas,
   três posições, nulos pareados e banda de equivalência pré-registrável;
4. faixas limpas e custo computacional estimado;
5. referência primária verificável para o baseline uniforme;
6. recomendação única: `descartar`, `explorar mais` ou `propor ICG-P-001`.

## Bifurcações pré-decididas

- **nenhum residual distinguível do nulo:** arquivar H1; preservar o documento
  apenas como ponte expositiva conhecida;
- **residual aparente sem termo explícito prévio:** não propor confirmação;
- **termo explícito sem parâmetro livre + faixa limpa viável:** recomendar
  `ICG-P-001` para revisão adversarial;
- **a formulação implica controlar a variância de C-109:** encerrar como rota
  circular para RH/GRH.

## Achado não previsto

A nota deve registrar qualquer anomalia que não caiba nas bifurcações acima,
mesmo que a recomendação principal seja arquivar. O achado não promove nada;
obriga o diretor seguinte a endereçá-lo por escrito.
