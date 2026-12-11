interface Result {
    periodLength: number,
    trainingDays: number,
    success: boolean,
    rating: number,
    ratingDescription: string,
    target: number,
    average: number
}

const calculateExercises = (hours: number[], target: number): Result => {
    let trainingDays = 0
    let average = 0, success = false, rating = 0, ratingDescription = ''
    hours.map((hour) => {
        if (hour !== 0) {
            average += hour
          trainingDays+=1
            }
    })
    average /= 7

    if (average >= target) {
        success = true
    }



    return {
        periodLength: 7,
        trainingDays: trainingDays,
        success: success,
        rating: rating,
        ratingDescription: ratingDescription,
        target: target,
        average: average
    }
}


console.log(calculateExercises([3, 0, 2, 4.5, 0, 3, 1], 2))
