function validateCode(code){
  let str=code.toString();
  if(str[0]==="1"||str[0]==="2"||str[0]==="3"){
    return true
  } else {
    return false
  }
};
// Reverses the order of elements in a listc
function reverseList(list) {

    return list.reverse();
}
// Returns the sum of all the multiples of 3 or 5 below the number passed in
function expressionMatter(a, b, c) {
  return Math.max((a+b+c),(a*b*c),(a*b+c),(a*(b+c)),(a+b*c),((a+b)*c));
}
//

function peopleWithAgeDrink(old) {
  if (old<14){
    return "drink toddy"
    
  }else if(old<18){
    return "drink coke"
  } else if (old<21 ){
    return  "drink beer"
  } else if(old>=21){
    return "drink whisky"
  }
    
  
  
};
// function that returns the number into word

function switchItUp(number){
let array=["Zero","One","Two","Three","Four", "Five","Six","Seven", "Eight","Nine"];

return array[number]??"invalid number"

};
// function that check word is palindrome
function isPalindrome(str){
  let orginalStr=str.toLowerCase();
  let reversedStr=orginalStr.split("").reverse().join("");
  return orginalStr === reversedStr
}
console.log(isPalindrome("mon"));