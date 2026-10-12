---
id: T-241.fontes-externas.codigo-git-extrato
tipo_documento: evidencia.saida_bruta
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: cientifico-T241-s1
tarefa_id: T-241
criado_em: 2026-10-12
atualizado_em: 2026-10-12
---
# Extrato congelado — dois scripts que so existem no git e varredura da arvore de 4dcad5c4

**FONTE, nao conclusao.** Gerado na etapa 0 de `T-241` por `research/tarefas/T-241/fontes-externas/extrato241.js`
(`git show` e `git grep` por `execFileSync`; Git `git version 2.47.1.windows.2`). Commit `4dcad5c430476578a5aa6779f8776a7ff8592e62` = pai por extenso de `329f324e` (que excluiu `legacy/`),
conferido com `git rev-parse 329f324e^`. Os dois scripts nao existem mais no disco; a recuperacao e `git show 4dcad5c430476578a5aa6779f8776a7ff8592e62:<caminho>`.

## 1. Procedencia (digests dos bytes brutos de `git show`; sem normalizar CRLF)

| id | caminho | blob git | bytes | sha256 | linhas |
|---|---|---|--:|---|--:|
| ORQ | `legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/orquestrador_transicao_fase.py` | `5e4d42ed91b2cacc94fbc3c1cb362a3028e5fe25` | 4946 | 524bd9a275c342f7b27ff6c4f04fe6ac0212b4368732dedfb1f0fe472d3be666 | 138 |
| SBM | `legacy/brain/codigo/pesquisas/primos_gaps/codigo/solver_bs_multi.py` | `e8ab5cfee94cd6c762044fcc2bc379c61d44c61b` | 3049 | 7d72bbcc2ee2b75662aa5a4e66a95abf448c3874b64c489823aa2a71d4a78c05 | 103 |
| LOG | `legacy/brain/pesquisas/complexidade_np_bacias_crt/LOG_PESQUISA.md` | `5e3d1573b1b432d61f4e480641c3b675eded890b` | 3370 | 5948495c2bdb9d95d6970d7b85d79726bc8316835567042419f5f7e8a85642d2 | 12 |

## 2. Texto dos arquivos

### ORQ — `legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/orquestrador_transicao_fase.py` (texto integral, 138 linhas)

