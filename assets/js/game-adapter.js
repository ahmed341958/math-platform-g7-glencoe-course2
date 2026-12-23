window.GameAdapter = {
  async loadFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const gParam = Number(params.get('grade'));
    const cId = params.get('course');
    const chId = params.get('chapter');
    const cur = window.EMBEDDED_CURRICULUM;
    const banks = window.EMBEDDED_QUESTION_BANKS;
    const gObj = cur.grades.find(g => g.grade === gParam) || cur.grades[0];
    const cObj = gObj.courses.find(c => c.id === cId) || gObj.courses[0];
    const chObj = cObj.chapters.find(ch => ch.id === chId) || cObj.chapters[0];
    const bank = banks[chObj.dataFile];
    return { grade: gObj.label, course: cObj.title, chapter: chObj.title, count: bank ? bank.questions.length : 0 };
  }
};
