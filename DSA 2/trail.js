// Merge Sort an array of objects by their age

// function mergeSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let mid = Math.floor(arr.length/2)
//     let left = arr.slice(0,mid)
//     let right = arr.slice(mid)

//     return merge(mergeSort(left),mergeSort(right))
// }

// function merge(left,right){
//     const result = []
//     let i = 0
//     let j = 0

//     while(i < left.length && j < right.length){
//         if(left[i].age > right[j].age){
//             result.push(left[i])
//             i++
//         }else{
//             result.push(right[j])
//             j++
//         }
//     }
//     return [...result,...left.slice(i),...right.slice(j)]
// }


// const people = [
//     { name: "Alice", age: 25 },
//     { name: "Bob", age: 32 },
//     { name: "Charlie", age: 20 },
//     { name: "David", age: 28 }
//   ];
  
// console.log(mergeSort(people));




// function isPalindrome(word){
//     return word === word.split("").reverse().join('')
// }

// function longestPalindrome(){
//     const words = sentence.toLowerCase().split(/[^a-z0-9]+/)
//     let longest = ""

//     for(let word of words){
//         if(isPalindrome(word) && word.length > longest.length){
//             longest = word
//         }
//     }
//     return longest
// }

// const sentence = "Madam Arora teaches malayalam and Hannah loves racecar and civic duties detartrated.";
// console.log( longestPalindrome(sentence));



// function reversing(str){
//     let stack = []
//     for(let char of str){
//         stack.push(char)
//     }

//     let reversed = ""
//     while(stack.length > 0){
//         reversed += stack.pop()
//     }
//     return reversed
// }

// console.log(reversing("hello"));



// function reversing(str){
//     let stack = []
//     for(let char of str){
//         stack.push(char)
//     }

//     let reversed=""
//     while(stack.length > 0){
//         reversed += stack.pop()
//     }
//     return reversed
// }

// console.log(reversing("hey"));


// function reverseWords(str){
//     let splitStr = str.split(' ')
//     let stack = []

//     for(let i of splitStr){
//         stack.push(i)
//     }

//     let final = ""
//     while(stack.length){
//         let curr = stack.pop()
//         if(curr){
//             final += " " + curr
//         }
//     }
//     return final.trim()
// }
// console.log(reverseWords("the sky is blue"));


// function reversing(str){
//     let stack = []
//     for(let char of str){
//         stack.push(char)
//     }

//     let reversed = ""
//     while(stack.length > 0){
//         reversed += stack.pop()
//     }    
//     return reversed
// }                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  

// console.log(reversing("gopika"));


// function is(s){
//     let stack = []

//     for(let i=0; i<s.length; i++){
//         const char = s[i]
    

//         if(char === "(" || char === "[" || char === "{"){
//             stack.push(char)
//         }else if(char === ")" || char === "]" || char === "}"){
//             if(stack.length == 0){
//                 return false
//             }

//             const top = stack.pop()

//             if( char === ")" && top !== "(" ||
//                 char === "]" && top !== "[" ||
//                 char === "}" && top !== "{" 
//             ){
//                 return false
//             }
//         }
//     }
//     return stack.length == 0
// }

// const strng = "[({})]"
// console.log(isValid(strng));



// var mergeTwoLists = function(list1, list2) {
//     const dummy = new ListNode(1)
//     let curr = dummy

//     while(list1 !== null && list2 !== null){
//         if(list1.val < list2.val){
//             curr.next = list1
//             list1 = list1.next
//         }else{
//             curr.next = list2
//             list2 = list2.next
//         }
//         curr = curr.next
//     }
//     curr.next = list1 !== null ? list1 : list2
//     return dummy.next
// };


// var isAnagram = function(s, t) {
//     if(s.length !== t.length){
//         return false
//     }

//     let freq = {}
//     for(let char of s){
//         freq[char] = (freq[char]||0)+1
//     }

//     for(let char of t){
//         if(!freq[char]){
//             return false
//         }
//         freq[char]--
//     }
//     return true
// };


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

// console.log(bubbleSort([7,3,-4,2,-1]));


// function insertionSort(arr){
//     for(let i=0; i<arr.length; i++){
//         let n = arr[i]
//         let j = i-1

//         while(j >= 0 && arr[j] > n){
//             arr[j+1] = arr[j]
//             j = j-1
//         }
//         arr[j+1] = n
//     }
//     return arr
// }
// console.log(insertionSort([7,3,-4,2,-1]));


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
//     return [...quickSort(left) , pivot , ...quickSort(right)]
// }

