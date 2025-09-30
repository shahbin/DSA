//Implementation of Stack

// class Stack{
//     constructor(){
//         this.stack = []
//     }

//     isEmpty(){
//         return this.stack.length == 0
//     }

//     push(value){
//         this.stack.push(value)
//     }

//     pop(){
//         if(this.isEmpty()){
//             return 'Underflow'
//         }
//         return this.stack.pop()
//     }

//     peek(){
//         if(this.isEmpty()){
//             return 'Underflow'
//         }
//         return this.stack[this.stack.length-1]
//     }

//     print(){
//         console.log(this.stack.join(','))
//     }
// }

// const s = new Stack()

// s.push(10)
// s.push(20)
// s.push(30)
// s.push(40)
// s.print()


//Implementation of Stack using linkedList

// class Node{
//     constructor(value){
//         this.value = value
//         this.next = null
//     }
// }

// class Stack{
//     constructor(){
//         this.top = null
//         this.size = 0
//     }

//     push(value){
//         const node = new Node(value)
//         node.next = this.top
//         this.top = node
//         this.size++
//     }

//     pop(){
//         if(!this.top){
//             return "Underflow"
//         }

//         let poppedValue = this.top.value
//         this.top = this.top.next
//         this.size--
//         return poppedValue
//     }

//     peek(){
//         if(!this.top){
//             return "Underflow"
//         }
//         return this.top.value
//     }

//     print(){
//         if(!this.top){
//             return 'Empty'
//         }
//         let curr = this.top
//         let result = []
//         while(curr){
//             result.push(curr.value)
//             curr = curr.next
//         }
//         console.log(result)
//     }
// }

// const l = new Stack()
// l.push(10)
// l.push(20)
// l.push(30)
// l.push(40)
// l.print()
// console.log(l.peek())
// console.log(l.pop())
// l.print()



//Implementation of Queue

// class Queue{
//     constructor(){
//         this.queue = []
//     }

//     isEmpty(){
//         return this.queue.length == 0
//     }

//     enqueue(value){
//         this.queue.push(value)
//     }

//     dequeue(){
//         if(this.isEmpty()){
//             return 'Underflow'
//         }
//         return this.queue.shift()
//     }

//     front(){
//         if(this.isEmpty()){
//             return 'Underflow'
//         }
//         return this.queue[0]
//     }

//     print(){
//         console.log(this.queue.join(','))
//     }
// }

// const q = new Queue()
// q.enqueue(10)
// q.enqueue(20)
// q.enqueue(30)
// q.enqueue(40)
// q.print()
// console.log(q.dequeue())
// q.print()
// console.log(q.front())


//Implementation of Queue using linkedList

// class Node{
//     constructor(value){
//         this.value = value
//         this.next = null
//     }
// }

// class Queue{
//     constructor(){
//         this.head = null
//         this.rear = null
//         this.size = 0
//     }

//     isEmpty(){
//         return this.head == null
//     }

//     enqueue(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//             this.rear = node
//         }else{
//             this.rear.next = node
//             this.rear = node
//         }
//         this.size++
//     }

//     dequeue(){
//         if(this.isEmpty()){
//             return 'Empty'
//         }
//         const removedValue = this.head
//         this.head = this.head.next
//         if(!this.head){
//             this.rear = null
//         }
//         this.size--
//         return removedValue.value
//     }

//     front(){
//         if(this.isEmpty()){
//             return 'Empty'
//         }
//         return this.head.value
//     }

//     display(){
//         if(this.isEmpty()){
//             return 'Empty'
//         }
//         let curr = this.head
//         let list = ""
//         while(curr){
//             list += `${curr.value} `
//             curr = curr.next
//         }
//         console.log(list)
//     }
// }

// const q = new Queue()

// q.enqueue(10)
// q.enqueue(20)
// q.enqueue(30)
// q.display()
// console.log(q.dequeue())
// console.log(q.front())
// q.display()



//implementing Stack using Queue

// class Stack{
//     constructor(){
//         this.queue1 = []
//         this.queue2 = []
//     }

//     push(value){
//         this.queue1.push(value)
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

// const s = new Stack()

// s.push(10)
// s.push(20)
// s.push(30)
// s.push(40)
// s.push(50)
// console.log(s.queue1)
// console.log(s.peek())
// console.log(s.pop())
// console.log(s.queue1)




//////////////////////////

// class Queue {
//     constructor() {
//         this.items = []
//     }

//     size() {
//         return this.items.length
//     }

//     isEmpty() {
//         return this.size() === 0
//     }

