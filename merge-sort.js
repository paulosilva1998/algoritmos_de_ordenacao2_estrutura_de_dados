// Merge Sort
const mergeSort = vet => {
    if (vet.length <= 1) return vet

    const meio = Math.floor(vet.length / 2)
    let esquerda = mergeSort(vet.slice(0, meio))
    let direita = mergeSort(vet.slice(meio))

    return merge(esquerda, direita)
}

const merge = (esq, dir) => {
    let i = 0, j = 0
    let resultado = []

    while (i < esq.length && j < dir.length) {
        if (esq[i] < dir[j]) {
            resultado.push(esq[i])
            i++
        } else {
            resultado.push(dir[j])
            j++
        }
    }

    while (i < esq.length) {
        resultado.push(esq[i])
        i++
    }

    while (j < dir.length) {
        resultado.push(dir[j])
        j++
    }

    return resultado
}

const ordenadoMerge = mergeSort([5, 3, 4, 1, 2])
console.log(ordenadoMerge)