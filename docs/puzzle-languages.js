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
    en: { number: "Find the number", count: "How many stars?", multiply: "What’s the answer?", match: "Which story is this?", order: "Tap the pictures in story order", times: "times" },
    es: { number: "Busca el número", count: "¿Cuántas estrellas hay?", multiply: "¿Cuál es el resultado?", match: "¿Qué cuento es?", order: "Toca las imágenes en orden", times: "por" },
    ko: { number: "숫자를 찾아요", count: "별이 몇 개예요?", multiply: "정답은 무엇일까요?", match: "어떤 이야기일까요?", order: "이야기 순서대로 그림을 눌러요", times: "곱하기" },
  };
  return { number, words };
})();
if (typeof module !== "undefined") module.exports = PuzzleLanguages;
