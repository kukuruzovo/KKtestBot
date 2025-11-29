import { iTest } from "../test.interface";
import { getRecipes } from "./recipes";

export const wtc : iTest = {
    id: "wtc",
    priority: 2,
    public: true,
    name: "Что приготовить?",
    startMessage: {
        text: "Наш тест подскажет, что приготовить сегодня! ",
        files: [
            './app/tests/data/what_to_cook/main.jpg'
        ]
    },
    questions: [
        {
            message: {
                text: 
`<b>Готовим блюдо на...</b>
1) Завтрак
2) Обед
3) Ужин
4) Десерт`
            },
            answers: [
                {
                    answer: "1",
                    addTags: [ { name: "meal_breakfast" } ]
                },
                {
                    answer: "2",
                    addTags: [ { name: "meal_lunch" } ]
                },
                {
                    answer: "3",
                    addTags: [ { name: "meal_dinner" } ]
                },
                {
                    answer: "4",
                    addTags: [ { name: "meal_dessert" } ]
                }
            ]
        },
        {
            message: {
                text: 
`<b>Выберите тип блюда:</b>
1) Сытное
2) Лёгкое
3) Постное
4) Высокобелковое
5) Выпечка`
            },
            answers: [
                {
                    answer: "1",
                    addTags: [ { name: "type_satiety" } ]
                },
                {
                    answer: "2",
                    addTags: [ { name: "type_light" } ]
                },
                {
                    answer: "3",
                    addTags: [ { name: "type_vegan" } ]
                },
                {
                    answer: "4",
                    addTags: [ { name: "type_protein" } ]
                },
                {
                    answer: "5",
                    addTags: [ { name: "type_bake" } ]
                }
            ]
        },
        {
            message: {
                text: 
`<b>Сколько времени вы готовы потратить на готовку?</b>
1) Хочу быстро и вкусно
2) Готов создавать шедевры столько, сколько нужно`
            },
            answers: [
                {
                    answer: "1",
                    addTags: [ { name: "time_quick" } ]
                },
                {
                    answer: "2",
                    addTags: [ { name: "time_medium" } ]
                },
            ]
        },
        {
            message: {
                text: 
`<b>Хотелось бы чего-то...</b>
1) Домашнего
2) Экзотического
3) Для маленьких гурманов`
            },
            answers: [
                {
                    answer: "1",
                    addTags: [ { name: "style_home" } ]
                },
                {
                    answer: "2",
                    addTags: [ { name: "style_exotic" } ]
                },
                {
                    answer: "3",
                    addTags: [ { name: "style_kids" } ]
                },
            ]
        },

    ],
    results: getRecipes(),
    endMessage: {
        text: 
`<b>Ещё больше рецептов</b> ждут вас в нашей <a href="https://www.coolclever.ru/recipes">КУУЛинарной книге</a> — сборника, где мы с первой страницы отвечаем на вечный вопрос: «Что сегодня приготовить?». 
По тегам вы сможете найти блюда на завтрак, обед, ужин и даже для особого случая. Здесь нет случайных рецептов и рекомендаций: мы попробовали, проверили и оценили всё сами. Собрали как уютные «домашние» блюда, так и смелые гастрономические тренды.

<b>Все продукты для этих рецептов вы легко найдете в КуулКлевер</b> — их можно заказать прямо со страницы рецепта в нужном количестве.
Чтобы пройти тест ещё раз, воспользуйтесь командой /start
`
    }
}
