export interface Destination {
  id: string;
  name: string;
  center: [number, number];
  zoom: number;
  ebook: string;
}

export const destinations: Destination[] = [
  {
    id: "switzerland",
    name: "Switzerland",
    center: [8.2275, 46.8182],
    zoom: 6,
    ebook: "/ebooks/switzerland.pdf",
  },
  {
    id: "france",
    name: "France",
    center: [2.2137, 46.2276],
    zoom: 5.2,
    ebook: "/ebooks/france.pdf",
  },
  {
    id: "portugal",
    name: "Portugal",
    center: [-8.2245, 39.3999],
    zoom: 6,
    ebook: "/ebooks/portugal.pdf",
  },
  {
    id: "spain",
    name: "Spain",
    center: [-3.7492, 40.4637],
    zoom: 5.5,
    ebook: "/ebooks/spain.pdf",
  },
  {
    id: "italy",
    name: "Italy",
    center: [12.5674, 41.8719],
    zoom: 5.5,
    ebook: "/ebooks/italy.pdf",
  },
//   {
//     id: "germany",
//     name: "Germany",
//     center: [10.4515, 51.1657],
//     zoom: 5.5,
//     ebook: "/ebooks/germany.pdf",
//   },
  {
    id: "greece",
    name: "Greece",
    center: [21.8243, 39.0742],
    zoom: 5.3,
    ebook: "/ebooks/greece.pdf",
  },
  {
    id: "indonesia",
    name: "Indonesia",
    center: [117, -2.5],
    zoom: 3.2,
    ebook: "/ebooks/indonesia.pdf",
  },
  {
    id: "thailand",
    name: "Thailand",
    center: [100.9925, 15.87],
    zoom: 5.2,
    ebook: "/ebooks/thailand.pdf",
  },
];