import { Store } from 'pullstate';

const CategoryStore = new Store({

	categories: [
        {
            id: 1,
            name: "Grupo 1",
            capitan: "Hernan Medrano",
            auxiliar: "Juan Perez",
            count: "10",
            color: "#60b660"
        },
        {
            id: 2,
            name: "Grupo 2",
            capitan: "Carlos Rodriguez",
            auxiliar: "Maria Lopez",
            count: "12",
            color: "#1D68DF"
        },
        {
            id: 3,
            name: "Grupo 3",
            capitan: "Luis Martinez",
            auxiliar: "Ana Garcia",
            count: "23",
            color: "#EB06FF"
        },
        {
            id: 4,
            name: "Grupo 4",
            capitan: "Pedro Sanchez",
            auxiliar: "Sofia Ramirez",
            count: "15",
            color: "#FF6B00"
        },
        {
            id: 5,
            name: "Grupo 5",
            capitan: "Jorge Torres",
            auxiliar: "Lucia Fernandez",
            count: "23",
            color: "#EB06FF"
        }
    ]
});

export default CategoryStore;