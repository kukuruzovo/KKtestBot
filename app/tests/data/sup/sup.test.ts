import { iTest } from "../test.interface";

export const sup: iTest = {
    id: "sup",
    priority: 1,
    public: true,
    name: "Какой вы суп?",
    startMessage: {
        text: 
`<b>Психологический тест</b>, который поможет вам узнать свою истинную гастрономическую сущность!
Проходите тест и откройте для себя новый взгляд на привычные блюда.
<i>Быть может, внутри вас скрывается настоящий Борщ!</i>`,
        files: ["./app/tests/data/sup/img/main.jpg"]
    },
    questions: [ 
        {
            message: {
                text:
`<b>Какой обед радует вас больше всего?</b>\n
1) Уютный и привычный, как дома.
2) Необычный и яркий — особенно, который я ещё не пробовал(а).
3) Лёгкий и простой, без излишеств.`
            },
            answers: [ 
                {
                    answer: "1",
                    points: [ 
                        {
                            quantity: 1,
                            name: "home"
                        }
                    ]
                },
                {
                    answer: "2",
                    points: [ 
                        {
                            quantity: 1,
                            name: "countries"
                        }
                    ]
                },
                {
                    answer: "3",
                    points: [ 
                        {
                            quantity: 1,
                            name: "bouillon"
                        }
                    ]
                }
            ]
        },
        {
            message: {
                text:
`<b>Как вы относитесь к новым открытиям?</b>\n
1) Выбираю только классику, проверенную временем.
2) Статус: в активном поиске свежих впечатлений.
3) Главное, чтобы было всё просто, быстро и без заморочек.`
            },
            answers: [ 
                {
                    answer: "1",
                    points: [ 
                        {
                            quantity: 1,
                            name: "home"
                        }
                    ]
                },
                {
                    answer: "2",
                    points: [ 
                        {
                            quantity: 1,
                            name: "countries"
                        }
                    ]
                },
                {
                    answer: "3",
                    points: [ 
                        {
                            quantity: 1,
                            name: "bouillon"
                        }
                    ]
                }
            ]
        },
        {
            message: {
                text:
`<b>Что главное для вас в еде?</b>\n
1) Атмосфера и воспоминания о доме.
2) Экзотика и новый опыт.
3) Лёгкость и уют.`
            },
            answers: [ 
                {
                    answer: "1",
                    points: [ 
                        {
                            quantity: 1,
                            name: "home"
                        }
                    ]
                },
                {
                    answer: "2",
                    points: [ 
                        {
                            quantity: 1,
                            name: "countries"
                        }
                    ]
                },
                {
                    answer: "3",
                    points: [ 
                        {
                            quantity: 1,
                            name: "bouillon"
                        }
                    ]
                }
            ]
        },
        {
            message: {
                text:
`<b>Какой суп вы бы точно не выбрали?</b>\n
1) Острый.
2) Лёгкий.
3) Густой.`
            },
            answers: [ 
                {
                    answer: "1",
                    points: [ 
                        {
                            quantity: 1,
                            name: "home"
                        }
                    ]
                },
                {
                    answer: "2",
                    points: [ 
                        {
                            quantity: 1,
                            name: "countries"
                        }
                    ]
                },
                {
                    answer: "3",
                    points: [ 
                        {
                            quantity: 1,
                            name: "bouillon"
                        }
                    ]
                }
            ]
        },
        {
            message: {
                text:
`<b>Что бы вы выбрали для отдыха?</b>\n
1) Чтение классической книги в уютном кресле.
2) Вечер в кругу семьи или близких друзей с душевными разговорами.
3) Посещение арт-выставки, фестиваля еды или поездку в незнакомый город.`
            },
            answers: [ 
                {
                    answer: "1",
                    points: [ 
                        {
                            quantity: 1,
                            name: "bouillon"
                        }
                    ]
                },
                {
                    answer: "2",
                    points: [ 
                        {
                            quantity: 1,
                            name: "home"
                        }
                    ]
                },
                {
                    answer: "3",
                    points: [ 
                        {
                            quantity: 1,
                            name: "countries"
                        }
                    ]
                }
            ]
        },
        {
            message: {
                text:
`<b>Ваши друзья описывают вас как:</b>\n
1) Немного консервативного, но самого надежного друга.
2) «Человек-фейерверк» — непредсказуемого и весёлого.
3) Самого душевного и заботливого человека на свете.`
            },
            answers: [ 
                {
                    answer: "1",
                    points: [ 
                        {
                            quantity: 1,
                            name: "home"
                        }
                    ]
                },
                {
                    answer: "2",
                    points: [ 
                        {
                            quantity: 1,
                            name: "countries"
                        }
                    ]
                },
                {
                    answer: "3",
                    points: [ 
                        {
                            quantity: 1,
                            name: "bouillon"
                        }
                    ]
                }
            ]
        },
        {
            message: {
                text:
`<b>Какой фильм вам ближе?</b>\n
1) Добрый и мудрый классический фильм, который все знают.
2) Авангардное арт-хаусное кино или яркий блокбастер с сумасшедшими спецэффектами.
3) Трогательная романтическая комедия или семейная сага.`
            },
            answers: [ 
                {
                    answer: "1",
                    points: [ 
                        {
                            quantity: 1,
                            name: "home"
                        }
                    ]
                },
                {
                    answer: "2",
                    points: [ 
                        {
                            quantity: 1,
                            name: "countries"
                        }
                    ]
                },
                {
                    answer: "3",
                    points: [ 
                        {
                            quantity: 1,
                            name: "bouillon"
                        }
                    ]
                }
            ]
        },
    ],
    results: [
        {
            id: "h6",
            message: {
                text: 
`<b>Вы — душа компании, ваша забота и тепло чувствуют все вокруг!</b>
\n<b>Ваш выбор</b> — <a href="https://www.coolclever.ru/catalog/product/sup-borshch-s-govyadinoy-90011106">Борщ с говядиной</a>: 
настолько мощный, что может согреть даже самых суровых гостей. Если бы были Олимпийские игры по супам, вы бы взяли золотую миску!`,
                files: ["./app/tests/data/sup/img/Answer1.jpg"]
            },
            points: [ { quantity: 6, name: "home" } ]
        },
        {
            id: "h3",
            message: {
                text: 
`<b>Вы цените комфорт и традиции, но не прочь внести немного разнообразия!</b>
\n<b>Ваш выбор</b> — <a href="https://www.coolclever.ru/catalog/product/sup-kurinyy-s-vermishelyu-90011113">Куриный суп с вермишелью</a>:
на вас всегда можно положиться в трудную минуту — вы, как этот суп, утешаете, согреваете и бодрите!`,
                files: ["./app/tests/data/sup/img/Answer2.jpg"]
            },
            points: [ { quantity: 3, name: "home" } ]
        },
        {
            id: "c6",
            message: {
                text: 
`<b>Вы — прирожденный космополит! Любите яркость, насыщенность и эксперименты.</b>
\n<b>Ваш выбор</b> — <a href="https://www.coolclever.ru/catalog/product/sup-ramen-s-utkoy-90041234">Рамен с уткой</a>: 
вы такой же экспрессивный и модный, в вас сочетается восточная загадочность и творческий подход к жизни. И вас представляют только в высоких кругах!`,
                files: ["./app/tests/data/sup/img/Answer3.jpg"]
            },
            points: [ { quantity: 6, name: "countries" } ]
        },
        {
            id: "c3",
            message: {
                text: 
`<b>В вас сочетаются дух путешествий и жажда открытий и дорогие сердцу традиции!</b>
\n<b>Ваш выбор</b> — <a href="https://www.coolclever.ru/catalog/product/sup-gruzinskiy-s-krasnoy-fasolyu-90040398">Суп грузинский с красной фасолью</a>:
Вы — личность со сложным внутренним миром. Вас нужно «распробовать», но тот, кто это сделает, будет очарован вашей силой и страстью.`,
                files: ["./app/tests/data/sup/img/Answer4.jpg"]
            },
            points: [ { quantity: 3, name: "countries" } ]
        },
        {
            id: "b6",
            message: {
                text: 
`<b>Вы — целеустремлённый минималист. Не любите лишнего, цените спокойствие и знаете себе цену.</b>
\n<b>Ваш выбор</b> — <a href="https://www.coolclever.ru/catalog/product/bulon-kostnyy-govyazhiy-kontsentrirovannyy-90024425">Говяжий бульон</a>: 
вас сложно «разбавить» и вы всегда добиваетесь результата — даже если для этого нужно 24 часа вариться в делах!`,
                files: ["./app/tests/data/sup/img/Answer5.jpg"]
            },
            points: [ { quantity: 6, name: "bouillon" } ]
        },
        {
            id: "b3",
            message: {
                text: 
`<b>Вы умеете сохранять равновесие: простые радости и спокойствие всегда с вами. Иногда хочется чего-то большего, но гармония — главный ингредиент жизни.</b>
\n<b>Ваш выбор</b> — <a href="https://www.coolclever.ru/catalog/product/bulon-kostnyy-kurinyy-dlya-supa-90024556">Куриный бульон</a>:
в вас есть простая, но несомненная глубина, и вы лечите окружающих своей искренностью.`,
                files: ["./app/tests/data/sup/img/Answer6.jpg"]
            },
            points: [ { quantity: 3, name: "bouillon" } ]
        },
        
    ],
    endMessage: {
        text:
`<b>А теперь самое время согреться с КуулКлевер!</b>
Для этого как нельзя лучше подходят те супы и бульоны, которые мы готовим с заботой о вас: чистый состав, свежие ингредиенты и короткий срок годности — всё как дома.
Добавляйте свой суп в корзину и открывайте новые вкусы <a href="https://www.coolclever.ru/catalog/myasnov/sogrevaemsya-s-kuulklever">в этом разделе каталога</a>.
Нажав /start, вы сможете проходить тест ещё раз или попробовать другие тесты`
    }
}