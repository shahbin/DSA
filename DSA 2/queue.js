// class Queue{
//     constructor() {
//         this.queue = []
//     }

//     size(){
//         return this.queue.length
//     }

//     isEmpty(){
//         return this.size() === 0
//     }

//     enqueue(element){
//         this.queue.push(element)
//     }

//     dequeue(){
//         if(this.isEmpty()){
//           return "Underflow"
//         }

//         return this.queue.shift()
//     }

//     front(){
//         if(this.isEmpty()){
//             return "No elements in the queue"
//         }
//         return this.queue[0]
//     }

//     printQueue(){
//         let q = ""
//         for (let i = 0; i < this.size(); i++) {
//             q += this.queue[i] + " "
            
//         }
//         console.log("Queue: "+ q);
        
//     }
// }

// const myQ = new Queue()

// myQ.enqueue(5)
// myQ.enqueue(15)
// myQ.enqueue(25)
// myQ.dequeue()
// myQ.dequeue()
// myQ.dequeue()

// myQ.printQueue()
// myQ.printQueue()
// console.log(myQ.dequeue());
// console.log(myQ.front());
// console.log(myQ.size());




// implementing queue  using stacks

// class Queue{
//     constructor(){
//         this.s1=[]
//         this.s2=[]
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
//     empty(){
//         return this.s1.length===0 && this.s2.length===0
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





// class Node{
//     constructor(value){
//         this.value=value
//         this.next = null
//     }
// }

// class Queue{
//     constructor(){
//         this.head=null
//         this.rear=null
//         this.size=0
//     }
//     isEmpty(){
//         return this.head==null
//     }
//     getSize(){
//         return this.size
//     }
//     enqueue(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head=node
//             this.rear=node
//         }else{
//             this.rear.next = node
//             this.rear=node
//         }
//         this.size++
//     }
//     dequeue(){
//         if(this.isEmpty()){
//             return null
//         }
//         const removenode=this.head
//         this.head=this.head.next
//         if(!this.head){
//             this.rear=null
//         }
//         this.size--
//         return removenode.value
//     }
//     peek(){
//         if(this.isEmpty()){
//             return null
//         }
//         return this.head.value
//     }
//     print(){
//         let curr= this.head
//         let listvalue=''
//         while(curr){
//             listvalue+=`${curr.value} `
//             curr=curr.next
//         }
//         console.log(listvalue)
//     }
// }

// const queue=new Queue()
// queue.enqueue(10)
// queue.enqueue(20)
// queue.enqueue(30)
// queue.print()
// console.log(queue.dequeue())
// console.log(queue.peek())
// console.log(queue.isEmpty())
// console.log(queue.getSize())
// queue.print()




// Double-ended Queue

// class doubleEnded{
//     constructor(){
//         this.items = []
//     }

//     isEmpty(){
//         return this.items.length === 0
//     }

//     addFront(value){
//         this.items.unshift(value)
//     }

//     addEnd(value){
//         this.items.push(value)
//     }

//     removeFront(){
//         if(this.isEmpty()){
//             return 'Underflow'
//         }
//         return this.items.shift()
//     }

//     removeBack(){
//         if(this.isEmpty()){
//             return 'Underflow'
//         }
//         return this.items.pop()
//     }

//     getFront(){
//         if(this.isEmpty()){
//             return 'empty'
//         }
//         return this.items[0]
//     }

//     getBack(){
//         if(this.isEmpty()){
//             return 'empty'
//         }
//         return this.items[this.items.length-1]
//     }

//     display(){
//         console.log(this.items.join(' > '))
//     }
// }

// const queue=new doubleEnded()
// queue.addFront(20)
// queue.addFront(10)
// queue.addEnd(30)
// queue.addEnd(40)
// queue.display()

// console.log(queue.getFront())
// console.log(queue.getBack())

// queue.removeBack()
// queue.removeFront()
// queue.display()