//     enqueue(value) {
//         this.items.push(value)
//     }

//     dequeue() {
//         if (this.isEmpty()) {
//             return "Underflow"
//         }
//         return this.items.shift()
//     }

//     front() {
//         if (this.isEmpty()) {
//             return "Underflow"
//         }
//         return this.items[0]
//     }


// }


// class Stack {
//     constructor() {
//         this.queue1 = new Queue()
//         this.queue2 = new Queue()
//     }

//     push(value) {
//         this.queue1.enqueue(value)
//     }

//     pop() {
//         if (this.queue1.isEmpty()) {
//             return null
//         }

//         while (this.queue1.size() > 1) {
//             this.queue2.enqueue(this.queue1.dequeue())
//         }

//         let popped = this.queue1.dequeue()

//         let temp = this.queue1
//         this.queue1 = this.queue2
//         this.queue2 = temp

//         return popped
//     }

//     peek() {
//         if (this.queue1.isEmpty()) {
//             return null
//         }
//         return this.queue1.items[this.queue1.items.length-1]
//     }
// }

// const s = new Stack()
// s.push(10)
// s.push(20)
// s.push(30)
// s.push(40)
// s.push(50)

// console.log("Queue1 contents:", s.queue1.items) 
// console.log("Peek:", s.peek())  
// console.log("Pop:", s.pop())    
// console.log("Queue1 after pop:", s.queue1.items) 
// console.log("Peek:", s.peek())  




/////////////////////////




//implementing Queue using Stack

// class Queue{
//     constructor(){
//         this.stack1 = []
//         this.stack2 = []
//     }

//     enqueue(value){
//         this.stack1.push(value)
//     }

//     dequeue(){
//         if(!this.stack2.length){
//             while(this.stack1.length){
//                 this.stack2.push(this.stack1.pop())
//             }
//         }
//         return this.stack2.pop()
//     }

//     front(){
//         if(!this.stack2.length){
//             while(this.stack1.length){
//                 this.stack2.push(this.stack1.pop())
//             }
//         }
//         return this.stack2[this.stack2.length-1]
//     }

//     printQueue(){
//         if(this.stack2.length){
//             return [...this.stack2].reverse()
//         }
//         return [...this.stack1]
//     }
// }

// const q = new Queue()

// q.enqueue(10)
// q.enqueue(20)
// q.enqueue(30)
// q.enqueue(40)
// q.enqueue(50)
// console.log(q.printQueue())
// console.log(q.front())
// console.log(q.dequeue())
// console.log(q.printQueue())



// class Stack{
//     constructor(){
//         this.items = []
//     }

//     isEmpty(){
//         return this.items.length == 0
//     }

//     push(value){
//         this.items.push(value)
//     }

//     pop(){
//         if(this.isEmpty()){
//             return 'Underflow'
//         }
//         return this.items.pop()
//     }

//     peek(){
//         if(this.isEmpty()){
//             return 'Underflow'
//         }
//         return this.items[this.items.length-1]
//     }

// }


// class Queue{
//     constructor(){
//         this.stack1 = new Stack()
//         this.stack2 = new Stack()
//     }

//     isEmpty(){
//         return this.stack1.isEmpty() && this.stack2.isEmpty()
//     }

//     enqueue(val){
//         this.stack1.push(val)
//     }

//     dequeue(){
//         if(this.isEmpty()){
//             return "Underflow"
//         }

//         if(this.stack2.isEmpty()){
//             while(!this.stack1.isEmpty()){
//                 this.stack2.push(this.stack1.pop())
//             }
//         }
//         return this.stack2.pop()
//     }

//     front(){
//         if(this.isEmpty()){
//             return "Underflow"
//         }

//         if(this.stack2.isEmpty()){
//             while(!this.stack1.isEmpty()){
//                 this.stack2.push(this.stack1.pop())
//             }
//         }
//         return this.stack2.peek()
//     }

//     print(){
//         let arr = [...this.stack2.items.slice().reverse(),...this.stack1.items]
//         console.log(arr)
//     }
// }


// const q = new Queue()
// q.enqueue(10)
// q.enqueue(20)
// q.enqueue(30)
// q.enqueue(40)
// q.enqueue(50)

// console.log("Queue contents:")
// q.print() 

// console.log("Front:", q.front()) 
// console.log("Dequeue:", q.dequeue()) 
// q.print() 

// console.log("Front after dequeue:", q.front()) 




// LinkedList-Stack-Queue

// class Node{
//     constructor(value){
//         this.value = value
//         this.next = null
//     }
// }

