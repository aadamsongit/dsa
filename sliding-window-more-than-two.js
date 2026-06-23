// longest substring with no more than 2 distinct characters

// create a string

function longestSubstringNoMoreThanTwoDistinct(s) {
  let start = 0;
  let bestLength = 0;
  const seen = new Map();

  for (let scan = 0; scan < s.length; scan++) {
    let char = s[scan];

    // use get method to compute the value for the key

    seen.set(char, (seen.get(char) || 0) + 1);

    // check if the Map has more than 2 distinct characters

    while (seen.size > 2) {
      let leavingChar = s[start];
      let newCount = seen.get(leavingChar) - 1;

      seen.set(leavingChar, newCount);

      if (newCount == 0) {
        seen.delete(leavingChar);
      }

      start++;
    }

    const currentLength = scan - start + 1;
    bestLength = Math.max(bestLength, currentLength);
  }
  return bestLength;
}

console.log(longestSubstringNoMoreThanTwoDistinct("eceba")); // 3
console.log(longestSubstringNoMoreThanTwoDistinct("aabbbaacdd")); // sanity check
console.log(longestSubstringNoMoreThanTwoDistinct("eeee")); // 4