```text
  1| import time
  2| import csv
  3| import os
  4| from ortools.sat.python import cp_model
  5| 
  6| def get_primes(limit):
  7|     """Gera números primos até o limite especificado usando divisão simples."""
  8|     primes = []
  9|     for i in range(2, limit + 1):
 10|         is_prime = True
 11|         for p in primes:
 12|             if p * p > i:
 13|                 break
 14|             if i % p == 0:
 15|                 is_prime = False
 16|                 break
 17|         if is_prime:
 18|             primes.append(i)
 19|     return primes
 20| 
 21| def solve_modular_covering(B, K, timeout_sec=600):
 22|     """
 23|     Resolve o problema da Cobertura Modular (Bacias CRT).
 24|     Verifica se é possível escolher fases phi_p para p <= B 
 25|     tal que toda posição t em [0, K-1] satisfaça t % p == phi_p para algum p.
 26|     """
 27|     primes = get_primes(B)
 28|     model = cp_model.CpModel()
 29|     
 30|     # Variáveis de Decisão: phi_p em [0, p-1]
 31|     phi = {}
 32|     for p in primes:
 33|         phi[p] = model.NewIntVar(0, p - 1, f'phi_{p}')
 34|         
 35|     # Restrições de Cobertura
 36|     # Para toda posição t na janela alvo K, pelo menos um primo deve cobri-la.
 37|     for t in range(K):
 38|         t_covered_vars = []
 39|         for p in primes:
 40|             # b_tp = 1 implica que phi_p == t % p
 41|             b = model.NewBoolVar(f'cov_{t}_{p}')
 42|             target_rem = t % p
 43|             model.Add(phi[p] == target_rem).OnlyEnforceIf(b)
 44|             t_covered_vars.append(b)
 45|             
 46|         # Pelo menos uma variável boolean deve ser verdadeira (t deve ser coberto)
 47|         model.AddBoolOr(t_covered_vars)
 48| 
 49|     # Configuração do Solver
 50|     solver = cp_model.CpSolver()
 51|     solver.parameters.max_time_in_seconds = timeout_sec
 52|     
 53|     # Desativa logs internos para saída mais limpa
 54|     solver.parameters.log_search_progress = False
 55|     
 56|     # Opcional: Symmetry Breaking ou Heurísticas Específicas do or-tools
 57|     # solver.parameters.search_branching = cp_model.PORTFOLIO_SEARCH
 58| 
 59|     status_code = solver.Solve(model)
 60|     
 61|     # Captura métricas críticas da Transição de Fase
 62|     branches = solver.NumBranches()
 63|     wall_time = solver.WallTime()
 64|     
 65|     if status_code == cp_model.OPTIMAL or status_code == cp_model.FEASIBLE:
 66|         status = "SAT"
 67|     elif status_code == cp_model.INFEASIBLE:
 68|         status = "UNSAT"
 69|     else:
 70|         status = "TIMEOUT"
 71|         
 72|     return status, wall_time, branches
 73| 
 74| def map_phase_transition(B, start_K=None):
 75|     """
 76|     Mapeia progressivamente a dificuldade computacional iterando K até atingir UNSAT ou TIMEOUT.
 77|     """
 78|     if start_K is None:
 79|         start_K = B  # Estimativa conservadora inicial
 80|         
 81|     K = start_K
 82|     print(f"\n==========================================")
 83|     print(f" Mapeando Transição de Fase para B = {B}")
 84|     print(f"==========================================")
 85|     
 86|     # Diretório para salvar dados granulares
 87|     os.makedirs("dados", exist_ok=True)
 88|     csv_file = os.path.join("dados", f"curva_transicao_B{B}.csv")
 89|     file_exists = os.path.isfile(csv_file)
 90|     
 91|     with open(csv_file, mode='a', newline='') as f:
 92|         writer = csv.writer(f)
 93|         if not file_exists:
 94|             writer.writerow(["B", "K", "Status", "Tempo_Segundos", "Nos_Avaliados"])
 95|             
 96|         while True:
 97|             status, wall_time, branches = solve_modular_covering(B, K, timeout_sec=1200) # Timeout 20 min
 98|             
 99|             # Formatação do console baseada no tempo para destacar o pico exponencial
100|             time_str = f"{wall_time:7.3f}s"
101|             if wall_time > 10.0:
102|                 time_str = f"[!] {time_str}"
103|             elif wall_time > 1.0:
104|                 time_str = f"[*] {time_str}"
105|                 
106|             print(f"[B={B:03d}] K={K:03d} | {status:<7} | {time_str} | Nós (Branches): {branches}")
107|             
108|             writer.writerow([B, K, status, f"{wall_time:.4f}", branches])
109|             f.flush()
110|             
111|             # Se for UNSAT, encontramos a Muralha Combinatória exata (Jacobsthal maxificado)
112|             if status == "UNSAT":
113|                 print(f"\n>>> TRANSIÇÃO DE FASE CONCLUÍDA <<<")
114|                 print(f"Limite Combinatório Matemático para B={B} é K_crit = {K - 1}\n")
115|                 break
116|                 
117|             # Se for TIMEOUT, encontramos a Muralha Computacional (exponencialidade)
118|             if status == "TIMEOUT":
119|                 print(f"\n>>> MURALHA COMPUTACIONAL ATINGIDA <<<")
120|                 print(f"O solver falhou por Timeout no K={K}.\n")
121|                 break
122|                 
123|             K += 1
124| 
125| if __name__ == "__main__":
126|     # Testando limites maiores para mapear o Abismo (Muralha NP)
127|     # Formato: (Limite_B, Start_K calibrado para não começar no UNSAT)
128|     limites_testes = [
129|         (43, 70),
130|         (47, 80),
131|         (53, 90),
132|         (71, 140),
133|         (97, 240)
134|     ]
135|     
136|     print("Iniciando Orquestrador de Transição de Fase NP/CRT (Escala Abissal)...")
137|     for b_test, start_k in limites_testes:
138|         map_phase_transition(b_test, start_K=start_k)
```

### SBM — `legacy/brain/codigo/pesquisas/primos_gaps/codigo/solver_bs_multi.py` (texto integral, 103 linhas)

