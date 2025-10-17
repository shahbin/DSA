class Node{
    constructor(val,neighbours=[]){
        this.val = val
        this.neighbours = neighbours
    }
}

function clonedGraph(node){
    if(!node) return null

    let visited = new Map()
    function DFS(original){
        if(visited.has(original)){
            return visited.get(original)
        }

        let cloned = new Node(original.val,[])
        visited.set(original,cloned)

        for(let n of original.neighbours){
            let cloneNeigh = DFS(n)
            cloned.neighbours.push(cloneNeigh)
        }
        return cloned
    }
    return DFS(node)
}

const node1 = new Node(1);
const node2 = new Node(2);
const node3 = new Node(3);
const node4 = new Node(4);
const node5 = new Node(5);

node1.neighbours.push(node2, node3)

node2.neighbours.push(node3, node4)

node3.neighbours.push(node1, node5)

node4.neighbours.push(node5)

node5.neighbours.push(node2)



const cloned = clonedGraph(node2);
console.log(cloned);