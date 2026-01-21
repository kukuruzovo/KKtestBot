import { tests } from "../data/tests.coupling";

import { TestUser } from "./testUser.class";
import { getResult } from "./showResult";

import { iContext } from "../../bot/context";
import { Keyboard } from "../../bot/message/message.interface";
import { IServesReport } from "../../interfaces/report.interface";

import { logger } from "../../logger";
import { iUserTestAttemptData } from "../testData.interface";
import fs from "fs";

import { TestNotFound } from "../data/messages";
import { iTest } from "../data/test.interface";
import { CallbackData } from "../../callbacks/data";

export class Test {
  private constructor() {}

  static async getAllTestsInlineKeyboard(): Promise<Keyboard[]> {
    logger.debug({ msg: "Get all tests inline keyboard" });

    const testsButtons: Keyboard[] = [];
    // сортировка тестов по приоритету
    Object.values(tests)
      .sort((a, b) => b.priority - a.priority)
      .forEach((test) => {
        testsButtons.push({
          text: test.name,
          callback_data: CallbackData.setData({
            commandKey: "startTest",
            testId: test.id,
          }),
        });
      });
    return testsButtons;
  }

  static async startTest(
    testId: string,
    ctx: iContext,
  ): Promise<IServesReport> {
    logger.debug({ msg: "Start test", testId, ctx });

    let testData: iTest | undefined;
    Object.values(tests).forEach((test) => {
      if (test.id === testId) {
        testData = test;
      }
    });
    if (!testData) {
      ctx.msg.sendLM(TestNotFound);
      logger.info({ msg: "Test not found", testId });
      return {
        success: true,
      };
    }

    await ctx.msg.sendLM(testData.startMessage);
    const testUser = await TestUser.build(testId, ctx.user._id);
    const attemptIndex = await testUser.start();

    await this.openQuestion(ctx, testId, 0, attemptIndex);
    logger.info({ msg: "Test started", testId, userId: ctx.user._id });
    return {
      success: true,
    };
  }

  static async answer(ctx: iContext) {
    logger.debug({ msg: "Answer", ctx });

    const testId =
      ctx.callbackData?.testId !== undefined
        ? ctx.callbackData.testId
        : undefined;
    const answerIndex =
      ctx.callbackData?.answerIndex !== undefined
        ? ctx.callbackData.answerIndex
        : undefined;
    const attemptIndex =
      ctx.callbackData?.attemptIndex !== undefined
        ? ctx.callbackData.attemptIndex
        : undefined;
    const questionIndex =
      ctx.callbackData?.questionIndex !== undefined
        ? ctx.callbackData.questionIndex
        : undefined;

    if (
      testId === undefined ||
      answerIndex === undefined ||
      attemptIndex === undefined ||
      questionIndex === undefined
    ) {
      return;
    }

    const testUser = await TestUser.build(testId, ctx.user._id);
    await testUser.addAnswer(attemptIndex, questionIndex, answerIndex);

    const testData = this.getTestData(testId);
    if (!testData) {
      return;
    }

    if (questionIndex === testData.questions.length - 1) {
      await this.finishTest(ctx, testId, attemptIndex);
      return;
    }

    await this.openQuestion(ctx, testId, questionIndex + 1, attemptIndex);
  }

  private static async openQuestion(
    ctx: iContext,
    testId: string,
    questionIndex: number,
    attemptIndex: number,
  ) {
    logger.debug({ msg: "Open question", testId, questionIndex, attemptIndex });

    const testData = this.getTestData(testId);
    if (!testData) {
      return [];
    }
    const question = testData.questions[questionIndex];
    const answersButtons = await this.getAnswersButtonInlineKeyboard(
      testId,
      questionIndex,
      attemptIndex,
    );
    const questionMessage = question.message;

    ctx.msg.sendLM({
      text: questionMessage.text,
      files: questionMessage.files,
      inlineKeyboard: answersButtons,
    });
  }

  private static async finishTest(
    ctx: iContext,
    testId: string,
    attemptIndex: number,
  ) {
    logger.debug({ msg: "Finish test", testId, attemptIndex });

    const testUser = await TestUser.build(testId, ctx.user._id);
    const testUserAnswers = await testUser.getAnswers(attemptIndex);
    const testData = this.getTestData(testId);
    if (!testData) {
      return;
    }
    const get_result = getResult(testData, testUserAnswers);
    if (!get_result.success) {
      return;
    }
    const result = get_result.result;
    if (!result) {
      return;
    }
    if (get_result.id === undefined) {
      return;
    }
    await testUser.setResult(attemptIndex, get_result.id);

    await ctx.msg.sendLM(result.message);
    await ctx.msg.sendLM(testData.endMessage);
  }

  /// утилиты

  private static getTestData(testId: string) {
    logger.debug({ msg: "Get test data", testId });

    let testData: iTest | undefined;
    Object.values(tests).forEach((test) => {
      if (test.id === testId) {
        testData = test;
      }
    });
    return testData;
  }
  private static async getAnswersButtonInlineKeyboard(
    testId: string,
    questionIndex: number,
    attemptIndex: number,
  ) {
    logger.debug({
      msg: "Get answers button inline keyboard",
      testId,
      questionIndex,
      attemptIndex,
    });

    const testData = this.getTestData(testId);
    if (!testData) {
      return [];
    }
    const answersButtons: Keyboard[] = [];
    testData.questions[questionIndex].answers.forEach((answer) => {
      const answerIndex =
        testData.questions[questionIndex].answers.indexOf(answer);
      answersButtons.push({
        text: answer.answer,
        callback_data: CallbackData.setData({
          commandKey: "answer",
          testId: testId,
          attemptIndex: attemptIndex,
          questionIndex: questionIndex,
          answerIndex: answerIndex,
        }),
      });
    });
    return answersButtons;
  }

