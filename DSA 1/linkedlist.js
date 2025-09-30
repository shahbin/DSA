
// // Deleting from the start is constant complexity
// // Deleting from the lat is linear complexity



// //Linked list

// class Node {
//     constructor(value){
//         this.value = value
//         this.next = null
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

//     getSize(){
//         return this.size
//     }

//     // O(1)
//     prepend(value){
//         const node = new Node(value)
//         if(this.isEmpty()) {
//             this.head = node
//         }else {
//             node.next = this.head
//             this.head = node
//         }
//         this.size++
//     }

//     // O(n)
//     append(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//         }else {
//             let previous = this.head
//             while(previous.next){
//                 previous = previous.next
//             }
//             previous.next = node
//         }
//         this.size++
//     }

//     insert(value,index){
//         if(index < 0 || index > this.size){
//             return
//         }
//         if(index === 0){
//             this.prepend(value)
//         }
//         else {
//             const node = new Node(value)
//             let prev = this.head
//             for(let i=0; i < index-1; i++){
//                 prev = prev.next
//             }
//             node.next = prev.next
//             prev.next = node
//             this.size++
//         }
//     }

//     removedFrom(index){
//         if(index < 0 || index >= this.size){
//             return null
//         }
//         let removedNode
//         if(index === 0){
//             removedNode = this.head
//             this.head = this.head.next
//         }else {
//             let previous = this.head
//             for(let i=0; i<index-1; i++){
//                 previous = previous.next
//             }
//             removedNode = previous.next
//             previous.next = removedNode.next
//         }
//         this.size--
//         return removedNode.value
//     }

//     removeValue(value){
//         if(this.isEmpty()){
//             return null
//         }
//         if(this.head.value === value){
//             this.head = this.head.next
//             this.size--
//             return value
//         }else {
//             let previous = this.head
//             while(previous.next && previous.next.value !== value){
//                 previous = previous.next
//             }
//             if(previous.next){
//                 let removedNode = previous.next
//                 previous.next = removedNode.next
//                 this.size--
//                 return value
//             }
//             return null
//         }
//     }

//     search(value){
//         if(this.isEmpty()){
//             return -1
//         }
//         let i=0
//         let curr = this.head
//         while(curr){
//             if(curr.value === value){
//                 return i
//             }
//             curr = curr.next
//             i++
//         }
//         return -1
//     }

//     reverse() {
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
//             console.log('List is empty');   
//         }else{
//             let curr = this.head
//             let listValues = ''
//             while(curr){
//                 listValues += `${curr.value} `
//                 curr = curr.next
//             }
//             console.log(listValues);
//         }
//     }
// }

// const list = new LinkedList()
// console.log('size:',list.getSize());
// console.log('List is empty?',list.isEmpty());

// // list.prepend(10)
// // list.append(20)
// // list.append(30)

// list.insert(50,0)
// list.print()
// list.insert(80,1)
// list.insert(60,1)
// list.insert(30,3)
// list.print()

// // console.log(list.removedFrom(1));
// // list.print()

// // console.log(list.removeValue(60));
// // list.print()

// // console.log(list.removeValue(80));
// // list.print()
// // console.log('size:',list.getSize());

// // console.log(list.search(80));
// // console.log(list.search(90));

// list.reverse()
// list.print()








// Deleting from the start is constant complexity
// Deleting from the last is linear complexity




// class Node {
//     constructor(value){
//         this.value = value
//         this.next = null
//     }
// }

// class LinkedList {
//     constructor(){
//         this.head = null
//         this.tail = null
//         this.size = 0
//     }

//     isEmpty(){
//         return this.size === 0
//     }

//     getSize(){
//         return this.size
//     }
   
//     print(){
//         if(this.isEmpty()){
//             console.log('List is empty');   
//         }else{
//             let curr = this.head
//             let listValues = ''
//             while(curr){
//                 listValues += `${curr.value} `
//                 curr = curr.next
//             }
//             console.log(listValues);
//         }
//     }

//     prepend(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//             this.tail = node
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
//             this.tail = node
//         }else {
//             this.tail.next = node
//             this.tail = node
//         }
//         this.size++
//     }

//     removedFromFront(){
//         if(this.isEmpty()){
//             return null
//         }
//         const value = this.head.value
//         this.head = this.head.next
//         this.size--
//         return value
//     }

//     removeFromEnd(){
//         if(this.isEmpty()){
//             return null
//         }
//         const value = this.tail.value
//         if(this.size === 1){
//             this.head = null
//             this.tail = null
//         }else {
//             let prev = this.head
//             while(prev.next !== this.tail){
//                 prev = prev.next
//             }
//             prev.next = null
//             this.tail = prev
//         }
//         this.size--
//         return value
//     }

