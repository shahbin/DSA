// class Node {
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
//         }
//         if(index == 0){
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

//     reverse(){
//         let prev = null
//         let curr =  this.head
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
// }
// const a = new linkedList()
// a.prepend(10)
// a.append(20)
// a.prepend(5)
// a.print()
// a.insert(15,2)
// a.print()
// a.insertInMiddle(12)
// a.print()
// a.reverse()
// a.print()

//////////////////////////////////////////

// function factorial(n){
//     if(n == 0){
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
// console.log(fibonacci(6))


// function reverseString(str,index=0){
//     if(index == str.length){
//         return ""
//     }
//     return reverseString(str,index+1)+str[index]
// }
// console.log(reverseString("Gopika"))


// function twoString(str,index=0,first="",second=""){
//     if(index == str.length){
//         return second += first.split('').reverse().join('')
//     }
//     if(str[index] != " "){
//         first += str[index]
//     }else{
//         second += first.split('').reverse().join('')+ " "
//         first = ""
//     }
//     return twoString(str,index+1,first,second)
// }
// console.log(twoString("Gopika Dileep"))


// function arraySum(arr,index=0){
//     if(index == arr.length){
//         return 0
//     }
//     return arr[index]+arraySum(arr,index+1)
// }
// console.log(arraySum([1,2,3]));


// function arrayReverse(arr,index = arr.length-1, n=[]){
//     if(index < 0){
//         return n
//     }
//     n.push(arr[index])
//     return arrayReverse(arr,index-1,n)
// }
// console.log(arrayReverse([1,2,3]));


// function isPalindrome(str,left=0,right=str.length-1){
//     str = str.toLowerCase()
//     if(left >= right){
//         return true
//     }
//     if(str[left] !== str[right]){
//         return false
//     }
//     return isPalindrome(str,left+1,right-1)
// }
// console.log(isPalindrome("malayalam"));




// function factorial(n){
//     if(n == 0){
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
//     return reverseString(str,index+1)+str[index]
// }
// console.log(reverseString("Shahbin"));


// function twoString(str,index=0,first="",second=""){
//     if(index == str.length){
//         return second += first.split('').reverse().join('')
//     }
//     if(str[index] !== " "){
//         first += str[index]
//     }else{
//         second += first.split('').reverse().join('')+" "
//         first = ''
//     }
//     return twoString(str,index+1,first,second)
// }
// console.log(twoString("Shahbin ch"));


// function arraySum(arr,index=0){
//     if(index == arr.length){
//         return 0
//     }
//     return arr[index]+arraySum(arr,index+1)
// }
// console.log(arraySum([1,2,3,4]));


// function arrayReverse(arr,index = arr.length-1, n=[]){
//     if(index < 0){
//         return n
//     }
//     n.push(arr[index])
//     return arrayReverse(arr,index-1,n)
// }
// console.log(arrayReverse([1,2,3]));



// function isPalindrome(str,left=0,right=str.length-1){
//     str = str.toLowerCase()
//     if(left >= right){
//         return true
//     }
//     if(str[left] !== str[right]){
//         return false
//     }
//     return isPalindrome(str,left+1,right-1)
// }
// console.log(isPalindrome("Madam"));


// function factorial(n){
//     if( n == 0){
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
// console.log(fibonacci(6));


// function reverseString(str,index=0){
//     if(index == str.length){
//         return ""
//     }
//     return reverseString(str,index+1)+str[index]
// }
// console.log(reverseString("gopika"));


// function twoString(str,index=0,first="",second=""){
//     if(index == str.length){
//         return second += first.split('').reverse().join('')
//     }
//     if(str[index] !== " "){
//         first += str[index]
//     }else{
//         second += first.split('').reverse().join('')+" "
//         first = ""
//     }
//     return twoString(str,index+1,first,second)
// }
// console.log(twoString("gopika dileep"));


// function arraySum(arr,index=0){
//     if(index == arr.length){
//         return 0
//     }
//     return arr[index]+arraySum(arr,index+1)
// }
// console.log(arraySum([1,2,3,4]));


// function arrayReverse(arr,index = arr.length-1, n=[]){
//     if(index < 0){
//         return n
//     }
//     n.push(arr[index])
//     return arrayReverse(arr,index-1,n)
// }
// console.log(arrayReverse([1,2,3]));


// function isPalindrome(str,left=0,right=str.length-1){
//     str = str.toLowerCase()
//     if(left >= right){
//         return true
//     }
    
//     if(str[left] !== str[right]){
//         return false
//     }
//     return isPalindrome(str, left+1, right-1)
// }
// console.log(isPalindrome("sky"));

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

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
//         }
//         if(index == 0){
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
//             console.log("List empty");
//         }else{
//             let curr = this.head
//             let listed = ""
//             while(curr){
//                 listed += `${curr.value} `
//                 curr = curr.next
//             }
//             console.log(listed);
//         }
//     }
// }

