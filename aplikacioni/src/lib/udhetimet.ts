export type Udhetimi = {
  id: string;
  nisja: string;
  destinacioni: string;
  ora: string;
  vende: number;
  shoferi: string;
  vendtakimi: string;
};

export const udhetimet: readonly Udhetimi[] = [
  {
    id: "1",
    nisja: "Prishtinë",
    destinacioni: "AAB",
    ora: "08:00",
    vende: 2,
    shoferi: "Besa",
    vendtakimi: "Te hyrja e stacionit të autobusëve",
  },
  {
    id: "2",
    nisja: "Klina",
    destinacioni: "AAB",
    ora: "08:15",
    vende: 1,
    shoferi: "Dreni",
    vendtakimi: "Te stacioni kryesor",
  },
  {
    id: "3",
    nisja: "Pejë",
    destinacioni: "AAB",
    ora: "07:30",
    vende: 0,
    shoferi: "Arta",
    vendtakimi: "Te hyrja e stacionit të trenit",
  },
];

export function gjejUdhetimin(id: string) {
  return udhetimet.find((udhetimi) => udhetimi.id === id);
}
