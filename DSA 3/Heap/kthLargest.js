class Heap{
    constructor(){
        this.heap = []
    }

    insert(value){
        this.heap.push(value)
        this.bubbleUp(this.heap.length-1)
    }

    bubbleUp(index){
        while(index > 0){
            let parentIndex = Math.floor((index-1)/2)

            if(this.heap[parentIndex] >= this.heap[index])break
                
            this.swap(parentIndex,index)
            index = parentIndex
        }

    }

    deleteRoot(){
        if(this.heap.length == 0) return null

        if(this.heap.length === 1) return this.heap.pop()

        let root = this.heap[0]
        this.heap[0] = this.heap.pop()
        this.heapIfyDown(0)
        return root
    }

    heapIfyDown(index){
        while(index < this.heap.length){
            let largest = index
            let left    = 2*index+1
            let right   = 2*index+2

            let size = this.heap.length

            if(left < size && this.heap[largest] < this.heap[left]){
                largest = left
            } 
            
            if(right < size && this.heap[largest] < this.heap[right]){
                largest = right
            }

            if(largest === index) return

            this.swap(largest,index)
            index = largest
        }
    }

    swap(i,j){
        [this.heap[i],this.heap[j]] = [this.heap[j],this.heap[i]]
    }

    print(){
        console.log(this.heap)
    }
}


function kthLargest(arr,k){
    let heaping = new Heap()

    for(let num of arr){
        heaping.insert(num)
    }

    let result = null
    for(let i=0; i<k; i++){
        result = heaping.deleteRoot()
    }
    return result
}

console.log(kthLargest([5, 8, 1, 2, 9, 6], 2)) 