import { iTest } from "../test.interface";

const textResult = (name: string, link: string) => {
  return `<b>Ваш чай сегодня —</b> <a href="${link}">${name}</a>!
Идеальный выбор под ваше настроение и вкус!`;
};

export const chai: iTest = {
  id: "Chai",
  priority: 3,
  public: true,
  name: "Выбираем травяной чай",
  startMessage: {
    text: "<b>Тест от КуулКлевер, который покажет, какой травяной чай заварить сегодня.</b> Пройдите и узнайте вашу чайную судьбу!",
    files: ["./app/tests/data/TravChai/img/main.jpg"],
  },

  questions: [
    // #region Какое настроение сегодня?
    {
      message: {
        text: `<b>Какое у вас сейчас настроение?</b>\n
1) Спокойное, хочется умиротворения.
2) Усталое, нужно взбодриться.
3) Тревожное, хочется снять напряжение.
4) Радостное, хочется подчеркнуть ощущение лёгкости.`,
      },
      answers: [
        {
          answer: "1",
          points: [
            {
              quantity: 3,
              name: "Травяной",
            },
          ],
          addTags: [
            {
              name: "chamomile",
            },
            {
              name: "meadow",
            },
          ],
        },
        {
          answer: "2",
          points: [
            {
              quantity: 3,
              name: "Фруктовый",
            },
          ],
          addTags: [
            {
              name: "hibiscus",
            },
            {
              name: "rosehip",
            },
          ],
        },
        {
          answer: "3",
          points: [
            {
              quantity: 3,
              name: "Ягодный",
            },
          ],
          addTags: [
            {
              name: "strawberry",
            },
            {
              name: "cherry",
            },
          ],
        },
        {
          answer: "4",
          points: [
            {
              quantity: 3,
              name: "Пряный",
            },
          ],
          addTags: [
            {
              name: "cinnamon",
            },
          ],
        },
      ],
    },

    // #region Какой вкус хочется сильнее всего?

    {
      message: {
        text: `<b>А какие планы на вечер?</b>\n
1) Отдохнуть за просмотром любимого сериала.
2) Работать до поздней ночи.
3) Поужинать в любимом ресторане.
4) Гулять по заснеженному городу.`,
      },
      answers: [
        {
          answer: "1",
          points: [
            {
              quantity: 2,
              name: "Фруктовый",
            },
          ],
          addTags: [
            {
              name: "hibiscus",
            },
            {
              name: "rosehip",
            },
          ],
        },
        {
          answer: "2",
          points: [
            {
              quantity: 2,
              name: "Ягодный",
            },
          ],
          addTags: [
            {
              name: "raspberry",
            },
            {
              name: "lingonberry",
            },
            {
              name: "cloudberry",
            },
          ],
        },
        {
          answer: "3",
          points: [
            {
              quantity: 2,
              name: "Травяной",
            },
          ],
          addTags: [
            {
              name: "ivan-tea",
            },
          ],
        },
        {
          answer: "4",
          points: [
            {
              quantity: 2,
              name: "Пряный",
            },
          ],
          addTags: [
            {
              name: "cinnamon",
            },
            {
              name: "buckwheat",
            },
          ],
        },
      ],
    },

    // #region хотелось бы чего-то

    {
      message: {
        text: `<b>Какой вкус вам нравится больше остальных?</b>\n
1) Мягкий, слегка сладковатый.
2) Свежий, с лёгкой терпкостью.
3) Травянистый, с нотками горечи.
4) Яркий, с цитрусовыми или ягодными оттенками.`,
      },
      answers: [
        {
          answer: "1",
          points: [
            {
              quantity: 2,
              name: "Фруктовый",
            },
          ],
          addTags: [
            {
              name: "apple",
            },
          ],
        },
        {
          answer: "2",
          points: [
            {
              quantity: 2,
              name: "Ягодный",
            },
          ],
          addTags: [
            {
              name: "berry",
            },
            {
              name: "strawberry",
            },
            {
              name: "cherry",
            },
          ],
        },
        {
          answer: "3",
          points: [
            {
              quantity: 2,
              name: "Травяной",
            },
          ],
          addTags: [
            {
              name: "herbal",
            },
            {
              name: "meadow",
            },
            {
              name: "chamomile",
            },
          ],
        },
        {
          answer: "4",
          points: [
            {
              quantity: 2,
              name: "Пряный",
            },
          ],
          removeTags: [
            {
              name: "hibiscus",
            },
          ],
        },
      ],
    },

    // #region Главная цель чая сегодня?

    {
      message: {
        text: `<b>Сколько времени вы готовы потратить на заваривание чая?</b>\n
1) Как можно быстрее.
2) 5–10 минут, чтобы насладиться процессом.
3) Готов настоять подольше для максимального эффекта.
4) Неважно, главное — результат.`,
      },
      answers: [
        {
          answer: "1",
          points: [
            {
              quantity: 2,
              name: "Фруктовый",
            },
          ],
          addTags: [
            {
              name: "rosehip",
            },
          ],
        },
        {
          answer: "2",
          points: [
            {
              quantity: 2,
              name: "Травяной",
            },
          ],
          addTags: [
            {
              name: "chamomile",
            },
          ],
        },
        {
          answer: "3",
          points: [
            {
              quantity: 2,
              name: "Ягодный",
            },
          ],
          addTags: [
            {
              name: "fruit",
            },
            {
              name: "berry",
            },
          ],
        },
        {
          answer: "4",
          points: [
            {
              quantity: 2,
              name: "Пряный",
            },
          ],
          addTags: [
            {
              name: "apple",
            },
          ],
        },
      ],
    },
  ],

  results: [
    {
      id: "1",
      message: {
        text: textResult(
          "Шиповник-каркаде-яблоко-малина",
          "https://www.coolclever.ru/catalog/product/napitok-chaynyy-lugovye-travy-paketirovannyy-20-sht-90026720",
        ),
        //files: [
        //  "https://s3.coolclever.tech/img/0000000090026720/1000/20174.webp",
        //],
      },
      points: [
        {
          name: "Фруктовый",
          quantity: 1,
        },
      ],
      tags: [
        {
          name: "rosehip",
        },
        {
          name: "hibiscus",
        },
        {
          name: "apple",
        },
        {
          name: "raspberry",
        },
      ],
    },
    {
      id: "2",
      message: {
        text: textResult(
          "Шиповник-каркаде-яблоко-малина",
          "https://www.coolclever.ru/catalog/product/napitok-chaynyy-shipovnik-karkade-yabloko-malina-v-piramidkakh-15sht-90027028",
        ),
        //files: [
        //  "https://s3.coolclever.tech/img/0000000090027028/1000/20500.webp",
        //],
      },
      points: [
        {
          name: "Фруктовый",
          quantity: 1,
        },
      ],
      tags: [
        {
          name: "rosehip",
        },
        {
          name: "hibiscus",
        },
        {
          name: "apple",
        },
        {
          name: "raspberry",
        },
      ],
    },
    {
      id: "3",
      message: {
        text: textResult(
          "Вишневый пунш",
          "https://www.coolclever.ru/catalog/product/napitok-chaynyy-vishnevyy-punsh-myasnov-bufet-15-piramidok-375g-90040990",
        ),
        //files: [
        //  "https://s3.coolclever.tech/img/0000000090040990/1000/31406.webp",
        //],
      },
      points: [
        {
          name: "Ягодный",
          quantity: 1,
        },
      ],
      tags: [
        {
          name: "cherry",
        },
        {
          name: "berry",
        },
      ],
    },
    {
      id: "4",
      message: {
        text: textResult(
          "Гречишный чай яблоко-корица",
          "https://www.coolclever.ru/catalog/product/napitok-chaynyy-grechishnyy-chay-yabloko-koritsa-v-piramidkakh-15sht-90027027",
        ),
        //files: [
        //  "https://s3.coolclever.tech/img/0000000090027027/1000/20497.webp",
        //],
      },
      points: [
        {
          name: "Пряный",
          quantity: 1,
        },
      ],
      tags: [
        {
          name: "buckwheat",
        },
        {
          name: "apple",
        },
        {
          name: "cinnamon",
        },
      ],
    },
    {
      id: "5",
      message: {
        text: textResult(
          "Ройбуш клубника",
          "https://www.coolclever.ru/catalog/product/napitok-chaynyy-roybush-klubnika-v-piramidkakh-15sht-90027026",
        ),
        //files: [
        //  "https://s3.coolclever.tech/img/0000000090027026/1000/20503.webp",
        //],
      },
      points: [
        {
          name: "Ягодный",
          quantity: 1,
        },
      ],
      tags: [
        {
          name: "rooibos",
        },
        {
          name: "strawberry",
        },
        {
          name: "berry",
        },
      ],
    },
    {
      id: "6",
      message: {
        text: textResult(
          "Иван-чай карельский с морошкой",
          "https://www.coolclever.ru/catalog/product/napitok-chaynyy-ivan-chay-karelskiy-s-moroshkoy-90007715",
        ),
        //files: [
        //  "https://s3.coolclever.tech/img/0000000033010029/1000/36316.webp",
        //],
      },

      points: [
        {
          name: "Травяной",
          quantity: 1,
        },
      ],
      tags: [
        {
          name: "ivan-tea",
        },
        {
          name: "cloudberry",
        },
        {
          name: "herbal",
        },
      ],
    },
    {
      id: "7",
      message: {
        text: textResult(
          "Шиповник",
          "https://www.coolclever.ru/catalog/product/napitok-chaynyy-shipovnik-paketirovannyy-20-sht-90025578",
        ),
        //files: [
        //  "https://s3.coolclever.tech/img/0000000090025578/1000/16778.webp",
        //],
      },
      points: [
        {
          name: "Фруктовый",
          quantity: 1,
        },
      ],
      tags: [
        {
          name: "rosehip",
        },
      ],
    },
    {
      id: "8",
      message: {
        text: textResult(
          "Ромашка",
          "https://www.coolclever.ru/catalog/product/napitok-chaynyy-romashka-paketirovannyy-20-sht-90025580",
        ),
        //files: [
        //  "https://s3.coolclever.tech/img/0000000090025580/1000/16234.webp",
        //],
      },
      points: [
        {
          name: "Травяной",
          quantity: 1,
        },
      ],
      tags: [
        {
          name: "chamomile",
        },
        {
          name: "herbal",
        },
      ],
    },
    {
      id: "9",
      message: {
        text: textResult(
          "Луговые травы",
          "https://www.coolclever.ru/catalog/product/napitok-chaynyy-lugovye-travy-paketirovannyy-20-sht-90025576",
        ),
        //files: [
        //  "https://s3.coolclever.tech/img/0000000090025576/1000/16231.webp",
        //],
      },
      points: [
        {
          name: "Травяной",
          quantity: 1,
        },
      ],
      tags: [
        {
          name: "meadow",
        },
        {
          name: "herbal",
        },
      ],
    },
    {
      id: "10",
      message: {
        text: textResult(
          "Иван-чай карельский с брусникой",
          "https://www.coolclever.ru/catalog/product/napitok-chaynyyivan-chay-karelskiy-s-brusnikoy-90007714",
        ),
        //files: [
        //  "https://s3.coolclever.tech/img/0000000033010030/1000/36313.webp",
        //],
      },
      points: [
        {
          name: "Травяной",
          quantity: 1,
        },
      ],
      tags: [
        {
          name: "ivan-tea",
        },
        {
          name: "herbal",
        },
        {
          name: "lingonberry",
        },
      ],
    },
  ],

  endMessage: {
    text: `<b>Пора заваривать!</b>
В КуулКлевер сейчас скидка на весь ассортимент чая. Мы привозим его со всего света: от Китая до Карелии!
Добавляйте свой чай в корзину и открыватйте новые вкусы — в этом разделе <a href="https://www.coolclever.ru/catalog/myasnov/kofe-chay-tsikoriy/chay">каталога</a>
А если хотите пройти тест ещё раз, нажимайте /start.`,
  },
};
