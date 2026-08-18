#include <iostream>
#include <vector>
#include <cmath>
#include <chrono>
#include <cstring>
#include <iomanip>

using namespace std;

// O Motor V1 encapsulado e blindado para receber limites arbitrários
uint64_t countPrimes(uint64_t limit) {
    if (limit < 2) return 0;
    
    uint32_t SEGMENT_SIZE_BYTES = 32760; // Alinhamento exato para Cristal 30
    uint32_t SEGMENT_BITS = SEGMENT_SIZE_BYTES * 8;
    uint32_t SEGMENT_NUMBERS = SEGMENT_BITS * 2;
    
    uint32_t sqrtLimit = sqrt(limit);
    vector<uint8_t> isBasePrime(sqrtLimit + 1, 1);
    isBasePrime[0] = 0; 
    if (sqrtLimit >= 1) isBasePrime[1] = 0;
    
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
    
    // Alocação com padding extra para leitura segura de 64-bits
    uint64_t window64[(SEGMENT_SIZE_BYTES / 8) + 2] = {0};
    uint8_t* window = (uint8_t*)window64;
    
    uint64_t totalPrimesCount = 0;
    if (limit >= 2) totalPrimesCount++;
    if (limit >= 3) totalPrimesCount++;
    if (limit >= 5) totalPrimesCount++;
    
    uint32_t numSegments = (limit + SEGMENT_NUMBERS - 1) / SEGMENT_NUMBERS;
    
    for (uint32_t s = 0; s < numSegments; s++) {
        uint64_t lowNum = (uint64_t)s * SEGMENT_NUMBERS;
        uint64_t highNum = min(lowNum + SEGMENT_NUMBERS, limit);
        uint32_t segmentMaxBit = (highNum - lowNum - 1) >> 1;
        
        for (uint32_t i = 0; i < SEGMENT_SIZE_BYTES; i += 15) {
            memcpy(&window[i], molde30, 15);
        }
        
        for (uint32_t i = 0; i < numActivePrimes; i++) {
            uint32_t p = activePrimes[i];
            int64_t offset = primeOffsets[i];
            
            while (offset <= segmentMaxBit) {
                window[offset >> 3] &= ~(1 << (offset & 7));
                offset += p;
            }
            primeOffsets[i] = offset - SEGMENT_BITS;
        }
        
        if (lowNum == 0) window[0] &= ~1;
        
        uint32_t maxByte = segmentMaxBit >> 3;
        if (maxByte < SEGMENT_SIZE_BYTES) {
            uint32_t limitBit = segmentMaxBit & 7;
            window[maxByte] &= (1 << (limitBit + 1)) - 1;
            memset(&window[maxByte + 1], 0, SEGMENT_SIZE_BYTES - (maxByte + 1));
        }
        
        uint32_t numWords = (maxByte + 8) / 8; 
        for (uint32_t w = 0; w < numWords; w++) {
            totalPrimesCount += __builtin_popcountll(window64[w]);
        }
    }
    
    return totalPrimesCount;
}

struct TestData {
    uint64_t limit;
    uint64_t expected;
    string description;
};

int main() {
    cout << "=== INICIANDO FASE 10: SUITE DE VALIDACAO MILITAR ===" << endl;
    cout << "Provando a resistencia do Motor V1 a limites minusculos e nao-redondos." << endl << endl;

    vector<TestData> tests = {
        {10, 4, "Powers 1"},
        {100, 25, "Powers 2"},
        {1000, 168, "Powers 3"},
        {10000, 1229, "Powers 4"},
        {100000, 9592, "Powers 5"},
        {1000000, 78498, "Powers 6"},
        {10000000, 664579, "Powers 7"},
        {100000000, 5761455, "Powers 8"},
        {1000000000, 50847534, "Powers 9"},
        
        // Bordas Quebradas (Testes de Estresse Off-by-one)
        {99991, 9592, "Limite não-redondo A"},
        {100003, 9593, "Limite não-redondo B"},
        {123456789, 7027260, "Limite arbitrario C"},
        {999999937, 50847534, "Borda prima D"}
    };
    
    int passed = 0;
    for (auto test : tests) {
        cout << "Testando Limite: " << left << setw(12) << test.limit;
        
        auto t0 = chrono::high_resolution_clock::now();
        uint64_t result = countPrimes(test.limit);
        auto t1 = chrono::high_resolution_clock::now();
        
        double ms = chrono::duration<double, std::milli>(t1 - t0).count();
        
        if (result == test.expected) {
            cout << " | " << right << setw(10) << ms << " ms | [OK] " << test.description << endl;
            passed++;
        } else {
            cout << " | " << right << setw(10) << ms << " ms | [ERRO] " << test.description 
                 << " -> Esperado: " << test.expected << ", Obtido: " << result << endl;
        }
    }
    
    cout << "\nResultado Final: " << passed << " / " << tests.size() << " Testes Passaram." << endl;
    if (passed == tests.size()) {
        cout << "[SISTEMA TOTALMENTE ROBUSTO E HOMOLOGADO]" << endl;
    } else {
        cout << "[FALHA CRITICA: O Motor contem vazamento numerico]" << endl;
    }
    
    return 0;
}
