---
id: CES-resultados-curve-profiles-2026-05-18
tipo_documento: avaliacao.relatorio_validacao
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
> - **origem legada:** `obsidian/labs/curvas_elipticas_schoof/resultados/resultados_curve_profiles_2026-05-18.md`
> - **digest da origem:** `fb036cd1fad64ed0…`
> - **o original declara:** *"Status: Resultado Experimental"* · *"Nivel de Rigor: R1"* · *"status: PASSOU para JS; PASSOU para reproducibilidade C++; INCONCLUSIVO para theta_eff nesta escala"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: schoof.js, schoof_fast.cpp, m2_schoof.cpp

---
# Resultado — Perfis de Curvas para Schoof/M2

## Autor
Guilherme Farias Lima

## Status
Resultado Experimental

## Nivel de Rigor
R1

## Hipotese
Se a curva `12528.a1` for adicionada como perfil nomeado, entao o laboratorio podera usa-la como baseline de zeros/L-function sem apagar os baselines `secp256k1_cm` e `generic_3_5`, porque o motor de Schoof ja recebe `(a,b,p)` e a troca segura deve ocorrer por selecao explicita de perfil.

## Predicao
Ao executar `schoof.js`, os tres perfis principais devem bater contra contagem direta de pontos nos primos de validacao:

- `secp256k1_cm`: `A=0`, `B=7`
- `generic_3_5`: `A=3`, `B=5`
- `lmfdb_12528a1`: `A=-387`, `B=2930`, `N=12528`

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: perfis nomeados preservam baselines CM/generico e adicionam 12528.a1 como baseline de zeros/L-function
arquivo_teorico: obsidian/labs/curvas_elipticas_schoof/LOG_PESQUISA.md
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/schoof.js
entrada: primos pequenos [13..97] e primos maiores [251..50021], com timing adicional ate p=100003
resultado_esperado: Schoof(a,b,p) == calcAp(a,b,p) para perfis nao singulares modulo p
resultado_obtido: JS passou; C++ compilou e rodou com WinLibs GCC 15.2.0; M2 em MAX_P=100000 ficou inconclusivo para theta por ter apenas 3 janelas nao vazias
status: PASSOU para JS; PASSOU para reproducibilidade C++; INCONCLUSIVO para theta_eff nesta escala
nivel_rigor: R1
observacoes: validacao JS executada com /mnt/c/nvm4w/nodejs/node.exe; C++ compilado via WinLibs em C:\Users\guilh\AppData\Local\Microsoft\WinGet\Packages\BrechtSanders.WinLibs.POSIX.UCRT_Microsoft.Winget.Source_8wekyb3d8bbwe\mingw64\bin\g++.exe
```

## Saida Relevante

```txt
secp256k1 CM: y^2=x^3+7: 17/17
generic non-CM: y^2=x^3+3x+5: 16/16
LMFDB 12528.a1: y^2=x^3-387x+2930: 16/16

Primos maiores:
secp256k1_cm: 9/9
generic_3_5: 9/9
lmfdb_12528a1: 9/9
Total: 27/27

