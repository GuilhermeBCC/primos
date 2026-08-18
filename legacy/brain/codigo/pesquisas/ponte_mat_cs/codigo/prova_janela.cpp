#include <iostream>
#include <vector>
#include <cmath>
#include <cstdint>

using namespace std;

// Retorna se é primo de forma clássica
bool isPrime(uint64_t n) {
    if (n < 2) return false;
    if (n < 4) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;
    for (uint64_t i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) return false;
    }
    return true;
}

// Verifica a "Lei da Sombra" / Janela
// Para N ser primo, toda onda p (até sqrt(N)) tem que ter "batido"
// em algum dos (p-1) números imediatamente anteriores a N.
bool checkShadowLaw(uint64_t N) {
    if (N < 2) return false;
    
    uint64_t limit = sqrt(N);
    
    // Gerar os primos até sqrt(N)
    vector<uint64_t> primes;
    for (uint64_t i = 2; i <= limit; i++) {
        if (isPrime(i)) primes.push_back(i);
    }
    
    // Para cada primo p, verificar se a onda bateu na janela (N-1) até (N - (p-1))
    for (uint64_t p : primes) {
        bool bateu_na_janela = false;
        
        uint64_t window_start = N - (p - 1); // final da janela (mais distante)
        uint64_t window_end = N - 1;         // inicio da janela (mais perto)
        
        for (uint64_t k = window_start; k <= window_end; k++) {
            if (k % p == 0) {
                bateu_na_janela = true;
                break;
            }
        }
        
        // Se alguma onda p NÃO bateu na janela, a Lei diz que N será múltiplo de p (composto)
        if (!bateu_na_janela) {
            return false; // N é composto
        }
    }
    
    // Se todas as ondas bateram em suas respectivas janelas, a Lei diz que N é primo
    return true; 
}

int main() {
    cout << "Iniciando prova empirica da Lei da Sombra (Janela de p-1)..." << endl;
    
    uint64_t test_limit = 1000000; // testar 1 milhão de números
    bool falhou = false;
    
    for (uint64_t n = 2; n <= test_limit; n++) {
        bool real_prime = isPrime(n);
        bool shadow_prime = checkShadowLaw(n);
        
        if (real_prime != shadow_prime) {
            cout << "FALHA ENCONTRADA no numero " << n << endl;
            falhou = true;
            break;
        }
    }
    
    if (!falhou) {
        cout << "SUCESSO ABSOLUTO! A Lei previu corretamente todos os primos e compostos ate " << test_limit << "." << endl;
    }
    
    return 0;
}
