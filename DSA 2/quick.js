//Stack

// // class Stack{
// //     constructor(value){
// //         this.items = []
// //     }
// //     isEmpty(){
// //         return this.items.length == 0
// //     }
// //     push(value){
// //         return this.items.push(value)
// //     }
// //     pop(){
// //         if(this.isEmpty()){
// //             return 'Underflow'
// //         }
// //         return this.items.pop()
// //     }
// //     peek(){
// //         if(this.isEmpty()){
// //             return 'Empty'
// //         }
// //         return this.items[this.items.length-1]
// //     }
    
// //     print(){
// //         if(this.isEmpty()){
// //             console.log('empty')
// //         }
// //         console.log(this.items) 
// //     }
// // }




// class Stack{
//     constructor(value){
//         this.items=[]
//     }
//     isEmpty(){
//         return this.items.length===0
//     }
//     push(value){
//         return this.items.push(value)
//     }
//     pop(){
//         if(this.isEmpty()){
//             return 'underflow'
//         }
//         return this.items.pop()
//     }
//     peek(){
//         if(this.isEmpty()){
//             return 'list is empty'
//         }
//         return this.items[this.items.length-1]
//     }

//     print(){
//         console.log(this.items.toString());
        
//     }
// }




// const s = new Stack()

// s.push(3)
// s.push(2)
// s.push(4)
// s.push(6)
// s.print()
// console.log(s.pop())
// s.print()
// console.log(s.peek())
// s.print()



// Implementing stack using queue

// class Stack{
//     constructor(){
//         this.q1 = []
//         this.q2 = []
//     }

//     push(element){
//         this.q1.push(element)
//     }

//     pop() {
//     if (this.q1.length === 0) {
//         return "Underflow";
//     }

//     while (this.q1.length > 1) {
//         this.q2.push(this.q1.shift());
//     }

//     const popped = this.q1.shift();

//     [this.q1, this.q2] = [this.q2, this.q1];

//     return popped;
// }

//     peek(){
//         if(this.q1.length == 0){
//             return "Empty"
//         }
//         return this.q1[this.q1.length-1]
//     }

// }

// const stack = new Stack();
// stack.push(1);
// stack.push(2);
// stack.push(3);
// stack.push(4);
// stack.push(5);
// stack.pop(); 
// console.log(stack.peek());  
// console.log(stack.q1);  




//Queue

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
//             return 'No elements'
//         }
//         return this.q[0]
//     }

//     print(){
//         let q = ""
//         for(let i=0; i<this.size(); i++){
//             q += this.q[i] + " "
//         }
//         console.log(q)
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




// Implementing Queue using stack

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





// LinkedList

// Stack in linkedList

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




// Queue in linkedList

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

//     isempty(){
//         return this.head == null
//     }

//     getSize(){
//         return this.size
//     }

//     enqueue(value){
//         const node = new Node(value)
//         if(this.isempty()){
//             this.head = node
//             this.rear = node
//         }else{
//             this.rear.next = node
//             this.rear = node
//         }
//         this.size++
//     }

//     dequeue(){
//         if(this.isempty()){
//             return null
//         }

//         const removeNode = this.head
//         this.head = this.head.next
//         if(!this.head){
//             this.rear = null
//         }
//         this.size--
//         return removeNode.value
//     }

//     peek(){
//         if(this.isempty()){
//             return null
//         }
//         return this.head.value
//     }

//     print(){
//         let curr = this.head
//         let listValue = ""
//         while(curr){
//             listValue += `${curr.value} `
//             curr = curr.next
//         }
//         console.log(listValue)
//     }
// }

// const queue = new Queue()
// queue.enqueue(10)
// queue.enqueue(20)
// queue.enqueue(30)
// queue.print()          
// console.log(queue.dequeue())
// console.log(queue.peek()) 
// console.log(queue.isempty())
// console.log(queue.getSize())
// queue.print()



 