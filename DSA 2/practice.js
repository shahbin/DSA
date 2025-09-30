// function bubbleSort(arr){
//     let swapped 
//     do{
//         swapped = false
//         for(let i=0; i<arr.length; i++){
//             if(arr[i] > arr[i+1]){
//                 let temp = arr[i]
//                 arr[i] = arr[i+1]
//                 arr[i+1] = temp
//                 swapped = true
//             }
//         }
//     }while(swapped){
//         return arr
//     }
// }

// const arr = [-2,-6,3,1,5,-4]     

// console.log(bubbleSort(arr))



// function insertionSort(arr){
//     for(let i=1; i<arr.length; i++){
//         let numToInsert = arr[i]
//         let j = i-1

//         while(j >= 0 && arr[j] > numToInsert){
//             arr[j+1] = arr[j]
//             j = j-1
//         }
//         arr[j+1] = numToInsert
//     }
//     return arr
// }

// const arr = [5,-2,6,1,3,9,-1,4]
// console.log(insertionSort(arr));



// function quickSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let pivot = arr[arr.length-1]
//     let left = []
//     let right = []

//     for(let i=0; i<arr.length-1; i++){
//         if(arr[i] < pivot){
//             left.push(arr[i])
//         }else{
//             right.push(arr[i])
//         }
//     }
//     return [...quickSort(left),pivot,...quickSort(right)]
// }


// const arr = [-4,3,6,1,10,-1]
// console.log(quickSort(arr));



// function mergeSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let mid = Math.floor(arr.length/2)
//     let left = mergeSort(arr.slice(0,mid))
//     let right = mergeSort(arr.slice(mid))

//     return merge(left,right)
// }

// function merge(left,right){
//     const sortedArr = []
//     while(left.length && right.length){
//         if(left[0] < right[0]){
//             sortedArr.push(left.shift())
//         }else{
//             sortedArr.push(right.shift())
//         }
//     }
//     return [...sortedArr, ...left, ...right]
// }

// const arr = [8,10,-3,7,-1]
// console.log(mergeSort(arr));



// function selectionSort(arr){
//     for(let i=0; i<arr.length-1; i++){
//         let minIndex = i

//         for(let j=i+1; j<arr.length; j++){
//             if(arr[j] < arr[minIndex]){
//                 minIndex = j
//             }
//         }

//         if(minIndex !== i){
//             [arr[i],arr[minIndex]] = [arr[minIndex] , arr[i]]
//         }
//     }
//     return arr
// }


// console.log(selectionSort([2,4,5,6,7,8,9,-5,6]))




// function reverseSentence(str){
//     const splitString = str.split(' ')                                   
//     const stack = []

//     for(let i of splitString){
//         stack.push(i)
//     }

//     let result = ""
//     while(stack.length){
//         const current = stack.pop()
//         if(current){
//             result += " "+current
//         }
//     }
//     return result
// }
// console.log(reverseSentence("the sky is blue"))



// function isValid(str){
//     const stack = []

//     for(let i=0; i<str.length; i++){
//         let char = str[i]

//         if(char === '(' || char === "{" || char === "["){
//             stack.push(char)
//         }else if(char === ')' || char === '}' || char === ']'){
//             if(stack.length === 0){
//                 return false
//             }
//             let top = stack.pop()

//             if( char === ')' && top !== '(' ||
//                 char === '}' && top !== '{' ||
//                 char === ']' && top !== '['
//             ){
//                 return false
//             }
//         }
//     }
//     return stack.length === 0
// }

// const string1 = "(][)"
// console.log(isValid(string1));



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

// console.log(isPalindrome("Malayalam"))



// function powerOfTwo(n){
//     let stack = []
//     for(let i=1; i<=n; i++){
//         stack.push(2 ** i)
//     }
//     while(stack.length > 0){
//         console.log(stack.pop())
//     }
// }
// powerOfTwo(5)


// let matrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];

// let result = [];

// for (let j = 0; j < matrix[0].length; j++) { 
//     let sum = 0;
//     for (let i = 0; i < matrix.length; i++) { 
//         sum += matrix[i][j];
//     }
//     result.push( sum);
// }

// matrix.push(result)

// console.log(matrix);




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
//         if(this.undoStack.length == 0){
//             console.log('Nothing to do');
//             return
//         }

//         let action = this.undoStack.pop()
//         this.redoStack.push(action)
//         console.log(`Undo: ${action}`);
        
//     }

//     redo(){
//         if(this.redoStack.length == 0){
//             console.log('Nothing to do')
//             return
//         }
//         let action = this.redoStack.pop()
//         this.undoStack.push(action)
//         console.log(`Redo: ${action}`)

//     }
// }

// let editor = new UndoRedo()

// editor.doAction('Hello')
// editor.doAction('World')

// editor.undo()  
// editor.undo()  

// editor.redo()
// editor.redo()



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
//             return 'Underflow, stack is empty'
//         }
//         return this.stack[this.size()-1]
//     }

