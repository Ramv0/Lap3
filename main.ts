import { IntegerList } from "./IntegerList";
import { InheritanceSortedIntList } from "./InheritanceSortedIntList";

function printList(list: IntegerList): void {
  let line = "";
  for (let i = 0; i < list.size(); i++) {
    line += list.get(i) + ", ";
  }
  console.log(line);
}

function main(): void {
  const list1 = new InheritanceSortedIntList();
  const list2 = new InheritanceSortedIntList();

  list1.add(1);
  list1.add(3);
  list1.add(2);
  list1.add(4);
  list1.add(2);

  printList(list1);
  console.log(list1.getTotalAdded());

  list2.add(3);
  list2.add(0);

  list2.addAll(list1);

  printList(list2);
  console.log(list2.getTotalAdded());
}

main();