// }

// const list = new LinkedList()
// console.log('List is empty?',list.isEmpty());
// console.log('size:',list.getSize());
// list.print()

// list.append(1)
// list.append(2)
// list.prepend(0)
// list.append(3)
// list.print()

// //O(1)
// list.removedFromFront()

// //O(n)
// list.removeFromEnd()

// list.print()




//LinkedList Stack

// class LinkedListStack {
//     constructor() {
//         this.list = new LinkedList()
//     }

//     push(value) {
//         this.list.prepend(value)
//     }

//     pop() {
//         return this.list.removedFromFront()
//     }

//     peek() {
//         return this.list.head.value
//     }

//     isEmpty() {
//         return this.list.isEmpty()
//     }

//     getSize() {
//         return this.list.getSize()
//     }

//     print() {
//         return this.list.print()
//     }
// }

// const stack = new LinkedListStack()
// console.log(stack.isEmpty());

// stack.push(10)
// stack.push(5)
// stack.push(15)
// console.log(stack.getSize());
// stack.print()

// console.log(stack.pop());
// console.log(stack.peek());




//LinkedList Queue

// class LinkedListQueue {
//     constructor() {
//         this.list = new LinkedList()
//     }

//     enqueue(value) {
//         this.list.append(value)
//     }

//     dequeue() {
//         return this.list.removedFromFront()
//     }

//     peek() {
//         return this.list.head.value
//     }

//     isEmpty() {
//         return this.list.isEmpty()
//     }

//     getSize() {
//         return this.list.getSize()
//     }

//     print() {
//         return this.list.print()
//     }
// }

// const queue = new LinkedListQueue()
// console.log(queue.isEmpty())

// queue.enqueue(1)
// queue.enqueue(2)
// queue.enqueue(3)
// queue.enqueue(4)

// console.log(queue.getSize())
// queue.print()

// console.log(queue.dequeue())
// console.log(queue.dequeue())
// queue.print()

// console.log(queue.peek());



// class Node {
//     constructor(value){
//         this.value = value
//         this.next = null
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

//     append(value){
//         const node = new Node(value)
//         if(this.isEmpty()){
//             this.head = node
//         }else {
//             let current = this.head
//             while(current.next){
//                 current = current.next
//             }
//             current.next = node
//         }
//         this.size++
//     }

//     reverse() {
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
//             console.log('List is empty');    
//         }else {
//             let curr = this.head
//             let listValues = ' '
//             while(curr){
//                 listValues += `${curr.value} `
//                 curr = curr.next
//             }
//             console.log(listValues);
            
//         }
//     }
// }

// const list = new LinkedList()
// list.append(12)
// list.append(23)
// list.print()
// list.reverse()
// list.print()





// class Node {
//     constructor(value){
//         this.value = value
//         this.next = null
//     }
// }

// class LinkedList {
//     constructor(){
//         this.head = null
//         this.size = 0
//     }

//     isEmpty() {
//         return this.size === 0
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

//     removedFromFront(){
//         if(this.isEmpty()){
//             return null
//         }
//         const value = this.head.value
//         this.head = this.head.next
//         this.size--
//         return value
//     }
        

//     print(){
//         if(this.isEmpty()){
//             console.log('List is empty');    
//         }
//             let curr = this.head
//             let listValues = ''
//             while(curr){
//                 listValues += `${curr.value} `
//                 curr = curr.next
//             }
//             console.log(listValues);
            
      
//     }
// }

// const list = new LinkedList()
// list.append(1)
// list.append(2)
// list.append(3)
// list.print()
// list.reverse()
// list.print()
// console.log(list.removedFromFront());
// list.print()



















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
//         }else {
//             let curr = this.head
//             while(curr.next){
//                 curr = curr.next
//             }
//             curr.next = node
//         }
//         this.size++
//     }
    
//     reverse(){
//         let prev = null
//         let curr = this.head
//         while(curr){
//             let next  = curr.next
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

// list.append(10)
// list.append(20)
// list.append(30)
// list.prepend(50)
// list.print()
// list.reverse()
// list.print()




// class Node{
//     constructor(value){
//         this.value = value
//         this.next = null
//     }
// }

// class Linked{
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
//         }

//         if(index === 0){
//             return this.prepend(value)
//         }else {
//             const node = new Node(value)
//             let prev = this.head
//             for(let i=0; i< index-1; i++){
//                 prev = prev.next
//             }
//             node.next = prev.next
//             prev.next = node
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

//     print(){
//         if(this.isEmpty()){
//             console.log("List is empty");         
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

// const list = new Linked()

// list.append(10)
// list.append(20)
// list.insert(1,30)
// list.insert(1,40)
// list.print()




