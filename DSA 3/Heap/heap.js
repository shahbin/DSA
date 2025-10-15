// class Heap{
//     constructor(){
//         this.heap = []
//     }

//     insert(value){
//         this.heap.push(value)
//         this.bubbleUp(this.heap.length-1)
//     }

//     bubbleUp(index){
//         while(index > 0){
//             let parentIndex = Math.floor((index-1)/2)

//             if(this.heap[parentIndex] > this.heap[index]){
//                 break
//             }

//             this.swap(parentIndex,index)
//             index = parentIndex
//         }
//     }

//     deleteRoot(){
//         if(this.heap.length === 0){
//             return null
//         }

//         if(this.heap.length === 1){
//             return this.heap.pop()
//         }

//         let root = this.heap[0]
//         this.heap[0] = this.heap.pop()
//         this.heapIfyDown(0)
//         return root
//     }

//     heapIfyDown(index){
//         while(index < this.heap.length){
//             let largest = index
//             let left = 2*index+1
//             let right = 2*index+2

//             if(left < this.heap.length && this.heap[largest] < this.heap[left]){
//                 largest = left
//             }

//             if(right < this.heap.length && this.heap[largest] < this.heap[right]){
//                 largest = right
//             }

//             if(largest === index){
//                 return 
//             }

//             this.swap(largest,index)
//             index = largest
//         }    
//     }

//     swap(i,j){
//         [this.heap[i],this.heap[j]] = [this.heap[j],this.heap[i]]
//     }

//     print(){
//         console.log(this.heap)
//     }
// }

// let heap = new Heap();
// heap.insert(10);
// heap.insert(20);
// heap.insert(5);
// heap.insert(100);
// heap.insert(1);
// heap.insert(40);

// console.log("Heap after insertions:");
// heap.print();  // Should be a valid Max Heap

// console.log("Deleted root:", heap.deleteRoot()); // 100
// heap.print(); // Heap after removing max





// function heapSort(arr){
//     let n = arr.length

//     for(let i=Math.floor((n/2)-1); i>=0; i--){
//         heapIfy(arr,i,n)
//     }

//     for(let i=n-1; i>=0; i--){
//         [arr[0],arr[i]] = [arr[i],arr[0]]
//         heapIfy(arr,0,i)
//     }

//     return arr
// }

// function heapIfy(arr,index,size){
//     let largest = index
//     let left = 2 * index + 1
//     let right = 2 * index + 2

//     if(left < size && arr[left] > arr[largest]){
//         largest = left
//     }

//     if(right < size && arr[right] > arr[largest]){
//         largest = right
//     }

//     if(largest !== index){
//         [arr[index],arr[largest]] = [arr[largest],arr[index]]
//         heapIfy(arr,largest,size)
//     }
// }


// let arr = [11, 2, 5, 7, 4, 33, 88];
// console.log(heapSort(arr))




// class Heap{
//     constructor(){
//         this.heap = []
//     }

//     insert(value){
//         this.heap.push(value)
//         this.bubbleUp(this.heap.length-1)
//     }

//     bubbleUp(index){
//         while(index > 0){
//             let parentIndex = Math.floor((index-1)/2)

//             if(this.heap[parentIndex] > this.heap[index]){
//                 break
//             }
//             this.swap(parentIndex,index)
//             index = parentIndex
//         }
//     }

//     deleteRoot(){
//         if(this.heap.length === 0){
//             return null
//         }

//         if(this.heap.length === 1){
//             return this.heap.pop()
//         }

//         let root = this.heap[0]
//         this.heap[0] = this.heap.pop()
//         this.heapIfyDown(0)
//         return root
//     }

//     heapIfyDown(index){
//         while(index < this.heap.length){
//             let largest = index
//             let left = 2*index+1
//             let right = 2*index+2

//             if(left < this.heap.length && this.heap[largest] < this.heap[left]){
//                 largest = left
//             }

//             if(right < this.heap.length && this.heap[largest] < this.heap[right]){
//                 largest = right
//             }

//             if(largest === index) return

//             this.swap(largest,index)
//             index = largest
//         }
//     }

//     swap(i,j){
//         [this.heap[i],this.heap[j]] = [this.heap[j],this.heap[i]]
//     }

//     print(){
//         console.log(this.heap)
//     }
// }

// let heap = new Heap();
// heap.insert(10);
// heap.insert(20);
// heap.insert(55);
// heap.insert(100);
// heap.insert(1);
// heap.insert(40);

// console.log("Heap after insertions:");
// heap.print();  // Should be a valid Max Heap

// console.log("Deleted root:", heap.deleteRoot()); // 100
// heap.print(); // Heap after removing max



function heapSort(arr){
    let n = arr.length

    for(let i= Math.floor(n/2)-1; i>=0; i--){
        heapIfy(arr,i,n)
    }

    for(let i=n-1; i>0; i--){
        [arr[0],arr[i]] = [arr[i],arr[0]]
        heapIfy(arr,0,i)
    }

    return arr
}

function heapIfy(arr,index,size){
    let largest = index
    let left    = 2*index+1
    let right   = 2*index+2

    if(left < size && arr[largest] < arr[left]){
        largest = left
    }

    if(right < size && arr[largest] < arr[right]){
        largest = right
    }

    if(largest !== index){
        [arr[index],arr[largest]] = [arr[largest],arr[index]]
        heapIfy(arr,largest,size)
    }
}

let arr = [11, 2, 5, 7, 4, 33, 88];
console.log(heapSort(arr))
