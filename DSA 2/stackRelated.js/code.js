// Sentence reverse

// function reverseSentence(str){
//     const splitS = str.split(' ')
//     const stack = []

//     for(let i of splitS){
//         stack.push(i)
//     }
    
//     let result = ""
//     while(stack.length){
//         const current = stack.pop()
//         if(current){
//             result += " "+ current
//         }
//     }
//     return result
// }
// console.log(reverseSentence("the sky is blue"));



//Valid Anagram
// function isValid(s){
//     const stack = []

//     for(let i=0; i<s.length; i++){
//         let char = s[i]

//         if(char === '(' || char === '[' || char === '{'){
//             stack.push(char)
//         }else if(char === ')' || char === ']' || char === '}'){
//             if(stack.length == 0){
//                 return false
//             }

//             let top = stack.pop()

//             if( char === ')' && top !== '(' ||
//                 char === ']' && top !== '[' ||
//                 char === '}' && top !== '{'
//             ){
//                 return false
//             }

//         }
//     }
//     return stack.length == 0
// }

// const string1 = "([])"
// console.log(isValid(string1));




// Reverse String

// function reverseString(str){
//     const stack = []

//     for(let char of str){
//         stack.push(char)
//     }
//     let reversed = ""
//     while(stack.length){
//         reversed += stack.pop()
//     }
//     return reversed
// }
// console.log(reverseString("shahbin"))



//Palindrome

// function isPalindrome(str){
//     let stack = []
//     let cleaned = str.toLowerCase()

//     for(let char of cleaned){
//         stack.push(char)
//     }

//     for(let char of cleaned){
//         if(char !== stack.pop()){
//             return false
//         }
//     }
//     return true
// }

// console.log(isPalindrome("Malayalam"));




// UNDO-REDO

// class UndoRedo{
//     constructor(){
//         this.undoStack = []
//         this.redoStack = []
//     }

//     doAction(action){
//         this.undoStack.push(action)
//         this.redoStack = []
//         console.log(`Action done: ${action}`);
//     }

//     undo(){
//         if(this.undoStack.length === 0){
//             console.log('Nothing to undo');
//             return
//         }
//         let action = this.undoStack.pop()
//         this.redoStack.push(action)
//         console.log(`Undo: ${action}`);
//     }

//     redo(){
//         if(this.redoStack.length == 0){
//             console.log("Nothing to redo");
//             return
//         }
//         let action = this.redoStack.pop()
//         this.undoStack.push(action)
//         console.log(`Redo: ${action}`)
//     }
// }

// let editor = new UndoRedo();

// editor.doAction("Type 'Hello'");
// editor.doAction("Type 'World'");
// editor.undo()  
// editor.undo() 
// editor.redo()
// editor.redo()





// //Power of 2
// function printPowersOfTwo(n) {
//   let stack = [];
//   for (let i = 1; i <= n; i++) {
//     stack.push(2 ** i);
//   }
//   while (stack.length > 0) {
//     console.log(stack.pop());
// }
// }
// printPowersOfTwo(5)




// function monotonicStack(arr){
//     let n = arr.length
//     let result = new Array(n).fill(-1)
//     let stack = []

//     for(let i = n-1; i >= 0; i--){
//         while(stack.length > 0 && stack[stack.length-1] <= arr[i]){
//             stack.pop()
//         }
//         if(stack.length > 0){
//             result[i] = stack[stack.length-1]
//         }
//         stack.push(arr[i])
//     }
//     return result
// }

// let arr = [4,2,7,9,1]
// console.log(monotonicStack(arr))




// function sorting(stack){
//     let temp = []
    
//     while(stack.length){
//         let curr = stack.pop()
        
//         while(temp.length && temp[temp.length-1] < curr){
//             stack.push(temp.pop())
//         }
//         temp.push(curr)

//     }
//     while(temp.length){
//         stack.push(temp.pop())
//     }
//     return stack
// }

// let arr = [4,8,2,7,8,5,4]
// console.log(sorting(arr))




// function sortArray(arr) {
//     let stack1 = [];
//     let stack2 = [];
//     for(let i=0; i<arr.length; i++){
//         stack1.push(arr[i])
//     }
    
//     while(stack1.length > 0){
//         let temp = stack1.pop()
        
//         while(stack2.length > 0 && stack2[stack2.length-1] > temp){
//             stack1.push(stack2.pop())
//         }
//         stack2.push(temp)
//     }
//     return stack2
// }

// console.log(sortArray([5, 1, 4, 2, 8]))





class MinStack {
    constructor() {
        this.stack = [];     
        this.minStack = [];  
    }

    push(val) {
        this.stack.push(val);

        if (this.minStack.length === 0 || val <= this.getMin()) {
            this.minStack.push(val);
        }
    }

    pop() {
        let removed = this.stack.pop();

        if (removed === this.getMin()) {
            this.minStack.pop();
        }
    }

    top() {
        return this.stack[this.stack.length - 1];
    }

    getMin() {
        return this.minStack[this.minStack.length - 1];
    }
}
