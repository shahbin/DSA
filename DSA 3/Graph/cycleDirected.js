function cycleDirected(graph){
    let visited = new Set()
    let visiting = new Set()

    function DFS(node){
        if(visiting.has(node)) return true
        if(visited.has(node)) return false
        visiting.add(node)

        for(let neighbour of graph.get(node) || []){
            if(DFS(neighbour)) return true
        }

        visiting.delete(node)
        visited.add(node)

        return false
    }

    for(let node of graph.keys()){
        if(!visited.has(node)){
            if(DFS(node)) return true
        }
    }
    return false
}

const graph = new Map([
  ['A', ['B']],
  ['B', ['C']],
  ['C', ['A']],  
  ['D', ['E']],
  ['E', []]     
]);

const res=cycleDirected(graph)
if(res){
    console.log('cycle found in graph')
}else{
    console.log('graph has no cycle')
}