// console.log(quickSort([7,3,-4,2,-1]));



// function mergeSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let mid = Math.floor(arr.length/2)
//     let leftArr = arr.slice(0,mid)
//     let rightArr = arr.slice(mid)

//     return merge(mergeSort(leftArr),mergeSort(rightArr))
// }

// function merge(leftArr,rightArr){
//     let sortedArr = []
//     while(leftArr.length && rightArr.length){
//         if(leftArr[0] <= rightArr[0]){
//             sortedArr.push(leftArr.shift())
//         }else{
//             sortedArr.push(rightArr.shift())
//         }
//     }
//     return [...sortedArr,...leftArr,...rightArr]
// }

// console.log(mergeSort([7,3,-4,2,-1]));


// function selectionSort(arr){
//     let n = arr.length
//     for(let i=0; i<n-1; i++){
//         let min = i
//         for(let j=i+1; j<n; j++){
//             if(arr[j] < arr[min]){
//                 min = j
//             }
//         }
//         if(min !== i){
//             [arr[i] , arr[min]] = [arr[min] , arr[i]]
//         }
//     }
//     return arr
// }
// console.log(selectionSort([7,3,-4,2,-1]));



// function isValid(str){
//     let stack = []

//     for(let i=0; i<str.length; i++){
//         const char = str[i]
    

//     if(char === "(" || char === "[" || char === "{" ){
//         stack.push(char)
//     }else if(char === ")" || char === "]" || char === "}" ){
//         if(stack.length == 0){
//             return false
//         }

//         const top = stack.pop()
//         if( char === ")" && top !== "(" ||
//             char === "]" && top !== "[" ||
//             char === "}" && top !== "{" 
//         ){
//             return false
//         }
//     }
// }
// return stack.length == 0
// }

// console.log(isValid("[{]}"))


// class Stack{
//     constructor(){
//         this.stack = []
//     }

//     size(){
//         return this.stack.length 
//     }

//     isEmpty(){
//         return this.size() == 0
//     }

//     push(element){
//         return this.stack.push(element)
//     }

//     peek(){
//         if(this.isEmpty()){
//             return "Empty"
//         }
//         return this.stack[this.size()-1]
//     }

//     pop(){
//         if(this.isEmpty()){
//             return "underflow"
//         }
//         return this.stack.pop()
//     }

//     print(){
//         return this.stack.join(' ')
//     }
// }

// const stack = new Stack()
// stack.push(40)
// stack.push(50)
// stack.push(60)
// stack.push(70)
// console.log(stack.print());
// console.log(stack.pop());
// console.log(stack.peek());
// console.log(stack.size());



// class Queue{
//     constructor(){
//         this.queue = []
//     }

//     size(){
//         return this.queue.length
//     }

//     isEmpty(){
//         return this.size() == 0
//     }

//     enqueue(element){
//         return this.queue.push(element)
//     }

//     dequeue(){
//         if(this.isEmpty()){
//             return "Underflow"
//         }
//         return this.queue.shift()
//     }

//     front(){
//         if(this.isEmpty()){
//             return "Empty"
//         }
//         return this.queue[0]
//     }
//     print(){
//         return this.queue.join(' ')
//     }
// }

// const q = new Queue()
// q.enqueue(10)
// q.enqueue(20)
// q.enqueue(30)
// q.enqueue(40)
// console.log(q.print());
// console.log(q.dequeue());
// console.log(q.front());



// class Queue {
//     constructor() {
//         this.s1 = []
//         this.s2 = []
//     }

//     enqueue(element){
//         this.s1.push(element)
//     }

//     dequeue(){
//         if(!this.s2.length){
//             while(this.s1.length){
//                 this.s2.push(this.s1.pop())
//             }
//         }
//         return this.s2.pop()
//     }
// }

// const q = new Queue()
// q.enqueue(1)
// q.enqueue(2)
// q.enqueue(3)
// q.enqueue(4)
// q.enqueue(5)
// q.dequeue()
// console.log(q.s2);



// class Stack{
//     constructor(){
//         this.q1 = []
//         this.q2 = []
//     }
//     push(element){
//         this.q1.push(element)
//     }

//     pop(){
//         while(this.q1.length > 1){
//             this.q2.push(this.q1.shift())
//         }
//         let popped = this.q1.shift()
//         let temp = this.q1
//         this.q1 = this.q2
//         this.q2 = temp
//         return popped
//     }
// }