  // проверка всех возможных исходов теста без обращения к бд
  // проверка всех возможных исходов теста без обращения к бд
  static async startTestingTest(testId: string, passage: number) {
    const testData = this.getTestData(testId);

    if (!testData) {
      logger.error({ msg: "Test not found for testing", testId });
      return;
    }

    const totalQuestions = testData.questions.length;
    const totalAnswersCombinations = testData.questions.reduce(
      (acc, q) => acc * q.answers.length,
      1,
    );

    console.log(`🧪 Тестирование теста ${testId}`);
    console.log(`📊 Вопросов: ${totalQuestions}`);
    console.log(
      `🎯 Всего комбинаций: ${totalAnswersCombinations.toLocaleString()}`,
    );
    console.log(`🔄 Прогонов на комбинацию: ${passage}`);
    console.log(
      `📈 Общее количество тестов: ${totalAnswersCombinations * passage}\n`,
    );

    const resultsStats: Record<string, { count: number; totalRuns: number }> =
      {};
    const outputLines: string[] = [];

    // Генерируем все возможные комбинации ответов
    function* generateCombinations(): Generator<number[]> {
      const indices: number[] = new Array(totalQuestions).fill(0);

      while (true) {
        yield [...indices];
        if (!testData) throw new Error("Test not found for testing");
        // Переход к следующей комбинации
        let i = totalQuestions - 1;
        while (i >= 0) {
          if (indices[i] < testData.questions[i].answers.length - 1) {
            indices[i]++;
            break;
          } else {
            indices[i] = 0;
            i--;
          }
        }
        if (i < 0) break;
      }
    }

    let processedCombinations = 0;
    const startTime = Date.now();

    // Для каждой комбинации проводим N прогонов
    for (const answersCombination of generateCombinations()) {
      processedCombinations++;

      // Создаем данные попытки
      const attemptData: iUserTestAttemptData = {
        date: new Date(),
        answers: answersCombination.map((answerIndex, questionIndex) => ({
          question: questionIndex,
          answer: answerIndex,
        })),
        result: "0",
      };

      // Проводим N прогонов для этой комбинации
      const combinationResults: string[] = [];
      for (let run = 0; run < passage; run++) {
        const resultReport = getResult(testData, attemptData);
        if (resultReport.success && resultReport.id) {
          combinationResults.push(resultReport.id);
          resultsStats[resultReport.id] = {
            count: (resultsStats[resultReport.id]?.count || 0) + 1,
            totalRuns: (resultsStats[resultReport.id]?.totalRuns || 0) + 1,
          };
        }
      }

      // Записываем строку для этой комбинации
      const combinationStr = answersCombination.join(",");
      const uniqueResults = [...new Set(combinationResults)];
      outputLines.push(
        `${combinationStr} -> ${uniqueResults.join(",") || "NO_RESULT"}`,
      );

      // Прогресс
      if (
        processedCombinations % 100 === 0 ||
        processedCombinations === totalAnswersCombinations
      ) {
        const elapsed = (Date.now() - startTime) / 1000;
        const rate = processedCombinations / elapsed;
        console.log(
          `⏳ Обработано: ${processedCombinations}/${totalAnswersCombinations} (${Math.round((processedCombinations / totalAnswersCombinations) * 100)}%) | ${rate.toFixed(1)} комб/сек`,
        );
      }
    }

    // Финальная статистика
    const totalTime = (Date.now() - startTime) / 1000;
    console.log(`\n✅ Тестирование завершено за ${totalTime.toFixed(1)} сек`);

    // Сортируем по частоте
    const sortedStats = Object.entries(resultsStats)
      .map(([resultId, stats]) => ({
        resultId,
        ...stats,
        percentage: (
          (stats.count / (totalAnswersCombinations * passage)) *
          100
        ).toFixed(2),
      }))
      .sort((a, b) => b.count - a.count);

    console.log(`\n📊 СТАТИСТИКА РЕЗУЛЬТАТОВ:`);
    sortedStats.forEach(({ resultId, count, totalRuns, percentage }) => {
      console.log(`  ${resultId}: ${count}/${totalRuns} (${percentage}%)`);
    });

    // Сохраняем в файл
    const filename = `test_${testId}_results_${new Date().toISOString().slice(0, 10)}.txt`;
    await fs.promises.writeFile(
      filename,
      [
        `Тест: ${testId}`,
        `Вопросов: ${totalQuestions}`,
        `Комбинаций: ${totalAnswersCombinations}`,
        `Прогонов: ${passage}`,
        `Всего тестов: ${totalAnswersCombinations * passage}`,
        `Время: ${totalTime.toFixed(1)} сек`,
        "",
        ...outputLines.slice(0, 10000), // Ограничиваем размер файла
        "",
        "СТАТИСТИКА:",
        ...sortedStats.map(
          ({ resultId, count, totalRuns, percentage }) =>
            `  ${resultId}: ${count}/${totalRuns} (${percentage}%)`,
        ),
      ].join("\n"),
    );

    console.log(`\n💾 Результаты сохранены в: ${filename}`);

    // Возвращаем статистику
    const testingData = {
      testId,
      totalCombinations: totalAnswersCombinations,
      totalRuns: totalAnswersCombinations * passage,
      resultsStats: sortedStats,
      filename,
    };

    console.log(testingData);
    return testingData;
  }
}
