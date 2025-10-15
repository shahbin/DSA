class Graph{
    constructor(){
        this.adjacencyList={}
    }
    addVertex(vertex){
        if(!this.adjacencyList[vertex]){
            this.adjacencyList[vertex]= []
        }
    }
    addEdge(vertex1,vertex2,weight){
        if(!this.adjacencyList[vertex1]){
            this.addVertex(vertex1)
        }
        if(!this.adjacencyList[vertex2]){
            this.addVertex(vertex2)
        }
        this.adjacencyList[vertex1].push({node:vertex2,weight:weight})
        this.adjacencyList[vertex2].push({node:vertex1,weight:weight})
    }

    removeEdge(vertex1,vertex2){
        this.adjacencyList[vertex1]=this.adjacencyList[vertex1].filter((x)=>x.node!==vertex2)
        this.adjacencyList[vertex2]=this.adjacencyList[vertex2].filter((x)=>x.node!==vertex1)
    }
    DFS(start){
        const stack=[start]
        const result=[]
        const visited=new Set([start])
        while(stack.length){
            let curr=stack.pop()
            result.push(curr)
            this.adjacencyList[curr].forEach((x)=>{
                if(!visited.has(x.node)){
                    visited.add(x.node)
                    stack.push(x.node)
                }
            })
        }
        return result
    }

    BFS(start){
        const queue = [start]
        const visited = new Set([start])
        const result = []
        while(queue.length){
            let curr = queue.shift()
            result.push(curr)
            this.adjacencyList[curr].forEach((x)=>{
                if(!visited.has(x.node)){
                    visited.add(x.node)
                    queue.push(x.node)
                }
            })
        }
        return result
    }

    display() {
        for (let vertex in this.adjacencyList) {
            let edges = this.adjacencyList[vertex]
            .map(edge => `${edge.node}(weight:${edge.weight})`)
            .join(", ")
            console.log(`${vertex} --> ${edges}`)
        }
    }

}


const graph = new Graph()
graph.addEdge("A", "B", 5)
graph.addEdge("A", "C", 3)
graph.addEdge("B", "D", 2)
graph.addEdge("C", "E", 4)
// graph.display()

console.log("DFS:", graph.DFS("A"))
console.log("BFS:", graph.BFS("A"))
console.log("Graph Display:")
graph.display()