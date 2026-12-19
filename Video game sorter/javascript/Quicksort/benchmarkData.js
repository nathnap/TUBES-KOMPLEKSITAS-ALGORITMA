
/*
 * QUICK SORT BENCHMARK DATA
 * Lomuto Partition - Last Element Pivot
 */


export function createBalancedPivotOrder(sortedData) {

    function buildOrder(low, high) {

        if (low > high) {
            return [];
        }

        // Menentukan pivot median
        const middle = Math.floor(
            (low + high) / 2
        );

        // Membentuk urutan bagian kiri
        const leftOrder = buildOrder(
            low,
            middle - 1
        );

        // Membentuk urutan bagian kanan
        const rightOrder = buildOrder(
            middle + 1,
            high
        );

        /*
         * Menyesuaikan urutan bagian kanan
         * dengan mekanisme pertukaran pivot
         * pada Lomuto Partition.
         */

        let rightInput = [];

        if (rightOrder.length > 0) {

            rightInput = [
                rightOrder[rightOrder.length - 1],
                ...rightOrder.slice(0, -1)
            ];

        }

        // Pivot median ditempatkan terakhir
        return [
            ...leftOrder,
            ...rightInput,
            sortedData[middle]
        ];

    }

    return buildOrder(
        0,
        sortedData.length - 1
    );

}
