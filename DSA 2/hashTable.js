// Implementation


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
//                 console.log(i,this.table[i]);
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





// Chaining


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
//             } else {
//                 bucket.push([key,value])
//             }
//         }
//     }

//     get(key){
//         const index  = this.hash(key)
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
//             const sameKeyItem = bucket.find(item => item[0] == key)
//                 if(sameKeyItem){
//                     bucket.splice(bucket.indexOf(sameKeyItem),1)
//                 }
            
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


// const table = new HashTable(20)
// table.set("name", "shahbin")
// table.set("age", 25)
// table.display()
// console.log(table.get("name"))

// table.set("mane", "Gopika")
// table.set("name", "Shamnad")
// table.remove("name")
// table.display()



// Linear probing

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
//             index = (index + 1)% this.size
//             if(index === startIndex){
//                 console.log('All checked');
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
//             index = (index +1) % this.size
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