// class Node {
//     constructor(value){
//         this.value = value
//         this.next = null 
//     }
// }

// class LinkedList {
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
//         }
//         else if(index === 0){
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
//         if (prev === null) {
//             node.next = this.head;
//             this.head = node;
//         } else {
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
//             console.log("List is empty");            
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
// list.print()
// list.prepend(50)
// list.print()
// list.insert(2,150)
// list.print()
// list.insertInTheMiddle(120)
// list.print()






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


// const d = new DoubleLinked()
// d.insert(10)
// d.insert(20)
// d.print()
// d.insertMiddle(15)
// d.print()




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

//     prepend(value){
//         const node = new Node(value)
//         if(!this.head){
//             this.head = node
//         }else{
//             node.next = this.head
//             this.head = node
//         }
//         this.size++
//     }

//     append(value){
//         const node = new Node(value)
//         if(!this.head){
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
//             let prev = this.head
//             for(let i=0; i<index-1; i++){
//                 prev = prev.next
//             }
//             node.next = prev.next
//             prev.next = node
//             this.size++
//         }
//     }

//     insertInMiddle(value){
//         const node = new Node(value)
//         if(!this.head){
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

//         if(prev == null){
//             node.next = this.head
//             this.head = node
//         }else{
//             node.next = slow
//             prev.next = node
//         }
//         this.size++
//     }

//     deleteInMiddle(){
//         if(!this.head){
//             return null
//         }
//         let slow = this.head
//         let fast = this.head
//         let prev = null

//         while(fast && fast.next){
//             prev = slow
//             slow = slow.next
//             fast = fast.next.next
//         }
//         prev.next = slow.next
//         this.size--
//     }

//     delete(value){
//         if(!this.head){
//             return null
//         }
//         if(this.head.value === value){
//             this.head = this.head.next
//             this.size--
//             return
//         }

//         let curr = this.head
//         let prev = null

//         while(curr && curr.value !== value){
//             prev = curr
//             curr = curr.next
//         }

//         if(!curr){
//             return null
//         }

//         prev.next = curr.next
//         this.size--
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

// const l = new linkedList()
// l.prepend(20)
// l.print()
// l.append(25)
// l.print()
// l.prepend(5)
// l.print()
// l.insert(10,1)
// l.print()
// l.insertInMiddle(15)
// l.print()
// l.reverse()
// l.print()
// l.deleteInMiddle()
// l.print()
// l.delete(10)
// l.print()






 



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
    
//     deleteFirst(){
//         if(this.isEmpty()){
//             return 'Empty'
//         }
//         this.head = this.head.next
//         this.size--
//     }
    
//     deleteLast(){
//         if(this.isEmpty()){
//             return 'Empty'
//         }else{
//             let prev = this.head
//             while(prev.next.next !== null){
//                 prev = prev.next
//             }
//             prev.next = null
//         }
//         this.size--
//     }
    
//     sum(){
//         if(this.isEmpty()){
//             return 'empty'
//         }else{
//             let sum = 0
//             let curr = this.head
//             while(curr){
//                 sum += curr.value
//                 curr = curr.next
//             }
//             return sum
//         }
//     }
    
//     findMiddle(){
//         if(this.isEmpty()){
//             return 'Empty'
//         }
        
//         let slow = this.head
//         let fast = this.head
        
//         while(fast && fast.next !== null){
//             slow = slow.next
//             fast = fast.next.next
//         }
//         return slow.value
//     }
    
//     removeMiddle(){
//         if(this.isEmpty()){
//             return 'Empty'
//         }
        
//         let prev = null
//         let slow = this.head
//         let fast = this.head
        
//         while(fast && fast.next ){
//             prev = slow
//             slow = slow.next
//             fast = fast.next.next
//         }
//         prev.next = slow.next
//         this.size--
//     }
    
//     deleteAtIndex(index){
//         if(index < 0 || index >= this.size){
//             return 'Invalid'
//         }
        
//         if(this.isEmpty()){
//             return 'Empty'
//         }
//         if(index == 0){
//             this.head = this.head.next
//         }else{
//             let prev = this.head
//         for(let i=0; i<index-1; i++){
//             prev = prev.next
//         }
//         prev.next = prev.next.next
//         }
//         this.size--
//     }
    
//     print(){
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


// const l = new linkedList()
// l.append(10)
// l.append(20)
// l.append(30)
// l.append(40)
// l.append(50)
// l.append(60)
// l.print()
// l.prepend(5)
// l.print()
// l.deleteFirst()
// l.print()
// l.deleteLast()
// l.print()
// console.log(l.sum())
// console.log(l.findMiddle())
// l.removeMiddle()
// l.print()
// l.deleteAtIndex(2)
// l.print()