// class Stack{
//     constructor(){
//         this.top = null
//         this.size = 0
//     }

//     isEmpty(){
//         return this.size === 0
//     }

//     push(value){
//         const node = new Node(value)
//         if(!this.top){
//             this.top = node
//         }else{
//             node.next = this.top
//             this.top = node
//         }
//         this.size++
//     }

//     pop(){
//         if(!this.top){
//             return "Empty"
//         }else{
//             let popped = this.top
//             this.top = this.top.next
//             this.size--
//             return popped.value
//         }
//     }

//     peek(){
//         return this.top ? this.top.value : null
//     }

//     print(){
//         let curr = this.top
//         let list = ""
//         while(curr){
//             list += `${curr.value} `
//             curr = curr.next
//         }
//         console.log(list)
//     }
// }

// class Queue{
//     constructor(){
//         this.stack1 = new Stack()
//         this.stack2 = new Stack()
//     }

//     enqueue(value){
//         this.stack1.push(value)
//     }

//     dequeue(){
//         if(this.stack2.isEmpty()){
//             while(!this.stack1.isEmpty()){
//                 this.stack2.push(this.stack1.pop())
//             }
//         }

//         if(this.stack2.isEmpty()){
//             return "Queue is empty"
//         }
//         return this.stack2.pop()
//     }

//     front(){
//         if(this.stack2.isEmpty()){
//             while(!this.stack1.isEmpty()){
//                 this.stack2.push(this.stack1.pop())
//             }
//         }
//         if(this.stack2.isEmpty()){
//             return "Queue is empty"
//         }
//         return this.stack2.peek()
//     }

//     print(){
//         let result = []

//         let curr = this.stack2.top
//         while(curr){
//             result.push(curr.value)
//             curr = curr.next
//         }

//         let stackArr = []
//         curr = this.stack1.top
//         while(curr){
//             stackArr.push(curr.value)
//             curr = curr.next
//         }

//         stackArr.reverse()
//         result.push(...stackArr)

//         console.log(result.join(","))

//     }
// }

// const q = new Queue();
// q.enqueue(10);
// q.enqueue(20);
// q.enqueue(30);
// q.print(); // 10 20 30

// console.log(q.dequeue()); // 10
// q.print(); // 20 30

// console.log(q.front()); // 20




// LinkedList-Queue-Stack

// class Node{
//     constructor(value){
//         this.value = value
//         this.next = null
//     }
// }

// class Queue{
//     constructor(){
//         this.head = null
//         this.rear = null
//         this.size = 0
//     }

//     isEmpty(){
//         return this.size == 0
//     }

//     enqueue(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//             this.rear = node
//         }else{
//             this.rear.next = node
//             this.rear = node
//         }
//         this.size++
//     }

//     dequeue(){
//         if(this.isEmpty()){
//             return "Queue is Empty"
//         }

//         const value = this.head.value
//         this.head = this.head.next
//         this.size--
//         if(this.isEmpty()){
//             this.rear = null
//         }
//         return value
//     }

//     front(){
//         if(this.isEmpty()){
//             "Queue is empty"
//         }
//         return this.head.value
//     }

//     print(){
//         let result = []
//         let curr = this.head
//         while(curr){
//             result.push(curr.value)
//             curr = curr.next
//         }
//         return result
//     }
// }

// class Stack{
//     constructor(){
//         this.queue1 = new Queue()
//         this.queue2 = new Queue()
//     }

//     push(value){
//         this.queue1.enqueue(value)
//     }

//     pop(){
//         if(this.queue1.isEmpty()){
//             return "Stack is empty"
//         }

//         while(this.queue1.size > 1){
//             this.queue2.enqueue(this.queue1.dequeue())
//         }

//         let popped = this.queue1.dequeue()

//         let temp = this.queue1
//         this.queue1 = this.queue2
//         this.queue2 = temp

//         return popped
//     }

//     peek(){
//         if(this.queue1.isEmpty()){
//             return "Stack is empty"
//         }

//         let topValue

        // while(!this.queue1.isEmpty()){
        //     topValue = this.queue1.dequeue()
        //     this.queue2.enqueue(topValue)
        // }

//         let temp = this.queue1
//         this.queue1 = this.queue2
//         this.queue2 = temp

//         return topValue
//     }

//     print(){
//         console.log(this.queue1.print())
//     }
// }

// const s = new Stack();
// s.push(10);
// s.push(20);
// s.push(30);
// s.print()
// console.log(s.pop())
// console.log(s.peek())