```text
  1| import time
  2| import sys
  3| from ortools.sat.python import cp_model
  4| 
  5| def get_primes(max_prime):
  6|     def is_prime(n):
  7|         if n < 2: return False
  8|         if n < 4: return True
  9|         if n % 2 == 0 or n % 3 == 0: return False
 10|         i = 5
 11|         while i * i <= n:
 12|             if n % i == 0 or n % (i + 2) == 0: return False
 13|             i += 6
 14|         return True
 15|     return [p for p in range(2, max_prime + 1) if is_prime(p)]
 16| 
 17| def run_cp_sat(B, K, timeout_sec=600):
 18|     primes = get_primes(B)
 19|     model = cp_model.CpModel()
 20|     
 21|     x = {}
 22|     for p in primes:
 23|         x[p] = [model.NewBoolVar(f'x_{p}_{r}') for r in range(p)]
 24|         model.AddExactlyOne(x[p])
 25|     
 26|     # Symmetry breaking: fix phi_2 = 0
 27|     model.Add(x[2][0] == 1)
 28|     
 29|     for t in range(K):
 30|         coverage_cond = []
 31|         for p in primes:
 32|             r = t % p
 33|             coverage_cond.append(x[p][r])
 34|         model.Add(sum(coverage_cond) >= 1)
 35|         
 36|     solver = cp_model.CpSolver()
 37|     solver.parameters.num_search_workers = 8
 38|     solver.parameters.max_time_in_seconds = timeout_sec
 39|     
 40|     start_time = time.time()
 41|     status = solver.Solve(model)
 42|     elapsed = time.time() - start_time
 43|     
 44|     if status in (cp_model.OPTIMAL, cp_model.FEASIBLE):
 45|         return "SAT", elapsed
 46|     elif status == cp_model.INFEASIBLE:
 47|         return "UNSAT", elapsed
 48|     else:
 49|         return "TIMEOUT", elapsed
 50| 
 51| def find_k_crit(B, k_min, k_max, timeout_sec=600):
 52|     print(f"\n=========================================")
 53|     print(f"=== Buscando K_crit para B={B} ===")
 54|     print(f"=== Range inicial: [{k_min}, {k_max}] ===")
 55|     print(f"=========================================\n")
 56|     
 57|     best_sat = k_min
 58|     best_unsat = k_max
 59|     
 60|     while best_unsat - best_sat > 1:
 61|         K = (best_sat + best_unsat) // 2
 62|         print(f"Testando K = {K} (Range: {best_sat}..{best_unsat})...")
 63|         
 64|         result, elapsed = run_cp_sat(B, K, timeout_sec)
 65|         print(f"  -> Resultado: {result} em {elapsed:.1f}s")
 66|         
 67|         if result == "SAT":
 68|             best_sat = K
 69|         elif result == "UNSAT":
 70|             best_unsat = K
 71|         else:
 72|             print(f"  -> TIMEOUT! Aumente o tempo limite ou ajuste a busca.")
 73|             return None
 74|             
 75|     print(f"\n>>> CONCLUIDO: Para B={B}, o K_crit = {best_sat}")
 76|     print(f">>> SAT em {best_sat}, UNSAT em {best_unsat}\n")
 77|     return best_sat
 78| 
 79| if __name__ == "__main__":
 80|     # Testar B=101, 103, 107, 109
 81|     
 82|     # K_crit aproximado = 0.43 * pi(B)^2
 83|     # pi(101)=26 -> 0.43*26^2 = 290
 84|     # pi(103)=27 -> 0.43*27^2 = 313
 85|     # pi(107)=28 -> 0.43*28^2 = 337
 86|     # pi(109)=29 -> 0.43*29^2 = 361
 87|     
 88|     targets = [
 89|         (101, 280, 305),
 90|         (103, 300, 325),
 91|         (107, 325, 350),
 92|         (109, 345, 375)
 93|     ]
 94|     
 95|     resultados = []
 96|     
 97|     for B, k_min, k_max in targets:
 98|         k_crit = find_k_crit(B, k_min, k_max, timeout_sec=300)
 99|         resultados.append((B, k_crit))
100|         
101|     print("RESUMO DOS K_CRIT ENCONTRADOS:")
102|     for B, k_crit in resultados:
103|         print(f"B={B}: K_crit = {k_crit}")
```

### LOG — `legacy/brain/pesquisas/complexidade_np_bacias_crt/LOG_PESQUISA.md` (texto integral, 12 linhas)

