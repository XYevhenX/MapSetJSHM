const messages = [
  { id: 1, name: "Ivo", message: "hello", date: new Date() },
  { id: 2, name: "Ivo", message: "how are you", date: new Date() },
  { id: 3, name: "Wally", message: "hi)", date: new Date() },
  { id: 4, name: "Wally", message: "fine)", date: new Date() },
];
const names = [...new Set(messages.map((elem) => elem.name))];

const userMessages = new Map(
  names.map((name) => [
    name,
    messages
      .filter((elem) => {
        return elem.name === name;
      })
      .map((elem) => ({ message: elem.message, date: elem.date })),
  ]),
);
