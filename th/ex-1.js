function sortedFromMinToMax(numbers) {
    let n = numbers.length;
    let swapped;
  
    for (let i = 0; i < n - 1; i++) {
      swapped = false;
      for (let j = 0; j < n - i - 1; j++) {
        if (numbers[j] > numbers[j + 1]) {
          let temp = numbers[j];
          numbers[j] = numbers[j + 1];
          numbers[j + 1] = temp;
          swapped = true;
        }
      }
      if (!swapped) break;
    }
  
    return numbers;
  }
  
  const numbers = [64, 34, 25, 12, 22, 11, 90];
  console.log(sortedFromMinToMax(numbers)); 
  
