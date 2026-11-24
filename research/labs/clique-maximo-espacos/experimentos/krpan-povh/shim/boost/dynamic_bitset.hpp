// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.krpan-povh.shim-dynamic-bitset
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
// Substituto minimo de boost::dynamic_bitset<> para compilar o codigo de Krpan-Povh sem Boost.
// Escrito pelo agente em 2026-11-24. Cobre so a API usada pelo repositorio.
#pragma once
#include <vector>
#include <cstdint>
#include <cstddef>
#include <ostream>
namespace boost {
template <typename Block = unsigned long, typename Alloc = void>
class dynamic_bitset {
  std::vector<uint64_t> w; std::size_t n = 0;
  void trim() { if (n % 64 && !w.empty()) w.back() &= (~uint64_t(0)) >> (64 - n % 64); }
 public:
  typedef std::size_t size_type;
  static const size_type npos = static_cast<size_type>(-1);
  class reference {
    dynamic_bitset* b; size_type i;
   public:
    reference(dynamic_bitset* b_, size_type i_) : b(b_), i(i_) {}
    operator bool() const { return b->test(i); }
    reference& operator=(bool v) { b->set(i, v); return *this; }
    reference& operator=(const reference& r) { b->set(i, bool(r)); return *this; }
  };
  dynamic_bitset() {}
  explicit dynamic_bitset(size_type sz, unsigned long val = 0) : w((sz + 63) / 64, 0), n(sz) { if (!w.empty()) w[0] = val; trim(); }
  size_type size() const { return n; }
  void resize(size_type sz, bool v = false) {
    size_type old = n; w.resize((sz + 63) / 64, v ? ~uint64_t(0) : 0); n = sz;
    if (v && old < sz) for (size_type i = old; i < sz && i < (old + 63) / 64 * 64; ++i) set(i);
    trim();
  }
  void clear() { w.clear(); n = 0; }
  void push_back(bool v) { resize(n + 1); set(n - 1, v); }
  bool test(size_type i) const { return (w[i >> 6] >> (i & 63)) & 1; }
  bool operator[](size_type i) const { return test(i); }
  reference operator[](size_type i) { return reference(this, i); }
  dynamic_bitset& set(size_type i, bool v = true) { if (v) w[i >> 6] |= uint64_t(1) << (i & 63); else w[i >> 6] &= ~(uint64_t(1) << (i & 63)); return *this; }
  dynamic_bitset& set() { for (auto& x : w) x = ~uint64_t(0); trim(); return *this; }
  dynamic_bitset& reset(size_type i) { return set(i, false); }
  dynamic_bitset& reset() { for (auto& x : w) x = 0; return *this; }
  dynamic_bitset& flip(size_type i) { return set(i, !test(i)); }
  dynamic_bitset& flip() { for (auto& x : w) x = ~x; trim(); return *this; }
  size_type count() const { size_type c = 0; for (auto x : w) c += __builtin_popcountll(x); return c; }
  bool any() const { for (auto x : w) if (x) return true; return false; }
  bool none() const { return !any(); }
  bool empty() const { return n == 0; }
  bool all() const { return count() == n; }
  size_type find_first() const { return find_from(0); }
  size_type find_next(size_type i) const { return find_from(i + 1); }
  size_type find_from(size_type i) const {
    if (i >= n) return npos;
    size_type k = i >> 6; uint64_t x = w[k] & ((~uint64_t(0)) << (i & 63));
    while (true) { if (x) return (k << 6) + __builtin_ctzll(x); if (++k >= w.size()) return npos; x = w[k]; }
  }
  bool intersects(const dynamic_bitset& o) const { for (size_t k = 0; k < w.size(); ++k) if (w[k] & o.w[k]) return true; return false; }
  bool is_subset_of(const dynamic_bitset& o) const { for (size_t k = 0; k < w.size(); ++k) if (w[k] & ~o.w[k]) return false; return true; }
  dynamic_bitset& operator&=(const dynamic_bitset& o) { for (size_t k = 0; k < w.size(); ++k) w[k] &= o.w[k]; return *this; }
  dynamic_bitset& operator|=(const dynamic_bitset& o) { for (size_t k = 0; k < w.size(); ++k) w[k] |= o.w[k]; return *this; }
  dynamic_bitset& operator^=(const dynamic_bitset& o) { for (size_t k = 0; k < w.size(); ++k) w[k] ^= o.w[k]; return *this; }
  dynamic_bitset& operator-=(const dynamic_bitset& o) { for (size_t k = 0; k < w.size(); ++k) w[k] &= ~o.w[k]; return *this; }
  dynamic_bitset operator~() const { dynamic_bitset r(*this); r.flip(); return r; }
  friend dynamic_bitset operator&(dynamic_bitset a, const dynamic_bitset& b) { return a &= b; }
  friend dynamic_bitset operator|(dynamic_bitset a, const dynamic_bitset& b) { return a |= b; }
  friend dynamic_bitset operator^(dynamic_bitset a, const dynamic_bitset& b) { return a ^= b; }
  friend dynamic_bitset operator-(dynamic_bitset a, const dynamic_bitset& b) { return a -= b; }
  bool operator==(const dynamic_bitset& o) const { return n == o.n && w == o.w; }
  bool operator!=(const dynamic_bitset& o) const { return !(*this == o); }
  bool operator<(const dynamic_bitset& o) const { return w < o.w; }
  friend std::ostream& operator<<(std::ostream& os, const dynamic_bitset& b) { for (size_type i = b.n; i-- > 0;) os << (b.test(i) ? '1' : '0'); return os; }
};
}
