import notes from "./content/study-notes.json";

const DIGRAPHS: Record<string, string> = {
  きゃ: "kya",
  きゅ: "kyu",
  きょ: "kyo",
  しゃ: "sha",
  しゅ: "shu",
  しょ: "sho",
  ちゃ: "cha",
  ちゅ: "chu",
  ちょ: "cho",
  にゃ: "nya",
  にゅ: "nyu",
  にょ: "nyo",
  ひゃ: "hya",
  ひゅ: "hyu",
  ひょ: "hyo",
  みゃ: "mya",
  みゅ: "myu",
  みょ: "myo",
  りゃ: "rya",
  りゅ: "ryu",
  りょ: "ryo",
  ぎゃ: "gya",
  ぎゅ: "gyu",
  ぎょ: "gyo",
  じゃ: "ja",
  じゅ: "ju",
  じょ: "jo",
  びゃ: "bya",
  びゅ: "byu",
  びょ: "byo",
  ぴゃ: "pya",
  ぴゅ: "pyu",
  ぴょ: "pyo",
};

const KANA: Record<string, string> = {
  あ: "a",
  い: "i",
  う: "u",
  え: "e",
  お: "o",
  か: "ka",
  き: "ki",
  く: "ku",
  け: "ke",
  こ: "ko",
  さ: "sa",
  し: "shi",
  す: "su",
  せ: "se",
  そ: "so",
  た: "ta",
  ち: "chi",
  つ: "tsu",
  て: "te",
  と: "to",
  な: "na",
  に: "ni",
  ぬ: "nu",
  ね: "ne",
  の: "no",
  は: "ha",
  ひ: "hi",
  ふ: "fu",
  へ: "he",
  ほ: "ho",
  ま: "ma",
  み: "mi",
  む: "mu",
  め: "me",
  も: "mo",
  や: "ya",
  ゆ: "yu",
  よ: "yo",
  ら: "ra",
  り: "ri",
  る: "ru",
  れ: "re",
  ろ: "ro",
  わ: "wa",
  を: "o",
  ん: "n",
  が: "ga",
  ぎ: "gi",
  ぐ: "gu",
  げ: "ge",
  ご: "go",
  ざ: "za",
  じ: "ji",
  ず: "zu",
  ぜ: "ze",
  ぞ: "zo",
  だ: "da",
  ぢ: "ji",
  づ: "zu",
  で: "de",
  ど: "do",
  ば: "ba",
  び: "bi",
  ぶ: "bu",
  べ: "be",
  ぼ: "bo",
  ぱ: "pa",
  ぴ: "pi",
  ぷ: "pu",
  ぺ: "pe",
  ぽ: "po",
  ゔ: "vu",
  ぁ: "a",
  ぃ: "i",
  ぅ: "u",
  ぇ: "e",
  ぉ: "o",
  ゃ: "ya",
  ゅ: "yu",
  ょ: "yo",
  ゎ: "wa",
};

const HA_WORDS = [
  "はじめまして",
  "じどうはんばいき",
  "あさごはん",
  "ひるごはん",
  "ばんごはん",
  "おはよう",
  "はいいろ",
  "はんばい",
  "はたらき",
  "おはなみ",
  "はたち",
  "はつか",
  "ごはん",
  "はじめ",
  "はたら",
  "はなみ",
  "はは",
  "はち",
  "はっ",
  "はれ",
  "はん",
  "はな",
  "はつ",
].sort((a, b) => b.length - a.length);

const HE_WORDS = ["たいへん", "へや"].sort((a, b) => b.length - a.length);

const EXTRA: Record<string, string> = {
  あお: "あお",
  ありがとうございます: "ありがとうございます",
  二十四: "にじゅうよん",
  三十二: "さんじゅうに",
  十: "じゅう",
  三百: "さんびゃく",
  母はインド人です: "ははは インドじんです",
  日本語: "にほんご",
  日本人: "にほんじん",
  日本: "にほん",
  学生ですか: "がくせいですか",
  私は先生: "わたしはせんせい",
  これは私の本です: "これは わたし の ほんです",
  駅はどこですか: "えきは どこですか",
  七時半に起きます: "しちじ はん に おきます",
  九時半: "くじはん",
  電車で京都へ行きます: "でんしゃ で きょうとへ いきます",
  うちでパンを食べます: "うち で パンを たべます",
  水: "みず",
  飲みます: "のみます",
  です: "です",
  じん: "じん",
  ご: "ご",
  じ: "じ",
  はは: "はは",
  ふつか: "ふつか",
  英語: "えいご",
  人: "じん",
  語: "ご",
  母: "はは",
  時: "じ",
  半: "はん",
  二日: "ふつか",
};

