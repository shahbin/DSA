// class Stack{
//     constructor(){
//         this.stack = []
//     }

//     isEmpty(){
//         return this.size() == 0
//     }

//     size(){
//         return this.stack.length
//     }

//     push(element){
//         return this.stack.push(element)
//     }

//     peek(){
//         if(this.isEmpty()){
//             return "Stack is empty, can't peek"
//         }
//         return this.stack[this.size() - 1]
//     }

//     pop(){
//         if(this.isEmpty()){
//             return "Stack is empty, can't get pop"
//         }
//         return this.stack.pop()
//     }
// }

// const stack = new Stack()
// stack.push(30)
// stack.push(20)
// stack.push(10)

// console.log(stack.peek())
// console.log(stack.size())
// console.log(stack.pop())
// console.log(stack.size())



// function reverseWords(s){
//     const splitS = s.split(' ')
//     const stack = []

//     for(let i of splitS){
//         stack.push(i)
//     }

//     let finalS = ""
//     while(stack.length){
//         const current = stack.pop()
//         if(current){
//             finalS += " " + current
//         }
//     }
//     return finalS.trim()

    
// }

// console.log(reverseWords("the sky is blue"));
// // Time comp - O(n)
//Space comp - O(n)



// function isValid(s){
//     const stack = []

//     for(let i=0; i<s.length; i++){
//         const char = s[i]

//         if(char === "(" || char === "[" || char === "{"){
//             stack.push(char)
//         }else if(char === ")" || char === "]"  || char === "}"){
//             if(isEmpty(stack)){
//                 return false
//             }

//             const top = stack.pop()
//             if(
//                 (char === ")" && top !== "(") ||
//                 (char === "]" && top !== "[") ||
//                 (char === "}" && top !== "{") 
//             ){
//                 return false
//             }
//         }
//     }
//     return isEmpty(stack)
// }

// function isEmpty(stack){
//     return stack.length == 0
// }

// const string1 = "([}])"
// console.log(isValid(string1));




// class Node{
//     constructor(value){
//         this.value = value
//         this.next = null
//     }
// }

// class Stack{
//     constructor(){
//         this.top = null
//     }

//     push(value){
//         const node = new Node(value)
//         node.next = this.top
//         this.top = node
//     }

//     pop(){
//         if(!this.top){
//             return null
//         }
//         let popValue = this.top.value
//         this.top = this.top.next
//         return popValue
//     }

//     print(){
//         let curr = this.top
//         while(curr){
//             console.log(curr.value);
//             curr = curr.next
            
//         }
//     }
// }


// const stack = new Stack()

// stack.push(10)
// stack.push(20)
// stack.push(30)
// stack.push(40)
// stack.pop()
// stack.print()


// stack reverse

// function reversingStack(str){
//     let stack=[]
//     for(let char of str){
//         stack.push(char)
//     }
//     let reversed  = ""
//     while(stack.length > 0){
//         reversed += stack.pop()
//     }
//     return reversed
// }
// console.log(reversingStack("shahbin"))



// stack palindrome
//.replace(/[^a-z0-9]/g, '')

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

// console.log(isPalindrome("school"));



//implementing stack using queues
// class Stack{
//     constructor(){
//         this.queue1=[]
//         this.queue2=[]
//     }
//     push(element){
//         this.queue1.push(element)
//     }
//     pop(){
//         while(this.queue1.length>1){
//             this.queue2.push(this.queue1.shift())
//         }
//         let popped=this.queue1.shift()
//         let temp=this.queue1
//         this.queue1=this.queue2
//         this.queue2=temp
//         return popped

//     }
//     peek(){
//         return this.queue1[this.queue1.length-1]
//     }
// }
// const stack= new Stack()
// stack.push(1)
// stack.push(2)
// stack.push(3)
// stack.push(4)
// stack.push(5)
// stack.pop()
// console.log(stack.peek())
// console.log(stack.queue1)
// //leetcode 225