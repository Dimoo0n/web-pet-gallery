import Header from './components/Header.jsx';
import Main from './components/Main.jsx';
import Footer from './components/Footer.jsx';
import './App.css';
import catPhoto from "./assets/cat.svg";
import dogPhoto from "./assets/dog.svg";
import parrotPhoto from "./assets/parrot.svg";
import rabbitPhoto from "./assets/rabbit.svg";
import turtlePhoto from "./assets/turtle.svg";
import hamsterPhoto from "./assets/hamster.svg";
import {useState, useEffect} from "react";

export default function App() {
    const [pets, setPets] = useState(() => {
        const stored = localStorage.getItem('app-data');
        return stored ? JSON.parse(stored) :
        [
            {
                id: 1,
                name: 'Мурчик',
                species: 'Кіт',
                age: 3,
                photo: catPhoto,
                liked: false,
            },
            {
                id: 2,
                name: 'Боня',
                species: 'Собака',
                age: 5,
                photo: dogPhoto,
                liked: true,
            },
            {
                id: 3,
                name: 'Рікі',
                species: 'Папуга',
                age: 2,
                photo: parrotPhoto,
                liked: false,
            },
            {
                id: 4,
                name: 'Луна',
                species: 'Кролик',
                age: 1,
                photo: rabbitPhoto,
                liked: false,
            },
            {
                id: 5,
                name: 'Шеллі',
                species: 'Черепаха',
                age: 7,
                photo: turtlePhoto,
                liked: true,
            },
            {
                id: 6,
                name: 'Чип',
                species: 'Хомʼяк',
                age: 1,
                photo: hamsterPhoto,
                liked: false,
            },
        ]
    });

    const [filterMode, setFilterMode] = useState('all');

    useEffect(() => {
        localStorage.setItem('app-data', JSON.stringify(pets));
    }, [pets]);

    const likedCount = pets.filter((pet) => pet).length;

    const addPet = (newPet) => {
        setPets((prevPets) => {
            const nextId = prevPets.length
                ? Math.max(...prevPets.map((pet) => pet.id)) + 1
                : 1;

            return [
                ...prevPets,
                {
                    id: nextId,
                    name: newPet.name,
                    age: typeof newPet.age === 'number' ? newPet.age : null,
                    species: 'Невідомий вид',
                    photo: catPhoto,
                    liked: false,
                },
            ];
        });
    };

    return (
        <div className="app">
            <Header likedCount={likedCount}/>
            <Main pets={pets}
                  setPets={setPets}
                  filterMode={filterMode}
                  setFilterMode={setFilterMode}
                  addPet={addPet} />
            <Footer />
        </div>
    );
}