---
id: CCL-relacao-dominios-primoriais-v2-com-amplos-v1
tipo_documento: governanca.decisao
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/relacao_dominios_primoriais_v2_com_amplos_v1.md`
> - **digest da origem:** `7c61d625cb47fd9e…`
> - **o original declara:** *"Status:"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
# Relacao entre dominios_primoriais_v2 e dominios_primoriais_amplos

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.  
> Assistencia tecnica: Codex, apenas organizando, validando e documentando a relacao.  
> Versao: `v1`  
> Data: `2026-05-09`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/relacionar_dominios_primoriais_v2.py
```

Relatorio gerado:

```text
../../resultados/relacao_dominios_primoriais_v2_2026-05-09.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/relacionar_dominios_primoriais_v2.py
```

Status:

```text
Passou e gerou relatorio.
```

---

## Relacao central

As duas pesquisas nao competem. Elas estao em camadas diferentes.

```text
dominios_primoriais_v2:
  teoria mecanica da roda, do vazio primorial, da zona segura,
  dos intrusos, da bridge e do bootstrap.

dominios_primoriais_amplos:
  teoria de leitura dos dominios: quais projecoes revelam fundo natural,
  fronteira composicional e controles operacionais.
```

Em termos simples:

```text
dominios_primoriais_v2 constroi o territorio.
dominios_primoriais_amplos mede quais mapas desse territorio sao uteis.
```

---

## Mapa de continuidade

| conceito em `dominios_primoriais_v2` | papel na teoria antiga | papel na pesquisa atual |
|---|---|---|
| roda primorial | fornece o universo de candidatos coprimos | `Q2310` mede a geometria natural dentro desse universo |
| zona segura | explica onde a roda basta para garantir primalidade | separa estrutura garantida de efeitos estatisticos posteriores |
| intrusos | explicam compostos que entram no vazio primorial | viram populacao de composicao analisada por `SPF/cofactor` |
| bridge | reduz verificacao usando intrusos ja conhecidos | conecta teoria mecanica a controles operacionais |
| bootstrap | mostra auto-suficiencia da cascata primorial | justifica estudar dominios vizinhos e projecoes |
| DNA primorial | registra dependencias entre bases | vira protocolo de projecao `Q30 <- Q210 <- Q2310 <- Q30030` |

---

## O que a pesquisa atual acrescentou

`dominios_primoriais_v2` ja explicava:

```text
como o dominio primorial nasce;
como os candidatos sao preservados por translacao;
onde aparece o primeiro lixo;
como intrusos entram;
por que a bridge reduz verificacoes;
por que a cascata e auto-suficiente.
```

A pesquisa atual acrescentou uma leitura estatistica e composicional:

```text
Q2310:
  melhor base natural para observar primos sem fatoracao.

squarefree/nao-squarefree:
  separador de fundo do vazio primorial.

Q30030:
  lupa local, nao dominio-base.

M2310 q2 cofactor:
  explicacao da fronteira zeta(3).

M2310 quadratico_spf:
  controle operacional quando SPF ja esta disponivel.
```

---

## Reinterpretacao dos intrusos

Na teoria antiga, intrusos eram os primos fora da base que ainda conseguem gerar compostos dentro do dominio.

Na pesquisa atual, esses compostos intra-vazio passam a ser separados por camadas:

```text
primos;
squarefree compostos;
nao-squarefree;
Omega=1 herdado;
Omega=2 proprio.
```

Essa separacao muda a pergunta:

```text
Antes:
  como remover ou controlar o lixo dentro do vazio?

Agora:
  que tipo de estrutura o lixo revela sobre o dominio?
```

Assim, os intrusos deixam de ser apenas custo de verificacao. Eles viram material de leitura para entender composicao e fronteiras.

---

## Reinterpretacao da bridge

Na teoria antiga, a bridge era uma economia:

```text
testar apenas contra intrusos ja conhecidos.
```

Na pesquisa atual, a bridge tambem aponta para uma regra de desenho:

```text
nao abrir um dominio fino sem suporte;
usar o dominio anterior como base;
usar o dominio seguinte como lupa.
```

Isso e exatamente o que apareceu em:

```text
Q2310 como base;
Q30030 como lupa.
```

A bridge mecanica virou uma bridge estatistica entre resolucao e suporte.

---

## Reinterpretacao do DNA primorial

O `DNA primorial` antigo registrava dependencias entre bases.

A pesquisa atual transformou isso em protocolo de projecao:

```text
Q30 <- Q210 <- Q2310 <- Q30030
```

O teste do residual mostrou que a projecao e coerente, mas o detalhe fino cancela:

```text
Q30030 -> Q2310 retém cerca de 24,97%;
Q30030 -> Q30 retém cerca de 3,66%.
```

Logo, a cascata continua valida, mas a leitura correta e:

```text
dominios maiores aumentam resolucao;
dominios maiores tambem perdem suporte;
parte do detalhe fino nao sobrevive a projecao.
```

---

## Relacao com zeta(3)

`dominios_primoriais_v2` nao separava explicitamente a camada `zeta(3)`.

A pesquisa atual mostrou que, nessa camada:

```text
Omega=1 herdado:
  cofactor = 1

Omega=2 proprio:
  cofactor != 1
```

Por isso:

```text
M2310 q2 cofactor explica a fronteira;
M2310 quadratico_spf opera como controle;
Q2310 continua sendo a base natural, mas nao explica sozinho zeta(3).
```

---

## Conclusao

A relacao entre as duas pesquisas pode ser resumida assim:

```text
dominios_primoriais_v2:
  engenharia do territorio primorial.

dominios_primoriais_amplos:
  cartografia dos comportamentos dentro desse territorio.
```

O primeiro documento responde:

```text
como o vazio primorial se forma?
como ele se propaga?
onde entram os intrusos?
como reduzir verificacoes?
```

A pesquisa atual responde:

```text
qual projecao revela melhor o fundo natural?
qual separa composicao?
qual dominio tem suporte suficiente?
qual dominio deve ser base e qual deve ser lupa?
```

Portanto, a pesquisa atual nao substitui `dominios_primoriais_v2`. Ela o amplia:

```text
da construcao dos candidatos
para a leitura dos dominios internos dos candidatos.
```

