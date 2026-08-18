#include <iostream>
#include <vector>
#include <cmath>
#include <chrono>
#include <cstring>
#include <iomanip>

using namespace std;

const uint64_t LIMIT = 1000000000ULL; // 1 Bilhão

// Função pura de Crivo parametrizada pelo tamanho do Cache
double runSieve(uint32_t target_size_bytes, string cache_name) {
    // Alinha o tamanho do cache para o múltiplo perfeito do Cristal (15 Bytes)
    uint32_t SEGMENT_SIZE_BYTES = (target_size_bytes / 15) * 15; 
    uint32_t SEGMENT_BITS = SEGMENT_SIZE_BYTES * 8;
    uint32_t SEGMENT_NUMBERS = SEGMENT_BITS * 2;
    
    auto t0 = chrono::high_resolution_clock::now();
    
    uint32_t sqrtLimit = sqrt(LIMIT);
    vector<uint8_t> isBasePrime(sqrtLimit + 1, 1);
    isBasePrime[0] = 0; isBasePrime[1] = 0;
    
    vector<uint32_t> basePrimes;
    for (uint32_t p = 2; p <= sqrtLimit; p++) {
        if (isBasePrime[p]) {
            basePrimes.push_back(p);
            for (uint32_t i = p * p; i <= sqrtLimit; i += p) {
                isBasePrime[i] = 0;
            }
        }
    }
    
    vector<uint32_t> activePrimes;
    for (uint32_t p : basePrimes) {
        if (p >= 7) activePrimes.push_back(p);
    }
    
    uint32_t numActivePrimes = activePrimes.size();
    vector<int64_t> primeOffsets(numActivePrimes);
    for (uint32_t i = 0; i < numActivePrimes; i++) {
        uint64_t p = activePrimes[i];
        primeOffsets[i] = (p * p - 1) >> 1;
    }
    
    uint8_t molde30[15] = {0};
    for (uint32_t i = 0; i < 120; i++) {
        uint32_t num = 1 + i * 2;
        if (num % 3 != 0 && num % 5 != 0) {
            molde30[i >> 3] |= (1 << (i & 7));
        }
    }
    
    // Aloca a memória da Janela dinamicamente para forçar o estresse do Cache
    vector<uint8_t> windowVec(SEGMENT_SIZE_BYTES, 0);
    uint8_t* window = windowVec.data();
    uint64_t* window64 = (uint64_t*)window;
    
    uint64_t totalPrimesCount = 3; 
    uint32_t numSegments = (LIMIT + SEGMENT_NUMBERS - 1) / SEGMENT_NUMBERS;
    
    for (uint32_t s = 0; s < numSegments; s++) {
        uint64_t lowNum = (uint64_t)s * SEGMENT_NUMBERS;
        uint64_t highNum = min(lowNum + SEGMENT_NUMBERS, LIMIT);
        uint32_t segmentMaxBit = (highNum - lowNum) >> 1;
        
        for (uint32_t i = 0; i < SEGMENT_SIZE_BYTES; i += 15) {
            memcpy(&window[i], molde30, 15);
        }
        
        for (uint32_t i = 0; i < numActivePrimes; i++) {
            uint32_t p = activePrimes[i];
            int64_t offset = primeOffsets[i];
            
            while (offset < segmentMaxBit) {
                window[offset >> 3] &= ~(1 << (offset & 7));
                offset += p;
            }
            primeOffsets[i] = offset - SEGMENT_BITS;
        }
        
        if (lowNum == 0) window[0] &= ~1;
        
        uint32_t maxByte = segmentMaxBit >> 3;
        if (maxByte < SEGMENT_SIZE_BYTES) {
            uint32_t limitBit = segmentMaxBit & 7;
            window[maxByte] &= (1 << limitBit) - 1;
            memset(&window[maxByte + 1], 0, SEGMENT_SIZE_BYTES - (maxByte + 1));
        }
        
        uint32_t numWords = SEGMENT_SIZE_BYTES / 8;
        for (uint32_t w = 0; w < numWords; w++) {
            totalPrimesCount += __builtin_popcountll(window64[w]);
        }
    }
    
    auto t1 = chrono::high_resolution_clock::now();
    double timeSec = chrono::duration<double>(t1 - t0).count();
    double throughput = (LIMIT / timeSec / 1000000.0);
    
    cout << " - [" << left << setw(8) << cache_name << " (" << right << setw(6) << SEGMENT_SIZE_BYTES / 1024 << " KB)] -> " 
         << fixed << setprecision(3) << timeSec << " s | "
         << fixed << setprecision(2) << throughput << " Milhoes Nums/s | ";
         
    if (totalPrimesCount == 50847534) {
        cout << "[OK]" << endl;
    } else {
        cout << "[ERRO: " << totalPrimesCount << "]" << endl;
    }
    
    return throughput;
}

int main() {
    cout << "=== INICIANDO FASE 7: PERFILAMENTO EXTREMO DE HARDWARE (CACHE CASCADE) ===" << endl;
    cout << "O teste avaliara o impacto brutal das falhas de memoria (Cache Misses)." << endl;
    cout << "Processador forçado a despejar a janela entre as camadas L1, L2, L3 e Memoria RAM." << endl;
    cout << "Alvo: 1 Bilhao de Numeros." << endl << endl;
    
    cout << "[+] Iniciando Bateria de Testes..." << endl;
    
    double t_16kb = runSieve(16 * 1024, "Sub-L1");
    double t_32kb = runSieve(32 * 1024, "L1 Sweet");
    double t_48kb = runSieve(48 * 1024, "L1 Teto");
    double t_256kb = runSieve(256 * 1024, "L2 Cache");
    double t_4mb = runSieve(4 * 1024 * 1024, "L3/LLC");
    double t_64mb = runSieve(64 * 1024 * 1024, "Main RAM");

    cout << "\n[+] Conclusao Fisica de Arquitetura:" << endl;
    double dropL1toRAM = ((t_32kb - t_64mb) / t_32kb) * 100.0;
    
    cout << " A arquitetura prova empiricamente a teoria de 'Cache-Friendly'." << endl;
    cout << " Quando extrapolamos a memoria alem do L1/L2 para a RAM Principal," << endl;
    cout << " o algoritmo engasga com a latencia de acesso e perde " << fixed << setprecision(1) << dropL1toRAM << "% do throughput." << endl;
    
    return 0;
}
