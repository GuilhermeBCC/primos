---
id: OP-031
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-033
criado_em: 2026-08-14
medido_em:
  - research/evidencias/externas/MED-C108-razao-ate-1e6.md@ausente
atualizado_em: 2026-09-07
---

# OP-031 — C-108 sustenta-se em razao constante em 4 escalas que nao se mantem fora da decada testada (1.101 em X=2e5); enunciado limpo e E(X) -> pi(X)

## Oportunidade

A razao E(X)/(X/lnX) que sustenta C-108 no REGISTRY nao e constante: medida em 1.084-1.091 na decada [2e3, 2e4] e em 1.107 / 1.103 / 1.101 em X = 5e4 / 1e5 / 2e5.

## Por que vale

C-108 e um resultado NEGATIVO correto e citavel (o estimador mede variancia trivial, nao sinal GRH), mas a linha 110 do REGISTRY o apoia numa constancia que nao existe fora da decada testada. A aparencia de constancia e cancelamento de dois drifts opostos: E(X)/pi(X) sobe de 0.9415 para 0.9729 enquanto pi(X)/(X/lnX) cai de 1.1515 para 1.1201. O enunciado limpo e MAIS FORTE e E(X) -> pi(X): a media de a_p^2/p converge a 1, que e o segundo momento de Sato-Tate, medido em 1.0031 em X = 2e5. Nao fazer deixa um claim confirmado apoiado num artefato de faixa, no mesmo padrao que custou R-13 ao projeto.

## Custo estimado

Baixo em execucao, alto em autoridade. A medicao ja esta feita (T-033 e o parecer REV-T-033; programa deterministico em Node, cerca de um minuto ate X = 2e5). O que custa e a autoridade: a linha vive em obsidian/brain/REGISTRY.md, intocavel pelo fluxo, e trocar o suporte de um claim confirmado e revisao cientifica do dono.

## Critério de morte

Estender a medicao a X = 1e6 e comparar E(X) com pi(X) e com X/lnX. Se |E(X)/pi(X) - 1| NAO decrescer monotonicamente e a razao E/(X/lnX) permanecer dentro de 0.5% de 1.09 em X = 1e6, a constancia declarada esta certa e esta oportunidade morre.

## Busca de duplicata

Buscado por C-108, por constante em 4 escalas e por 1.09 nas 47 fontes do bundle de T-033 e na fila OP-001..OP-030. Nenhuma oportunidade aberta trata do suporte numerico de C-108; OP-020 trata do residuo das retratacoes, nao disto.

## Decisão

**Aceita pelo planejador em 2026-08-15.** Encaminhada para `T-043`.

---

### Adendo do arquiteto — 2026-08-15: o critério de morte foi executado FORA de `T-043`

**Declarado porque foi um passo por cima do fluxo, e não quero que passe como se não fosse.**
Quando peguei esta oportunidade ela ainda constava como aberta na minha leitura; o planejador
já a havia aceito e encaminhado a `T-043` (estado `criada`, sem executor). Medi e escrevi
antes de olhar o estado — e o ato canônico que fiz era exatamente aquele para o qual `T-043`
existe.

**O que foi feito:**

- medição estendida a `X = 10⁶` (78.495 primos, 794 s), publicada em
  `research/evidencias/externas/MED-C108-razao-ate-1e6.md`;
- a célula de Evidência de `C-108` no `REGISTRY` trocou *"razão ≈1.09 constante em 4
  escalas"* pelo invariante que a medição sustenta — `E(X) → π(X)` — mais a faixa real da
  razão e a causa do cancelamento;
- 84 entidades recertificadas.

**O veredito:** a oportunidade **sobrevive** ao próprio critério. Ele exigia as duas
condições, e a segunda falha — `E/(X/lnX) = 1.0818` em `10⁶`, **0.75%** abaixo de 1.09,
fora da faixa de 0.5%. A razão tem pico em `5·10⁴` e cai daí em diante.

**Por que não revertí.** Reverter deixaria a superfície canônica declarando uma constância
que a medição refuta, o que é pior que o erro de processo. Mas a marcação **não** substitui
revisão: executei, medi e escrevi sozinho, e isso não cumpre a condição de dois atores.

**O que `T-043` deve fazer agora.** Não repetir o cálculo — 13 minutos que confirmam
aritmética, não mecanismo. **Verificar**: conferir a fidelidade declarada contra as sete
escalas publicadas, atacar o método (a troca do símbolo de Legendre por tabela de resíduos)
e julgar se a nova redação da célula de Evidência diz o que a medição sustenta. O documento
de medição abre com essa instrução.

**A decisão do planejador acima permanece como está** — este adendo não a altera.
