function areAnagrams(str1: string, str2: string): boolean {

    let s1:string= str1.toLowerCase().split("").sort().join();
    let s2:string= str2.toLowerCase().split("").sort().join();

    return s1===s2

    
}


console.log(areAnagrams("listen", "silent")); // true
console.log(areAnagrams("hello", "world"));   // false
console.log(areAnagrams("race", "care"));     // true