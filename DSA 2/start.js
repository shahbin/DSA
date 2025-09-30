// function bubbleSort(arr){
//     let swapped
//     do{
//         swapped = false
//         for(let i=0; i<arr.length-1; i++){
//             if(arr[i] < arr[i+1]){
//                 let temp = arr[i]
//                 arr[i] = arr[i+1]
//                 arr[i+1] = temp
//                 swapped = true 
//             }
//         }
//     } while(swapped)

//    return arr
// }
// const arr = [-2,-6,3,1,5,-4]     

// console.log(bubbleSort(arr))
//Big-O = O(n^2)


// function insertionSort(arr){
//     for(let i=1; i<arr.length; i++){
//         let numberToInsert = arr[i]
//         let j = i-1

//         while(j >= 0 && arr[j] > numberToInsert){
//             arr[j+1] = arr[j]
//             j = j-1
//         }
//         arr[j+1] = numberToInsert
//     }
// }

// const arr = [5,-2,6,1,3,9,-1,4]
// insertionSort(arr)
// console.log(arr)
//Big-O = O(n^2)


// function quickSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let pivot = arr[arr.length-1]

//     let left = []
//     let right = []

//     for(let i=0; i<arr.length-1; i++){
//         if(arr[i] < pivot){
//             left.push(arr[i])
//         }else{
//             right.push(arr[i])
//         }
//     }
//     return [...quickSort(left),pivot,...quickSort(right)]
// }

// const arr = [-4,3,6,1,10,-1]
// console.log(quickSort(arr));
//worst-case - O(n^2)
//avg-case - O(nlogn)



// function mergeSort(arr){
//     if(arr.length < 2){
//         return arr
//     }
//     const mid = Math.floor(arr.length/2)
//     const leftArr = arr.slice(0,mid)
//     const rightArr = arr.slice(mid)
//     return merge(mergeSort(leftArr),mergeSort(rightArr))
// }

// function merge(leftArr, rightArr){
//     const sortedArr = []
//     while(leftArr.length && rightArr.length){
//         if(leftArr[0] < rightArr[0]){
//             sortedArr.push(leftArr.shift())
//         }else{
//             sortedArr.push(rightArr.shift())
//         }
//     }
//     return [...sortedArr, ...leftArr, ...rightArr]
// }

// const arr = [8,10,-3,7,-1]
// console.log(mergeSort(arr));
//Big-O = O(nlogn)




// function selectionSort(arr){
//     let n = arr.length;

//     for(let i =0 ;i< n-1;i++){
//         let minIndex = i;

//         for(j=i+1;j<n;j++){
//               if(arr[j]<arr[minIndex]){
//                   minIndex = j
//               }
//         }
        

//         if(minIndex !== i){
//            [ arr[i] , arr[minIndex] ] = [arr[minIndex] , arr[i]]
//         }
//     }

//     return arr
// }
// console.log(selectionSort([2,4,5,6,7,8,9,-5,6]))
// Big-O = O(n^2)


////////////////////////////////////////////////////////////////////////////////////

// function bubbleSort(arr){
//     let swapped
//     do{
//         swapped = false
//         for(let i=0; i<arr.length-1; i++){
//             if(arr[i] > arr[i+1]){
//                 let temp = arr[i]
//                 arr[i] = arr[i+1]
//                 arr[i+1] = temp
//                 swapped = true
//             }
//         }
//     }while(swapped){
//         return arr
//     }
// }

// const arr = [5,9,-3,0,6,-6]
// console.log(bubbleSort(arr));



// function insertionSort(arr){
//     for(let i=0; i<arr.length; i++){
//         let number = arr[i]
//         let j = i-1

//         while(j >= 0 && arr[j] > number){
//             arr[j+1] = arr[j]
//             j = j-1
//         }
//         arr[j+1] = number
//     }
//     return arr
// }

// const arr = [5,9,-3,0,6,-6]
// console.log(insertionSort(arr));


// function quickSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let pivot = arr[arr.length-1]
//     let left = []
//     let right = []

//     for(let i=0; i<arr.length-1; i++){
//         if(arr[i] < pivot){
//             left.push(arr[i])
//         }else{
//             right.push(arr[i])
//         }
//     }
//     return [...quickSort(left) , pivot , ...quickSort(right)]
// }


// const arr = [5,9,-3,0,6,-6]
// console.log(quickSort(arr));




// function mergeSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let mid = Math.floor(arr.length/2)
//     let leftArr = arr.slice(0,mid)
//     let rightArr = arr.slice(mid)
//     return merge(mergeSort(leftArr),mergeSort(rightArr))
// }

