// const adjacentList = {
//     'A':['B'],
//     'B':['A','C'],
//     'C':['B']
// }
// console.log(adjacentList['A'])



// class Graph{
//     constructor(){
//         this.adjacencyList = {}
//     }

//     addVertex(vertex){
//         if(!this.adjacencyList[vertex]){
//             this.adjacencyList[vertex] = new Set()
//         }
//     }

//     addEdge(vertex1,vertex2){
//         if(!this.adjacencyList[vertex1]){
//             this.addVertex(vertex1)
//         }

//         if(!this.adjacencyList[vertex2]){
//             this.addVertex(vertex2)
//         }

//         this.adjacencyList[vertex1].add(vertex2)
//         this.adjacencyList[vertex2].add(vertex1)
//     }

//     removeEdge(vertex1,vertex2){
//         this.adjacencyList[vertex1].delete(vertex2)
//         this.adjacencyList[vertex2].delete(vertex1)
//     }

//     removeVertex(vertex){
//         if(!this.adjacencyList[vertex]){
//             return
//         }

//         for(let adjacentVertex of this.adjacencyList[vertex]){
//             this.removeEdge(vertex,adjacentVertex)
//         }
//         delete this.adjacencyList[vertex]
//     }

//     hasEdge(vertex1,vertex2){
//         return (
//             this.adjacencyList[vertex1].has(vertex2) &&
//             this.adjacencyList[vertex2].has(vertex1)
//         )
//     }

//     display(){
//         for(let vertex in this.adjacencyList){
//             console.log(vertex + " -> " + [...this.adjacencyList[vertex]])
//         }
//     }
// }

// const graph = new Graph()

// graph.addVertex("A")
// graph.addVertex("B")
// graph.addVertex("C")

// graph.addEdge("A","B")
// graph.addEdge("B","C")

// graph.display()
// console.log(graph.hasEdge("C","B"))
// // graph.removeEdge("A","B")
// graph.removeVertex("B")
// graph.display()



class Graph{
    constructor(){
        this.adjacencyList = {}
    }

    addVertex(vertex){
        if(!this.adjacencyList[vertex]){
            this.adjacencyList[vertex] = new Set()
        }
    }

    addEdge(vertex1,vertex2){
        if(!this.adjacencyList[vertex1]){
            this.addVertex(vertex1)
        }

        if(!this.adjacencyList[vertex2]){
            this.addVertex(vertex2)
        }

        this.adjacencyList[vertex1].add(vertex2)
        this.adjacencyList[vertex2].add(vertex1)
    }

    removeEdge(vertex1,vertex2){
        this.adjacencyList[vertex1].delete(vertex2)
        this.adjacencyList[vertex2].delete(vertex1)
    }

    removeVertex(vertex){
        if(!this.adjacencyList[vertex]){
            return
        }

        for(let adjacentVertex of this.adjacencyList[vertex]){
            this.removeEdge(vertex,adjacentVertex)
        }
        delete this.adjacencyList[vertex]
    }

    hasEdge(vertex1,vertex2){
        return (
            this.adjacencyList[vertex1].has(vertex2) &&
            this.adjacencyList[vertex2].has(vertex1)
        )
    }

    bfs(start){
        let queue = [start]
        let visited = [start]
        let result = []

        while(queue.length){
            let curr = queue.shift()
            result.push(curr)

            this.adjacencyList[curr].forEach(n =>{
                if(!visited.includes(n)){
                    queue.push(n)
                    visited.push(n)
                }
            })
        }
        return result
    }

    dfs(start){
        let stack = [start]
        let visited = [start]
        let result = []

        while(stack.length){
            let curr = stack.pop()
            result.push(curr)
            this.adjacencyList[curr].forEach(n =>{
                if(!visited.includes(n)){
                    stack.push(n)
                    visited.push(n)
                }
            })
        }
        return result
    }

    display(){
        for(let vertex in this.adjacencyList){
            console.log(vertex + "->"+[...this.adjacencyList[vertex]]);
        }
    }
}

const graph = new Graph()

graph.addVertex("A")
graph.addVertex("B")
graph.addVertex("C")
graph.addVertex("D")
graph.addVertex("E")
graph.addVertex("F")
graph.addVertex("G")


graph.addEdge("A", "B")
graph.addEdge("A", "C")
graph.addEdge("B", "D")
graph.addEdge("B", "E")
graph.addEdge("C", "F")
graph.addEdge("E", "G")
graph.addEdge("F", "G")


graph.display()
console.log(graph.hasEdge("C","A"))
// graph.removeEdge("A","B")
// graph.removeVertex("C")
// graph.display()
// console.log(graph.bfs("C"))
console.log(graph.bfs("C"))
