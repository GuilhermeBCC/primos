---
id: CCL-hierarquia-natural-dominios-mistos-2026-05-10
tipo_documento: estudo.registro_execucao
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/hierarquia_natural_dominios_mistos_2026-05-10.md`
> - **digest da origem:** `f96139a59ef36dd5…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: cruzar_hierarquia_natural_dominios_mistos.py

---
# Hierarquia Natural Cruzada com Dominios Mistos

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.
> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.
> Validacao: `../codigos/cruzar_hierarquia_natural_dominios_mistos.py`

---

## Protocolo

- Limite: `10000000`.
- Corte: `24000`.
- Janela: `1000000`.
- Camadas: `primos`, `squarefree compostos`, `nao-squarefree`.
- Dominios naturais: `Q210`, `Q2310`.
- Dominios mistos: `M2310 quadratico_spf`, `M2310 q2 cofactor`, `M30030 q2 cofactor`.

## Comparativo

| dominio | tipo | modulo | celulas | primos | sq comps | nao-sq | TV primo/sq | TV primo/nao-sq | TV sq/nao-sq | residual TV | dist residual | cos medio | score estavel | contaminacao | mediana suporte |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Q210 natural | natural_q | 210 | 6 | 661911 | 1549181 | 69135 | 0.000404 | 0.000806 | 0.000518 | 0.000404 | 0.001928 | 0.224680 | 0.209667 | 1.280458 | 380038 |
| Q2310 natural | natural_q | 2310 | 30 | 661911 | 1364926 | 46097 | 0.001050 | 0.001817 | 0.001836 | 0.001050 | 0.006234 | 0.168055 | 0.168456 | 1.748228 | 69098 |
| M2310 quadratico spf | quadratico_spf | 2310 | 10775 | 661911 | 1364926 | 46097 | 0.968467 | 0.981158 | 0.423453 | 0.968467 | 0.078500 | 0.998696 | 12.337126 | 0.437240 | 34 |
| M2310 q2 cofactor | q2_cofactor | 2310 | 30 | 661911 | 1364926 | 46097 | 0.966437 | 0.965573 | 0.020849 | 0.966437 | 0.005699 | 0.999996 | 169.572910 | 0.021573 | 47042 |
| M30030 q2 cofactor | q2_cofactor | 30030 | 180 | 661911 | 1220146 | 31420 | 0.994104 | 0.993826 | 0.054683 | 0.994104 | 0.020534 | 0.999990 | 48.412907 | 0.055007 | 6980 |

## Classe 1 nos dominios q2 cofactor

| dominio | primos na classe 1 | sq comps na classe 1 | nao-sq na classe 1 | leitura |
|---|---:|---:|---:|---|
| M2310 q2 cofactor | 1.000000 | 0.033563 | 0.034427 | primos ficam ancorados porque `SPF(n)=n` para primo |
| M30030 q2 cofactor | 1.000000 | 0.005896 | 0.006174 | primos ficam ancorados porque `SPF(n)=n` para primo |

## Decisoes computacionais

- Controle natural mais comprimido: `Q210 natural`.
- Maior contraste misto bruto: `M30030 q2 cofactor`.
- Melhor contraste misto ajustado pela estabilidade: `M2310 q2 cofactor`.
- `q2 cofactor` separa muito bem primos porque usa `SPF`; essa leitura pertence a composicao/fatoracao, nao ao dominio natural puro.
- `quadratico_spf` tem suporte mais fragmentado e deve ser avaliado por estabilidade, nao apenas por TV acumulada.

## Conclusao

A hierarquia natural continua necessaria para controlar o fundo:

```text
Q210  -> controle de fundo
Q2310 -> dominio-base natural
Q30030 -> lupa local
```

Nos dominios mistos, o ganho mais forte vem de `q2 cofactor`, mas esse ganho nasce da informacao de `SPF`. Portanto, ele deve ser tratado como frente de composicao/fatoracao e nao como prova de que a estrutura natural pura dos primos foi isolada.

## Proxima acao

Treinar um classificador simples por celulas de `M2310 q2 cofactor` em uma janela e testar em janelas externas, mantendo `Q210` e `Q2310 natural` como controles de fundo.
