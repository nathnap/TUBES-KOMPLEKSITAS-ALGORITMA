
/*
 * STRATEGY PATTERN
 * Video Game Sorter
 */

import { selectionSort }
    from "./Selectionsort/Selectionsort.js";

import { quickSort }
    from "./Quicksort/Quicksort.js";


// ========================================
// 1. KONTRAK STRATEGY
// ========================================

class SortStrategy {

    sort(data, order) {

        throw new Error(
            "Method sort() harus diimplementasikan!"
        );

    }

}


// ========================================
// 2. STRATEGY SELECTION SORT
// ========================================

class SelectionSortStrategy extends SortStrategy {

    sort(data, order = "asc") {

        return selectionSort(data, order);

    }

}


// ========================================
// 3. STRATEGY QUICK SORT
// ========================================

class QuickSortStrategy extends SortStrategy {

    sort(data, order = "asc") {

        return quickSort(data, order);

    }

}


// ========================================
// 4. SORT CONTEXT
// ========================================

export class SortContext {

    constructor(strategy) {

        this.setStrategy(strategy);

    }


    setStrategy(strategy) {

        if (
            !strategy ||
            typeof strategy.sort !== "function"
        ) {

            throw new TypeError(
                "Strategy harus memiliki method sort()!"
            );

        }

        this.strategy = strategy;

    }


    sort(data, order = "asc") {

        return this.strategy.sort(data, order);

    }

}


// ========================================
// 5. DAFTAR STRATEGY
// ========================================

export const sortStrategies = {

    selection: new SelectionSortStrategy(),

    quick: new QuickSortStrategy()

};
