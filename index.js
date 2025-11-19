import express from "express"
import cors from "cors"
// const express = require('express')

const app = express()

app.use(cors('*'))

const characters = [
{
id: 1,
name: "Harry Potter",
species: "human",
gender: "male",
house: "Gryffindor",
dateOfBirth: "31-07-1980",
yearOfBirth: 1980,
ancestry: "half-blood",
eyeColour: "green",
hairColour: "black",
wand: {
wood: "holly",
core: "phoenix feather",
length: 11
},
patronus: "stag",
hogwartsStudent: true,
hogwartsStaff: false,
actor: "Daniel Radcliffe",
alive: true,
image: "https://media.harrypotterfanzone.com/harry-potter-philosophers-stone-portrait-7.jpg"
},
{
id: 2,
name: "Hermione Granger",
species: "human",
gender: "female",
house: "Gryffindor",
dateOfBirth: "19-09-1979",
yearOfBirth: 1979,
ancestry: "muggleborn",
eyeColour: "brown",
hairColour: "brown",
wand: {
wood: "vine",
core: "dragon heartstring",
length: ""
},
patronus: "otter",
hogwartsStudent: true,
hogwartsStaff: false,
actor: "Emma Watson",
alive: true,
image: "https://media.harrypotterfanzone.com/hermione-granger-chamber-of-secrets-portrait-3.jpg"
},
{
id: 3,
name: "Ron Weasley",
species: "human",
gender: "male",
house: "Gryffindor",
dateOfBirth: "01-03-1980",
yearOfBirth: 1980,
ancestry: "pure-blood",
eyeColour: "blue",
hairColour: "red",
wand: {
wood: "willow",
core: "unicorn tail-hair",
length: 14
},
patronus: "Jack Russell terrier",
hogwartsStudent: true,
hogwartsStaff: false,
actor: "Rupert Grint",
alive: true,
image: "https://media.harrypotterfanzone.com/ron-weasley-prisoner-of-azkaban-portrait-2.jpg"
},
{
id: 4,
name: "Draco Malfoy",
species: "human",
gender: "male",
house: "Slytherin",
dateOfBirth: "05-06-1980",
yearOfBirth: 1980,
ancestry: "pure-blood",
eyeColour: "grey",
hairColour: "blonde",
wand: {
wood: "hawthorn",
core: "unicorn tail-hair",
length: 10
},
patronus: "",
hogwartsStudent: true,
hogwartsStaff: false,
actor: "Tom Felton",
alive: true,
image: "https://media.harrypotterfanzone.com/draco-malfoy-prisoner-of-azkaban-portrait-3.jpg"
}]
const houses =  [
      { id: 1, name: "Gryffondor", color: "#b21e35", points: 245 },
      { id: 2, name: "Serpentard", color: "#1f6f43", points: 260 },
      { id: 3, name: "Serdaigle", color: "#1e4b87", points: 230 },
      { id: 4, name: "Poufsouffle", color: "#b18b00", points: 215 },
    ]

app.get('/', (req, res) => {
    console.log('tu est sur la route / ')
    res.send('tu est sur la route / ')
})
// Get http://localhost:4242/houses 
app.get('/houses', (req, res) => {
    console.log('tu est sur la route /houses ')
    res.json(houses)
})
// Get http://localhost:4242/characters
app.get('/characters', (req, res) => {
    console.log('tu est sur la route /characters ')
    res.json(characters)
})

app.listen(4242, () => {
    console.log('http://localhost:4242/')
})