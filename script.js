/**
 * 春晚主题——四季 · 浅色水彩国风拼图互动小游戏
 * 纯原生 HTML5 / CSS3 / JavaScript，电脑与手机竖屏皆可直接畅玩
 */

(() => {
  'use strict';

  /* ========================================================================
     1. 节目单与四季水彩国画数据（“嘟”=嘟嘟，“金”=金金）
     ======================================================================== */
  const FULL_PROGRAMS = [
    { id: 1, title: '枯树生出芽', performer: '金金', season: 'spring', tag: '春之章' },
    { id: 2, title: '知否知否', performer: '嘟嘟 + 金金', season: 'spring', tag: '春之章' },
    { id: 3, title: '三阳开泰活动环节：猜猜乐', performer: '嘟嘟 + 金金', season: 'special', tag: '互动环节' },
    { id: 4, title: '盛夏的果实', performer: '金金', season: 'summer', tag: '夏之章' },
    { id: 5, title: '维吾尔族舞', performer: '嘟嘟', season: 'summer', tag: '夏之章' },
    { id: 6, title: '雨爱', performer: '嘟嘟 + 金金', season: 'autumn', tag: '秋之章' },
    { id: 7, title: '稻香', performer: '金金', season: 'autumn', tag: '秋之章' },
    { id: 8, title: '琵琶曲', performer: '嘟嘟', season: 'winter', tag: '冬之章' },
    { id: 9, title: '踏雪', performer: '金金', season: 'winter', tag: '冬之章' },
    { id: 10, title: '友谊天长地久', performer: '嘟嘟 + 金金', season: 'special', tag: '欢聚尾声' },
    { id: 11, title: '难忘今宵', performer: '嘟嘟', season: 'special', tag: '压轴尾声' }
  ];

  const SEASONS = [
    {
      key: 'spring',
      char: '春',
      title: '枯木逢春',
      poem: '新芽初绽燕归来',
      desc: '春风拂绿，万物苏醒，共启岁末新篇',
      programIds: [1, 2],
      fxColors: ['#ec7c97', '#6ec485', '#f5c85c', '#f7a8bc'],
      svg: `
        <svg class="piece-svg" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="wc-sp" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
            <linearGradient id="sp-sky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#fff8ea"/>
              <stop offset="55%" stop-color="#e5f5e7"/>
              <stop offset="100%" stop-color="#fbe4ea"/>
            </linearGradient>
            <linearGradient id="sp-water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#bce5d6" stop-opacity="0.75"/>
              <stop offset="100%" stop-color="#84cbb7" stop-opacity="0.65"/>
            </linearGradient>
          </defs>
          <rect width="240" height="180" fill="url(#sp-sky)"/>
          <!-- 多层水彩晕染霞光与草色 -->
          <ellipse cx="182" cy="48" rx="68" ry="44" fill="#f9bfd0" opacity="0.58" filter="url(#wc-sp)"/>
          <ellipse cx="52" cy="60" rx="54" ry="34" fill="#f9e3a8" opacity="0.45" filter="url(#wc-sp)"/>
          <ellipse cx="64" cy="134" rx="82" ry="44" fill="#92d6a6" opacity="0.52" filter="url(#wc-sp)"/>
          <ellipse cx="196" cy="138" rx="70" ry="40" fill="#bce6be" opacity="0.55" filter="url(#wc-sp)"/>
          <!-- 暖金朝阳与云岚 -->
          <circle cx="176" cy="44" r="22" fill="#fde092" opacity="0.78"/>
          <circle cx="176" cy="44" r="15" fill="#fff3c6" opacity="0.9"/>
          <path d="M126 56 Q146 46 168 54 Q188 46 212 56" stroke="#fff9ec" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.65"/>
          <!-- 青绿叠嶂远山 -->
          <path d="M0 116 Q38 78 86 102 T174 88 Q210 78 240 96 L240 180 L0 180 Z" fill="#8bc7a6" opacity="0.52"/>
          <path d="M0 128 Q56 96 116 116 T240 108 L240 180 L0 180 Z" fill="#63b088" opacity="0.45"/>
          <!-- 远景古风亭阁 -->
          <g fill="#5b7a68" opacity="0.72" transform="translate(178, 86)">
            <path d="M0 10 Q14 0 28 10 L24 12 L4 12 Z"/>
            <rect x="7" y="12" width="2.2" height="10"/>
            <rect x="19" y="12" width="2.2" height="10"/>
          </g>
          <!-- 潺潺春溪与朱红小拱桥 -->
          <path d="M0 144 Q72 132 132 146 T240 140 L240 180 L0 180 Z" fill="url(#sp-water)"/>
          <path d="M16 154 Q66 149 114 155 T224 152" stroke="#ffffff" stroke-width="1.3" fill="none" opacity="0.58"/>
          <g transform="translate(116, 114)">
            <path d="M0 24 Q34 2 68 24" stroke="#b9433a" stroke-width="4.5" fill="none" stroke-linecap="round"/>
            <path d="M4 19 Q34 -1 64 19" stroke="#d46256" stroke-width="1.8" fill="none"/>
            <line x1="16" y1="12" x2="16" y2="20" stroke="#b9433a" stroke-width="1.5"/>
            <line x1="34" y1="7" x2="34" y2="15" stroke="#b9433a" stroke-width="1.5"/>
            <line x1="52" y1="12" x2="52" y2="20" stroke="#b9433a" stroke-width="1.5"/>
          </g>
          <!-- 左侧垂柳细丝 -->
          <g stroke="#5ea872" stroke-width="1.3" fill="none" opacity="0.72">
            <path d="M14 0 Q20 42 12 86"/>
            <path d="M26 0 Q34 46 22 98"/>
            <path d="M38 0 Q44 36 34 74"/>
          </g>
          <!-- 苍劲古桃枝与繁茂桃花新芽 -->
          <path d="M-4 108 Q54 84 114 68 Q152 58 186 40" stroke="#6b4939" stroke-width="4.6" fill="none" stroke-linecap="round"/>
          <path d="M62 84 Q96 102 140 96" stroke="#6b4939" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <path d="M108 70 Q124 46 146 38" stroke="#6b4939" stroke-width="2.1" fill="none" stroke-linecap="round"/>
          <!-- 嫩绿新芽 -->
          <g fill="#57b46f">
            <ellipse cx="44" cy="92" rx="7.5" ry="3.2" transform="rotate(-26 44 92)"/>
            <ellipse cx="94" cy="73" rx="8" ry="3.2" transform="rotate(-16 94 73)"/>
            <ellipse cx="148" cy="56" rx="7.5" ry="3" transform="rotate(-22 148 56)"/>
            <ellipse cx="128" cy="96" rx="7" ry="2.8" transform="rotate(14 128 96)"/>
            <ellipse cx="136" cy="43" rx="6.5" ry="2.8" transform="rotate(-30 136 43)"/>
          </g>
          <!-- 成簇深浅水彩桃花 -->
          <g>
            <circle cx="72" cy="78" r="7.5" fill="#eb7a96" opacity="0.9"/>
            <circle cx="82" cy="73" r="6" fill="#f5a5b9" opacity="0.92"/>
            <circle cx="77" cy="85" r="5.5" fill="#f8c2d0"/>
            <circle cx="118" cy="65" r="8" fill="#e66a89" opacity="0.88"/>
            <circle cx="128" cy="59" r="6.5" fill="#f5a5b9"/>
            <circle cx="112" cy="73" r="5.5" fill="#f9c8d5"/>
            <circle cx="152" cy="40" r="6.5" fill="#eb7a96"/>
            <circle cx="174" cy="45" r="7" fill="#f08ea6"/>
            <circle cx="183" cy="40" r="5.5" fill="#f8c2d0"/>
            <circle cx="106" cy="94" r="6.5" fill="#f08ea6"/>
            <circle cx="115" cy="98" r="5" fill="#f8c2d0"/>
          </g>
          <g fill="#fff5cc">
            <circle cx="75" cy="78" r="2"/><circle cx="120" cy="65" r="2"/><circle cx="175" cy="45" r="1.8"/><circle cx="108" cy="94" r="1.6"/>
          </g>
          <!-- 双燕剪风与飘落花瓣 -->
          <path d="M54 44 Q64 35 73 42 Q81 34 92 40 Q80 43 73 49 Q64 44 54 44 Z" fill="#46362f" opacity="0.78"/>
          <path d="M96 29 Q103 24 109 28 Q115 23 122 27 Q114 29 109 33 Q103 29 96 29 Z" fill="#46362f" opacity="0.62"/>
          <g fill="#f293ab" opacity="0.82">
            <ellipse cx="48" cy="122" rx="3.5" ry="2" transform="rotate(28 48 122)"/>
            <ellipse cx="96" cy="116" rx="3" ry="1.8" transform="rotate(-20 96 116)"/>
            <ellipse cx="164" cy="78" rx="3.2" ry="1.8" transform="rotate(35 164 78)"/>
            <ellipse cx="204" cy="108" rx="3.5" ry="2" transform="rotate(-28 204 108)"/>
          </g>
        </svg>
      `
    },
    {
      key: 'summer',
      char: '夏',
      title: '盛夏繁花',
      poem: '映日荷花别样红',
      desc: '碧叶连天，清风伴舞，满载盛夏芳华',
      programIds: [4, 5],
      fxColors: ['#43b8aa', '#eb6e72', '#f7cf68', '#8ce0d2'],
      svg: `
        <svg class="piece-svg" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="wc-su" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
            <linearGradient id="su-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#fff8ee"/>
              <stop offset="42%" stop-color="#e3f6f2"/>
              <stop offset="100%" stop-color="#bfe7df"/>
            </linearGradient>
          </defs>
          <rect width="240" height="180" fill="url(#su-bg)"/>
          <!-- 水彩碧塘与彩霞晕染 -->
          <ellipse cx="182" cy="46" rx="64" ry="40" fill="#f9c9bf" opacity="0.56" filter="url(#wc-su)"/>
          <ellipse cx="70" cy="60" rx="56" ry="34" fill="#c3ece4" opacity="0.5" filter="url(#wc-su)"/>
          <ellipse cx="120" cy="136" rx="116" ry="48" fill="#7fd0c4" opacity="0.48" filter="url(#wc-su)"/>
          <!-- 盛夏暖日与远山 -->
          <circle cx="176" cy="44" r="22" fill="#fce097" opacity="0.78"/>
          <circle cx="176" cy="44" r="14" fill="#fff4cc" opacity="0.92"/>
          <path d="M0 98 Q48 74 102 92 T210 82 L240 94 L240 120 L0 120 Z" fill="#89c9be" opacity="0.42"/>
          <!-- 右侧写意青竹 -->
          <g stroke="#3e8a74" fill="none" opacity="0.72">
            <path d="M216 178 Q210 112 222 18" stroke-width="3"/>
            <path d="M228 178 Q224 120 236 40" stroke-width="2.2"/>
          </g>
          <g fill="#4da288" opacity="0.75">
            <ellipse cx="204" cy="54" rx="11" ry="3" transform="rotate(-24 204 54)"/>
            <ellipse cx="200" cy="66" rx="10" ry="2.8" transform="rotate(14 200 66)"/>
            <ellipse cx="212" cy="92" rx="11" ry="3" transform="rotate(-18 212 92)"/>
          </g>
          <!-- 池塘水波与游弋红锦鲤 -->
          <path d="M12 132 Q64 124 120 132 T228 130" stroke="#ffffff" stroke-width="1.4" fill="none" opacity="0.62"/>
          <path d="M28 152 Q92 144 156 152 T228 150" stroke="#4da89b" stroke-width="1.2" fill="none" opacity="0.42"/>
          <g transform="translate(154, 146) rotate(-10)" opacity="0.88">
            <ellipse cx="0" cy="0" rx="11" ry="4.2" fill="#e55a47"/>
            <path d="M9 0 L17 -5 L15 0 L17 5 Z" fill="#f0826b"/>
            <circle cx="-6" cy="-1" r="1" fill="#fff"/>
          </g>
          <g transform="translate(56, 158) rotate(12)" opacity="0.8">
            <ellipse cx="0" cy="0" rx="9" ry="3.5" fill="#ec7a52"/>
            <path d="M-8 0 L-15 -4 L-13 0 L-15 4 Z" fill="#f49d76"/>
          </g>
          <!-- 荷茎与层叠大荷叶（带叶脉） -->
          <g stroke="#2f7565" stroke-width="2.6" opacity="0.8">
            <path d="M62 114 L56 170"/>
            <path d="M174 118 L170 172"/>
            <path d="M118 86 L118 172"/>
            <path d="M84 102 L80 168"/>
            <path d="M150 96 L152 168"/>
          </g>
          <g>
            <ellipse cx="62" cy="116" rx="44" ry="16" fill="#3f9a88" opacity="0.88"/>
            <path d="M62 116 L30 112 M62 116 L46 126 M62 116 L88 110 M62 116 L80 124" stroke="#7dd1c0" stroke-width="1" opacity="0.7"/>
            <ellipse cx="176" cy="122" rx="40" ry="15" fill="#328778" opacity="0.86"/>
            <path d="M176 122 L148 118 M176 122 L198 116 M176 122 L192 130" stroke="#7dd1c0" stroke-width="1" opacity="0.65"/>
            <ellipse cx="118" cy="134" rx="34" ry="12" fill="#52af9c" opacity="0.78"/>
          </g>
          <!-- 主盛开水彩红莲 -->
          <g transform="translate(118, 88)">
            <ellipse cx="-22" cy="5" rx="18" ry="8.5" transform="rotate(-22 -22 5)" fill="#df6168" opacity="0.92"/>
            <ellipse cx="22" cy="5" rx="18" ry="8.5" transform="rotate(22 22 5)" fill="#df6168" opacity="0.92"/>
            <ellipse cx="-13" cy="-4" rx="15" ry="9.5" transform="rotate(-14 -13 -4)" fill="#ee868c" opacity="0.95"/>
            <ellipse cx="13" cy="-4" rx="15" ry="9.5" transform="rotate(14 13 -4)" fill="#ee868c" opacity="0.95"/>
            <ellipse cx="0" cy="-11" rx="12" ry="19" fill="#fbc0c6"/>
            <circle cx="0" cy="-4" r="5" fill="#f7cf62"/>
          </g>
          <!-- 左侧含苞莲蕾 & 右侧翠绿莲蓬 -->
          <g transform="translate(82, 98) rotate(-14)">
            <ellipse cx="0" cy="0" rx="8" ry="14" fill="#ea757d"/>
            <ellipse cx="0" cy="-2" rx="5" ry="11" fill="#fab7be"/>
          </g>
          <g transform="translate(152, 96)">
            <ellipse cx="0" cy="0" rx="9" ry="5" fill="#63b57d" stroke="#397d56" stroke-width="1"/>
            <circle cx="-3" cy="0" r="1.2" fill="#f7e28b"/>
            <circle cx="0" cy="-1" r="1.2" fill="#f7e28b"/>
            <circle cx="3" cy="0" r="1.2" fill="#f7e28b"/>
          </g>
          <!-- 翩跹双蜻蜓与盛夏流萤 -->
          <g transform="translate(64, 58) rotate(-16)">
            <line x1="-11" y1="0" x2="13" y2="0" stroke="#b03c34" stroke-width="2.1" stroke-linecap="round"/>
            <ellipse cx="2" cy="-5.5" rx="8" ry="2.4" fill="#ffffff" stroke="#4ba69a" stroke-width="0.9" opacity="0.9"/>
            <ellipse cx="2" cy="5.5" rx="8" ry="2.4" fill="#ffffff" stroke="#4ba69a" stroke-width="0.9" opacity="0.9"/>
          </g>
          <g fill="#ffe985">
            <circle cx="98" cy="48" r="2.8" opacity="0.9"/><circle cx="148" cy="58" r="2.4" opacity="0.85"/>
            <circle cx="42" cy="84" r="2.4" opacity="0.82"/><circle cx="186" cy="84" r="2.6" opacity="0.85"/>
          </g>
        </svg>
      `
    },
    {
      key: 'autumn',
      char: '秋',
      title: '金秋稻香',
      poem: '霜叶微雨伴稻香',
      desc: '细雨清秋，稻浪翻金，温柔吟唱岁月',
      programIds: [6, 7],
      fxColors: ['#e06a34', '#f2b844', '#d64432', '#f7d57c'],
      svg: `
        <svg class="piece-svg" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="wc-au" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
            <linearGradient id="au-sky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#fff8ea"/>
              <stop offset="55%" stop-color="#fce8c5"/>
              <stop offset="100%" stop-color="#f7cfb8"/>
            </linearGradient>
          </defs>
          <rect width="240" height="180" fill="url(#au-sky)"/>
          <!-- 暖金晚霞与水彩晕染 -->
          <ellipse cx="174" cy="50" rx="68" ry="44" fill="#f7c873" opacity="0.62" filter="url(#wc-au)"/>
          <ellipse cx="58" cy="68" rx="60" ry="38" fill="#f29b76" opacity="0.45" filter="url(#wc-au)"/>
          <ellipse cx="120" cy="140" rx="110" ry="46" fill="#ebad63" opacity="0.48" filter="url(#wc-au)"/>
          <!-- 硕大桂月与轻烟云丝 -->
          <circle cx="172" cy="48" r="25" fill="#fff2be" opacity="0.94"/>
          <path d="M132 62 Q158 54 186 60 Q206 54 226 60" stroke="#fff8e2" stroke-width="5.5" stroke-linecap="round" fill="none" opacity="0.68"/>
          <!-- 秋山层峦与远景古塔剪影 -->
          <path d="M0 116 Q56 80 118 104 T240 94 L240 180 L0 180 Z" fill="#dc9258" opacity="0.48"/>
          <path d="M0 132 Q74 104 148 124 T240 118 L240 180 L0 180 Z" fill="#c4723d" opacity="0.38"/>
          <g fill="#7c462b" opacity="0.62" transform="translate(182, 74)">
            <path d="M10 0 L15 9 L5 9 Z"/>
            <path d="M4 14 L16 14 L18 19 L2 19 Z"/>
            <path d="M2 23 L18 23 L20 29 L0 29 Z"/>
            <rect x="7" y="9" width="6" height="24"/>
          </g>
          <!-- 丰茂翻涌的金黄稻浪与饱满稻穗 -->
          <path d="M0 148 Q64 134 128 148 T240 142 L240 180 L0 180 Z" fill="#e8b44c" opacity="0.68"/>
          <g stroke="#b8761d" stroke-width="2.2" fill="none" stroke-linecap="round">
            <path d="M26 172 Q42 124 76 102"/>
            <path d="M48 174 Q64 128 100 108"/>
            <path d="M74 174 Q88 134 122 116"/>
            <path d="M174 174 Q162 128 132 108"/>
            <path d="M202 172 Q188 124 156 104"/>
          </g>
          <g fill="#f0b63a">
            <ellipse cx="76" cy="102" rx="7.5" ry="3.2" transform="rotate(-32 76 102)"/>
            <ellipse cx="68" cy="110" rx="7.5" ry="3.2" transform="rotate(-38 68 110)"/>
            <ellipse cx="100" cy="108" rx="7.5" ry="3.2" transform="rotate(-28 100 108)"/>
            <ellipse cx="92" cy="116" rx="7" ry="3" transform="rotate(-34 92 116)"/>
            <ellipse cx="122" cy="116" rx="7" ry="3" transform="rotate(-25 122 116)"/>
            <ellipse cx="132" cy="108" rx="7.5" ry="3.2" transform="rotate(32 132 108)"/>
            <ellipse cx="156" cy="104" rx="7.5" ry="3.2" transform="rotate(36 156 104)"/>
            <ellipse cx="164" cy="112" rx="7" ry="3" transform="rotate(40 164 112)"/>
          </g>
          <!-- 左上苍劲红枫枝与繁茂丹枫 -->
          <path d="M-4 44 Q38 48 76 66 Q94 74 108 68" stroke="#633a27" stroke-width="3.6" fill="none" stroke-linecap="round"/>
          <g>
            <path d="M36 48 L43 36 L47 46 L59 43 L50 53 L56 62 L44 58 L37 65 L39 55 L29 50 Z" fill="#d4452e" opacity="0.92"/>
            <path d="M68 62 L74 52 L77 60 L87 58 L80 66 L85 74 L75 70 L69 76 L71 67 L62 64 Z" fill="#e66a35" opacity="0.92"/>
            <path d="M98 62 L103 54 L106 60 L114 58 L108 65 L112 72 L104 69 L99 74 L101 66 L94 64 Z" fill="#c93827" opacity="0.88"/>
            <path d="M138 82 L142 75 L144 80 L151 79 L146 84 L149 90 L142 87 L138 91 L140 85 L134 83 Z" fill="#df5533" opacity="0.82"/>
            <path d="M196 86 L200 79 L202 84 L209 83 L204 88 L207 94 L200 91 L196 95 L198 89 L192 87 Z" fill="#e36434" opacity="0.8"/>
          </g>
          <!-- 一行南归秋雁与细雨金丝 -->
          <g stroke="#78462c" stroke-width="1.6" fill="none" opacity="0.72">
            <path d="M92 38 Q98 33 103 38 Q108 33 114 38"/>
            <path d="M118 28 Q123 24 127 28 Q131 24 136 28"/>
            <path d="M136 42 Q140 38 144 42 Q148 38 152 42"/>
          </g>
          <g stroke="#fff3cf" stroke-width="1.1" opacity="0.55">
            <line x1="64" y1="88" x2="56" y2="106"/>
            <line x1="126" y1="62" x2="118" y2="80"/>
            <line x1="186" y1="68" x2="178" y2="86"/>
          </g>
        </svg>
      `
    },
    {
      key: 'winter',
      char: '冬',
      title: '踏雪寻梅',
      poem: '梅影疏斜琵琶声',
      desc: '素雪映梅，弦音婉转，共赴良宵之约',
      programIds: [8, 9],
      fxColors: ['#7ab8e3', '#de4b5c', '#ffffff', '#f5c76e'],
      svg: `
        <svg class="piece-svg" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="wc-wi" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
            <linearGradient id="wi-sky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#f7fbff"/>
              <stop offset="56%" stop-color="#dcecf9"/>
              <stop offset="100%" stop-color="#f8e3e8"/>
            </linearGradient>
          </defs>
          <rect width="240" height="180" fill="url(#wi-sky)"/>
          <!-- 天青与绯红晴雪水彩晕染 -->
          <ellipse cx="70" cy="52" rx="70" ry="44" fill="#a8cee9" opacity="0.52" filter="url(#wc-wi)"/>
          <ellipse cx="182" cy="118" rx="78" ry="46" fill="#f0bcc5" opacity="0.48" filter="url(#wc-wi)"/>
          <!-- 寒月 -->
          <circle cx="64" cy="46" r="21" fill="#ffffff" opacity="0.92"/>
          <!-- 覆雪远山与雪岸 -->
          <path d="M0 118 Q54 84 114 108 T240 96 L240 180 L0 180 Z" fill="#9bc0dc" opacity="0.5"/>
          <path d="M0 134 Q68 106 138 128 T240 116 L240 180 L0 180 Z" fill="#7aa6c9" opacity="0.42"/>
          <path d="M0 136 Q68 110 138 130 T240 118" stroke="#ffffff" stroke-width="4.5" fill="none" opacity="0.92"/>
          <!-- 覆雪飞檐六角古亭 + 温暖喜庆小红灯笼 -->
          <g transform="translate(128, 86)">
            <path d="M0 24 Q34 2 68 24 L58 28 L10 28 Z" fill="#475d73"/>
            <path d="M4 21 Q34 2 64 21" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round"/>
            <rect x="16" y="28" width="4.5" height="28" fill="#5b3a34"/>
            <rect x="47" y="28" width="4.5" height="28" fill="#5b3a34"/>
            <rect x="10" y="54" width="48" height="4" rx="2" fill="#475d73"/>
            <!-- 亭下温暖小红灯笼 -->
            <line x1="34" y1="28" x2="34" y2="34" stroke="#d49b3e" stroke-width="1.4"/>
            <ellipse cx="34" cy="39" rx="5.5" ry="6.5" fill="#de3d33" stroke="#f7cf74" stroke-width="1"/>
            <line x1="34" y1="45" x2="34" y2="50" stroke="#e5a83c" stroke-width="1.4"/>
          </g>
          <!-- 左侧雪岸古雅琵琶剪影意象 -->
          <g transform="translate(46, 128) rotate(-24)" opacity="0.78">
            <ellipse cx="0" cy="10" rx="9" ry="13" fill="#8b5a3c" stroke="#f5d58e" stroke-width="1"/>
            <rect x="-2" y="-14" width="4" height="16" fill="#6d432b"/>
            <circle cx="0" cy="-16" r="3" fill="#6d432b"/>
            <line x1="0" y1="-12" x2="0" y2="18" stroke="#fff3cf" stroke-width="0.8"/>
          </g>
          <!-- 苍劲盘曲墨色老梅枝 -->
          <path d="M244 74 Q182 64 126 84 Q88 96 48 90" stroke="#4f3330" stroke-width="4.4" fill="none" stroke-linecap="round"/>
          <path d="M156 72 Q132 52 104 46" stroke="#4f3330" stroke-width="2.6" fill="none" stroke-linecap="round"/>
          <path d="M108 88 Q90 104 72 108" stroke="#4f3330" stroke-width="2" fill="none" stroke-linecap="round"/>
          <!-- 深红、绯红、粉白三层傲雪红梅 -->
          <g>
            <circle cx="122" cy="84" r="7.5" fill="#d4394c"/>
            <circle cx="131" cy="79" r="6" fill="#eb6c7c"/>
            <circle cx="104" cy="46" r="7" fill="#d4394c"/>
            <circle cx="113" cy="52" r="5.5" fill="#f7a8b4"/>
            <circle cx="158" cy="72" r="7.5" fill="#de4b5c"/>
            <circle cx="188" cy="67" r="6.5" fill="#eb6c7c"/>
            <circle cx="198" cy="64" r="5" fill="#fbd2d8"/>
            <circle cx="72" cy="92" r="7" fill="#d4394c"/>
            <circle cx="80" cy="104" r="6" fill="#eb6c7c"/>
            <circle cx="136" cy="58" r="5.5" fill="#f495a4"/>
          </g>
          <g fill="#ffe9a6">
            <circle cx="122" cy="84" r="1.9"/><circle cx="104" cy="46" r="1.8"/>
            <circle cx="158" cy="72" r="1.9"/><circle cx="72" cy="92" r="1.8"/>
          </g>
          <!-- 漫天晶莹六角雪花与素雪点点 -->
          <g stroke="#ffffff" stroke-width="1.4" opacity="0.92">
            <g transform="translate(36, 48)"><line x1="-5" y1="0" x2="5" y2="0"/><line x1="0" y1="-5" x2="0" y2="5"/><line x1="-3.5" y1="-3.5" x2="3.5" y2="3.5"/><line x1="-3.5" y1="3.5" x2="3.5" y2="-3.5"/></g>
            <g transform="translate(154, 34)"><line x1="-4.5" y1="0" x2="4.5" y2="0"/><line x1="0" y1="-4.5" x2="0" y2="4.5"/><line x1="-3" y1="-3" x2="3" y2="3"/><line x1="-3" y1="3" x2="3" y2="-3"/></g>
            <g transform="translate(208, 42)"><line x1="-4" y1="0" x2="4" y2="0"/><line x1="0" y1="-4" x2="0" y2="4"/><line x1="-2.8" y1="-2.8" x2="2.8" y2="2.8"/><line x1="-2.8" y1="2.8" x2="2.8" y2="-2.8"/></g>
          </g>
          <g fill="#ffffff" opacity="0.92">
            <circle cx="88" cy="34" r="2.6"/><circle cx="126" cy="30" r="2.2"/>
            <circle cx="28" cy="112" r="2.4"/><circle cx="98" cy="120" r="2.4"/>
            <circle cx="214" cy="100" r="2.8"/><circle cx="176" cy="144" r="2.2"/>
          </g>
        </svg>
      `
    }
  ];

  /* ========================================================================
     2. 古风五声音阶合成音效（Web Audio API）
     ======================================================================== */
  class GuzhengAudio {
    constructor() {
      this.ctx = null;
      this.enabled = true;
    }

    ensureContext() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    pluck(freq, delay = 0, duration = 0.85, gainPeak = 0.13) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.05);
      osc2.stop(now + duration + 0.05);
    }

    playEnter() {
      [261.63, 293.66, 329.63, 392.0, 440.0, 523.25].forEach((n, i) =>
        this.pluck(n, i * 0.06, 1.0, 0.11)
      );
    }
    playSelect() {
      this.pluck(523.25, 0, 0.35, 0.09);
    }
    playPlace(count) {
      const scale = [392.0, 440.0, 523.25, 659.25];
      const base = scale[(count - 1) % scale.length];
      this.pluck(base, 0, 0.85, 0.13);
      this.pluck(base * 1.5, 0.08, 0.85, 0.09);
    }
    playWrong() {
      this.pluck(220, 0, 0.22, 0.08);
      this.pluck(196, 0.08, 0.25, 0.07);
    }
    playStoryStep(stepIdx) {
      const chords = [
        [261.63, 329.63, 392.0, 523.25], // 融
        [329.63, 392.0, 523.25],         // 春
        [392.0, 440.0, 587.33],          // 夏
        [293.66, 392.0, 440.0],          // 秋
        [261.63, 329.63, 392.0],         // 冬
        [261.63, 329.63, 392.0, 523.25, 659.25] // 合
      ];
      (chords[stepIdx] || chords[0]).forEach((n, i) => this.pluck(n, i * 0.08, 1.25, 0.1));
    }
    playModalOpen() {
      this.pluck(440.0, 0, 0.5, 0.09);
      this.pluck(587.33, 0.07, 0.6, 0.09);
    }
  }

  const audio = new GuzhengAudio();

  /* ========================================================================
     3. 状态管理与 DOM 引用
     ======================================================================== */
  const state = {
    placedCount: 0,
    placedMap: {},
    selectedSeason: null,
    storyPlayed: false,
    storyPlaying: false,
    storyTimers: [],
    orbitRafId: null
  };

  const dom = {
    introScreen: document.getElementById('intro-screen'),
    gameScreen: document.getElementById('game-screen'),
    btnEnter: document.getElementById('btn-enter'),
    btnSound: document.getElementById('btn-sound'),
    soundLabel: document.getElementById('sound-label'),
    btnReplay: document.getElementById('btn-replay'),
    titlePuzzle: document.getElementById('title-puzzle'),
    titleStatus: document.getElementById('title-status'),
    guideBanner: document.getElementById('guide-banner'),
    stageLayout: document.getElementById('stage-layout'),
    puzzleBoard: document.getElementById('puzzle-board'),
    traySection: document.getElementById('tray-section'),
    floatingTray: document.getElementById('floating-tray'),
    unlockedFooter: document.getElementById('unlocked-footer'),
    storyOverlay: document.getElementById('story-overlay'),
    storyFxCanvas: document.getElementById('story-fx-canvas'),
    orbitStage: document.getElementById('orbit-stage'),
    orbitSpinner: document.getElementById('orbit-spinner'),
    orbitCenterEmblem: document.getElementById('orbit-center-emblem'),
    sideSeasonBigChar: document.getElementById('side-season-bigchar'),
    storyStageTag: document.getElementById('story-stage-tag'),
    captionSeason: document.getElementById('caption-season'),
    captionPoem: document.getElementById('caption-poem'),
    captionPrograms: document.getElementById('caption-programs'),
    storyDots: document.getElementById('story-dots'),
    btnSkipStory: document.getElementById('btn-skip-story'),
    programModal: document.getElementById('program-modal'),
    btnCloseModal: document.getElementById('btn-close-modal'),
    modalTag: document.getElementById('modal-tag'),
    modalTitle: document.getElementById('modal-title'),
    modalDesc: document.getElementById('modal-desc'),
    programList: document.getElementById('program-list'),
    modalFooterNote: document.getElementById('modal-footer-note'),
    toast: document.getElementById('toast')
  };

  /* ========================================================================
     4. 工具函数
     ======================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.toast.classList.add('hidden'), 2200);
  }

  function getSeasonObj(key) {
    return SEASONS.find((s) => s.key === key);
  }

  function getProgramsByIds(ids) {
    return ids.map((id) => FULL_PROGRAMS.find((p) => p.id === id)).filter(Boolean);
  }

  function createPieceElement(seasonObj, { floating = true, interactiveHint = false } = {}) {
    const el = document.createElement('div');
    el.className = `puzzle-piece${floating ? ' floating' : ''}`;
    el.dataset.season = seasonObj.key;
    el.innerHTML = `
      <span class="piece-knob knob-top" aria-hidden="true"></span>
      <span class="piece-knob knob-right" aria-hidden="true"></span>
      <div class="piece-card">
        ${seasonObj.svg}
        <div class="piece-top-badge">
          <span class="piece-season-seal">${seasonObj.char}</span>
          <span class="piece-poem-vert">${seasonObj.poem}</span>
        </div>
        <div class="piece-bottom-label">
          <div class="piece-title">${seasonObj.title}</div>
          <div class="piece-sub">${interactiveHint ? '<span class="click-chip">查看节目</span>' : '水彩画片'}</div>
        </div>
      </div>
    `;
    return el;
  }

  /* ========================================================================
     5. 初始化悬浮拼图区（随机打乱顺序）
     ======================================================================== */
  function initFloatingTray() {
    dom.floatingTray.innerHTML = '';
    const shuffled = [...SEASONS].sort(() => Math.random() - 0.5);
    if (shuffled.map((s) => s.key).join(',') === 'spring,summer,autumn,winter') {
      [shuffled[0], shuffled[2]] = [shuffled[2], shuffled[0]];
    }

    shuffled.forEach((season) => {
      const piece = createPieceElement(season, { floating: true });
      bindPieceInteraction(piece);
      dom.floatingTray.appendChild(piece);
    });
  }

  /* ========================================================================
     6. 拖拽 + 点选双模式交互
     ======================================================================== */
  let dragCtx = null;

  function bindPieceInteraction(piece) {
    piece.addEventListener('pointerdown', (e) => {
      if (piece.classList.contains('placed')) return;
      e.preventDefault();
      piece.setPointerCapture(e.pointerId);

      const rect = piece.getBoundingClientRect();
      dragCtx = {
        piece,
        season: piece.dataset.season,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        offsetX: e.clientX - rect.left,
        offsetY: e.clientY - rect.top,
        width: rect.width,
        height: rect.height,
        moved: false,
        placeholder: null
      };
    });

    piece.addEventListener('pointermove', (e) => {
      if (!dragCtx || dragCtx.piece !== piece || dragCtx.pointerId !== e.pointerId) return;
      const dx = e.clientX - dragCtx.startX;
      const dy = e.clientY - dragCtx.startY;
      if (!dragCtx.moved && Math.hypot(dx, dy) > 8) {
        dragCtx.moved = true;
        clearSelection();

        const placeholder = document.createElement('div');
        placeholder.style.width = `${dragCtx.width}px`;
        placeholder.style.height = `${dragCtx.height}px`;
        placeholder.style.visibility = 'hidden';
        piece.parentNode.insertBefore(placeholder, piece);
        dragCtx.placeholder = placeholder;

        piece.classList.remove('floating');
        piece.classList.add('dragging');
        piece.style.width = `${dragCtx.width}px`;
        piece.style.height = `${dragCtx.height}px`;
        audio.playSelect();
      }

      if (dragCtx.moved) {
        piece.style.left = `${e.clientX - dragCtx.offsetX}px`;
        piece.style.top = `${e.clientY - dragCtx.offsetY}px`;
        updateSlotHighlights(e.clientX, e.clientY);
      }
    });

    const finishDrag = (e) => {
      if (!dragCtx || dragCtx.piece !== piece || dragCtx.pointerId !== e.pointerId) return;
      const ctx = dragCtx;
      dragCtx = null;

      if (!ctx.moved) {
        toggleSelectPiece(piece);
        return;
      }

      const targetSlot = findDropSlot(e.clientX, e.clientY);
      clearSlotHighlights();

      if (targetSlot && !targetSlot.classList.contains('filled')) {
        if (targetSlot.dataset.season === ctx.season) {
          if (ctx.placeholder) ctx.placeholder.remove();
          placePieceIntoSlot(piece, targetSlot);
          return;
        } else {
          audio.playWrong();
          targetSlot.classList.remove('wrong-shake');
          void targetSlot.offsetWidth;
          targetSlot.classList.add('wrong-shake');
          const sObj = getSeasonObj(ctx.season);
          showToast(`这张是「${sObj.char}」字画片，请放入对应的「${sObj.char}」画框哦~`);
        }
      }

      piece.classList.remove('dragging');
      piece.classList.add('floating');
      piece.style.left = '';
      piece.style.top = '';
      piece.style.width = '';
      piece.style.height = '';
      if (ctx.placeholder) ctx.placeholder.replaceWith(piece);
    };

    piece.addEventListener('pointerup', finishDrag);
    piece.addEventListener('pointercancel', finishDrag);
  }

  function toggleSelectPiece(piece) {
    const season = piece.dataset.season;
    if (state.selectedSeason === season) {
      clearSelection();
      return;
    }
    clearSelection();
    state.selectedSeason = season;
    piece.classList.add('selected');
    audio.playSelect();
    const sObj = getSeasonObj(season);
    showToast(`已选中「${sObj.char} · ${sObj.title}」，点击对应画框即可填入`);
  }

  function clearSelection() {
    state.selectedSeason = null;
    dom.floatingTray.querySelectorAll('.puzzle-piece.selected').forEach((p) => p.classList.remove('selected'));
  }

  function findDropSlot(x, y) {
    const slots = dom.puzzleBoard.querySelectorAll('.board-slot');
    for (const slot of slots) {
      const rect = slot.getBoundingClientRect();
      const pad = 16;
      if (x >= rect.left - pad && x <= rect.right + pad && y >= rect.top - pad && y <= rect.bottom + pad) {
        return slot;
      }
    }
    return null;
  }

  function updateSlotHighlights(x, y) {
    const hovered = findDropSlot(x, y);
    dom.puzzleBoard.querySelectorAll('.board-slot').forEach((slot) => {
      slot.classList.toggle('highlight-drop', slot === hovered && !slot.classList.contains('filled'));
    });
  }

  function clearSlotHighlights() {
    dom.puzzleBoard.querySelectorAll('.board-slot.highlight-drop').forEach((s) => s.classList.remove('highlight-drop'));
  }

  function bindBoardSlots() {
    dom.puzzleBoard.querySelectorAll('.board-slot').forEach((slot) => {
      slot.addEventListener('click', () => {
        const slotSeason = slot.dataset.season;

        if (state.storyPlayed && slot.classList.contains('interactive')) {
          openSeasonModal(slotSeason);
          return;
        }

        if (!slot.classList.contains('filled') && state.selectedSeason) {
          const piece = dom.floatingTray.querySelector(`.puzzle-piece[data-season="${state.selectedSeason}"]`);
          if (!piece) return;

          if (state.selectedSeason === slotSeason) {
            clearSelection();
            placePieceIntoSlot(piece, slot);
          } else {
            audio.playWrong();
            slot.classList.remove('wrong-shake');
            void slot.offsetWidth;
            slot.classList.add('wrong-shake');
            const sObj = getSeasonObj(state.selectedSeason);
            showToast(`选中的是「${sObj.char}」，请点选对应的「${sObj.char}」画框哦~`);
          }
        }
      });
    });
  }

  /* ========================================================================
     7. 拼图归位与闪烁特效
     ======================================================================== */
  function placePieceIntoSlot(piece, slot) {
    const seasonKey = slot.dataset.season;
    const seasonObj = getSeasonObj(seasonKey);

    piece.classList.remove('floating', 'dragging', 'selected');
    piece.classList.add('placed');
    piece.style.left = '';
    piece.style.top = '';
    piece.style.width = '';
    piece.style.height = '';

    slot.classList.add('filled', 'sparkling');
    slot.appendChild(piece);
    spawnSparkles(slot.querySelector('.slot-sparkle-layer'));

    state.placedMap[seasonKey] = true;
    state.placedCount += 1;
    audio.playPlace(state.placedCount);

    if (state.placedCount < 4) {
      showToast(`「${seasonObj.char} · ${seasonObj.title}」归位闪耀！（${state.placedCount}/4）`);
    } else {
      dom.guideBanner.innerHTML = '✦ <strong>春夏秋冬</strong>四时齐聚，流光闪烁！即将开启四季融合转圈画卷 ✦';
      dom.traySection.classList.add('collapsed');
      dom.stageLayout.classList.add('completed');
      showToast('四季拼图全部归位，流光已启！');

      setTimeout(() => {
        playStoryAnimation();
      }, 1300);
    }
  }

  function spawnSparkles(container) {
    container.innerHTML = '';
    const positions = [
      { top: '2%', left: '5%', delay: '0s' },
      { top: '6%', right: '5%', delay: '0.4s' },
      { bottom: '10%', left: '4%', delay: '0.8s' },
      { bottom: '4%', right: '7%', delay: '1.2s' },
      { top: '48%', right: '-3%', delay: '0.6s' }
    ];
    positions.forEach((pos) => {
      const star = document.createElement('span');
      star.className = 'sparkle-star';
      star.textContent = '✦';
      Object.entries(pos).forEach(([k, v]) => {
        if (k === 'delay') star.style.animationDelay = v;
        else star.style[k] = v;
      });
      container.appendChild(star);
    });
  }

  /* ========================================================================
     8. 剧情动画：华丽流光串联融合转圈 + 礼花花雨 + 放大聚焦 + 旁边显示节目
     ======================================================================== */
  class StoryFxEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.running = false;
      this.rafId = null;
      this.particles = [];
      this.ripples = [];
      this.nodePoints = []; // 当前 4 张拼图在特效画布中的坐标
    }

    start() {
      this.resize();
      this.particles = [];
      this.ripples = [];
      this.running = true;
      const loop = () => {
        if (!this.running) return;
        this.render();
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }

    stop() {
      this.running = false;
      if (this.rafId) cancelAnimationFrame(this.rafId);
      this.rafId = null;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      this.w = this.canvas.width = Math.max(1, Math.round(rect.width));
      this.h = this.canvas.height = Math.max(1, Math.round(rect.height));
    }

    /** 爆发一圈季节专属华丽花雨/星芒礼花 */
    burst(colors, count = 40, spread = 3.4) {
      const cx = this.w / 2;
      const cy = this.h / 2;
      this.ripples.push({ x: cx, y: cy, r: 22, maxR: this.w * 0.44, alpha: 0.9, color: colors[0] });
      this.ripples.push({ x: cx, y: cy, r: 10, maxR: this.w * 0.34, alpha: 0.75, color: '#f5cb66' });

      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.28;
        const speed = (Math.random() * 0.7 + 0.45) * spread;
        this.particles.push({
          x: cx + (Math.random() - 0.5) * 20,
          y: cy + (Math.random() - 0.5) * 20,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed,
          size: Math.random() * 4.5 + 2.5,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.14,
          color: colors[i % colors.length],
          shape: i % 3 === 0 ? 'star' : 'petal',
          life: 1,
          decay: Math.random() * 0.012 + 0.01
        });
      }
    }

    /** 在转圈节点身后洒下流光星屑拖尾 */
    emitTrail(x, y, color) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        size: Math.random() * 3.2 + 1.8,
        rot: Math.random() * Math.PI * 2,
        vrot: 0.08,
        color,
        shape: 'star',
        life: 0.95,
        decay: 0.025
      });
    }

    drawStar(ctx, x, y, r, rot, color, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * r * 1.4, Math.sin(a) * r * 1.4);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * r * 0.42, Math.sin(a + Math.PI / 4) * r * 0.42);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    render() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      // 1. 绘制串联四季节点的金色流光丝线
      if (this.nodePoints.length === 4) {
        ctx.save();
        ctx.beginPath();
        this.nodePoints.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.closePath();
        ctx.strokeStyle = 'rgba(244, 198, 92, 0.52)';
        ctx.lineWidth = 2.4;
        ctx.shadowColor = 'rgba(235, 148, 52, 0.7)';
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.restore();
      }

      // 2. 绘制扩散的金色/季节水彩光波涟漪
      for (let i = this.ripples.length - 1; i >= 0; i--) {
        const rp = this.ripples[i];
        rp.r += 4.2;
        rp.alpha *= 0.945;
        if (rp.r >= rp.maxR || rp.alpha <= 0.03) {
          this.ripples.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = rp.color;
        ctx.globalAlpha = rp.alpha;
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.restore();
      }

      // 3. 绘制星芒与花瓣粒子
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.982;
        p.vy = p.vy * 0.982 + 0.028;
        p.rot += p.vrot;
        p.life -= p.decay;
        if (p.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        if (p.shape === 'star') {
          this.drawStar(ctx, p.x, p.y, p.size, p.rot, p.color, p.life);
        } else {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = p.life * 0.9;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.2, p.size * 0.62, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }
  }

  const storyFx = new StoryFxEngine(dom.storyFxCanvas);

  function buildOrbitNodes() {
    dom.orbitSpinner.innerHTML = '';
    return SEASONS.map((season, idx) => {
      const node = document.createElement('div');
      node.className = 'orbit-node';
      node.dataset.index = String(idx);
      const card = createPieceElement(season, { floating: false });
      card.style.width = '100%';
      card.style.height = '100%';
      card.style.cursor = 'default';
      node.appendChild(card);
      dom.orbitSpinner.appendChild(node);
      return node;
    });
  }

  function getOrbitRadius() {
    const stageSize = dom.orbitStage.clientWidth || 480;
    return stageSize * 0.35;
  }

  function renderSideCard(bigChar, ribbon, title, poem, programs) {
    dom.sideSeasonBigChar.textContent = bigChar;
    dom.sideSeasonBigChar.classList.remove('pop');
    void dom.sideSeasonBigChar.offsetWidth;
    dom.sideSeasonBigChar.classList.add('pop');

    dom.storyStageTag.textContent = ribbon;
    dom.captionSeason.textContent = title;
    dom.captionPoem.textContent = poem;
    dom.captionPrograms.innerHTML = programs
      .map(
        (p) => `
        <div class="side-prog-row">
          <span class="side-prog-num">${p.id}</span>
          <div class="side-prog-text">
            <span class="side-prog-name">《${p.title}》</span>
            <span class="side-prog-actor">表演者：${p.performer}</span>
          </div>
        </div>
      `
      )
      .join('');
  }

  function playStoryAnimation() {
    clearStoryTimers();
    state.storyPlaying = true;
    dom.storyOverlay.classList.remove('hidden');
    dom.storyOverlay.removeAttribute('data-mood');
    storyFx.start();

    const nodes = buildOrbitNodes();
    const dots = Array.from(dom.storyDots.querySelectorAll('.dot'));

    const setActiveDot = (idx) => {
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    };

    const layoutOrbit = (baseAngleDeg, radiusScale = 1, focusIdx = -1, emitTrails = false) => {
      const R = getOrbitRadius() * radiusScale;
      const fxCx = storyFx.w / 2;
      const fxCy = storyFx.h / 2;
      const pts = [];

      nodes.forEach((node, i) => {
        const angleRad = ((baseAngleDeg + i * 90) * Math.PI) / 180;
        let x = Math.cos(angleRad) * R;
        let y = Math.sin(angleRad) * R;
        let scale = 0.88;

        node.classList.remove('is-focused', 'is-dimmed');
        if (focusIdx >= 0) {
          if (i === focusIdx) {
            x = x * 0.1;
            y = y * 0.1;
            scale = window.innerWidth <= 520 ? 1.44 : 1.54;
            node.classList.add('is-focused');
          } else {
            scale = 0.72;
            node.classList.add('is-dimmed');
          }
        }
        node.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale})`;

        const px = fxCx + x;
        const py = fxCy + y;
        pts.push({ x: px, y: py });
        if (emitTrails && Math.random() < 0.72) {
          storyFx.emitTrail(px, py, SEASONS[i].fxColors[0]);
        }
      });

      storyFx.nodePoints = focusIdx >= 0 ? [] : pts;
    };

    // 阶段 0：华丽四季融合转圈（丝滑旋转 540° + 金色连线拖尾 + 聚合光波礼花）
    setActiveDot(0);
    audio.playStoryStep(0);
    dom.orbitStage.classList.add('merging');
    dom.orbitCenterEmblem.style.opacity = '1';
    dom.orbitCenterEmblem.innerHTML = '<span>融</span>';
    storyFx.burst(['#e85a48', '#f5c85c', '#6ec485', '#7ab8e3'], 34, 3.2);
    renderSideCard(
      '融',
      '四时融合',
      '春夏秋冬 · 串联流转',
      '四张水彩画卷首尾相衔，融汇流光共启新春盛典',
      [{ id: '序', title: '春、夏、秋、冬四时汇聚', performer: '嘟嘟 & 金金 倾情呈献' }]
    );

    nodes.forEach((n) => (n.style.transition = 'none'));
    const spinDuration = 2600;
    const startTs = performance.now();
    let midBurstDone = false;

    const spinFrame = (now) => {
      if (!state.storyPlaying) return;
      const p = Math.min(1, (now - startTs) / spinDuration);
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const angle = -90 + eased * 540;
      const rScale = 1 - Math.sin(p * Math.PI) * 0.36;
      layoutOrbit(angle, rScale, -1, true);

      if (!midBurstDone && p >= 0.5) {
        midBurstDone = true;
        storyFx.burst(['#f5c85c', '#de483c', '#f293ab', '#5ac4b6'], 46, 4.1);
      }

      if (p < 1) {
        state.orbitRafId = requestAnimationFrame(spinFrame);
      } else {
        dom.orbitStage.classList.remove('merging');
        nodes.forEach((n) => (n.style.transition = ''));
        scheduleSeasonSpotlights();
      }
    };
    state.orbitRafId = requestAnimationFrame(spinFrame);

    // 阶段 1~4：依次轮转放大 春 -> 夏 -> 秋 -> 冬，爆出季节花雨，旁边清晰显示大号季字与节目内容
    const scheduleSeasonSpotlights = () => {
      const stepMs = 2550;

      SEASONS.forEach((season, idx) => {
        const t = setTimeout(() => {
          if (!state.storyPlaying) return;
          setActiveDot(idx + 1);
          audio.playStoryStep(idx + 1);
          dom.storyOverlay.setAttribute('data-mood', season.key);
          dom.orbitCenterEmblem.style.opacity = '0.28';
          dom.orbitCenterEmblem.innerHTML = `<span>${season.char}</span>`;

          const baseAngle = -90 - idx * 90;
          layoutOrbit(baseAngle, 1.06, idx, false);
          storyFx.burst(season.fxColors, 42, 3.8);

          const progs = getProgramsByIds(season.programIds);
          renderSideCard(
            season.char,
            `${season.char}之篇章`,
            `${season.char} · ${season.title}`,
            season.desc,
            progs
          );
        }, idx * stepMs);
        state.storyTimers.push(t);
      });

      // 阶段 5：合 · 春晚主题——四季（盛大新春金红礼花收官）
      const finaleTimer = setTimeout(() => {
        if (!state.storyPlaying) return;
        setActiveDot(5);
        audio.playStoryStep(5);
        dom.storyOverlay.setAttribute('data-mood', 'finale');
        dom.orbitStage.classList.add('merging');
        dom.orbitCenterEmblem.style.opacity = '1';
        dom.orbitCenterEmblem.innerHTML = '<span>合</span>';

        layoutOrbit(-45, 0.96, -1, false);
        storyFx.burst(['#de3e33', '#f5cb66', '#f293ab', '#6ec485'], 56, 4.4);
        const t2 = setTimeout(() => {
          if (state.storyPlaying) storyFx.burst(['#f7d06b', '#d94436', '#7ab8e3'], 40, 3.6);
        }, 650);
        state.storyTimers.push(t2);

        const specialProgs = getProgramsByIds([3, 10, 11]);
        renderSideCard(
          '合',
          '新春合鸣',
          '春晚主题——四季',
          '四时好戏连台，更有惊喜互动与压轴金曲',
          specialProgs
        );
      }, SEASONS.length * stepMs);
      state.storyTimers.push(finaleTimer);

      const endTimer = setTimeout(() => {
        finishStoryAnimation();
      }, (SEASONS.length + 1) * stepMs + 700);
      state.storyTimers.push(endTimer);
    };
  }

  function clearStoryTimers() {
    if (state.orbitRafId) {
      cancelAnimationFrame(state.orbitRafId);
      state.orbitRafId = null;
    }
    state.storyTimers.forEach((id) => clearTimeout(id));
    state.storyTimers = [];
  }

  function finishStoryAnimation() {
    clearStoryTimers();
    storyFx.stop();
    state.storyPlaying = false;
    state.storyPlayed = true;
    dom.orbitStage.classList.remove('merging');
    dom.storyOverlay.classList.add('hidden');
    dom.btnReplay.classList.remove('hidden');

    // 点亮置顶文字拼图：春晚主题——四季
    dom.titlePuzzle.classList.remove('locked');
    dom.titlePuzzle.classList.add('unlocked');
    dom.titleStatus.textContent = '✦ 点击查看完整节目单（共11个节目） ✦';

    // 激活四张季节拼图点击查看对应节目
    dom.puzzleBoard.querySelectorAll('.board-slot').forEach((slot) => {
      slot.classList.add('interactive');
      const sub = slot.querySelector('.piece-sub');
      if (sub) {
        sub.innerHTML = '<span class="click-chip">点击查看节目</span>';
      }
    });

    dom.guideBanner.innerHTML = '四季画卷已启封！点击任意<strong>季节拼图</strong>或置顶<strong>「春晚主题——四季」</strong>查看节目单';
    dom.unlockedFooter.classList.remove('hidden');
    showToast('已解锁四季节目单与完整节目单！');
  }

  /* ========================================================================
     9. 节目单卷轴弹窗
     ======================================================================== */
  function openSeasonModal(seasonKey) {
    const season = getSeasonObj(seasonKey);
    if (!season) return;
    const programs = getProgramsByIds(season.programIds);

    dom.modalTag.textContent = `${season.char}季专属节目`;
    dom.modalTitle.textContent = `${season.char} · ${season.title}`;
    dom.modalDesc.textContent = season.desc;
    dom.modalFooterNote.textContent = '提示：点击页面顶部「春晚主题——四季」可查看全部11个节目';
    renderProgramItems(programs);

    dom.programModal.classList.remove('hidden');
    audio.playModalOpen();
  }

  function openFullProgramModal() {
    dom.modalTag.textContent = '完整节目单 · 共 11 项';
    dom.modalTitle.textContent = '春晚主题——四季';
    dom.modalDesc.textContent = '春夏秋冬四时流转 · 嘟嘟与金金倾情呈献';
    dom.modalFooterNote.textContent = '演职人员：嘟嘟 · 金金  |  恭祝新春大吉，四季安康';
    renderProgramItems(FULL_PROGRAMS);

    dom.programModal.classList.remove('hidden');
    audio.playModalOpen();
  }

  function renderProgramItems(list) {
    dom.programList.innerHTML = list
      .map(
        (p) => `
        <li class="program-item">
          <span class="program-num">${p.id}</span>
          <div class="program-info">
            <div class="program-name">${p.title}</div>
            <div class="program-performer">表演者：${p.performer}</div>
          </div>
          <span class="program-season-pill pill-${p.season}">${p.tag}</span>
        </li>
      `
      )
      .join('');
  }

  function closeModal() {
    dom.programModal.classList.add('hidden');
  }

  /* ========================================================================
     10. 喜庆春节动态背景 Canvas（红梅花瓣、暖金箔纸屑、轻柔喜庆烟花星点）
     ======================================================================== */
  function initFestiveCanvas() {
    const canvas = document.getElementById('ambient-canvas');
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // 飘落红梅瓣与洒金纸屑
    const petals = Array.from({ length: 34 }, (_, idx) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 4.5 + 2.8,
      vx: (Math.random() - 0.5) * 0.5,
      vy: Math.random() * 0.55 + 0.25,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.03,
      isGold: idx % 3 === 0,
      alpha: Math.random() * 0.42 + 0.22
    }));

    // 柔和喜庆烟花微粒（仅在页面左右上角区域绽放，热闹又不抢主视野）
    const sparks = [];
    const fireworkColors = ['#d94638', '#e8a33a', '#eb6b7a', '#f2be54'];

    const spawnFirework = () => {
      const side = Math.random() < 0.5 ? 0.14 : 0.86;
      const cx = width * side + (Math.random() - 0.5) * 80;
      const cy = height * (0.15 + Math.random() * 0.22);
      const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
      for (let i = 0; i < 18; i++) {
        const ang = (Math.PI * 2 * i) / 18 + Math.random() * 0.15;
        const speed = Math.random() * 1.6 + 0.8;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed,
          life: 1,
          decay: Math.random() * 0.015 + 0.012,
          color
        });
      }
    };

    let lastFw = 0;
    const tick = (now) => {
      ctx.clearRect(0, 0, width, height);

      if (now - lastFw > 2800) {
        lastFw = now;
        spawnFirework();
      }

      // 绘制花瓣与金箔
      petals.forEach((p) => {
        p.x += p.vx + Math.sin(p.rot) * 0.28;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y > height + 12) {
          p.y = -12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        if (p.isGold) {
          ctx.fillStyle = '#dfaa42';
          ctx.fillRect(-p.size * 0.6, -p.size * 0.4, p.size * 1.2, p.size * 0.8);
        } else {
          ctx.fillStyle = '#e5686d';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // 绘制柔和烟花星点
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.018;
        s.life -= s.decay;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.2 * s.life, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.life * 0.55;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ========================================================================
     11. 事件绑定与启动
     ======================================================================== */
  function bindEvents() {
    dom.btnEnter.addEventListener('click', () => {
      audio.playEnter();
      dom.introScreen.classList.remove('active');
      dom.gameScreen.classList.add('active');
    });

    dom.btnSound.addEventListener('click', () => {
      audio.enabled = !audio.enabled;
      dom.soundLabel.textContent = audio.enabled ? '音效开' : '音效关';
      if (audio.enabled) audio.playSelect();
    });

    dom.titlePuzzle.addEventListener('click', () => {
      if (!state.storyPlayed) {
        audio.playWrong();
        showToast('请先拼齐春夏秋冬四张拼图，即可解锁完整节目单~');
        return;
      }
      openFullProgramModal();
    });

    dom.btnSkipStory.addEventListener('click', finishStoryAnimation);
    dom.btnReplay.addEventListener('click', () => {
      if (!state.storyPlaying) playStoryAnimation();
    });

    dom.btnCloseModal.addEventListener('click', closeModal);
    dom.programModal.addEventListener('click', (e) => {
      if (e.target === dom.programModal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !dom.programModal.classList.contains('hidden')) {
        closeModal();
      }
    });
  }

  initFestiveCanvas();
  initFloatingTray();
  bindBoardSlots();
  bindEvents();
})();