// const stack= new Stack()
// stack.push(1)
// stack.push(2)
// stack.push(3)
// stack.push(4)
// stack.push(5)
// stack.pop()
// console.log(stack.q1)










// class CircularQueue {
//     constructor(size) {
//       this.size = size;
//       this.queue = new Array(size).fill(null);
//       this.front = -1;
//       this.rear = -1;
//     }
  
//     enqueue(value) {
//       if ((this.rear + 1) % this.size === this.front) {
//         console.log("Queue is Full");
//         return;
//       }
  
//       if (this.front === -1) {
//         this.front = this.rear = 0;
//       } else {
//         this.rear = (this.rear + 1) % this.size;
//       }
  
//       this.queue[this.rear] = value;
//     }
  
//     dequeue() {
//       if (this.front === -1) {
//         console.log("Queue is Empty");
//         return null;
//       }
  
//       const removed = this.queue[this.front];
//       this.queue[this.front] = null;
  
//       if (this.front === this.rear) {
//         // Only one element was in queue
//         this.front = this.rear = -1;
//       } else {
//         this.front = (this.front + 1) % this.size;
//       }
  
//       return removed;
//     }
  
//     display() {
//       if (this.front === -1) {
//         console.log("Queue is Empty");
//         return;
//       }
  
//       let result = [];
//       let i = this.front;
//       while (true) {
//         result.push(this.queue[i]);
//         if (i === this.rear) break;
//         i = (i + 1) % this.size;
//       }
  
//       console.log("Queue elements:", result.join(" -> "));
//     }
//   }
  
//   // Example usage
//   const cq = new CircularQueue(5);
//   cq.enqueue(10);
//   cq.enqueue(20);
//   cq.enqueue(30);
//   cq.enqueue(40);
//   cq.enqueue(50); // Queue is full
//   cq.display();
//   cq.dequeue();
//   cq.dequeue();
//   cq.display();
  
//   cq.enqueue(60);
//   cq.enqueue(70);
//   cq.display();





// class CircularQueue{
//   constructor(size){
//     this.size = size
//     this.queue = new Array(size).fill(null)
//     this.front = -1
//     this.rear = -1
//   }

//   enqueue(value){
//     if((this.rear + 1) % this.size === this.front){
//       console.log("Queue is full");
//       return
//     }

//     if(this.front === -1){
//       this.front = this.rear = 0
//     }else {
//       this.rear = (this.rear + 1) % this.size
//     }
//     this.queue[this.rear] = value
//   }
//   dequeue(){
//     if(this.front === -1){
//       console.log("Queue is empty");
//       return null
//     }
//     const removed = this.queue[this.front]
//     this.queue[this.front] = null

//     if(this.front === this.rear){
//       this.front = this.rear = -1
//     }else{
//       this.front = (this.front + 1) % this.size
//     }

//     return removed
//   }

//   display(){
//     if (this.front === -1){
//       console.log("Queue is empty");
//       return
//     }

//     let result = []
//     let i = this.front
//     while(true){
//       result.push(this.queue[i])
//       if(i === this.rear) break
//       i = (i + 1) % this.size
//     }
//     console.log(result.join(" "));
    
//   }

// }

//   const cq = new CircularQueue(5);
//   cq.enqueue(10);
//   cq.enqueue(20);
//   cq.enqueue(30);
//   cq.enqueue(40);
//   cq.enqueue(50);
//   cq.enqueue(50);
//   cq.dequeue()
//   cq.enqueue(50)
//   cq.display();




// class Hashtable{
//     constructor(size){
//         this.table=new Array(size)
//         this.size = size
//     }
//     hash(key){
//         let total=0
//         for(let i =0 ;i<key.length;i++){
//             total+=key.charCodeAt(i)
//         }
//         return total%this.size
//     }
//     set(key,value){
//         const index = this.hash(key)
//         this.table[index]=value
//     }
//     get(key){
//         const index = this.hash(key)
//         return this.table[index]
//     }
//     remove(key){
//         const index = this.hash(key)
//         this.table[index]=undefined
//     }
//     display(){
//         for(let i= 0 ;i<this.table.length;i++){
//             if(this.table[i]){
//                 console.log(i,this.table[i])
//             }
//         }
//     }
    
// }

// const table = new Hashtable(50)
// table.set("name","Gopika")
// table.set("age",20)
// table.display()
// table.get("age")
// table.remove("age")
// table.display()



