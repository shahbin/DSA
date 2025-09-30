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

// const table = new hashTable(12)

// table.set('A','ashika')
// table.set('B','belwin')
// table.set('C','CH shahbin')
// table.set('D','devan')
// table.set('C','shahbin')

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




// class HashTable{
//     constructor(size){
//         this.table = new Array(size).fill(null)
//         this.size = size
//     }

//     hash(key){
//         if(typeof key === "number"){
//             return key % this.size
//         }

//         if(typeof key === "string"){
//             let total = 0
//             for(let i=0; i<key.length; i++){
//                 total += key.charCodeAt(i)
//             }
//             return total % this.size
//         }
//     }

//     set(key,value){
//         let index = this.hash(key)
//         let startIndex = index

//         while(this.table[index] !== null && this.table[index].key !== key){
//             index = (index + 1) % this.size
//             if(index === startIndex){
//                 return "All checked"
//             }
//         }
//         this.table[index] = {key,value}
//     }

//     get(key){
//         let index = this.hash(key)
//         let startIndex = index

//         while(this.table[index] !== null){
//             if(this.table[index].key === key){
//                 return this.table[index].value
//             }

//             index = (index + 1) % this.size
//             if(index === startIndex)break
//         }
//         return null
//     }

//     display(){
//         for(let i=0; i<this.table.length; i++){
//             if(this.table[i]){
//                 console.log(i,this.table[i])
//             }
//         }
//     }
// }

// let ht = new HashTable(5);
// ht.set(1, "A");
// ht.set(5, "B"); 
// ht.set("mane", "C")
// ht.set("name", "Cc")

// console.log(ht.table);
// console.log(ht.get(11)); 