#include <iostream>
#include <vector>
#include <cmath>
#include <chrono>
#include <cstring>
#include <iomanip>

using namespace std;

const uint64_t LIMIT = 1000000000ULL; // 1 Bilhão
const uint32_t SEGMENT_SIZE_BYTES = 32760; // Múltiplo perfeito de 15 Bytes
const uint32_t SEGMENT_BITS = SEGMENT_SIZE_BYTES * 8;
const uint32_t SEGMENT_NUMBERS = SEGMENT_BITS * 2;

int main() {
    cout << "=== INICIANDO FASE 6: MOTOR V1 EM C++ NATIVO ===" << endl;
    cout << "- Limite Alvo: " << LIMIT << endl;
    cout << "- Janela de Memoria: " << SEGMENT_SIZE_BYTES / 1024.0 << " KB" << endl;
    
    auto t0 = chrono::high_resolution_clock::now();
    
    // 1. Gerar os Primos Base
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
    
    // Usando buffer de 64-bits para garantir alinhamento para popcount
    uint64_t window64[SEGMENT_SIZE_BYTES / 8];
    uint8_t* window = (uint8_t*)window64;
    
    uint64_t totalPrimesCount = 3; // 2, 3 e 5
    uint32_t numSegments = (LIMIT + SEGMENT_NUMBERS - 1) / SEGMENT_NUMBERS;
    
    for (uint32_t s = 0; s < numSegments; s++) {
        uint64_t lowNum = (uint64_t)s * SEGMENT_NUMBERS;
        uint64_t highNum = min(lowNum + SEGMENT_NUMBERS, LIMIT);
        uint32_t segmentMaxBit = (highNum - lowNum) >> 1;
        
        // FASE 1: Clonagem
        for (uint32_t i = 0; i < SEGMENT_SIZE_BYTES; i += 15) {
            memcpy(&window[i], molde30, 15);
        }
        
        // FASE 2 & 3: Pouso e LUT Iterativo
        for (uint32_t i = 0; i < numActivePrimes; i++) {
            uint32_t p = activePrimes[i];
            int64_t offset = primeOffsets[i];
            
            while (offset < segmentMaxBit) {
                window[offset >> 3] &= ~(1 << (offset & 7));
                offset += p;
            }
            primeOffsets[i] = offset - SEGMENT_BITS;
        }
        
        if (lowNum == 0) {
            window[0] &= ~1;
        }
        
        uint32_t maxByte = segmentMaxBit >> 3;
        if (maxByte < SEGMENT_SIZE_BYTES) {
            uint32_t limitBit = segmentMaxBit & 7;
            window[maxByte] &= (1 << limitBit) - 1;
            // Limpa o resto da janela para o popcount seguro
            memset(&window[maxByte + 1], 0, SEGMENT_SIZE_BYTES - (maxByte + 1));
        }
        
        // Popcount usando instrução intrínseca de hardware
        uint32_t numWords = SEGMENT_SIZE_BYTES / 8;
        for (uint32_t w = 0; w < numWords; w++) {
            totalPrimesCount += __builtin_popcountll(window64[w]);
        }
    }
    
    auto t1 = chrono::high_resolution_clock::now();
    double timeSec = chrono::duration<double>(t1 - t0).count();
    
    cout << "\n[+] Resultados do Benchmark (C++ Nativo Single-Thread):" << endl;
    cout << " - Primos Encontrados:  " << totalPrimesCount << endl;
    cout << " - Tempo Total de CPU:  " << fixed << setprecision(4) << timeSec << " segundos" << endl;
    cout << " - Throughput de Crivo: " << fixed << setprecision(2) << (LIMIT / timeSec / 1000000.0) << " Milhoes de Nums/s" << endl;
    
    if (totalPrimesCount == 50847534) {
        cout << "\n[VITORIA] Validacao Matematica: 100% EXATA." << endl;
    } else {
        cout << "\n[ERRO] A contagem nao bateu." << endl;
    }
    
    return 0;
}
