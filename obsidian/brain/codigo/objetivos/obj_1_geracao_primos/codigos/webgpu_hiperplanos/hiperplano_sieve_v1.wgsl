// hiperplano_sieve_v1.wgsl
// Kernel R1 para marcar compostos por projecao de hiperplanos.
//
// Modelo:
//   n = r + W*t
//   q | n  <=>  t = -r*W^-1 (mod q)
//
// O host deve precomputar cada Strike com:
//   start_t >= ceil((q*q - r)/W)
//   start_t == -r*W^-1 (mod q)
//   local_start = start_t - segment_t0
//
// Isso evita cruzar o primo q como composto e contorna a falta portavel de
// u64 em WGSL. Janelas grandes sao processadas por odometro local u32.

struct Config {
  words_per_spoke: u32,
  num_strikes: u32,
  segment_len_t: u32,
  reserved: u32,
};

struct Strike {
  spoke_idx: u32,
  start_t: u32,
  step_q: u32,
  reserved: u32,
};

struct Strikes {
  data: array<Strike>,
};

struct MaskWords {
  data: array<atomic<u32>>,
};

@group(0) @binding(0) var<uniform> config: Config;
@group(0) @binding(1) var<storage, read> strikes: Strikes;
@group(0) @binding(2) var<storage, read_write> mask_words: MaskWords;

@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let lane = gid.x;
  if (lane >= config.num_strikes) {
    return;
  }

  let st = strikes.data[lane];
  var t = st.start_t;
  let q = st.step_q;
  let base_word = st.spoke_idx * config.words_per_spoke;

  loop {
    if (t >= config.segment_len_t) {
      break;
    }

    let word_idx = base_word + (t >> 5u);
    let bit = 1u << (t & 31u);
    atomicOr(&mask_words.data[word_idx], bit);

    t = t + q;
  }
}
