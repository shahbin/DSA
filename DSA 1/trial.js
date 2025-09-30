// function summation(n){
//     let sum=0
//     for(let i=0; i<=n; i++){
//         sum += i
//     }
//     return sum
// }
// console.log(summation(4))


// function fibonacci(n){
//     const fib = [0,1]
//     for(let i=2; i<n; i++){
//         fib[i] = fib[i-1]+fib[i-2]
//     }
//     return fib
// }
// console.log(fibonacci(6))


// function fibonacci(n){
//     const fib = [0,1,1]
//     for(let i=3; i<n; i++){
//         fib[i] = fib[i-1] + fib[i-2]
//     }
//     return fib
// }

// console.log(fibonacci(10))


// function factorial(n){
//     let result = 1
//     for(let i=2; i<=n; i++){
//         result = result * i
//     }
//     return result
// }

// console.log(factorial(0));
// console.log(factorial(1));
// console.log(factorial(4));
// console.log(factorial(5));


// function isPrime(n){
//     if(n<2){
//         return false
//     }

//     for(let i=2; i<Math.sqrt(n); i++){
//         if(n%i === 0){
//             return false
//         }
//     }
//     return true
// }

// console.log(isPrime(100))
// Big-O = O(sqrt(n))



// function isPowerOfTwo(n){
//     if(n < 1){
//         return false
//     }
//     while(n > 1){
//         if(n % 2 !== 0){
//             return false
//         }
//         n = n/2
//     }
//     return true
// }

// console.log(isPowerOfTwo(1));
// console.log(isPowerOfTwo(2));
// console.log(isPowerOfTwo(5));
// console.log(isPowerOfTwo(8));
// Big-O = O(logn)


// function isPowerOfTwoBitwise(n){
//     if(n < 1){
//         return false
//     }
//     return (n & (n-1)) === 0
// }

// console.log(isPowerOfTwoBitwise(1));
// console.log(isPowerOfTwoBitwise(2));
// console.log(isPowerOfTwoBitwise(5));
// console.log(isPowerOfTwoBitwise(8));


//Recursive fibonacci sequence

// function recursiveFibonacci(n){
//     if(n < 2){
//         return n
//     }
//     return recursiveFibonacci(n-1)+recursiveFibonacci(n-2)
// }

// console.log(recursiveFibonacci(0))
// console.log(recursiveFibonacci(1))
// console.log(recursiveFibonacci(5))
// console.log(recursiveFibonacci(7))
// O(n) - Iterative
// O(2^n) - Recursive


// function recursiveFactorial(n){
//     if(n === 0){
//         return 1
//     }
//     return n * recursiveFactorial(n-1)
// }

// console.log(recursiveFactorial(5));
// console.log(recursiveFactorial(0));
// console.log(recursiveFactorial(1));
// console.log(recursiveFactorial(2));
// console.log(recursiveFactorial(3));
// console.log(recursiveFactorial(4));
//Big-O = O(n)



//Linear search

// let arr = [-5,3,4,10,2,6]
// let t = 30

// for (let i = 0; i < arr.length; i++) {
//     if(arr[i] === t){
//         console.log(i);
        
//     }
//     console.log(-1);
//     break
// }


// function linearSearch(arr,target) {
//     for(let i=0; i<arr.length; i++){
//         if(arr[i] === target){
//             return i
//         }
//     }
//     return -1
// }

// console.log(linearSearch([3,12,7,8,10,4,22],10));
// console.log(linearSearch([3,12,7,8,10,4,22],100));
// Big-O = O(n)


//Binary Search

// function binarySearch(arr,target){
//     let leftIndex = 0
//     let rightIndex = arr.length - 1

//     while(leftIndex <= rightIndex){
//         let middleIndex = Math.floor((leftIndex + rightIndex) / 2)
//         if(target === arr[middleIndex]){
//             return middleIndex
//         }

//         if(target < arr[middleIndex]){
//             rightIndex = middleIndex - 1
//         }else{
//             leftIndex = middleIndex + 1
//         }
//     }
//     return -1

// }

// console.log(binarySearch([-5,2,4,6,10],10));
// console.log(binarySearch([-5,2,4,6,10],50));
//Big-O = O(logn)


// function recursiveBinarySearch(arr,target){
//     return search(arr,target,0,arr.length-1)
// }

// function search(arr,target,leftIndex,rightIndex){
//     if(leftIndex > rightIndex){
//         return -1
//     }
//     let middleIndex = Math.floor((leftIndex + rightIndex) / 2)
//     if(target === arr[middleIndex]){
//         return middleIndex
//     }

//     if(target < arr[middleIndex]){
//         return search(arr,target,leftIndex,middleIndex - 1)
//     }else {
//         return search(arr,target,middleIndex + 1 , rightIndex)
//     }

// }

// console.log(recursiveBinarySearch([-5,2,4,6,10],10));
// console.log(recursiveBinarySearch([-5,2,4,6,10],20));
// Big-O = O(logn)





// class Queue {
//     constructor(){
//         this.items = []
//     }

//     enqueue(element){
//         this.items.push(element)
//     }

//     dequeue(){
//         return this.items.shift()
//     }

//     isEmpty(){
//         return this.items.length === 0
//     }

//     peek(){
//         if(!this.isEmpty()){
//             return this.items[0]
//         }
//         return null
//     }

//     size(){
//         return this.items.length
//     }

//     print(){
//         console.log(this.items.toString());
        
//     }
// }

// const queue = new Queue()
// console.log(queue.isEmpty());

