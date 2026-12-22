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
  const words = {
    en: {
      number:"Find the number", count:"How many stars?", match:"Which story is this?",
      order:"Tap the pictures in story order", translate:"Which word matches the number?",
      solve:"What’s the answer?", missing:"Find the missing number", sequence:"What comes next?",
      larger:"Which is greater?", smaller:"Which is smaller?", odd:"Find the odd number", even:"Find the even number",
      money:"How much is one cake?", story:"How many jewels does each sailor get?",
      price:(a,b)=> b + " cakes cost " + a + " coins in total.",
      share:(a,b)=> "Sindbad shares " + a + " jewels equally among " + b + " sailors.",
      signs:["plus","minus","times","divided by","what number"]
    },
    es: {
      number:"Busca el número", count:"¿Cuántas estrellas hay?", match:"¿Qué cuento es?",
      order:"Toca las imágenes en orden", translate:"¿Cómo se escribe el número?",
      solve:"¿Cuál es el resultado?", missing:"Busca el número que falta", sequence:"¿Qué número sigue?",
      larger:"¿Cuál es mayor?", smaller:"¿Cuál es menor?", odd:"Busca el número impar", even:"Busca el número par",
      money:"¿Cuánto cuesta un pastel?", story:"¿Cuántas joyas recibe cada marinero?",
      price:(a,b)=> b + " pasteles cuestan " + a + " monedas en total.",
      share:(a,b)=> "Simbad reparte " + a + " joyas por igual entre " + b + " marineros.",
      signs:["más","menos","por","entre","qué número"]
    },
    ko: {
      number:"숫자를 찾아요", count:"별이 몇 개예요?", match:"어떤 이야기일까요?",
      order:"이야기 순서대로 그림을 눌러요", translate:"숫자를 한글로 어떻게 쓸까요?",
      solve:"정답은 무엇일까요?", missing:"빈칸에 들어갈 숫자는?", sequence:"다음 숫자는?",
      larger:"어느 쪽이 더 클까요?", smaller:"어느 쪽이 더 작을까요?", odd:"홀수를 찾아요", even:"짝수를 찾아요",
      money:"케이크 한 개는 동전 몇 개일까요?", story:"선원 한 명당 보석을 몇 개 받을까요?",
      price:(a,b)=> "케이크 " + b + "개의 값은 모두 동전 " + a + "개예요.",
      share:(a,b)=> "신드바드가 보석 " + a + "개를 선원 " + b + "명에게 똑같이 나눠 줘요.",
      signs:["더하기","빼기","곱하기","나누기","어떤 수"]
    }
  };
  function describe(q, lang) {
    const w = words[lang];
    const {a,b,type,answer} = q;
    const prompt = w[q.rule || type] || w.solve;
    let clue = "";
    const operators = {add:"+", subtract:"−", multiply:"×", divide:"÷"};
    if (operators[type]) clue = a + " " + operators[type] + " " + b + " = ?";
    if (type === "number") clue = number(answer,lang);
    if (type === "translate") clue = String(answer);
    if (type === "missing") clue = b + " × □ = " + a;
    if (type === "sequence") clue = [...q.sequence,"?"].join(", ");
    if (type === "money") clue = w.price(a,b);
    if (type === "story") clue = w.share(a,b);
    const labels = q.options.map(v=>type === "translate" ? number(v,lang) : String(v));
    const spoken = clue.replace(/ = \?$/, "").replace(/[+−×÷□]/g, s=>w.signs["+−×÷□".indexOf(s)]);
    return {prompt, clue, labels, speech:prompt+" "+spoken};
  }
  return { number, words, describe };
})();
if (typeof module !== "undefined") module.exports = PuzzleLanguages;
