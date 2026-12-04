---
id: LAB-CURVAS-ELIPTICAS-SCHOOF
tipo_documento: investigacao.lab
estado_documental: ativo
autoria: Guilherme Farias Lima
estado_lab: aberta
origem_legada: legacy/labs/curvas_elipticas_schoof/
origem: migracao do conceito de lab, a partir de obsidian/labs
criado_em: 2026-08-12
atualizado_em: 2026-12-03
---

# LAB-CURVAS-ELIPTICAS-SCHOOF — curvas_elipticas_schoof

## Objeto


Formulado pelo diretor (agente-1) em 2026-08-14, a partir de `obsidian/labs/curvas_elipticas_schoof/RESUMO.md` (B5/B6), `RESULTADOS.md` (Teste 4, 9 curvas) e `SINTESE_E_PROXIMOS_PASSOS.md`, congelados no bundle de `T-034`:

O **excesso de ressonância `rho(q,d)`** — a razão entre a frequência observada de `q | N_p` (com `N_p = p+1-a_p`) e a frequência esperada `1/q`, para um fator primorial `q` e uma curva elíptica de discriminante CM `d`. A Lei do Ressonador afirma `rho(q,d) > 1 <=> (d/q) = +1`, e que `rho` depende **só de `d`**, não da curva. Vale fora dos 16 discriminantes já ajustados, e tem prova (via fatoração de Hecke `L(E,s) = L(psi,s).L(psi̅,s)`), ou é regularidade de amostra?

O algoritmo de Schoof em `O(log^5 p)` é **instrumento** deste objeto, não o objeto: é o que permite medir `a_p` em escala criptográfica. Bloqueador registrado: para `l >= 3` em curvas genéricas o código ainda cai em fallback `O(p)`.

## Linha ativa: ponte para grafos de isogenias (2026-12-03)

Fronteira em [[research/labs/curvas-elipticas-schoof/fronteira.md]]; resultados, ainda sem parecer, em [[research/labs/curvas-elipticas-schoof/ponte-isogenias-2026-12-03.md]]. Instrumento até a precedência ser conferida.

## O que este lab NÃO é


- Não é o eixo Sato-Tate **vertical** (`p` fixo, família de Legendre `Y^2=X(X-1)(X-v)`, camadas de clique `c_k(P_p)`) — objeto de `LAB-SATO-TATE-VERTICAL-CLIQUES`;
- Não é o ECDLP: nem o oráculo de projeção `X mod W` (`LAB-CAMINHO-B`), nem a álgebra de órbita e o telescoping `psi_m` (`LAB-ECDLP-ORBIT-INVESTIGATION`) — a mesma curva secp256k1 aparece nos três, e o objeto é diferente em cada um;
- Não é o survey unificador das três faces do CRT (`LAB-SURVEY-3-FACES-CRT`);
- Não é a redação/submissão de preprint: isso é entrega editorial, não objeto de pesquisa, e não deve consumir ciclo de lab.

## Herança

Lab legado em `legacy/labs/curvas_elipticas_schoof/`. O conteudo permanece la e nao foi migrado; o que migra aqui e a ENTIDADE, para que o fluxo saiba que esta pesquisa existe e esta aberta.

## Critério de encerramento


Formulado pelo diretor (agente-1) em 2026-08-14. Encerra quando:
(a) a Lei do Ressonador tiver enunciado **provado** (rota indicada pelo próprio legado: fatoração de Hecke de curvas CM) e passar em teste fora da amostra sobre discriminantes `d` não usados no ajuste — desfecho `resolvida`; OU
(b) aparecer contraexemplo: um `d` com `(d/q)=+1` sem excesso, ou uma curva genérica com excesso — desfecho `refutada`.
O Frobenius genérico incompleto (`l>=3`) **não** encerra o lab: é bloqueio de instrumento, e a saída correta é `bloqueada` com oportunidade registrada, não encerramento.

## Técnicas descartadas

<!-- Append-only. Cada linha: técnica, por que falhou, e onde está a evidência.
     Existe para impedir que um agente repita tentativa já marcada como falha —
     dado se recomputa, tentativa fracassada se repete. -->

- Caráter "sêxtuplo" (`decodificador_sextuplo.js`): calculava as variáveis de Eisenstein e **nunca as usava** para prever `a_p` — o cálculo caía em força bruta. Código decorativo. Evidência: `SINTESE_E_PROXIMOS_PASSOS.md` §"O que está ERRADO", item 1.

- Roda mod 210 e roda quadrática `(s mod 7, t mod 7)` como determinantes da regra de seleção entre as 3 expressões de `|a_p|`: a distribuição dentro de cada spoke é essencialmente uniforme (~33% por regra), e as células da roda quadrática têm 3-6 amostras — os destaques são ruído estatístico. O sinal de `a_p` também **não** tem viés por spoke (~50/50). Evidência: `SINTESE_E_PROXIMOS_PASSOS.md`, análises V4.

## Dados a conferir

<!-- A conferir: o inventario do lab legado ainda nao foi verificado nesta camada. -->