// class hashTable{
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
//         this.table[index] = undefined
//     }
//     display(){
//         for(let i=0; i<this.table.length; i++){
//             if(this.table[i]){
//                 console.log(i,this.table[i]);             
//             }
//         }
//     }
// }

// const table = new hashTable(50)
// table.set("name","Shahbin")
// table.set("age",20)
// table.display()
// table.get("place")
// table.remove("age")
// table.display()




// class hashTable{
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
//         this.table[index] = undefined
//     }
//     display(){
//         for(let i=0; i<this.table.length; i++){
//             if(this.table[i]){
//                 console.log(i,this.table[i])
//             }
//         }
//     }
// }


// const table = new hashTable(50)
// table.set("name","Shahbin")
// table.set("age",20)
// table.display()
// table.get("place")
// table.remove("age")
// table.display()




// class hashTable{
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
//         let bucket = this.table[index]
//         if(!bucket){
//             this.table[index] = [[key,value]]
//         }else{
//             let sameKey = bucket.find((item)=>item[0]===key)
//             if(sameKey){
//                 sameKey[1] = value
//             }else{
//                 bucket.push([key,value])
//             }
//         }
//     }
//     get(key){
//         const index = this.hash(key)
//         let bucket = this.table[index]
//         if(bucket){
//             let sameKey = bucket.find((item)=> item[0]=== key)
//             if(sameKey){
//                 return sameKey[1]
//             }
//             return undefined
//         }
//     }
//     remove(key){
//         const index = this.hash(key)
//         let bucket = this.table[index]
//         if(bucket){
//             let sameKey = bucket.find((item) => item[0] === key)
//             if(sameKey){
//                 bucket.splice(bucket.indexOf(sameKey),1)
//             }else{
//                 return -1
//             }
//         }
//     }

//     display(){
//         for(let i=0; i<this.table.length; i++){
//             if(this.table[i]){
//                 console.log(i,this.table[i]);         
//             }
//         }
//     }
// }


// const table = new hashTable(10)
// table.set("name","gopika")
// table.set("age",20)
// table.set("mane","jyothika")
// table.display()
// console.log(table.get("age"))
// table.remove("name")
// table.display()




// class hashTable{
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
//         let bucket = this.table[index]
//         if(!bucket){
//             this.table[index] = [[key,value]]
//         }else{
//             let sameKey = bucket.find((item) => item[0] === key)
//             if(sameKey){
//                 sameKey[1] == value
//             }else{
//                 bucket.push([key,value])
//             }
//         }
//     }

//     get(key){
//         const index = this.hash(key)
//         let bucket = this.table[index]
//         if(bucket){
//             let sameKey = bucket.find((item) => item[0] === key)
//             if(sameKey){
//                 return sameKey[1]
//             }else{
//                 return undefined
//             }
//         }
//     }

//     remove(key){
//         const index = this.hash(key)
//         let bucket = this.table[index]
//         if(bucket){
//             let sameKey = bucket.find((item) => item[0] == key)
//             if(sameKey){
//                 bucket.splice(bucket.indexOf(sameKey),1)
//             }else{
//                 return -1
//             }
//         }
//     }

//     display(){
//         for(let i=0; i<this.table.length; i++){
//             if(this.table[i]){
//                 console.log(i,this.table[i]);
//             }
//         }
//     }
// }


// const table = new hashTable(10)
// table.set("name","gopika")
// table.set("age",20)
// table.set("mane","jyothika")
// table.display()
// console.log(table.get("age"))
// table.remove("name")
// table.display()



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
//     }while(swapped)
//         return arr
// }
// const arr = [-2,-6,3,1,5,-4]
// console.log(bubbleSort(arr))


// function insertionSort(arr){
//     for(let i=0; i<arr.length-1; i++){
//         let num = arr[i]
//         let j = i-1

//         while(j >= 0 && arr[j] > num){
//             arr[j+1] = arr[j]
//             j = j-1
//         }
//         arr[j+1] = num
//     }
// }
// const arr = [5,-2,6,1,3,9,-1,4]
// insertionSort(arr)
// console.log(arr)


// function quickSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let pivot = arr[arr.length - 1]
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
//     let left = arr.slice(0,mid)
//     let right = arr.slice(mid)

//     return merge(mergeSort(left),mergeSort(right))
// }

