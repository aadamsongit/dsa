// initialize start and bestLength: scan will be initialized in the for loop

// const s = "abbababcabcd";

function findLongestSubstring(s) {
  let start = 0;
  let bestLength = 0;

  const seen = new Set();

  for (let scan = 0; scan < s.length; scan++) {
    const char = s[scan];

    // logic to check if the character is in the Set and add if not

    while (seen.has(char)) {
      seen.delete(s[start]);
      start++;
    }

    seen.add(char);

    currentLength = scan - start + 1;
    bestLength = Math.max(bestLength, currentLength);

    console.log({
      start,
      scan,
      char,
      seen: [...seen],
      currentLength,
      bestLength,
    });
  }

  return bestLength;
}

console.log(findLongestSubstring("abbababcabcd"));
