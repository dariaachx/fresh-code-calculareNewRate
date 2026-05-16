'use strict'

// function calculateWinnerRating(winner, loser){
//     let diff = winner - loser
//     let rate = 0
//     if(diff >= 0 && diff <= 2){
//         rate = winner + 2
//         console.log(`${rate}`)
//     }else if(diff > 2 && diff < 20){
//         rate = winner++
//         console.log(`${rate}`)
//     }else if(diff >= 20){
//         rate = winner
//         console.log(`${rate}`)
//     }else if(diff < 0){
//         rate = winner + ((loser - winner + 5) / 3)
//     }else if(winner === 0){
//         rate = loser
//         console.log(`${rate}`)
//     }else{
//         rate = 0
//         console.log(`${rate}`)
//     }
// }


// calculateWinnerRating(1, 2)


// Documentation JSDoc
/**
 * 
 * @param {number} winner 
 * @param {number} loser 
 * @param {number} diff
 * @param {number} rate
 * @returns {number}
 */

function calculateWinnerRating(winner, loser){

    let diff = winner - loser
    let rate

    if(winner < 0 || loser < 0){
        console.log('Рейтинг игроков не может быть меньше 0.')
        return 0
    }else if(diff >= 0 && diff <= 2){
        rate = winner + 2
    }else if(diff > 2 && diff < 20){
        rate = winner++
    }else if(diff >= 20 || loser === 0){
        rate = winner
    }else if(winner === 0){
        rate = loser
    }else if(winner < loser){
        rate = winner + ((loser - winner + 5) / 3)
    }
    return Number(rate.toFixed(2))
}
let finalRating = calculateWinnerRating(10, 2)
console.log(`Ваш рейтинг ${finalRating} очков`)