// function merge(left,right){
//     const sortedArr = []
//     while(left.length && right.length){
//         if(left[0] <= right[0]){
//             sortedArr.push(left.shift())
//         }else{
//             sortedArr.push(right.shift())
//         }
//     }
//     return [...sortedArr,...left,...right]
// }
// const arr = [8,10,-3,7,-1]
// console.log(mergeSort(arr));


// function selectionSort(arr){
//     let n = arr.length

//     for(let i=0; i<n-1; i++){
//         let min = i

//         for(let j=i+1; j<n; j++){
//             if(arr[j] < arr[min]){
//                 min = j
//             }
//         }

//         if(min !== i){
//             [arr[i], arr[min]] = [arr[min], arr[i]]
//         }
//     }
//     return arr
// }

// console.log(selectionSort([2,4,5,6,7,8,9,-5,6]))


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
//             return "Empty"
//         }
//         return this.stack[this.size()-1]
//     }
//     pop(){
//         if(this.isEmpty()){
//             return "Empty"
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
// console.log(stack.pop())
// console.log(stack.pop())



// class Stack{
//     constructor(){
//         this.queue1 = []
//         this.queue2 = []
//     }
//     push(element){
//         this.queue1.push(element)
//     }
//     pop(){
//         while(this.queue1.length > 1){
//             this.queue2.push(this.queue1.shift())
//         }
//         let popped = this.queue1.shift()
//         let temp = this.queue1
//         this.queue1 = this.queue2
//         this.queue2 = temp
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


// class Queue{
//     constructor(){
//         this.queue = []
//     }
//     size(){
//         return this.queue.length
//     }
//     isEmpty(){
//         return this.size() == 0
//     }
//     enqueue(element){
//         this.queue.push(element)
//     }
//     dequeue(){
//         if(this.isEmpty()){
//             return "Empty"
//         }
//         return this.queue.shift()
//     }
//     front(){
//         if(this.isEmpty()){
//             return "empty"
//         }
//         return this.queue[0]
//     }
//     print(){
//         let q = ""
//         for(let i=0; i<this.size(); i++){
//             q += this.queue[i] + " "
//         }

//         console.log(q)
//     }
// }

// const myQ = new Queue()

// myQ.enqueue(5)
// myQ.enqueue(15)
// myQ.enqueue(25)
// myQ.dequeue()

// myQ.print()
// myQ.print()
// console.log(myQ.dequeue());
// console.log(myQ.front());
// console.log(myQ.size());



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

// const queue=new Queue()
// queue.enqueue(1)
// queue.enqueue(2)
// queue.enqueue(3)
// queue.enqueue(4)
// queue.enqueue(5)
// queue.dequeue()
// console.log(queue.s2)



// function reverseWord(str){
//     let split = str.split('')
//     let stack = []

//     for(let i of split){
//         stack.push(i)
//     }

// let final = ""
//     while(stack.length){
//         let current = stack.pop()
//         if(current){
//             final +=  current
//         }
        
//     }
//     return final.trim()
// }
// console.log(reverseWord("the sky is blue"))


// function reversing(str){
//     let stack = []
//     for(let i of str){
//         stack.push(i)
//     }

//     let reverse = ""
//     while(stack.length > 0){
//         reverse += stack.pop()
//     }
//     return reverse
// }


// console.log(reversingStack("shahbin"))



// function mergeSort(arr){
//     if(arr.length <= 1){
//         return arr
//     }

//     let mid = Math.floor(arr.length/2)
//     let left = arr.slice(0,mid)
//     let right = arr.slice(mid)

//     return merge(left,right)
// }

// function merge(left,right){
//     let result = []
//     let i=0
//     let j=0

//     while(i < left.length && j < right.length){
//         if(left[i].age > right[j].age){
//             result.push(left[i])
//             i++
//         }else{
//             result.push(right[j])
//             j++
//         }
//     }
//     return result.concat(left.slice(i)).concat(right.slice(j))
// }



// let arr = [
//     { name: "gopika", age: 20 },
//     { name: "shamnad", age: 21 },
//     { name: "shahbin", age: 22 }
// ]

// let sortedArr = mergeSort(arr)
// console.log(sortedArr)


// function isValid(s){
//     const stack = []

//     for(let i=0; i<s.length; i++){
//         const char = s[i]

//         if(char === "(" || char === "[" || char === "{"){
//             stack.push(char)
//         }else if(char === ")" || char === "]" || char === "}"){
//             if(stack.length == 0){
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
//     return stack.length == 0
// }


// const string1 = ""
// console.log(isValid(string1));