// const l = new linkedList()
// l.prepend(10)
// l.print()
// l.prepend(5)
// l.print()
// l.append(15)
// l.print()
// l.insert(12,2)
// l.print()
// l.insertInMiddle(11)
// l.print()
// l.append(20)
// l.reverse()
// l.print()



// function factorial(n){
//     if(n == 0){
//         return 1
//     }
//     return n*factorial(n-1)
// }
// console.log(factorial(5))


// function fibonacci(n,arr=[],first=0,second=1){
//     if(n == 0){
//         return arr
//     }
//     arr.push(first)
//     return fibonacci(n-1,arr,second,(first+second))
// }
// console.log(fibonacci(6));


// function reverseString(str,index=0){
//     if(index == str.length){
//         return ""
//     }
//     return reverseString(str,index+1)+str[index]
// }
// console.log(reverseString("shahbin"))


// function twoString(str,index=0,first="",second=""){
//     if(index == str.length){
//         return second += first.split('').reverse().join('')
//     }
//     if(str[index] !== " "){
//         first += str[index]
//     }else{
//         second += first.split('').reverse().join('')+' '
//         first = ''
//     }
//     return twoString(str,index+1,first,second)

// }
// console.log(twoString("shahbin ch"));


// function arraySum(arr,index=0){
//     if(index == arr.length){
//         return 0
//     }
//     return arr[index]+arraySum(arr,index+1)
// }
// console.log(arraySum([1,2,3,4]));


// function arrayReverse(arr,index = arr.length-1, n=[]){
//     if(index < 0){
//         return n
//     }
//     n.push(arr[index])
//     return arrayReverse(arr,index-1,n)
// }
// console.log(arrayReverse([1,2,3]));


// function isPalindrome(str,left=0,right=str.length-1){
//     str = str.toLowerCase()
//     if(left >= right){
//         return true
//     }
//     if(str[left] != str[right]){
//         return false
//     }
//     return isPalindrome(str,left+1,right-1)
// }
// console.log(isPalindrome("Level"));


// function binarySearch(arr,target,low=0,high=arr.length-1){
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

// console.log(binarySearch([5,10,15,20,25,30],20));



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

//     delete(value){
//         if(!this.head){
//             return null
//         }

//         if(this.head.value == value){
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
   
//     print(){
//         if(!this.head){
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
// }

// const l = new linkedList()

// l.prepend(10)
// l.print()
// l.append(20)
// l.print()
// l.prepend(5)
// l.print()
// l.append(30)
// l.print()
// l.insert(25,3)
// l.print()
// l.insertInMiddle(15)
// l.print()
// l.reverse()
// l.print()
// l.delete(20)
// l.print()
// l.deleteInMiddle()
// l.print()




// class Node{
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
//             this.tail.next = node
//             node.prev = this.tail
//             this.tail = node
//         }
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
//         }
//     }

//     delete(value){
//         if(!this.head){
//             return null
//         }

//         let curr = this.head
//         while(curr){
//             if(curr.value === value){
//                 if(curr.prev){
//                     curr.prev.next = curr.next
//                 }else {
//                     this.head = curr.next
//                 }

//                 if(curr.next){
//                     curr.next.prev = curr.prev
//                 }else{
//                     this.tail = curr.prev
//                 }
//                 return
//             }
//             curr = curr.next
//         }
//         return null
//     }


//     print(){
//         if(!this.head){
//             console.log('Empty');           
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

// const dl = new DoubleLinked()

// dl.insert(10)
// dl.insert(20)
// dl.insert(30)
// dl.print()
// dl.reverse()
// dl.print()
// dl.delete(10)
// dl.print()




// function factorial(n){
//     if(n == 0){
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
// console.log(fibonacci(5));


// function arraySum(arr,index=0){
//     if(index === arr.length){
//         return 0
//     }
//     return arr[index]+arraySum(arr,index+1)
// }
// console.log(arraySum([1,2,3]));


// function reverseString(str,index=0){
//     if(index === str.length){
//         return ""
//     }
//     return reverseString(str,index+1)+str[index]
// }
// console.log(reverseString("gopika"));


// function twoString(str,index=0,first="",second=""){
//     if(index == str.length){
//         return second += first.split('').reverse().join('')
//     }
//     if(str[index] !== " "){
//         first += str[index]
//     }else{
//         second += first.split('').reverse().join('')+" "
//         first = ''
//     }
//     return twoString(str,index+1,first,second)
// }
// console.log(twoString("gopika dileep"));


// function arrayReverse(arr,index=arr.length-1,n=[]){
//     if(index < 0){
//         return n
//     }
//     n.push(arr[index])
//     return arrayReverse(arr,index-1,n)
// }
// console.log(arrayReverse([1,2,3]));



