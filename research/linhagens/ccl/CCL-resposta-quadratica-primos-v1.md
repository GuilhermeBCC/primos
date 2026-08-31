---
id: CCL-resposta-quadratica-primos-v1
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/40_estrutura_natural/resposta_quadratica_primos_v1.md`
> - **digest da origem:** `a7b177f900bd11c6…`
> - **o original declara:** *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_resposta_quadratica_primos.py

---
# Resposta Quadratica dos Primos

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, apenas organizando, validando e documentando a medicao.  
> Versao: `v1`  
> Data: `2026-05-10`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/validar_resposta_quadratica_primos.py
```

Relatorio gerado:

```text
../../resultados/resposta_quadratica_primos_2026-05-10.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_resposta_quadratica_primos.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Hipotese validada

A descoberta testada foi:

```text
A estrutura dos primos nao e independente do fundo quadratico.
Primos proximos criam zonas de contaminacao quadratica ao seu redor.
A camada p^2 responde a distribuicao dos primos.
Essa resposta e previsivel por restricoes modulares, com erro abaixo de 1%.
```

Nesta validacao, a frase "erro abaixo de 1%" foi testada no nivel de massa total por janela. A leitura por microcelula tambem foi medida, mas ela depende do suporte de cada dominio.

---

## Modelo computacional

Para cada dominio `Q_M`, cada janela e cada primo `p`, o modelo mede a restricao:

```text
n = 0 mod p^2
```

Dentro de `U_M`, os numeros contaminados por `p^2` sao projetados para classes quadraticas:

```text
q(n) = n^2 mod M
```

Como `p` nao divide `M`, `p` e invertivel modulo `M`. Se `n = p^2 k`, entao:

```text
q(n) = (p^2 k)^2 mod M
q(n) = p^4 k^2 mod M
```

Assim, cada primo `p` cria uma resposta previsivel nas classes `Q_M` por multiplicacao modular por `p^4`.

O modelo combina essas respostas por produto de sobrevivencia:

```text
P(contaminado) = 1 - prod_p(1 - hit_p)
```

onde `hit_p` e a fracao da classe atingida pela restricao `p^2`.

---

## Protocolo

| parametro | valor |
|---|---:|
| limite | 30.000.000 |
| corte | 24.000 |
| bloco | 3.000.000 |
| janelas | 10 |
| dominios | `Q210`, `Q2310`, `Q30030` |
| camada observada | nao-squarefree em `U_M` |
| modelo | produto de sobrevivencia por restricoes `p^2` |
| controle | densidade plana esperada, sem resposta por classe |

---

## Resultado central

| dominio | classes Q | nao-sq observado | erro total modular medio | erro total modular max | erro celula modular medio | erro celula modular max | erro total plano medio | erro celula plano medio |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `Q210` | 6 | 207.764 | 0.000195 | 0.000463 | 0.002221 | 0.005066 | 0.000243 | 0.002823 |
| `Q2310` | 30 | 138.545 | 0.000317 | 0.000644 | 0.003961 | 0.005513 | 0.000668 | 0.012716 |
| `Q30030` | 180 | 94.424 | 0.000418 | 0.001023 | 0.010111 | 0.010686 | 0.000779 | 0.072663 |

---

## Resultado 1: erro total abaixo de 1%

O erro total maximo do modelo modular ficou abaixo de 1% nos tres dominios:

```text
Q210   erro total max = 0.000463
Q2310  erro total max = 0.000644
Q30030 erro total max = 0.001023
```

Em porcentagem:

```text
Q210   = 0.0463%
Q2310  = 0.0644%
Q30030 = 0.1023%
```

Isso valida a descoberta no nivel de massa por janela.

---

## Resultado 2: a resposta modular melhora a leitura por celula

O controle plano usa apenas a densidade media esperada da camada nao-squarefree. Ele nao modela a resposta de cada classe a cada `p^2`.

Comparacao no erro por celula:

```text
Q2310:
  modelo modular = 0.003961
  controle plano = 0.012716

Q30030:
  modelo modular = 0.010111
  controle plano = 0.072663
```

Em `Q2310`, o modelo modular reduz fortemente o erro por celula.  
Em `Q30030`, a reducao e maior ainda, mas o erro por celula fica perto de 1% porque ha 180 classes e menos suporte por classe.

---

## Resultado 3: Q2310 continua sendo o dominio de equilibrio

`Q210` tem poucas classes e por isso suaviza a resposta.

`Q30030` mostra microestrutura mais forte, mas a leitura por celula fica mais sensivel ao suporte.

`Q2310` fica no meio:

```text
30 classes;
erro total max = 0.0644%;
erro por celula medio = 0.3961%;
controle plano por celula = 1.2716%.
```

Isso reforca a decisao anterior:

```text
Q210  -> controle de fundo;
Q2310 -> dominio-base;
Q30030 -> lupa local.
```

---

## Impacto para a pesquisa

Esta validacao muda a leitura do fundo quadratico.

Antes, o fundo squarefree podia ser tratado como uma camada media. Agora, a medicao mostra que a camada `p^2` responde aos primos que a geram, e essa resposta aparece dentro dos dominios `Q_M`.

Assim:

```text
o fundo quadratico nao e apenas ruido;
ele carrega uma resposta modular previsivel aos primos p;
essa resposta deve ser controlada antes de interpretar residual dos primos.
```

Isso tambem explica por que `Q30030` amplia micro-assinaturas: ele aumenta a resolucao da resposta modular dos `p^2`, mas reduz suporte por celula.

---

## Decisao

A descoberta fica validada com esta formulacao:

```text
A camada p^2 responde as restricoes modulares criadas pelos primos.
No nivel de massa por janela, essa resposta e previsivel com erro abaixo de 1%.
Na leitura por celula, Q2310 e estavel e Q30030 deve ser tratado como lupa.
```

Nao se deve interpretar todo residual em `Q_M` como sinal primario dos primos antes de descontar essa resposta quadratica.

---

## Proxima frente

Criar uma versao corrigida do residual:

```text
residual_corrigido = observado_QM - resposta_quadratica_p2_prevista
```

E testar em:

```text
Q210;
Q2310;
Q30030.
```

A pergunta passa a ser:

```text
depois de remover a resposta previsivel da camada p^2,
ainda existe residual estavel especifico dos primos?
```

---

## Conclusao

A descoberta foi validada dentro da pesquisa de dominios primoriais amplos.

O resultado mais importante e:

```text
o fundo quadratico responde aos primos;
essa resposta e modular;
Q2310 e o melhor dominio para estudar a resposta com equilibrio;
Q30030 deve ser usado como lupa local da microestrutura.
```