// queue.enqueue(10)
// queue.enqueue(20)
// queue.enqueue(30)
// queue.enqueue(40)
// queue.enqueue(50)
// console.log(queue.size());
// queue.print()
// console.log(queue.dequeue());
// console.log(queue.peek());





// class Queue {
//     constructor(){
//         this.items = {}
//         this.rear = 0
//         this.front = 0
//     }

//     enqueue(element){
//         this.items[this.rear] = element
//         this.rear++
//     }

//     dequeue(){
//         const item = this.items[this.front]
//         delete this.items[this.front]
//         this.front++
//         return item
//     }

//     isEmpty(){
//         return this.rear - this.front === 0
//     }

//     peek() {
//         return this.items[this.front]
//     }

//     size() {
//         return this.rear - this.front
//     }

//     print() {
//         console.log(this.items);
//     }
// }

// const queue = new Queue()
// console.log(queue.isEmpty())

// queue.enqueue(10)
// queue.enqueue(20)
// queue.enqueue(30)
// queue.enqueue(40)
// console.log(queue.size())
// queue.print()
// console.log(queue.dequeue());
// console.log(queue.peek());







//Circular Queue

// class CircularQueue {
//     constructor(capacity){
//         this.items = new Array(capacity)
//         this.capacity = capacity
//         this.currentLength = 0
//         this.rear = -1
//         this.front = -1
//     }

//     isFull(){
//         return this.currentLength === this.capacity
//     }

//     isEmpty() {
//         return this.currentLength === 0
//     }

//     enqueue(element) {
//         if(!this.isFull()){
//             this.rear = (this.rear + 1) % this.capacity
//             this.items[this.rear] = element
//             this.currentLength += 1
//             if(this.front === -1) {
//                 this.front = this.rear
//             }
//         }
//     }

//     dequeue() {
//         if(this.isEmpty()){
//             return null
//         }
//         const item = this.items[this.front]
//         this.items[this.front] = null
//         this.front = (this.front + 1) % this.capacity
//         this.currentLength -= 1
//         if(this.isEmpty()) {
//             this.front = -1
//             this.rear = -1
//         }
//         return item
//     }

//     peek() {
//         if(!this.isEmpty()){
//             return this.items[this.front]
//         }
//         return null
//     }

//     print() {
//         if(this.isEmpty()){
//             console.log('Queue is empty');     
//         } else {
//             let i 
//             let string = ''
//             for(i = this.front; i !== this.rear; i = (i+1) % this.capacity){
//                 string += this.items[i] + ' '
//             }
//             string += this.items[i]
//             console.log(string);     
//         }
//     }

// }

// const queue = new CircularQueue(5)
// console.log(queue.isEmpty());

// queue.enqueue(10)
// queue.enqueue(20)
// queue.enqueue(30)
// queue.enqueue(40)
// queue.enqueue(50)

// console.log(queue.isFull());
// queue.print()

// console.log(queue.dequeue());
// console.log(queue.peek());
// queue.print()
// queue.enqueue(60)
// queue.print()




//Binary search using recursion

// function binarySearch(arr,target,low,high){
//     if(low > high){
//         return -1
//     }

//     let mid = Math.floor((low + high)/2)

//     if(arr[mid] === target){
//         return mid
//     }

//     if(arr[mid] > target) {
//         return binarySearch(arr,target,low,mid-1)
//     }

//     return binarySearch(arr,target,mid+1,high)
// }

// const arr = [1,3,5,7,9,11,13]
// const target = 9


// console.log(binarySearch(arr,target,0,arr.length-1));



// function findThirdLargest(arr) {
//     if (arr.length < 3) {
//         return "Array must have at least 3 elements";
//     }

//     let unique = [...new Set(arr)]

//     let first = -Infinity, second = -Infinity, third = -Infinity;

//     for (let i = 0; i < unique.length; i++) {
//         if (unique[i] > first) {
//             third = second;
//             second = first;
//             first = unique[i];
//         } else if (unique[i] > second) {
//             third = second;
//             second = unique[i];
//         } else if (unique[i] > third) {
//             third = unique[i];
//         }
//     }

//     return third;
// }


// let arr = [1, 5, 5, 3, 9, 2];
// console.log(findThirdLargest(arr)); 