const JAPANESE =
  /[\u3040-\u30ff\u4e00-\u9fff々ー]+(?:[・、。？！～〜0-9０-９]*[\u3040-\u30ff\u4e00-\u9fff々ー]+)*/g;

const lookup = new Map<string, string>();

function stripEnd(text: string) {
  return text.replace(/[。．？?！!]+$/g, "");
}

function remember(japanese: string, reading: string) {
  if (!japanese || !reading) return;
  lookup.set(japanese, reading);
  lookup.set(stripEnd(japanese), stripEnd(reading));
}

for (const section of notes) {
  for (const row of section.rows || []) {
    const japanese = row[0];
    const reading =
      row.length === 3 && /[\u3040-\u30ff]/.test(row[1])
        ? row[1]
        : /[\u3040-\u30ff]/.test(japanese) && !/[\u4e00-\u9fff]/.test(japanese)
          ? japanese
          : "";
    remember(japanese, reading);
  }
}
for (const [japanese, reading] of Object.entries(EXTRA)) remember(japanese, reading);

function toHiragana(input: string) {
  return input.replace(/[\u30a1-\u30f6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60),
  );
}

function protect(source: string, words: string[], from: string, mark: string) {
  let text = source;
  for (const word of words) {
    text = text.split(word).join(word.replaceAll(from, mark));
  }
  return text;
}

function prepare(input: string) {
  let text = toHiragana(input);
  text = text.replaceAll("こんにちは", "\uE000");
  text = text.replaceAll("こんばんは", "\uE001");
  text = text.replace(/(^|[、。\s・？?])はい/g, "$1\uE002い");
  text = protect(text, HA_WORDS, "は", "\uE002");
  text = protect(text, HE_WORDS, "へ", "\uE003");
  text = text.replaceAll("は", " わ ");
  text = text.replaceAll("へ", " え ");
  text = text.replaceAll("を", " お ");
  text = text.replaceAll("\uE002", "は");
  text = text.replaceAll("\uE003", "へ");
  return text;
}

function lastVowel(roma: string) {
  for (let i = roma.length - 1; i >= 0; i--) {
    if ("aiueo".includes(roma[i])) return roma[i];
  }
  return "";
}

function applySmall(prev: string, small: string) {
  const vowel = KANA[small] || "";
  if (!prev) return vowel;
  if (prev.endsWith("y") || prev.endsWith("sh") || prev.endsWith("ch") || prev.endsWith("j"))
    return prev + vowel;
  if (prev === "fu" && vowel === "a") return "fa";
  if (prev === "fu" && vowel === "i") return "fi";
  if (prev === "fu" && vowel === "e") return "fe";
  if (prev === "fu" && vowel === "o") return "fo";
  if (prev === "u" && vowel === "i") return "wi";
  if (prev === "u" && vowel === "e") return "we";
  if (prev === "u" && vowel === "o") return "wo";
  const stem = prev.replace(/[aiueo]$/, "");
  if (stem === "d" && vowel === "i") return "di";
  if (stem === "t" && vowel === "i") return "ti";
  return stem + vowel;
}

export function hasJapanese(text: string) {
  return /[\u3040-\u30ff\u4e00-\u9fff]/.test(text);
}

export function toRomaji(input: string) {
  if (!input) return "";
  if (/[A-Za-z]/.test(input) && !hasJapanese(input)) return input;
  if (/^ローマ字$|^ろおま字$|^ろーまじ$|^ローマじ$/.test(input.replace(/[。．]/g, "")))
    return "romaji";
  const source = prepare(input);
  let out = "";
  let geminate = false;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    if (ch === "\uE000") {
      out += "konnichiwa";
      continue;
    }
    if (ch === "\uE001") {
      out += "konbanwa";
      continue;
    }
    if (ch === "っ") {
      geminate = true;
      continue;
    }
    if (ch === "ー") {
      out += lastVowel(out);
      continue;
    }
    const pair = source.slice(i, i + 2);
    let roma = DIGRAPHS[pair] || "";
    if (roma) i++;
    else if (KANA[ch]) roma = KANA[ch];
    else {
      if (ch === "・") out += " · ";
      else if (ch === "、") out += ", ";
      else if (ch === "。") out += ".";
      else if (ch === "？") out += "?";
      else if (ch === "　" || ch === " ") out += " ";
      else if (ch === "～" || ch === "〜") out += "~";
      else out += ch;
      geminate = false;
      continue;
    }
    const small = source[i + 1] || "";
    if (["ぁ", "ぃ", "ぅ", "ぇ", "ぉ"].includes(small) && !DIGRAPHS[pair]) {
      roma = applySmall(roma, small);
      i++;
    }
    if (roma === "n") {
      const next = source[i + 1] || "";
      const nextRoma = DIGRAPHS[source.slice(i + 1, i + 3)] || KANA[next] || "";
      if (nextRoma && /^[aiueoy]/.test(nextRoma)) roma = "n'";
    }
    if (geminate && roma) {
      const cons = roma.startsWith("ch") ? "t" : roma[0];
      roma = cons + roma;
      geminate = false;
    }
    out += roma;
  }
  return readable(out);
}