Timing lmfdb_12528a1:
p=10007: Direto=28, Schoof=28
p=50021: Direto=-18, Schoof=-18
p=100003: Direto=176, Schoof=176
```

## Red Team

**Possivel contraexemplo:** substituir globalmente `secp256k1` por `12528.a1` destruiria testes que dependem de CM/Eisenstein.

**Risco de artefato:** baixo no JS para os primos testados, pois a comparacao usa contagem direta independente.

**Risco remanescente:** a execucao C++ foi relatada por Guilherme, mas nao reproduzida pelo agente neste ambiente por falta de compilador.

**Conclusao:** manter `12528.a1` como perfil padrao de zeros/L-function no laboratorio, nao como substituto universal da frente CM.

## Atualizacao C++ — Normalizacao Modular

**Problema:** `A=-387` e `B=2930` expuseram uma suposicao do C++ herdada dos casos curtos/positivos (`A=0,B=7` e `A=3,B=5`). Sem reduzir coeficientes antes da algebra polinomial, os polinomios podiam entrar com coeficientes negativos e provocar travamento em inversoes modulo `p`.

**Correcao:** normalizar coeficientes como `(x % p + p) % p` antes de construir o polinomio da curva e calcular o discriminante com `powmod(a,3,p)` / `powmod(b,2,p)`.

**Resultado relatado por Guilherme:**
- `schoof_fast.cpp`: imprimiu rapidamente os tracos para os primeiros primos e bateu com LMFDB em `p=5 -> a_p=-4`, `p=7 -> a_p=-2`, `p=11 -> a_p=-6`.
- `m2_schoof.cpp`: processou `100000` primos para o perfil `lmfdb_12528a1` em cerca de `75s`.

**Checagem do agente:** `schoof_fast.cpp` ja normaliza `a,b` dentro de `schoof`. O agente ajustou `m2_schoof.cpp` para passar `a,b` reduzidos a `schoof_ap`, mantendo discriminante e algebra polinomial consistentes. A validacao C++ foi reproduzida com WinLibs GCC 15.2.0.

## Validacao C++ Reproduzida

Compilador:

```txt
g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, built by Brecht Sanders, r7) 15.2.0
```

Comandos:

```bat
g++.exe -O2 -std=c++17 obsidian\labs\curvas_elipticas_schoof\codigo\schoof_fast.cpp -o obsidian\labs\curvas_elipticas_schoof\codigo\schoof_fast_validation.exe
obsidian\labs\curvas_elipticas_schoof\codigo\schoof_fast_validation.exe

g++.exe -O2 -std=c++17 obsidian\labs\curvas_elipticas_schoof\codigo\m2_schoof.cpp -o obsidian\labs\curvas_elipticas_schoof\codigo\m2_schoof_validation.exe
obsidian\labs\curvas_elipticas_schoof\codigo\m2_schoof_validation.exe lmfdb_12528a1
```

Saida-chave de `schoof_fast_validation.exe`:

```txt
Profile lmfdb_12528a1 (y^2=x^3-387x+2930)
  p=5 ap=-4
  p=7 ap=-2
  p=11 ap=-6
  p=13 ap=5
  ...
  p=97 ap=14
```

Saida-chave de `m2_schoof_validation.exe lmfdb_12528a1`:

```txt
Total: 9592 primes, S2=-21.66
Tempo a_p: 69.8s
Drift μ = -0.00225860 per primo

θ_eff GLOBAL (Detrended):
INCONCLUSIVO: apenas 3 janelas nao vazias; aumente MAX_P para estimar θ_eff.
```

## Anomalia Detectada

**Contexto:** execucao de `m2_schoof.cpp` em `MAX_P=100000`.

**O que era esperado:** validacao de reproducibilidade C++ e, se houvesse janelas suficientes, estimativa de `theta_eff`.

**O que foi observado:** a execucao passou, mas apenas 3 janelas M2 ficaram nao vazias; a versao anterior imprimia um `theta_eff=0.5` com CV gigantesco, que era artefato de escala insuficiente.

**Por que isso e estranho:** o valor `0.5` parecia teoricamente bonito, mas vinha do default do otimizador quando nao havia dados suficientes.

**Possiveis explicacoes:**
1. Escala insuficiente para janelas definidas.
2. Janelas fixas herdadas de runs maiores.
3. Fenomeno real ainda nao testado; nao interpretar nesta escala.

**Teste para distinguir bug de fenomeno:** aumentar `MAX_P` para preencher pelo menos 4 janelas nao vazias ou redefinir janelas para a escala `100000`.

**Nivel:** Anomalia significativa de interpretacao.

## Limitacoes

- Escala pequena/moderada no JS.
- `theta_eff` nao e valido em `MAX_P=100000`; a reproducibilidade C++ passou, mas a conclusao espectral exige escala maior ou janelas reparametrizadas.
- Este resultado e engenharia de reproducibilidade; nao promove novo claim matematico.

## Proximo Teste

Compilar:

```bash
g++ -O2 -std=c++17 obsidian/labs/curvas_elipticas_schoof/codigo/schoof_fast.cpp -o /tmp/schoof_fast && /tmp/schoof_fast
g++ -O2 -std=c++17 obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp -o /tmp/m2_schoof && /tmp/m2_schoof lmfdb_12528a1
```