// function merge(leftArr,rightArr){
//     const sortedArr = []
//     while(leftArr.length && rightArr.length){
//         if(leftArr[0] <= rightArr[0]){
//             sortedArr.push(leftArr.shift())
//         }else{
//             sortedArr.push(rightArr.shift())
//         }
//     }
//     return [...sortedArr, ...leftArr, ...rightArr]
// }


// const arr = [5,9,-3,0,6,-6]
// console.log(mergeSort(arr));



// function selectionSort(arr){
//     let n= arr.length
//     for(let i=0; i<n-1; i++){
//         let min = i
//         for(let j=i+1; j<n; j++){
//             if(arr[j] < arr[min]){
//                 min = j
//             }
//         }
//         if(min !== i){
//             [arr[i],arr[min]] = [arr[min],arr[i]]
//         }
//     }
//     return arr
// }


// const arr = [5,9,-3,0,6,-6]
// console.log(selectionSort(arr));



// function bubbleSort(arr){
//     let swapped
//     do{
//         swapped = false
//         for(let i=0; i<arr.length-1; i++){
//             if(arr[i] > arr[i+1]){
//                 let temp = arr[i]
//                 arr[i] = arr[i+1]
//                 arr[i+1] = temp
//                 swapped = true
//             }
//         }
//     }while(swapped){
//         return arr
//     }
// }


// const arr = [5,9,-3,0,6,-6]
// console.log(bubbleSort(arr));


// function insertionSort(arr){
//     for(let i=1; i<arr.length; i++){
//         let number = arr[i]
//         let j = i-1

//         while(j >= 0 && arr[j] > number){
//             arr[j+1] = arr[j]
//             j = j-1
//         }
//         arr[j+1] = number
//     }
//     return arr
// }
// const arr = [5,9,-3,0,6,-6]
// console.log(insertionSort(arr));



// function quickSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let pivot = arr[arr.length-1]
//     let left = []
//     let right = []

//     for(let i=0; i<arr.length-1; i++){
//         if(arr[i] < pivot){
//             left.push(arr[i])
//         }else{
//             right.push(arr[i])
//         }
//     }
//     return [...quickSort(left), pivot, quickSort(right)]
// }



// function mergeSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let mid = Math.floor(arr.length/2)
//     let leftArr = arr.slice(0,mid)
//     let rightArr = arr.slice(mid)
//     return merge(mergeSort(leftArr),mergeSort(rightArr))
// }

// function merge(leftArr,rightArr){
//     const sortedArr = []
//     while(leftArr.length && rightArr.length){
//         if(leftArr[0] <= rightArr[0]){
//             sortedArr.push(leftArr.shift())
//         }else{
//             sortedArr.push(rightArr.shift())
//         }
//     }
//     return[...sortedArr, ...leftArr, ...rightArr]
// }

// const arr = [5,9,-3,0,6,-6]
// console.log(mergeSort(arr));



// function selectionSort(arr){
//     let n = arr.length

//     for(let i=0; i<n-1; i++){
//         let min = i
//         for(let j=i+1; j<n; j++){
//             if(arr[j] < arr[min]){
//                 min = j
//             }
//         }
//         if(min !== i){
//             [arr[i] , arr[min]] = [arr[min] , arr[i]]
//         }
//     }
//     return arr
// }


// const arr = [5,9,-3,0,6,-6]
// console.log(selectionSort(arr));



// function bubbleSort(arr){
//     let swapped
//     do{
//         swapped = false
//         for(let i=0; i<arr.length-1; i++){
//             if(arr[i] > arr[i+1]){
//                 let temp = arr[i]
//                 arr[i] = arr[i+1]
//                 arr[i+1] = temp
//                 swapped = true
//             }
//         }
//     }while(swapped){
//         return arr
//     }
// }

// const arr = [5,9,-3,0,6,-6]
// console.log(bubbleSort(arr));



// function insertionSort(arr){
//     for(let i=1; i<arr.length; i++){
//         let number = arr[i]
//         let j = i-1

//         while(j >= 0 && arr[j] > number){
//             arr[j+1] = arr[j]
//             j = j-1
//         }
//         arr[j+1] = number
//     }
//     return arr
// }

// const arr = [5,9,-3,0,6,-6]
// console.log(insertionSort(arr));



// function quickSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let pivot = arr[arr.length-1]
//     let left = []
//     let right = []

