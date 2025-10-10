// class Node{
//     constructor(){
//         this.child = {}
//         this.isEnd = false
//     }
// }

// class Trie{
//     constructor(){
//         this.root = new Node()
//     }

//     insert(word){
//         let node = this.root
//         for(let char of word){
//             if(!node.child[char]){
//                 node.child[char] = new Node()
//             }
//             node = node.child[char]
//         }
//         node.isEnd = true
//     }

//     search(word){
//         let node = this.root
//         for(let char of word){
//             if(!node.child[char]){
//                 return false
//             }
//             node = node.child[char]
//         }
//         return node.isEnd
//     }

//     startsWith(prefix){
//         let node = this.root
//         for(let char of prefix){
//             if(!node.child[char]){
//                 return false
//             }
//             node = node.child[char]
//         }
//         return true
//     }

//     autoComplete(prefix){
//         let node = this.root
//         let res = []
//         for(let char of prefix){
//             if(!node.child[char]){
//                 return res
//             }
//             node = node.child[char]
//         }
//         this.collect(node,prefix,res)
//         return res
//     }

//     collect(node,prefix,res){
//         if(node.isEnd){
//             res.push(prefix)
//         }

//         for(let char in node.child){
//             this.collect(node.child[char],prefix+char,res)
//         }
//     }

//     longestPref(word){
//         let node = this.root
//         let prefix = ''
//         let longest = ''

//         for(let char of word){
//             if(!node.child[char]){
//                 break
//             }
//             node = node.child[char]
//             prefix += char
//         }
//         if(node.isEnd){
//             longest = prefix
//         }
//         return longest
//     }
// }



// let trie=new Trie()

// trie.insert("ash")
// trie.insert("ashika")
// trie.insert("ashik")
// trie.insert("bell")
// trie.insert("belwin")
// trie.insert("dev")
// trie.insert("devan")


// console.log(trie.autoComplete("as"))
// console.log(trie.search("dev"))
// console.log(trie.startsWith("da"))

// console.log(trie.longestPref("ashikasivan"))












class Node{
    constructor(){
        this.child = {}
        this.isEnd = false
    }
}

class Trie{
    constructor(){
        this.root = new Node()
    }

    insert(word){
        let node = this.root
        for(let char of word){
            if(!node.child[char]){
                node.child[char] = new Node()
            }
            node = node.child[char]
        }
        node.isEnd = true
    }

    search(word){
        let node = this.root
        for(let char of word){
            if(!node.child[char]){
                return false
            }
            node = node.child[char]
        }
        return node.isEnd
    }

    startsWith(prefix){
        let node = this.root
        for(let char of prefix){
            if(!node.child[char]){
                return false
            }
            node = node.child[char]
        }
        return true
    }

    autoComplete(prefix){
        let node = this.root
        let res = []
        for(let char of prefix){
            if(!node.child[char]){
                return res
            }
            node = node.child[char]
        }
        this.collect(node,prefix,res)
        return res
    }

    collect(node,prefix,res){
        if(node.isEnd){
            res.push(prefix)
        }

        for(let char in node.child){
            this.collect(node.child[char],prefix+char,res)
        }
    }

    longestPrefix(word){
        let node = this.root
        let prefix = ''
        
        for(let char of word){
            if(!node.child[char]){
                break
            }
            node = node.child[char]
            prefix += char
        }

        let longest = ''
        if(node.isEnd){
            longest = prefix
        }
        return longest
    }
}

let trie = new Trie()

trie.insert("shahbin")
trie.insert("shabina")
trie.insert("chshahbin")
trie.insert("kpshabina")
trie.insert("Ashika")
trie.insert("Ashik")


console.log(trie.search("shabina"))
console.log(trie.startsWith("shab"))

console.log(trie.autoComplete("sha"))

console.log(trie.longestPrefix("Ashikasivan"))