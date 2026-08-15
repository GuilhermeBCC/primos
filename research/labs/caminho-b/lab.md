---
id: LAB-CAMINHO-B
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: suspensa
origem_legada: obsidian/labs_archive/caminho_B/
origem: migracao do conceito de lab, a partir de obsidian/labs_archive
criado_em: 2026-08-12
atualizado_em: 2026-08-14
---

# LAB-CAMINHO-B — caminho_B

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14, a partir de `obsidian/labs_archive/caminho_B/README.md` e `RESULTADOS_CAMINHO_B.md`, congelados no bundle de `T-034`:

O **viés de `f(X,Y) mod W`** nas órbitas `Q_m = m.Q` de secp256k1 (`W` primorial ou primo pequeno) **depende da chave privada `k`**, permitindo reduzir o espaço de busca do ECDLP por um fator `W`?

O legado responde: **não**. 27 projeções, 11 baterias estatísticas em GPU; `X` e `Y` isolados são indistinguíveis de uniformes; o único viés (`(X.Y) mod W`, `Z ~ 30`) é **estrutural** da curva `y^2 = x^3 + 7` (resíduos quadráticos) e replica com correlação `>= 0,995` entre 8 chaves distintas. O objeto está formulado e **já medido**.

## O que este lab NÃO é


- Não é a álgebra da órbita, o telescoping de `psi_m` nem a barreira PROD->SUM — objeto de `LAB-ECDLP-ORBIT-INVESTIGATION`;
- Não é a Lei do Ressonador CM nem a contagem de pontos por Schoof — objeto de `LAB-CURVAS-ELIPTICAS-SCHOOF`;
- Não são os "próximos caminhos possíveis" listados no relatório (projeções de ordem 4+, domínio Jacobiano, Kangaroo distribuído): são backlog não medido, e cada um exigiria objeto próprio.

## Herança

Lab legado em `obsidian/labs_archive/caminho_B/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento


Formulado pelo diretor (agente-1) em 2026-08-14. O critério é o mesmo que o legado já aplicou e **já foi satisfeito**: a hipótese `H1` morre se o viés medido replicar entre chaves distintas — o que aconteceu (`>= 0,995`, 8 chaves, Teste 6). Desfecho medido: **`refutada`**. Este diretor **propõe** o encerramento em `research/tarefas/T-034/outbox/propostas.md`; quem encerra não é ele. O lab permanece `suspensa` até a decisão.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Projeções lineares e não-lineares de `(X,Y) mod W` como oráculo de `k`: 27 projeções medidas, todas uniformes (chi^2 consistente com uniformidade perfeita; Rayleigh p = 0,506-0,935; canal alvo nunca no top-5; autocorrelação lag-1 `r = -0,0029`). Os dois vieses achados — `(X.Y) mod 30` e `(X.Y+X+Y) mod 30`, `Z ~ 30` — são **estruturais**, independentes de `k` (Teste 6, 8 chaves, correlação `>= 0,995`).

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