//     for(let i=0 ; i<arr.length-1; i++){
//         if(arr[i] < pivot){
//             left.push(arr[i])
//         }else{
//             right.push(arr[i])
//         }
//     }
//     return [...quickSort(left) , pivot , ...quickSort(right)]
// }

// const arr = [5,9,-3,0,6,-6]
// console.log(quickSort(arr));



// function mergeSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let mid = Math.floor(arr.length/2)
//     let leftArr = arr.slice(0,mid)
//     let rightArr = arr.slice(mid)
//     return merge(mergeSort(leftArr),mergeSort(rightArr))
// }

// function merge(leftArr,rightArr){
//     const sortedArr = []
//     while(leftArr.length && rightArr.length){
//         if(leftArr[0] <= rightArr[0]){
//             sortedArr.push(leftArr.shift())
//         }else{
//             sortedArr.push(rightArr.shift())
//         }
//     }
//     return [...sortedArr, ...leftArr, ...rightArr]
// }

// const arr = [5,9,-3,0,6,-6]
// console.log(mergeSort(arr));



// function selectionSort(arr){
//     let n = arr.length
//     for(let i=0; i<n-1; i++){
//         let min = i
//         for(let j=i+1; j<n; j++){
//             if(arr[j] < arr[min]){
//                 min = j
//             }
//         }
//         if(min !== i){
//             [arr[i] , arr[min]] = [arr[min] , arr[i]]
//         }
//     }
//     return arr
// }

// const arr = [5,9,-3,0,6,-6]
// console.log(selectionSort(arr));



// function bubbleSort(arr){
//     let swapped 
//     do{
//         swapped = false
//         for(let i=0; i<arr.length; i++){
//             if(arr[i] > arr[i+1]){
//                 let temp = arr[i]
//                 arr[i] = arr[i+1]
//                 arr[i+1] = temp
//                 swapped = true
//             }
//         }
//     }while(swapped){
//         return arr
//     }
// }

// const arr = [4,2,6,-3,9]
// console.log(bubbleSort(arr));




// function insertionSort(arr){
//     for(let i=1; i<arr.length; i++){
//         let num = arr[i]
//         let j = i-1

//         while(j >= 0 && arr[j] > num){
//             arr[j+1] = arr[j]
//             j = j-1
//         }
//         arr[j+1] =  num 
//     }
//     return arr
// }


// const arr = [4,2,6,-3,9]
// console.log(insertionSort(arr));




// function quickSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let pivot = arr[arr.length-1]
//     let left = []
//     let right = []

//     for(let i=0; i<arr.length-1; i++){
//         if(arr[i] < pivot){
//             left.push(arr[i])
//         }else{
//             right.push(arr[i])
//         }
//     }
//     return [...quickSort(left), pivot, ...quickSort(right)]
// }



// const arr = [4,2,6,-3,9]
// console.log(quickSort(arr));




// function mergeSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let mid = Math.floor(arr.length/2)
//     let leftArr = arr.slice(0,mid)
//     let rightArr = arr.slice(mid)
//     return merge(mergeSort(leftArr),mergeSort(rightArr))
// }

// function merge(leftArr,rightArr){
//     const sortedArr = []

//     while(leftArr.length && rightArr.length){
//         if(leftArr[0] <= rightArr[0]){
//             sortedArr.push(leftArr.shift())
//         }else{
//             sortedArr.push(rightArr.shift())
//         }
//     }
//     return [...sortedArr, ...leftArr, ...rightArr]
// }

// const arr = [4,2,6,-3,9]
// console.log(mergeSort(arr));




// function selectionSort(arr){
//     let n = arr.length
//     for(let i=0; i<n-1; i++){
//         let min = i
//         for(let j=i+1; j<n; j++){
//             if(arr[j] < arr[min]){
//                 min = j
//             }
//         }
//         if(min !== i){
//             [arr[i],arr[min]] = [arr[min],arr[i]]
//         }
//     }
//     return arr
// }

// const arr = [4,2,6,-3,9]
// console.log(selectionSort(arr));



// function bubbleSort(arr){
//     let swapped
//     do{
//         swapped = false
//         for(let i=0; i<arr.length; i++){
//             if(arr[i] > arr[i+1]){
//                 let temp = arr[i]
//                 arr[i] = arr[i+1]
//                 arr[i+1] = temp
//                 swapped = true
//             }
//         }
//     }while(swapped){
//         return arr
//     }
// }

// const arr = [4,2,6,-3,9]
// console.log(bubbleSort(arr));




// function insertionSort(arr){
//     for(let i=0; i<arr.length; i++){
//         let num = arr[i]
//         let j = i-1

