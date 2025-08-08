function sortedByScore(studentsInfo) {
  let n = studentsInfo.length;
  let swapped;

  for (let i = 0; i < n - 1; i++) {
    swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      if (studentsInfo[j].score < studentsInfo[j + 1].score) {
        let temp = studentsInfo[j];
        studentsInfo[j] = studentsInfo[j + 1];
        studentsInfo[j + 1] = temp;
        swapped = true;
      }
    }
    if (!swapped) break;
  }

  return studentsInfo;
}

const studentsInfo = [
  { firstname: "John", lastname: "Doe", score: 85 },
  { firstname: "Jane", lastname: "Smith", score: 92 },
  { firstname: "James", lastname: "Johnson", score: 78 },
  { firstname: "Emily", lastname: "Davis", score: 88 },
];

const result = sortedByScore(studentsInfo);
console.log(result);

