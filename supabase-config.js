// Supabase 프로젝트 설정
// Supabase 대시보드 > Project Settings > API 에서 값을 복사해 아래에 넣으세요.
const SUPABASE_URL = 'https://vzttmzyzdyoldedxbchj.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_YHQOU-11-EsXzBkXhBEmiA_M6S0Ex-E';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// 모델명 -> 모델코드(패밀리) 자동 매핑. 새 세대 모델이 나오면 여기에 한 줄 추가하세요.
// 더 구체적인 이름이 위에 와야 합니다 (예: 폴드8 울트라가 폴드8보다 먼저).
const MODEL_FAMILY_CODES = [
  ['갤럭시 Z 폴드8 울트라', 'SM-F976N'],
  ['갤럭시 Z 폴드8', 'SM-F971N'],
  ['갤럭시 Z 플립8', 'SM-F776N'],
  ['갤럭시 Z 폴드7', 'SM-F966N'],
  ['갤럭시 Z 플립7', 'SM-F766N'],
  ['갤럭시 S26 울트라', 'SM-S948N'],
  ['갤럭시 S26 FE', 'SM-S741N'],
  ['갤럭시 점프4', 'SM-M366K'],
  ['갤럭시 S26', 'SM-S942N'],
  ['갤럭시 S25 울트라', 'SM-S938N'],
  ['갤럭시 S25+', 'SM-S936N'],
  ['갤럭시 S25 플러스', 'SM-S936N'],
  ['갤럭시 S25', 'SM-S931N'],
  ['아이폰 18 프로맥스', 'AIP18PM'],
  ['아이폰 18 프로', 'AIP18P'],
  ['아이폰 17 프로맥스', 'AIP17PM'],
  ['아이폰 17 프로', 'AIP17P'],
  ['아이폰 에어', 'AIPA']
];

function guessModelCode(name) {
  const n = String(name || '').toLowerCase().replace(/\s/g, '');
  for (const [key, code] of MODEL_FAMILY_CODES) {
    const k = key.toLowerCase().replace(/\s/g, '');
    if (n.startsWith(k) && /^(\(|\d|$)/.test(n.slice(k.length))) return code;
  }
  return '';
}