```text
 1| # Log de Pesquisa: Complexidade NP e Transições de Fase em Bacias CRT
 2| 
 3| | Data | Evento/Avanço | Status |
 4| | :--- | :--- | :--- |
 5| | 2026-05-13 | **Início da Pesquisa e Fase 1:** Estruturação da pasta `complexidade_np_bacias_crt`. Coleta dos dados do pico de dificuldade. Transição de Fase termodinâmica mapeada com sucesso (explosão de nós no CP-SAT) para os limites até B=97. | Concluído |
 6| | 2026-05-13 | **Fase 2 (A Constante de Colapso):** Consolidação dos dados dos CSVs. Descoberta espetacular de que o limite de Jacobsthal (Transição SAT->UNSAT) se comporta como $K_{crit} \approx 0.43 \cdot \pi(B)^2$, confirmando empiricamente que a transição de fase NP Primorial é quadrática e validando os limites teóricos de Iwaniec. Preprint LaTeX atualizado com a Tabela 1. | Concluído |
 7| | 2026-05-13 | **Fase 3 (Termodinâmica da Fronteira):** Integração dos scripts originais de fragilidade ao CP-SAT. Constatou-se que o E_R (Excesso de Redundância) permanece cravado em zero, forçando oscilações caóticas na fragilidade até a exaustão matemática das permutações no K_crit. O artigo foi expandido e as Fases 1-3 estão 100% materializadas. | Concluído |
 8| | 2026-05-14 | **Correção Crítica:** Identificados 3 valores errados de K_crit (B=23,29,31) causados por bug no start_K do orquestrador original (iniciava acima da fronteira UNSAT). Re-coletados todos os dados com validação cruzada contra OEIS A048670. 11/11 valores agora corretos. | Concluído |
 9| | 2026-05-14 | **Contagem Exata de Soluções:** Desenvolvido enumerador bitmask com pruning. Descoberta: no ponto $K_{crit}$, existem exatamente $\mathcal{N}=2$ soluções para B=13,17,19 e $\mathcal{N}=12$ para B=23. O colapso de soluções é monótono e acelerado. | Concluído |
10| | 2026-05-14 | **Degenerescência Algébrica (Resultado Principal):** Extração e análise das 12 soluções de B=23. A estrutura do grupo de simetria no ponto crítico decompõe-se como $\mathbb{Z}_2 \times \mathbb{Z}_3 \times \mathbb{Z}_2$. Primos pequenos ficam rigidamente travados; primos grandes retêm liberdade combinatória organizada como produto direto de grupos cíclicos. Este resultado é novo na literatura. Artigo LaTeX atualizado com Seção 6 completa. | Concluído |
11| | 2026-05-14 | **Extensão B=29 (C otimizado):** Enumerador C com pruning bitmask resolveu 6.47 bilhões de configurações em ~60s. Resultado: $\mathcal{N}(K_{crit}=45) = 2$, confirmando que $\mathbb{Z}_2$ é a simetria **dominante** (4/5 casos). O caso $n=9$ ($\mathcal{N}=12$) é anomalia localizada. Delta entre as 2 soluções segue o padrão universal $(\Delta_{n-1}, \Delta_n) = (p_{n-1}-2, 2)$. Artigo atualizado com Tabela 5 (5 linhas) e 3 subseções de simetria. | Concluído |
12| | 2026-05-14 | **Peer Review Interno + Reescrita Completa:** Simulação de referee identificou 10 problemas (4 sérios): (W1) $\mathbb{Z}_2$ apresentado como fato sem prova, (W2) $E_R\approx0$ é trivialmente verdadeiro, (W3) confusão solver/complexidade, (W4) fragilidade solver-dependente. Artigo completamente reescrito: novo título focado na degenerescência algébrica, resultado principal movido para Seção 4, conjecturas formais, $E_R$ re-enquadrado, bibliography expandida (9 refs incluindo Ford-Green-Konyagin-Maynard-Tao 2018), data availability statement, tabela 1 preenchida (n=9,10,11). | Concluído |
```

## 3. Varredura da arvore do commit (denominador e controles)

- motor: `git grep` do git version 2.47.1.windows.2; `-E` sem `-i` e sem `-F`.
- denominador: 13512 caminhos na arvore (`git ls-tree -r --name-only`); 13016 arquivos de texto (`git grep -I -l -E ""`, que casa toda linha de arquivo nao vazio e nao binario). Binarios ficam fora de `-I`.
- controle positivo S2 (reencontrou `timeout_sec=1200` na l.97 do orquestrador): SIM
- controle positivo S2 (reencontrou `timeout_sec=300` na l.98 de `solver_bs_multi.py`): SIM

### S2 limite de tempo em codigo (.py) de toda a arvore

- comando: `git grep -n -I -E "timeout_sec|max_time_in_seconds|time_limit" 4dcad5c430476578a5aa6779f8776a7ff8592e62 -- *.py`
- linhas devolvidas: 8