function readable(roma: string) {
  let text = ` ${roma} `;
  text = text.replaceAll("jaarimasen", " ja arimasen");
  text = text.replaceAll("dewaarimasen", " dewa arimasen");
  text = text.replaceAll("de wa arimasen", " dewa arimasen");
  for (const word of [
    "gozaimasu",
    "kudasai",
    "shimashita",
    "shimasen",
    "shimasu",
    "mashou",
    "mashita",
    "deshita",
    "desu",
  ]) {
    text = text.replaceAll(word, ` ${word}`);
  }
  text = text.replace(/(desu|masu|masen|mashita)ka(?=[.?,\s]|$)/g, "$1 ka");
  return text.replace(/\s+/g, " ").replace(/ \./g, ".").replace(/ ,/g, ",").trim();
}

function readingFor(japanese: string) {
  const raw = japanese.trim();
  if (!raw) return "";
  if (lookup.has(raw)) return lookup.get(raw) || "";
  const stripped = stripEnd(raw);
  if (lookup.has(stripped)) return lookup.get(stripped) || "";
  if (/[\u4e00-\u9fff]/.test(raw)) return "";
  if (/[\u3040-\u30ff]/.test(raw)) return raw;
  return "";
}

export function romajiFor(japanese: string) {
  const reading = readingFor(japanese);
  return reading ? toRomaji(reading) : "";
}

export function kanaReading(row: string[]) {
  if (row.length === 3 && /[\u3040-\u30ff]/.test(row[1])) return row[1];
  return "";
}

export function romajiReading(row: string[]) {
  if (row.length === 3) {
    if (/[A-Za-z]/.test(row[1]) && !hasJapanese(row[1])) return row[1];
    return toRomaji(row[1]);
  }
  return romajiFor(row[0]);
}

export function withRomaji(text: string) {
  return text.replace(JAPANESE, (match, offset: number) => {
    const before = text.slice(0, offset);
    if (before.lastIndexOf("(") > before.lastIndexOf(")")) return match;
    if ([...match].length === 1 && /^[\u3040-\u30ff]$/.test(match)) return match;
    const roma = romajiFor(match);
    if (!roma) return match;
    const after = text.slice(offset + match.length);
    const paren = after.match(/^\s*\(([^)]*)\)/);
    if (paren) {
      if (paren[1].toLowerCase().includes(roma.toLowerCase())) return match;
      return match;
    }
    return `${match} (${roma})`;
  }).replace(
    /([\u3040-\u30ff\u4e00-\u9fff々ー]+(?:[・、。？！～〜0-9０-９]*[\u3040-\u30ff\u4e00-\u9fff々ー]+)*)\s*\(([^)]*)\)/g,
    (full, japanese: string, inside: string) => {
      const roma =
        romajiFor(japanese) ||
        (/[\u3040-\u30ff]/.test(inside) && !/[\u4e00-\u9fff]/.test(inside)
          ? toRomaji(inside)
          : "");
      if (!roma || inside.toLowerCase().includes(roma.toLowerCase())) return full;
      return `${japanese} (${inside} · ${roma})`;
    },
  );
}

export function exampleRomaji(example: string) {
  const japanese = example.split("•")[0].split("=")[0].trim();
  return romajiFor(japanese);
}

export function romajiLine(text: string) {
  const bits: string[] = [];
  for (const match of text.matchAll(JAPANESE)) {
    const roma = romajiFor(match[0]);
    if (roma) bits.push(roma);
  }
  return bits.join(" · ");
}