//     pop(){
//         if(this.isEmpty()){
//             return "Underflow, stack is empty"
//         }
//         return this.stack.pop()
//     }

//     display() {
//         if (this.isEmpty()) {
//             console.log("Stack is empty");
//         } else {
//             console.log("Stack elements:", this.stack.join(", "));
//         }
//     }
// }

// const stack = new Stack()
// stack.push(30)
// stack.push(20)
// stack.push(10)
// stack.display()
// console.log(stack.peek())
// console.log(stack.pop())
// console.log(stack.size())



// class Stack{
//     constructor(){
//         this.q1 = []
//         this.q2 = []
//     }

//     push(element){
//         this.q1.push(element)
//     }

//    pop(){
//     if(this.q1.length === 0){
//         return "Underflow"
//     }
//     while(this.q1.length > 1){
//         this.q2.push(this.q1.shift())
//     }

//     const popped = this.q1.shift()

//     let temp = this.q1
//     this.q1 = this.q2
//     this.q2 = temp

//     return popped

//    }

//     peek(){
//         if(this.q1.length == 0){
//             return "Underflow"
//         }
//         return this.q1[this.q1.length-1]
//     }
// }


// const stack = new Stack();
// stack.push(1)
// stack.push(2)
// stack.push(3)
// stack.push(4)
// stack.push(5)
// stack.pop()
// console.log(stack.peek())
// console.log(stack.q1)




// class Queue{
//     constructor(){
//         this.q = []
//     }

//     size(){
//         return this.q.length
//     }

//     isEmpty(){
//         return this.size() == 0
//     }

//     enqueue(element){
//         this.q.push(element)
//     }

//     dequeue(){
//         if(this.isEmpty()){
//             return 'Underflow'
//         }
//         return this.q.shift()
//     }

//     front(){
//         if(this.isEmpty()){
//             return "No elements"
//         }
//         return this.q[0]
//     }

//     print(){
//         let q = ""
//         for(let i=0; i<this.size(); i++){
//             q += this.q[i] + " "
//         }
//         console.log(q);
//     }
// }

// const Q = new Queue

// Q.enqueue(5);
// Q.enqueue(15);
// Q.enqueue(25);

// Q.print();

// Q.dequeue();

// Q.print();

// console.log(Q.front());
// console.log(Q.size());



// class Queue{
//     constructor(){
//         this.s1 = []
//         this.s2 = []
//     }

//     enqueue(x){
//         this.s1.push(x)
//     }

//     dequeue(){
//         if(!this.s2.length){
//             while(this.s1.length){
//                 this.s2.push(this.s1.pop())
//             }
//         }
//         return this.s2.pop()
//     }

//     front(){
//         if(!this.s2.length){
//             while(this.s1.length){
//                 this.s2.push(this.s1.pop())
//             }
//         }
//         return this.s2[this.s2.length-1]
//     }
// }

// const queue = new Queue();
// queue.enqueue(1);
// queue.enqueue(2);
// queue.enqueue(3);
// queue.enqueue(4);
// queue.enqueue(5);

// queue.dequeue();

// console.log(queue.s2);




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

//     peek(){
//         if(!this.top){
//             return null
//         }
//         return this.top.value
//     }

//     print(){
//         let curr = this.top
//         let list = " "
//         while(curr){
//             list += `${curr.value} `
//             curr = curr.next
//         }
//         console.log(list)
//     }
// }


// const stack = new Stack();

// stack.push(10)
// stack.push(20)
// stack.push(30)
// stack.push(40)

// stack.pop() 
// console.log(stack.peek())
// stack.print()




// class CircularQueue{
//     constructor(cap){
//         this.cap = cap
//         this.item = new Array()
//         this.front = 0
//         this.rear = -1
//         this.size = 0
//     }

//     isEmpty(){
//         return this.size === 0
//     }

//     isFull(){
//         return this.size === this.cap
//     }

//     enqueue(val){
//         if(this.isFull()){
//             return 'Overflow'
//         }
//         this.rear = (this.rear+1)%this.cap
//         this.item[this.rear] = val
//         this.size++
//     }

//     dequeue(){
//         if(this.isEmpty()){
//             return "Underflow"
//         }
//         const rem = this.item[this.front]
//         this.front = (this.front+1)%this.cap
//         this.size--
//         return rem
//     }

//     getFront(){
//         if(this.isEmpty()){
//             return "Empty"
//         }
//         return this.item[this.front]
//     }                                                    

//     display(){
//         if(this.isEmpty()){
//             return "Empty"
//         }
//         const res = []
//         for(let i=0; i<this.size; i++){
//             let index = (this.front+i) % this.cap
//             res.push(this.item[index])
//         }
//         console.log(res)
//     }
// }

// let queue = new CircularQueue(5)

// queue.enqueue(1)
// queue.enqueue(3)
// queue.enqueue(4)
// queue.enqueue(9)
// queue.enqueue(8)

// queue.display()
// console.log("del: ", queue.dequeue())
// console.log("front: ", queue.getFront())


