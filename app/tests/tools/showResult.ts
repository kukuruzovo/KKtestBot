import { iTest } from "../data/test.interface";
import { iUserTestAttemptData } from "../testData.interface";
import { iAnswer } from "../data/test.interface";
import { iTag } from "../data/test.interface";
import { iResult } from "../data/test.interface";
import { logger } from "../../logger"

export interface iShowResultReport {
    success: boolean
    id?: string
    result?: iResult
}

export const getResult = (testData: iTest, UserTestAttemptData: iUserTestAttemptData) : iShowResultReport => {
    
    logger.debug({ msg: "Get result", UserTestAttemptData })
    
    // получаем список всех выбранных ответов
    let UserAnswers: iAnswer[] = []
    UserTestAttemptData.answers.forEach(answer => {
        UserAnswers.push(testData.questions[answer.question].answers[answer.answer])
    })


    ////////////////////////////////////////////////////////// теги

    // определить набор тегов
    // положительные теги
    let UserTags : iTag[] = []
    UserAnswers.forEach(answer => {
        if (answer.addTags) {
            UserTags.push(...answer.addTags)
        }
    })
    logger.debug({ msg: "User tags", UserTags })
    
    // отрицательные теги
    let UserNegativeTags : iTag[] = []
    UserAnswers.forEach(answer => {
        if (answer.removeTags) {
            UserNegativeTags.push(...answer.removeTags)
        }
    })
    logger.debug({ msg: "User negative tags", UserNegativeTags })

    // получить все результаты теста
    const results = testData.results
    let availableResults: Array<iResult> = []

    // отфильтровываем только те результаты, которые содержат все выбранные теги
    if (UserTags.length) {
    const scoredResults = results.map(result => {
        if (!result.tags || result.tags.length === 0) {
            return { result, score: 0, log: '-[x] Нет тегов\n' };
        }
        
        const resultTagNames = result.tags.map(t => t.name);
        const userTagNames = UserTags.map(t => t.name);
        let matchCount = 0;
        let log = `-[>] Результат ${result.id}\n`;
        
        for (let tag of userTagNames) {
            if (resultTagNames.includes(tag)) {
                matchCount++;
                log += `--[o] Тег ${tag} ✓ (${matchCount}/${userTagNames.length})\n`;
            } else {
                log += `--[x] Тег ${tag} отсутствует\n`;
            }
        }
        
        return { result, score: matchCount / userTagNames.length, log };
    });

    // Точные совпадения (score === 1)
    availableResults = scoredResults
        .filter(({ score }) => score === 1)
        .map(({ result }) => result);

    // Fallback: топ-N по совпадениям (например, 70%+ совпадений)
    if (!availableResults.length) {
        availableResults = scoredResults
            .filter(({ score }) => score >= 0.7) // Настраиваемый порог
            .sort((a, b) => b.score - a.score)
            .slice(0, 5) // Максимум 5 лучших
            .map(({ result }) => result);
            
        logger.debug({ msg: "Fallback: выбраны результаты с частичным совпадением тегов" });
    }

    // Лог только для первых 10 результатов (ограничение размера)
    const debugLog = scoredResults.slice(0, 10).map(({ log }) => log).join('');
    logger.debug({ msg: debugLog });
    
    } else {
        availableResults = results;
        logger.debug({ msg: "Available results (no tags filter)" });
    }

    // Убрать результаты с отрицательными тегами
    if (UserNegativeTags.length) {
        availableResults = availableResults.filter(result =>
        // Остались только те, у которых НЕТ ни одного отрицательного тега
        !result.tags?.some(tag =>
            UserNegativeTags.some(negTag => negTag.name === tag.name)
        )
    );
    const availableResultsId =  availableResults.map(r => r.id)

    
    logger.debug({ msg: "Available results after negative tags", availableResultsId });
}

    ////////////////////////////////////////////////////////// баллы

    // Считаем очки пользователя: агрегируем по name
    const userPointsSum: { [key: string]: number } = {};
    UserAnswers.forEach(answer => {
        if (answer.points) answer.points.forEach(pt =>
            userPointsSum[pt.name] = (userPointsSum[pt.name] ?? 0) + pt.quantity
        );
    });
    logger.debug({ msg: "User points sum", userPointsSum })

    // Определяем тип баллов с максимальной суммой
    let maxType: string | null = null;
    let maxQty = -Infinity;
    for (const type in userPointsSum) {
        if (userPointsSum[type] > maxQty) {
            maxType = type;
            maxQty = userPointsSum[type];
        }
    }
    logger.debug({ msg: "Max type", maxType })

    // выбрать ответы с наибольшим баллом
    let bestResults = availableResults;
    if (maxType && bestResults.length && bestResults.some(r => r.points?.length)) {
        const filtered = bestResults.filter(res =>
            res.points?.some(pt =>
                pt.name === maxType && pt.quantity <= userPointsSum[maxType!]
            )
        );
        if (filtered.length) {
            bestResults = filtered;
        }
    }
    const bestResultsId =  bestResults.map(r => r.id)
    logger.debug({ msg: "Best results", bestResultsId })

    // ищем лучший результат и индекс
    let resultId = '0';
    let finalResult: iResult | undefined;

    if (bestResults.length) {
        const maxQtyForResults = bestResults.reduce((max, res) => {
            const qty = res.points?.find(pt => pt.name === maxType)?.quantity ?? -Infinity;
            return qty > max ? qty : max;
        }, -Infinity);

        const topResults = bestResults.filter(res => {
            const qty = res.points?.find(pt => pt.name === maxType)?.quantity ?? -Infinity;
            return qty === maxQtyForResults && qty <= maxQty;
        });

        const pool = topResults.length ? topResults : bestResults;
        const randomIndex = Math.floor(Math.random() * pool.length);
        finalResult = pool[randomIndex];
        resultId = finalResult.id;

    } else if (availableResults.length) {
        const randomIndex = Math.floor(Math.random() * availableResults.length);
        finalResult = availableResults[randomIndex];
        resultId = finalResult.id;

    } else {
        const randomIndex = Math.floor(Math.random() * testData.results.length);
        finalResult = testData.results[randomIndex];
        resultId = finalResult.id;
    }
    logger.debug({ msg: "Final result", finalResult })

    logger.info({ msg: "Test finished_" + finalResult.id })

    return {
        success: !!finalResult,
        id: resultId,
        result: finalResult
    };
}
