---
id: ICG-B-005
tipo_documento: estudo.protocolo
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/informacao_crivo_gaps/pesquisa/lab/briefings/B-005-ponte-fatoracao-um-sobre-log.md`
> - **digest da origem:** `2bf83ebea6f30ed8…`
> - **o original declara:** *"Nível: R1 — verificação numérica de teoremas conhecidos, sem alegação de originalidade"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `metodo`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: b005_factorization_log_bridge.js

---
# B-005. Ponte entre fatoração finita e a lei `1/ln x`

Emitido em: 2026-08-03
Entregável: `N-005-ponte-fatoracao-um-sobre-log.md` em `pesquisa/lab/notas/`
Nível: R1 — verificação numérica de teoremas conhecidos, sem alegação de originalidade

## Declaração de contexto

Foram consultados `STATE.md`, `REGISTRY.md`, `RETRACTIONS.md`, o
`LOG_PESQUISA.md` deste lab e `N-002`. Não há claim local que autorize deduzir
RH/PNT de uma reorganização primorial. `C-109` fecha explicitamente rotas
circulares por variância de resíduos. `R-05` e `R-08` proíbem interpretar
constantes sem controles de discretização e de parâmetros.

## Problema

Explicar, sem esconder a etapa difícil, como a condição finita

\[
P^-(n)>\sqrt n
\]

que caracteriza um primo produz coletivamente uma densidade assintótica
`1/ln x`.

## Identidades e predições prévias

Para `z=floor(sqrt(x))`, defina

\[
S(x,z)=\#\{1\le n\le x: p\nmid n\text{ para todo primo }p\le z\}.
\]

Como um composto `n<=x` possui fator primo `<=sqrt(x)`, vale exatamente

\[
S(x,z)=1+\pi(x)-\pi(z).
\]

O modelo de exclusões marginais dá

\[
M(x,z)=x\prod_{p\le z}\left(1-\frac1p\right).
\]

Mertens e o PNT predizem, respectivamente,

\[
\frac{M(x,\sqrt x)}{x/\ln x}\to 2e^{-\gamma},
\qquad
\frac{S(x,\sqrt x)}{x/\ln x}\to1,
\]

e portanto

\[
\frac{S(x,\sqrt x)}{M(x,\sqrt x)}\to\frac{e^\gamma}{2}.
\]

O primeiro limite explica a **escala** `1/ln x`; a diferença entre
`2e^{-gamma}` e `1` mede a correção global que a independência ingênua não
captura. A função de Buchstab escreve a mesma correção de borda como
`omega(2)=1/2`, mas isso não será apresentado como prova independente do PNT.

## Teste

- `x in {10^4,10^5,10^6,10^7,10^8,10^9}`;
- `pi(x)` por transformada exata Lucy-Hedgehog;
- produto finito por crivo até `sqrt(10^9)`;
- contagem direta de `S` até `10^6` como controle independente da identidade;
- reportar `pi(x)/(x/ln x)`, `S/(x/ln x)`, `M/(x/ln x)` e `S/M`;
- comparar somente com constantes preditas antes da execução.

## Ground truth obrigatório

O output deve começar verificando:

```text
pi(10^6) = 78498
pi(10^7) = 664579
pi(10^8) = 5761455
pi(10^9) = 50847534
```

Também deve verificar a identidade de `S` por enumeração direta em `10^4`,
`10^5` e `10^6`. Se qualquer gate falhar, nenhum número posterior é válido.

## Critério de sucesso

1. todos os ground truths e identidades diretas passam;
2. em `10^9`, o estimador exato `S/(x/ln x)` está mais perto de `1` que o modelo
   marginal `M/(x/ln x)`;
3. as três sequências caminham na direção dos alvos pré-fixados a partir de
   `10^6`, admitindo convergência lenta;
4. nenhuma conclusão chama a verificação de prova do PNT.

## Critério de fracasso

- identidade direta falha;
- produto não tem ordem `1/ln x` no grid;
- tendências contradizem os alvos teóricos em pelo menos três escalas
  consecutivas;
- a interpretação precisa assumir independência exata das classes residuais.

Máximo de duas tentativas; a segunda somente para bug identificado por um gate.

## Red Team de circularidade

Separar quatro níveis:

1. **definição finita:** primo não possui divisor até `sqrt(n)`;
2. **escala de crivo:** Mertens produz ordem `1/ln x`, mas constante errada na
   borda `z=sqrt(x)`;
3. **normalização exata:** `psi(x)~x`, equivalente ao PNT, produz a constante 1;
4. **RH:** melhora o termo de erro; não é necessária para o termo principal.

É proibido usar `pi(x)~x/ln x` para “provar” a própria etapa 3. O experimento é
apenas sanity check dos limites conhecidos.

## Artefatos

- runner: `pesquisa/lab/scratch/b005_factorization_log_bridge.js`;
- saída: `pesquisa/relatorios/b005_factorization_log_bridge_2026-08-03.json`.

