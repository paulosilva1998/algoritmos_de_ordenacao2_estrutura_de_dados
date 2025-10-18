// Quick Sort
const quickSort = vet => {
    if (vet.length <= 1) return vet

    const pivo = vet[vet.length - 1]
    const menores = []
    const maiores = []

    for (let i = 0; i < vet.length - 1; i++) {
        if (vet[i] < pivo) {
            menores.push(vet[i])
        } else {
            maiores.push(vet[i])
        }
    }

    return [...quickSort(menores), pivo, ...quickSort(maiores)]
}

const ordenadoQuick = quickSort([5, 3, 4, 1, 2])
console.log(ordenadoQuick)