```
legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/orquestrador_transicao_fase.py:21:def solve_modular_covering(B, K, timeout_sec=600):
legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/orquestrador_transicao_fase.py:51:    solver.parameters.max_time_in_seconds = timeout_sec
legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/orquestrador_transicao_fase.py:97:            status, wall_time, branches = solve_modular_covering(B, K, timeout_sec=1200) # Timeout 20 min
legacy/brain/codigo/pesquisas/primos_gaps/codigo/solver_bs_multi.py:17:def run_cp_sat(B, K, timeout_sec=600):
legacy/brain/codigo/pesquisas/primos_gaps/codigo/solver_bs_multi.py:38:    solver.parameters.max_time_in_seconds = timeout_sec
legacy/brain/codigo/pesquisas/primos_gaps/codigo/solver_bs_multi.py:51:def find_k_crit(B, k_min, k_max, timeout_sec=600):
legacy/brain/codigo/pesquisas/primos_gaps/codigo/solver_bs_multi.py:64:        result, elapsed = run_cp_sat(B, K, timeout_sec)
legacy/brain/codigo/pesquisas/primos_gaps/codigo/solver_bs_multi.py:98:        k_crit = find_k_crit(B, k_min, k_max, timeout_sec=300)
```

### S3 horas/14400 em codigo (.py/.sh/.cpp/.js) sob legacy/brain/codigo

- comando: `git grep -n -I -E "14400|\b4 ?h\b|4~hours|4 horas|quatro horas|hours" 4dcad5c430476578a5aa6779f8776a7ff8592e62 -- legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt legacy/brain/codigo/pesquisas/primos_gaps`
- linhas devolvidas: 0

### S4 CP-SAT/ortools em qualquer arquivo de codigo sob legacy/brain/codigo

- comando: `git grep -n -I -E "ortools|CpSolver|cp_model" 4dcad5c430476578a5aa6779f8776a7ff8592e62 -- legacy/brain/codigo`
- linhas devolvidas: 11

```
legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/orquestrador_transicao_fase.py:4:from ortools.sat.python import cp_model
legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/orquestrador_transicao_fase.py:28:    model = cp_model.CpModel()
legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/orquestrador_transicao_fase.py:50:    solver = cp_model.CpSolver()
legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/orquestrador_transicao_fase.py:57:    # solver.parameters.search_branching = cp_model.PORTFOLIO_SEARCH
legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/orquestrador_transicao_fase.py:65:    if status_code == cp_model.OPTIMAL or status_code == cp_model.FEASIBLE:
legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/orquestrador_transicao_fase.py:67:    elif status_code == cp_model.INFEASIBLE:
legacy/brain/codigo/pesquisas/primos_gaps/codigo/solver_bs_multi.py:3:from ortools.sat.python import cp_model
legacy/brain/codigo/pesquisas/primos_gaps/codigo/solver_bs_multi.py:19:    model = cp_model.CpModel()
legacy/brain/codigo/pesquisas/primos_gaps/codigo/solver_bs_multi.py:36:    solver = cp_model.CpSolver()
legacy/brain/codigo/pesquisas/primos_gaps/codigo/solver_bs_multi.py:44:    if status in (cp_model.OPTIMAL, cp_model.FEASIBLE):
legacy/brain/codigo/pesquisas/primos_gaps/codigo/solver_bs_multi.py:46:    elif status == cp_model.INFEASIBLE:
```

### S5 curva_transicao ou curva de transicao citada em texto

- comando: `git grep -n -I -E "curva_transicao|dados/curva" 4dcad5c430476578a5aa6779f8776a7ff8592e62 -- legacy fontes-legadas artigos`
- linhas devolvidas: 1

```
legacy/brain/codigo/pesquisas/complexidade_np_bacias_crt/codigo/orquestrador_transicao_fase.py:88:    csv_file = os.path.join("dados", f"curva_transicao_B{B}.csv")
```

### S1 caminhos de possiveis registros de execucao (CSV, log, saida, resultado) sob as pastas dos dois labs

- criterio: caminho casa `(curva_transicao|\.csv$|\.log$|\.out$|saida|resultado)` E casa `(complexidade_np_bacias_crt|primos_gaps|bacias)` (sem distincao de caixa).
- controle positivo do instrumento: 1441 caminhos da arvore inteira casam o primeiro padrao (ex.: artigos/10_rh_primorial_obstructions/experiments/exp03_spectral_resultado.md) e 38 casam o segundo (ex.: artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex); a interseccao e vazia
- caminhos devolvidos: 0