// function isPalindrome(n,left=0,right=n.length-1){
//     n = n.toLowerCase()
//     if(left >= right){
//         return true
//     }

//     if(n[left] !== n[right]){
//         return false
//     }

//     return isPalindrome(n,left+1,right-1)
// }
// console.log(isPalindrome("Malayala"));



// function power(base,pow){
//     if(pow == 0){
//         return 1
//     }
//     return base*power(base,pow-1)
// }
// console.log(power(2,3));


// function counting(str,char,index=0,count=0){
//     if(index === str.length){
//         return count
//     }
//     return counting(str,char,index+1,count+(str[index] == char ? 1 : 0))
// }
// console.log(counting("shahbin","h"));


// function frequency(str,freq={},index=0){
//     if(index == str.length){
//         return freq
//     }
//     let key = str[index]
//     freq[key] = (freq[key]||0)+1

//     return frequency(str,freq,index+1)
// }
// console.log(frequency("shahbin"));


// function GCD(a,b){
//     if(b==0){
//         return a
//     }
//     return GCD(b,a%b)
// }

// console.log(GCD(24,36))


// function removeString(str,char,index=0){
//     if(index == str.length){
//         return ""
//     }
//     let curr = str[index]==char?"":str[index]
//     return curr+removeString(str,char,index+1)
// }
// console.log(removeString("gopika","o"));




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

//     removeMiddle(){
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

//     print(){
//         if(!this.head){
//             console.log("Empty");        
//         }
//         let curr = this.head
//         let listed = ""
//         while(curr){
//             listed +=`${curr.value} `
//             curr = curr.next
//         }
//         console.log(listed);      
//     }
// }

// const l = new linkedList()
// l.prepend(100)
// l.prepend(200)
// l.prepend(300)
// l.print()
// l.removeMiddle()
// l.print()


// class Node{
//     constructor(value){
//         this.value = value
//         this.next = null
//     }
// }

// class singly{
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
//             let curr = this.head
//             for(let i=0; i<index-1; i++){
//                 curr = curr.next
//             }
//             node.next = curr.next
//             curr.next = node
//             this.size++
//         }
//     }
    
//     insertInMiddle(){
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
    
//     delete(value){
//         if(!this.head){
//             return null
//         }
        
//         if(this.head.value == value){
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
    
    // removeDuplicate(){
    //     let curr = this.head
    //     let seen = new Set()
        
    //     let prev = null
    //     while(curr){
    //         if(seen.has(curr.value)){
    //             prev.next = curr.next
    //         }else{
    //             seen.add(curr.value)
    //             prev = curr
    //         }
    //         curr = curr.next
    //     }
    // }
    
//     print(){
//         if(!this.head){
//             console.log("empty")
//         }
//         let curr = this.head
//         let listed = ""
//         while(curr){
//             listed += `${curr.value} `
//             curr = curr.next
//         }
//         console.log(listed)
//     }
// }

// const l = new singly()
// l.prepend(5)
// l.prepend(10)
// l.append(20)
// l.prepend(5)
// l.print()
// l.append(30)
// l.append(20)
// l.append(10)
// l.print()
// l.insert(15,2)
// l.insert(25,4)
// l.print()
// l.delete(30)
// l.print()
// l.deleteInMiddle()
// l.print()
// l.reverse()
// l.print()
// l.removeDuplicate()
// l.print()





// class Node{
//     constructor(value){
//         this.value=value
//         this.next=null
//     }
// }
// class linkedlist{
//     constructor(){
//         this.head=null
//         this.tail=null
//         this.size=0
//     }
//     getSize(){
//         return this.size
//     }
//     prepend(value){
//         const node = new Node(value)
//         if(!this.head){
//             this.head=node
//             this.tail=node
//             this.tail.next=this.head
//         }else{
//             node.next=this.head
//             this.head=node
//             this.tail.next=this.head
//         }
//         this.size++
//     }
    
//     append(value){
//         const node = new Node(value)
//             if(!this.head){
//                 this.head=node
//                 this.tail=node
//                 this.tail.next=node
//             }else{
//                 this.tail.next= node
//                 this.tail=node
//                 this.tail.next=this.head
//             }
//             this.size++
        
//     }
    
//     print(){
//         if(!this.head){
//             console.log("empty")
//         }else{
//             let curr= this.head
//             let listvalue=""
//             do{
//                 listvalue += `${curr.value} `
//                 curr = curr.next
//             }while(curr!==this.head)
//             console.log(listvalue)
            
//         }
//     }
// }

// const list = new linkedlist()
// list.prepend(3)
// list.prepend(2)
// list.prepend(1)
// list.print()
// list.append(4)
// list.append(5)
// list.append(6)
// list.print()







