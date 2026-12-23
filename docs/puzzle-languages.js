const PuzzleLanguages = (() => {
  const units = {
    en: "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "),
    es: "cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve".split(" "),
  };
  const tens = {
    en: "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split(" "),
    es: "_ _ veinte treinta cuarenta cincuenta sesenta setenta ochenta noventa".split(" "),
  };
  function number(n, lang) {
    if (lang === "ko") {
      if (n === 0) return "영";
      const digit = " 일 이 삼 사 오 육 칠 팔 구".split(" ");
      return (n >= 100 ? "백" : "") + (n % 100 >= 10 ? digit[Math.floor(n / 10) % 10 > 1 ? Math.floor(n / 10) % 10 : 0] + "십" : "") + digit[n % 10];
    }
    if (n >= 100) {
      const hundred = lang === "en" ? "one hundred" : n === 100 ? "cien" : "ciento";
      return hundred + (n === 100 ? "" : " " + number(n - 100, lang));
    }
    if (units[lang][n]) return units[lang][n];
    return tens[lang][Math.floor(n / 10)] + (n % 10 ? (lang === "es" ? " y " : "-") + units[lang][n % 10] : "");
  }
  const prompts = {
    number:"Find the number", count:"How many stars?", match:"Which story is this?",
    order:"Tap the pictures in story order", translate:"Which word matches the number?",
    missing:"Find the missing number", sequence:"What comes next?",
    larger:"Which is greater?", smaller:"Which is smaller?", odd:"Find the odd number", even:"Find the even number",
  };
  const wordProblems = {
    money: {lead:"What does each cake ", verb:"cost"},
    story: {lead:"How many jewels does each sailor ", verb:"get"}
  };
  const operators = {add:"+", subtract:"−", multiply:"×", divide:"÷"};
  const signs = {"+":"plus","−":"minus","×":"times","÷":"divided by","□":"what number","=":"equals"};
  function describe(q, lang) {
    const {a,b,type,answer} = q;
    const problem = wordProblems[type];
    const prompt = problem ? problem.lead + problem.verb + "?" : prompts[q.rule || type] || "What’s the answer?";
    // Keep one side in digits. The other side teaches number words.
    // Never substitute numbers in a picture path or in the answer model.
    const parts = [];
    const literal = text => parts.push({text,lang:"en"});
    const verb = text => parts.push({text,lang:"en",role:"verb"});
    const operand = n => parts.push({text:lang === "en" ? String(n) : number(n,lang),lang,
      role:problem ? "quantity" : "operand"});
    if (operators[type]) {
      operand(a); literal(" " + operators[type] + " "); operand(b); literal(" = ?");
    } else if (type === "number") {
      parts.push({text:number(answer,lang),lang});
    } else if (type === "translate") {
      literal(String(answer));
    } else if (type === "missing") {
      operand(b); literal(" × □ = "); operand(a);
    } else if (type === "sequence") {
      for (const n of q.sequence) { operand(n); literal(", "); }
      literal("?");
    } else if (type === "money") {
      operand(b); literal(" cakes "); verb("cost"); literal(" "); operand(a); literal(" coins in total.");
    } else if (type === "story") {
      literal("Sindbad "); verb("shares"); literal(" "); operand(a); literal(" jewels equally among "); operand(b); literal(" sailors.");
    }
    const wordChoices = type === "translate" || (lang !== "en" && ["count","compare","odd"].includes(type));
    const labels = q.options.map(value => wordChoices
      ? String(value).replace(/\d+/g, digits => number(Number(digits),lang)) : String(value));
    const spoken = [{text:prompt,lang:"en"}];
    for (const part of parts) {
      const text = part.text.replace(/ = \?$/, "").replace(/[+−×÷□=]/g, sign=>signs[sign]);
      const last = spoken.at(-1);
      if (!text.trim()) continue;
      if (/^[,.? ]+$/.test(text)) last.text += text.trim();
      else if (part.lang === last.lang) last.text += " " + text.trim();
      else spoken.push({lang:part.lang,text:text.trim()});
    }
    return {prompt, problem, parts, clue:parts.map(p=>p.text).join(""), labels,
      answerLang:wordChoices ? lang : "en", spoken, speech:spoken.map(p=>p.text).join(" ").trim()};
  }
  return { number, describe };
})();
if (typeof module !== "undefined") module.exports = PuzzleLanguages;
