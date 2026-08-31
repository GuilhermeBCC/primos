---
id: PSQ-resultado-prova-rho-negativo
tipo_documento: formal.prova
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
> - **origem legada:** `obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_prova_rho_negativo.md`
> - **digest da origem:** `a24398c441f8e8fa…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `afirmacao_condicional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: prova_rho_negativo.cpp

---
# Resultado: PROVA — rho < 0 é Estrutural (Identidade Algébrica)
## Pesquisa de Guilherme Farias Lima
## Data: 14 de Maio de 2026 | Nível de Rigor: R4 (PROVA FORMAL)

---

## TEOREMA PROVADO

Para a decomposição de Vaughan Lambda = f + g:

<f,g> = -||g||^2 + sum_{p^a, a>=2} log(p)*g(p^a)

onde o segundo termo é 0.3% do primeiro.

Em particular: rho = -1/sqrt(r) + O(1/N), onde r = ||f||^2/||g||^2.

## MECANISMO DA PROVA

1. Para compostos n (Lambda(n)=0): f(n) = -g(n) EXATAMENTE (99.7% da soma)
2. Para primos p > U: g(p) = 0 EXATAMENTE (primos não têm decomposição bilinear)
3. Para primos p <= U: g(p) = 0 EXATAMENTE (p <= U é tratado no Tipo I)
4. Resta apenas: potências de primos p^a (a>=2) — O(sqrt(N)) termos = 0.3%

## CONSEQUÊNCIA PARA C_k

A interferência destrutiva (rho < 0) é INCONDICIONAL e INEVITÁVEL.
Não depende de GRH, PNT, ou qualquer conjectura.
É uma identidade algébrica da decomposição de Vaughan.

A fórmula rho = -1/sqrt(r) é verificada computacionalmente com erro < 0.002.

## Verificação (N=50000)

Fórmula rho ~ -1/sqrt(r) verificada para 6 valores de U com erro máximo 0.0018.
Contribuição nula de primos verificada com g(p) = 0 para todos os 5133 primos testados.

## Programa

| Programa | Função |
|---|---|
| `prova_rho_negativo.cpp` | Verificação algébrica completa |