// function countOccurrences(arr, target) {
//     let count = 0;
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] === target) {
//             count++;
//         }
//     }
//     return count
// }

// const arr = [1, 2, 3, 4, 2, 5, 2, 6];
// const target = 2;

// console.log(countOccurrences(arr, target))






// function binarySearch(arr,target,low,high){
//     if(low > high){
//         return -1
//     }

//     let middle = Math.floor((low + high)/2) 

//     if (arr[middle] === target){
//         return middle
//     }

//     if(arr[middle] > target){
//         return binarySearch(arr,target,low,mid-1)
//     }

//     return binarySearch(arr,target,mid+1,high)
// }




// const arr = [1,3,5,7,9]
// const target = 5

// console.log(binarySearch(arr,target,0,arr.length-1));


// class Node {
//     constructor(value){
//         this.value = value
//         this.next = null
//     }
// }

// class LinkedList{
//     constructor(){
//         this.head = null
//         this.size = 0
//     }

//     prepend(value){
//         const node = new Node(value)
//         if(this.head === null){
//             this.head = node
//         }else{
//             node.next = this.head
//             this.head = node
//         }
//         this.size++
//     }

    // insert(index,value){
    //     if(index < 0 || index > this.size ){
    //         return
    //     }
    //     if(index === 0){
    //         this.prepend(value)
    //     }
    //     else {
    //         const node = new Node (value)
    //         let prev = this.head
    //         for(let i=0; i<index-1; i++){
    //             prev = prev.next
    //         }

    //         node.next = prev.next
    //         prev.next = node
    //         this.size++
    //     }
    // }

//     print(){
//         if(this.head === null){
//             console.log("List is empty");
            
//         }
//         let curr = this.head
//         let listValues = ''
//         while(curr){
//             listValues += `${curr.value} `
//             curr = curr.next
//         }
//         console.log(listValues);
        
//     }

//     reverse(){
//         let previous = null
//         let curr = this.head
//         while(curr){
//             let next = curr.next
//             curr.next = previous
//             previous = curr
//             curr=next
//         }
//         this.head = previous
//     }
// }

// const list = new LinkedList()

// list.insert(0,50)
// list.insert(1,100)
// list.insert(2,150)
// list.print()
// list.reverse()
// list.print()




// function sum(n){
//     if(n === 0){
//         return 0
//     }else{
//         return n + sum(n-1)
//     }
// }

// console.log(sum(5));



// insertInMiddle(value) {
//     if (!this.head) {
//         this.head = new Node(value);
//         this.size++;
//         return;
//     }

//     let slow = this.head, fast = this.head, prev = null;

//     // Find middle using slow and fast pointers
//     while (fast && fast.next) {
//         prev = slow;
//         slow = slow.next;
//         fast = fast.next.next;
//     }

//     // Create a new node and insert it
//     const newNode = new Node(value);
//     newNode.next = slow;
//     prev.next = newNode;
//     this.size++;
// }





// function binarySearch(arr,target,low,high){
//     if(low > high){
//         return -1
//     }

//     let mid = Math.floor((low+high)/2)

//     if(arr[mid] === target){
//         return mid
//     }

//     if(arr[mid] > target){
//         return binarySearch(arr,target,low,mid-1)
//     }
//     return binarySearch(arr,target,mid+1,high)
// }



// const arr = [1,3,5,7,9]
// const target = 3

// console.log(binarySearch(arr,target,0,arr.length-1));




// function linearSearch(arr,target){
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] === target) {
//             return i
//         }
//     }
//     return -1
// }

// const arr = [14,17,13,24,5,26]
// const target = 17

// console.log(linearSearch(arr,target));




// class Node {
//     constructor(value) {
//         this.value = value
//         this.next = null
//         this.prev = null
//     }
// }

// class DoubleLinked {
//     constructor(){
//         this.head = null
//         this.tail = null
//     }

//     insert(value){
//         const node = new Node(value)
//         if(!this.head){
//             this.head = this.tail = node
//         }else {
//             this.tail.next = node
//             node.prev = this.tail
//             this.tail = node
//         } 
//     }

//     insertInMiddle(value) {
        // const node = new Node(value);
//         if (!this.head) { 
//             this.head = this.tail = node;
//             return;
//         }

//         let slow = this.head, fast = this.head;

//         while (fast && fast.next) {
//             slow = slow.next;
//             fast = fast.next.next;
//         }

//         node.next = slow;
//         node.prev = slow.prev;

//         if (slow.prev) {
//             slow.prev.next = node;
//         } else {
//             this.head = node; 
//         }

//         slow.prev = node;
//     }


//     isDLL(){
//         if(!this.head){
//             return false
//         }

//         let curr = this.head
//         while(curr){
//             if(curr.next && curr.next.prev !== curr){
//                 return false
//             }
            
//             if(curr.prev && curr.prev.next !== curr){
//                 return false
//             }

//             curr = curr.next
//         }
//         return true
//     }

//     print(){
//         if(!this.head){
//             console.log("List is empty");   
//         }
//         let curr = this.head
//         let list = ''
//         while(curr){
//             list += `${curr.value} `
//             curr = curr.next
//         }
//         console.log(list);   
//     }
   
// }

// const double = new DoubleLinked()


// double.insert(10)
// double.insert(20)
// double.print()
// console.log(double.isDLL());
// double.insertInMiddle(15)
// double.print()



// function reverseString(str){
//     if(str.length <= 1){
//         return str
//     }
//     return reverseString(str.slice(1)) + str[0]
// }

// let str = "Shahbin"

// console.log(reverseString(str));


// function findLargest(arr, largest = -Infinity, second = -Infinity, third = -Infinity){
//     if(arr.length === 0){
//         return {largest, second, third }
//     }

//     let current = arr[0]

//     if(current > largest){
//         third = second
//         second = largest
//         largest = current
//     }else if(current > second && current !== largest){
//         third = second
//         second = current
//     }else if(current > third && current !== second){
//         third = current
//     }

//     return findLargest(arr.slice(1), largest, second, third)

// }


// let numbers= [3, 1, 8, 2, 6, 10, 4];
// console.log(findLargest(numbers));




// class Node {
//     constructor(value){
//         this.value = value
//         this.next  = null
//     }
// }

// class LinkedList {
//     constructor(){
//         this.head = null
//         this.size = 0
//     }

//     isEmpty(){
//         return this.size === 0
//     }

//     prepend(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//         }else{
//             node.next = this.head
//             this.head = node
//         }
//         this.size++

//     }

//     append(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//         }else {
//             let curr = this.head
//             while(curr.next){
//                 curr = curr.next
//             }
//             curr.next = node
//         }
//         this.size++
//     }

//     insert(index,value){
//         if(index < 0 || index > this.size){
//             return
//         }else if(index === 0){
//             return this.prepend(value)
//         }else{
//             const node = new Node(value)
//             let curr = this.head
//             for(let i=0; i<index-1; i++){
//                 curr = curr.next
//             }
//             node.next = curr.next
//             curr.next = node
//             this.size++
//         }
//     }

//     insertInMiddle(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//             this.size++
//             return
//         }

//         let slow = this.head
//         let fast = this.head
//         let prev = null

//         while(fast && fast.next){
//             prev = slow
//             slow = slow.next
//             fast = fast.next.next
//         }

//         if(prev === null){
//             node.next = this.head
//             this.head = node
//         }else {
//             node.next = slow
//             prev.next = node
//         }
//         this.size++
//     }

//     reverse(){
//         let curr = this.head
//         let prev = null
//         while(curr){
//             let next = curr.next
//             curr.next = prev
//             prev = curr
//             curr = next
//         }
//         this.head = prev
//     }

//     print(){
//         if(this.isEmpty()){
//             console.log('List is empty');           
//         }
//         let curr = this.head
//         let listedValues = ''
//         while(curr){
//             listedValues += `${curr.value} `
//             curr = curr.next
//         }
//         console.log(listedValues);
         
//     }
// }

// const list = new LinkedList()

// list.append(100)
// list.append(200)
// list.append(300)
// list.print()
// list.prepend(50)
// list.print()
// list.insert(2,150)
// list.insert(4,250)
// list.print()
// list.insertInMiddle(180)
// list.print()
// list.reverse()
// list.print()



// function sum(n){
//     if(n === 0){
//         return 0
//     }
//     return n-1 + sum(n-1)
// }

// console.log(sum(5));





// class Node{
//     constructor(value){
//         this.value = value
//         this.next = null
//     }
// }

// class LinkedList{
//     constructor(){
//         this.head = null
//         this.size = 0
//     }

//     isEmpty(){
//         return this.size == 0
//     }
    
//     prepend(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//         }else{
//             node.next = this.head
//             this.head = node
//         }
//         this.size++
//     }

//     append(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//         }else{
//             let curr = this.head
//             while(curr.next){
//                 curr = curr.next
//             }
//             curr.next = node
//         }
//         this.size++
//     }

//     insert(index,value){
//         if(index < 0 || index > this.size){
//             return
//         }else if(index == 0){
//             return this.prepend(value)
//         }else {
//             const node = new Node(value)
//             let curr = this.head
//             for(let i=0; i<index-1; i++){
//                 curr = curr.next
//             }
//             node.next = curr.next
//             curr.next = node
//             this.size++
//         }
//     }

//     insertInMiddle(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//             this.size++
//             return
//         }

//         let slow = this.head
//         let fast = this.head
//         let prev = null

//         while(fast && fast.next){
//             prev = slow
//             slow = slow.next
//             fast = fast.next.next
//         }

//         if(prev === null){
//             node.next = this.head
//             this.head = node
//         }else {
//             node.next = slow
//             prev.next = node
//         }
//         this.size++
//     }

//     reverse(){
//         let curr = this.head
//         let prev = null
//         while(curr){
//             let next = curr.next
//             curr.next = prev
//             prev = curr
//             curr = next
//         }
//         this.head = prev 
//     }

//     print(){
//         if(this.isEmpty()){
//             console.log('List is empty');           
//         }else {
//             let curr = this.head
//             let listed = ''
//             while(curr){
//                 listed += `${curr.value} `
//                 curr = curr.next
//             }
//             console.log(listed);  
//         }

//     }
// }

// const list = new LinkedList()
// list.append(10)
// list.append(20)
// list.append(30)
// list.print()
// list.prepend(5)
// list.print()
// list.insert(2,15)
// list.insert(4,25)
// list.print()
// list.insertInMiddle(17.5)
// list.print()
// list.reverse()
// list.print()


// function binarySearch(arr,target,low,high){
//     if(low > high){
//         return -1
//     }

//     let mid = Math.floor((low + high)/2)

//     if(arr[mid] === target){
//         return mid
//     }

//     if(arr[mid] > target){
//         return binarySearch(arr,target,low,mid-1)
//     }
//     return binarySearch(arr,target,mid+1,high)
// }

// const arr = [1,3,5,7,9]
// const target = 5

// console.log(binarySearch(arr,target,0,arr.length-1));





// class Node {
//     constructor(value){
//         this.value = value
//         this.next = null
//     }
// }

// class linkedList {
//     constructor(){
//         this.head = null
//         this.size = 0
//     }

//     isEmpty() {
//         return this.size == 0
//     }

//     prepend(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//         }else{
//             node.next = this.head
//             this.head = node
//         }
//         this.size++
//     }

//     append(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//         }else{
//             let curr = this.head
//             while(curr.next){
//                 curr = curr.next
//             }
//             curr.next = node
//         }
//         this.size++
//     }

//     insert(index,value){
//         if(index < 0 || index > this.size){
//             return
//         }
//         if(index == 0){
//             return this.prepend(value)
//         }else{
//             const node = new Node(value)
//             let prev = this.head
//             for(let i=0; i<index-1; i++){
//                 prev = prev.next
//             }
//             node.next = prev.next
//             prev.next = node
//             this.size++
//         }
//     }

//     insertInTheMiddle(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//             this.size++
//             return
//         }

//         let slow = this.head
//         let fast = this.head
//         let prev = null

//         while(fast && fast.next){
//             prev = slow
//             slow = slow.next
//             fast = fast.next.next
//         }

//         if(prev === null){
//             node.next = this.head
//             this.head = node
//         }else {
//             node.next = slow
//             prev.next = node
//         }
//         this.size++
//     }

//     reverse(){
//         let prev = null
//         let curr = this.head
//         while(curr){
//             let next = curr.next
//             curr.next = prev
//             prev = curr
//             curr = next
//         }
//         this.head = prev
//     }

//     print(){
//         if(this.isEmpty()){
//             console.log("List is empty")          
//         }

//         let curr = this.head
//         let listedValues = ''
//         while(curr){
//             listedValues += `${curr.value} `
//             curr = curr.next
//         }
//         console.log(listedValues);
        
//     }
// }

// const list = new linkedList()

// list.append(100)
// list.append(250)
// list.append(300)
// list.append(400)
// list.print()
// list.prepend(50)
// list.print()
// list.insert(2,150)
// list.print()
// list.insertInTheMiddle(200)
// list.print()
// list.reverse()
// list.print()




// class Node {
//     constructor(value){
//         this.value = value
//         this.next = null
//         this.prev = null
//     }
// }

// class Double {
//     constructor(){
//         this.head = null
//         this.tail = null
//     }

//     insert(value){
//         const node = new Node(value)
//         if(!this.head){
//             this.head = this.tail = node
//         }else{
//             this.tail.next = node
//             node.prev = this.tail
//             this.tail = node
//         }

//     }


//     insertMiddle(value){
//         const node = new Node(value)
//         if(!this.head){
//             this.head = this.tail = node
//             return
//         }

//         let slow = this.head
//         let fast = this.head

//         while(fast && fast.next){
//             slow = slow.next
//             fast = fast.next.next
//         }
//         node.next = slow
//         node.prev = slow.prev

//         if(slow.prev){
//             slow.prev.next = node
//         }else{
//             this.head = node
//         }
//         slow.prev = node
//     }

//     print(){
//         if(!this.head){
//             console.log("List is empty")          
//         }

//         let curr = this.head
//         let listedValues = ''
//         while(curr){
//             listedValues += `${curr.value} `
//             curr = curr.next
//         }
//         console.log(listedValues);
        
//     }

// }

// const d = new Double()
// d.insert(100)
// d.insert(200)
// d.print()
// d.insertMiddle(150)
// d.print()





// class Node {
//     constructor(value){
//         this.value = value
//         this.next = null
//     }
// }

// class linkedList {
//     constructor(){
//         this.head = null
//         this.size = 0
//     }

//     isEmpty(){
//         return this.size === 0
//     }

//     prepend(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//         }else {
//             node.next = this.head
//             this.head = node
//         }
//         this.size++
//     }

//     append(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//         }else{
//             let prev = this.head
//             while(prev.next){
//                 prev = prev.next
//             }
//             prev.next = node
//         }
//         this.size++
//     }

//     insert(value,index){
//         if(index < 0 || index > this.size){
//             return
//         }
//         if(index == 0){
//             this.prepend(value)
//         }else {
//             const node = new Node(value)
//             let prev = this.head
//             for (let i = 0; i < index-1; i++) {
//                 prev = prev.next
                
//             }
//             node.next = prev.next
//             prev.next = node
//             this.size++
//         }
//     }

//     print(){
//         if(this.isEmpty()){
//             console.log("list is empty");
//         }else{
//             let curr = this.head
//             let listedValues = ''
//             while(curr){
//                 listedValues += `${curr.value} `
//                 curr = curr.next
//             }
//             console.log(listedValues);
            
//         }
//     }
// }

// const link = new linkedList()
// link.prepend(30)
// link.append(60)
// link.prepend(20)
// link.append(50)
// link.prepend(10)
// link.insert(25,2)
// link.print()



// function factorial(n){
//     if(n <= 1){
//         return 1
//     }
//     return n*factorial(n-1)
// }
// console.log(factorial(5));


// function sum(arr,index = 0){
//     if(index == arr.length){
//         return 0
//     }
//     return arr[index]+sum(arr,index+1)
// }
// console.log(sum([1,2,3,4,5]));


// function reverseString(str){
//     if(str.length <=1 ){
//         return str
//     }
//     return reverseString(str.slice(1))+str[0]
// }
// let string = "Gopika Dileep"
// console.log(reverseString(string));


// function reverseString(str,index=0){
//     if(index == str.length){
//         return ""
//     }
//     return reverseString(str,index+1)+str[index]
// }
// console.log(reverseString("gopika"));


// function arrayReverse(arr,a = [],index=arr.length-1){

//     if(index < 0){
//         return a
//     }
//     a.push(arr[index])
//     return arrayReverse(arr,a,index-1)
// }
// console.log(arrayReverse([1,2,3]));


// function findLargest(arr,index=0,max = -Infinity){
//     if(index == arr.length){
//         return max
//     }
//     if(arr[index] > max){
//         max = arr[index]
//     }
//     return findLargest(arr,index+1,max)
// }
// console.log(findLargest([1,2,3,12,5,6]));


// function secondLargest(arr,index=0, largest=-Infinity, second=-Infinity){
//     if(index == arr.length){
//         return second
//     }
//     if(arr[index] > largest){
//         second = largest
//         largest = arr[index]
//     }else if(arr[index] < largest && arr[index] > second && second != largest){
//         second = arr[index]
//     }
//     return secondLargest(arr,index+1,largest,second)
// }
// console.log(secondLargest([1,2,3]));


// function thirdLargest(arr, index=0, largest = -Infinity, second=-Infinity, third = -Infinity ){
//     if(index == arr.length){
//         return [third,second,largest]
        
//     }
//     let curr = arr[index]
//     if(curr > largest){
//         third = second
//         second = largest
//         largest = curr
//     }else if(curr < largest && curr > second ){
//         third = second
//         second = curr
//     }else if(curr < second && curr > third ) {
//         third = curr
//     }
    
//     return thirdLargest(arr,index+1,largest,second,third)
// }
// console.log(thirdLargest([1,2,11,3,5,4,3,5]));


// function fibonacci(n, arr=[], first=0,second=1){
//   if(n==0){
//     return arr
//   }
//   arr.push(first)
//   return fibonacci(n-1,arr,second,(second+first))
// }
// console.log(fibonacci(5));

// function arrayReverse(arr,n=[],index = arr.length-1){
//     if(index < 0){
//         return n
//     }
//     n.push(arr[index])
//     return arrayReverse(arr,n,index-1)
// }
// console.log(arrayReverse([1,2,3]));


// function reverseString(str, index=0){
//     if(index == str.length){
//         return str
//     }
//     return reverseString(str.slice(1))+str[0]
// }
// console.log(reverseString("gopika"));


//palindrome

// function palindrome(str, left=0, right=str.length-1){
//     if(left > right){
//         return false
//     }
//     if(str[left] == str[right]){
//         return true
//     }
//     return palindrome(str,left+1,right-1)
// }
// console.log(palindrome("Malayalam"));


// function factorial(n){
//     if(n == 0){
//         return 1
//     }
//     return n*factorial(n-1)
// }
// console.log(factorial(5));


// function arraySum(arr,index=0){
//     if(index == arr.length){
//         return 0
//     }
//     return arr[index]+arraySum(arr,index+1)
// }
// console.log(arraySum([1,2,3,4,5]));


// function reverseString(str,index=0){
//     if(index == str.length){
//         return ""
//     }
//     // return reverseString(str,index+1)+str[index]
//     return reverseString(str.slice(1))+str[0]
// }
// console.log(reverseString("Shahbin Hello"));


// function reverse(str, a="", b="", index=0){
//     if(str.length == index){
//         return b += a.split('').reverse().join('')
//     }

//     if(str[index] !== " "){
//         a += str[index]
//     }else{
//         b += a.split('').reverse().join('')+" "
//         a = ""
//     }
//     return reverse(str,a,b,index+1)
// }
// console.log(reverse("gopika dileep"));





// function factorial(n){
//     if(n==0){
//         return 1
//     }
//     return n*factorial(n-1)
// }

// console.log(factorial(5));


// function arraySum(arr,index=0){
//     if(index == arr.length){
//         return 0
//     }
//     return arr[index]+arraySum(arr,index+1)
// }
// console.log(arraySum([1,2,3,4,5]));


// function reverseString(str,index=0){
//     if(str.length == index){
//         return ""
//     }
//     return reverseString(str,index+1)+str[index]
// }
// console.log(reverseString("Gop"));


// function twoString(str,first="",last="",index=0){
//     if(str.length == index){
//         return last += first.split('').reverse().join('')
//     }
//     if(str[index] !== " "){
//         first += str[index]
//     }else{
//         last += first.split('').reverse().join('')+" "
//         first = ""
//     }
//     return twoString(str,first,last,index+1)
// }
// console.log(twoString("Shahbin CH"));



// function frequency(arr,freq={},index=0){
//     if(index == arr.length){
//         return freq
//     }

//     let key = arr[index]
//     freq[key] = (freq[key]||0)+1
//     return frequency(arr,freq,index+1)
// }
// console.log(frequency([1,2,3,2,5,4,1,4]));


// function frequency(str,freq={},index=0){
//     if(index == str.length){
//         return freq
//     }

//     let key = str[index]
//     freq[key] = (freq[key]||0)+1
//     return frequency(str,freq,index+1)
// }
// console.log(frequency("Hello"));


// function including(str,char,index=0){
//     if(index == str.length){
//         return ""
//     }
//     let curr = str[index] == char ? "" : str[index]
//     return curr + including(str,char,index+1)
// }
// console.log(including("gopika","p"));


// function fibonocci(n,arr=[],a=0,b=1){
//     if(n==0){
//         return arr
//     }
//     arr.push(a)
//     return fibonocci(n-1,arr,b,(a+b))
// }
// console.log(fibonocci(5));


// function counting(str,char,index=0,count=0){
//     if(str.length == index){
//         return count
//     }
//      count += str[index] == char ? 1:0
//      return counting(str,char,index+1,count)
// }
// console.log(counting("Gopika","G"));




////////////////////////////////////////////////////////////////////

// function factorial(n){
//     if(n==0){
//         return 1
//     }
//     return n*factorial(n-1)
// }
// console.log(factorial(5));


// function arraySum(arr,index=0){
//     if(index == arr.length){
//         return 0
//     }
//     return arr[index]+arraySum(arr,index+1)
// }
// console.log(arraySum([1,2,3,4,5]));


// function reverseString(str,index=0){
//     if(index == str.length){
//         return ""
//     }
//     // return reverseString(str.slice(1))+str[0]
//     return reverseString(str,index+1)+str[index]
// }
// console.log(reverseString("shahbin"));


// function two(str,a="",b="",index=0){
//     if(str.length == index){
//         return b += a.split('').reverse().join('')
//     }
//     if(str[index] != " "){
//         a += str[index]
//     }else{
//         b += a.split('').reverse().join('')+ " "
//     a=""
//     }
    
//     return two(str,a,b,index+1)
// }
// console.log(two("Hello Shahbin"));


// function arrayReverse(arr,index=arr.length-1,n=[]){
//     if(index < 0 ){
//         return n
//     }
//     n.push(arr[index])
//     return arrayReverse(arr,index-1,n)
// }
// console.log(arrayReverse([1,2,3]));





// class Node {
//     constructor(value){
//         this.value = value
//         this.head = null
//     }
// }

// class linkedList {
//     constructor(){
//         this.head = null
//         this.size = 0
//     }
//     isEmpty(){
//         return this.size == 0
//     }

//     prepend(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//         }else{
//             node.next = this.head
//             this.head = node
//         }
//         this.size++
//     }

//     append(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//         }else{
//             let curr = this.head
//             while(curr.next){
//                 curr = curr.next
//             }
//             curr.next = node
//         }
//         this.size++
//     }

//     print(){
//         if(this.isEmpty()){
//             console.log("Empty");
//         }
//         let curr = this.head
//         let listed = ""
//         while(curr){
//             listed += `${curr.value} `
//             curr = curr.next
//         } 
//         console.log(listed);
//     }

//     insert(index,value){
//         if(index < 0 || index > this.size){
//             return
//         }else if(index == 0){
//             return this.prepend(value)
//         }else{
//             const node = new Node(value)
//             let curr = this.head
//             for(let i=0; i<index-1; i++){
//                 curr = curr.next
//             }
//             node.next = curr.next
//             curr.next = node
//             this.size++
//         }
//     }
// }

// const list = new linkedList()
// list.prepend(30)
// list.prepend(20)
// list.append(40)
// list.insert(0,5)
// list.prepend(10)
// list.insert(4,35)
// list.print()



//Binary search

// function binarySearch(arr,target,low,high){
//     if(low > high){
//         return -1
//     }
//     let mid = Math.floor((low + high) / 2)

//     if(arr[mid] === target){
//         return mid
//     }

//     if(arr[mid] > target){
//         return binarySearch(arr,target,low,mid-1)
//     }
//     return binarySearch(arr,target,mid+1,high)
// }
// let arr=[1,3,5,7,9,11]
// let target = 3
// console.log(binarySearch(arr,target,0,arr.length-1));



//////////////////////////////////////////////////////

// function factorial(n){
//     if(n==0){
//         return 1
//     }
//     return n*factorial(n-1)
// }
// console.log(factorial(5));


// function fibonacci(n,arr=[],first=0,second=1){
//     if(n == 0){
//         return arr
//     }
//     arr.push(first)
//     return fibonacci(n-1,arr,second,(first+second))
// }
// console.log(fibonacci(4));


// function reverseString(str,index=0){
//     if(index == str.length){
//         return ""
//     }
//     // return reverseString(str.slice(1))+str[0]
// }
// console.log(reverseString("man"));



// function linearSearch(arr, target, index=0){
//     if(index >= arr.length){
//         return -1
//     }

//     if(arr[index] === target){
//         return index
//     }
//     return linearSearch(arr,target,index+1)
// }
// let arr = [11,2,9,3,4,5]
// let target = 9
// console.log(linearSearch(arr,target));


////////////////////////////////////////////////////////////

// function factorial(n){
//     if(n==0){
//         return 1
//     }
//     return n*factorial(n-1)
// }
// console.log(factorial(5));


// function fibonacci(n,arr=[],first=0,second=1){
//     if(n==0){
//         return arr
//     }
//     arr.push(first)
//     return fibonacci(n-1,arr,second,(first+second))
// }
// console.log(fibonacci(5));


// function reverseString(str,index=0){
//     if(index == str.length){
//         return ""
//     }
//     // return reverseString(str.slice(1))+str[0]
//     // return reverseString(str,index+1)+str[index]
// }
// console.log(reverseString("gopika"));


// function reverseTwo(str,index=0,first="",second=""){
//     if(index == str.length){
//         return second +=first.split('').reverse().join('')
//     }
//     if(str[index] !== " "){
//         first += str[index]
//     }else{
//         second += first.split('').reverse().join('')+ " "
//         first = ""
//     }
//     return reverseTwo(str,index+1,first,second)

// }
// console.log(reverseTwo("Hello Gopika"));


// function arraySum(arr,index=0){
//     if(index == arr.length){
//         return 0
//     }

//     return arr[index]+arraySum(arr,index+1)
// }
// console.log(arraySum([1,2,3]));


// function arrayReverse(arr,index=arr.length-1,n=[]){
//     if(index < 0){
//         return n
//     }
//     n.push(arr[index])
//     return arrayReverse(arr,index-1,n)
// }
// console.log(arrayReverse([1,2,3]));


// function isPalindrome(str,left=0,right=str.length-1){
//     str = str.toLowerCase()
//     if(left > right){
//         return true
//     }

//     if(str[left] !== str[right]){
//         return false
//     }
//     return isPalindrome(str,left+1,right-1)
// }
// console.log(isPalindrome("Malayalam"));




// class Node{
//     constructor(value){
//         this.value = value
//         this.next = null
//     }
// }

// class linkedList{
//     constructor(){
//         this.head = null
//         this.size = 0
//     }

//     isEmpty(){
//         return this.size == 0
//     }

//     prepend(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//         }else{
//             node.next = this.head
//             this.head = node
//         }
//         this.size++
//     }

//     append(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//         }else{
//             let curr = this.head
//             while(curr.next){
//                 curr = curr.next
//             }
//             curr.next = node
//         }
//         this.size++
//     }

//     insert(value,index){
//         if(index < 0 || index > this.size){
//             return
//         }else if(index == 0){
//             this.prepend(value)
//         }else{
//             const node = new Node(value)
//             let curr = this.head
//             for(let i=0; i<index-1; i++){
//                 curr = curr.next
//             }
//             node.next = curr.next
//             curr.next = node
//             this.size++
//         }
//     }

//     reverse(){
//         let prev = null
//         let curr = this.head
//         while(curr){
//             let next = curr.next
//             curr.next = prev
//             prev = curr
//             curr = next
//         }
//         this.head = prev
//     }

//     insertInTheMiddle(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//             this.size++
//             return
//         }
//         let slow = this.head
//         let fast = this.head
//         let prev = null

//         while(fast && fast.next){
//             prev = slow
//             slow = slow.next
//             fast = fast.next.next
//         }
//         if(prev === null){
//             node.next = this.head
//             this.head = node
//         }else{
//             node.next = slow
//             prev.next = node
//         }
//         this.size++
//     }

//     search(value){
//         if(this.isEmpty()){
//             return -1
//         }
//         let i=0
//         let curr = this.head
//         while(curr){
//             if(curr.value == value){
//                 return i
//             }
//             curr = curr.next
//             i++
//         }
//         return -1
//     }

//     print(){
//         if(this.isEmpty()){
//             console.log("List is Empty");
//         }

//         let curr = this.head
//         let listedValues = ""
//         while(curr){
//             listedValues += `${curr.value} `
//             curr = curr.next
//         }
//         console.log(listedValues);
//     }
// }

// const result = new linkedList()
// result.prepend(40)
// result.prepend(30)
// result.append(50)
// result.prepend(20)
// result.insert(25,1)
// result.print()
// result.reverse()
// result.print()
// result.insertInTheMiddle(35)
// result.print()
// result.insertInTheMiddle(45)
// result.print()
// console.log(result.search(45));



// class Node {
//     constructor(value){
//         this.value = value
//         this.next = null
//         this.prev = null
//     }
// }

// class DoubleLinked {
//     constructor(){
//         this.head = null
//         this.tail = null
//     }

//     insert(value){
//         const node = new Node(value)
//         if(!this.head){
//             this.head = this.tail = node
//         }else{
//             this.tail.next = node
//             node.prev = this.tail
//             this.tail = node
//         }
//     }

//     insertMiddle(value){
//         const node = new Node(value)
//         if(!this.head){
//             this.head = this.tail = node
//         }
//         let slow = this.head
//         let fast = this.head

//         while(fast && fast.next){
//             slow = slow.next
//             fast = fast.next.next
//         }
//         node.next = slow
//         node.prev = slow.prev

//         if(slow.prev){
//             slow.prev.next = node
//         }else{
//             this.head = node
//         }
//         slow.prev = node
//     }

//     reverse(){
//         let curr = this.head
//         let temp = null

//         while(curr){
//             temp = curr.prev
//             curr.prev = curr.next
//             curr.next = temp

//             curr = curr.prev
//         }

//         if(temp){
//             this.head = temp.prev
//             this.tail = this.head
//             while(this.tail && this.tail.next){
//                 this.tail = this.tail.next
//             }
//         }
//     }

//     print(){
//         if(!this.head){
//             console.log("List is empty");
//         }
//         let curr = this.head
//         let listed = ''
//         while(curr){
//             listed += `${curr.value} `
//             curr = curr.next
//         }
//         console.log(listed);
        
//     }
// }

// const link = new DoubleLinked()
// link.insert(10)
// link.insert(30)
// link.insertMiddle(20)
// link.print()
// link.reverse()
// link.print()



// class Node {
//     constructor(value){
//         this.value = value
//         this.next = null
//         this.prev = null
//     }
// }

// class DoubleLinked{
//     constructor(){
//         this.head = null
//         this.tail = null
//     }

//     insert(value){
//         const node = new Node(value)
//         if(!this.head){
//             this.head = this.tail = node
//         }else{

//         this.tail.next = node
//         node.prev = this.tail
//         this.tail = node
//         }
//     }

//     insertMiddle(value){
//         const node = new Node(value)
//         if(!this.head){
//             this.head = this.tail = node
//         }

//         let slow = this.head
//         let fast = this.head

//         while(fast && fast.next){
//             slow = slow.next
//             fast = fast.next.next
//         }
//         node.next = slow
//         node.prev = slow.prev

//         if(slow.prev){
//             slow.prev.next = node
//         }else{
//             this.head = node
//         }
//         slow.prev = node
//     }

//     reverse(){
//         let curr = this.head
//         let temp = null

//         while(curr){
//             temp = curr.prev
//             curr.prev = curr.next
//             curr.next = temp

//             curr = curr.prev
//         }

//         if(temp){
//             this.head = temp.prev
//             this.tail = this.head
//             while(this.tail && this.tail.next){
//                 this.tail = this.tail.next
//             }
//         }
//     }

//     print(){
//         if(!this.head){
//             console.log("List is empty");        
//         }

//         let curr = this.head
//         let listed = ""
//         while(curr){
//             listed += `${curr.value} `
//             curr = curr.next
//         }
//         console.log(listed);
        
//     }
// }

// const link = new DoubleLinked()
// link.insert(30)
// link.insert(40)
// link.print()
// link.insertMiddle(35)
// link.print()
// link.reverse()
// link.print()




// let a = "54321"

// function sum(a){
//     if(a.length == 0){
//         return 0
//     }
//     return Number(a[0])+sum(a.slice(1))
// }

// console.log(sum(a))