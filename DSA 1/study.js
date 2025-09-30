// //linked list in javascript

// class Node{
//     constructor(data){
//         this.data=data
//         this.next=null
//     }
// }

// class LinkedList{
//     constructor(){
//         this.head=null
//     }
    
//     addFirst(data){
//         const newNode=new Node(data)
//             newNode.next=this.head
//             this.head=newNode
    
//     }
    
//     addLast(data){
//         const newNode=new Node(data)
        
//         if(!this.head){
//             this.head=newNode
//             return
//         }
        
//         let current =this.head
//         while(current.next){
//             current=current.next
//         }
//         current.next=newNode
//     }
    
//     size(){
//         let count=0
//         let current=this.head
        
//         while(current){
//             count++
//             current=current.next
//         }
//         return count
//     }
    
//     addAt(index,data){
//         if(index < 0 || index > this.size()){
//             console.error('invalid index')
//             return
//         }
        
//         const newNode=new Node(data)
//         if(index===0){
//             newNode.next=this.head
//             this.head=newNode
//             return
//         }
//         let current=this.head
//         for(let i=0;i<index-1;i++){
//             current=current.next
//         }
//         newNode.next=current.next
//         current.next=newNode
//     }
    
//     removeTop(){
//         if(!this.head){
//             return
//         }
//         this.head=this.head.next
//     }
    
//     removeLast(){
//         if(!this.head.next){
//             return
//         }
//         let current=this.head
//         while(current.next.next){
//             current=current.next
//         }
//         current.next=null
//     }
    
//     removeAt(index){
//         if(index < 0 || index >=this.size()){
//             console.error("Invalid Index");
//              return;
//         }
//         if(index===0){
//             this.head=this.head.next
//             return
//         }
//          let current = this.head;
//          for (let i = 0; i < index - 1; i++) {
//              current = current.next;
//          }
         
//          if(current.next){
//              current.next=current.next.next
//          }
//     }
    
//     print(){
//         let current=this.head
//         while(current){
//             console.log(current.data)
//             current=current.next
//         }
//     }
// }

// const linkedlist=new LinkedList()

// linkedlist.addFirst(5);
// linkedlist.addFirst(1);
// linkedlist.addFirst(3);
// linkedlist.addFirst(3);
// linkedlist.addFirst(8);
// linkedlist.addLast(6);

// linkedlist.removeTop();

// linkedlist.addAt(2, 8);

// linkedlist.removeLast();
// linkedlist.removeAt(2);

// linkedlist.print();
// console.log("size = " + linkedlist.size());


//leetcode 234
//leetcode 206

//---------------------------------------------------------------//
//---------------------------------------------------------------//
//addFirst

// append(data){
//     const newNode=new Node(data)
//     if(this.isEmpty()) {
//         this.head=newNode
//         this.tail=newNode
//     }else{
//         this.tail.next=newNode
//         this.tail=newNode
     
//     }
//     this.size++
//  }

//addLast

// preppend(data){
//     const newNode=new Node(data)
//     if(this.isEmpty()){
//         this.head=newNode
//         this.tail=newNode
//     }else{
//         newNode.next=this.head
//         this.head=newNode
//     }
//     this.size++
// }

//add index
//addAt(index,data){
    //         if(index < 0 || index > this.size()){
    //             console.error('invalid index')
    //             return
    //         }
            
    //         const newNode=new Node(data)
    //         if(index===0){
    //             newNode.next=this.head
    //             this.head=newNode
    //             return
    //         }
    //         let current=this.head
    //         for(let i=0;i<index-1;i++){
    //             current=current.next
    //         }
    //         newNode.next=current.next
    //         current.next=newNode

     //this.size++
    //     }
        

    //delete index base

    // deleteAt(index) {
    //     if (index < 0 || index >= this.size) {
    //         console.error("Invalid index");
    //         return;
    //     }

    //     if (index === 0) {
    //         this.head = this.head.next; // Remove head node
    //     } else {
    //         let current = this.head;
    //         for (let i = 0; i < index - 1; i++) {
    //             current = current.next;
    //         }
    //         current.next = current.next.next; // Skip the target node
    //     }
    //     this.size--;
    // }
//print

// let current=this.head
//let list=""
// while(current){
//     
//     list+=${current.data}
//     current=current.next
// }

//reverse

// reverse(){
//     let prev=null
//     let current=this.head
    
//     while(current){
//         let newNode=current.next
//         current.next=prev
//         prev=current
//         current=newNode
//     }
//     this.head=prev
// }

//removeTop
//     removeTop(){
//         if(!this.head){
//             return
//         }
//         this.head=this.head.next
//     }

//removeLast

// removeLast(){
//              if(!this.head.next){
//                 return
//             }
//             let current=this.head
//             while(current.next.next){
//                 current=current.next
//             }
//             current.next=null
//         }

//array list

// arrayToList(data){
//     for(let i=data.length-1;i>=0;i--){
//         const newNode=new Node(data[i])
//         newNode.next=this.head
//         this.head=newNode
//     }
// }

//duplicate
// removeDuplicates() {
//     let seen = new Set();
//     let current = this.head;
//     let prev = null;

//     while (current) {
//         if (seen.has(current.data)) {
//             prev.next = current.next;
//         } else {
//             seen.add(current.data);
//             prev = current;
//         }
//         current = current.next;
//     }
// }
// remove even number

//   removeEven(){
//         while(this.head && this.head.data%2===0){
//             this.head=this.head.next
           
//         }
//         let current=this.head
//         let prev=null
//         while(current){
//             if(current.data%2===0){
//                 prev.next=current.next
//             }else{
//                 prev=current
//             }
//             current=current.next
//         }
        
//     }
//search
// search(data) {
//     let current = this.head;
//     while (current) {
//         if (current.data === data) {
//             return true;  // Key found
//         }
//         current = current.next;
//     }
//     return false;  // Key not found
// }

//middle elemet

 // middle(){
    //     let slow=this.head
    //     let fast=this.head
    //     let prev=null
    //     while(fast.next!==null&&fast!==null) {
    //         fast=fast.next.next
    //         prev=slow
    //         slow=slow.next
    //     }
       
    //     prev.next=slow.next
    //     this.size--
        
    // }

    //sum of middle and first element and last
    // sum(){
    //     let slow=this.head
    //     let fast=this.head
        
    //     while(fast!==null && fast.next!==null){
    //         slow=slow.next
    //         fast=fast.next.next
            
    //     }
    //       console.log("middle",slow.data)
    //       console.log("sum",this.head.data+this.tail.data+slow.data)
    //   }
      
    // isEmpty() {
    //     return this.size === 0
    // }
    // getSize() {
    //     return this.size
    // }


    //specified value delete

    // deleteValue(value){
    //     if(!this.head)return
        
    //     if(this.head.data===value){
    //         this.head=this.head.next
    //         return
    //     }
    //     let current=this.head
    //     while(current.next&&current.next.data!==value){
    //         current=current.next
    //     }
    //     if(current.next){
    //         current.next=current.next.next
    //     }
    // }

    
    // sum() {
    //     let current = this.head;
    //     let total = 0;
    
    //     while (current) {
    //         total += current.data;
    //         current = current.next;
    //     }
    
    //     console.log("Sum of all elements:", total);
    //     return total;
    // }