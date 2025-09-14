interface Container<T> {
  items: T[];
  addItem: (item: T) => void;
  getItem: (index: number) => T;
}

function getLastElement<T>(container: Container<T>): T {
  return container.items[container.items.length - 1];
}

const numberContainer: Container<number> = {
  items: [1, 2, 3, 77777],
  addItem(item) {
    this.items.push(item);
  },
  getItem(index) {
    return this.items[index];
  },
};

const stringContainer: Container<string> = {
  items: ["Alice", "Bob", "Den"],
  addItem(item) {
    this.items.push(item);
  },
  getItem(index) {
    return this.items[index];
  },
};

numberContainer.addItem(4);
console.log(getLastElement(numberContainer));

console.log(numberContainer.getItem(3));

stringContainer.addItem("Charlie");
console.log(getLastElement(stringContainer));
console.log(stringContainer.getItem(2));