// Circular Queue

// class Circle {
//     constructor(cap) {
//         this.cap = cap
//         this.item = new Array()
//         this.front = 0
//         this.rear = -1
//         this.size = 0
//     }

//     isEmpty() {
//         return this.size === 0
//     }

//     isFull() {
//         return this.size === this.cap
//     }

//     enqueue(val) {
//         if (this.isFull()) {
//             return "Overflow" 
//         }
//         this.rear = (this.rear + 1) % this.cap
//         this.item[this.rear] = val
//         this.size++
//     }

//     dequeue() {
//         if (this.isEmpty()) {
//             return "Under flow"
//         }
//         const rem = this.item[this.front]
//         this.front = (this.front + 1) % this.cap
//         this.size--
//         return rem
//     }

//     getFront() {
//         if (this.isEmpty()) {
//             return "Empty"
//         }
//         return this.item[this.front]
//     }

//     display() {
//         if (this.isEmpty()) {
//             return "Empty"
//         }
//         let res = []
//         for (let i = 0; i < this.size; i++) {
//             let index = (this.front + i) % this.cap
//             res.push(this.item[index])
//         }
//         console.log(res)
//     }
// }


// let queue = new Circle(5)

// queue.enqueue(1)
// queue.enqueue(3)
// queue.enqueue(4)
// queue.enqueue(9)
// queue.enqueue(8)

// queue.display()
// console.log("del: ", queue.dequeue())
// console.log("front: ", queue.getFront())




class PriorityQueue{
    constructor(){
        this.items = []
    }

    enqueue(value,priority){
        const newItem = {value,priority}

        let added = false
        for(let i=0; i<this.items.length; i++){
            if(priority < this.items[i].priority){
                this.items.splice(i, 0, newItem)
                added = true
                break            }
        }
        if(!added){
            this.items.push(newItem)
        }
    }

    dequeue() {
        if (this.isEmpty()) {
            return "Underflow"
        }  
        return this.items.shift()
    }

    front() {
        if (this.isEmpty()) {
            return "Empty"
        }
        return this.items[0]
    }

    isEmpty() {
        return this.items.length === 0
    }

    display() {
        console.log(this.items.map(item => `${item.value}(${item.priority})`).join(" -> "))
    }

}


const pq = new PriorityQueue()

pq.enqueue("Task A", 2)  
pq.enqueue("Task B", 1)
pq.enqueue("Task C", 3)

pq.display()  

console.log("Dequeued:", pq.dequeue()) 
pq.display()  




// class Node{
//     constructor(value){
//         this.value = value
//         this.next = null
//     }
// }

// class Circular{
//     constructor(){
//         this.front = null
//         this.rear = null
//     }
    
//     isEmpty(){
//         return this.front === null
//     }
    
//     enqueue(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.front = node
//             this.rear = node
//             this.rear.next = this.front
//         }else{
//             this.rear.next = node
//             this.rear = node
//             this.rear.next = this.front
//         }
        
//     }
    
//     dequeue(){
//         if(this.isEmpty()){
//             console.log("Empty")
//             return
//         }
//         const value = this.front.value
        
//         if(this.front === this.rear){
//             this.front = null
//             this.rear = null
//         }else{
//             this.front = this.front.next
//             this.rear.next = this.front
//         }
//         return value
//     }
    
//     peek(){
//         return this.isEmpty() ? null : this.front.value
//     }
    
//     print(){
//         if(this.isEmpty()){
//             console.log("Empty")
//             return
//         }
        
//         let result = []
//         let temp = this.front
//         do{
//             result.push(temp.value)
//             temp = temp.next
//         }while(temp !== this.front)
//         console.log(result.join('-'))
//     }
// }

// let cq = new Circular();
// cq.enqueue(10);
// cq.enqueue(20);
// cq.enqueue(30);
// cq.print(); 
// cq.dequeue()
// cq.print()