// class HashTable{
//     constructor(size){
//         this.table = new Array(size)
//         this.size = size
//     }

//     hash(key){
//         let total = 0
//         for(let i=0; i<key.length; i++){
//             total += key.charCodeAt(i)
//         }
//         return total % this.size
//     }

//     set(key,value){
//         const index = this.hash(key)
//         this.table[index] = value
//     }

//     get(key){
//         const index = this.hash(key)
//         return this.table[index]
//     }

//     remove(key){
//         const index = this.hash(key)
//         return this.table[index] = undefined
//     }

//     display(){
//         for(let i=0; i<this.table.length; i++){
//             if(this.table[i]){
//                 console.log(i,this.table[i])
//             }
//         }
//     }
// }

// const table = new HashTable(12)

// table.set('A','ashika')
// table.set('B','belwin')
// table.set('C','CH shahbin')
// table.set('D','devan')
// table.display()




// class HashTable{
//     constructor(size){
//         this.table = new Array(size)
//         this.size = size
//     }

//     hash(key){
//         let total = 0
//         for(let i=0; i<key.length; i++){
//             total += key.charCodeAt(i)
//         }
//         return total % this.size
//     }

//     set(key,value){
//         const index = this.hash(key)
//         const bucket = this.table[index]
//         if(!bucket){
//             this.table[index] = [[key,value]]
//         }else{
//             const sameKeyItem = bucket.find(item => item[0] === key)
//             if(sameKeyItem){
//                 sameKeyItem[1] = value
//             }else{
//                 bucket.push([key,value])
//             }
//         }
//     }

//     get(key){
//         const index = this.hash(key)
//         const bucket = this.table[index]
//         if(bucket){
//             const sameKeyItem = bucket.find(item => item[0] === key)
//             if(sameKeyItem){
//                 return sameKeyItem[1]
//             }
//         }
//         return undefined
//     }

//     remove(key){
//         const index = this.hash(key)
//         const bucket = this.table[index]
//         if(bucket){
//             const sameKeyItem = bucket.find(item => item[0] === key)
//             if(sameKeyItem){
//                 bucket.splice(bucket.indexOf(sameKeyItem),1)
//             }
//         }
//     }

//     display(){
//         for(let i=0; i<this.table.length; i++){
//             if(this.table[i]){
//                 console.log(i,this.table[i])
//             }
//         }
//     }
// }

// const table = new HashTable(20)
// table.set("name", "shahbin")
// table.set("age", 25)
// table.display()
// console.log(table.get("name"))

// table.set("mane", "Gopika")
// table.set("name", "Shamnad")
// // table.remove("name")
// table.display()




// class hashTable{
//     constructor(size){
//         this.table = new Array(size).fill(null)
//         this.size = size
//     }

//     hash(key){
//         return key % this.size
//     }

//     insert(key,value){
//         let index = this.hash(key)
//         let startIndex = index

//         while(this.table[index] !== null && this.table[index].key !== key){
//             index = (index+1) % this.size
//             if(index === startIndex){
//                 console.log("All checked")
//                 return
//             }
//         }
//         this.table[index] = {key,value}
//     }

//     search(key){
//         let index = this.hash(key)
//         let startIndex = index

//         while(this.table[index] !== null){
//             if(this.table[index].key === key){
//                 return this.table[index].value
//             }
//             index = (index+1)%this.size
//             if(index === startIndex)break
//         }
//         return null
//     }
// }

// let ht = new hashTable(5);
// ht.insert(1, "A");
// ht.insert(5, "B"); 
// ht.insert(11, "C"); 
// console.log(ht.search(6)); 
// console.log(ht.table);




// function evaluatePostfix(expression) {
//     let stack = []

//     for (let token of expression.split(" ")) {
//         if (!isNaN(token)) {
//             stack.push(Number(token))
//         } else {
//             let b = stack.pop()
//             let a = stack.pop()
//             switch (token) {
//                 case '+': stack.push(a + b); break
//                 case '-': stack.push(a - b); break
//                 case '*': stack.push(a * b); break
//                 case '/': stack.push(a / b); break
//             }
//         }
//     }
//     return stack.pop()
// }

// console.log(evaluatePostfix("4 5 + 2 -"))





// function pairSum(arr,target){
//     let pairs = []
//     for(let i=0; i<arr.length; i++){
//         for(let j=i+1; j<arr.length; j++){
//             if(arr[i]+arr[j] === target){
//                 let a = Math.min(arr[i],arr[j])
//                 let b = Math.max(arr[i],arr[j])
                
//                 let check = false
//                 for(let k=0; k<pairs.length; k++){
//                     if(pairs[k][0] === a && pairs[k][1] === b){
//                         check = true
//                         false
//                     }
//                 }
//                 if(!check){
//                     pairs.push([a,b])
//                 }
//             }
//         }
//     }
//     return pairs
// }

// console.log(pairSum([4,3,1,6,5,8,2,5,9,3],8))