# Direcoes - `ICG`

Candidatos a briefing/proposta, observacoes de acompanhamento, licoes de desenho e
levantamentos bibliograficos. **Nada aqui e briefing oficial nem proposta.**

## Candidatos a briefing/proposta

(vazio — a primeira tarefa do lab e `E1`, precedencia, ja registrada em `estado.md`)

## Observacoes de acompanhamento

- **2026-08-02** — lab criado e inscrito por instrucao explicita do dono. Ver
  `_governanca/LABS-INSCRITOS.md`.

## Licoes de desenho

(vazio — preencher quando houver resultado)

## Levantamentos bibliograficos

(vazio — o Artigo 5 exige **fonte primaria verificada**; resumo de motor de busca nao vale.
⚠️ A primeira tarefa do lab, `E1`, e exatamente um levantamento de precedencia e **pode
encerrar o lab** — o resultado dela entra aqui.)

> **Esqueleto criado em 02/ago pelo diretor** para destravar o preflight (ver nota em
> `hipoteses.md`). Nenhuma decisao cientifica sobre o `ICG` foi tomada aqui.

### 2026-08-02 — E1: precedencia parcial forte

O equivalente literal de `H(G)-H(G|mask8)` nao foi localizado em oito fontes
primarias. A ideia geral, contudo, tem precedente substancial:

- Kim (2020), DOI `10.1080/10586458.2020.1786863`: Cramer crivado por `Q`
  primorial e pmf explicita do proximo gap condicional;
- Lemke Oliver--Soundararajan (2016), DOI `10.1073/pnas.1605366113`:
  transicoes enviesadas entre residuos de primos consecutivos;
- Lacasa et al. (2018), DOI `10.3390/e20020131`: entropia de residuos de gaps;
- Banks--Ford--Tao (2023), DOI `10.1007/s00222-023-01199-0`: gaps em modelo de
  crivo aleatorio.

Direcao resultante: derivar um baseline de hazard/survival sem parametros a
partir de Kim + Hardy--Littlewood/LOS e perguntar apenas se `mask8` deixa ganho
residual fora da amostra. Fonte completa: `pesquisa/lab/notas/N-001-*`.

### 2026-08-02 — B-002 fechada: separar utilidade de novidade

A hazard de Kim/Mertens sobre os sobreviventes funcionou como preditor
probabilístico útil. A correção de Buchstab não deixou ganho primo-específico:
todo delta positivo foi reproduzido pelo nulo pareado. A próxima direção só é
admissível se mudar o instrumento: singular series truncada para `p>y`, sem
dupla contagem, ou teste de suficiência `mask8` versus rank-only. Não repetir a
mesma hazard com mais escalas.

### 2026-08-02 — E7 precisa evitar uma tautologia

A predição antiga `I(mask8; primo) ≈ I(mask8; P2)` é identidade quando os dois
rótulos são complementares. O experimento admissível mede um único alvo binário
e pergunta se `spoke+mask8` reduz log-loss OOS além de `spoke`, posição e
`dead_count`, em candidatos `y`-rough. Split deve ser por turnos/blocos; o bit do
próprio spoke deve estar morto em zero nos dois grupos; P2 deve incluir quadrados
e ter ambos os fatores maiores que `y`. Um positivo é associação finita de uma
função dos resíduos, não superação da barreira de paridade.

### 2026-08-02 — E7 fechada: o byte fino não separa primo de P2

Na população completa de 17,18 milhões de candidatos `y=11691`-rough, o ganho
OOS de `position+spoke+mask8` sobre `position+spoke+dead_count` foi negativo e
inteiramente reproduzido pelos 20 nulos. O excesso real menos nulo permaneceu
entre `-3,6320e-5` e `+1,1002e-5` bit/candidato em cinco resoluções e dois
horizontes. Aumentar bins apenas tornou os estados mais raros.

Direção admissível: fixar uma coorte `y_max`-rough, calcular masks truncadas para
vários `y` sobre os mesmos inteiros e repetir em duas escalas. O alvo passa a ser
a **taxa** do residual nulo-subtraído, com banda de equivalência, não encontrar
uma mask classificadora. Isso liga o experimento ao problema de paridade dos
crivos sem alegar que um teste finito o prova.

#### Mapa de adjacências atualizado

| Área adjacente | Conexão potencial | Já tentado? | Teste mínimo |
|---|---|---|---|
| crivo combinatório / paridade | resíduos até `y` não revelam a paridade dos fatores restantes | parcialmente | coorte comum, vários `y`, duas escalas |
| teoria da informação | `dead_count` pode ser aproximadamente suficiente para este alvo | uma escala | banda de equivalência do residual condicional |
| séries singulares / caracteres | termos secundários podem explicar qualquer residual persistente | não | decomposição pré-fixada, sem seleção post hoc |
| crivo aleatório | separar dependência aritmética de penalidade de estados | apenas shuffle de rótulos | gerar processo pareado em 20 realizações |

### 2026-08-03 — A escala `1/ln x` não contém sozinha o PNT

O produto de Mertens explica por que exclusões multiplicativas viram uma lei de
ordem `1/ln x`, mas, no corte certificador `y=sqrt(x)`, sua constante é
`2e^-gamma`, não 1. A função de Buchstab corrige a borda por `e^gamma/2`; o
conteúdo analítico decisivo continua sendo `psi(x)~x`.

Direção resultante para E8: parametrizar por `u=ln x/ln y`, usar uma coorte
comum e testar a curva `Phi/M` contra `omega(u)/e^-gamma` em pelo menos
`u={2,3,4,6}` e duas escalas. Isso transforma a busca por uma constante em uma
curva pré-dita e separa dependência de janela de densidade marginal.

### 2026-08-03 — três peças encaminhadas à pipeline

**Objeto matemático mais correto.** O objeto coletivo passa a ser
`S(x,y)={n<=x:gcd(n,P(y))=1}` e sua contagem `Phi(x,y)`, comparada ao produto
marginal `M(x,y)`. Em `y=sqrt(x)`, vale exatamente
`Phi=1+pi(x)-pi(sqrt(x))`. A origem técnica está em `N-005`; a forma operacional
está agora no briefing `B-006` e em `H6/E8`.

**Hipóteses falsas eliminadas, com escopo declarado.** A leitura “Mertens até
`sqrt(x)` dá exatamente o PNT” foi refutada por H5/B005: a constante marginal é
`2e^-gamma`, não 1. Separadamente, a reconstrução da varredura de `B_excesso`
refutou a constância estrutural dentro daquele pipeline (`10,9x` de variação),
mas o E6 original continua inconclusivo e não pode ser chamado de retratação
definitiva do valor histórico.

**Caminho experimental mais limpo.** Medir primeiro o erro global
`E_janela=Phi/M-e^gamma*omega(u)` e, em outra camada, o residual local em bits
sobre uma coorte comum `y_max`-rough. Um sinal só avança se houver termo teórico
explícito e prévio que sobreviva a `u`, escala, posição e nulos pareados.

Formulação-guia salva: **o que falta não é outra representação dos mesmos dados;
é um mecanismo novo de cancelamento ou um controle novo do erro entre o período
CRT completo e o intervalo observado.** `C-109` impede vender uma mudança de base
resíduos↔caracteres como esse mecanismo.
