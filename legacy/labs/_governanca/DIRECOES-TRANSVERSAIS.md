# Direções transversais — ideias que não pertencem a um lab só

Candidatos que atravessam labs ou que são de **método/ferramenta**, não de
conteúdo científico de uma frente. Ficam aqui para não se perderem se um lab for
arquivado ou fundido — o `AGENTS.md` §44 registra que uma retratação já se perdeu
por ~6 semanas exatamente assim.

**Nada aqui é claim, briefing ou proposta.** É insumo de direção.

> **Origem (2026-07-26):** revisão externa dos labs feita a pedido do dono. A
> autoria das linhas de pesquisa é do dono do projeto (§0.2); o que está aqui é
> organização e proposta de teste.

---

## T-001. Gate de tautologia para fórmulas com ingrediente aritmético ⭐

**Tipo:** ferramenta de método. **Custo: baixo.** **Prioridade: alta.**
**Detalhe completo em:** `sato_tate_vertical_cliques/pesquisa/direcoes.md` (D-001).

O §44 mata tautologia avaliando a fórmula em `p` **não-primo**. Isso funciona
para polinômio puro — foi assim que o `c₇` caiu. Mas fórmulas que contêm
ingredientes aritméticos (`u` de `p = a²+b²`, `T₅` momento de Frobenius, símbolos
de Legendre, somas de Jacobi) **não podem ser avaliadas fora do domínio**: os
ingredientes não existem lá.

Ou seja: **o gate não roda exatamente na classe de fórmula onde o projeto já
perdeu um R3.**

**Proposta:** generalizar por **randomização do ingrediente aritmético** — o
controle *shuffle* do §27 aplicado ao termo aritmético em vez de aos dados.
Troque `u` por um valor aleatório de mesma distribuição marginal, mantenha a
parte polinomial, reajuste. Se a fórmula ainda ajusta bem, o ingrediente é
decorativo e a fórmula é tautologia disfarçada.

**Se funcionar, é candidato a §44.b no `AGENTS.md`** — a regra atual tem um vão
declarado, e este o fecha. Aplicável a qualquer lab que produza fórmula fechada
sobre quantidade aritmética: `STV` (imediato), `p007_lei_parabolica_r3` (o nome
"lei" sugere fórmula fechada), `generalizacao_ruido_central` (constante `C_k`).

---

## T-002. Transportar o desenho do `δ` do `IPR` para outras frentes ⭐

**Tipo:** padrão de desenho experimental. **Custo: baixo por aplicação.**

O `IPR` construiu, sem nomear como tal, um **gerador de estatísticas com poder
discriminante por construção**:

> condicione o modelo nulo a tudo que ele *consegue* casar (lá: a sequência de
> graus), e meça o **resíduo**. A estatística resultante vale **exatamente 1**
> para o caso sem estrutura extra e ≠ 1 quando há estrutura genuína.

Isso é precisamente o que a LD-001 do `MER` diz que faltava: *"qualquer linha
futura precisa de poder discriminante contra as nulas por construção"*. O `IPR`
resolveu o problema de forma independente, uma semana antes do `MER` morrer por
ele.

**Aplicações imediatas:**

| lab | o que o null deve absorver | resíduo a medir |
|---|---|---|
| `MER` | `π(x)` **exato**, não só a densidade | desvio do produto de Mertens (ver `MER` D-005) |
| `STV` | a regularidade de Paley (grafo regular quasirandom) | qualquer contagem que sobreviva — se nada sobrevive, o contraste é quase definicional |
| qualquer | a estrutura de primeira ordem que o objeto obviamente tem | o que sobra |

**Valor:** é um método de projeto, não um resultado. Barato de aplicar e ataca
diretamente o modo de falha que já custou 2 tentativas e uma faixa limpa.

---

## T-003. Meta-paper: anatomia de 13 falsos positivos

**Tipo:** publicação metodológica. **Custo: médio.** **Não é pesquisa nova.**

Já registrado como R0-3 em `brain/proximos passos 16 07 2026.md`. Ficou mais
forte desde então, por dois motivos.

**1. O número mudou:** 13 retratações (R-01…R-13), não 9 nem 11 — o documento de
planejamento diz os dois valores em seções diferentes e ambos estão
desatualizados.

**2. O par que faltava apareceu.** O projeto agora tem dois falsos positivos com
mecanismos **distintos**, ambos com código reproduzível:

| caso | evidência que tinha | o que o matou | o que NÃO o pegou |
|---|---|---|---|
| `MER-P-004` | `R² = 0,96` fora da amostra, faixa limpa | **distribuição nula** (percentil 45,9) | ajuste, out-of-sample, escada de escalas |
| `c₇` (R-13) | **5 predições cegas out-of-sample, erro zero** | **auditoria semântica** (§44) | *nenhum controle estatístico* |

O segundo é o achado metodológico: **erro semântico não é detectável por nenhum
controle estatístico.** Os dados batem porque o objeto medido está errado, não
porque há ruído. Isso é raramente documentado na literatura de matemática
computacional, e aqui está com auditoria reproduzível.

**Taxonomia esboçada** (o teste que o R0-3 propunha — "≤5 classes cobrem tudo?"):
drift · discretização · seed único · confirmation bias · **erro semântico**.
Cinco. As quatro primeiras são estatísticas e o §27–§33 as cobre; a quinta exigiu
uma regra própria (§44).

**Por que vale:** o valor não depende de nenhum resultado positivo sobreviver.
E o protocolo anti-artefato do `AGENTS.md` é reutilizável por terceiros.

---

## T-004. (R0 — especulação) Pressão de exclusão e o crux da RH

**Tipo:** conjectura estrutural. **NÃO delegar sem decisão do dono.**
**Detalhe em:** `inevitabilidade_estrutural_primos_ramsey/pesquisa/direcoes.md` (D-003).

O `brain` sustenta que `OFF_k = 0` (decorrelação exata do CRT) é o fio que une as
frentes, e que o crux da RH é provar — sem assumir RH — que a inclusão-exclusão
do CRT restringe a variância de `ψ(X)`.

O `IPR` mede quanto a exclusão do CRT suprime contagens abaixo do esperado dado
os graus, mostrou que a supressão **tem limite** (`δ_∞(3) ≈ 0,929`) e a reduziu a
uma integral 1D.

Especulação: podem ser o mesmo objeto em escalas diferentes.

**Provavelmente errada** — o objeto de um lado é contagem de cliques em `n`
finito, do outro é variância assintótica de `ψ(X)`; não há ponte demonstrada, só
analogia de forma. Registrada porque o teste fraco é barato: a pressão de
exclusão escala de forma compatível com o bound que o crux exige, ou não?

---

## Como o diretor usa este arquivo

Ele **não é agenda**. O diretor lê o `direcoes.md` do lab que escolheu; este
arquivo existe para que ideias transversais não fiquem órfãs. Ao converter
qualquer item daqui em briefing ou proposta, o item passa a viver no
`direcoes.md` do lab correspondente e esta entrada vira ponteiro.
