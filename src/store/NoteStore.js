import { Store } from 'pullstate';

const NoteStore = new Store({

	notes: [
        {
            id: 1,
            category_id: 1,
            note: "Inf congr.",
            fecha: "12/06/2024",
            numPubs: 67,
            numPrec: 10,
            numAux: 7,
            complete: false
        },
        {
            id: 2,
            category_id: 2,
            note: "asistencia",
            fecha: "12/06/2024",
            numPubs: 45,
            numPrec: 5,
            numAux: 3,
            complete: false
        },
        {
            id: 3,
            category_id: 3,
            note: "Promedios mensuales",
            fecha: "12/06/2024",
            numPubs: 34,
            numPrec: 8,
            numAux: 2,
            complete: false
        },
        {
            id: 4,
            category_id: 4,
            note: "Pendientes por informes",
            fecha: "12/06/2024",
            numPubs: 34,
            numPrec: 8,
            numAux: 2,
            complete: false
        },
    ]
});

export const markNote = noteID => {

    const noteIndex = NoteStore.currentState.notes.findIndex(n => n.id === noteID);
    NoteStore.update(s => { s.notes[noteIndex].complete = !s.notes[noteIndex].complete });

    document.getElementById(`noteRow_${ noteID }`).classList.add("animate__pulse");

    setTimeout(() => {

        document.getElementById(`noteRow_${ noteID }`).classList.remove("animate__pulse");
    }, 500);
}

export const addNote = (note) => {

    NoteStore.update(s => { s.notes = [ note, ...s.notes ]});
}

export default NoteStore;