//         while(j >= 0 && arr[j] > num){
//             arr[j+1] = arr[j]
//             j = j-1
//         }
//         arr[j+1] = num
//     }
//     return arr
// }
   
// const arr = [4,2,6,-3,9]
// console.log(insertionSort(arr));



// function quickSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let pivot = arr[arr.length-1]
//     let left = []
//     let right = []

//     for(let i=0; i<arr.length-1; i++){
//         if(arr[i] < pivot){
//             left.push(arr[i])
//         }else{
//             right.push(arr[i])
//         }
//     }
//     return [ ...quickSort(left) , pivot , ...quickSort(right) ]
// }


// const arr = [4,2,6,-3,9]
// console.log(quickSort(arr));



// function mergeSort(arr){
//     if(arr.length < 2){
//         return arr
//     }
//     let mid = Math.floor(arr.length/2)
//     let leftArr = arr.slice(0,mid)
//     let rightArr = arr.slice(mid)

//     return merge(mergeSort(leftArr),mergeSort(rightArr))
// }

// function merge(leftArr,rightArr){
//     const sortedArr = []
//     while(leftArr.length && rightArr.length){
//         if(leftArr[0] <= rightArr[0]){
//             sortedArr.push(leftArr.shift())
//         }else{
//             sortedArr.push(rightArr.shift())
//         }
//     }
//     return [...sortedArr,...leftArr,...rightArr]
// }

// const arr = [4,2,6,-3,9]
// console.log(mergeSort(arr));



// function selectionSort(arr){
//     let n = arr.length
//     for(let i=0; i<n-1; i++){
//         let min = i
//         for(let j=i+1; j<n; j++){
//             if(arr[j] < arr[min]){
//                 min = j
//             }
//         }
//         if(min !== i){
//             [arr[i] , arr[min]] = [arr[min] , arr[i]]
//         }
//     }
//     return arr
// }

// const arr = [4,2,6,-3,9]
// console.log(selectionSort(arr));




// function bubbleSort(arr){
//     let swapped
//     do{
//         swapped = false
//         for(let i=0; i<arr.length; i++){
//             if(arr[i] > arr[i+1]){
//                 let temp = arr[i]
//                 arr[i] = arr[i+1]
//                 arr[i+1] = temp
//                 swapped = true
//             }
//         }
//     }while(swapped){
//         return arr
//     }
// }

// const arr = [4,2,6,-3,9]
// console.log(bubbleSort(arr));


// function insertionSort(arr){
//     for(let i=0; i<arr.length; i++){
//         let num = arr[i]
//         let j = i-1

//         while(j >= 0 && arr[j] > num){
//             arr[j+1] = arr[j]
//             j = j-1
//         }
//         arr[j+1] = num
//     }
//     return arr
// }

// const arr = [4,2,6,-3,9]
// console.log(insertionSort(arr));


// function quickSort(arr){
//     if(arr.length < 2){
//         return arr
//     }

//     let pivot = arr[arr.length-1]
//     let left = []
//     let right = []

//     for(let i=0; i<arr.length-1; i++){
//         if(arr[i] < pivot){
//             left.push(arr[i])
//         }else{
//             right.push(arr[i])
//         }
//     }
//     return [...quickSort(left) , pivot , ...quickSort(right)]
// }

// const arr = [4,2,6,-3,9]
// console.log(quickSort(arr));


// function mergeSort(arr){
//     if(arr.length < 2){
//         return arr
//     }
//         let mid = Math.floor(arr.length/2)
//         let leftArr = arr.slice(0,mid)
//         let rightArr = arr.slice(mid)

//         return merge(mergeSort(leftArr),mergeSort(rightArr))
   
// }

// function merge(leftArr,rightArr){
//     const sortedArr = []
//     while(leftArr.length && rightArr.length){
//         if(leftArr[0] <= rightArr[0]){
//             sortedArr.push(leftArr.shift())
//         }else{
//             sortedArr.push(rightArr.shift())
//         }
//     }
//     return [...sortedArr,...leftArr,...rightArr]
// }

// const arr = [4,2,6,-3,9]
// console.log(mergeSort(arr));


// function selectionSort(arr){
//     let n = arr.length
//     for(let i=0; i<n-1; i++){
//         let min = i
//         for(let j=i+1; j<n; j++){
//             if(arr[j] < arr[min]){
//                 min = j
//             }
//         }
//         if(min !== i){
//             [arr[i] , arr[min]] = [arr[min] , arr[i]]
//         }
//     }
//     return arr
// }

// const arr = [4,2,6,-3,9]
// console.log(selectionSort(arr));