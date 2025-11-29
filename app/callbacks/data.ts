export type CallbackDataString = string;

export class CallbackData {

    // Генерация строки: Ti/12|Ai/85
    static setData(data: iCallbackData): CallbackDataString {
        return Object.keys(data)
            .filter(key => data[key as keyof typeof data] !== undefined)     // отсекаем undefined
            .map(key => {
                const keyShort = Keys[key as keyof typeof Keys].short;
                const value = data[key as keyof typeof data];
                return `${keyShort}/${value}`;
            })
            .join('|');
    }

    // Парсинг строки обратно в iCallbackData
    static getData(dataString: string): iCallbackData {
    const data: iCallbackData = {};
    dataString.split('|').forEach(pair => {
        if (!pair) return;
        const [keyShort, value] = pair.split('/');
        const originalKey = Object.keys(Keys)
            .find(k => Keys[k as keyof typeof Keys].short === keyShort) || keyShort;
        const type = Keys[originalKey as keyof typeof Keys]?.type;
        if (type === 'n') {
            // присваиваем только если в интерфейсе номер
            data[originalKey as keyof iCallbackData] = Number(value) as any
        }
        if (type === 's') {
            // присваиваем только если строка
            data[originalKey as keyof iCallbackData] = value as any
        }
    });
    return data;
}
}

export interface iCallbackData {
    commandKey?: string
    testId?: string;
    attemptIndex?: number;
    questionIndex?: number;
    answerIndex?: number;
    test?: string
}

const Keys = {
    commandKey:  {short: 'C', type: 's'},
    testId:      {short: 'Ti', type: 's'},
    attemptIndex:   {short: 'At', type: 'n'},
    questionIndex:  {short: 'Qu', type: 'n'},
    answerIndex:{short: 'An', type: 'n'},
    test:        {short: 'T', type: 's'},
};